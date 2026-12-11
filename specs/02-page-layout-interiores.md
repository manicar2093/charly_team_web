# SPEC 02 — PageLayout para páginas interiores con banner compacto, aplicado a /faq

> **Status:** Implementado
> **Depends on:** SPEC 01 (hero claro y contraste del header, ya implementado)
> **Date:** 2026-12-08
> **Objective:** Crear `src/layouts/PageLayout.astro` — chrome de página interior con un banner compacto estilo hero — y usarlo en `/faq`, que hoy renderiza sin `<head>`, estilos, header ni footer.

## Por qué existe este spec

`src/pages/faq.astro` renderiza únicamente `<FAQ/>`: un fragmento sin `<html>`, `<head>`, hojas de estilo, header ni footer. SPEC 01 ya lo detectó y dejó anotado que darles chrome a las páginas interiores "va en un spec propio" (corrección del 2026-12-07 en su Scope). Este es ese spec. `Layout.astro` no sirve tal cual para páginas interiores porque incrusta el hero de pantalla completa del index.

## Scope

**In:**

- `src/components/PageHero.astro` (nuevo): banner compacto con props `title` y `subtitle`. Mismo orden visual que el hero del index: `h1` → logo → `h2`. Logo `assets/img/logo_transparente.png` con clase `hero-logo` y `alt="Logo #CharlyTeam"`. Sin botón CTA. Sección con `id="page-hero"`.
- `src/layouts/PageLayout.astro` (nuevo): mismo chrome que `Layout.astro` — `Head`, `Header`, `<main id="main"><slot/></main>`, back-to-top, `Footer` y los 4 scripts vendor — pero con `<PageHero/>` en lugar de `<Hero/>`.
- Props de `PageLayout`: `title` (banner), `subtitle` (banner) y `headTitle` opcional con fallback `` `${title} | #CharlyTeam` ``, que se pasa a `Head`.
- `src/pages/faq.astro`: envolver `<FAQ/>` en el nuevo layout con `title="Preguntas Frecuentes"`, `subtitle="Resolvemos tus dudas sobre entrenamiento, nutrición y suplementación"` (textos proponibles) y `headTitle="F.A.Q | #CharlyTeam"`.
- `src/components/Head.astro`: prop opcional `title` con fallback al valor actual `"#CharlyTeam Web"`. `Layout.astro` no cambia (usa el fallback).
- `public/assets/css/style.css`: bloque `#page-hero` insertado tras los estilos del hero (~línea 402): fondo `var(--gray-bg)`, `min-height: 50vh`, `.page-hero-container` flex en columna centrada con `padding: 110px 15px 2rem` (mismo tope que el hero para despejar el header fijo), `#page-hero .hero-logo { width: clamp(140px, 25vw, 240px) }`, `h1` ~40px y `h2` ~20px en gris oscuro, media queries ≤768px y ≤576px coherentes con las del hero.

**Out of scope (for future specs):**

- Aplicar `PageLayout` a `supplements` y `clothes` (stubs hoy; lo usarán cuando tengan contenido).
- Botón CTA en el banner — descartado por el usuario: solo logo + título + subtítulo.
- Enlaces del header hacia secciones del index (`#services`, `#success-stories`…) no desplazan en `/faq`; convertirlos en `/#seccion` va en spec propio.
- Refactor de `Layout.astro` o extracción de un layout base común (~20 líneas de chrome duplicadas, aceptadas).
- Cambios al contenido de `FAQ.astro` (preguntas/respuestas).
- Meta description/SEO por página — solo se toca `<title>`.

## Data model

Este feature no introduce estructuras de datos del sitio. Solo props de componentes:

- `PageHero`: `{ title: string; subtitle: string }`.
- `PageLayout`: `{ title: string; subtitle: string; headTitle?: string }`.
- `Head`: `{ title?: string }` con fallback `"#CharlyTeam Web"`.

Reutiliza `public/assets/img/logo_transparente.png` y las variables CSS de `:root` (`--gray-bg`, `--black`, `--primary`, `--border-radius`).

## Implementation plan

1. `src/components/Head.astro`: añadir `Props { title?: string }` con `const { title = "#CharlyTeam Web" } = Astro.props` y usarla en `<title>`. Verificación manual: `/` sigue mostrando "#CharlyTeam Web" en la pestaña.
2. Crear `src/components/PageHero.astro` con las props y estructura del scope (h1 → logo → h2, `id="page-hero"`). Aún nadie lo consume; el sitio sigue igual.
3. Crear `src/layouts/PageLayout.astro`: chrome de `Layout.astro` con `<PageHero/>` y `<Head title={...}/>` según props. El sitio sigue igual.
4. `public/assets/css/style.css`: añadir el bloque `#page-hero` (contenedor, logo, h1/h2, media queries) tras los estilos del hero. Verificación manual: `/` no se ve afectado.
5. `src/pages/faq.astro`: envolver `<FAQ/>` en `<PageLayout>` con los textos del scope. Verificación manual con `npm run preview`: `/faq` muestra banner compacto con logo, pestaña "F.A.Q | #CharlyTeam", header, footer y back-to-top; `/` queda intacto.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, `/faq` renderiza página completa: `<head>` con estilos, header, banner, `<FAQ/>`, footer y back-to-top.
- [ ] El banner de `/faq` muestra en orden: h1 "Preguntas Frecuentes", logo `logo_transparente.png`, h2 con el subtítulo.
- [ ] El banner es compacto (~50vh) con fondo `var(--gray-bg)` y su contenido no queda bajo el header fijo.
- [ ] La pestaña de `/faq` muestra "F.A.Q | #CharlyTeam"; la de `/` sigue mostrando "#CharlyTeam Web".
- [ ] `/` no cambia: hero de 100vh intacto y sin `#page-hero` en su HTML.
- [ ] A 375px de ancho, el logo del banner se ve completo y sin scroll horizontal.
- [ ] El menú móvil desplegable y el footer funcionan en `/faq`.

## Decisions

- **Sí:** logo + título + subtítulo, sin botón — decisión del usuario; el banner es informativo, no de conversión.
- **Sí:** nombre `PageLayout.astro` (no `FAQLayout.astro`) — genérico y reutilizable para `supplements`/`clothes`.
- **Sí:** `headTitle` opcional con fallback `${title} | #CharlyTeam` — permite pestaña "F.A.Q" con banner "Preguntas Frecuentes" sin acoplarlos.
- **Sí:** prop `title` opcional en `Head` con fallback estático — el index no requiere cambios.
- **Sí:** clase `hero-logo` bajo selector `#page-hero .hero-logo` — mismo lenguaje visual que el hero del index (SPEC 01).
- **Sí:** duplicar el chrome (Header/Footer/scripts) entre `Layout` y `PageLayout` — ~20 líneas; evita una abstracción prematura.
- **No:** refactorizar `Layout.astro` para compartir una base — no hay suficiente divergencia aún.
- **No:** enlaces del header a `/#seccion` — cambio compartido con el index; va en spec propio.
- **Sí:** textos del banner proponibles ("Preguntas Frecuentes", subtítulo) — ajustables durante la implementación sin invalidar el spec.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Un build verde no valida assets/scripts de `public/` (se copian verbatim) | Verificación manual obligatoria con `npm run preview` (AGENTS.md) |
| En `/faq` los anchors del header no existen → `scrollto` de `assets/js/main.js` no desplaza ni marca activo | Conocido y aceptado; follow-up en spec propio |
| Viewports muy cortos: 110px de padding + contenido | `min-height` (no `height`) deja crecer el banner; mismo patrón que SPEC 01 |
| `#page-hero` hereda la regla global `section { padding: 2.5rem 0 }` | Definir paddings explícitos en el bloque nuevo |

## What is **not** in this spec

- Aplicar `PageLayout` a `supplements` y `clothes`.
- Botón CTA en el banner.
- Enlaces del header tipo `/#seccion` para páginas interiores.
- Refactor de `Layout.astro` / extracción de base común.
- Cambios al contenido de `FAQ.astro`.
- Meta descriptions/SEO por página.

Cada uno de esos, si llega, va en su propio spec.
