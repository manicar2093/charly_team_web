# SPEC 13 — Reescritura de preguntas + cleanup del diseño viejo

> **Status:** Draft
> **Depends on:** SPEC 09, SPEC 10, SPEC 11, SPEC 12
> **Date:** 2025-12-28
> **Objective:** Reescribir el FAQ como `preguntas.astro` con `<details>` nativos y datos extraídos a `faq.ts`, eliminar todos los componentes obsoletos, y limpiar los assets de Bootstrap/Boxicons/Swiper del directorio `public/assets/`. GLightbox se mantiene para la funcionalidad de suplementos.

## Por qué existe este spec

Este es el spec final de la migración de diseño. Después de que SPEC 09–12 hayan reescrito todas las páginas con Tailwind, este spec cierra el trabajo: crea la página de preguntas con el contenido data-driven, elimina todos los componentes que ya no se usan (porque se reescribieron), y limpia los assets de Bootstrap/Boxicons/Swiper del directorio `public/assets/` que quedaron sin uso. GLightbox se mantiene para la funcionalidad de lightbox en suplementos.

## Scope

**In:**

- `src/pages/preguntas.astro`: nueva. PageLayout con title "Preguntas frecuentes" + subtitle "Entrenamiento, nutrición y suplementación" + `SectionTitle` "Tus dudas" + lista de `<details>` nativos.
- `src/pages/faq.astro`: reemplazar con redirección a `/preguntas` (meta refresh HTML, como fallback si `redirects` de Astro no lo cubre).
- `src/data/faq.ts`: nuevo archivo con las 9 preguntas/respuestas.
- `src/components/FAQItem.astro`: nuevo componente que renderiza un `<details>` con `<summary>` + contenido.
- Eliminar componentes obsoletos: `Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`.
- Eliminar `public/assets/vendor/`: bootstrap/, bootstrap-icons/, boxicons/, swiper/, remixicon/.
- **Mantener** `public/assets/vendor/glightbox/` (se usa en suplementos).
- Eliminar `public/assets/css/style.css` y `public/assets/js/main.js` (CSS y JS del template Tempo).

**Out of scope (for future specs):**

- Nada. Este es el spec final de la migración de diseño.

## Regla de ejecución obligatoria

**Paso a paso con autorización explícita.** El implementador no puede avanzar al siguiente paso del plan sin confirmación del usuario. Después de cada paso: detenerse, mostrar el cambio, esperar indicación. No hay atajos ni pasos "obvios" que se ejecuten sin preguntar.

1. Ejecutar **un solo paso** del Implementation plan a la vez.
2. Mostrar al usuario qué cambió (diff o resumen).
3. **Esperar autorización explícita** antes de continuar.
4. No asumir, no acelerar, no saltar pasos aunque parezcan triviales.
5. Si el usuario pide ajustes, aplicarlos antes de avanzar.

## Data model

```ts
// src/data/faq.ts
export interface FAQItem {
  question: string;
  answer: string; // HTML string para soportar listas y enlaces inline
  openByDefault?: boolean;
}

export const faqItems: FAQItem[] = [
  {
    question: "¿Dónde podemos contactarte?",
    answer: "Podemos estar en contacto a través de redes sociales: TikTok, IG, Twitter y FB.",
    openByDefault: true,
  },
  {
    question: "¿Qué es un Biotest?",
    answer: "Es realizar de manera presencial a tu cuerpo una serie de estudios y evaluaciones que te dicen cómo está y en qué estado se encuentra.",
  },
  {
    question: "¿Para qué sirve el Biotest?",
    answer: "Para conocer el estado actual de tu cuerpo y las condiciones en las que se encuentra, y con tu objetivo personal llevar a cabo un plan de alimentación y un programa de entrenamiento físico.",
  },
  {
    question: "¿Cómo perder peso?",
    answer: "Podemos considerar lo siguiente:<ul class=\"list-disc pl-5\"><li>Reduce la ingesta de azúcares y almidones (carbohidratos)</li><li>Consume proteína</li><li>Levanta pesas 3 veces por semana</li><li>Haz ejercicio cardiovascular: caminar, trotar, correr, bicicleta o nadar</li></ul>¡Acércate para recibir tu plan personalizado!",
  },
  {
    question: "¿Por qué es importante tener una buena alimentación?",
    answer: "Nos ayuda a aportar todos los nutrientes esenciales como proteínas, hidratos de carbono, lípidos, vitaminas, minerales y agua. Una buena alimentación previene enfermedades como la obesidad, hipertensión, enfermedades cardiovasculares, osteoporosis, diabetes (tipo 2) y algunos tipos de cáncer.",
  },
  {
    question: "¿Cómo sé que me estoy alimentando correctamente?",
    answer: "La base de una alimentación saludable es consumir en forma equilibrada todos los alimentos disponibles. ¡Acércate para recibir tu plan personalizado!",
  },
  {
    question: "¿Es necesaria la suplementación?",
    answer: "Los alimentos que ingerimos en la actualidad están sometidos a numerosos procesos que afectan a su valor nutricional. Por tanto, la suplementación nutricional es clave para incorporar a nuestro organismo aquellos nutrientes que ya no contiene nuestra dieta.",
  },
  {
    question: "¿Es peligrosa la suplementación?",
    answer: "Los suplementos que se venden en negocios de productos de nutrición son seguros siempre y cuando se sigan las instrucciones de los fabricantes. Si los consumes en cantidades mayores a los niveles recomendados sí puede haber consecuencias. ¡Nuestros planes llevan asesoría en suplementación!",
  },
  {
    question: "¿Qué beneficios tiene ejercitarme?",
    answer: "<ul class=\"list-disc pl-5\"><li>Evitarás la acumulación de grasa corporal</li><li>Mejora el funcionamiento de órganos vitales</li><li>Te hará sentir mejor y con más energía</li><li>Ayuda a calmar la ansiedad y combatir el estrés</li><li>Ayuda a mejorar tu figura</li><li>Mejorará tu fuerza de voluntad y disciplina</li><li>Entrenar con tus amigos es divertido</li></ul>",
  },
];
```

## Implementation plan

1. Crear `src/data/faq.ts` con las 9 preguntas/respuestas. Build verde.
2. Crear `src/components/FAQItem.astro`: renderiza `<details>` con `<summary>` + contenido HTML (`set:html={item.answer}`). Estilo con Tailwind siguiendo el patrón del new_design: summary con `+`/`−` after, border-bottom, cursor-pointer.
3. Crear `src/pages/preguntas.astro`: PageLayout con title "Preguntas frecuentes" + subtitle "Entrenamiento, nutrición y suplementación" + `SectionTitle` "Tus dudas" + map de `faqItems` a `FAQItem`. La primera pregunta tiene `openByDefault: true`.
4. Reemplazar `src/pages/faq.astro` con un redirect HTML (meta refresh a `/preguntas`).
5. Verificar `astro.config.mjs` tiene `redirects: { '/faq': '/preguntas' }` (añadido en SPEC 12 como configuración). Si no, añadirlo.
6. Eliminar componentes obsoletos: `Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`. Build verde (ninguna página los importa ya).
7. Eliminar `public/assets/vendor/bootstrap/`, `public/assets/vendor/bootstrap-icons/`, `public/assets/vendor/boxicons/`, `public/assets/vendor/swiper/`, `public/assets/vendor/remixicon/`. **Mantener** `public/assets/vendor/glightbox/` (requerido por suplementos).
8. Eliminar `public/assets/css/style.css` y `public/assets/js/main.js`.
9. `npm run build` + `npm run preview`: verificar consola limpia (sin 404 de assets, sin ReferenceError).
10. Verificar las 6 rutas:
    - `/` — inicio con Tailwind, hero, servicios, bio, banner, galería.
    - `/suplementos` — grid de productos.
    - `/ropa` — grid de prendas.
    - `/recomendados` — tarjeta de Mariana con SVGs.
    - `/famosos` — grid de celebridades.
    - `/preguntas` — acordeón `<details>` nativo.
    - `/faq` → redirige a `/preguntas`.

## Acceptance criteria

- [ ] `npm run build` sin errores.
- [ ] `faq.ts` tiene 9 preguntas con contenido correcto.
- [ ] `FAQItem.astro` renderiza `<details>` con estilo del new_design.
- [ ] `preguntas.astro` muestra todas las preguntas en acordeón.
- [ ] La primera pregunta está abierta por defecto.
- [ ] `/faq` redirige a `/preguntas`.
- [ ] Componentes obsoletos eliminados (`Header.astro`, `Hero.astro`, `PageHero.astro`, `FAQ.astro`, `Slider.astro`, `GridPhotos.astro`, `Service.astro`).
- [ ] `public/assets/vendor/` sin Bootstrap/Boxicons/Swiper/remixicon.
- [ ] GLightbox se mantiene en `public/assets/vendor/glightbox/`.
- [ ] `public/assets/css/style.css` y `public/assets/js/main.js` eliminados.
- [ ] Las 6 rutas cargan sin errores de consola.
- [ ] El `<details>` funciona sin JavaScript (nativo del navegador).

## Decisions

- **Sí:** `<details>`/`<summary>` nativos para el FAQ — el new_design los usa, sin JS.
- **Sí:** `faq.ts` con HTML strings en `answer` — pragmático, soporta listas y enlaces sin complicar el schema.
- **Sí:** redirect `/faq` → `/preguntas` — el usuario pidió mantener la URL vieja.
- **Sí:** eliminar todos los vendors de `public/assets/` — el usuario confirmó que hay que eliminarlos.
- **Sí:** eliminar componentes obsoletos aquí (no antes) — aseguran que las páginas viejas los consumen antes de borrarlos.
- **Sí:** mantener GLightbox — se usa para la funcionalidad de lightbox en suplementos (acordado en SPEC 09 y SPEC 11).
- **No:** mantener Bootstrap, Boxicons, Swiper — el usuario confirmó que hay que eliminarlos.
- **No:** migrar el contenido del FAQ — las 9 preguntas son las mismas, con textos ajustados al new_design.

## What is **not** in this spec

- Nada. Este spec cierra la migración de diseño.
