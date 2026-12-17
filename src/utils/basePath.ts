/**
 * Ruta base pública del sitio (base-aware):
 * - sin --base (S3 demo): ""
 * - con --base "/<repo>/" (GitHub Pages): "/<repo>"
 *
 * Único punto de derivación de la base: la consumen los href de navegación
 * (Header, botones de Service) y assetPath para prefijar rutas de assets,
 * de modo que el sitio funcione en la raíz y en una subcarpeta.
 */
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
