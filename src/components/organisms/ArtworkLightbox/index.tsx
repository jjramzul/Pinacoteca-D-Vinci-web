import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { artworkRef, artworkSpecs, artworkWhatsappHref } from '@/lib/artwork';
import type { Artwork } from '@/types/content';

interface ArtworkLightboxProps {
  artworks: readonly Artwork[];
  /** Obra abierta; null = cerrado. */
  index: number | null;
  contactEmail: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const navButton =
  'grid size-11 place-items-center rounded-full border border-ink/28 bg-paper-light transition-colors hover:border-ink hover:bg-ink hover:text-paper';

/**
 * Obra ampliada con su ficha completa. Usa <dialog> nativo en modo modal:
 * el navegador gestiona el foco, Escape y el contenido inerte de fondo.
 * Flechas del teclado para pasar de obra; clic fuera del panel para cerrar.
 */
export function ArtworkLightbox({
  artworks,
  index,
  contactEmail,
  onClose,
  onNavigate,
}: ArtworkLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const artwork = index === null ? undefined : artworks[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (artwork && !dialog.open) dialog.showModal();
    else if (!artwork && dialog.open) dialog.close();
  }, [artwork]);

  const step = (delta: number) => {
    if (index === null) return;
    onNavigate((index + delta + artworks.length) % artworks.length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'ArrowLeft') step(-1);
  };

  // Un clic directamente sobre el <dialog> es un clic en el fondo (fuera del panel).
  const onBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- teclado y clic en el fondo complementan los botones visibles
    <dialog
      ref={dialogRef}
      aria-labelledby="artwork-title"
      onClose={onClose}
      onClick={onBackdropClick}
      onKeyDown={onKeyDown}
      className="artwork-lightbox m-auto h-[min(100dvh,920px)] max-h-none w-[min(100vw-24px,1280px)] max-w-none bg-paper p-0 text-ink backdrop:bg-ink/80 sm:h-[min(100dvh-48px,920px)]"
    >
      {artwork && (
        <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1.5fr)_minmax(340px,1fr)] lg:grid-rows-1">
          <div className="relative grid min-h-0 place-items-center bg-paper-light p-[clamp(16px,3vw,48px)]">
            <img
              key={artwork.id}
              src={artwork.image}
              alt={`${artwork.title}, obra de ${artwork.artist}`}
              className="max-h-full max-w-full object-contain shadow-[0_18px_40px_rgba(20,17,14,0.18)]"
            />
          </div>

          <div className="flex max-h-[45dvh] flex-col overflow-y-auto px-[clamp(20px,3vw,48px)] py-[clamp(20px,4vh,44px)] lg:max-h-none">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-[15px] italic text-muted">
                {String((index ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(artworks.length).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink hover:text-paper"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-[clamp(16px,4vh,40px)] text-[10.5px] uppercase tracking-[0.19em] text-muted">
              {artwork.artist}
            </p>
            <h2
              id="artwork-title"
              className="mt-3 font-display text-[clamp(30px,3vw,46px)] font-medium leading-[1.02] tracking-[-0.025em]"
            >
              {artwork.title}
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">{artworkSpecs(artwork)}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-soft">
              Ref. {artworkRef(artwork)}
            </p>
            <p className="mt-5 text-[15px] leading-[1.7] text-ink-body">{artwork.description}</p>

            <div className="mt-auto pt-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink/12 pt-5">
                <p className="font-display text-[24px] leading-none">{artwork.price}</p>
                <a
                  href={artworkWhatsappHref(contactEmail, artwork)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-button font-medium text-paper transition-colors hover:bg-accent hover:text-paper-light"
                >
                  <MessageCircle aria-hidden="true" className="size-[18px]" strokeWidth={1.6} />
                  Consultar por esta obra
                  <span className="sr-only"> por WhatsApp (se abre en una pestaña nueva)</span>
                </a>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Obra anterior"
                  className={navButton}
                >
                  <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Obra siguiente"
                  className={navButton}
                >
                  <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
