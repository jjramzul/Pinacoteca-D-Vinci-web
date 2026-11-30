import type { FooterContent } from '@/types/content';
import { site } from '@/data/site';

interface FooterProps {
  content: FooterContent;
}

const year = new Date().getFullYear();

const socialMarks = [
  { name: 'Facebook', mark: 'f' },
  { name: 'X', mark: '𝕏' },
  { name: 'Instagram', mark: '◎' },
  { name: 'YouTube', mark: '▶' },
  { name: 'LinkedIn', mark: 'in' },
] as const;

const contactCard = 'rounded-2xl border border-paper-light/80 px-6 py-6 md:min-h-24';
const contactLabel = 'mb-2 text-[11px] text-ink-body';
const contactValue = 'text-[18px] leading-snug text-ink md:text-[20px]';

export function Footer({ content }: FooterProps) {
  return (
    <>
      <section
        id="contacto"
        data-nav-theme="light"
        aria-labelledby="contact-title"
        className="bg-paper px-gutter py-section-md"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 md:mb-12">
            <p className="mb-4 text-eyebrow uppercase text-muted">Estamos aquí para ayudarte</p>
            <h2 id="contact-title" className="font-display text-display-section font-medium">
              Contáctanos fácilmente
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <li className={contactCard}>
              <p className={contactLabel}>Teléfono</p>
              <a href={`tel:${site.telephone?.replace(/[^+\d]/g, '')}`} className={contactValue}>
                {site.telephone?.replace('+57 ', '')}
              </a>
            </li>
            <li className={contactCard}>
              <p className={contactLabel}>Correo electrónico</p>
              <a href={`mailto:${site.email}`} className={`${contactValue} break-words`}>
                {site.email}
              </a>
            </li>
            <li className={contactCard}>
              <p className={contactLabel}>Dirección</p>
              <p className={contactValue}>{site.address.streetAddress}</p>
              <p className="mt-1 text-sm text-muted">
                {site.address.locality}, {site.address.region}
              </p>
            </li>
            <li className={contactCard}>
              <p className={contactLabel}>Redes sociales</p>
              <ul aria-label="Redes sociales disponibles" className="flex items-center gap-3">
                {socialMarks.map(({ name, mark }) => (
                  <li key={name}>
                    <span
                      aria-hidden="true"
                      className="grid size-4 place-items-center text-[12px] font-semibold leading-none text-[#B7A06B]"
                    >
                      {mark}
                    </span>
                    <span className="sr-only">{name}</span>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <footer
        data-nav-theme="ink"
        className="flex flex-wrap items-center justify-between gap-5 border-t border-paper/14 bg-ink px-gutter py-7 text-footer text-muted-soft [--focus-ring:theme(colors.paper.DEFAULT)]"
      >
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-[clamp(14px,2vw,30px)]">
            {content.links.map((link) => (
              <li key={link.href + link.label}>
                <a href={link.href} className="text-night-text transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p suppressHydrationWarning>
          © {year} {content.legalName}
        </p>
      </footer>
    </>
  );
}
