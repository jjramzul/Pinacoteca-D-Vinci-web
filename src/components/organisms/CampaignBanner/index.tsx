import { ArrowRight } from 'lucide-react';
import { RichText } from '@/components/atoms/RichText';
import type { CampaignContent } from '@/types/content';

interface CampaignBannerProps {
  content: CampaignContent;
}

/** Franja fija sobre la navbar que lleva a la página de la colecta. */
export function CampaignBanner({ content }: CampaignBannerProps) {
  const { banner } = content;
  return (
    <aside
      aria-label="Colecta"
      className="fixed inset-x-0 top-0 z-[55] h-[var(--banner-h)] bg-ink text-paper [--focus-ring:theme(colors.paper.DEFAULT)]"
    >
      <a
        href={content.path}
        className="group flex h-full items-center justify-center gap-x-4 px-gutter text-nav text-paper"
      >
        <span className="min-w-0 truncate text-night-text">
          <span className="sm:hidden">
            <RichText
              content={banner.shortMessage}
              emphasisClassName="font-display text-[15px] italic text-paper"
            />
          </span>
          <span className="hidden sm:inline">
            <RichText
              content={banner.message}
              emphasisClassName="font-display text-[15px] italic text-paper"
            />
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 border-b border-accent pb-px font-medium text-paper transition-colors group-hover:text-accent">
          <span className="sm:hidden">{banner.shortCtaLabel}</span>
          <span className="hidden sm:inline">{banner.ctaLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 ease-snap group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </span>
      </a>
    </aside>
  );
}
