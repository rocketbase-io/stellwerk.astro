import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',

  // Domain steht noch nicht fest; SITE_URL in Netlify setzen, sobald sie da ist.
  site: process.env.SITE_URL || 'https://stellwerkide.app',

  // Kanonische URL-Form ist MIT Trailing Slash (Canonicals und Sitemap).
  trailingSlash: 'always',

  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: {
          de: 'de',
        },
      },
      filter: (page) => !/\/(impressum|datenschutz)\/?$/.test(page),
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
