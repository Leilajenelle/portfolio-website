// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Hosted on GitHub Pages at https://leilajenelle.github.io/portfolio-website/
// With a custom domain later: set `site` to the domain and remove `base`.
export default defineConfig({
  site: 'https://leilajenelle.github.io',
  base: '/portfolio-website',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
