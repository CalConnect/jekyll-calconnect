import { defineConfig } from 'vite';
import jekyll from 'vite-plugin-jekyll';

export default defineConfig({
  plugins: [
    jekyll({
      layouts: ['_layouts'],
      includes: ['_includes'],
    }),
  ],
  server: {
    port: 3036,
    host: true,
  },
  build: {
    outDir: 'assets/vite',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: '/source/scripts/main.js',
      },
    },
  },
});
