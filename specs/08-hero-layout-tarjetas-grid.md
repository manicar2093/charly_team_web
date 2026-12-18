# SPEC 08 — Hero con layout de tarjetas grid

> **Status:** Aproved
> **Depends on:** SPEC 01
> **Date:** 2026-12-17
> **Objective:** Rediseñar el hero del index con un layout de tarjetas en grid: titular grande arriba, tarjeta de logo a la izquierda y dos tarjetas apiladas (Servicios + Recomendados) a la derecha.

## Por qué existe este spec

El hero actual (SPEC 01) es un layout vertical centrado: h1 → logo → h2 → dos CTAs en fila. Funciona, pero no comunica la jerarquía de servicios ni invita a la acción con la misma claridad que un layout basado en tarjetas. La referencia visual del usuario propone un grid de 2 columnas con tarjetas que agrupan la información por contexto ("¿Comenzamos tu transformación?" → Servicios, "¿Necesitas otro servicio?" → Recomendados). Este spec adapta ese layout al stack existente (Bootstrap grid, variables CSS, `logo_transparente.png`), sin copiar colores ni tipografías de la referencia.

## Scope

**In:**

- `src/components/Hero.astro`: reemplazar el markup vertical actual (h1 → logo → h2 → fila de CTAs) por el nuevo layout:
  - Titular grande centrado arriba (`<h1>`) con el texto actual: "Conoce tu potencial y llega a lo más alto".
  - Grid de 2 columnas debajo (Bootstrap `row`):
    - **Columna izquierda** (~60% en desktop): tarjeta con fondo claro, bordes redondeados, logo `logo_transparente.png` centrado a gran tamaño. Debajo de la tarjeta, fuera del card, las 3 categorías de marca como texto plano: "ACONDICIONAMIENTO FÍSICO · NUTRICIÓN DEPORTIVA · ESTÉTICA CORPORAL" (las mismas del h2 actual, movidas aquí).
    - **Columna derecha** (~40% en desktop): dos tarjetas apiladas verticalmente:
      - **Tarjeta superior** (fondo oscuro `var(--black)`): subtítulo "¿Comencemos tu transformación?", heading "SERVICIOS", 3 pills con los primeros 3 servicios de `services.ts` (Biotest, Entrenamiento Personalizado, Plan de Alimentación), botón CTA "VER SERVICIOS" que hace scroll a `#services`.
      - **Tarjeta inferior** (fondo claro): subtítulo "¿Necesitas otro servicio para tu progreso?", heading "RECOMENDADOS", botón CTA "VER RECOMENDADOS" que navega a `/colaboradores`.
- `public/assets/css/style.css`, bloque `#hero`:
  - Eliminar o reemplazar las reglas actuales de centrado vertical del `.hero-container` (flex column centrado) por un layout que soporte el grid de tarjetas.
  - Estilos para las tarjetas: usar `border-radius: var(--border-radius)` (10px, variable existente), padding `10px 30px` (estándar del proyecto), `height: 100%`, `display: flex`, `flex-direction: column`.
  - Tarjeta oscura: fondo `var(--black)`, texto blanco, pills con borde blanco semi-transparente, CTA con fondo blanco y texto oscuro.
  - Tarjeta clara: fondo `var(--gray-bg)`, borde sutil `1px solid #e0e0e0`, CTA con fondo `var(--black)` y texto blanco (invertido respecto a la tarjeta oscura para mantener contraste).
  - Pills: estilo tipo "tag" con borde redondeado completo (pill shape, `border-radius: 999px`), padding compacto (`8px 20px`, coherente con otros botones del proyecto), fondo transparente con borde, `font-size: 14px`.
  - Logo dentro del card izquierdo: `width: clamp(200px, 30vw, 320px)`, `max-width: 100%`, `height: auto`, `margin: auto` (centrado vertical y horizontal).
  - Texto de categorías: `font-size: 13px`, `letter-spacing: 1px`, `text-transform: uppercase`, color `var(--secondary)`.
  - Responsive: en tablet (≤768px) el grid pasa a 1 columna (tarjetas apiladas verticalmente, logo arriba). En móvil (≤576px) se compactan espaciados (padding cards `10px 20px`, h1 ~28px, pills `font-size: 12px`).
- `src/data/services.ts`: **sin cambios**. Los pills se generan mapeando `services.slice(0, 3)` en el template del Hero.
- El cambio aplica solo a `index.astro` (única ruta que renderiza `Layout.astro` → `Hero.astro` hoy).

**Out of scope (for future specs):**

- Cambios al header/nav (ya ajustado en SPEC 01 para fondo claro).
- Modo oscuro.
- Cambios a las páginas interiores (`faq`, `supplements`, `clothes`).
- Animaciones de entrada o transiciones complejas (fade, slide) para las tarjetas.
- Imagen de fondo en el hero (el fondo actual `var(--gray-bg)` se mantiene).
- Optimización del logo (WebP/AVIF, `srcset`, lazy loading).

## Data model

No se introducen estructuras nuevas. Se reutiliza:

```ts
// src/data/services.ts — primeros 3 para los pills del hero
services.slice(0, 3) // → { title: "Biotest" | "Entrenamiento Personalizado" | "Plan de Alimentación", ... }
```

En `Hero.astro` se importan y se mapean solo los títulos para renderizar los pills. Los 3 primeros se eligieron por ser los más representativos del flujo de entrada al equipo (diagnóstico → entrenamiento → alimentación).

## Implementation plan

1. **`src/components/Hero.astro`**: reescribir el markup. Importar `services` de `../data/services`. Estructura: `<section id="hero">` → `.hero-container` → `<h1>` titular → `.hero-grid` (Bootstrap row) → columna izquierda (`col-lg-7`: card logo + categorías debajo fuera del card) + columna derecha (`col-lg-5`: card servicios oscura + card recomendados clara apiladas). El `<h2>` actual se elimina (su contenido se mueve como texto plano debajo del logo card). Verificación manual: en dev server, el hero muestra el nuevo layout con datos reales.

2. **CSS del grid de tarjetas** (`public/assets/css/style.css`, bloque `#hero`): reemplazar las reglas de centrado vertical del `.hero-container` por un layout que soporte el grid. `.hero-container` mantiene flex column para el h1 arriba pero el grid de abajo usa Bootstrap row. `.hero-card` genérico: `border-radius: var(--border-radius)` (10px, variable existente), `padding: 10px 30px` (estándar del proyecto), `height: 100%`, `display: flex`, `flex-direction: column`, `justify-content: center`. Logo dentro del card: `width: clamp(200px, 30vw, 320px)`, `max-width: 100%`, `height: auto`, `margin: auto`. Verificación manual: en desktop las dos columnas se ven lado a lado, tarjetas del mismo alto.

3. **Estilos de tarjeta oscura y pills**: `.hero-card--dark` con `background: var(--black)`, `color: #fff`. Pills con `border: 1px solid rgba(255,255,255,0.4)`, `border-radius: 999px`, `padding: 8px 20px` (coherente con botones existentes), `font-size: 14px`, `display: inline-block`, `margin: 4px`. CTA de la tarjeta oscura: fondo blanco, texto `var(--black)`, `border-radius: 999px`, `padding: 8px 30px` (como `#hero .btn-get-started` actual), `font-weight: 600`, `text-transform: uppercase`. Verificación manual: la tarjeta superior se ve como en la referencia (oscura con pills y botón blanco).

4. **Estilos de tarjeta clara, categorías y CTA invertido**: `.hero-card--light` con `background: var(--gray-bg)`, `border: 1px solid #e0e0e0`. CTA invertido: fondo `var(--black)`, texto blanco, mismo estilo pill que el otro CTA. Texto de categorías debajo del logo card: `font-size: 13px`, `letter-spacing: 1px`, `text-transform: uppercase`, color `var(--secondary)`, `text-align: center`, `margin-top: 1rem`. Subtítulos de cards ("¿Comencemos...?"): `font-size: 14px`, opacidad reducida (`opacity: 0.7` en card oscura, `color: #666` en clara). Headings de cards ("SERVICIOS", "RECOMENDADOS"): `font-size: 28px`, `font-weight: 800`, `text-transform: uppercase`, `margin: 8px 0 16px`. Verificación manual: la tarjeta inferior se ve clara con botón oscuro, y las categorías aparecen debajo del logo en color secundario.

5. **Responsive**: breakpoint ≤768px → grid a 1 columna (`col-12`), orden: logo card → categorías → card servicios → card recomendados. Reducir padding de cards a `10px 20px`, reducir h1 a ~32px/40px, pills a `font-size: 12px`, headings de cards a `22px`. Breakpoint ≤576px → padding de cards a `10px 15px`, h1 a ~28px/36px, pills más compactos. Verificación manual en 375px y 768px.

6. **Limpieza de CSS obsoleto**: eliminar las reglas de `#hero h2`, `#hero .btn-get-started` y el margen de `#hero .hero-logo` que ya no aplican al nuevo markup. Los media queries existentes de tipografía (`@media (max-width: 768px)` y `@media (max-width: 576px)`) se ajustan para el nuevo h1 y se añaden reglas para los nuevos elementos (pills, cards, categorías). Verificación: `npm run build` sin errores, `npm run preview` sin texto huérfano ni estilos rotos.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `src/components/Hero.astro` importa `services` de `../data/services` y renderiza los primeros 3 como pills.
- [ ] El `<h2>` anterior ya no existe; su texto ("Acondicionamiento físico, Nutrición Deportiva y Estética Corporal") aparece como texto plano en mayúsculas debajo del logo card.
- [ ] El grid de 2 columnas se ve lado a lado en desktop (≥992px).
- [ ] La tarjeta izquierda contiene el logo `logo_transparente.png` centrado y las categorías debajo fuera del card.
- [ ] La tarjeta superior derecha tiene fondo `var(--black)`, muestra "SERVICIOS" como heading, 3 pills con los títulos de los primeros 3 servicios, y un CTA "VER SERVICIOS" que hace scroll a `#services`.
- [ ] La tarjeta inferior derecha tiene fondo claro, muestra "RECOMENDADOS" como heading, y un CTA "VER RECOMENDADOS" que navega a `/colaboradores`.
- [ ] Los pills tienen forma de píldora (`border-radius: 999px`) con borde, sin fondo sólido.
- [ ] Los CTAs tienen forma de píldora (`border-radius: 999px`) con padding `8px 30px` y texto en mayúsculas.
- [ ] A ≤768px el layout colapsa a 1 columna: logo card → categorías → servicios → recomendados.
- [ ] A ≤576px los textos y paddings se compactan sin recortes ni scroll horizontal.
- [ ] Los colores usados son las variables CSS existentes (`--black`, `--gray-bg`, `--primary`, `--secondary`, `--border-radius`) — no se introducen colores nuevos hardcodeados (excepto `#e0e0e0` para borde sutil y `rgba(255,255,255,0.4)` para borde de pills sobre fondo oscuro).
- [ ] `npm run build` termina sin errores.
- [ ] En `npm run preview`, el hero del index se renderiza correctamente en desktop, tablet y móvil.

## Decisions

- **Sí:** grid de 2 columnas con tarjeta de logo a la izquierda y 2 tarjetas apiladas a la derecha — layout de la referencia, adaptado a Bootstrap.
- **Sí:** los pills del hero son los 3 primeros de `services.ts` (Biotest, Entrenamiento Personalizado, Plan de Alimentación) — decisión del usuario.
- **Sí:** el texto de categorías ("ACONDICIONAMIENTO FÍSICO · NUTRICIÓN DEPORTIVA · ESTÉTICA CORPORAL") se mueve del `<h2>` a texto plano debajo del logo card — mantiene la información de marca sin duplicarla.
- **Sí:** tarjeta oscura con `var(--black)` y tarjeta clara con `var(--gray-bg)` — usa las variables existentes, no introduce colores nuevos.
- **Sí:** CTAs con forma de píldora (`border-radius: 999px`) en lugar del `var(--border-radius)` rectangular (10px) — diferencia visual respecto a los botones actuales, coherente con la referencia.
- **Sí:** logo dentro del card con `margin: auto` para centrarlo vertical y horizontalmente sin necesidad de flex adicional.
- **No:** animaciones de entrada (fade/slide) para las tarjetas — fuera de alcance, spec propio si hace falta.
- **No:** imagen de fondo — el fondo `var(--gray-bg)` de SPEC 01 se mantiene.
- **No:** tocar `services.ts` — los pills se generan con `.slice(0, 3)` en el template, no se modifica el data file.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Las tarjetas en desktop podrían tener alturas muy distintas (la de logo es más alta que las apiladas) | `align-items: stretch` en el grid + `height: 100%` en las cards de la columna derecha para igualar |
| El logo dentro del card podría verse pequeño si el card es alto | `margin: auto` en el logo dentro del card para centrarlo vertical y horizontalmente |
| Los 3 primeros servicios de `services.ts` podrían cambiar de orden en el futuro | Documentado en el spec; si el orden cambia, los pills cambian. Es comportamiento esperado |
| El texto de categorías con `·` como separador podría no escalar bien en móvil | `font-size` reducido en breakpoint ≤576px, `word-break` si es necesario |
| Un build verde no valida el layout visual | Verificación manual obligatoria con `npm run preview` en 375px / 768px / ≥1200px |

## What is **not** in this spec

- Modo oscuro.
- Animaciones de entrada para las tarjetas.
- Imagen de fondo en el hero.
- Cambios al header/nav.
- Cambios a las páginas interiores (`faq`, `supplements`, `clothes`).
- Optimización del logo (WebP/AVIF, `srcset`).

Cada uno de estos, si llega, va en su propio spec.
