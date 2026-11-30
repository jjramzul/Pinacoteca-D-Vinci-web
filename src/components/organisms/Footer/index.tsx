import { site } from '@/data/site';
import { contact } from '@/lib/contact';
import type { FooterContent } from '@/types/content';

interface FooterProps {
  content: FooterContent;
}

const year = new Date().getFullYear();
const linkClass = 'text-night-text transition-colors hover:text-accent';

/**
 * Pie de página: navegación, teléfono y correo, y créditos. El bloque completo
 * de contacto (dirección, mapa, WhatsApp, redes) vive en /contacto/.
 */
export function Footer({ content }: FooterProps) {
  return (
    <footer
      data-nav-theme="ink"
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-paper/14 bg-ink px-gutter py-7 text-footer text-muted-soft [--focus-ring:theme(colors.paper.DEFAULT)]"
    >
      <nav aria-label="Pie de página">
        <ul className="flex flex-wrap gap-[clamp(14px,2vw,30px)]">
          {content.links.map((link) => (
            <li key={link.href + link.label}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {contact.phoneHref && (
          <a href={contact.phoneHref} className={linkClass}>
            {contact.phoneLabel}
          </a>
        )}
        {contact.emailHref && (
          <a href={contact.emailHref} className={linkClass}>
            {site.email}
          </a>
        )}
        <p suppressHydrationWarning>
          © {year} {content.legalName}
        </p>
      </div>
    </footer>
  );
}
