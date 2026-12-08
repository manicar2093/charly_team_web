# AGENTS.md

## Project

Static Astro 5 site (Spanish marketing content) for #CharlyTeam, a fitness-coach brand. Ported from the BootstrapMade "Tempo" Bootstrap template (see `Readme.txt`). `astro.config.mjs` is empty: default static output, no SSR, no integrations, no client framework.

## Commands

- `npm run dev` — dev server
- `npm run build` — static build to `dist/`
- `npm run preview` — serve the built site

There is no test, lint, or typecheck setup. `npm run build` is the only verification step; no typecheck command is available (`@astrojs/check` is not installed, despite the `strict` tsconfig).

## Deploy (CI-driven)

- Push to `main` → `.github/workflows/deploy_prod.yml` builds and publishes to GitHub Pages (Node 20; passes `--site`/`--base` to `astro build`).
- Push to `development` → `.github/workflows/deploy-dev.yml` builds and syncs `dist/` to a dev S3 bucket.
- Ignore `.github/workflows/deploy-prod_deprecated.yml` (dead). The manual `aws s3 sync` flow in `README.md` is legacy — CI is authoritative.
- Commits follow conventional style (`feat:`, `chore:`); work happens on `feat/*` branches merged to `main` via PRs.

## Architecture

- `src/pages/` — 4 routes: `index` (the real landing page), `faq` (only renders `<FAQ />`), and `supplements` / `clothes` (unfinished stubs — don't assume their content is final).
- `src/data/*.ts` — content: services, products, photo/slider lists. Pages import these and map over them; change site content here, not in page markup.
- `src/layouts/Layout.astro` — per-page chrome (Header/Hero/Footer/Head) and the global vendored scripts (Bootstrap, GLightbox, Swiper, `assets/js/main.js`) loaded via `is:inline`.
- `public/assets/` — vendored template CSS/JS/img (Bootstrap, GLightbox, Swiper). Not npm packages: theme style/script changes go in `public/assets/css|js`, images in `public/assets/img/`. Image `src` strings in `src/data/*.ts` are site-root-relative paths into that folder.
