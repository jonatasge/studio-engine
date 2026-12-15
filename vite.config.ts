import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  css: {
    postcss: {
      plugins: [],
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
