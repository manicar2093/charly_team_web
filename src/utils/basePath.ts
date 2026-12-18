/**
 * Ruta base pública del sitio (base-aware):
 * - sin --base (S3 demo): ""
 * - con --base "/<repo>/" (GitHub Pages): "/<repo>"
 *
 * Único punto de derivación de la base: la consume assetPath (único helper
 * para hrefs de navegación y rutas de assets) y Header para calcular la
 * ruta actual sin prefijo, de modo que el sitio funcione en la raíz y en
 * una subcarpeta.
 */
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
