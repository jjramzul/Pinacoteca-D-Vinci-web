import { Reveal } from '@/components/atoms/Reveal';
import { Section } from '@/components/atoms/Section';
import { SectionTitle } from '@/components/atoms/SectionTitle';
import type { GalleryContent } from '@/types/content';

interface GallerySectionProps {
  content: GalleryContent;
}

const CONTACT_EMAIL = 'admin@pinacotecadvinci.com';

export function GallerySection({ content }: GallerySectionProps) {
  return (
    <Section
      id="galeria"
      navTheme="light"
      divider
      aria-labelledby="gallery-title"
      className="py-section"
    >
      <Reveal className="mb-[clamp(36px,6vh,70px)] flex flex-wrap items-end justify-between gap-6 px-gutter">
        <div>
          <p className="mb-4 text-eyebrow uppercase text-muted">{content.kicker}</p>
          <SectionTitle id="gallery-title">{content.title}</SectionTitle>
        </div>
        <p className="max-w-xl text-[15px] leading-relaxed text-ink-body md:text-base">
          {content.intro}
        </p>
      </Reveal>

      <ul className="grid grid-cols-1 gap-x-5 gap-y-11 px-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-14">
        {content.artworks.map((artwork, index) => {
          const subject = encodeURIComponent(`Consulta por la obra: ${artwork.title}`);
          const body = encodeURIComponent(
            `Hola, quisiera recibir más información sobre “${artwork.title}” de ${artwork.artist}.`,
          );

          return (
            <li key={artwork.id}>
              <article className="group flex h-full flex-col">
                <div className="relative mb-5 grid aspect-[4/3] place-items-center overflow-hidden bg-paper-light">
                  <img
                    src={artwork.image}
                    alt={`${artwork.title}, obra de ${artwork.artist}`}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-contain p-3 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025] sm:p-4"
                  />
                  <span className="absolute left-3 top-3 bg-paper/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink-body">
                    Disponible
                  </span>
                </div>

                <div className="flex flex-1 flex-col">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.19em] text-muted">
                    {artwork.artist}
                  </p>
                  <h3 className="font-display text-display-item text-ink">{artwork.title}</h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-body">
                    {artwork.description}
                  </p>

                  <p className="mt-3 text-[12px] leading-relaxed text-muted">
                    {[artwork.technique, artwork.dimensions, artwork.year]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>

                  <div className="mt-5 mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-ink/12 pt-4">
                    <p className="font-display text-[19px] leading-none text-ink">
                      {artwork.price}
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}
                      className="inline-flex items-center gap-2 border-b border-accent pb-1 text-cta text-ink transition-colors hover:text-accent"
                      aria-label={`Consultar por correo sobre ${artwork.title}, obra de ${artwork.artist}`}
                    >
                      Consultar <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
