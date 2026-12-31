import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2026-12-30',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    env: { ASSETS: bindings.assets() },
  },
});
