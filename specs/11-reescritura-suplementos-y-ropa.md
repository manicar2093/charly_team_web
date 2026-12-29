# SPEC 11 — Reescritura de suplementos y ropa

> **Status:** Draft
> **Depends on:** SPEC 09
> **Date:** 2025-12-28
> **Objective:** Reescribir `suplementos.astro` y `ropa.astro` con Tailwind siguiendo el nuevo diseño: grid de productos con imágenes de assets y títulos del new_design.

## Por qué existe este spec

Las páginas de suplementos y ropa son similares en estructura: un page header + un grid de imágenes de productos. Con el nuevo diseño, ambas necesitan reescribirse con Tailwind y componentes reutilizables. La página de suplementos mantiene el comportamiento actual (clic en producto → lightbox con imagen back), pero se eliminan los títulos y hints innecesarios. La página de ropa solo muestra las imágenes en un grid.

## Scope

**In:**

- `src/pages/suplementos.astro`: reescritura completa. PageLayout + grid de 6 productos (imagen + título). Clic en producto → lightbox con imagen back (sin hint "Ver información").
- `src/pages/ropa.astro`: reescritura completa. PageLayout + grid de imágenes (las 17 de assets).
- `src/data/supplementProducts.ts`: simplificar a un solo `imgSrc` por producto (sin flip). Actualizar títulos del new_design.

**Out of scope (for future specs):**

- Flip cards (el diseño actual usa lightbox, no flip cards).
- Cambios en `officialClothes.ts` (ya tiene la estructura correcta).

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

`officialClothes.ts` no cambia (ya tiene `imgSrc` + `imgAlt`, y se mantienen las 17 imágenes).

## Implementation plan

1. Actualizar `supplementProducts.ts`: actualizar títulos según el new_design (mantener estructura `{ imgFrontSrc, imgBackSrc, imgAlt, title }`). Build verde.
2. Reescribir `suplementos.astro`: PageLayout con title "Suplementos" + subtitle "LifePro Supplements, la marca de la casa" + `SectionTitle` "La línea" + grid (1 col mobile / 2 cols desktop) de cards. Cada card: `<a class="portfolio-lightbox" data-gallery="supplement-products-gallery" href={product.imgBackSrc}>` + `<img src={product.imgFrontSrc} />` + `<h3>{product.title}</h3>`. Sin hint "Ver información".
3. Reescribir `ropa.astro`: PageLayout con title "Ropa oficial" + subtitle "Entrena con el estilo del equipo" + grid (2 cols mobile / auto-fill 150px desktop) de cards con imagen `aspect-3/4`. Cada card: `border border-[#3a241b] bg-panel`.
4. `npm run build` + `npm run preview`: verificar que las 2 páginas renderizan correctamente con las imágenes de assets.

## Acceptance criteria

- [ ] `npm run build` sin errores.
- [ ] `supplementProducts.ts` mantiene 6 productos con `{ imgFrontSrc, imgBackSrc, imgAlt, title }` y títulos del new_design.
- [ ] Suplementos muestra grid con imagen front + título por producto.
- [ ] Clic en producto abre lightbox con imagen back (GLightbox).
- [ ] Ropa muestra grid con las 17 imágenes de assets.
- [ ] `officialClothes.ts` sin cambios.

## Decisions

- **Sí:** mantener `supplementProducts.ts` con `{ imgFrontSrc, imgBackSrc, imgAlt, title }` — el usuario confirmó que se mantiene el comportamiento de clic → lightbox.
- **Sí:** títulos del new_design ("Iso Zero proteína" etc.) — respetar el nuevo diseño.
- **Sí:** eliminar el hint "Ver información" — el usuario lo pidió explícitamente.
- **Sí:** mantener GLightbox para suplementos — funcionalidad confirmada por el usuario.
- **Sí:** mantener las 17 imágenes de ropa — el usuario dijo "utiliza las imágenes que tenemos".
- **No:** flip cards (SPEC 03) — el nuevo diseño no las usa.
- **No:** eliminar `imgBackSrc` de `supplementProducts.ts` — se usa para el lightbox.

## What is **not** in this spec

- Flip cards (el diseño actual usa lightbox, no flip cards).
- Cambios en `officialClothes.ts`.
- Modificar el contenido de `official_products/` ni `official_clothes/`.
- Eliminar GLightbox (se mantiene para suplementos).
