import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        wastuBali: resolve(root, 'karya/wastu-bali/index.html'),
        arkana: resolve(root, 'karya/arkana/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
