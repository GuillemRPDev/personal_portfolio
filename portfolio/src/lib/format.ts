/**
 * Formateadores en español. Puros: reciben `now` para que el HTML generado
 * en build y el hidratado en cliente coincidan.
 */

const DAY = 24 * 60 * 60 * 1000;

const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
const dateFormat = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' });

/** '2026-10-30T…' → 'hace 2 meses' · 'ayer' · 'hoy' · 'hace 3 semanas'. */
export function formatRelativeTime(iso: string, now: number | Date = Date.now()): string {
  const nowMs = typeof now === 'number' ? now : now.getTime();
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return '';
  const days = Math.max(0, Math.floor((nowMs - then) / DAY));

  if (days < 7) return rtf.format(-days, 'day');
  if (days < 30) return rtf.format(-Math.floor(days / 7), 'week');
  if (days < 365) return rtf.format(-Math.max(1, Math.round(days / 30.44)), 'month');
  return rtf.format(-Math.max(1, Math.floor(days / 365)), 'year');
}

/** '2026-10-30T…' → '30 de octubre de 2026'. */
export function formatDate(iso: string): string {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? '' : dateFormat.format(time);
}

/** 85.24 → '85%' · 0.4 → '<1%'. */
export function formatPercent(value: number): string {
  if (value > 0 && value < 1) return '<1%';
  return `${Math.round(value)}%`;
}
