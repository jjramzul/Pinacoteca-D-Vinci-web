import type { ContactPageContent } from '@/types/content';
import { site } from './site';

/** Textos de /contacto/. Teléfono, correo, dirección y redes viven en data/site.ts. */
export const contactPage: ContactPageContent = {
  path: '/contacto/',
  eyebrow: 'Estamos aquí para ayudarte',
  title: 'Contáctanos',
  intro:
    'Escríbenos o llámanos para conocer los talleres, las tertulias, las obras disponibles o para visitar la sala.',
  whatsapp: {
    label: 'Escríbenos por WhatsApp',
    message: 'Hola, quisiera recibir información sobre la Pinacoteca D’Vinci.',
  },
  directionsLabel: 'Cómo llegar',
  seo: {
    title: 'Contacto · Pinacoteca D’Vinci',
    description: `Contacta con la Pinacoteca D’Vinci en Medellín: teléfono, WhatsApp, correo y dirección (${site.address.streetAddress ?? site.address.locality}) con mapa de ubicación.`,
  },
};
