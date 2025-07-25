// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server', // Enable server mode for SSR support
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});
