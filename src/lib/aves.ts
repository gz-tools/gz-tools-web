import { PLUMAJE } from "./plumaje";
import type { Pajaro } from "../data/apps";

const INK = "#13211d";
// Color del párpado: el de la cabeza de cada pájaro.
const CABEZA: Record<Pajaro, string> = { urraca: INK, golondrina: "#1b3c8f", alimoche: "#ffc83d" };

/** SVG en línea de un pájaro de cuerpo entero, con párpado para parpadear (lo anima el CSS). */
export function ave(p: Pajaro, { patas = true } = {}) {
  const b = PLUMAJE[p];
  const [x, y, r] = b.eye;
  const lr = r + 2;
  const ojo =
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>` +
    `<g class="pupila" data-x="${x}" data-y="${y}" data-r="${r * 0.4}"><circle cx="${x + 2}" cy="${y}" r="${Math.round(r * 0.52)}" fill="${INK}"/></g>` +
    `<circle class="parpado" style="transform-origin:${x}px ${y - lr}px" cx="${x}" cy="${y}" r="${lr}" fill="${CABEZA[p]}"/>`;
  return (
    `<svg class="ave" viewBox="30 82 462 362" aria-hidden="true" focusable="false">` +
    `<g class="cuerpo">${patas ? b.legs : ""}${b.body}${ojo}</g></svg>`
  );
}

/** Icono de la app: el pájaro sobre su color, sin patas. */
export function icono(p: Pajaro) {
  const b = PLUMAJE[p];
  const [x, y, r] = b.eye;
  return (
    `<svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">` +
    `<rect x="16" y="16" width="480" height="480" rx="112" fill="${b.bg}"/>` +
    `<g transform="translate(0 14)">${b.body}<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>` +
    `<circle cx="${x + 7}" cy="${y}" r="${Math.round(r * 0.52)}" fill="${INK}"/></g></svg>`
  );
}
