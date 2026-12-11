# SPEC 06 — Menú: estado activo por página (highlight de la ruta actual)

> **Status:** Implementado
> **Depends on:** SPEC 02 (PageLayout, implementado), SPEC 04 (items del header y criterio "enlaces de página sin scrollto", implementado)
> **Date:** 2026-12-08
> **Objective:** Resaltar en el menú el enlace de la página actual (clase `active` + `aria-current="page"`, horneado en build con `Astro.url` base-aware) en las 4 rutas del sitio.

## Por qué existe este spec

Hoy el `active` está hardcodeado en "Inicio" (`Header.astro`), así que resalta en todas las páginas. El scrollspy de `main.js` (`navbarlinksActive`) solo mueve el `active` entre enlaces `scrollto` cuya sección exista en el documento; en las páginas interiores esas secciones no existen, el scrollspy nunca actúa y el falso `active` queda congelado. "Suplementos" y "Ropa" no son `scrollto` (bien, decisión de SPEC 04), así que nadie puede ponerlos activos. El pendiente quedó anotado dos veces: SPEC 04 lo dejó fuera ("estado activo por página, pendiente desde SPEC 02"); este spec lo recoge.

En la exploración aparecieron dos bugs adyacentes del mismo territorio que el usuario decidió corregir aquí: el enlace F.A.Q lleva `scrollto` sin hash (al hacer click, `select('')` lanza `SyntaxError` en consola) y `PageLayout.astro` carga `assets/vendor/swiper/js/swiper-bundle.min.js`, una ruta que no existe (404 + `ReferenceError: Swiper` en `/faq`, `/ropa` y `/suplementos`).

## Scope

**In:**

- `src/components/Header.astro`:
  - Frontmatter: derivar la ruta pública actual de forma base-aware (la derivación exacta está en Data model). Debe producir exactamente `/`, `/faq`, `/ropa` o `/suplementos` tanto en build sin base (local y deploy dev) como con el `--base` del CI de Pages.
  - Los 4 enlaces de página llevan `active` + `aria-current="page"` solo cuando su ruta coincide: Inicio (`/`), Suplementos (`/suplementos`), Ropa (`/ropa`), F.A.Q (`/faq`). El `active` fijo de "Inicio" desaparece del markup.
  - Quitar la clase `scrollto` del enlace F.A.Q: `href="/faq"` no tiene hash y hoy lanza `SyntaxError` al click. Mismo criterio de SPEC 04 para enlaces de página.
  - Los enlaces de sección (`/#hero`, `/#success-stories`, `/#about`, `/#services`, `/#celebrity-gallery`) quedan tal cual: con `scrollto` y sin `active` horneado.
- `src/layouts/PageLayout.astro`: corregir la ruta del script de Swiper, `assets/vendor/swiper/js/swiper-bundle.min.js` → `assets/vendor/swiper/swiper-bundle.min.js` (la que ya usa `Layout.astro`).

**Out of scope (for future specs):**

- El scrollspy de `main.js` y su comportamiento en `/` (funciona hoy y no se toca).
- CSS nuevo: el highlight reutiliza `.navbar .active` y `.navbar-mobile .active` del template.
- Enlaces de sección tipo `/#seccion`: siguen apuntando al index como hoy (el otro pendiente de SPEC 02/04).
- Rediseño o reorden del menú (el menú móvil hereda el highlight automáticamente).
- Limpieza de `main.js` (bloques de Swiper comentados, `.official-products-slider` huérfano desde SPEC 03).
- Rutas nuevas en el menú.
- Actualizar `AGENTS.md`.

## Data model

No hay estructuras de datos nuevas. Lo único que aparece es la ruta pública derivada por página, en el frontmatter de `Header.astro`:

```astro
---
// Ruta pública actual (base-aware): sin base → "" ; con --base (Pages) → "/<repo>"
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
const currentPath = Astro.url.pathname.replace(basePath, "").replace(/\/$/, "") || "/";
---
```

- `import.meta.env.BASE_URL` es `"/"` en local y en el deploy dev (S3 sin base), y `"/<repo>/"` en el CI de producción (Pages con `--base`).
- Invariante: `currentPath` vale exactamente uno de `/`, `/faq`, `/ropa`, `/suplementos` en cualquier modo de build.

Patrón de enlace de página (los 4 siguen esta forma, cada uno con su ruta):

```astro
<li>
  <a
    class:list={["nav-link", { active: currentPath === "/ropa" }]}
    aria-current={currentPath === "/ropa" ? "page" : undefined}
    href="/ropa"
  >
    Ropa
  </a>
</li>
```

- `class:list` con objeto: `active` se emite solo si la condición es verdadera.
- `aria-current` con `undefined` se omite del HTML (Astro no renderiza atributos nulos).
- "Inicio" (`href="/#hero"`) conserva su `scrollto`; su condición de active es `currentPath === "/"`.

## Implementation plan

1. `src/components/Header.astro`: añadir la derivación de `currentPath` en el frontmatter; convertir los 4 enlaces de página al patrón de arriba (condiciones: `/`, `/suplementos`, `/ropa`, `/faq`); quitar el `active` fijo de "Inicio"; quitar `scrollto` de F.A.Q. Verificación manual con `npm run preview`: en `/` "Inicio" activo arriba y el scrollspy lo recorre al bajar; en `/faq` activo "F.A.Q"; en `/ropa` "Ropa"; en `/suplementos` "Suplementos"; "Inicio" ya no resalta en las interiores, ni en desktop ni en el menú móvil desplegado; click en F.A.Q sin errores en consola.
2. `src/layouts/PageLayout.astro`: corregir la ruta del script de Swiper. Verificación manual: consola de `/faq`, `/ropa` y `/suplementos` sin el 404 ni el `ReferenceError: Swiper`; el lightbox de `/ropa` y `/suplementos` sigue funcionando. Verificación de compatibilidad con base: `npx astro build --base /repo-test` y comprobar con grep que `dist/ropa/index.html` hornea el `active` correcto en "Ropa" (y `dist/suplementos/index.html` en "Suplementos"). `npm run build` verde.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, en `/` "Inicio" está activo sin scroll y al bajar el `active` recorre las secciones como hoy.
- [ ] En `/faq` solo "F.A.Q" está activo; en `/ropa` solo "Ropa"; en `/suplementos` solo "Suplementos"; "Inicio" ya no está activo en ninguna interior.
- [ ] El menú móvil desplegado muestra el mismo highlight que el desktop en las 3 páginas interiores.
- [ ] El HTML generado lleva `aria-current="page"` únicamente en el enlace activo de cada página.
- [ ] Click en "F.A.Q" navega a `/faq` sin ningún error en consola (desde `/` y desde las interiores).
- [ ] La consola de `/faq`, `/ropa` y `/suplementos` no muestra el 404 de `assets/vendor/swiper/js/...` ni `ReferenceError: Swiper`; el lightbox de `/ropa` y `/suplementos` sigue funcionando.
- [ ] `npx astro build --base /repo-test` hornea el `active` correcto en `dist/ropa/index.html` ("Ropa") y `dist/suplementos/index.html` ("Suplementos"), y en `dist/index.html` lo lleva "Inicio".
- [ ] Los enlaces de sección (`/#...`) navegan y hacen scroll exactamente igual que hoy, desde `/` y desde las interiores.

## Decisions

- **Sí:** highlight en las 4 rutas (decisión del usuario) — deja de haber "Inicio" falso-activo; consistencia en todo el menú.
- **Sí:** determinado en build con `Astro.url` + `import.meta.env.BASE_URL` (decisión del usuario) — cero JS nuevo, sin flash de estado incorrecto; obligatorio para sobrevivir al `--base` del deploy a Pages.
- **Sí:** reutilizar `.navbar .active` / `.navbar-mobile .active` — el template ya define el look del highlight; cero CSS.
- **Sí:** `aria-current="page"` junto a `active` (decisión del usuario) — semántica de "página actual" para lectores de pantalla, un atributo.
- **Sí:** quitar `scrollto` de F.A.Q (decisión del usuario) — enlace de página sin hash; hoy `select('')` lanza `SyntaxError` al click; mismo criterio de SPEC 04.
- **Sí:** corregir la ruta del script de Swiper en `PageLayout` (decisión del usuario) — 1 línea; la ruta `swiper/js/` no existe y rompe la consola de las 3 interiores.
- **Sí:** "Inicio" conserva `scrollto` — `/#hero` es un anchor válido del index; su `active` en `/` coincide con el estado inicial del scrollspy (sin flash ni conflicto).
- **No:** JS en runtime en `main.js` — descartado (decisión del usuario): más código y flash de estado viejo.
- **No:** highlight solo en `/ropa` y `/suplementos` — descartado (decisión del usuario): inconsistente con `/faq`.
- **No:** estilado nuevo para el activo — descartado: el estilo del template es el lenguaje visual del menú.
- **No:** tocar el scrollspy de `main.js` — en `/` funciona; en interiores es inofensivo (sus secciones no existen).
- **No:** limpiar `main.js` (Swiper comentado, `.official-products-slider` huérfano) — preexistente desde SPEC 03; spec propio si llega.

## Risks

| Riesgo | Mitigación |
| La derivación de la ruta se rompe si cambia la config de `base`/`trailingSlash` | La derivación queda fijada en este spec (base-aware, sin trailing slash, default `"/"`); se verifica con un build de prueba con `--base` |
| Un build verde no valida el DOM renderizado ni los assets de `public/` | Verificación manual obligatoria con `npm run preview` en las 4 rutas |
| Cada ruta nueva del menú exige cablear su comparación a mano en `Header.astro` | Aceptado: menú pequeño y explícito; si crece, una lista de rutas en el frontmatter lo trivializa |

## What is **not** in this spec

- Cambios al scrollspy de `main.js` ni a su comportamiento en `/`.
- CSS nuevo o estilado distinto del highlight.
- Enlaces de sección `/#seccion` (siguen apuntando al index como hoy).
- Rediseño o reorden del menú y del menú móvil.
- Limpieza de `main.js` (Swiper comentado, `.official-products-slider` huérfano).
- Rutas nuevas en el menú.
- Actualización de `AGENTS.md`.

Cada uno de esos, si llega, va en su propio spec.
