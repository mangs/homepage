# Project

Eric's personal homepage: a single-page Astro 2 site, server-rendered with the Cloudflare adapter.
The page is `src/pages/index.astro`; styles are in `src/styles/main.css`.

# Commands

- Install: `npm ci`
- Dev server: `npm start`
- Build: `npm run build` (run before finishing a change; there are no tests or lint script)
- Format: `npx prettier --write <files>`

# Code Style

- Follow `.prettierrc.json`
- Prefer named exports, except where Astro requires a default (e.g. `astro.config.mjs`)

# Gotchas

- Every push to `main` publishes to Cloudflare Pages; pull requests only run a build check (`.github/workflows/pullRequestWorkflow.yml`). Don't push without asking.
- Node is pinned to 18.16.0 in both `package.json` and `.github/workflows/pushWorkflow.yml`; update them together. The workflow's publish step uses Node 24 separately, because Wrangler requires it.
