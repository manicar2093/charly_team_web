import { basePath } from "./basePath";

/**
 * Convierte una ruta site-root-relativa —de asset o de página— en una URL
 * absoluta base-aware:
 * - sin --base (S3 demo): assetPath("assets/img/logo.png") → "/assets/img/logo.png";
 *   assetPath("/suplementos") → "/suplementos"
 * - con --base "/<repo>/" (GitHub Pages): "/<repo>/assets/img/logo.png";
 *   "/<repo>/suplementos"
 *
 * Normaliza el slash inicial opcional de la ruta de entrada. Evita rutas
 * relativas: en páginas anidadas (/faq/, /ropa/…) el navegador las
 * resolvería contra la carpeta de la página en vez de la raíz del sitio.
 */
export function assetPath(path: string): string {
  return `${basePath}/${path.replace(/^\//, "")}`;
}
