# SPEC 09 — Tailwind v4 setup y componentes compartidos del nuevo diseño

> **Status:** Aprobado
> **Depends on:** SPEC 08 (migración a Astro 7 completa)
> **Date:** 2025-12-28
> **Objective:** Instalar Tailwind CSS v4 via `npx astro add tailwind`, definir el tema (colores, fuentes, breakpoint `d`), reescribir los layouts y componentes compartidos (TopNav, BottomNav, Footer, PageHeader, Button, SectionTitle, Head) con Tailwind, y copiar las 3 imágenes nuevas del nuevo diseño.

## Por qué existe este spec

El nuevo diseño abandona Bootstrap + Boxicons + Swiper a favor de Tailwind CSS v4 con un tema oscuro custom (colores fire/hot/ember, fuentes Barlow + Kaushan Script, breakpoint `d` a 701px). GLightbox se mantiene para la página de suplementos (mostrar información de productos al hacer clic). Este spec establece la infraestructura de estilos y los componentes compartidos que todas las páginas van a consumir. Sin esto, ninguna página se puede reescribir.

## Scope

**In:**

- `package.json`: instalar Tailwind v4 via `npx astro add tailwind` (instala `@tailwindcss/vite` y registra el plugin en `astro.config.mjs` automáticamente).
- `astro.config.mjs`: ya configurado automáticamente por `astro add tailwind`.
- `src/styles/global.css`: ya creado por `astro add tailwind` con `@import "tailwindcss"`. Añadir `@theme` con colores custom, fuentes custom, breakpoint custom `d`, animación `entra`.
- `src/layouts/Layout.astro`: reescrito con Tailwind. Importa `global.css`, TopNav, BottomNav, Footer. Sin scripts `is:inline` de Bootstrap/Swiper/main.js. Se mantiene el script de GLightbox.
- `src/layouts/PageLayout.astro`: reescrito. Props: `title`, `subtitle`, `headTitle`. Usa `PageHeader` en vez del hero.
- `src/components/Head.astro`: reescrito. Solo meta tags + Google Fonts (Barlow, Barlow Condensed, Kaushan Script) + favicon + title + CSS de GLightbox. Sin Bootstrap/Boxicons/Swiper.
- `src/components/Button.astro`: nuevo, genérico. Props: `href` (si está → `<a>`, si no → `<button>`), `variant` ("primary" | "secondary"), `skew` (default true), `target`, `rel`, `ariaLabel`.
- `src/components/TopNav.astro`: nuevo. Desktop nav (`d:flex`, `hidden` en mobile). 6 enlaces: Inicio, Suplementos, Ropa, Expertos, Famosos, Preguntas. `aria-current="page"`.
- `src/components/BottomNav.astro`: nuevo. Mobile sticky bottom (`d:hidden`). 6 enlaces con SVGs inline. `aria-current="page"`.
- `src/components/Footer.astro`: reescrito. Logo nuevo + "Health & Fitness" + 5 redes sociales.
- `src/components/PageHeader.astro`: nuevo. Hero de páginas internas. Fondo radial gradient + h1 rotado + subtítulo script en fire. Props: `title`, `subtitle`.
- `src/components/SectionTitle.astro`: reescrito. `<h2>` con `after:` pseudo-element (barra de gradiente fire→transparent, skew).
- Copiar 3 imágenes: `new_design/img/logo.png` → `public/assets/img/logo.png`; `new_design/img/charly-hero.png` → `public/assets/img/charly-hero.png`; `new_design/img/charly.jpg` → `public/assets/img/charly.jpg`.
- Eliminar `Hero.astro` y `PageHero.astro`.

**Out of scope (for future specs):**

- Reescritura de páginas individuales (SPEC 10–13).
- Limpieza de `public/assets/vendor/` (SPEC 13).
- Eliminación de `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro` (SPEC 13).

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Data model

No introduce estructuras de datos nuevas. Solo configuración de Tailwind:

```css
/* src/styles/global.css (se añade al @import existente) */
@import "tailwindcss";

@theme {
  --color-bg: #0b0a0a;
  --color-panel: #171312;
  --color-ink: #f7f3ef;
  --color-muted: #b9aea7;
  --color-fire: #ff4a0d;
  --color-hot: #ff8a12;
  --color-ember: #d81e06;
  --font-disp: "Barlow Condensed", "Arial Narrow", sans-serif;
  --font-body: "Barlow", system-ui, sans-serif;
  --font-script: "Kaushan Script", cursive;
  --breakpoint-d: 701px;
}
```

## Implementation plan

1. Instalar Tailwind v4: `npx astro add tailwind`. Esto automáticamente instala `@tailwindcss/vite` y `tailwindcss` como devDependencies, registra el plugin en `astro.config.mjs`, y crea `src/styles/global.css` con `@import "tailwindcss"`. Build verde (`npm run build`).
2. Añadir `@theme` custom: editar `src/styles/global.css` para añadir el bloque `@theme` con los 7 colores, 3 fuentes, breakpoint `d`, y animación `entra`. Importar `global.css` desde `Layout.astro` (primera línea del frontmatter). Build verde.
3. Reescribir `Head.astro`: solo meta tags + Google Fonts (Barlow, Barlow Condensed, Kaushan Script) + favicon + title. Sin Bootstrap, sin Boxicons, sin vendors.
4. Crear `Button.astro`.
5. Crear `TopNav.astro` y `BottomNav.astro` con los 6 enlaces + `aria-current`.
6. Reescribir `Footer.astro`.
7. Crear `PageHeader.astro`.
8. Reescribir `SectionTitle.astro`.
9. Reescribir `Layout.astro` (global.css + TopNav + BottomNav + Footer, con script `is:inline` de GLightbox, sin Bootstrap/Swiper/main.js).
10. Reescribir `PageLayout.astro` (PageHeader + slot).
11. Copiar 3 imágenes a `public/assets/img/`.
12. Eliminar `Hero.astro` y `PageHero.astro`.
13. `npm run build` + `npm run preview`: verificar shell completo.

## Acceptance criteria

- [ ] `npm run build` sin errores.
- [ ] Tailwind v4 instalado via `astro add tailwind` (`@tailwindcss/vite` en devDependencies, plugin registrado en `astro.config.mjs`).
- [ ] `src/styles/global.css` existe con `@import "tailwindcss"` y `@theme` con los 7 colores, 3 fuentes, breakpoint `d`.
- [ ] 3 imágenes nuevas en `public/assets/img/`.
- [ ] `Button.astro` funciona en ambos variants.
- [ ] `TopNav.astro`: 6 enlaces, visible en desktop, `aria-current` correcto.
- [ ] `BottomNav.astro`: 6 iconos SVG, sticky bottom, visible en mobile.
- [ ] `Footer.astro`: logo + redes sociales.
- [ ] `PageHeader.astro`: h1 rotado + subtítulo script.
- [ ] `SectionTitle.astro`: h2 con barra gradiente.
- [ ] `Head.astro`: sin Bootstrap/Boxicons/Swiper. Se mantiene CSS de GLightbox.
- [ ] `Layout.astro`: sin scripts is:inline de Bootstrap/Swiper/main.js. Se mantiene GLightbox.
- [ ] `Hero.astro` y `PageHero.astro` eliminados.
- [ ] `assetPath.ts` y `basePath.ts` sin cambios.

## Decisions

- **Sí:** usar `npx astro add tailwind` — recomendado por la documentación oficial de Astro para Tailwind v4. Instala y configura todo automáticamente.
- **Sí:** CSS-first `@theme` — Tailwind v4 eliminó `tailwind.config.js`.
- **Sí:** breakpoint `d: 701px` — replica el del new_design.
- **Sí:** copiar 3 imágenes del new_design — el usuario lo pidió.
- **Sí:** eliminar scripts is:inline del Layout — sin Bootstrap/Swiper no tienen sentido. Se mantiene GLightbox para la funcionalidad de suplementos.
- **Sí:** Swiper se elimina — el new_design usa CSS scroll-snap nativo para las secciones "Historias de éxito" y "Servicios".
- **No:** eliminar `public/assets/vendor/` todavía — páginas viejas aún los usan (SPEC 13).
- **No:** crear `tailwind.config.js` — Tailwind v4 usa CSS-first configuration.
- **No:** tocar `assetPath.ts` ni `basePath.ts`.

## What is **not** in this spec

- Reescritura de páginas individuales (SPEC 10–13).
- Eliminación de assets de Bootstrap/Boxicons/Swiper/GLightbox en `public/assets/` (SPEC 13).
- Eliminación de `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro` (SPEC 13).
