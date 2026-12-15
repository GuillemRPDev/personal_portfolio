/**
 * Idiomas del sitio.
 *
 * Sin imports en tiempo de ejecución: lo leen `astro.config.mjs` y el
 * script `npm run snapshot` (Node puro), igual que `src/data/site.ts`.
 *
 * Para añadir un idioma: añádelo a `locales` y a `localeMeta`, crea su
 * diccionario en `src/i18n/` y regístralo en `src/i18n/index.ts`.
 */

export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

/** El idioma por defecto va en la raíz, sin prefijo (`/`, `/projects-by-tech`). */
export const defaultLocale: Locale = 'es';

export const localeMeta = {
  es: {
    /** Nombre del idioma en su propio idioma (para lectores de pantalla). */
    name: 'Español',
    /** Etiqueta corta del selector. */
    short: 'ES',
    /** Código para `hreflang`, `lang` y el sitemap. */
    hreflang: 'es',
    /** Formato de Open Graph (`og:locale`). */
    og: 'es_ES',
  },
  en: {
    name: 'English',
    short: 'EN',
    hreflang: 'en',
    og: 'en_US',
  },
} as const satisfies Record<Locale, { name: string; short: string; hreflang: string; og: string }>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
