/**
 * Formateadores por idioma con `Intl`. Puros: reciben `now` para que el HTML
 * generado en build y el hidratado en cliente coincidan.
 */

import { defaultLocale, type Locale } from '../i18n/config';

const DAY = 24 * 60 * 60 * 1000;

// Un formateador por idioma (crearlos es relativamente caro).
const relativeFormats = new Map<Locale, Intl.RelativeTimeFormat>();
const dateFormats = new Map<Locale, Intl.DateTimeFormat>();

function relativeFormat(locale: Locale): Intl.RelativeTimeFormat {
  let format = relativeFormats.get(locale);
  if (!format) {
    format = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    relativeFormats.set(locale, format);
  }
  return format;
}

function dateFormat(locale: Locale): Intl.DateTimeFormat {
  let format = dateFormats.get(locale);
  if (!format) {
    format = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    dateFormats.set(locale, format);
  }
  return format;
}

/**
 * '2026-10-30T…' → 'hace 2 meses' · 'ayer' · 'hoy' · 'hace 3 semanas'
 *                → '2 months ago' · 'yesterday' · 'today' · '3 weeks ago' (en)
 */
export function formatRelativeTime(iso: string, now: number | Date = Date.now(), locale: Locale = defaultLocale): string {
  const nowMs = typeof now === 'number' ? now : now.getTime();
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return '';
  const days = Math.max(0, Math.floor((nowMs - then) / DAY));
  const rtf = relativeFormat(locale);

  if (days < 7) return rtf.format(-days, 'day');
  if (days < 30) return rtf.format(-Math.floor(days / 7), 'week');
  if (days < 365) return rtf.format(-Math.max(1, Math.round(days / 30.44)), 'month');
  return rtf.format(-Math.max(1, Math.floor(days / 365)), 'year');
}

/** '2026-10-30T…' → '30 de octubre de 2026' · 'October 30, 2026' (en). */
export function formatDate(iso: string, locale: Locale = defaultLocale): string {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? '' : dateFormat(locale).format(time);
}

/** 85.24 → '85%' · 0.4 → '<1%'. */
export function formatPercent(value: number): string {
  if (value > 0 && value < 1) return '<1%';
  return `${Math.round(value)}%`;
}
