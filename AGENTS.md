# Project

Eric's personal homepage: a single-page Astro 7 site, server-rendered on Cloudflare Workers with the Cloudflare adapter.
The page is `src/pages/index.astro`; styles are in `src/styles/main.css`; the Worker is configured in `cloudflare.config.ts`.

# Commands

- Install: `npm ci`
- Dev server: `npm start`
- Build: `npm run build` (run before finishing a change; there are no tests or lint script)
- Format: `npx prettier --write <files>`

# Code Style

- Follow `.prettierrc.json`
- Prefer named exports, except where Astro requires a default (e.g. `astro.config.mjs`)

# Gotchas

- Every push to `main` publishes to Cloudflare Workers with `cf deploy`; pull requests run a build and a deploy dry run, then publish a Worker Preview named `pr-<number>` that is deleted when the pull request closes (`.github/workflows/pullRequestWorkflow.yml`). Previews never touch the live domains. Don't push without asking.
- Node is pinned to 26.15.1 in `package.json` and every job of both workflows in `.github/workflows/`; update them together. npm is pinned to 11.21.3 by `packageManager` in `package.json`; CI uses the copy bundled with Node, so keep the two in step.
