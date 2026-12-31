import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2026-12-30',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    env: { ASSETS: bindings.assets() },
    // The bare domain redirects to www in src/middleware.ts.
    domains: ['www.ericgoldstein.org', 'ericgoldstein.org'],
    // Adding a domain turns the workers.dev address off by default; keep it for checking deploys.
    workersDev: true,
    // Record every request: logs, traces, and errors grouped into Issues.
    observability: {
      logs: { enabled: true, headSamplingRate: 1, invocationLogs: true, persist: true },
      traces: { enabled: true, headSamplingRate: 1, persist: true },
      issues: { enabled: true },
    },
  },
});
