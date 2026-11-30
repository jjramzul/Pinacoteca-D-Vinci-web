import { campaign } from '@/data/campaign';
import { contactPage } from '@/data/contact';
import { galleryPage } from '@/data/gallery';
import { homeContent } from '@/data/home';
import { servicePath, services } from '@/data/services';
import { absoluteUrl } from './absoluteUrl';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Sitemap con extensión de imágenes para que las fotos también se indexen. */
export function buildSitemapXml(lastModified: string): string {
  const { about, proposal, gallery } = homeContent;
  const imageTags = (images: readonly string[]) =>
    images
      .map(
        (src) =>
          `    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(src))}</image:loc>\n    </image:image>`,
      )
      .join('\n');
  const images = imageTags([
    gallery.image.picture.img.src,
    about.image.picture.img.src,
    proposal.image.picture.img.src,
  ]);
  const servicePages = services
    .map(
      (service) => `  <url>
    <loc>${escapeXml(absoluteUrl(servicePath(service)))}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
${imageTags(service.images.map((image) => image.picture.img.src))}
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(absoluteUrl('/'))}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${images}
  </url>
${servicePages}
  <url>
    <loc>${escapeXml(absoluteUrl(galleryPage.path))}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${imageTags(galleryPage.artworks.map((artwork) => artwork.image))}
  </url>
  <url>
    <loc>${escapeXml(absoluteUrl(contactPage.path))}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${escapeXml(absoluteUrl(campaign.path))}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
`;
}
