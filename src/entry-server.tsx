import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { routes } from '@/routes';
import { absoluteUrl } from '@/seo/absoluteUrl';

/** Prerender estático usado por scripts/prerender.mjs tras el build. */
export function renderPages() {
  return routes.map((route) => ({
    path: route.path,
    html: renderToString(<StrictMode>{route.render()}</StrictMode>),
    head: {
      title: route.title,
      description: route.description,
      url: absoluteUrl(route.path),
      image: route.image ? absoluteUrl(route.image) : undefined,
    },
  }));
}

export { buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from '@/seo';
