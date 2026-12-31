import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2026-12-30',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    env: { ASSETS: bindings.assets() },
    // www.ericgoldstein.org and ericgoldstein.org are managed in the Cloudflare dashboard, not here, so
    // publishing needs no access to the domain. The bare domain redirects to www in src/middleware.ts.
    // Keep the workers.dev address for checking deploys.
    workersDev: true,
    // Record every request: logs, traces, and errors grouped into Issues.
    observability: {
      logs: { enabled: true, headSamplingRate: 1, invocationLogs: true, persist: true },
      traces: { enabled: true, headSamplingRate: 1, persist: true },
      issues: { enabled: true },
    },
  },
});
