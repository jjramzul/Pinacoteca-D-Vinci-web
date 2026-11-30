import type { CSSProperties } from 'react';

/** Alto fijo del banner de la colecta. La navbar y el contenido se desplazan con var(--banner-h). */
const BANNER_HEIGHT = '44px';

/** Estilo para el contenedor raíz de una página que muestra el banner. */
export const withBannerOffset = { '--banner-h': BANNER_HEIGHT } as CSSProperties;
