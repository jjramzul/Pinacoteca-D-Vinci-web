import type { LinkItem } from '@/types/content';

export const primaryNav: readonly LinkItem[] = [
  { label: 'Acerca de', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

export const navCta: LinkItem = { label: 'Galería', href: '/galeria/' };

export const footerNav: readonly LinkItem[] = [
  { label: 'Inicio', href: '#top' },
  ...primaryNav,
  navCta,
];

/**
 * Enlaces para páginas distintas de la home: las anclas apuntan a la home
 * (`#nosotros` → `/#nosotros`). `#contacto` se queda igual porque la sección
 * de contacto está incluida junto al footer en todas las páginas.
 */
export function linksFromInnerPage(links: readonly LinkItem[]): LinkItem[] {
  return links.map((link) => {
    if (link.href === '#contacto' || link.href.startsWith('/')) return link;
    return { ...link, href: link.href === '#top' ? '/' : `/${link.href}` };
  });
}
