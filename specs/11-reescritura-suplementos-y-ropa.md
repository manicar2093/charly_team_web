# SPEC 11 — Reescritura de suplementos y ropa

> **Status:** Implementado
> **Depends on:** SPEC 09
> **Date:** 2025-12-28
> **Objective:** Reescribir `suplementos.astro` y `ropa.astro` con Tailwind siguiendo el nuevo diseño: grid de productos con imágenes de assets y títulos del new_design.

## Por qué existe este spec

Las páginas de suplementos y ropa son similares en estructura: un page header + un grid de imágenes de productos. Con el nuevo diseño, ambas necesitan reescribirse con Tailwind y componentes reutilizables. La página de suplementos mantiene el comportamiento actual (clic en producto → lightbox con imagen back), pero se eliminan los títulos y hints innecesarios. La página de ropa solo muestra las imágenes en un grid.

## Scope

**In:**

- `src/pages/suplementos.astro`: reescritura completa. PageLayout + grid de 6 productos (imagen + título). Clic en producto → lightbox con imagen back (sin hint "Ver información").
- `src/pages/ropa.astro`: reescritura completa. PageLayout + grid de imágenes (solo las 4 nuevas imágenes de assets).
- `src/data/supplementProducts.ts`: simplificar a un solo `imgSrc` por producto (sin flip). Actualizar títulos del new_design.
- `src/data/officialClothes.ts`: reemplazar las 17 imágenes existentes con las 4 nuevas imágenes de ropa con nombres descriptivos.
- Mover imágenes de `new_clothes_pics/` a `public/assets/img/official_clothes/` con nuevos nombres:
  - `2f608d14-a559-4fa2-a73a-94eaddb050fe.JPG` → `playera-manga-larga.jpg`
  - `6c0ba52b-7542-43c7-8417-0c717dcda03f.JPG` → `playera-olimpica.jpg`
  - `174e365b-37c7-43a1-a6e6-005c8fd752ce.JPG` → `playera-manga-corta.jpg`
  - `b7c8c9cf-0a73-4932-95ec-4ebf2a09276a.JPG` → `ombligera-dama.jpg`
- Eliminar carpeta `new_clothes_pics/` después de la implementación.

**Out of scope (for future specs):**

- Flip cards (el diseño actual usa lightbox, no flip cards).

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Data model

```ts
// src/data/supplementProducts.ts
export interface SupplementProduct {
  imgFrontSrc: string;
  imgBackSrc: string;
  imgAlt: string;
  title: string;
}

export const supplementProducts: SupplementProduct[] = [
  { imgFrontSrc: "assets/img/official_products/protein-full-front.jpg", imgBackSrc: "assets/img/official_products/proteina-back.jpg", imgAlt: "Iso Zero proteína", title: "Iso Zero proteína" },
  { imgFrontSrc: "assets/img/official_products/creatina-full-front.jpg", imgBackSrc: "assets/img/official_products/creatina-back.jpg", imgAlt: "Creatina monohidratada", title: "Creatina monohidratada" },
  { imgFrontSrc: "assets/img/official_products/glutamina-full-front.jpg", imgBackSrc: "assets/img/official_products/glutamina-back.jpg", imgAlt: "Glutamina micronizada", title: "Glutamina micronizada" },
  { imgFrontSrc: "assets/img/official_products/bcaa-full-front.jpg", imgBackSrc: "assets/img/official_products/bcaa-back.jpg", imgAlt: "BCAAs aminoácidos", title: "BCAAs aminoácidos" },
  { imgFrontSrc: "assets/img/official_products/prework-full-front.jpg", imgBackSrc: "assets/img/official_products/prework-back.jpg", imgAlt: "Pre-work óxido nítrico", title: "Pre-work óxido nítrico" },
  { imgFrontSrc: "assets/img/official_products/life-free-fat-full-front.jpg", imgBackSrc: "assets/img/official_products/life-free-fat-back.jpg", imgAlt: "Life Free Fat", title: "Life Free Fat" },
];
```

```ts
// src/data/officialClothes.ts - Contenido completo (reemplaza las 17 entradas anteriores)
export const officialClothes: OfficialCloth[] = [
  { imgSrc: "assets/img/official_clothes/playera-manga-larga.jpg", imgAlt: "Playera manga larga #CharlyTeam" },
  { imgSrc: "assets/img/official_clothes/playera-olimpica.jpg", imgAlt: "Playera olímpica #CharlyTeam" },
  { imgSrc: "assets/img/official_clothes/playera-manga-corta.jpg", imgAlt: "Playera manga corta #CharlyTeam" },
  { imgSrc: "assets/img/official_clothes/ombligera-dama.jpg", imgAlt: "Ombligera para dama #CharlyTeam" }
];
```

## Implementation plan

1. Mover y renombrar imágenes de `new_clothes_pics/` a `public/assets/img/official_clothes/`:
   - `2f608d14-a559-4fa2-a73a-94eaddb050fe.JPG` → `playera-manga-larga.jpg`
   - `6c0ba52b-7542-43c7-8417-0c717dcda03f.JPG` → `playera-olimpica.jpg`
   - `174e365b-37c7-43a1-a6e6-005c8fd752ce.JPG` → `playera-manga-corta.jpg`
   - `b7c8c9cf-0a73-4932-95ec-4ebf2a09276a.JPG` → `ombligera-dama.jpg`
2. Actualizar `officialClothes.ts`: reemplazar todo el contenido del array con las 4 nuevas entradas.
3. Actualizar `supplementProducts.ts`: actualizar títulos según el new_design (mantener estructura `{ imgFrontSrc, imgBackSrc, imgAlt, title }`). Build verde.
4. Reescribir `suplementos.astro`: PageLayout con title "Suplementos" + subtitle "LifePro Supplements, la marca de la casa" + `SectionTitle` "La línea" + grid (1 col mobile / 2 cols desktop) de cards. Cada card: `<a class="portfolio-lightbox" data-gallery="supplement-products-gallery" href={product.imgBackSrc}>` + `<img src={product.imgFrontSrc} />` + `<h3>{product.title}</h3>`. Sin hint "Ver información".
5. Reescribir `ropa.astro`: PageLayout con title "Ropa oficial" + subtitle "Entrena con el estilo del equipo" + grid (2 cols mobile / auto-fill 150px desktop) de cards con imagen `aspect-3/4`. Cada card: `border border-[#3a241b] bg-panel`.
6. Eliminar carpeta `new_clothes_pics/`.
7. `npm run build` + `npm run preview`: verificar que las 2 páginas renderizan correctamente con las imágenes de assets (4 en ropa).

## Acceptance criteria

- [x] `npm run build` sin errores.
- [x] Las 4 imágenes nuevas están en `public/assets/img/official_clothes/` con nombres descriptivos.
- [x] `officialClothes.ts` tiene 4 entradas (las nuevas imágenes de ropa).
- [x] Carpeta `new_clothes_pics/` eliminada.
- [x] `supplementProducts.ts` mantiene 6 productos con `{ imgFrontSrc, imgBackSrc, imgAlt, title }` y títulos del new_design.
- [x] Suplementos muestra grid con imagen front + título por producto.
- [x] Clic en producto abre lightbox con imagen back (GLightbox).
- [x] Ropa muestra grid con las 4 imágenes nuevas de assets.

## Decisions

- **Sí:** mantener `supplementProducts.ts` con `{ imgFrontSrc, imgBackSrc, imgAlt, title }` — el usuario confirmó que se mantiene el comportamiento de clic → lightbox.
- **Sí:** títulos del new_design ("Iso Zero proteína" etc.) — respetar el nuevo diseño.
- **Sí:** eliminar el hint "Ver información" — el usuario lo pidió explícitamente.
- **Sí:** mantener GLightbox para suplementos — funcionalidad confirmada por el usuario.
- **Sí:** reemplazar las 17 imágenes originales de ropa con las 4 nuevas imágenes de `new_clothes_pics/` a `public/assets/img/official_clothes/` con nombres descriptivos (`playera-manga-larga.jpg`, `playera-olimpica.jpg`, `playera-manga-corta.jpg`, `ombligera-dama.jpg`) — el usuario confirmó que solo se muestran las nuevas.
- **Sí:** eliminar carpeta `new_clothes_pics/` después de migrar las imágenes — evitar archivos duplicados.
- **No:** flip cards (SPEC 03) — el nuevo diseño no las usa.
- **No:** eliminar `imgBackSrc` de `supplementProducts.ts` — se usa para el lightbox.

## What is **not** in this spec

- Flip cards (el diseño actual usa lightbox, no flip cards).
- Modificar el contenido de `official_products/`.
- Eliminar GLightbox (se mantiene para suplementos).
