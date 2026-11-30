import type { ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Eyebrow } from '@/components/atoms/Eyebrow';
import { SocialIcon } from '@/components/atoms/SocialIcon';
import { Reveal } from '@/components/atoms/Reveal';
import { Section } from '@/components/atoms/Section';
import { SkipLink } from '@/components/atoms/SkipLink';
import { CampaignBanner } from '@/components/organisms/CampaignBanner';
import { withBannerOffset } from '@/components/organisms/CampaignBanner/offset';
import { Footer } from '@/components/organisms/Footer';
import { Navbar } from '@/components/organisms/Navbar';
import { campaign } from '@/data/campaign';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';
import { contact, mapsEmbedSrc, mapsHref, whatsappHref } from '@/lib/contact';
import type { ContactPageContent, FooterContent, NavContent } from '@/types/content';
import type { PictureAsset } from '@/types/media';

interface ContactTemplateProps {
  content: ContactPageContent;
  nav: NavContent;
  footer: FooterContent;
  brand: { name: string; logo: PictureAsset };
}

const MAIN_ID = 'contenido';

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
}

/** Tarjeta de un dato de contacto (etiqueta + valor). */
function ContactCard({ icon, label, children, className }: ContactCardProps) {
  return (
    <li
      className={cn(
        'flex gap-4 rounded-2xl border border-ink/12 bg-paper-light px-6 py-6',
        className,
      )}
    >
      <span aria-hidden="true" className="mt-0.5 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted">{label}</p>
        {children}
      </div>
    </li>
  );
}

const value = 'text-[18px] leading-snug text-ink md:text-[20px]';
const valueLink = `${value} transition-colors hover:text-accent`;
const iconProps = { className: 'size-5', strokeWidth: 1.5 } as const;

/** Página /contacto/: datos de contacto, WhatsApp, redes y mapa de ubicación. */
export function ContactTemplate({ content, nav, footer, brand }: ContactTemplateProps) {
  const whatsapp = whatsappHref(content.whatsapp.message);

  return (
    <div className="relative overflow-x-clip pt-[var(--banner-h)]" style={withBannerOffset}>
      <SkipLink targetId={MAIN_ID} />
      <CampaignBanner content={campaign} />
      <Navbar nav={nav} logo={brand.logo} brandName={brand.name} />
      <main id={MAIN_ID}>
        <Section
          navTheme="light"
          aria-labelledby="contact-title"
          className="px-gutter pb-section pt-[clamp(104px,15vh,150px)]"
        >
          <a
            href="/"
            className="mb-[clamp(28px,5vh,56px)] inline-flex items-center gap-2 text-label uppercase text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
            Volver al inicio
          </a>

          <div className="grid items-start gap-[clamp(36px,5vw,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="min-w-0">
              <Reveal>
                <Eyebrow>{content.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal
                as="h1"
                delay={100}
                id="contact-title"
                className="mt-[clamp(18px,3vh,30px)] font-display text-[clamp(40px,5.6vw,88px)] font-medium leading-[0.96] tracking-[-0.03em]"
              >
                {content.title}
              </Reveal>
              <Reveal
                as="p"
                delay={200}
                className="mt-6 max-w-[52ch] text-[16.5px] leading-[1.75] text-ink-body"
              >
                {content.intro}
              </Reveal>

              {(whatsapp || site.social.length > 0) && (
                <Reveal
                  delay={200}
                  className="mt-8 flex flex-wrap items-center justify-between gap-3"
                >
                  {whatsapp && (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-ink px-[30px] py-4 text-button font-medium text-paper transition-[transform,background-color,color] duration-200 ease-snap hover:bg-accent hover:text-paper-light active:scale-[0.97]"
                    >
                      <MessageCircle aria-hidden="true" className="size-[18px]" strokeWidth={1.6} />
                      {content.whatsapp.label}
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  )}
                  {site.social.length > 0 && (
                    <ul aria-label="Redes sociales" className="ml-auto flex gap-3">
                      {site.social.map((profile) => (
                        <li key={profile.url}>
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${profile.name} (se abre en una pestaña nueva)`}
                            className="grid size-[52px] place-items-center rounded-full border border-ink/28 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                          >
                            <SocialIcon name={profile.name} className="size-5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              )}

              <Reveal delay={300} className="mt-[clamp(32px,5vh,52px)]">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {contact.phoneHref && (
                    <ContactCard icon={<Phone {...iconProps} />} label="Teléfono">
                      <a href={contact.phoneHref} className={valueLink}>
                        {contact.phoneLabel}
                      </a>
                    </ContactCard>
                  )}
                  {site.address.streetAddress && (
                    <ContactCard icon={<MapPin {...iconProps} />} label="Dirección">
                      <p className={value}>{site.address.streetAddress}</p>
                      <p className="mt-1 text-sm text-muted">
                        {[site.address.neighborhood, site.address.locality, site.address.region]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                      <a
                        href={mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 border-b border-accent pb-0.5 text-cta transition-colors hover:text-accent"
                      >
                        {content.directionsLabel}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
                        <span className="sr-only"> (Google Maps, pestaña nueva)</span>
                      </a>
                    </ContactCard>
                  )}
                  {contact.emailHref && (
                    <ContactCard
                      icon={<Mail {...iconProps} />}
                      label="Correo electrónico"
                      className="sm:col-span-2 lg:col-span-1 xl:col-span-2"
                    >
                      <a href={contact.emailHref} className={`${valueLink} break-words`}>
                        {site.email}
                      </a>
                    </ContactCard>
                  )}
                </ul>
              </Reveal>
            </div>

            {site.address.streetAddress && (
              <Reveal delay={100} className="lg:sticky lg:top-[calc(var(--banner-h,0px)+110px)]">
                <div className="aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-2xl border border-ink/12 bg-warm max-lg:aspect-[4/3]">
                  <iframe
                    title={`Mapa: ${contact.address}`}
                    src={mapsEmbedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 grayscale-[35%] sepia-[15%]"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </Section>
      </main>
      <Footer content={footer} />
    </div>
  );
}
