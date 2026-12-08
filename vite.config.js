import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

// Ikon Lucide inline: <!-- @icon mail --> → <svg class="icon" aria-hidden="true">…</svg>
function icon(name) {
  const svg = readFileSync(resolve(root, 'public/icons', `${name}.svg`), 'utf8');
  return svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+class="[^"]*"/, '')
    .replace('<svg', '<svg class="icon icon--' + name + '" aria-hidden="true" focusable="false"')
    .replace(/width="24"/, 'width="20"')
    .replace(/height="24"/, 'height="20"')
    .replace(/\n\s*/g, ' ')
    .trim();
}

// Potongan HTML bersama (navbar, footer): <!-- @include nav.html -->
function partials() {
  const dir = resolve(root, 'src/partials');
  return {
    name: 'partials-and-icons',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<!--\s*@include\s+([\w.-]+)\s*-->/g, (_, f) => readFileSync(resolve(dir, f), 'utf8'))
          .replace(/<!--\s*@icon\s+([\w-]+)\s*-->/g, (_, n) => icon(n));
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.replaceAll('\\', '/').includes('/src/partials/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  plugins: [partials()],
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
