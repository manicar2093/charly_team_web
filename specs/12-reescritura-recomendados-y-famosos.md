# SPEC 12 — Reescritura de expertos + nueva página "Con los famosos"

> **Status:** Implemented
> **Depends on:** SPEC 09, SPEC 10
> **Date:** 2025-12-28
> **Objective:** Reescribir `expertos.astro` (renombrado desde `recomendados.astro` en SPEC 10) con el nuevo diseño (tarjeta con imagen, bio, botones WhatsApp + Instagram con SVGs) y crear la nueva página `famosos.astro` (grid de fotos de celebridades).

## Por qué existe este spec

La página de expertos (renombrada desde `recomendados.astro` a `expertos.astro` en SPEC 10) necesita reescribirse con el nuevo diseño: en lugar de un grid de tarjetas con iconos boxicon, ahora será una sola tarjeta grande con imagen + bio + botones de contacto (WhatsApp + Instagram) usando SVGs inline. Además, se crea una nueva página `/famosos` que muestra todas las fotos de celebridades, y se añade una redirección de `/faq` → `/preguntas` (antes de que SPEC 13 cree la página de preguntas).

## Scope

**In:**

- `src/pages/expertos.astro`: reescritura completa. PageLayout + tarjeta con imagen + nombre + role + descripción + botones de contacto.
- `src/pages/famosos.astro`: nueva página. PageLayout con title "Los Famosos" + subtitle "Somos #CharlyTeam" + grid de fotos de celebridades.
- `src/data/recommended.ts`: actualizar estructura de socials. Cambiar de `{ icon, network, url }` (boxicon) a `{ type, label, url }` donde `type` es "whatsapp" | "instagram" | etc. Añadir WhatsApp para Mariana.
- Añadir redirección de `/faq` → `/preguntas` en `astro.config.mjs` (campo `redirects`).

**Out of scope (for future specs):**

- Reescritura de preguntas/FAQ (SPEC 13).
- Cambios en `celebritySliderImages.ts`.

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Data model

```ts
// src/data/recommended.ts
export interface SocialLink {
  type: string;    // "whatsapp" | "instagram" | "tiktok" | etc.
  label: string;   // "WhatsApp" | "Instagram"
  url: string;
}

export interface Recommended {
  name: string;
  role: string;
  description: string;
  imgSrc: string;
  imgAlt: string;
  socials: SocialLink[];
}

export const recommended: Recommended[] = [
  {
    name: "Mariana Tuma",
    role: "Psicóloga · Terapia en línea",
    description: "Espacio confidencial y profesional para acompañarte en ansiedad y depresión, estrés y crisis personales, migración, autoestima e identidad, duelos y relaciones de pareja.",
    imgSrc: "assets/img/recomendados/recomendado_1.jpg",
    imgAlt: "Mariana Tuma",
    socials: [
      { type: "whatsapp", label: "WhatsApp", url: "https://wa.me/525579528335" },
      { type: "instagram", label: "Instagram", url: "https://www.instagram.com/marianatuma.psicologa" },
    ],
  },
];
```

## Implementation plan

1. Actualizar `recommended.ts`: cambiar interfaz `SocialLink` de `icon: string` (boxicon class) a `type: string` (tipo de red social). Añadir WhatsApp para Mariana con el número real. Build verde.
2. Reescribir `expertos.astro`: PageLayout con title "Expertos" + subtitle "Profesionales para acompañar tu proceso" + tarjeta (grid 2 cols en desktop: imagen + bio). Botones con SVGs inline según `type` (whatsapp → icono de teléfono, instagram → icono de cámara).
3. Crear `src/pages/famosos.astro`: PageLayout con title "Los Famosos" + subtitle "Somos #CharlyTeam" + `SectionTitle` "Siempre con nosotros" + grid auto-fill con las imágenes de `celebritySlidirImages` (todas las ~30).
4. Añadir redirección `/faq` → `/preguntas` en `astro.config.mjs` (campo `redirects: { '/faq': '/preguntas' }`). Build verde.
5. `npm run build` + `npm run preview`: verificar que las 2 páginas renderizan correctamente y que `/faq` redirige a `/preguntas`.

## Acceptance criteria

- [x] `npm run build` sin errores.
- [x] `recommended.ts` usa `type` en vez de `icon` (boxicon) en socials.
- [x] Expertos muestra tarjeta con imagen + nombre + role + bio + botones WhatsApp/Instagram con SVGs.
- [x] Famosos muestra grid de fotos de celebridades con todas las imágenes del data.
- [x] `/faq` redirige a `/preguntas` (meta refresh o Astro redirects).
- [x] `/recomendados` redirige a `/expertos` (ya configurado en SPEC 10).
- [x] BottomNav y TopNav incluyen el enlace "Famosos" apuntando a `/famosos`.

## Decisions

- **Sí:** cambiar `SocialLink.icon` (boxicon class) por `SocialLink.type` — sin Boxicons en el nuevo diseño.
- **Sí:** añadir WhatsApp para Mariana — el new_design lo incluye.
- **Sí:** URL `/famosos` para la nueva página — el título es "Los Famosos", la ruta `/famosos`.
- **Sí:** redirección `/faq` → `/preguntas` aquí (antes de crear `/preguntas` en SPEC 13) — asegura que no hay enlaces rotos entre specs.
- **Nota:** la redirección `/recomendados` → `/expertos` ya se creó en SPEC 10 (paso 2), no en este spec.
- **No:** mantener boxicon classes — se eliminan en el cleanup.
- **No:** cambiar `celebritySliderImages.ts` — se mantiene tal cual.

## What is **not** in this spec

- Reescritura de preguntas/FAQ (SPEC 13).
- Cambios en `celebritySliderImages.ts`.
- Eliminación de componentes obsoletos (SPEC 13).
