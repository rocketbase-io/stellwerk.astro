import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',

  site: process.env.SITE_URL || 'https://stellwerkide.app',

  // Kanonische URL-Form ist MIT Trailing Slash (Canonicals und Sitemap).
  trailingSlash: 'always',

  // Englisch unter /, Deutsch unter /de/. Impressum und Datenschutz gibt es nur auf Deutsch.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
        },
      },
      // /demo/… sind Fragmente für das App-Fenster, keine Seiten.
      filter: (page) => !/\/(impressum|datenschutz)\/?$|\/demo\//.test(page),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  security: {
    checkOrigin: true,
  },

  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
