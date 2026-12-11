# SPEC 01 — Hero con logo transparente, fondo claro y diseño responsive

> **Status:** Aprobado
> **Depends on:** —
> **Date:** 2026-12-07
> **Objective:** Rediseñar el hero para mostrar el logo transparente (`logo_transparente.png`) sobre un fondo blanco contrastante, con layout adaptativo en móvil, tablet y desktop.

## Por qué existe este spec

El hero actual es oscuro (overlay `rgba(0,0,0,0.6)` sobre body blanco), usa `logo.jpg` con tamaño fijo inline (`width: 400px; height: 400px`) y solo tiene una media query tipográfica. El usuario quiere el logo transparente sobre fondo claro, anticipando un futuro modo oscuro. Cambiar a fondo claro **obliga** a ajustar el header: sus enlaces y toggle son `#fff` hoy y quedarían invisibles.

## Scope

**In:**

- `src/components/Hero.astro`: reemplazar `logo.jpg` → `assets/img/logo_transparente.png`, `alt="Logo #CharlyTeam"`, eliminar estilos inline del `<img>`, usar clase `.hero-logo`. El orden del contenido se mantiene: h1 → logo → h2 → botón.
- `public/assets/css/style.css`, bloque Hero (`#hero`): fondo `var(--gray-bg)` (#FDFFFC), eliminar `#hero:before` (overlay oscuro), invertir colores de texto (`h1` → `var(--black)`, `h2` → gris oscuro), `min-height: 100vh` con fallback `100dvh`, `.hero-container` sin posicionamiento absoluto con `padding-top` (~110px) para despejar el header fijo.
- `.hero-logo` responsive: `width: clamp(180px, 40vw, 400px); max-width: 100%; height: auto`.
- Media queries para tipografía y espaciados: base desktop, ≤768px (tablet: h1 ~32px, h2 20px), ≤576px (móvil: h1 ~28px, h2 18px, espaciados compactos).
- Contraste del header (consecuencia obligatoria del fondo claro): `.navbar a`, `.mobile-nav-toggle` y `#header .logo a` → `var(--black)`; hover/active → `var(--primary)`; `#header.header-scrolled` → fondo claro con sombra sutil (hoy es `rgba(0,0,0,0.9)`).
- El cambio aplica a las 4 rutas que renderizan `Layout.astro` (`index`, `faq`, `supplements`, `clothes`) porque comparten el componente `Hero.astro`.
  - **Corrección (2026-12-07, durante la implementación):** la premisa era incorrecta. Solo `index.astro` renderiza `Layout.astro` (y por tanto `Hero.astro`); `faq.astro` rendera únicamente `<FAQ/>` sin Layout (fragmento sin chrome) y `supplements`/`clothes` son stubs de texto plano. El hero nuevo aplica a cualquier ruta que use el Layout — hoy, `index`. Darles chrome a las páginas interiores va en un spec propio.

**Out of scope (for future specs):**

- Modo oscuro. Este spec solo deja el fondo del hero definido en una única propiedad (`background` de `#hero`) para facilitar ese cambio futuro.
- Optimización de imagen del logo (WebP/AVIF, `srcset`, lazy loading).
- Logo del header: `<h1 class="logo">` está vacío hoy; poblarlo no está aquí.
- Rediseño de otras secciones (`.cta`, services, sliders, footer).
- Menú móvil desplegable (`.navbar-mobile`): tiene fondo y colores propios (`#fff` / `#493c3e`) y no necesita cambios.

## Data model

Este feature no introduce estructuras de datos nuevas. Es un cambio puramente visual: reutiliza el asset existente `public/assets/img/logo_transparente.png` (750×781 px, PNG con canal alfa) y las variables CSS ya definidas en `:root` de `public/assets/css/style.css` (`--gray-bg`, `--black`, `--primary`).

## Implementation plan

1. **`src/components/Hero.astro`**: cambiar `src` a `assets/img/logo_transparente.png`, `alt="Logo #CharlyTeam"`, quitar los estilos inline del `<img>` (y los de margen de h1/h2), añadir clase `hero-logo`. Verificación manual: el logo transparente aparece en el dev server.
2. **Fondo y colores del hero** (`public/assets/css/style.css`, bloque `#hero`): `background: var(--gray-bg)`, eliminar `#hero:before`, `h1 { color: var(--black) }`, `h2` en gris oscuro legible. Verificación manual: en desktop, textos legibles y logo visible sobre fondo claro.
3. **Estructura responsive del hero**: `#hero` pasa de `height: 100vh` a `min-height: 100vh` + `min-height: 100dvh` (fallback primero); `.hero-container` deja el posicionamiento absoluto y se centra con flex, con `padding-top` ~110px para despejar el header fijo; añadir regla `#hero .hero-logo { width: clamp(180px, 40vw, 400px); max-width: 100%; height: auto; }`. Verificación manual: el hero llena el viewport sin recortes y el logo escala al redimensionar.
4. **Breakpoints de tipografía**: extender el bloque `@media (max-width: 768px)` (h1 ~32px/40px, h2 20px) y añadir `@media (max-width: 576px)` (h1 ~28px/36px, h2 18px/24px, márgenes compactos). Verificación manual en 375px y 768px.
5. **Contraste del header**: `.navbar a` / `.mobile-nav-toggle` / `#header .logo a` → `var(--black)`; `.navbar a:hover`, `.navbar .active` → `var(--primary)`; `#header.header-scrolled` → fondo claro (`var(--gray-bg)`) + sombra sutil. Verificación manual: nav legible sobre el hero blanco, barra clara al hacer scroll, menú móvil desplegable intacto.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [x] `src/components/Hero.astro` referencia `assets/img/logo_transparente.png` y no quedan estilos inline en el `<img>`.
- [x] El fondo del hero es `var(--gray-bg)` y la regla `#hero:before` (overlay oscuro) está eliminada.
- [x] `#hero h1` es `var(--black)` y `#hero h2` un gris oscuro legible — no queda texto claro sobre fondo claro.
- [ ] A 375px de ancho, el logo se ve completo sin scroll horizontal y h1/h2/botón no se recortan.
- [ ] A 768px el logo mide ~307px (40vw) y a ≥1000px queda en el tope de 400px, con la proporción 750:781 intacta (`height: auto`).
- [ ] En un viewport corto horizontal (p.ej. 667×375), el contenido del hero no queda debajo del header fijo.
- [ ] Los enlaces del navbar y el toggle móvil son legibles sobre el hero blanco; al hacer scroll, el header muestra fondo claro con sombra.
- [ ] El menú móvil desplegable se ve igual que antes (fondo `#fff`, enlaces `#493c3e`).
- [x] `npm run build` termina sin errores.
- [x] Con `npm run preview`, las rutas `index`, `faq`, `supplements` y `clothes` renderizan el hero nuevo. → **Verificado donde aplica:** `index` renderiza el hero nuevo (comprobado contra el preview). `faq`, `supplements` y `clothes` no renderizan hero en absoluto — fragmento/stubs preexistentes; ver la corrección en Scope.

## Decisions

- **Sí:** fondo blanco sólido con `var(--gray-bg)` — decisión del usuario; anticipa el modo oscuro y aísla el cambio en una sola propiedad.
- **No:** foto de fondo con overlay oscuro (estilo `.cta`) — descartado por el usuario; el logo oscuro necesita un fondo claro.
- **Sí:** `logo_transparente.png` en vez de `logo.jpg` — pedido explícito; el canal alfa funciona sobre fondo claro.
- **Sí:** ajustar también los colores del header — obligatorio: `.navbar a` y `.mobile-nav-toggle` son `#fff` hoy y serían invisibles sobre el hero claro.
- **Sí:** `#header.header-scrolled` pasa de `rgba(0,0,0,0.9)` a fondo claro + sombra — una barra negra sobre un sitio claro se vería inconsistente.
- **Sí:** `min-height: 100vh` + fallback `100dvh` en lugar de `height: 100vh` fijo — evita recortes en móviles con viewport dinámico.
- **Sí:** una sola regla `clamp(180px, 40vw, 400px)` para el logo — cubre los tres breakpoints sin media queries adicionales.
- **Sí:** mantener el orden h1 → logo → h2 → botón — decisión del usuario.
- **No:** re-exportar u optimizar el PNG del logo — fuera de alcance; spec propio si hace falta.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| El PNG del logo puede tener halos/borde oscuro si fue exportado para fondo oscuro (no fue posible inspeccionarlo visualmente: el agente no soporta lectura de imágenes) | Revisar sobre el fondo claro en `npm run preview`; si flota, un `drop-shadow` sutil o re-export van en otro spec |
| `100dvh` no existe en navegadores antiguos | Declarar primero `min-height: 100vh`; los navegadores antiguos ignoran la línea siguiente |
| Un build verde no valida los assets de `public/` (se copian verbatim) | Verificación manual obligatoria con `npm run preview` en 375px / 768px / ≥1200px |
| El hero lo comparten las 4 rutas vía `Layout.astro` | Comportamiento actual e intencional; cubierto en acceptance criteria |
| Contenido + `padding-top` podría superar viewports muy cortos | `min-height` (no `height`) permite que el hero crezca; caso 667×375 en acceptance criteria |

## What is **not** in this spec

- Modo oscuro.
- Optimización del logo (WebP/AVIF, `srcset`, lazy loading).
- Logo del header (poblar `<h1 class="logo">`).
- Rediseño de otras secciones (`.cta`, services, sliders, footer).
- Cambios al menú móvil desplegable.

Cada uno de estos, si llega, va en su propio spec.
