// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.url,
  integrations: [react(), sitemap()],
  build: {
    // CSS pequeño en línea: menos peticiones bloqueantes en la primera carga.
    inlineStylesheets: 'auto',
  },
});
