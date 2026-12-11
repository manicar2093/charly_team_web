/**
 * Convierte una ruta site-root-relativa (p.ej. "assets/img/logo.png") en una
 * URL absoluta base-aware:
 * - sin --base (S3 demo): "/assets/img/logo.png"
 * - con --base "/<repo>/" (GitHub Pages): "/<repo>/assets/img/logo.png"
 *
 * Evita rutas relativas: en páginas anidadas (/faq/, /ropa/…) el navegador
 * las resolvería contra la carpeta de la página en vez de la raíz del sitio.
 */
export function assetPath(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
