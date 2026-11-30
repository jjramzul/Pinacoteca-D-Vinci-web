import { useCallback, useEffect, useRef, useState } from 'react';
import { loadScript } from '@/lib/loadScript';

const API_VERSION = '1.12.1';
const API_URL = `https://static.sketchfab.com/api/sketchfab-viewer-${API_VERSION}.js`;
/** Tiempo máximo de espera de 'viewerready' antes de mostrar el visor igualmente. */
const READY_TIMEOUT_MS = 8000;
/** Tope de espera a que el navegador esté ocioso antes de arrancar el visor. */
const IDLE_TIMEOUT_MS = 3000;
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

/**
 * waiting: esperando a que la página termine de cargar · idle: conexión lenta o
 * ahorro de datos, el visor solo arranca si la persona lo pide · loading: cargando
 * · ready: visible · error: falló la carga.
 */
export type ViewerStatus = 'waiting' | 'idle' | 'loading' | 'ready' | 'error';

interface SketchfabViewerOptions {
  modelId: string;
  autospin: number;
}

interface ConnectionInfo {
  saveData?: boolean;
  effectiveType?: string;
}

/** El modelo pesa varios MB: con ahorro de datos o 2G no se descarga sin permiso. */
function isConstrainedConnection(): boolean {
  const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? '');
}

/**
 * Carga el visor de Sketchfab (WebGL, ~67k caras). Espera a que la página termine
 * de cargar y el navegador esté ocioso, para que el modelo no compita con el HTML,
 * las fuentes y las fotos del primer pantallazo. `start` lo arranca a mano
 * (reintento tras un error o conexión limitada).
 */
export function useSketchfabViewer({ modelId, autospin }: SketchfabViewerOptions) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState<ViewerStatus>('waiting');

  // Decide cuándo arrancar: tras `load` + inactividad, salvo conexión limitada.
  useEffect(() => {
    if (status !== 'waiting') return;

    let idleHandle: number | undefined;
    let timerHandle: ReturnType<typeof setTimeout> | undefined;
    const begin = () => setStatus(isConstrainedConnection() ? 'idle' : 'loading');
    const schedule = () => {
      if ('requestIdleCallback' in window) {
        idleHandle = window.requestIdleCallback(begin, { timeout: IDLE_TIMEOUT_MS });
      } else {
        timerHandle = setTimeout(begin, 200);
      }
    };

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      window.removeEventListener('load', schedule);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      clearTimeout(timerHandle);
    };
  }, [status]);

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
