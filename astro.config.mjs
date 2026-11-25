// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://u-schmidt.github.io',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'light-plus', dark: 'dark-plus' },
      defaultColor: false,
    },
  },
  redirects: {
    // URLs of the old Jekyll site
    '/portfolio': '/projects/',
    '/archive': '/notes/',
    '/tags': '/notes/',
    '/categories': '/notes/',
  },
});
