import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nazil-h.github.io',
  base: '/AyanaWebPromosi',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
