import { defineConfig } from 'astro/config';

// Dutch is the default language (/), English lives under /en
export default defineConfig({
  site: 'https://climateclassic.nl',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
