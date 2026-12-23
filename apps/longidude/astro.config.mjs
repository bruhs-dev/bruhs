import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const base = '/longidude';

/**
 * The theme's stylesheet asks for /fonts. A build puts the base path in front of that, and the dev server doesn't, so
 * in development this does.
 */
const fontsInDev = {
  name: 'fonts-under-base',
  apply: /** @type {const} */ ('serve'),
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    /** @type {import('vite').Connect.NextHandleFunction} */
    const handle = (request, _response, next) => {
      if (request.url?.startsWith('/fonts/')) request.url = base + request.url;
      next();
    };
    // Astro puts its own check of the base path first, so this has to go in front of that.
    return () => server.middlewares.stack.unshift({ route: '', handle });
  },
};

export default defineConfig({
  // Every bruhs game is a path on one address, so they share the browser's storage and the hub can read all streaks.
  site: 'https://bruhs.io',
  base,
  // Built into a folder of the same name, so any static host serves the game at its address without rewrites.
  outDir: `./dist${base}`,
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss(), fontsInDev],
    // Only the account panel needs these. Found when it first opens, they would reload the page in development.
    optimizeDeps: { include: ['convex/react', 'convex/server', '@convex-dev/auth/react', '@convex-dev/auth/methods/google/react', '@convex-dev/auth/methods/oauth/react'] },
  },
});
