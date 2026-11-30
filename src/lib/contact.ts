import { site } from '@/data/site';

/** Solo dígitos y "+", para tel: y wa.me. */
const digits = (phone: string) => phone.replace(/[^+\d]/g, '');

export const contact = {
  /** Teléfono legible, sin el prefijo de país: "301 2020052". */
  phoneLabel: site.telephone?.replace(/^\+57\s*/, ''),
  phoneHref: site.telephone ? `tel:${digits(site.telephone)}` : undefined,
  emailHref: site.email ? `mailto:${site.email}` : undefined,
  /** Dirección completa para mostrar y para buscar en mapas. */
  address: [
    site.address.streetAddress,
    site.address.neighborhood,
    site.address.locality,
    site.address.region,
  ]
    .filter(Boolean)
    .join(', '),
};

/** Chat de WhatsApp con el número del sitio y un mensaje ya escrito. */
export function whatsappHref(message: string): string | undefined {
  if (!site.telephone) return undefined;
  return `https://wa.me/${digits(site.telephone).replace('+', '')}?text=${encodeURIComponent(message)}`;
}

const mapsQuery = encodeURIComponent(`${contact.address}, Colombia`);

/** Mapa embebido de Google Maps (no requiere API key). */
export const mapsEmbedSrc = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
/** Abre la ubicación en Google Maps (app o web). */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
