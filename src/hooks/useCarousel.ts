import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Estado de un carrusel de diapositivas completas con autoavance.
 *
 * El avance no usa temporizadores: lo dispara el `animationend` de la barra de
 * progreso de la diapositiva activa, así la barra y el cambio siempre van a la
 * par y pausar es solo congelar la animación (`animation-play-state`).
 *
 * Se pausa con el ratón encima, con el foco dentro, fuera de pantalla, o si el
 * usuario lo pide. Con `prefers-reduced-motion` arranca sin autoavance.
 */
export function useCarousel<T extends HTMLElement>(count: number) {
  const rootRef = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  /** null = sin elección del usuario (se respeta prefers-reduced-motion). */
  const [autoplayChoice, setAutoplayChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const autoplay = autoplayChoice ?? !reducedMotion;
  const playing = autoplay && inView && !hovered && !focused;

  const goTo = useCallback((target: number) => setIndex((target + count) % count), [count]);
  const next = useCallback(() => setIndex((current) => (current + 1) % count), [count]);
  const prev = useCallback(() => setIndex((current) => (current - 1 + count) % count), [count]);
  const toggleAutoplay = useCallback(() => setAutoplayChoice(!autoplay), [autoplay]);

  const rootHandlers = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(true);
    },
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: (event: FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
    },
  };

  return { rootRef, rootHandlers, index, goTo, next, prev, autoplay, playing, toggleAutoplay };
}
