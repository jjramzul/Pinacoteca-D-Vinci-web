/**
 * Datos de negocio y SEO. Alimentan meta tags, JSON-LD, sitemap, robots y llms.txt.
 * Completa los campos opcionales (dirección, teléfono, redes…) cuando estén
 * disponibles: solo se publican si tienen valor.
 */
export interface SiteInfo {
  name: string;
  shortName: string;
  alternateNames: readonly string[];
  url: string;
  language: string;
  title: string;
  description: string;
  foundingYear: number;
  founders: string;
  services: readonly string[];
  address: {
    locality: string;
    region: string;
    country: string;
    streetAddress?: string;
    /** Barrio, se muestra junto a la ciudad. */
    neighborhood?: string;
    postalCode?: string;
  };
  telephone?: string;
  email?: string;
  openingHours?: readonly string[];
  /** Redes sociales: se muestran en /contacto/ solo si hay alguna. */
  social: readonly SocialProfile[];
  /** Perfiles oficiales para JSON-LD (se derivan de `social`). */
  sameAs: readonly string[];
}

export interface SocialProfile {
  /** Cada red necesita su logo en components/atoms/SocialIcon. */
  name: 'Facebook' | 'Instagram' | 'YouTube';
  url: string;
}

/** Añade aquí los perfiles reales; aparecen solos en la página de contacto. */
const social: readonly SocialProfile[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/pinacoteca_corporacion_dvinci/' },
  { name: 'Facebook', url: 'https://www.facebook.com/pinacotedvinci' },
];

export const site: SiteInfo = {
  name: 'Pinacoteca & Corporación D’Vinci',
  shortName: 'Pinacoteca D’Vinci',
  alternateNames: ["Pinacoteca D'Vinci", 'Pinacoteca DVinci', "Corporación D'Vinci"],
  url: import.meta.env.VITE_SITE_URL.replace(/\/$/, ''),
  language: 'es-CO',
  title: 'Pinacoteca D’Vinci · Galería de arte, talleres y enmarcación en Medellín',
  description:
    'Pinacoteca & Corporación D’Vinci: entidad cultural en Medellín desde 1980. Exposiciones de arte, talleres de dibujo, pintura y cerámica, venta, restauración y enmarcación de obras.',
  foundingYear: 1980,
  founders: 'Margarita y James',
  services: [
    'Exposiciones de arte contemporáneo y clásico',
    'Talleres creativos de dibujo, pintura y cerámica para todas las edades',
    'Venta de obra de artistas destacados',
    'Restauración de obras',
    'Enmarcación',
    'Proyectos sociales y de inclusión a través del arte',
  ],
  address: {
    streetAddress: 'Calle 47 #78A - 39',
    neighborhood: 'Velódromo',
    locality: 'Medellín',
    region: 'Antioquia',
    country: 'CO',
  },
  telephone: '+57 301 2020052',
  email: 'admin@pinacotecadvinci.com',
  social,
  sameAs: social.map((profile) => profile.url),
};
