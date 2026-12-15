/**
 * i18n: traducción, rutas por idioma y textos localizados de datos.
 *
 * Puro y sin dependencias de Astro: lo usan las páginas `.astro`, los
 * componentes React (también las islas, que reciben `locale` como prop)
 * y los tests de Jest.
 *
 *   const t = getTranslations(locale);
 *   t('nav.projects')                         → 'Proyectos' | 'Projects'
 *   t('card.updated', { time: 'hace 2 días' }) → 'Actualizado hace 2 días'
 *   t.plural('explorer.count', 3)             → '3 proyectos' | '3 projects'
 */

import { defaultLocale, isLocale, locales, type Locale } from './config';
import { en } from './en';
import { es, type Messages } from './es';

export { defaultLocale, isLocale, localeMeta, locales, type Locale } from './config';
export type { Messages } from './es';

export const dictionaries: Record<Locale, Messages> = { es, en };

/* -------------------------------------------------------------------------- */
/*  Traducción                                                                */
/* -------------------------------------------------------------------------- */

export type MessageKey = keyof Messages;

/** Claves con plural: 'explorer.count' si existen 'explorer.count.one/.other'. */
export type PluralKey = MessageKey extends infer K ? (K extends `${infer Base}.other` ? Base : never) : never;

export type Vars = Record<string, string | number>;

export interface Translator {
  (key: MessageKey, vars?: Vars): string;
  /** Elige la forma según `Intl.PluralRules` (one, other…) y pasa `count` como variable. */
  plural(key: PluralKey, count: number, vars?: Vars): string;
  readonly locale: Locale;
}

/** 'Hola, {name}' + { name: 'Ada' } → 'Hola, Ada'. Las variables que faltan se dejan tal cual. */
export function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
  );
}

const cache = new Map<Locale, Translator>();

/** Traductor para un idioma. Si una clave faltara en runtime, usa el español. */
export function getTranslations(locale: Locale): Translator {
  const cached = cache.get(locale);
  if (cached) return cached;

  const messages = dictionaries[locale] ?? dictionaries[defaultLocale];
  const fallback = dictionaries[defaultLocale];
  const rules = new Intl.PluralRules(locale);

  const t = ((key: MessageKey, vars?: Vars) => interpolate(messages[key] ?? fallback[key] ?? key, vars)) as Translator;

  Object.assign(t, {
    locale,
    plural(key: PluralKey, count: number, vars?: Vars) {
      const exact = `${key}.${rules.select(count)}`;
      const form = (exact in messages ? exact : `${key}.other`) as MessageKey;
      return t(form, { count, ...vars });
    },
  });

  cache.set(locale, t);
  return t;
}

/* -------------------------------------------------------------------------- */
/*  Cursiva en titulares                                                      */
/* -------------------------------------------------------------------------- */

export interface TextPart {
  text: string;
  em: boolean;
}

/** 'Trabajo *seleccionado*' → [{ text: 'Trabajo ', em: false }, { text: 'seleccionado', em: true }]. */
export function splitEmphasis(text: string): TextPart[] {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), em: true }
        : { text: part, em: false },
    );
}

/* -------------------------------------------------------------------------- */
/*  Rutas                                                                     */
/* -------------------------------------------------------------------------- */

/** Parámetros que se conservan al cambiar de idioma (filtro y orden de proyectos). */
export const PRESERVED_PARAMS = ['tech', 'orden'] as const;

function trimTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, '') || '/' : path || '/';
}

/**
 * Separa el idioma de una ruta. El idioma por defecto no lleva prefijo.
 *   '/en/projects-by-tech/' → { locale: 'en', path: '/projects-by-tech' }
 *   '/projects-by-tech'     → { locale: 'es', path: '/projects-by-tech' }
 */
export function splitLocaleFromPath(pathname: string): { locale: Locale; path: string } {
  const [, first = '', ...rest] = pathname.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return { locale: first, path: trimTrailingSlash(`/${rest.join('/')}`) };
  }
  return { locale: defaultLocale, path: trimTrailingSlash(pathname) };
}

/**
 * Ruta interna (sin idioma) → ruta en un idioma. Conserva ?query y #hash.
 *   localizePath('/projects-by-tech', 'en') → '/en/projects-by-tech'
 *   localizePath('/', 'en')                 → '/en/'
 *   localizePath('/#stack', 'en')           → '/en/#stack'
 *   localizePath('/#stack', 'es')           → '/#stack'
 */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  const [, pathname = '/', suffix = ''] = /^([^?#]*)(.*)$/.exec(path) ?? [];
  const base = pathname === '' || pathname === '/' ? `/${locale}/` : `/${locale}${pathname}`;
  return base + suffix;
}

/**
 * Ruta canónica de una página, con barra final como la genera el build
 * (y como la lista el sitemap): '/', '/projects-by-tech/', '/en/'…
 */
export function canonicalPath(path: string, locale: Locale): string {
  const clean = trimTrailingSlash(path);
  return localizePath(clean === '/' ? '/' : `${clean}/`, locale);
}

/**
 * `getStaticPaths` de las páginas de `src/pages/[locale]/`: una ruta por
 * cada idioma que no es el por defecto (el español vive en la raíz).
 */
export function localeStaticPaths(): { params: { locale: Locale } }[] {
  return locales.filter((locale) => locale !== defaultLocale).map((locale) => ({ params: { locale } }));
}

/** Deja solo los parámetros que deben sobrevivir al cambio de idioma: '?tech=x&utm=y' → '?tech=x'. */
export function preservedSearch(search: string): string {
  const params = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const name of PRESERVED_PARAMS) {
    const value = params.get(name);
    if (value) kept.set(name, value);
  }
  const query = kept.toString();
  return query ? `?${query}` : '';
}

export interface LanguageLink {
  locale: Locale;
  href: string;
  current: boolean;
}

/**
 * Enlaces del selector de idioma: la MISMA página en cada idioma.
 *   getLanguageLinks('/en/projects-by-tech', '?tech=python')
 *   → [{ locale: 'es', href: '/projects-by-tech?tech=python', current: false },
 *      { locale: 'en', href: '/en/projects-by-tech?tech=python', current: true }]
 */
export function getLanguageLinks(pathname: string, search = ''): LanguageLink[] {
  const { locale: current, path } = splitLocaleFromPath(pathname);
  const query = preservedSearch(search);
  return locales.map((locale) => ({ locale, href: localizePath(path, locale) + query, current: locale === current }));
}

/**
 * Actualiza en el navegador los enlaces del selector (`[data-lang-link]`)
 * con los parámetros actuales de la URL. Lo llama el explorador de
 * proyectos al cambiar filtro u orden; sin JS el enlace sigue funcionando
 * (lleva a la página sin filtros).
 */
export function syncLanguageLinks(): void {
  if (typeof document === 'undefined') return;
  const links = getLanguageLinks(window.location.pathname, window.location.search);
  document.querySelectorAll<HTMLAnchorElement>('a[data-lang-link]').forEach((anchor) => {
    const match = links.find((l) => l.locale === anchor.dataset.langLink);
    if (match) anchor.setAttribute('href', match.href);
  });
}

/* -------------------------------------------------------------------------- */
/*  Textos de datos por idioma (proyectos, site.ts…)                          */
/* -------------------------------------------------------------------------- */

/** Texto por idioma. Un string simple vale para todos los idiomas. */
export type Localized = string | Partial<Record<Locale, string>>;

/**
 * Resuelve un texto localizado: idioma pedido → otro idioma → `undefined`.
 * Los textos vacíos cuentan como ausentes.
 */
export function resolveLocalized(value: Localized | null | undefined, locale: Locale): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string') return value.trim() || undefined;
  const order = [locale, ...locales.filter((l) => l !== locale)];
  for (const candidate of order) {
    const text = value[candidate]?.trim();
    if (text) return text;
  }
  return undefined;
}
