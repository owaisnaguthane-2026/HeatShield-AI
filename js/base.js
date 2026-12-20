/**
 * Site base path helper.
 * Works at the domain root (localhost) and in a sub-folder (GitHub Pages /HeatShield-AI/).
 */
export const BASE = new URL('../', import.meta.url).href;
export const BASE_PATH = new URL(BASE).pathname;

export function url(path = '') {
  return BASE + String(path).replace(/^\//, '');
}

export function relPath() {
  const p = window.location.pathname;
  return p.startsWith(BASE_PATH) ? '/' + p.slice(BASE_PATH.length) : p;
}
