import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { Eyebrow } from '@/components/atoms/Eyebrow';
import { Picture } from '@/components/atoms/Picture';
import { Reveal } from '@/components/atoms/Reveal';
import { Section } from '@/components/atoms/Section';
import { SkipLink } from '@/components/atoms/SkipLink';
import { CampaignBanner } from '@/components/organisms/CampaignBanner';
import { withBannerOffset } from '@/components/organisms/CampaignBanner/offset';
import { Footer } from '@/components/organisms/Footer';
import { Navbar } from '@/components/organisms/Navbar';
import { campaign } from '@/data/campaign';
import { servicePath } from '@/data/services';
import { cn } from '@/lib/cn';
import type { FooterContent, NavContent, ServiceDetail } from '@/types/content';
import type { PictureAsset } from '@/types/media';

interface ServiceTemplateProps {
  service: ServiceDetail;
  services: readonly ServiceDetail[];
  nav: NavContent;
  footer: FooterContent;
  brand: { name: string; logo: PictureAsset };
}

const MAIN_ID = 'contenido';

/**
 * Página interna de un servicio: selector de servicios, cabecera con la foto
 * principal, texto completo, galería y paso al siguiente servicio.
 */
export function ServiceTemplate({ service, services, nav, footer, brand }: ServiceTemplateProps) {
  const [cover, ...gallery] = service.images;
  const position = services.findIndex((item) => item.slug === service.slug);
  const nextService = services[(position + 1) % services.length];

  return (
    <div className="relative overflow-x-clip pt-[var(--banner-h)]" style={withBannerOffset}>
      <SkipLink targetId={MAIN_ID} />
      <CampaignBanner content={campaign} />
      <Navbar nav={nav} logo={brand.logo} brandName={brand.name} />
      <main id={MAIN_ID}>
        <Section
          navTheme="light"
          aria-labelledby="service-title"
          className="px-gutter pb-section pt-[clamp(104px,15vh,150px)]"
        >
          {/* Selector: los cuatro servicios, con el actual marcado */}
          <nav aria-label="Servicios" className="mb-[clamp(40px,7vh,84px)]">
            <a
              href="/#servicios"
              className="mb-6 inline-flex items-center gap-2 text-label uppercase text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
              Volver al inicio
            </a>
            <ul className="flex gap-x-[clamp(18px,3vw,44px)] gap-y-3 overflow-x-auto border-b border-ink/16 [scrollbar-width:none]">
              {services.map((item) => {
                const current = item.slug === service.slug;
                return (
                  <li key={item.slug} className="shrink-0">
                    <a
                      href={servicePath(item)}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        '-mb-px flex items-baseline gap-2 border-b py-3.5 text-nav transition-colors hover:text-accent',
                        current ? 'border-accent text-ink' : 'border-transparent text-muted',
                      )}
                    >
                      <span className="font-display italic">{item.number}</span>
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="grid items-start gap-[clamp(32px,5vw,88px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="min-w-0">
              <Reveal>
                <Eyebrow>{service.category}</Eyebrow>
              </Reveal>
              <Reveal
                as="h1"
                delay={100}
                id="service-title"
                className="mt-[clamp(18px,3vh,30px)] text-balance font-display text-[clamp(40px,5.6vw,88px)] font-medium leading-[0.96] tracking-[-0.03em]"
              >
                {service.title}
              </Reveal>
              <Reveal delay={200} className="mt-[clamp(28px,5vh,48px)] max-w-[60ch] space-y-5">
                {service.body.map((paragraph) => (
                  <p key={paragraph} className="text-[16.5px] leading-[1.75] text-ink-body">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={300} className="mt-[clamp(30px,5vh,52px)]">
                <Button href="/contacto/">Quiero participar</Button>
              </Reveal>
            </div>

            {cover && (
              <Reveal delay={100} className="relative">
                <p
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[0.62em] right-4 z-[1] font-display text-[clamp(72px,8vw,132px)] italic leading-none tracking-[-0.04em] text-accent"
                >
                  {service.number}
                </p>
                <div className="aspect-[4/5] overflow-hidden bg-warm">
                  <Picture
                    picture={cover.picture}
                    alt={cover.alt}
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </Section>

        {gallery.length > 0 && (
          <Section
            navTheme="light"
            divider
            aria-label={`Galería: ${service.title}`}
            className="px-gutter py-section"
          >
            <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((image) => (
                <li key={image.picture.img.src} className="mb-4 break-inside-avoid">
                  <Picture
                    picture={image.picture}
                    alt={image.alt}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="block h-auto w-full bg-warm"
                  />
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Siguiente servicio */}
        {nextService && (
          <Section navTheme="light" divider className="px-gutter">
            <a
              href={servicePath(nextService)}
              className="group flex flex-wrap items-end justify-between gap-6 py-[clamp(48px,9vh,96px)]"
            >
              <span>
                <span className="text-eyebrow uppercase text-muted">Siguiente servicio</span>
                <span className="mt-4 block font-display text-[clamp(30px,4vw,58px)] font-medium leading-none tracking-[-0.025em] transition-colors group-hover:text-accent">
                  <span className="mr-4 italic text-accent">{nextService.number}</span>
                  {nextService.title}
                </span>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-ink/28 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </span>
            </a>
          </Section>
        )}
      </main>
      <Footer content={footer} />
    </div>
  );
}
