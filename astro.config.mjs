import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  redirects: {
    '/recomendados': '/expertos'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});