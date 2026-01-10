// @ts-check
import { defineConfig } from 'astro/config';
import strato from '@strato-css/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      strato({
        inject: true,
      }),
    ],
  },
});
