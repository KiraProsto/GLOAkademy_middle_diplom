import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    cssMinify: false,
  },
  input: {
    main: resolve(import.meta.dirname, 'index.html'),
    balconies: resolve(import.meta.dirname, 'balkony.html'),
    kitchens: resolve(import.meta.dirname, 'kuhni.html'),
  },
});
