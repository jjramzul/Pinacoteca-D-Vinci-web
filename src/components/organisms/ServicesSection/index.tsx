import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Reveal } from '@/components/atoms/Reveal';
import { Section } from '@/components/atoms/Section';
import { SectionTitle } from '@/components/atoms/SectionTitle';
import { ServiceSlide } from '@/components/molecules/ServiceSlide';
import { useCarousel } from '@/hooks/useCarousel';
import { cn } from '@/lib/cn';
import type { ServicesContent } from '@/types/content';

interface ServicesSectionProps {
  content: ServicesContent;
}

/** Tiempo que permanece cada servicio antes de pasar al siguiente. */
const SLIDE_DURATION_MS = 10_000;

const controlButton =
  'grid size-11 place-items-center rounded-full border border-ink/28 transition-colors hover:border-ink hover:bg-ink hover:text-paper';

/**
 * Carrusel a todo el ancho: un servicio cada vez, con fundido lento y
 * autoavance (ver useCarousel). Cada diapositiva enlaza a /servicios/<slug>/.
 */
export function ServicesSection({ content }: ServicesSectionProps) {
  const { items } = content;
  const { rootRef, rootHandlers, index, goTo, next, prev, autoplay, playing, toggleAutoplay } =
    useCarousel<HTMLDivElement>(items.length);
  const progressStyle = { '--slide-duration': `${SLIDE_DURATION_MS}ms` } as CSSProperties;

  return (
    <Section
      id="servicios"
      navTheme="light"
      divider
      aria-labelledby="services-title"
      className="py-section"
    >
      <Reveal className="mb-[clamp(36px,6vh,70px)] flex flex-wrap items-baseline justify-between gap-7 px-gutter">
        <SectionTitle id="services-title">{content.title}</SectionTitle>
        <p className="text-eyebrow uppercase text-muted">{content.kicker}</p>
      </Reveal>

      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label={content.title}
        {...rootHandlers}
      >
        <div
          aria-live={playing ? 'off' : 'polite'}
          className="grid lg:h-[clamp(560px,calc(100svh-180px),860px)]"
        >
          {items.map((service, i) => (
            <ServiceSlide
              key={service.slug}
              service={service}
              position={i + 1}
              total={items.length}
              active={i === index}
              ctaLabel={content.ctaLabel}
            />
          ))}
        </div>

        {/* Controles: progreso por servicio · anterior · pausa · siguiente */}
        <div className="mt-6 flex items-center gap-[clamp(16px,3vw,48px)] px-gutter">
          <ol className="flex flex-1 gap-3" style={progressStyle}>
            {items.map((service, i) => {
              const active = i === index;
              return (
                <li key={service.slug} className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Ver ${service.title}`}
                    aria-current={active ? 'true' : undefined}
                    className="group block w-full pt-3 text-left"
                  >
                    <span aria-hidden="true" className="relative block h-px bg-ink/16">
                      {active && (
                        <span
                          key={index}
                          onAnimationEnd={next}
                          className={cn(
                            'slide-progress absolute inset-0 origin-left bg-accent',
                            !autoplay && 'slide-progress--static',
                          )}
                          style={{ animationPlayState: playing ? 'running' : 'paused' }}
                        />
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-3 flex items-baseline gap-2.5 text-[12.5px] transition-colors group-hover:text-ink',
                        active ? 'text-ink' : 'text-muted-soft',
                      )}
                    >
                      <span className="font-display italic">{service.number}</span>
                      <span className="hidden truncate md:inline">{service.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Servicio anterior"
              className={controlButton}
            >
              <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={autoplay ? 'Pausar carrusel' : 'Reanudar carrusel'}
              className={controlButton}
            >
              {autoplay ? (
                <Pause aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
              ) : (
                <Play aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
              )}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Servicio siguiente"
              className={controlButton}
            >
              <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
