import { useEffect } from 'react';
import { ContactTemplate } from '@/components/templates/ContactTemplate';
import { contactPage } from '@/data/contact';
import { homeContent } from '@/data/home';
import { media } from '@/data/media';
import { linksFromInnerPage } from '@/data/navigation';
import { site } from '@/data/site';

const nav = {
  links: linksFromInnerPage(homeContent.nav.links),
  cta: homeContent.nav.cta,
};
const footer = { ...homeContent.footer, links: linksFromInnerPage(homeContent.footer.links) };

export function ContactPage() {
  // En producción el <title> ya viene prerenderizado; esto cubre el modo dev.
  useEffect(() => {
    document.title = contactPage.seo.title;
  }, []);

  return (
    <ContactTemplate
      content={contactPage}
      nav={nav}
      footer={footer}
      brand={{ name: site.shortName, logo: media.logo }}
    />
  );
}
