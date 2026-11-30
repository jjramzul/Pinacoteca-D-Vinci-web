import { whatsappHref } from '@/lib/contact';
import type { Artwork } from '@/types/content';

/** Línea de ficha técnica: "Óleo sobre lienzo · 53,5 × 68 cm · 1988". */
export const artworkSpecs = (artwork: Artwork) =>
  [artwork.technique, artwork.dimensions, artwork.year].filter(Boolean).join(' · ');

/** mailto con asunto y cuerpo ya escritos para consultar por una obra. */
export function artworkInquiryHref(email: string, artwork: Artwork): string {
  const subject = encodeURIComponent(`Consulta por la obra: ${artwork.title}`);
  const body = encodeURIComponent(
    `Hola, quisiera recibir más información sobre “${artwork.title}” de ${artwork.artist}.`,
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

/**
 * Referencia corta de la obra para identificarla en las consultas: "OB-01".
 * Sale del número del archivo de imagen (/obras/obra-01.webp); si no lo hay,
 * se usa el id.
 */
export function artworkRef(artwork: Artwork): string {
  const number = /obra-(\d+)/.exec(artwork.image)?.[1];
  return number ? `OB-${number}` : artwork.id;
}

/**
 * Consulta por WhatsApp con el nombre, el artista y la referencia de la obra.
 * Si el sitio no tiene teléfono, cae al correo.
 */
export function artworkWhatsappHref(email: string, artwork: Artwork): string {
  const message = `Hola, me interesa la obra “${artwork.title}” de ${artwork.artist} (Ref. ${artworkRef(artwork)}). ¿Me pueden dar más información?`;
  return whatsappHref(message) ?? artworkInquiryHref(email, artwork);
}
