# Project

Eric's personal homepage: a single-page Astro 7 site, server-rendered on Cloudflare Workers with the Cloudflare adapter.
The page is `src/pages/index.astro`; styles are in `src/styles/main.css`; the Worker is configured in `cloudflare.config.ts`.

# Commands

- Install: `pnpm install --frozen-lockfile`
- Dev server: `pnpm start`
- Build: `pnpm run build` (run before finishing a change; there are no tests)
- Lint: `pnpm run lint:check` to check, `pnpm run lint:fix` to fix (oxlint)
- Format: `pnpm run format:check` to check, `pnpm run format:fix` to fix (oxfmt)

# Code Style

- Follow `.oxfmtrc.json` and `.oxlintrc.json`
- Prefer named exports, except where Astro requires a default (e.g. `astro.config.mjs`)

# Gotchas

- Every push to `main` publishes to Cloudflare Workers with `cf deploy`; pull requests run the lint and format checks, a build and a deploy dry run, then publish a Worker Preview named `pr-<number>` that is deleted when the pull request closes (`.github/workflows/pullRequestWorkflow.yml`). Previews never touch the live domains. Don't push without asking.
- Node is pinned to 26.15.1 in `package.json` and every job of both workflows in `.github/workflows/`; update them together. pnpm is pinned by `packageManager` in `package.json`, which CI reads too.
- pnpm settings live in `pnpm-workspace.yaml`, not `.npmrc`. A dependency's install script only runs if it is listed under `allowBuilds`; otherwise the install fails.
