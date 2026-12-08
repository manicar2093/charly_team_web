# SPEC 03 — Página /supplements con tarjetas flip de productos

> **Status:** Implementado
> **Depends on:** SPEC 02 (PageLayout/PageHero, ya implementado)
> **Date:** 2026-12-08
> **Objective:** Construir la página /supplements con una rejilla de 6 tarjetas flip (cara inicial `*-full-front.jpg`, reverso `*-back.jpg` al hacer click/tap) y retirar del index la sección `#official-products` completa.

## Por qué existe este spec

`/supplements` es hoy un stub de texto plano ("Suplementos") sin chrome. SPEC 02 dejó explícitamente pendiente aplicarle `PageLayout` cuando tuviera contenido. Además, las fotos de los productos llegaron en pares frente/reverso (`*-front` / `*-back` / `*-full-front`) que el slider actual no aprovecha: el usuario quiere tarjetas que se voltean al hacer click/tap. Al retirar los suplementos del index, el usuario decidió retirar también el slider de ropa; el destino de la ropa (página propia) va en un spec futuro.

## Scope

**In:**

- `public/assets/img/official_products/`: renombrar los 18 archivos con extensión `.JPG` a `.jpg` minúscula con `git mv` (listado exacto en Data model). Nadie los referencia aún.
- `src/data/supplementProducts.ts` (nuevo): 6 productos con la forma `{ imgFrontSrc, imgBackSrc, imgAlt }`. Cara frontal = `*-full-front.jpg`; reverso = `*-back.jpg`.
- `src/components/FlipCard.astro` (nuevo): tarjeta flip basada en `<button class="flip-card">` con `aria-pressed`, dos caras (`flip-card-front` / `flip-card-back`) y las tres props de datos. Enfocable con Tab; Enter/Espacio disparan click nativo.
- `public/assets/css/style.css`: bloque `.flip-card` — `perspective` en la tarjeta, `rotateY(180deg)` de `.flip-card-inner` con clase `.is-flipped`, `backface-visibility: hidden` en ambas caras, cara trasera con `object-fit: contain` y fondo neutro, `:focus-visible` visible, transición ~0.6s.
- `src/pages/supplements.astro`: reemplazar el stub por `<PageLayout title="Suplementos" subtitle="Suplementos de la marca de la casa: ¡LifePro Supplements!">` (textos proponibles) con una sección `id="supplement-products"`: `<p>` hint corto "Haz click o tap en una tarjeta para ver su información." (proponible), grid `row row-cols-1 row-cols-sm-2 row-cols-md-3` con 6 `<FlipCard/>` y un `<script>` que en click alterna `.is-flipped` y actualiza `aria-pressed`.
- `src/pages/index.astro`: eliminar la sección `#official-products` completa (ambos sliders) y los imports `Slider`, `officialProducts` y `officialClothes`.
- Eliminar `src/data/officialProducts.ts` (queda sin consumidores).

**Out of scope (for future specs):**

- Página de la ropa (`/clothes` u otra): la ropa sale del index en este spec, pero su nuevo destino va en spec propio. Por eso se conservan `officialClothes.ts`, `Slider.astro` y las imágenes de ropa.
- Producto "óxido": no tiene par front/back; no entra.
- Imágenes viejas `proteina.jpg`, `creatina.jpg`, `glutamina.jpg`, `oxido.jpg`, `bcaas.jpg`: quedan en disco sin uso; su limpieza va en otro momento.
- Nombres, precios o CTA por producto; lightbox/zoom.
- Optimización de imágenes (WebP, lazy loading).
- SEO/meta descriptions por página (solo `headTitle` vía PageLayout).
- Enlaces del header tipo `/#seccion` (pendiente desde SPEC 02).

## Data model

```ts
// src/data/supplementProducts.ts
export const supplementProducts = [
  { imgFrontSrc: "assets/img/official_products/protein-full-front.jpg",  // ojo: "protein", no "proteina"
    imgBackSrc:   "assets/img/official_products/proteina-back.jpg",
    imgAlt:       "charly_team_proteina_official" },
  { imgFrontSrc: "assets/img/official_products/creatina-full-front.jpg",
    imgBackSrc:   "assets/img/official_products/creatina-back.jpg",
    imgAlt:       "charly_team_creatina_official" },
  { imgFrontSrc: "assets/img/official_products/glutamina-full-front.jpg",
    imgBackSrc:   "assets/img/official_products/glutamina-back.jpg",
    imgAlt:       "charly_team_glutamina_official" },
  { imgFrontSrc: "assets/img/official_products/bcaa-full-front.jpg",
    imgBackSrc:   "assets/img/official_products/bcaa-back.jpg",
    imgAlt:       "charly_team_bcaa_official" },
  { imgFrontSrc: "assets/img/official_products/prework-full-front.jpg",
    imgBackSrc:   "assets/img/official_products/prework-back.jpg",
    imgAlt:       "charly_team_prework_official" },
  { imgFrontSrc: "assets/img/official_products/life-free-fat-full-front.jpg",
    imgBackSrc:   "assets/img/official_products/life-free-fat-back.jpg",
    imgAlt:       "charly_team_life_free_fat_official" },
];
```

- `FlipCard` props: `{ imgFrontSrc: string; imgBackSrc: string; imgAlt: string }`.
- `imgAlt` se aplica a ambas caras (es el mismo producto).
- Rutas site-root-relativas hacia `public/` (convención del repo); `alt` sigue el patrón `charly_team_<producto>_official` existente.
- Renombrar a `.jpg` (los 18 `.JPG` actuales): `bcaa-back`, `bcaa-front`, `bcaa-full-front`, `creatina-back`, `creatina-front`, `creatina-full-front`, `glutamina-back`, `glutamina-front`, `glutamina-full-front`, `life-free-fat-back`, `life-free-fat-front`, `life-free-fat-full-front`, `prework-back`, `prework-front`, `prework-full-front`, `proteina-back`, `proteina-front`, `protein-full-front`.

## Implementation plan

1. Renombrar los 18 `.JPG` → `.jpg` en `public/assets/img/official_products/` con `git mv`. Nada los referencia aún; el sitio queda funcional. Verificación manual: `ls public/assets/img/official_products/*.JPG` no devuelve nada y `git status` muestra renames.
2. Crear `src/data/supplementProducts.ts` con las 6 entradas del data model (nombres ya en minúscula). Sin consumidores; el sitio sigue igual.
3. Crear `src/components/FlipCard.astro`: `<button class="flip-card" aria-pressed="false">` con las dos caras. Sin consumidores; el sitio sigue igual.
4. Añadir el bloque `.flip-card` a `public/assets/css/style.css` (perspective, `.is-flipped` → `rotateY(180deg)`, `backface-visibility`, cara trasera con `object-fit: contain` y fondo neutro, `:focus-visible`). Verificación manual: `/` sigue igual.
5. Reemplazar `src/pages/supplements.astro` por la página completa: `PageLayout` con banner + sección `#supplement-products` (hint + grid + 6 `<FlipCard/>`) + `<script>` de toggle. Verificación manual con `npm run preview`: `/supplements` muestra las 6 tarjetas y el flip funciona con mouse, teclado y touch.
6. Quitar del index la sección `#official-products` y sus imports (`Slider`, `officialProducts`, `officialClothes`); eliminar `src/data/officialProducts.ts`. Verificación manual: `/` sin la sección y resto intacto; `npm run build` verde.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, `/supplements` renderiza chrome completo: header, banner compacto (logo + "Suplementos" + subtítulo), grid, footer y back-to-top; la pestaña muestra "Suplementos | #CharlyTeam".
- [ ] Se ven 6 tarjetas: proteína, creatina, glutamina, BCAA, prework y life free fat; sin interactuar, cada una muestra su `*-full-front.jpg`.
- [ ] Click/tap sobre una tarjeta muestra `*-back.jpg`; un segundo click/tap la regresa al frente.
- [ ] Tab enfoca cada tarjeta con focus visible; Enter/Espacio alternan el flip.
- [ ] A ~375px hay 1 columna, a ~600px 2, a ≥768px 3; sin scroll horizontal.
- [ ] El index ya no contiene `#official-products` ni ningún slider de productos; las demás secciones quedan intactas.
- [ ] "Óxido" no aparece en `/supplements`.
- [ ] No queda ningún `.JPG` mayúscula en `public/assets/img/official_products/`.
- [ ] `officialProducts.ts` está eliminado; `officialClothes.ts` y `Slider.astro` siguen presentes.

## Decisions

- **Sí:** cara frontal = `*-full-front.jpg` — decisión del usuario en fase de preguntas (corrige la lectura inicial de `*-front.jpg`).
- **Sí:** renombrar los 18 `.JPG` a `.jpg` — el CI de GitHub Pages corre en Linux (case-sensitive); un `src` en minúscula con archivo en mayúscula rompe solo en producción. Se renombran los 18, no solo los 12 usados, para eliminar la clase completa del bug.
- **Sí:** retirar del index la sección completa (ropa incluida) — decisión del usuario; la ropa tendrá página propia en un spec futuro.
- **Sí:** `<button>` como contenedor de la tarjeta — Tab/Enter/Espacio funcionan nativos sin JS extra; `aria-pressed` comunica el estado volteado.
- **Sí:** grid Bootstrap (`row-cols-1` / `row-cols-sm-2` / `row-cols-md-3`) en lugar de Swiper — catálogo fijo de 6; el carrusel añade fricción a un gesto de inspección.
- **Sí:** conservar `officialClothes.ts`, `Slider.astro` e imágenes viejas — tendrán consumidor en el spec de la ropa; no se borra lo que ya tiene destino.
- **Sí:** borrar `officialProducts.ts` — su único consumidor (el slider de suplementos) desaparece; lo reemplaza `supplementProducts.ts`.
- **Sí:** un `imgAlt` por producto aplicado a ambas caras — mismo patrón `charly_team_<producto>_official` del repo.
- **Sí:** `object-fit: contain` en la cara trasera — el reverso es información nutrimental; `cover` podría recortar texto legible.
- **No:** `*-front.jpg` como cara frontal — descartado por el usuario.
- **No:** "óxido" como tarjeta estática — descartado; no tiene par front/back.
- **No:** nombre del producto bajo la tarjeta — la tarjeta es solo la imagen.
- **No:** aplicar `PageLayout` a `/clothes` — SPEC 02 lo dejó para su spec propio; aquí solo se toca `/supplements`.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Un build verde no valida los assets de `public/` (se copian verbatim) | Verificación manual obligatoria con `npm run preview` (mouse, teclado y touch) |
| Renombrar mayúscula→minúscula en macOS (FS insensible a mayúsculas) puede confundir a git | Hacerlo con `git mv` y revisar `git status` antes de continuar |
| Frente y reverso pueden tener proporciones distintas | La frontal define la caja; la trasera usa `object-fit: contain` + fondo neutro |
| Navegadores muy viejos sin 3D transforms | Degradación aceptada: no voltea, la cara frontal sigue visible y nada se rompe |
| Inconsistencia de nombres (`protein-full-front` vs `proteina-back`) | Nombres exactos fijados en el data model; verificar las 6 tarjetas en preview |

## What is **not** in this spec

- Página de la ropa (`/clothes` u otra) — spec propio.
- Producto "óxido".
- Nombres, precios o CTA por producto.
- Lightbox/zoom de imágenes.
- Cambios en `/faq`, `/clothes` o el resto del index.
- SEO/meta descriptions y optimización de imágenes.

Cada uno de esos, si llega, va en su propio spec.
