/**
 * Reveal escalonado al hacer scroll.
 *
 * - `[data-reveal]` aparece al entrar en pantalla (clase `.is-visible`).
 * - Dentro de `[data-reveal-group]`, cada hijo recibe `--reveal-index`
 *   para escalonar la animación.
 * - Sin IntersectionObserver o con `prefers-reduced-motion`, todo se muestra
 *   directamente. Sin JS, el CSS no oculta nada (depende de `html.js`).
 */
export function initReveal(): void {
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, index) => {
      el.style.setProperty('--reveal-index', String(Math.min(index, 8)));
    });
  });

  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  );

  elements.forEach((el) => observer.observe(el));
}
