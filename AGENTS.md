# AGENTS.md

## Project

Static Astro 5 site (Spanish marketing content) for #CharlyTeam, a fitness-coach brand. Ported from the BootstrapMade "Tempo" Bootstrap template (see `Readme.txt`). `astro.config.mjs` is empty: default static output, no SSR, no integrations, no client framework.

## Commands

- `npm run dev` — dev server
- `npm run build` — static build to `dist/`
- `npm run preview` — serve the built site

There is no test, lint, or typecheck setup. `npm run build` is the only verification step; no typecheck command is available (`@astrojs/check` is not installed, despite the `strict` tsconfig).

## Skills

Spec-driven workflow commands live in `.agents/skills/`. Both are explicit user
commands (`disable-model-invocation`) — the agent never triggers them on its own:

- `/spec <short feature description>` — designs a spec via the question-first
  method (structure reference: `.agents/skills/spec/template.md`) and saves it
  as `specs/NN-slug.md` in `Draft` state. Writes no code. First run seeds
  `specs/.spec-config.yml`.
- `/spec-impl <NN-slug>` — implements an approved spec. Refuses to start unless
  the spec's state means "Approved" (any language: `Approved`, `Aprobado`, …).
  Creates and switches to branch `spec-NN-slug` (disable via
  `AutoCreateBranch: false`), implements step by step pausing after each step
  for diff review, and never commits unless `AutoCommitSteps: true` (then one
  commit per step, `spec-NN-step-MM`). Never pushes.

Spec states: `Draft` → `In review` → `Approved` → `Implemented` (or `Obsolete`).
`specs/` does not exist yet; the first `/spec` run creates it. Branches created
by `/spec-impl` (`spec-NN-slug`) are the exception to the `feat/*` convention
(see Deploy below) — merge them to `main` via PR as usual.

## Deploy (CI-driven)

- Push to `main` → `.github/workflows/deploy_prod.yml` builds and publishes to GitHub Pages (Node 20; passes `--site`/`--base` to `astro build`).
- Push to `development` → `.github/workflows/deploy-dev.yml` builds and syncs `dist/` to a dev S3 bucket.
- Ignore `.github/workflows/deploy-prod_deprecated.yml` (dead). The manual `aws s3 sync` flow in `README.md` is legacy — CI is authoritative.
- Commits follow conventional style (`feat:`, `chore:`); work happens on `feat/*` branches merged to `main` via PRs.

## Architecture

- `src/pages/` — 4 routes: `index` (the real landing page), `faq` (only renders `<FAQ />`), and `supplements` / `clothes` (unfinished stubs — don't assume their content is final).
- `src/data/*.ts` — content: services, products, photo/slider lists. Pages import these and map over them; change site content here, not in page markup.
- `src/layouts/Layout.astro` — per-page chrome (Header/Hero/Footer/Head) and the global vendored scripts (Bootstrap, GLightbox, Swiper, `assets/js/main.js`) loaded via `is:inline`.
- `public/assets/` — vendored template assets, not npm packages. Third-party libs live in `public/assets/vendor/` (Bootstrap, GLightbox, Swiper, boxicons…) — don't edit them; theme CSS/JS customization goes in `public/assets/css|js`; images go in `public/assets/img/<category>/`. Image `src` strings in `src/data/*.ts` are site-root-relative paths into this folder (e.g. `assets/img/coach/coach_1.jpg`).
- `is:inline` scripts and everything in `public/` are copied verbatim: broken asset paths or script `src`s do NOT fail `npm run build`. A green build is not proof the page works — check rendered pages (`npm run preview`) when touching asset paths or the layout scripts.
