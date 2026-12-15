/**
 * Spotlight que sigue al cursor.
 *
 * Cualquier elemento con `[data-spotlight]` recibe las variables CSS
 * `--mx` y `--my` (posición del puntero relativa al elemento, en px).
 * El CSS de cada componente decide qué hacer con ellas (brillo del borde
 * en las tarjetas, rejilla iluminada en el hero…).
 *
 * Un único listener delegado en `document`: funciona también con
 * elementos renderizados después por React. Solo con ratón y nunca con
 * `prefers-reduced-motion`.
 */
export function initSpotlight(): void {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let frame = 0;
  let pending: { el: HTMLElement; x: number; y: number } | null = null;

  const flush = () => {
    frame = 0;
    if (!pending) return;
    const { el, x, y } = pending;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${x - rect.left}px`);
    el.style.setProperty('--my', `${y - rect.top}px`);
    pending = null;
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !finePointer.matches || reduceMotion.matches) return;
      const target = event.target instanceof Element ? event.target : null;
      const el = target?.closest<HTMLElement>('[data-spotlight]');
      if (!el) return;
      pending = { el, x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(flush);
    },
    { passive: true },
  );
}
