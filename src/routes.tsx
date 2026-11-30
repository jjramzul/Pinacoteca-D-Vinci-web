import type { ReactElement } from 'react';
import { DonatePage } from '@/pages/DonatePage';
import { ContactPage } from '@/pages/ContactPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { HomePage } from '@/pages/HomePage';
import { campaign } from '@/data/campaign';
import { contactPage } from '@/data/contact';
import { galleryPage } from '@/data/gallery';
import { ServicePage } from '@/pages/ServicePage';
import { servicePath, serviceTitle, services } from '@/data/services';
import { site } from '@/data/site';

/** Metadatos por página: el prerender los escribe en el <head> de cada HTML. */
export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Imagen para Open Graph (ruta del build); si falta se usa /og-image.jpg. */
  image?: string | undefined;
}

interface Route extends RouteMeta {
  render: () => ReactElement;
}

const homeRoute: Route = {
  path: '/',
  title: site.title,
  description: site.description,
  render: () => <HomePage />,
};

/** Sitio estático multipágina: cada ruta se prerenderiza a <ruta>/index.html. */
export const routes: readonly Route[] = [
  homeRoute,
  ...services.map((service) => ({
    path: servicePath(service),
    title: serviceTitle(service),
    description: service.seoDescription,
    image: service.images[0]?.picture.img.src,
    render: () => <ServicePage service={service} />,
  })),
  {
    path: galleryPage.path,
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    image: galleryPage.artworks[0]?.image,
    render: () => <GalleryPage />,
  },
  {
    path: contactPage.path,
    title: contactPage.seo.title,
    description: contactPage.seo.description,
    render: () => <ContactPage />,
  },
  {
    path: campaign.path,
    title: campaign.seo.title,
    description: campaign.seo.description,
    render: () => <DonatePage />,
  },
];

const normalize = (path: string) => (path.endsWith('/') ? path : `${path}/`);

/** Ruta que corresponde a una URL; las desconocidas caen en la home. */
export function findRoute(pathname: string): Route {
  return routes.find((route) => route.path === normalize(pathname)) ?? homeRoute;
}
