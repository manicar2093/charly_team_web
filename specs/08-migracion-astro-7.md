# SPEC 07 — Migración de Astro 5.10.1 a 7.5.2 (saltos escalonados 5→6→7)

> **Status:** Implementado
> **Depends on:** Ninguno. (La verificación protege los invariantes de SPEC 04, SPEC 05 y SPEC 06, todos Implementado.)
> **Date:** 2026-12-18
> **Implemented:** 2026-12-28
> **Objective:** Migrar el sitio de Astro 5.10.1 a la última estable (7.5.2) en saltos escalonados 5.10.1 → 6.4.8 → 7.5.2, sin cambios funcionales ni adopción de features nuevas.

## Por qué existe este spec

El proyecto corre Astro 5.10.1 (junio 2025); la última estable es 7.5.2 (15 dic 2026): dos majors detrás. El repo ya fija Node `v26.13.1` en `.nvmrc` y en los dos workflows de CI, que cumple el requisito de v7 (≥ 22.23.4, versiones impares no soportadas); el único gap de entorno es el shell local, que hoy corre `v20.18.0` (basta `nvm use`). Los breaking changes documentados de v6 no tocan este proyecto: config vacía, sin content collections, sin adaptadores, sin rutas dinámicas, sin `astro:assets`. El riesgo real es v7: el compilador Rust es estricto con HTML inválido (etiquetas sin cerrar pasan a error de build; el anidamiento inválido ya no se auto-corrige y el navegador puede renderizarlo distinto) y este sitio es un port de un template Bootstrap con 16 archivos `.astro`. Como el deploy de producción usa `--site`/`--base`, la verificación con `--base` de SPEC 06 se mantiene como criterio.

## Scope

**In:**

- `package.json` + `package-lock.json`: subir `astro` `^5.10.1` → `^6.4.8` (salto 1) → `^7.5.2` (salto 2), con `npm install` en cada salto. Añadir `"engines": { "node": ">=22.23.4" }` junto al salto a 7.
- Entorno local de trabajo: ejecutar con el Node del `.nvmrc` (`nvm use` → `node -v` da `v26.13.1`). Sin cambios a `.nvmrc` ni a los workflows (ya van en Node 26).
- Correcciones puntuales de HTML en los `.astro` que el compilador Rust de v7 reporte (etiquetas sin cerrar, etc.): arreglo mínimo, sin reescritura de markup.
- `AGENTS.md`: actualizar solo los hechos que quedan viejos tras migrar: la línea del proyecto ("Static Astro 5 site…" → Astro 7) y la sección Deploy (`.github/workflows/deploy-dev.yml` y `deploy-prod_deprecated.yml` no existen; los reales son `deploy_prod.yml`, push a `main` → Pages con Node 26, y `deploy-s3-manual.yml`, `workflow_dispatch` → S3 con Node 26).
- Verificación en cada salto: `npm run build` + preview manual de las 4 rutas; al final, build de prueba `npx astro build --base /repo-test` con grep del `active` horneado (invariante SPEC 06).

**Out of scope (for future specs):**

- Adoptar features nuevas de v6/v7: CSP (`security.csp`), route caching (`cache`/`routeRules`), image services, `astro:assets`, live content collections, server islands.
- Auditoría preventiva de HTML inválido en los 16 `.astro` (decisión: corregir solo lo que el compilador reporte).
- Optimización de imágenes (WebP, lazy) — pendiente desde SPEC 05.
- Refactor de `public/assets/` (vendido) ni de `main.js`.
- Cambios de contenido, diseño o rutas.
- Cambios en `.nvmrc` ni en los workflows de CI.

## Data model

No introduce estructuras de datos nuevas. Solo cambian valores textuales de `package.json`:

```json
{
  "engines": { "node": ">=22.23.4" },
  "dependencies": { "astro": "^7.5.2" }
}
```

- `engines.node` = requisito documentado de Astro 7. npm solo avisa (no bloquea sin `engine-strict`), pero el aviso aparece en cualquier shell con Node viejo (como el actual 20.18.0) — es un guard de aviso, no un bloqueo.
- Se mantiene `^` (caret), convención existente del repo (`^5.10.1`).
- `src/utils/assetPath.ts` y el frontmatter de `Header.astro` (derivaciones base-aware sobre `import.meta.env.BASE_URL` / `Astro.url`) NO cambian: se verifican, no se tocan.

## Implementation plan

1. Entorno + baseline: `nvm use` y verificar `node -v` ≥ 22.23.4 (en la práctica `v26.13.1`). Con 5.10.1 aún instalado: `npm run build` verde y preview de las 4 rutas registrando el estado base (menú activo por página, lightboxes, acordeón `/faq`, slider/Swiper de `/`, scrollspy de `/`, consola limpia). Si el baseline ya falla, parar y reportar antes de migrar.
2. Salto a 6.4.8: `npm install astro@^6.4.8` → `npm run build` → preview de las 4 rutas. Sin correcciones esperadas (ningún breaking change de v6 aplica al proyecto); cualquier desviación contra el baseline se investiga antes de continuar.
3. Salto a 7.5.2 + engines: añadir `"engines": { "node": ">=22.23.4" }` a `package.json` y `npm install astro@^7.5.2`. `npm run build`: si el compilador Rust reporta HTML inválido en los `.astro`, corregir lo mínimo (cerrar etiquetas; sin reestructura). Preview completo de las 4 rutas contra el baseline: menú activo (SPEC 06), lightbox de `/ropa` y `/suplementos` (SPEC 04/05), acordeón de `/faq`, slider/Swiper de `/`, consola sin 404 ni `ReferenceError`.
4. Verificación `--base`: `npx astro build --base /repo-test` y grep en `dist/`: assets con prefijo (`/repo-test/assets/…`) y `active` horneado correcto en `dist/index.html` ("Inicio"), `dist/ropa/index.html` ("Ropa") y `dist/suplementos/index.html` ("Suplementos") — invariante SPEC 06. Cerrar con `npm run build` normal para dejar `dist/` del deploy real.
5. `AGENTS.md`: actualizar la línea del proyecto (Astro 5 → Astro 7) y la sección Deploy con los workflows reales (`deploy_prod.yml`, `deploy-s3-manual.yml`; sin mención a `deploy-dev.yml` ni al deprecated). `npm run build` final verde.

Cada paso deja el sitio funcional y es commiteable por sí solo.

## Acceptance criteria

- [ ] `node -v` en el entorno de trabajo es ≥ 22.23.4 (`v26.13.1` del `.nvmrc`).
- [ ] `package.json` declara `"astro": "^7.5.2"` y `"engines": { "node": ">=22.23.4" }`; el lockfile resuelve astro 7.5.2.
- [ ] `npm run build` termina sin errores.
- [ ] Con `npm run preview`, las 4 rutas cargan sin errores de consola (sin 404 de assets ni `ReferenceError`).
- [ ] El menú muestra el `active` correcto por página en las 4 rutas (invariante SPEC 06), desktop y móvil.
- [ ] El lightbox de `/ropa` y `/suplementos` abre y navega (invariante SPEC 04/05); el acordeón de `/faq` y el slider/Swiper de `/` funcionan.
- [ ] No hay regresiones visuales frente al baseline registrado en el paso 1.
- [ ] `npx astro build --base /repo-test` hornea assets prefijados y el `active` correcto por página (grep en `dist/`).
- [ ] `AGENTS.md` ya no dice "Astro 5" ni menciona workflows inexistentes.
- [ ] `.nvmrc` y los dos workflows de CI quedan sin cambios.

## Decisions

- **Sí:** escalonado 5→6→7 con checkpoint funcional en cada salto (decisión del usuario) — aísla los problemas del compilador Rust en el último salto; coste: un `npm install` + build extra.
- **Sí:** corregir solo el HTML que el compilador Rust reporte (decisión del usuario) — la comparación visual contra el baseline cubre el HTML inválido "silencioso" que no da error pero puede renderizar distinto.
- **Sí:** `engines.node ">=22.23.4"` (decisión del usuario) — aviso de npm contra shells con Node viejo; `.nvmrc`/CI ya fijan 26 pero npm no lo verifica por sí solo.
- **Sí:** actualizar AGENTS.md en este spec (decisión del usuario) — excepción puntual al hábito de los specs anteriores: el cambio es de framework y deja dos hechos del archivo desactualizados.
- **Sí:** mantener `^` (caret) — convención existente del repo.
- **No:** salto directo 5.10.1 → 7.5.2 — descartado (decisión del usuario), pese a que ningún breaking change de v6 aplica.
- **No:** auditoría previa de HTML inválido — descartada (decisión del usuario): el compilador dirá exactamente qué rompe.
- **No:** adoptar features nuevas de v6/v7 (CSP, caching, astro:assets…) — migración pura, cero cambios funcionales.
- **No:** tocar `.nvmrc` ni los workflows de CI — ya usan Node 26, cumple el mínimo de v7.
- **No:** quedarse en 5.18.2 — descartado (decisión del usuario): deja el proyecto dos majors atrás.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| HTML inválido "silencioso": v7 no lo auto-corrige y el navegador puede renderizar distinto | Baseline visual en el paso 1 + comparación en preview de las 4 rutas tras cada salto |
| Un build verde no valida el DOM ni los assets de `public/` | Preview manual obligatorio en las 4 rutas + grep del HTML en la verificación `--base` |
| Vite 8 (interno de v7) con assets vendidos cargados vía `is:inline` | Los scripts `is:inline` no se procesan ni se bundle-an; verificación de consola en preview |
| `advancedRouting` por defecto en v7 altera las derivaciones base-aware (`Header.astro`, `assetPath.ts`) | La verificación `--base` reproduce el modo de deploy de Pages y valida las rutas prefijadas y el `active` horneado |
| El shell queda en Node 20 y el engine-check rompe el build | El paso 1 exige `node -v`; `engines.node` añade el aviso de npm |

## What is **not** in this spec

- Features nuevas de v6/v7 (CSP, route caching, image services, `astro:assets`).
- Optimización de imágenes (WebP, lazy) — pendiente desde SPEC 05.
- Auditoría preventiva de HTML ni refactor de `public/assets/` o `main.js`.
- Cambios de contenido, diseño o rutas.
- Cambios en `.nvmrc` ni en los workflows de CI.

Cada uno de esos, si llega, va en su propio spec.
