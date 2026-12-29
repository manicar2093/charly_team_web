# SPEC 10 — Reescritura de la página de inicio

> **Status:** Implementado
> **Depends on:** SPEC 09
> **Date:** 2025-12-28
> **Objective:** Reescribir `index.astro` con Tailwind siguiendo el nuevo diseño: hero, historias de éxito (las 15 en scroll horizontal / grid), servicios (5) + CTAs (3), bio de Charly, banner #CharlyTeam, galería del equipo + botón a Famosos.

## Por qué existe este spec

El index es la landing page del sitio. Con el nuevo diseño de Tailwind, necesita reescribirse completamente para usar los componentes shared de SPEC 09 y respetar la maquetación del nuevo diseño. Además, `services.ts` debe simplificarse (eliminar los 3 servicios extras que aparecen como botones al final del grid, los cuales se convierten en un array separado de CTAs).

## Scope

**In:**

- `src/pages/index.astro`: reescritura completa siguiendo `new_design/index.html`.
- `src/data/services.ts`: reducir a 5 servicios (sin iconos boxicon). Añadir `serviceCtas` array con 3 objetos.
- `src/styles/global.css`: añadir `--color-panel-border: #3a241b` al bloque `@theme`.
- `src/pages/recomendados.astro` → `src/pages/expertos.astro`: renombrar archivo.
- `astro.config.mjs`: añadir redirección `/recomendados` → `/expertos`.
- `src/components/ServiceCard.astro`: nuevo. Props: `title`, `description`. Panel con borde + h3 + p.
- `src/components/SuccessStoryCard.astro`: nuevo. Props: `imgSrc`, `memberInfo`. Panel con imagen + texto itálico.

**Out of scope (for future specs):**

- Cambiar contenido de `successStoriesImages.ts` (las 15 se mantienen).
- Lightbox en historias ni servicios (sin GLightbox).

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Regla de preservación de contenido

**Todo el texto existente del sitio debe mantenerse completo en el nuevo diseño.** El new_design tiene textos abreviados o parciales, pero **NO** se deben usar como fuente de contenido textual. La fuente de verdad para textos es el sitio actual.

**Secciones críticas donde aplicar esta regla:**

- **Bio Charly Campos:** El texto actual es extenso (3 párrafos + credenciales completas: "Al igual que tú yo amo mi vida y cuido mi salud. Me gusta el deporte y el estilo de vida en torno a él. Desde que comencé este proyecto la actividad física y la buena alimentación han sido mis motores..." + SEP/CONADE/RENADEP/ITPF + CedProf 14610 + Licenciatura + Matrícula). El new_design muestra un resumen corto. **Usar el texto completo del actual** (`index.astro` líneas 31–58).

- **Banner #CharlyTeam:** El subtítulo itálico debe ser el completo actual: "Somos un equipo que nos gusta la actividad física, la buena alimentación que no deja de luchar por alcanzar sus sueños. Podemos caernos pero también sabemos levantarnos y vivir con pasión día a día."

- **Historias de éxito:** Los textos `memberInfo` vienen de `successStoriesSliceItems` (no cambiarlos).

- **Servicios:** Las descripciones pueden ajustarse levemente al estilo del new_design (sin "¡" de exclamación al inicio/fin), pero el contenido informativo debe mantenerse.

**Regla general:** Si un texto existe en el sitio actual, presérvalo. Si el new_design lo omite o abrevia, igual presérvalo. Solo usar textos del new_design cuando sean títulos o labels nuevos (como "La línea", "Tus dudas", etc.).

## Data model

```ts
// src/data/services.ts
export interface Service {
  title: string;
  description: string;
}

export const services: Service[] = [
  { title: "Biotest", description: "Conoce las condiciones actuales de tu cuerpo mediante un estudio llamado Biotest." },
  { title: "Entrenamiento personalizado", description: "Deja que nuestros entrenadores te guíen a alcanzar tus objetivos." },
  { title: "Plan de alimentación", description: "Qué y cuánto comer de acuerdo a tu objetivo y tus condiciones." },
  { title: "Rutina de entrenamiento", description: "Mantén tu cuerpo fuerte y sano con un programa de actividad física." },
  { title: "Servicio a distancia", description: "¿Tienes dudas? Contáctanos por redes sociales y te ayudaremos." },
];

export interface ServiceCta {
  text: string;
  href: string;
}

export const serviceCtas: ServiceCta[] = [
  { text: "Ver suplementos", href: "/suplementos" },
  { text: "Ver ropa", href: "/ropa" },
  { text: "Ver expertos", href: "/expertos" },
];
```

## Implementation plan

1. Actualizar `services.ts`: eliminar los 3 servicios extras + el campo `icon` boxicon. Añadir `serviceCtas` con 3 objetos. Build verde.
2. Renombrar `src/pages/recomendados.astro` → `src/pages/expertos.astro`. Añadir redirección `/recomendados` → `/expertos` en `astro.config.mjs` (campo `redirects: { '/recomendados': '/expertos' }`). Build verde.
3. Añadir `--color-panel-border: #3a241b` al `@theme` en `global.css`. Crear `ServiceCard.astro`: panel con borde `border-panel-border` + `bg-panel`, h3 con `font-disp font-black italic uppercase` + p.
4. Crear `SuccessStoryCard.astro`: panel con borde + imagen (aspect-4/5 en mobile, aspect en desktop) + p itálico.
5. Reescribir `index.astro` completo siguiendo el new_design:
   - **Hero:** logo.png + h1 "Conoce tu **potencial**" (con gradiente) + subtítulo + 2 botones (Servicios → `#servicios`, Expertos → `/expertos`) + `charly-hero.png` con animación `d:animate-entra`.
   - **Banda decorativa:** div con gradiente 90deg fire→hot.
   - **Historias de éxito:** `SectionTitle` "Historias de éxito" + las 15 stories de `successStoriesSliceItems` en scroll horizontal (mobile) / grid (desktop).
   - **Productos y servicios:** `SectionTitle` "Productos y servicios" + grid de 5 `ServiceCard` + 3 `Button` de `serviceCtas` (Ver suplementos, Ver ropa, Ver expertos).
   - **Bio Charly Campos:** grid con `charly.jpg` + **texto completo actual** (3 párrafos + credenciales completas, NO el resumen del new_design).
   - **Banner "#CharlyTeam":** fondo con imagen (`assets/img/celebrities/celebrity_59.jpg`) + overlay oscuro + h2 con "#CharlyTeam" en gradiente + subtítulo completo actual.
   - **Siempre con nosotros:** 6 fotos (`celebritySlidirImages` del 1 al 6) + `Button` "Ver a Los Famosos" (→ `/famosos`).
6. `npm run build` + `npm run preview`: verificar que todas las secciones renderizan correctamente y que `/recomendados` redirige a `/expertos`.

## Acceptance criteria

- [x] `npm run build` sin errores.
- [x] `services.ts` tiene 5 servicios (sin icon) y `serviceCtas` con 3 objetos.
- [x] Hero con logo.png, h1 con "potencial" en gradiente, `charly-hero.png` con animación `d:animate-entra`.
- [x] 15 historias en scroll horizontal (mobile) / grid (desktop).
- [x] 5 servicios + 3 botones CTA (Ver suplementos, Ver ropa, Ver expertos).
- [x] Bio Charly Campos incluye el texto completo actual (3 párrafos + credenciales), no el resumen del new_design.
- [x] Banner "#CharlyTeam" incluye el subtítulo completo actual.
- [x] Banner "#CharlyTeam" con imagen de fondo y overlay.
- [x] Galería 6 fotos + botón "Ver a Los Famosos".
- [x] Todos los botones usan `Button.astro`.
- [x] `ServiceCard.astro` y `SuccessStoryCard.astro` son reutilizables.
- [x] `/recomendados` redirige a `/expertos`.

## Decisions

- **Sí:** mantener las 15 historias — el usuario lo pidió explícitamente.
- **Sí:** scroll-snap CSS en mobile, grid en desktop — sin Swiper.
- **Sí:** `serviceCtas` como array separado — son CTAs del equipo de servicios.
- **Sí:** usar `charly-hero.png` del new_design.
- **Sí:** usar `celebrity_59.jpg` como fondo del banner "Somos #CharlyTeam" (imagen existente en assets).
- **Sí:** renombrar ruta `/recomendados` → `/expertos` — coherencia con el nuevo título "Expertos" que se usa en el diseño.
- **No:** Swiper para el carrusel — CSS scroll-snap nativo.
- **No:** lightbox (sin GLightbox).
- **No:** mantener el campo `icon` en `services.ts` — sin Boxicons.

## What is **not** in this spec

- Cambiar el contenido de `successStoriesImages.ts` ni `celebritySliderImages.ts`.
- Lightbox en historias ni servicios.
- Implementación de Swiper ni GLightbox.
