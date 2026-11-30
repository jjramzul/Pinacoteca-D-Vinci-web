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
