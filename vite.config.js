import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Tiny HTML partials plugin.
 *
 * In index.html (and in other partials) a placeholder like
 *   {{include:src/partials/hero.html}}
 * is replaced with the contents of that file. Includes can be nested.
 * The result is one normal static index.html in dev and in the build.
 */
const START = '{{include:';
const END = '}}';

function readPartial(file) {
  return readFileSync(fileURLToPath(new URL(file, import.meta.url)), 'utf8');
}

function expandIncludes(html, depth = 0) {
  if (depth > 10) throw new Error('HTML partials are nested too deeply.');
  let out = '';
  let rest = html;

  for (;;) {
    const start = rest.indexOf(START);
    if (start === -1) return out + rest;
    const end = rest.indexOf(END, start + START.length);
    if (end === -1) return out + rest;

    const file = rest.slice(start + START.length, end).trim();
    out += rest.slice(0, start) + expandIncludes(readPartial(file), depth + 1);
    rest = rest.slice(end + END.length);
  }
}

function htmlPartials() {
  return {
    name: 'hari-html-partials',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => expandIncludes(html),
    },
    configureServer(server) {
      // Editing a partial reloads the browser in dev.
      const reload = (file) => {
        if (file.includes('/src/partials/')) {
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('change', reload);
      server.watcher.on('add', reload);
    },
  };
}

export default defineConfig({
  plugins: [htmlPartials()],
});
