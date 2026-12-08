# SPEC 04 — Página /ropa con catálogo en grid y lightbox de prendas

> **Status:** Implementado
> **Depends on:** SPEC 02 (PageLayout/PageHero, ya implementado)
> **Date:** 2026-12-08
> **Objective:** Crear la página `/ropa` con un catálogo en grid de las 20 prendas de `officialClothes.ts` (ampliación al click vía lightbox GLightbox), renombrar la ruta `/supplements` → `/suplementos` y enlazar ambas páginas desde el header en lugar del anchor muerto "Productos oficiales".

## Por qué existe este spec

SPEC 03 retiró del index la sección `#official-products` completa y dejó explícitamente pendiente el destino de la ropa: "página propia en un spec propio". Este es ese spec. Hoy la ropa no tiene destino: `/clothes` es un stub de una línea sin chrome y `officialClothes.ts` quedó sin consumidores. Además, el header sigue enlazando `#official-products`, una sección que ya no existe en ninguna página.

Con la nueva página en `/ropa`, el usuario definió un estándar de rutas en español para las páginas de contenido: `/supplements` se renombra a `/suplementos` (`/faq` se queda tal cual: "F.A.Q" es un término universal). Hay dos referencias vivas que hay que alinear: la tarjeta "Suplementos" del index enlaza `/supplements` (se rompería con el rename) y la tarjeta "Ropa deportiva" enlaza `/clothing`, una ruta que nunca ha existido.

## Scope

**In:**

- `src/pages/ropa.astro` (nuevo): `<PageLayout title="Ropa" subtitle="Ropa oficial de #CharlyTeam: entrena con el estilo del equipo">` (subtítulo proponible) con una sección `id="official-clothes"`: `<p>` hint corto "Haz click o tap en una prenda para verla en grande." (proponible) y grid `row row-cols-2 row-cols-sm-3 row-cols-lg-4 g-4` con las 20 prendas de `officialClothes.ts`. Cada celda: `<a class="portfolio-lightbox" data-gallery="official-clothes-gallery" href={imgSrc}><img class="img-fluid" src={imgSrc} alt={imgAlt}/></a>`. La misma ruta sirve de miniatura y de imagen ampliada.
- `src/data/officialClothes.ts`: mismas 20 entradas e imágenes; solo cambia `imgAlt`, hoy repetido (`"official_clothes"` ×20), a valores únicos `charly_team_ropa_oficial_NN` (NN = 01..20 en el orden actual del archivo).
- `public/assets/css/style.css`: bloque `.official-clothes` tras el bloque `.flip-card` (~línea 528): `<a>` en bloque con `overflow: hidden` y `border-radius: var(--border-radius)`; `img` con `aspect-ratio: 3 / 4`, `object-fit: cover`, transición y hover sutil (`transform: scale(1.03)`); `:focus-visible` en el `<a>`.
- `git mv src/pages/supplements.astro src/pages/suplementos.astro`: la ruta pasa de `/supplements` a `/suplementos`; el contenido (las 6 tarjetas flip de SPEC 03) queda intacto. Sin redirección.
- `src/data/services.ts`: `buttonAnchor: "/supplements"` → `"/suplementos"` (si no, el CTA "Ver suplementos" del index queda roto) y `buttonAnchor: "/clothing"` → `"/ropa"` (hoy apunta a una ruta inexistente).
- `src/components/Header.astro`: eliminar el `<li>` "Productos oficiales" (apunta a `#official-products`, que ya no existe) y añadir en su lugar `<li><a class="nav-link" href="/suplementos">Suplementos</a></li>` y `<li><a class="nav-link" href="/ropa">Ropa</a></li>` — sin clase `scrollto` porque son enlaces de página, no anchors. Textos proponibles. El menú móvil hereda los items automáticamente.
- `src/pages/clothes.astro`: eliminar el stub — queda superseded por `/ropa` y nada lo enlaza hoy.

**Out of scope (for future specs):**

- Las 31 imágenes nuevas en disco (`official_clothes_21..51.jpg`): quedan sin referencia; incorporarlas o limpiarlas va en spec propio.
- Nombres, precios, tallas o CTA por prenda.
- Optimización de imágenes (WebP, miniaturas separadas de menor peso, lazy loading).
- Renombrar `/faq` — decisión del usuario: "F.A.Q" se queda tal cual.
- Renombrar identificadores internos (`supplementProducts.ts`, `FlipCard.astro`, `#supplement-products`): el estándar aplica a rutas públicas, no al código.
- Redirecciones (`/clothes` → `/ropa`, `/supplements` → `/suplementos`): site estático sin inbound links externos conocidos; los enlaces internos se actualizan.
- Enlaces del header tipo `/#seccion` y estado activo por página (pendiente desde SPEC 02).
- Cambios de contenido en `/`, `/faq` o la página de suplementos (en `/` solo cambian los dos `buttonAnchor` y el item de menú compartido).
- Actualizar `AGENTS.md` (su lista de rutas ya quedó desfasada desde SPEC 03; va aparte).

## Data model

```ts
// src/data/services.ts — solo cambian los buttonAnchor de 2 servicios
{ title: "Suplementos",    buttonAnchor: "/suplementos", buttonText: "Ver suplementos" },
{ title: "Ropa deportiva", buttonAnchor: "/ropa",        buttonText: "Ver ropa deportiva" },
```

```ts
// src/data/officialClothes.ts — mismas 20 entradas; solo imgAlt cambia
export const officialClothes = [
    { imgSrc: "assets/img/official_clothes/official_clothes_1.jpg",  imgAlt: "charly_team_ropa_oficial_01" },
    // … ídem para 2..19, con NN = 02..19 …
    { imgSrc: "assets/img/official_clothes/official_clothes_20.jpg", imgAlt: "charly_team_ropa_oficial_20" },
];
```

- No hay estructuras nuevas: se reutilizan `{ imgSrc, imgAlt }[]` y `services.ts` tal cual.
- La ruta de suplementos cambia solo por el nombre del archivo de página (Astro deriva las rutas de `src/pages/`); ni `PageLayout`, ni el banner, ni las tarjetas flip se tocan.
- Celda del grid: el `href` del `<a>` y el `src` del `<img>` son la misma ruta (no hay miniaturas separadas).
- `data-gallery="official-clothes-gallery"` en los 20 anchors: las flechas del lightbox navegan solo dentro del catálogo.
- Proporciones de origen mezcladas (retrato ~900×1280 hasta paisaje 1280×651): el recorte `cover` afecta solo a la miniatura del grid; el lightbox muestra siempre la foto completa.

## Implementation plan

1. `src/data/officialClothes.ts`: actualizar los 20 `imgAlt` a `charly_team_ropa_oficial_NN`. Nadie consume el dato hoy (SPEC 03 retiró sus imports); el sitio queda funcional e igual.
2. `public/assets/css/style.css`: añadir el bloque `.official-clothes` tras `.flip-card`. Sin consumidores; verificación manual: `/` y `/supplements` siguen iguales.
3. Crear `src/pages/ropa.astro` completa y actualizar en `services.ts` `"/clothing"` → `"/ropa"` (la página y su CTA del index aterrizan juntos). Verificación manual con `npm run preview`: `/ropa` muestra banner compacto, grid responsive y lightbox (click abre; flechas, teclado y swipe navegan; Esc y click fuera cierran); el botón "Ver ropa deportiva" del index navega a `/ropa`.
4. `git mv src/pages/supplements.astro src/pages/suplementos.astro` y actualizar en `services.ts` `"/supplements"` → `"/suplementos"` (rename y su referencia interna en el mismo paso; el CTA nunca queda roto). Verificación manual: `/suplementos` muestra las 6 tarjetas flip intactas; `/supplements` responde 404; el botón "Ver suplementos" del index navega a `/suplementos`.
5. `src/components/Header.astro`: reemplazar el `<li>` "Productos oficiales" por los items "Suplementos" → `/suplementos` y "Ropa" → `/ropa` (enlaces planos, sin `scrollto`). Verificación manual: el menú desktop y el móvil muestran ambos items y navegan a ambas páginas.
6. Eliminar `src/pages/clothes.astro`. Verificación manual: `/clothes` responde 404 en `npm run preview`; las demás páginas siguen bien; `npm run build` verde.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, `/ropa` renderiza chrome completo: header, banner compacto (logo + "Ropa" + subtítulo), grid, footer y back-to-top; la pestaña muestra "Ropa | #CharlyTeam".
- [ ] El grid muestra exactamente las 20 prendas actuales (`official_clothes_1..20.jpg`), ninguna más.
- [ ] Click/tap sobre una prenda abre GLightbox a pantalla completa; Esc y click fuera lo cierran.
- [ ] Dentro del lightbox, flechas, teclado y swipe navegan solo entre las 20 prendas del catálogo.
- [ ] A ~375px hay 2 columnas, a ≥576px 3, a ≥992px 4; sin scroll horizontal.
- [ ] Las 20 miniaturas del grid tienen la misma altura (recorte `cover`); el lightbox muestra cada foto sin recorte.
- [ ] Las 20 imágenes tienen `alt` único (`charly_team_ropa_oficial_NN`).
- [ ] `/suplementos` renderiza las 6 tarjetas flip intactas (mismo contenido que hoy); `/supplements` responde 404.
- [ ] El header (desktop y móvil) ya no contiene "Productos oficiales"; contiene "Suplementos" → `/suplementos` y "Ropa" → `/ropa`.
- [ ] En el index, el botón "Ver suplementos" navega a `/suplementos` y "Ver ropa deportiva" navega a `/ropa` (este último estaba roto hacia `/clothing`).
- [ ] El menú móvil desplegable funciona en `/ropa` y los dos items nuevos navegan bien.
- [ ] `/clothes` ya no existe (404) y ninguna página la enlaza.
- [ ] `/` y `/faq` no cambian de contenido, salvo los dos `buttonAnchor` de servicios y el item de menú compartido.
- [ ] `official_clothes_21..51.jpg` siguen en disco y sin referencias en el código.

## Decisions

- **Sí:** ruta `/ropa` — decisión del usuario; prefiere la ruta en español aunque existía el stub `/clothes`.
- **Sí:** renombrar `/supplements` → `/suplementos` — decisión del usuario; estándar de rutas en español para las páginas de contenido, junto con `/ropa`.
- **Sí:** rename vía `git mv` del archivo de página, sin redirect — página nueva (SPEC 03) cuyo único enlace interno (CTA del index) se actualiza en el mismo paso del plan.
- **Sí:** actualizar los dos `buttonAnchor` de `services.ts` — obligado para `"/supplements"` (si no, el CTA queda roto) y corrige el enlace roto preexistente `"/clothing"` (ruta que nunca existió; la tarjeta ya quería apuntar a la ropa).
- **Sí:** `/faq` se queda tal cual — decisión del usuario; "F.A.Q" es un término universal que ya se muestra así en el menú.
- **Sí:** eliminar el stub `/clothes` — nada lo enlaza y queda superseded; site estático sin redirecciones server-side.
- **Sí:** GLightbox con el selector ya inicializado (`.portfolio-lightbox` en `main.js`) — el vendor ya se carga en todas las páginas vía `PageLayout`; zoom, teclado y táctil gratis; la página de ropa es su primer consumidor.
- **Sí:** `data-gallery="official-clothes-gallery"` — agrupa las 20 prendas para que las flechas naveguen dentro del catálogo.
- **Sí:** solo las 20 imágenes actuales — decisión del usuario; las 31 nuevas (21..51) quedan para un spec propio.
- **Sí:** tarjeta = solo la imagen — decisión del usuario; mismo criterio que SPEC 03 ("la tarjeta es solo la imagen").
- **Sí:** grid `row-cols-2 row-cols-sm-3 row-cols-lg-4` — catálogo de 20 prendas; 2 columnas en móvil y hasta 4 en desktop compensan el largo de la página.
- **Sí:** `aspect-ratio: 3 / 4` + `object-fit: cover` en las miniaturas — las fotos mezclan retrato y paisaje; sin normalizar, el grid queda escalonado. El recorte es solo del thumbnail; la ampliación es completa.
- **Sí:** misma imagen como miniatura y ampliación — no hay archivos separados; el peso extra va en el spec de optimización.
- **Sí:** links del header sin clase `scrollto` — son rutas de página, no anchors; evita el handler de scroll de `main.js`.
- **Sí:** `imgAlt` únicos (`charly_team_ropa_oficial_NN`) — hoy las 20 comparten "official_clothes"; sigue el patrón `charly_team_<cosa>_official` del repo.
- **No:** ruta `/clothes` — descartada por el usuario.
- **No:** renombrar `/faq` — descartado por el usuario.
- **No:** renombrar identificadores internos (`supplementProducts.ts`, `FlipCard.astro`, `#supplement-products`) — el estándar es de rutas públicas; churn interno sin beneficio.
- **No:** nombres/precios/tallas por prenda — descartado en fase de preguntas.
- **No:** redirecciones de `/clothes` o `/supplements` — overkill en un estático sin inbound links conocidos.
- **No:** WebP/miniaturas/lazy — consistente con SPEC 03; va en spec propio.
- **No:** estado activo por página y anchors `/#seccion` — pendiente desde SPEC 02; sigue fuera.

## Risks

| Riesgo                                                                 | Mitigación                                                                                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Un build verde no valida los assets de `public/` (se copian verbatim)   | Verificación manual obligatoria con `npm run preview` (click, teclado y swipe)                                 |
| Renombrar `/supplements` rompe el CTA del index si `services.ts` no se actualiza a la vez | El rename y su `buttonAnchor` van juntos en el paso 4 del plan; verificación manual del botón |
| Página pesada: 20 JPG ~1280px servidos como miniatura y ampliación      | Aceptado por ahora; la optimización está explícitamente fuera de scope                                        |
| Si alguien cambia el selector `.portfolio-lightbox` de `main.js`, `/ropa` pierde el lightbox silenciosamente | Selector y `data-gallery` quedan fijados en este spec            |
| El recorte `cover` en fotos muy anchas (p.ej. `official_clothes_17.jpg`, 1280×651) es agresivo | Aceptado: la ampliación muestra la foto completa                          |
| Bookmarks externos a `/clothes` o `/supplements`                        | Páginas nuevas/stub sin inbound links conocidos; se acepta el 404                                            |

## What is **not** in this spec

- Las 31 imágenes nuevas (`official_clothes_21..51.jpg`) — spec propio si se incorporan.
- Nombres, precios, tallas o CTA por prenda.
- Optimización de imágenes (WebP, miniaturas, lazy loading).
- Renombrar `/faq`.
- Renombrar identificadores internos de código (`supplementProducts.ts`, `FlipCard.astro`, `#supplement-products`).
- Redirecciones de `/clothes` o `/supplements`.
- Enlaces `/#seccion` del header y estado activo por página.
- Cambios de contenido en `/`, `/faq` o la página de suplementos.
- Actualización de `AGENTS.md`.

Cada uno de esos, si llega, va en su propio spec.
