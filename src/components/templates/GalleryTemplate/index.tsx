import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/atoms/Reveal';
import { Section } from '@/components/atoms/Section';
import { SkipLink } from '@/components/atoms/SkipLink';
import { ArtworkCard } from '@/components/molecules/ArtworkCard';
import { ArtworkLightbox } from '@/components/organisms/ArtworkLightbox';
import { CampaignBanner } from '@/components/organisms/CampaignBanner';
import { withBannerOffset } from '@/components/organisms/CampaignBanner/offset';
import { Footer } from '@/components/organisms/Footer';
import { Navbar } from '@/components/organisms/Navbar';
import { campaign } from '@/data/campaign';
import type { FooterContent, GalleryPageContent, NavContent } from '@/types/content';
import type { PictureAsset } from '@/types/media';

interface GalleryTemplateProps {
  content: GalleryPageContent;
  nav: NavContent;
  footer: FooterContent;
  brand: { name: string; logo: PictureAsset };
}

const MAIN_ID = 'contenido';

/** Página /galeria/: cuadrícula de obras disponibles; cada una se amplía con su ficha. */
export function GalleryTemplate({ content, nav, footer, brand }: GalleryTemplateProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="relative overflow-x-clip pt-[var(--banner-h)]" style={withBannerOffset}>
      <SkipLink targetId={MAIN_ID} />
      <CampaignBanner content={campaign} />
      <Navbar nav={nav} logo={brand.logo} brandName={brand.name} />
      <main id={MAIN_ID}>
        <Section
          navTheme="light"
          aria-labelledby="gallery-title"
          className="pb-section pt-[clamp(104px,15vh,150px)]"
        >
          <div className="px-gutter">
            <a
              href="/"
              className="mb-[clamp(28px,5vh,56px)] inline-flex items-center gap-2 text-label uppercase text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
              Volver al inicio
            </a>
          </div>

          <Reveal className="mb-[clamp(40px,7vh,84px)] flex flex-wrap items-end justify-between gap-6 px-gutter">
            <div>
              <p className="mb-4 text-eyebrow uppercase text-muted">{content.kicker}</p>
              <h1
                id="gallery-title"
                className="font-display text-[clamp(40px,5.6vw,88px)] font-medium leading-[0.96] tracking-[-0.03em]"
              >
                {content.title}
              </h1>
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed text-ink-body md:text-base">
              {content.intro}
            </p>
          </Reveal>

          <ul className="grid grid-cols-1 gap-x-5 gap-y-11 px-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-14">
            {content.artworks.map((artwork, index) => (
              <li key={artwork.id}>
                <ArtworkCard
                  artwork={artwork}
                  contactEmail={content.contactEmail}
                  onOpen={() => setOpenIndex(index)}
                  eager={index < 4}
                />
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer content={footer} />

      <ArtworkLightbox
        artworks={content.artworks}
        index={openIndex}
        contactEmail={content.contactEmail}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </div>
  );
}
