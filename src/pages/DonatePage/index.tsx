import { useEffect } from 'react';
import { DonationTemplate } from '@/components/templates/DonationTemplate';
import { campaign, campaignQr } from '@/data/campaign';
import { homeContent } from '@/data/home';
import { media } from '@/data/media';
import { linksFromInnerPage } from '@/data/navigation';
import { site } from '@/data/site';
import { absoluteUrl } from '@/seo/absoluteUrl';

const nav = {
  links: linksFromInnerPage(homeContent.nav.links),
  cta: linksFromInnerPage([homeContent.nav.cta])[0] ?? homeContent.nav.cta,
};
const footer = { ...homeContent.footer, links: linksFromInnerPage(homeContent.footer.links) };

export function DonatePage() {
  // En producción el <title> ya viene prerenderizado; esto cubre el modo dev.
  useEffect(() => {
    document.title = campaign.seo.title;
  }, []);

  return (
    <DonationTemplate
      content={campaign}
      qr={campaignQr}
      shareUrl={absoluteUrl(campaign.path)}
      nav={nav}
      footer={footer}
      brand={{ name: site.shortName, logo: media.logo }}
    />
  );
}
