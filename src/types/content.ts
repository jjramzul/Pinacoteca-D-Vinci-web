import type { ImageContent, VideoContent } from './media';

/** Texto con énfasis en línea: cada tramo es texto plano, cursiva o negrita. */
export type RichTextSpan = string | { em: string } | { strong: string };
export type RichText = readonly RichTextSpan[];

/** Ancla de la página actual (`#nosotros`) o ruta interna (`/servicios/talleres/`). */
export type InternalHref = `#${string}` | `/${string}`;

export interface LinkItem {
  label: string;
  href: InternalHref;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface NavContent {
  links: readonly LinkItem[];
  cta: LinkItem;
}

export interface HeroContent {
  eyebrow: string;
  /** Cada elemento es una línea del h1 (se separan con <br>). */
  titleLines: readonly RichText[];
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  model: {
    sketchfabId: string;
    errorLabel: string;
    title: string;
    autospin: number;
    launchLabel: string;
    credit: { model: ExternalLink; author: ExternalLink };
    /** Opcional: vídeo en bucle ping-pong dentro del marco mientras no se abre el 3D. */
    previewVideo?: VideoContent;
  };
}

export interface StatItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface ManifestoContent {
  srTitle: string;
  statement: RichText;
  stats: readonly StatItem[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: readonly RichText[];
  image: ImageContent;
  signature: { name: string; role: string };
  readMore: LinkItem & { ariaLabel: string };
}

export interface ServiceDetail {
  /** Segmento de la URL: /servicios/<slug>/ */
  slug: string;
  number: string;
  title: string;
  /** Antetítulo corto (p. ej. "Formación"). */
  category: string;
  /** Resumen del carrusel de la home. */
  summary: string;
  /** Texto completo de la página interna, un elemento por párrafo. */
  body: readonly string[];
  /** La primera es la del carrusel y la cabecera de la página interna. */
  images: readonly ImageContent[];
  /** Descripción para buscadores (meta description). */
  seoDescription: string;
  /** Contenido provisional: textos o fotos aún por confirmar. */
  pending?: boolean;
}

export interface ServicesContent {
  title: string;
  kicker: string;
  ctaLabel: string;
  items: readonly ServiceDetail[];
}

export interface PillarItem {
  title: string;
  description: string;
}

export interface ProposalContent {
  eyebrow: string;
  title: string;
  pillars: readonly PillarItem[];
  image: ImageContent;
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year?: string;
  technique: string;
  dimensions: string;
  price: string;
  image: string;
  description: string;
}

/** Sección de la home: el collage de talleres y obras. */
export interface GalleryContent {
  srTitle: string;
  image: ImageContent;
}

/** Página /galeria/: obras disponibles con ficha y consulta por correo. */
export interface GalleryPageContent {
  path: `/${string}/`;
  kicker: string;
  title: string;
  intro: string;
  /** Correo al que llegan las consultas por cada obra. */
  contactEmail: string;
  artworks: readonly Artwork[];
  seo: { title: string; description: string };
}

export interface FooterContent {
  links: readonly LinkItem[];
  legalName: string;
}

/** Colecta "Una casa para D’Vinci": banner superior + página /apoyar/. */
export interface CampaignContent {
  path: `/${string}/`;
  banner: {
    /** Texto completo (escritorio). */
    message: RichText;
    /** Versión corta para pantallas estrechas. */
    shortMessage: RichText;
    ctaLabel: string;
    shortCtaLabel: string;
  };
  eyebrow: string;
  title: RichText;
  lead: string;
  story: readonly string[];
  usesTitle: string;
  uses: readonly { number: string; title: string; description: string }[];
  closing: string;
  signature: string;
  donate: {
    title: string;
    instructions: string;
    holderLabel: string;
    holder: string;
    note: string;
    downloadLabel: string;
    pendingTitle: string;
    pendingText: string;
  };
  statement: RichText;
  share: { label: string; message: string };
  seo: { title: string; description: string };
}

/** Página /contacto/: datos de contacto (de data/site), WhatsApp y mapa. */
export interface ContactPageContent {
  path: `/${string}/`;
  eyebrow: string;
  title: string;
  intro: string;
  whatsapp: { label: string; message: string };
  directionsLabel: string;
  seo: { title: string; description: string };
}

export interface HomeContent {
  nav: NavContent;
  hero: HeroContent;
  manifesto: ManifestoContent;
  about: AboutContent;
  services: ServicesContent;
  proposal: ProposalContent;
  gallery: GalleryContent;
  footer: FooterContent;
}
