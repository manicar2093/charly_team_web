# SPEC 07 — Página /colaboradores: cards del equipo + tarjeta de entrada en Servicios

> **Status:** Aprobado
> **Depends on:** SPEC 02 (PageLayout, implementado); reutiliza el patrón de card con botón de SPEC 04 (implementado) y el criterio base-aware de SPEC 06 (implementado)
> **Date:** 2026-12-17
> **Objective:** Añadir una octava tarjeta a la sección de servicios que enlaza con botón a la nueva página /colaboradores, donde cards con imagen, nombre, rol y descripción muestran una barra de iconos sociales siempre visible.

## Por qué existe este spec

El requerimiento (card en Servicios + página de colaboradores con imagen, nombre, descripción y redes sociales con iconos) encaja con el CSS "Team" que el template ya trae en `style.css` (`.member`, líneas 810–878): card con imagen, `h4` de nombre, `span` de rol, `p` de descripción y barra `.social` de iconos. Dos hallazgos de la exploración ajustan el plan:

1. Esta copia del CSS **no** define `.member-img` (la barra `.social` es `position: absolute` y necesita un ancestro posicionado como ancla; sin la regla se desancla de la imagen). Hay que añadirla en el bloque scoped.
2. `Service.astro` renderiza el botón como `href={buttonAnchor}` **sin** prefijo base, a diferencia de `Header`/`assetPath` (base-aware por el `--base` del CI de Pages). En producción los botones "Ver suplementos" y "Ver ropa deportiva" apuntan fuera del subpath (404 latente). Decisión del usuario: corregirlo aquí junto con el botón nuevo.

La sección "Historias de éxito" del index también usa `.member` (sin `.social`); como todos los cambios van scoped a `.collaborators`, esa sección no se ve afectada.

## Scope

**In:**

- `src/data/collaborators.ts` (nuevo): interfaz + 3 entradas de ejemplo con fotos placeholder (ver Data model).
- `public/assets/img/colaboradores/` (nuevo): 3 imágenes placeholder copiadas de carpetas existentes del sitio (p.ej. `assets/img/success_stories/success_5.jpg`, `success_14.jpg` y `assets/img/coach/coach_5.jpg` renombradas a `colaborador_1..3.jpg`).
- `public/assets/css/style.css`: bloque nuevo `.collaborators` — `position: relative` en `.member-img` (ancla de la barra social, ver Por qué) y `.social` con `opacity: 1` (siempre visible). Las reglas base `.member`/`.member .social` del template no se tocan.
- `src/pages/colaboradores.astro` (nuevo): `PageLayout` (título "Colaboradores", subtítulo proponible "Las personas que hacen posible el #CharlyTeam"; `headTitle` default → "Colaboradores | #CharlyTeam") con un `<section id="collaborators" class="team collaborators">` y grid `row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4`; mapping inline del dato (convención de `/ropa` y `/suplementos`, sin componente nuevo).
- `src/data/services.ts`: octava entrada — `title: "Colaboradores"`, `icon: "bx bxs-group"`, descripción proponible, `buttonAnchor: "/colaboradores"`, `buttonText: "Ver colaboradores"`.
- `src/components/Service.astro`: botón base-aware — `href={`${basePath}${buttonAnchor}`}` con `basePath` derivado como en `Header.astro`. Corrige además los 2 botones existentes; sin `--base` el HTML es idéntico al de hoy.
- `src/components/Header.astro`: item "Colaboradores" en el menú (entre "Ropa" y "F.A.Q") con estado activo según el patrón de SPEC 06. Añadido por decisión del usuario al cierre de la implementación (revertida la exclusión original); "Inicio" se mantiene y el menú queda con 9 items.

**Out of scope (for future specs):**

- Datos reales de colaboradores: nombres, fotos, bios y redes se reemplazan después en `src/data/collaborators.ts` sin tocar código (no requiere spec).
- Página de detalle o lightbox por colaborador.
- Cambios en `/`, `/faq`, `/ropa` y `/suplementos` más allá del href base-aware de los 2 botones existentes.
- SEO/meta descriptions y optimización de imágenes (WebP, lazy) — fuera por convención de SPEC 04/05.
- Limpieza de `main.js`.
- Ediciones a las reglas base del template en `style.css`.

## Data model

```ts
// src/data/collaborators.ts
export interface SocialLink {
  icon: string;   // clase boxicon, p.ej. "bx bxl-instagram"
  network: string; // etiqueta para aria-label, p.ej. "Instagram"
  url: string;   // perfil absoluto, p.ej. "https://www.instagram.com/..."
}

export interface Collaborator {
  name: string;
  role: string;        // etiqueta bajo el nombre, p.ej. "Entrenadora"
  description: string;
  imgSrc: string;      // site-root-relative: "assets/img/colaboradores/colaborador_1.jpg"
  imgAlt: string;      // igual al nombre
  socials: SocialLink[]; // subconjunto libre por colaborador
}

export const collaborators: Collaborator[] = [/* 3 entradas de ejemplo */];
```

Celda del grid en `src/pages/colaboradores.astro` (el `<img>` pasa por `assetPath`, igual que en el index):

```astro
<div class="col">
  <div class="member">
    <div class="member-img">
      <img src={assetPath(c.imgSrc)} class="img-fluid" alt={c.imgAlt} />
      <div class="social">
        {c.socials.map((s) => (
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} en ${s.network}`}>
            <i class={s.icon}></i>
          </a>
        ))}
      </div>
    </div>
    <div class="member-info">
      <h4>{c.name}</h4>
      <span>{c.role}</span>
      <p>{c.description}</p>
    </div>
  </div>
</div>
```

Botón base-aware en `Service.astro` (mismo prefijo que usa `Header.astro`; los `buttonAnchor` de `services.ts` siguen siendo rutas site-root-relativas):

```astro
---
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
---
<a href={`${basePath}${buttonAnchor}`} class="btn btn-primary mt-3">{buttonText || "Más información"}</a>
```

- Invariante: sin base → `href="/suplementos"` (idéntico a hoy); con `--base "/<repo>"` → `href="/<repo>/suplementos"`.
- Iconos disponibles ya cargados (boxicons, precedentes en `Footer.astro`): `bx bxl-instagram`, `bxl-tiktok`, `bxl-twitter`, `bxl-facebook`, `bxl-youtube`.

## Implementation plan

1. Crear `src/data/collaborators.ts` (interfaz + 3 entradas de ejemplo) y `public/assets/img/colaboradores/` con las 3 fotos placeholder copiadas. Sin consumidores aún. Verificación: `npm run build` verde.
2. `public/assets/css/style.css`: añadir el bloque `.collaborators` (`.member-img` con `position: relative`; `.social` con `opacity: 1`) tras `.supplement-products`. Sin consumidores aún. Verificación: build verde; `/`, `/faq`, `/ropa` y `/suplementos` sin cambios visuales.
3. Crear `src/pages/colaboradores.astro` (`PageLayout` + section + grid + mapping inline). Verificación manual con `npm run preview` en la URL directa `/colaboradores`: 3 cards con imagen, nombre, rol y descripción; barra social visible **sin hover** (también en viewport móvil emulado); iconos abren su URL en pestaña nueva; `<title>` "Colaboradores | #CharlyTeam"; ningún item del menú queda activo (esperado: no hay item). En esta fase la página aún no tiene enlace entrante.
4. `src/components/Service.astro`: botón base-aware. Verificación: en `/` los botones "Ver suplementos" y "Ver ropa deportiva" siguen llegando a sus páginas (sin base, href idéntico); `npx astro build --base /repo-test` hornea `/repo-test/suplementos` y `/repo-test/ropa` en los href de `dist/index.html` (grep).
5. `src/data/services.ts`: añadir la octava entrada. Verificación manual: `/` muestra la card "Colaboradores" en `#services` con botón que navega a `/colaboradores`; las 7 cards existentes no cambian; flujo completo card → página → redes; `npm run build` verde; el build con `--base` produce `dist/colaboradores/index.html`.

Cada paso es commiteable por sí solo y deja el sitio funcional.

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, `/` muestra una octava card "Colaboradores" en `#services` con icono, descripción y botón "Ver colaboradores"; las 7 existentes no cambian.
- [ ] El botón navega a `/colaboradores`; "Ver suplementos" y "Ver ropa deportiva" siguen llegando a `/suplementos` y `/ropa`.
- [ ] `/colaboradores` renderiza con `PageLayout` (header, PageHero, footer) y `<title>` "Colaboradores | #CharlyTeam".
- [ ] Se muestran 3 cards, cada una con imagen, nombre (`h4`), rol (`span`) y descripción (`p`), sin deformar la imagen.
- [ ] La barra de iconos sociales es visible sin hover en desktop y en un viewport móvil emulado.
- [ ] Cada icono social abre su URL en pestaña nueva (`target="_blank"` + `rel="noopener noreferrer"`) y tiene `aria-label` descriptivo ("{nombre} en {red}").
- [ ] El grid muestra 1 columna en móvil, 2 en tablet y 3 en desktop.
- [ ] En `/colaboradores` el item "Colaboradores" del menú queda activo (`active` + `aria-current="page"`), patrón de SPEC 06; en las demás páginas no queda activo.
- [ ] Las reglas base `.member` / `.member .social` de `style.css` no se modifican (solo existe el bloque nuevo `.collaborators`).
- [ ] `npx astro build --base /repo-test` produce `dist/colaboradores/index.html` y los 3 botones de `dist/index.html` llevan el prefijo `/repo-test/...`.
- [ ] `/faq`, `/ropa` y `/suplementos` no cambian en contenido ni comportamiento.

## Decisions

- **Sí:** tarjeta en Servicios + item de menú — decisión inicial: solo tarjeta (el menú ya tenía 8 items y la página se alcanza desde la card, patrón Suplementos/Ropa); revertida al cierre por decisión del usuario: se añade "Colaboradores" entre "Ropa" y "F.A.Q" con estado activo del patrón SPEC 06. "Inicio" se mantiene; el menú queda con 9 items.
- **Sí:** patrón Team del template (`.member`) — decisión del usuario: CSS ya presente; card con imagen/nombre/rol/descripción + barra social; grid responsive.
- **Sí:** redes siempre visibles — decisión del usuario; en táctil no existe hover (misma lección que SPEC 05 rechazó el indicio solo-hover); se resuelve con `opacity: 1` scoped, sin tocar la regla base.
- **Sí:** rol visible bajo el nombre — decisión del usuario; el patrón trae el `span` y da contexto sin costo.
- **Sí:** estructura con 3 entradas de ejemplo — decisión del usuario; el contenido real se reemplaza en `src/data/collaborators.ts` sin tocar código.
- **Sí:** botón base-aware + corrección de los 2 existentes — decisión del usuario: elimina un 404 latente en el deploy de Pages (construye con `--base`); mismo criterio que Header/assetPath/SPEC 06; sin base el HTML es byte-idéntico.
- **Sí:** `socials` como array libre por colaborador (`icon` + `network` + `url`) — cada colaborador tiene sus propias redes; boxicons ya cargados (precedente `Footer.astro`).
- **Sí:** bloque scoped `.collaborators` en vez de editar reglas base — criterio de SPEC 04/05 (bloques por página); incluye la regla `.member-img` que falta en esta copia del CSS y que ancla la barra social.
- **Sí:** placeholders copiados de fotos existentes del sitio — la página se ve realista desde el paso 1 y el usuario las reemplaza con las reales.
- **Sí:** `aria-label` y `rel="noopener noreferrer"` en enlaces de solo-icono — accesibilidad y seguridad baratas; precedente SPEC 06 (`aria-current`).
- **No:** componente nuevo (`Collaborator.astro`) — descartado: mapping inline en la página, convención de `/ropa` y `/suplementos`.
- **No:** lightbox o página de detalle por colaborador — no pedido; spec propio si llega.
- **No:** SEO/meta, WebP/lazy, limpieza de `main.js` — fuera por convención de specs anteriores.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| `.member-img` sin `position: relative` en esta copia del CSS: la barra social absoluta quedaría desanclada de la imagen | Regla scoped obligatoria en el paso 2; verificación visual en el paso 3 |
| Un build verde no valida assets de `public/` ni el DOM renderizado | Preview manual obligatorio en `/` y `/colaboradores`, desktop y móvil (riesgo heredado de SPEC 04/05/06) |
| Las entradas de ejemplo usan fotos de otras secciones del sitio | Marcadas como placeholder; se reemplazan junto con los datos reales |
| Fotos reales con ratios distintos entre colaboradores | `img-fluid` a ratio natural; alturas desiguales aceptadas (mismo criterio visual del resto del sitio) |

## What is **not** in this spec

- Datos reales de colaboradores (nombres, fotos, bios, redes).
- Página de detalle o lightbox por colaborador.
- Cambios en `/`, `/faq`, `/ropa`, `/suplementos` más allá del href base-aware de los 2 botones existentes.
- SEO/meta descriptions y optimización de imágenes (WebP, lazy loading).
- Limpieza de `main.js`.

Cada uno de esos, si llega, va en su propio spec.
