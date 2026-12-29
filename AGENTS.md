# AGENTS.md

## Project

Static Astro 7 site (Spanish marketing content) for #CharlyTeam, a fitness-coach brand. Ported from the BootstrapMade "Tempo" Bootstrap template (see `Readme.txt`). `astro.config.mjs` is empty: default static output, no SSR, no integrations, no client framework. Requires Node ≥ 22.23.4 (`.nvmrc` pins v26.13.1).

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

### Tailwind CSS Best Practices

El skill `tailwind-best-practices` está disponible para asegurar que todo código CSS generado siga las mejores prácticas de Tailwind CSS v4. Este skill se activa automáticamente cuando el agente trabaja con código que incluye clases de Tailwind.

**Cuándo se usa:**
- Al escribir o modificar componentes con clases de Tailwind
- Al crear o editar archivos CSS/PostCSS del proyecto
- Al generar estilos personalizados o utilities customizadas

**Reglas principales:**
- Usa `@import "tailwindcss"` en lugar de directivas `@tailwind`
- Configuración CSS-first con `@theme` (no `tailwind.config.js` salvo necesidad dinámica)
- Sintaxis moderna de opacidad: `bg-blue-500/50` en lugar de `bg-opacity-*`
- Usa `@utility` para utilities customizadas, no `@layer utilities`
- Usa `bg-linear-to-*` para gradientes, no `bg-gradient-to-*`
- Plugin PostCSS: `@tailwindcss/postcss`, no `tailwindcss`

Este skill previene patrones obsoletos de Tailwind v3 que los agentes generan comúnmente por estar entrenados en datos antiguos.

## Deploy (CI-driven)

- Push to `main` → `.github/workflows/deploy_prod.yml` builds and publishes to GitHub Pages (Node 26; passes `--site`/`--base` to `astro build`).
- `.github/workflows/deploy-s3-manual.yml` — manual trigger (`workflow_dispatch`) that syncs `dist/` to an S3 bucket (Node 26).
- Commits follow conventional style (`feat:`, `chore:`); work happens on `feat/*` branches merged to `main` via PRs.

## Architecture

- `src/pages/` — 5 routes: `index` (the real landing page), `faq` (only renders `<FAQ />`), `ropa` (clothes catalog with lightbox), `suplementos` (supplements catalog with lightbox), and `recomendados` (recommendations).
- `src/data/*.ts` — content: services, products, photo/slider lists. Pages import these and map over them; change site content here, not in page markup.
- `src/layouts/Layout.astro` — per-page chrome (Header/Hero/Footer/Head) and the global vendored scripts (Bootstrap, GLightbox, Swiper, `assets/js/main.js`) loaded via `is:inline`.
- `public/assets/` — vendored template assets, not npm packages. Third-party libs live in `public/assets/vendor/` (Bootstrap, GLightbox, Swiper, boxicons…) — don't edit them; theme CSS/JS customization goes in `public/assets/css|js`; images go in `public/assets/img/<category>/`. Image `src` strings in `src/data/*.ts` are site-root-relative paths into this folder (e.g. `assets/img/coach/coach_1.jpg`).
- `is:inline` scripts and everything in `public/` are copied verbatim: broken asset paths or script `src`s do NOT fail `npm run build`. A green build is not proof the page works — check rendered pages (`npm run preview`) when touching asset paths or the layout scripts.
