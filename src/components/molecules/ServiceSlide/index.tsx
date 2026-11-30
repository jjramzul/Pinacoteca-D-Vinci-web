import { ArrowUpRight } from 'lucide-react';
import { Picture } from '@/components/atoms/Picture';
import { servicePath } from '@/data/services';
import type { ServiceDetail } from '@/types/content';

interface ServiceSlideProps {
  service: ServiceDetail;
  position: number;
  total: number;
  active: boolean;
  ctaLabel: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * Diapositiva del carrusel de servicios. En escritorio: foto vertical a la
 * izquierda y tarjeta clara superpuesta abajo a la derecha, con el número
 * grande encima. En móvil: foto arriba y tarjeta debajo.
 * La transición entre diapositivas vive en `.service-slide` (styles/index.css).
 */
export function ServiceSlide({ service, position, total, active, ctaLabel }: ServiceSlideProps) {
  const href = servicePath(service);
  const [cover] = service.images;
  const counter = `${pad(position)} / ${pad(total)}`;

  return (
    <article
      role="group"
      aria-roledescription="diapositiva"
      aria-label={`${counter}: ${service.title}`}
      data-active={active ? '' : undefined}
      className="service-slide relative [grid-area:1/1] lg:h-full"
    >
      {cover && (
        <a
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="slide-photo relative block aspect-[4/5] max-h-[64svh] w-full overflow-hidden bg-stripes lg:absolute lg:inset-y-0 lg:left-[7%] lg:aspect-auto lg:max-h-none lg:w-[44%]"
        >
          <Picture
            picture={cover.picture}
            alt=""
            sizes="(min-width: 1024px) 44vw, 100vw"
            loading={position === 1 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover"
          />
        </a>
      )}

      <div className="slide-card relative flex flex-col bg-paper-light px-gutter py-9 lg:absolute lg:bottom-0 lg:right-0 lg:min-h-[58%] lg:w-[54%] lg:justify-center lg:px-[clamp(36px,4.6vw,76px)] lg:py-[clamp(32px,5.5vh,64px)]">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-[clamp(36px,4.6vw,76px)] mb-1 hidden font-display italic leading-none text-accent lg:block"
        >
          <span className="text-[clamp(96px,10vw,168px)] tracking-[-0.04em]">{pad(position)}</span>
          <span className="ml-2 text-[22px]">/ {pad(total)}</span>
        </p>

        <div className="flex items-baseline justify-between gap-6">
          <p className="text-eyebrow uppercase text-muted">{service.category}</p>
          <p aria-hidden="true" className="font-display text-[15px] italic text-muted lg:hidden">
            {counter}
          </p>
        </div>

        <h3 className="mt-[clamp(18px,3vh,30px)] text-balance font-display text-[clamp(34px,3.9vw,64px)] font-medium leading-[0.98] tracking-[-0.03em]">
          <a href={href} className="transition-colors hover:text-accent">
            {service.title}
          </a>
        </h3>

        <p className="mt-[clamp(16px,2.6vh,26px)] max-w-[52ch] text-[15.5px] leading-[1.7] text-ink-body">
          {service.summary}
        </p>

        <a
          href={href}
          aria-label={`${ctaLabel}: ${service.title}`}
          className="group mt-[clamp(22px,3.6vh,36px)] inline-flex w-fit items-center gap-3 border-b border-ink pb-2 text-label uppercase transition-colors hover:border-accent hover:text-accent"
        >
          {ctaLabel}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-260 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </a>
      </div>
    </article>
  );
}
