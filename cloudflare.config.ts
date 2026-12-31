import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2026-12-30',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    env: { ASSETS: bindings.assets() },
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
