# SPEC 13 — Reescritura de preguntas + cleanup del diseño viejo

> **Status:** Implementado
> **Depends on:** SPEC 09, SPEC 10, SPEC 11, SPEC 12
> **Date:** 2025-12-28
> **Objective:** Reescribir el FAQ como `preguntas.astro` con `<details>` nativos y contenido inline (sin data file ni `set:html`), eliminar todos los componentes obsoletos, y limpiar los assets de Bootstrap/Boxicons/Swiper del directorio `public/assets/`. GLightbox se mantiene para la funcionalidad de suplementos.

## Por qué existe este spec

Este es el spec final de la migración de diseño. Después de que SPEC 09–12 hayan reescrito todas las páginas con Tailwind, este spec cierra el trabajo: reescribe la página de preguntas con `<details>` nativos y contenido HTML inline (sin data file ni `set:html`), elimina todos los componentes que ya no se usan (porque se reescribieron), y limpia los assets de Bootstrap/Boxicons/Swiper del directorio `public/assets/` que quedaron sin uso. GLightbox se mantiene para la funcionalidad de lightbox en suplementos.

## Scope

**In:**

- `src/pages/preguntas.astro`: reescribir. PageLayout con title "Preguntas frecuentes" + subtitle "Entrenamiento, nutrición y suplementación" + `SectionTitle` "Tus dudas" + 9 `<details>` nativos con contenido HTML inline (listas, párrafos, enlaces como markup real de Astro, sin `set:html`).
- `src/pages/faq.astro`: reemplazar con redirección a `/preguntas` (meta refresh HTML, como fallback si `redirects` de Astro no lo cubre).
- Eliminar componentes obsoletos: `Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`.
- Eliminar `public/assets/vendor/`: bootstrap/, bootstrap-icons/, boxicons/, swiper/, remixicon/.
- **Mantener** `public/assets/vendor/glightbox/` (se usa en suplementos).
- Eliminar `public/assets/css/style.css` y `public/assets/js/main.js` (CSS y JS del template Tempo).
- Mover imágenes huérfanas a `_unused_img/` preservando estructura de directorios:
  - `public/assets/img/logo_transparente.png` (usado solo por componentes obsoletos)
  - `public/assets/img/charly.jpg` (no referenciado)
  - `public/assets/img/coach/coach_5.jpg` (no referenciado)
  - `public/assets/img/official_clothes/official_clothes_*.jpg` (16 archivos no referenciados; los 4 usados en `officialClothes.ts` se mantienen)

**Out of scope (for future specs):**

- Nada. Este es el spec final de la migración de diseño.

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Data model

No se introduce nuevo data model. El contenido de las 9 preguntas vive como markup HTML directo en `preguntas.astro`.

## Implementation plan

1. Reescribir `src/pages/preguntas.astro`: PageLayout + `SectionTitle` "Tus dudas" + 9 `<details>` nativos con contenido HTML inline (párrafos, listas, enlaces como markup Astro real, sin `set:html` ni data file). La primera pregunta con atributo `open`. Estilo con Tailwind: summary con `+`/`−`, border-bottom, cursor-pointer. Build verde.
2. Reemplazar `src/pages/faq.astro` con un redirect HTML (meta refresh a `/preguntas`).
3. Verificar `astro.config.mjs` tiene `redirects: { '/faq': '/preguntas' }` (añadido en SPEC 12 como configuración). Si no, añadirlo.
4. Eliminar componentes obsoletos: `Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`. Build verde (ninguna página los importa ya).
5. Eliminar `public/assets/vendor/bootstrap/`, `public/assets/vendor/bootstrap-icons/`, `public/assets/vendor/boxicons/`, `public/assets/vendor/swiper/`, `public/assets/vendor/remixicon/`. **Mantener** `public/assets/vendor/glightbox/` (requerido por suplementos).
6. Eliminar `public/assets/css/style.css` y `public/assets/js/main.js`.
7. Mover imágenes huérfanas a `_unused_img/` preservando estructura:
   - `mv public/assets/img/logo_transparente.png _unused_img/public/assets/img/`
   - `mv public/assets/img/charly.jpg _unused_img/public/assets/img/`
   - `mv public/assets/img/coach/coach_5.jpg _unused_img/public/assets/img/coach/`
   - `mv public/assets/img/official_clothes/official_clothes_*.jpg _unused_img/public/assets/img/official_clothes/` (excepto playera-manga-larga.jpg, playera-olimpica.jpg, playera-manga-corta.jpg, ombligera-dama.jpg)
8. `npm run build` + `npm run preview`: verificar consola limpia (sin 404 de assets, sin ReferenceError).
9. Verificar las 6 rutas:
    - `/` — inicio con Tailwind, hero, servicios, bio, banner, galería.
    - `/suplementos` — grid de productos.
    - `/ropa` — grid de prendas.
    - `/recomendados` — tarjeta de Mariana con SVGs.
    - `/famosos` — grid de celebridades.
    - `/preguntas` — acordeón `<details>` nativo.
    - `/faq` → redirige a `/preguntas`.

## Acceptance criteria

- [x] `npm run build` sin errores.
- [x] `preguntas.astro` contiene las 9 preguntas con contenido correcto como markup inline.
- [x] Los `<details>` tienen estilo con Tailwind (summary con `+`/`−`, border-bottom, cursor-pointer).
- [x] `preguntas.astro` muestra todas las preguntas en acordeón.
- [x] La primera pregunta está abierta por defecto (atributo `open`).
- [x] `/faq` redirige a `/preguntas`.
- [x] Componentes obsoletos eliminados (`Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`).
- [x] `public/assets/vendor/` sin Bootstrap/Boxicons/Swiper/remixicon.
- [x] GLightbox se mantiene en `public/assets/vendor/glightbox/`.
- [x] `public/assets/css/style.css` y `public/assets/js/main.js` eliminados.
- [x] Imágenes huérfanas movidas a `_unused_img/` con estructura preservada.
- [x] Las 6 rutas cargan sin errores de consola.
- [x] El `<details>` funciona sin JavaScript (nativo del navegador).

## Decisions

- **Sí:** `<details>`/`<summary>` nativos para el FAQ — el new_design los usa, sin JS.
- **Sí:** contenido inline en `preguntas.astro` — 9 preguntas estáticas no justifican un data file; el HTML (listas, párrafos, enlaces) vive como markup real de Astro, sin `set:html`.
- **Sí:** redirect `/faq` → `/preguntas` — el usuario pidió mantener la URL vieja.
- **Sí:** eliminar todos los vendors de `public/assets/` — el usuario confirmó que hay que eliminarlos.
- **Sí:** eliminar componentes obsoletos aquí (no antes) — aseguran que las páginas viejas los consumen antes de borrarlos.
- **Sí:** mantener GLightbox — se usa para la funcionalidad de lightbox en suplementos (acordado en SPEC 09 y SPEC 11).
- **Sí:** mover imágenes huérfanas a `_unused_img/` — preservación conservadora por si se necesitan después.
- **No:** data file `faq.ts` con HTML strings — para 9 preguntas estáticas, la indirección añade complejidad sin beneficio; el contenido vive donde se renderiza.
- **No:** componente `FAQItem.astro` separado — un solo archivo para 9 `<details>` es suficiente; no hay reuso fuera de esta página.
- **No:** mantener Bootstrap, Boxicons, Swiper — el usuario confirmó que hay que eliminarlos.
- **No:** migrar el contenido del FAQ — las 9 preguntas son las mismas, con textos ajustados al new_design.

## What is **not** in this spec

- Nada. Este spec cierra la migración de diseño.
