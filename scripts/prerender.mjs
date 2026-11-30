/**
 * Post-build: prerenderiza cada ruta (src/routes.tsx) en <ruta>/index.html con
 * su propio <head> (los crawlers y LLMs que no ejecutan JavaScript ven el
 * contenido completo) y genera robots.txt, sitemap.xml y llms.txt a partir de src/data.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = (file) => `${root}dist/${file}`;
const ssrBundle = `${root}dist-ssr/entry-server.js`;

const { renderPages, buildRobotsTxt, buildSitemapXml, buildLlmsTxt } = await import(ssrBundle);

const template = await readFile(dist('index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html no contiene el marcador <!--app-html-->');
}

/** Fuentes del primer pantallazo: se precargan para que lleguen antes del primer render. */
const CRITICAL_FONTS = [
  /^playfair-display-latin-wght-normal-.*\.woff2$/,
  /^playfair-display-latin-wght-italic-.*\.woff2$/,
  /^archivo-latin-400-normal-.*\.woff2$/,
];
const assets = await readdir(dist('assets'));
const fontPreloads = CRITICAL_FONTS.map((pattern) => {
  const file = assets.find((name) => pattern.test(name));
  if (!file) throw new Error(`Fuente crítica no encontrada en dist/assets: ${pattern}`);
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
}).join('\n    ');

const today = new Date().toISOString().slice(0, 10);

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Sustituye title, description, canonical y Open Graph/Twitter de la plantilla. */
function withHead(html, head) {
  const title = escapeAttr(head.title);
  const description = escapeAttr(head.description);
  const setMeta = (source, attr, name, value) => {
    const pattern = new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`);
    if (!pattern.test(source)) throw new Error(`index.html no contiene <meta ${attr}="${name}">`);
    return source.replace(pattern, `$1${value}$2`);
  };

  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${head.url}$2`);
  out = setMeta(out, 'name', 'description', description);
  out = setMeta(out, 'property', 'og:url', head.url);
  out = setMeta(out, 'property', 'og:title', title);
  out = setMeta(out, 'property', 'og:description', description);
  out = setMeta(out, 'name', 'twitter:title', title);
  out = setMeta(out, 'name', 'twitter:description', description);
  if (head.image) {
    out = setMeta(out, 'property', 'og:image', head.image);
    out = setMeta(out, 'name', 'twitter:image', head.image);
    // Las dimensiones y el alt de la plantilla son los de /og-image.jpg.
    out = out.replace(/\s*<meta property="og:image:(width|height|alt)"[^>]*\/>/g, '');
    out = out.replace(/\s*<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/g, '');
  }
  return out;
}

const base = template.replace('<!--font-preloads-->', fontPreloads);
const pages = renderPages();

await Promise.all(
  pages.map(async (page) => {
    const dir = dist(page.path.replace(/^\//, ''));
    await mkdir(dir, { recursive: true });
    const html = withHead(base, page.head).replace('<!--app-html-->', page.html);
    await writeFile(`${dir}index.html`, html);
  }),
);

await Promise.all([
  writeFile(dist('robots.txt'), buildRobotsTxt()),
  writeFile(dist('sitemap.xml'), buildSitemapXml(today)),
  writeFile(dist('llms.txt'), buildLlmsTxt()),
]);

await rm(`${root}dist-ssr`, { recursive: true, force: true });

console.log(
  `✓ Prerender: ${pages.length} páginas (${pages.map((page) => page.path).join(', ')}), robots.txt, sitemap.xml y llms.txt en dist/`,
);
