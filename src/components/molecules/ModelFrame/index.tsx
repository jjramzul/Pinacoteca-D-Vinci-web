import type { CSSProperties } from 'react';
import { Play } from 'lucide-react';
import { LoopVideo } from '@/components/atoms/LoopVideo';
import { Picture } from '@/components/atoms/Picture';
import { ModelCredit } from '@/components/molecules/ModelCredit';
import { useSketchfabViewer } from '@/hooks/useSketchfabViewer';
import { cn } from '@/lib/cn';
import type { HeroContent } from '@/types/content';
import type { PictureAsset } from '@/types/media';

interface ModelFrameProps {
  model: HeroContent['model'];
  /** URL del marco tallado usado como border-image. */
  frameImage: string;
  /** Captura del modelo: se ve al instante y el visor 3D la cubre al estar listo. */
  poster: PictureAsset;
}

/**
 * Marco dorado con el Hombre de Vitruvio en 3D. Muestra una captura del modelo al
 * instante; el visor arranca cuando la página ya cargó (ver useSketchfabViewer) y
 * se funde sobre ella. El botón aparece si la carga falla o si la conexión es
 * limitada (ahorro de datos / 2G), para no descargar el modelo sin permiso.
 * En móvil (< md) no hay marco: el modelo ocupa todo el hero como fondo.
 */
export function ModelFrame({ model, frameImage, poster }: ModelFrameProps) {
  const { iframeRef, status, start } = useSketchfabViewer({
    modelId: model.sketchfabId,
    autospin: model.autospin,
  });
  const frameStyle = { '--frame-image': `url("${frameImage}")` } as CSSProperties;

  return (
    <div className="relative min-w-0 self-stretch max-md:absolute max-md:inset-0 max-md:-z-10">
      {/* Solo móvil: velo del color del papel para que el texto se lea sobre el modelo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[66%] bg-gradient-to-b from-paper/90 via-paper/70 to-transparent md:hidden"
      />
      <div className="flex h-full flex-col items-stretch justify-center max-md:justify-end max-md:pb-[clamp(18px,3.5vh,40px)]">
        <div className="frame-stage relative grid min-h-0 flex-1 place-items-center max-md:absolute max-md:inset-0">
          <div className="frame-box relative drop-shadow-frame max-md:aspect-auto max-md:h-full max-md:w-full max-md:drop-shadow-none">
            <div
              className="frame-canvas absolute overflow-hidden bg-warm max-md:inset-0"
              aria-busy={status === 'loading'}
            >
              <Picture
                picture={poster}
                alt=""
                sizes="(min-width: 768px) 28vw, 100vw"
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {status === 'error' || status === 'idle' ? (
                <button
                  type="button"
                  onClick={start}
                  aria-label={`${model.launchLabel}: ${model.title}`}
                  className="absolute inset-0 flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 text-ink"
                >
                  {model.previewVideo && (
                    <LoopVideo
                      video={model.previewVideo}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <span className="relative grid size-14 place-items-center rounded-full border border-ink/28 bg-paper/85 text-accent">
                    <Play aria-hidden="true" className="size-5 fill-current" strokeWidth={1.5} />
                  </span>
                  <span className="relative rounded-full bg-paper/85 px-3 py-1 text-[11px] uppercase tracking-[0.22em]">
                    {status === 'error' ? model.errorLabel : model.launchLabel}
                  </span>
                </button>
              ) : (
                <>
                  <iframe
                    ref={iframeRef}
                    title={model.title}
                    allow="autoplay; fullscreen; xr-spatial-tracking"
                    allowFullScreen
                    className={cn(
                      'absolute -left-16 -top-12 block h-[calc(100%+104px)] w-[calc(100%+128px)] border-0 bg-transparent opacity-0 transition-opacity duration-900',
                      // Táctil (celular, tablet) o pantalla angosta: el modelo solo gira solo,
                      // no se puede mover y no capta el scroll. Se conserva el sobredimensionado
                      // del iframe: recorta la interfaz de Sketchfab.
                      'max-md:pointer-events-none [@media(hover:none)]:pointer-events-none',
                      status === 'ready' && 'opacity-100',
                    )}
                  />
                  {/* Escudo táctil: los gestos sobre el modelo llegan a la página (scroll)
                      y nunca al visor, incluso en navegadores que ignoran pointer-events
                      en iframes. */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 hidden max-md:block [@media(hover:none)]:block"
                  />
                </>
              )}
            </div>
            <div
              aria-hidden="true"
              style={frameStyle}
              className="frame-border pointer-events-none absolute inset-0 z-[2] max-md:hidden"
            />
          </div>
        </div>
        <ModelCredit model={model.credit.model} author={model.credit.author} />
      </div>
    </div>
  );
}
