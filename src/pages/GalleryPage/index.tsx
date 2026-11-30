import { useEffect } from 'react';
import { GalleryTemplate } from '@/components/templates/GalleryTemplate';
import { galleryPage } from '@/data/gallery';
import { homeContent } from '@/data/home';
import { media } from '@/data/media';
import { linksFromInnerPage } from '@/data/navigation';
import { site } from '@/data/site';

const nav = {
  links: linksFromInnerPage(homeContent.nav.links),
  cta: homeContent.nav.cta,
};
const footer = { ...homeContent.footer, links: linksFromInnerPage(homeContent.footer.links) };

export function GalleryPage() {
  // En producción el <title> ya viene prerenderizado; esto cubre el modo dev.
  useEffect(() => {
    document.title = galleryPage.seo.title;
  }, []);

  return (
    <GalleryTemplate
      content={galleryPage}
      nav={nav}
      footer={footer}
      brand={{ name: site.shortName, logo: media.logo }}
    />
  );
}
