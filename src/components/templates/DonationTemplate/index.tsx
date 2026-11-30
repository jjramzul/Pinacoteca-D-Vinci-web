import { ArrowLeft, Download } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { Eyebrow } from '@/components/atoms/Eyebrow';
import { Reveal } from '@/components/atoms/Reveal';
import { RichText } from '@/components/atoms/RichText';
import { Section } from '@/components/atoms/Section';
import { SkipLink } from '@/components/atoms/SkipLink';
import { Footer } from '@/components/organisms/Footer';
import { Navbar } from '@/components/organisms/Navbar';
import type { CampaignContent, FooterContent, NavContent } from '@/types/content';
import type { PictureAsset } from '@/types/media';

interface DonationTemplateProps {
  content: CampaignContent;
  /** URL del QR de Bancolombia; sin ella se muestra el aviso de "QR en camino". */
  qr: string | undefined;
  /** URL absoluta de esta página, para compartirla. */
  shareUrl: string;
  nav: NavContent;
  footer: FooterContent;
  brand: { name: string; logo: PictureAsset };
}

const MAIN_ID = 'contenido';
const DONATE_ID = 'donar';

/** Página de la colecta: historia, destino de los aportes y QR de Bancolombia. */
export function DonationTemplate({
  content,
  qr,
  shareUrl,
  nav,
  footer,
  brand,
}: DonationTemplateProps) {
  const { donate } = content;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${content.share.message} ${shareUrl}`)}`;

  return (
    <div className="relative overflow-x-clip">
      <SkipLink targetId={MAIN_ID} />
      <Navbar nav={nav} logo={brand.logo} brandName={brand.name} />
      <main id={MAIN_ID}>
        <Section
          navTheme="light"
          aria-labelledby="campaign-title"
          className="px-gutter pb-section pt-[clamp(104px,15vh,150px)]"
        >
          <a
            href="/"
            className="mb-[clamp(32px,6vh,64px)] inline-flex items-center gap-2 text-label uppercase text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
            Volver al inicio
          </a>

          <div className="grid items-start gap-[clamp(40px,6vw,104px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]">
            {/* Historia */}
            <div className="min-w-0">
              <Reveal>
                <Eyebrow>{content.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal
                as="h1"
                delay={100}
                id="campaign-title"
                className="mt-[clamp(18px,3vh,30px)] text-balance font-display text-[clamp(44px,6.4vw,104px)] font-medium leading-[0.94] tracking-[-0.03em]"
              >
                <RichText content={content.title} emphasisClassName="italic text-accent" />
              </Reveal>
              <Reveal
                as="p"
                delay={200}
                className="mt-[clamp(24px,4vh,40px)] max-w-[52ch] text-[clamp(18px,1.6vw,21px)] leading-[1.6] text-ink"
              >
                {content.lead}
              </Reveal>
              <Reveal delay={200} className="mt-8 lg:hidden">
                <Button href={`#${DONATE_ID}`}>Donar ahora</Button>
              </Reveal>

              <Reveal className="mt-[clamp(36px,6vh,64px)] max-w-[60ch] space-y-5">
                {content.story.map((paragraph) => (
                  <p key={paragraph} className="text-[16.5px] leading-[1.75] text-ink-body">
                    {paragraph}
                  </p>
                ))}
              </Reveal>

              <Reveal className="mt-[clamp(44px,7vh,76px)] max-w-[60ch]">
                <h2 className="mb-5 text-eyebrow uppercase text-muted">{content.usesTitle}</h2>
                <ol>
                  {content.uses.map((use) => (
                    <li
                      key={use.number}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-[clamp(18px,2.4vw,32px)] border-t border-ink/16 py-6 last:border-b"
                    >
                      <span
                        aria-hidden="true"
                        className="font-display text-display-number italic text-accent"
                      >
                        {use.number}
                      </span>
                      <span>
                        <span className="block font-display text-display-item font-medium">
                          {use.title}
                        </span>
                        <span className="mt-2 block text-[15.5px] leading-[1.7] text-ink-body">
                          {use.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="mt-[clamp(36px,6vh,60px)] max-w-[60ch]">
                <p className="font-display text-[clamp(22px,2.2vw,30px)] italic leading-[1.3]">
                  {content.closing}
                </p>
                <p className="mt-4 text-label uppercase text-muted">{content.signature}</p>
              </Reveal>
            </div>

            {/* Donación */}
            <Reveal delay={100} className="lg:sticky lg:top-[clamp(104px,15vh,150px)]">
              <div
                id={DONATE_ID}
                className="scroll-mt-28 border border-ink/16 bg-paper-light p-[clamp(24px,3vw,44px)]"
              >
                <h2 className="font-display text-display-item font-medium">{donate.title}</h2>
                {qr ? (
                  <>
                    <p className="mt-3 text-[15px] leading-[1.7] text-ink-body">
                      {donate.instructions}
                    </p>
                    <div className="mx-auto mt-6 max-w-[320px] bg-white p-4 shadow-hairline">
                      <img
                        src={qr}
                        alt={`Código QR de Bancolombia para donar a ${donate.holder}`}
                        width={288}
                        height={288}
                        className="block aspect-square h-auto w-full object-contain [image-rendering:pixelated]"
                      />
                    </div>
                    <dl className="mt-6 flex items-baseline justify-between gap-4 border-t border-ink/12 pt-4">
                      <dt className="text-label uppercase text-muted">{donate.holderLabel}</dt>
                      <dd className="text-right font-medium">{donate.holder}</dd>
                    </dl>
                    <a
                      href={qr}
                      download="qr-bancolombia-pinacoteca-dvinci"
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-[30px] py-4 text-button font-medium text-paper transition-[transform,background-color,color] duration-200 ease-snap hover:bg-accent hover:text-paper-light active:scale-[0.97]"
                    >
                      <Download aria-hidden="true" className="size-4" strokeWidth={1.8} />
                      {donate.downloadLabel}
                    </a>
                    <p className="mt-4 text-center text-[13px] leading-[1.6] text-muted">
                      {donate.note}
                    </p>
                  </>
                ) : (
                  <div className="mt-6 grid aspect-square place-items-center border border-dashed border-ink/28 bg-stripes p-8 text-center">
                    <p>
                      <span className="block font-display text-[22px] italic">
                        {donate.pendingTitle}
                      </span>
                      <span className="mt-2 block text-[14px] text-muted">
                        {donate.pendingText}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Section>

        <Section
          navTheme="black"
          aria-label="Comparte la colecta"
          className="bg-night px-gutter py-section-md text-paper [--focus-ring:theme(colors.paper.DEFAULT)]"
        >
          <Reveal
            as="p"
            className="max-w-[22ch] text-balance font-display text-display-statement font-medium"
          >
            <RichText content={content.statement} emphasisClassName="italic text-accent" />
          </Reveal>
          <Reveal delay={100} className="mt-[clamp(28px,5vh,48px)] flex flex-wrap gap-3.5">
            <Button href={`#${DONATE_ID}`} variant="secondary" className="text-ink">
              Donar ahora
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-paper/50 px-[30px] py-4 text-button font-medium text-paper transition-[transform,background-color,border-color,color] duration-200 ease-snap hover:border-paper hover:bg-paper hover:text-ink active:scale-[0.97]"
            >
              {content.share.label}
            </a>
          </Reveal>
        </Section>
      </main>
      <Footer content={footer} />
    </div>
  );
}
