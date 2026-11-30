import { artworkInquiryHref, artworkSpecs } from '@/lib/artwork';
import type { Artwork } from '@/types/content';

interface ArtworkCardProps {
  artwork: Artwork;
  contactEmail: string;
  /** Abre la obra ampliada (ArtworkLightbox). */
  onOpen: () => void;
  eager?: boolean;
}

/** Tarjeta de obra: imagen ampliable, ficha técnica, precio y consulta por correo. */
export function ArtworkCard({ artwork, contactEmail, onOpen, eager = false }: ArtworkCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ampliar ${artwork.title}, de ${artwork.artist}`}
        className="relative mb-5 grid aspect-[4/3] cursor-zoom-in place-items-center overflow-hidden bg-paper-light"
      >
        <img
          src={artwork.image}
          alt={`${artwork.title}, obra de ${artwork.artist}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-contain p-3 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025] sm:p-4"
        />
        <span className="absolute left-3 top-3 bg-paper/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink-body">
          Disponible
        </span>
      </button>

      <div className="flex flex-1 flex-col">
        <p className="mb-2 text-[10px] uppercase tracking-[0.19em] text-muted">{artwork.artist}</p>
        <h2 className="font-display text-display-item text-ink">
          <button
            type="button"
            onClick={onOpen}
            className="text-left transition-colors hover:text-accent"
          >
            {artwork.title}
          </button>
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-body">
          {artwork.description}
        </p>
        <p className="mt-3 text-[12px] leading-relaxed text-muted">{artworkSpecs(artwork)}</p>

        {/* mt-auto alinea precio y consulta al pie aunque las fichas tengan distinto largo */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3 border-t border-ink/12 pt-4">
            <p className="font-display text-[19px] leading-none text-ink">{artwork.price}</p>
            <a
              href={artworkInquiryHref(contactEmail, artwork)}
              aria-label={`Consultar por correo sobre ${artwork.title}, obra de ${artwork.artist}`}
              className="inline-flex items-center gap-2 border-b border-accent pb-1 text-cta text-ink transition-colors hover:text-accent"
            >
              Consultar <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
