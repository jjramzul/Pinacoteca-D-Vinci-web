import { useCallback, useEffect, useRef, useState } from 'react';
import { loadScript } from '@/lib/loadScript';

const API_VERSION = '1.12.1';
const API_URL = `https://static.sketchfab.com/api/sketchfab-viewer-${API_VERSION}.js`;
/** Tiempo máximo de espera de 'viewerready' antes de mostrar el visor igualmente. */
const READY_TIMEOUT_MS = 8000;
/** Color #E9DFC6 (warm) en RGB normalizado: el visor se funde con el lienzo del marco. */
const CANVAS_RGB: [number, number, number] = [0.914, 0.874, 0.776];

/** Visor limpio: sin UI, sin marca de agua, sin zoom con la rueda. */
const VIEWER_OPTIONS = {
  autostart: 1,
  preload: 1,
  transparent: 1,
  scrollwheel: 0,
  dnt: 1,
  ui_theme: 'dark',
  ...Object.fromEntries(
    [
      'loading',
      'general_controls',
      'watermark',
      'watermark_link',
      'infos',
      'controls',
      'stop',
      'help',
      'hint',
      'settings',
      'inspector',
      'annotations',
      'fullscreen',
      'vr',
      'ar',
      'animations',
    ].map((option) => [`ui_${option}`, 0]),
  ),
};

export type ViewerStatus = 'loading' | 'ready' | 'error';

interface SketchfabViewerOptions {
  modelId: string;
  autospin: number;
}

/**
 * Carga el visor de Sketchfab (WebGL, ~67k caras) automáticamente al montar.
 * `start` permite reintentar si la carga falla.
 */
export function useSketchfabViewer({ modelId, autospin }: SketchfabViewerOptions) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState<ViewerStatus>('loading');

  useEffect(() => {
    const iframe = iframeRef.current;
    if (status !== 'loading' || !iframe || iframe.dataset.initialized) return;
    iframe.dataset.initialized = 'true';

    let fallback: ReturnType<typeof setTimeout> | undefined;
    const fail = () => {
      window.clearTimeout(fallback);
      setStatus('error');
    };

    loadScript(API_URL)
      .then(() => {
        if (!window.Sketchfab) throw new Error('Sketchfab API no disponible');
        new window.Sketchfab(API_VERSION, iframe).init(modelId, {
          ...VIEWER_OPTIONS,
          autospin,
          success: (api) => {
            // Listener antes de start(): evita perder 'viewerready' si se emite de inmediato.
            api.addEventListener('viewerready', () => {
              window.clearTimeout(fallback);
              api.setBackground({ color: CANVAS_RGB }, () => undefined);
              setStatus('ready');
            });
            api.start();
            // Respaldo: si el evento nunca llega, mostrar el iframe igualmente.
            fallback = setTimeout(() => setStatus('ready'), READY_TIMEOUT_MS);
          },
          // Sketchfab puede avisar de "No Hardware Support" y aun así renderizar el
          // modelo: no se descarta el visor, se espera a 'viewerready' o al respaldo.
          error: (reason?: unknown) => console.warn('Sketchfab:', reason),
        });
      })
      .catch(fail);
  }, [status, modelId, autospin]);

  const start = useCallback(() => setStatus('loading'), []);

  return { iframeRef, status, start };
}
