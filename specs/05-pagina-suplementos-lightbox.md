# SPEC 05 — Página /suplementos: lightbox de información en lugar de flip

> **Status:** Implementado
> **Depends on:** SPEC 03 (tarjetas flip, implementado), SPEC 04 (patrón GLightbox y ruta `/suplementos`, implementado)
> **Date:** 2026-12-08
> **Objective:** Reemplazar el flip de las 6 tarjetas de `/suplementos` por un lightbox GLightbox que muestre el reverso (información nutrimental) en grande al hacer click/tap, con un indicio visual persistente (lupa + texto) sobre la imagen frontal.

## Por qué existe este spec

El flip de SPEC 03 mete el reverso (retrato, p.ej. `proteina-back.jpg` a 1032×1559) dentro de la caja que define el frente (panorámico, p.ej. `protein-full-front.jpg` a 870×279): con `object-fit: contain`, la etiqueta nutrimental queda diminuta e ilegible — el problema que motivó este spec. SPEC 03 dejó explícitamente fuera el "lightbox/zoom"; SPEC 04 dejó el patrón GLightbox corriendo en todas las páginas (selector `.portfolio-lightbox` inicializado en `main.js`, cargado vía `PageLayout`) con su primer consumidor en `/ropa`. Este spec recoge ese pendiente para `/suplementos`.

## Scope

**In:**

- `src/pages/suplementos.astro`: reemplazar los 6 `<FlipCard/>` por anchors `<a class="portfolio-lightbox" data-gallery="supplement-products-gallery" title={product.title} href={product.imgBackSrc}>` que contienen la imagen frontal (`<img class="img-fluid" src={product.imgFrontSrc} alt={product.imgAlt}/>`) y el indicio persistente (`<span class="supplement-products-hint"><i class="bi bi-zoom-in"></i> Ver información</span>`, texto proponible). Eliminar el `<script>` de toggle del flip y el import de `FlipCard`. Actualizar el `<p>` superior a "Haz click o tap en una tarjeta para ver su información en grande." (proponible). El grid `row row-cols-1 g-4` queda tal cual.
- `public/assets/css/style.css`: añadir bloque `.supplement-products` — `<a>` en bloque con `overflow: hidden` y `border-radius: var(--border-radius)` (mismo patrón que `.official-clothes`); `img` a `width: 100%; height: auto` (ratio natural, sin recorte); overlay del hint pegado al borde inferior (fondo translúcido oscuro, icono + texto blancos, siempre visible, sutil intensificación en hover); `:focus-visible` en el `<a>`. Eliminar el bloque `.flip-card` completo (~líneas 472–530).
- Eliminar `src/components/FlipCard.astro` (queda sin consumidores).

**Out of scope (for future specs):**

- Cambiar columnas/layout del grid (`row-cols-1` se queda como está).
- Galería frente→reverso por producto, zoom/pinch custom o cambios en `main.js` / selector `.portfolio-lightbox`.
- Ediciones a `supplementProducts.ts`: el dato se consume tal cual (el campo `title` existente pasa a usarse; sin cambios de schema).
- Producto "óxido" (sigue fuera, desde SPEC 03).
- Optimización de imágenes (WebP, miniaturas, lazy loading).
- Cambios en `/`, `/faq`, `/ropa` o el header.
- Estilado custom del caption de GLightbox (se usa el default del vendor).
- Renombrar identificadores internos (`supplementProducts.ts`, `#supplement-products`) — decisión de SPEC 04 vigente.

## Data model

No hay estructuras nuevas. Se reutiliza `supplementProducts.ts` tal cual:

```astro
<!-- celda del grid en src/pages/suplementos.astro -->
<a
    class="portfolio-lightbox"
    data-gallery="supplement-products-gallery"
    title={product.title}
    href={product.imgBackSrc}
>
    <img class="img-fluid" src={product.imgFrontSrc} alt={product.imgAlt} />
    <span class="supplement-products-hint">
        <i class="bi bi-zoom-in"></i> Ver información
    </span>
</a>
```

- `href` = `imgBackSrc` (el reverso es la información que hoy no se lee); `src` del `<img>` = `imgFrontSrc`; `alt` = `imgAlt`.
- `title` = `product.title`: GLightbox lo muestra como caption del slide automáticamente (`glightbox.js`: si el elemento es `<a>` sin `data.title`, toma `element.title`). El campo existía en el dato sin consumidor.
- `data-gallery="supplement-products-gallery"` en los 6 anchors: las flechas/swipe navegan solo dentro del catálogo de suplementos (mismo patrón que `official-clothes-gallery`).
- Proporciones de origen: frentes panorámicos de ratio mixto (~2:1 a ~3.1:1, p.ej. 870×279 y 954×405) → `height: auto`, sin recorte; reversos retrato (944×1204 y 1032×1559) → el lightbox los muestra completos ajustando al viewport.

## Implementation plan

1. `public/assets/css/style.css`: añadir el bloque `.supplement-products` (anchor, img, overlay hint, `:focus-visible`) tras `.official-clothes`. Sin consumidores aún. Verificación manual: `/`, `/ropa` y `/suplementos` (aún con flip) siguen iguales.
2. Reescribir `src/pages/suplementos.astro`: quitar el import de `FlipCard` y el `<script>` de toggle; mapear los 6 anchors con overlay; actualizar el `<p>` del hint. Verificación manual con `npm run preview`: `/suplementos` muestra las 6 tarjetas con el indicio persistente; click/tap abre el reverso en grande con el título del producto como caption; flechas, teclado y swipe recorren los 6; Esc y click fuera cierran; Tab/Enter funcionan.
3. Eliminar `src/components/FlipCard.astro` y el bloque CSS `.flip-card` de `style.css`. Verificación manual: `/suplementos` sigue perfecto; `grep -ri "flip-card" src public/assets/css` no devuelve nada; `npm run build` verde.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, `/suplementos` muestra las 6 tarjetas en 1 columna con su `*-full-front.jpg` sin recorte.
- [ ] Cada tarjeta muestra el indicio persistente (lupa + "Ver información") sobre la imagen, visible también en táctil (sin hover).
- [ ] Ninguna tarjeta se voltea: no existe `.is-flipped` ni el script de toggle en la página.
- [ ] Click/tap en una tarjeta abre GLightbox a pantalla completa con el `*-back.jpg` correspondiente, legible.
- [ ] El slide muestra el título del producto como caption (p.ej. "Proteína").
- [ ] Flechas, teclado y swipe navegan solo entre los 6 reversos; Esc y click fuera cierran.
- [ ] Tab enfoca cada tarjeta con focus visible; Enter abre el lightbox.
- [ ] `/ropa` conserva su propio gallery de 20 prendas (los catálogos no se mezclan).
- [ ] `/`, `/faq` y `/ropa` no cambian de contenido.
- [ ] `src/components/FlipCard.astro` está eliminado y no queda ninguna referencia a `flip-card` en `src/` ni en `public/assets/css/style.css`.
- [ ] El `<p>` superior refleja el nuevo comportamiento ("...ver su información en grande" o equivalente).

## Decisions

- **Sí:** lightbox muestra solo el reverso — decisión del usuario: es la información que hoy no se alcanza a leer; el frente ya está visible en la tarjeta.
- **Sí:** indicio persistente lupa + "Ver información" — decisión del usuario; en táctil no hay hover, así que el indicio debe existir siempre.
- **Sí:** `data-gallery="supplement-products-gallery"` único para las 6 — flechas/swipe recorren el catálogo completo; mismo patrón que SPEC 04 (`official-clothes-gallery`).
- **Sí:** caption vía atributo `title` del anchor — GLightbox lo lee automáticamente; consume el campo `title` de `supplementProducts.ts` que estaba sin uso.
- **Sí:** eliminar el flip completo (componente, CSS, script) — decisión del usuario; quedaría código muerto; precedente del repo: SPEC 03 eliminó `officialProducts.ts` al perder su consumidor.
- **Sí:** frente a altura natural (`height: auto`), sin `aspect-ratio` fijo — los 6 frentes mezclan ratios (~2:1 a ~3.1:1) y son la foto completa del producto; con 1 columna las alturas variables no escalonan el grid. Es el mismo comportamiento visual de hoy.
- **Sí:** reutilizar el selector `.portfolio-lightbox` ya inicializado en `main.js` — cero JS nuevo, igual que SPEC 04.
- **Sí:** overlay translúcido oscuro con icono/texto blancos — contraste garantizado sobre fotos claras u oscuras.
- **No:** galería frente→reverso — descartado por el usuario: añade un paso extra para llegar a la información.
- **No:** indicio solo en hover — descartado: en móvil no existe hover.
- **No:** cambiar las columnas del grid (`row-cols-1`) — no pedido; el layout queda como está.
- **No:** tocar `main.js` o el selector `.portfolio-lightbox` — ya sirve a `/ropa`; este spec lo fija como en SPEC 04.
- **No:** WebP/miniaturas/lazy — consistente con SPEC 03 y SPEC 04; spec propio si llega.

## Risks

| Riesgo                                                                | Mitigación                                                                    |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Un build verde no valida los assets de `public/` (se copian verbatim) | Verificación manual obligatoria con `npm run preview` (click, teclado y swipe) |
| Si alguien cambia el selector `.portfolio-lightbox` de `main.js`, la página pierde el lightbox silenciosamente | Selector y `data-gallery` fijados en este spec (riesgo heredado de SPEC 04) |
| Frentes con ratios mixtos producen alturas de tarjeta desiguales      | Aceptado: 1 columna; mismo comportamiento visual que hoy                     |
| El caption default de GLightbox puede diferir del estilo del sitio    | Aceptado: estilado default del vendor; customizar va en spec propio           |

## What is **not** in this spec

- Cambio de layout/columnas del grid de suplementos.
- Galería frente→reverso o zoom custom dentro del lightbox.
- Cambios en `/`, `/faq`, `/ropa`, el header o `main.js`.
- Ediciones a `supplementProducts.ts`.
- Producto "óxido".
- Optimización de imágenes (WebP, miniaturas, lazy loading).
- Renombrar identificadores internos (`supplementProducts.ts`, `#supplement-products`).
- SEO/meta descriptions.

Cada uno de esos, si llega, va en su propio spec.
