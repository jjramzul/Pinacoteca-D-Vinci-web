import { useEffect } from 'react';
import { ServiceTemplate } from '@/components/templates/ServiceTemplate';
import { homeContent } from '@/data/home';
import { media } from '@/data/media';
import { linksFromInnerPage } from '@/data/navigation';
import { services, serviceTitle } from '@/data/services';
import { site } from '@/data/site';
import type { ServiceDetail } from '@/types/content';

const nav = {
  links: linksFromInnerPage(homeContent.nav.links),
  cta: homeContent.nav.cta,
};
const footer = { ...homeContent.footer, links: linksFromInnerPage(homeContent.footer.links) };

export function ServicePage({ service }: { service: ServiceDetail }) {
  // En producción el <title> ya viene prerenderizado; esto cubre el modo dev.
  useEffect(() => {
    document.title = serviceTitle(service);
  }, [service]);

  return (
    <ServiceTemplate
      service={service}
      services={services}
      nav={nav}
      footer={footer}
      brand={{ name: site.shortName, logo: media.logo }}
    />
  );
}
