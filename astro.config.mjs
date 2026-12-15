// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served free from GitHub Pages for now. When a domain is bought, set
// site to 'https://thedomain.com', remove base, and update SITE.url in src/lib/site.ts.
export default defineConfig({
  site: 'https://olandmail.github.io',
  base: '/skog-sisu-website',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
