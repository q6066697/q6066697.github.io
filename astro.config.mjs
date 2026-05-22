import { defineConfig } from 'astro/config';

// User site: https://q6066697.github.io/ — base не нужен.
export default defineConfig({
  site: 'https://q6066697.github.io',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    assets: 'assets',
  },
});
