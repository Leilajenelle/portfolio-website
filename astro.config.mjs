// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// GitHub sets GITHUB_REPOSITORY ("username/repository") when it builds the site.
// On your own computer it is empty, so the site runs at the normal local address.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const host = owner ? `${owner.toLowerCase()}.github.io` : undefined;

// https://astro.build/config
export default defineConfig({
  site: host ? `https://${host}` : undefined,
  base: host && repo.toLowerCase() !== host ? `/${repo}` : '/',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: ['600', '700'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
    },
    // First section only
    {
      provider: fontProviders.google(),
      name: 'Asul',
      cssVariable: '--font-asul',
      weights: ['700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-hanken',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
