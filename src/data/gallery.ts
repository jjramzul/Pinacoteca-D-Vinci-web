import type { GalleryPageContent } from '@/types/content';
import { artworks } from './artworks';
import { site } from './site';

export const galleryPage: GalleryPageContent = {
  path: '/galeria/',
  kicker: 'Colección Pinacoteca D’Vinci',
  title: 'Obras disponibles',
  intro: 'Conoce las obras disponibles y consulta los detalles de cada pieza con nuestro equipo.',
  contactEmail: site.email ?? '',
  artworks,
  seo: {
    title: 'Galería · Obras disponibles · Pinacoteca D’Vinci',
    description:
      'Obras de arte disponibles en la Pinacoteca D’Vinci, Medellín: óleos, pasteles y técnicas mixtas de artistas colombianos, con ficha técnica y precio.',
  },
};
