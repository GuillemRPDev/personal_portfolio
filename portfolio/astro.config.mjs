// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.ts';
import { defaultLocale, localeMeta, locales } from './src/i18n/config.ts';

export default defineConfig({
  site: site.url,
  // i18n routing nativo: el español en la raíz (sin prefijo) y el resto en /<idioma>/.
  // Las páginas de otros idiomas están en src/pages/[locale]/ (ver src/i18n/index.ts).
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    // Sitemap con las versiones de cada página enlazadas (xhtml:link hreflang).
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((l) => [l, localeMeta[l].hreflang])),
      },
    }),
  ],
  build: {
    // CSS pequeño en línea: menos peticiones bloqueantes en la primera carga.
    inlineStylesheets: 'auto',
  },
});
