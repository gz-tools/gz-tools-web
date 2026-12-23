// @ts-nocheck
// Los dibujos de GZ Tools: los tres pájaros en vuelo, los huevos que miran, el nido y el rótulo.
// Son los mismos del banner y del logo. Las clases (.u-ala, .ojo, .pupila…) las mueven Base.astro y vida.js.
import L from "./letras.json";

const INK = "#13211d", CREMA = "#fff6e6", PICO = "#ffc83d";
export const MENTA = "#58cfae", CIELO = "#86c8ff", LILA = "#c3b3ff", CORAL = "#ff7d5c";
const f1 = (n) => +n.toFixed(1), rad = Math.PI / 180;
let serie = 0;

/** Pupila que sigue al puntero: `data-r` es lo que puede alejarse del centro del ojo. */
const pupila = (x, y, r, alcance, color = INK) => `<g class="pupila" data-x="${x}" data-y="${y}" data-r="${f1(alcance)}"><circle cx="${x}" cy="${y}" r="${f1(r)}" fill="${color}"/><circle cx="${f1(x + r * .35)}" cy="${f1(y - r * .4)}" r="${f1(r * .32)}" fill="#fff"/></g>`;
const parpado = (x, y, r, color) => `<circle class="parpado" style="transform-origin:${x}px ${y - r}px" cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;

// ---------- Pájaros en vuelo ----------
export function urraca() {
  const FAN = [[-58, .62, 0], [-44, .74, 0], [-30, .86, 0], [-16, .96, 1], [-3, 1.04, 1], [10, 1.06, 1], [22, .98, 1]];
  const ala = (far) => {
    const [x, y] = far ? [286, 250] : [250, 262], azul = far ? "#174aa6" : "#2f74ea", blanco = far ? "#c3d6ce" : "#fff";
    const plumas = FAN.map(([a, l, w]) => `<g transform="translate(${x} ${y}) rotate(${153 + a}) scale(${f1(l * 1.08 * 100) / 100} 1)"><path d="M0-10C50-26 120-27 160-22 192-18 208-9 208 0S192 18 160 22C120 27 50 26 0 10Z" fill="${w ? blanco : azul}" stroke="${INK}" stroke-width="9"/>${w ? `<path d="M150-23C188-20 208-9 208 0S188 20 150 23C166 8 166-8 150-23Z" fill="${INK}"/>` : ""}</g>`).join("");
    return `<g class="u-ala${far ? " lejos" : ""}" style="transform-origin:${x}px ${y}px"><g transform="rotate(${far ? 100 : 78} ${x} ${y})">${plumas}<g transform="translate(${x - 250} ${y - 262})"><path d="M232 226c44 8 62 40 46 74-22 42-84 54-140 22 46-18 76-46 94-96Z" fill="${blanco}"/><path d="M138 322c34-12 60-30 78-56 28 2 46 14 58 42-28 36-84 44-136 14Z" fill="${azul}"/></g></g></g>`;
  };
  const pluma = (a, s) => `<path transform="translate(204 322) rotate(${a}) scale(${s} 1)" d="M0-13C70-24 170-24 206-15a15 15 0 0 1 0 30C170 24 70 24 0 13Z" fill="#1f5fd0" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`;
  return `<g transform="rotate(16 270 290)">` +
    `<g stroke="${INK}" stroke-width="11" stroke-linecap="round"><path d="M262 376 216 402M304 370 258 404"/></g>` +
    ala(true) + pluma(147, .9) + pluma(177, .9) + pluma(162, 1) +
    `<path d="M190 366C252 424 372 396 380 256L290 300Z" fill="#fff"/><path d="M382 214C378 300 326 346 258 362 210 374 158 366 118 320 156 276 180 238 196 200 214 146 368 142 382 214Z" fill="${INK}"/>` +
    `<g transform="rotate(-14 290 214)"><path d="M362 146 446 188 362 230Z" fill="#a83244"/><g fill="${PICO}" stroke="${PICO}" stroke-width="22" stroke-linejoin="round"><path transform="rotate(16 366 188)" d="M372 190H464Q464 196 460 198L372 247Z"/><path transform="rotate(-10 366 188)" d="M372 130 460 179Q464 182 464 187H372Z"/></g>` +
    `<circle cx="288" cy="188" r="96" fill="${INK}"/><circle cx="306" cy="168" r="28" fill="#fff"/>${pupila(308, 168, 14.5, 12)}${parpado(306, 168, 29, INK)}</g>` +
    ala(false) + `</g>`;
}

export function golondrina() {
  const id = `g${++serie}`;
  const sil = "M244 120C212 136 194 160 194 188 191 236 166 286 136 322 126 336 134 345 150 347 166 349 182 350 196 350 254 412 362 398 380 268 384 238 382 212 373 184 366 160 340 140 310 130Z";
  const ala = (far) => {
    const [x, y] = far ? [322, 232] : [296, 246];
    const d = far
      ? `<path d="M30 14C40-70-14-180-128-250-112-206-108-188-106-170L-132-168C-112-134-106-116-102-98L-124-92C-100-54-84-22-58 18Z" fill="#142c6b" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`
      : `<path d="M34 14C42-76-14-190-136-262-118-214-114-196-112-176L-140-174C-118-138-112-120-108-100L-132-94C-106-56-90-22-64 20Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M34 14C42-76-14-190-136-262-66-176-44-86-64 20Z" fill="#cfe5ff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
    return `<g transform="translate(${x} ${y}) rotate(-20)"><g class="g-ala${far ? " lejos" : ""}">${d}</g></g>`;
  };
  return `<defs><clipPath id="${id}a"><path d="${sil}"/></clipPath><clipPath id="${id}b"><path d="${sil}"/><circle cx="294" cy="188" r="90"/></clipPath><clipPath id="${id}c"><circle cx="284" cy="184" r="90"/></clipPath></defs>` +
    `<g transform="rotate(28 262 258)"><path d="M214 300 40 372 132 350 58 432 246 336Z" fill="#1b3c8f" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>` + ala(true) +
    `<path d="${sil}" fill="#fff"/><path clip-path="url(#${id}a)" d="M90 80H420V258L382 262C358 300 316 326 256 342 208 354 160 352 100 340Z" fill="#1b3c8f"/>` +
    `<circle cx="294" cy="188" r="90" fill="#1b3c8f"/><g clip-path="url(#${id}b)"><path transform="translate(10 4) rotate(-14 284 184)" d="M334 200L480 204 480 262C410 290 318 280 290 252 312 242 328 226 334 200Z" fill="#e8553e"/></g>` +
    `<g transform="translate(10 4) rotate(-28 284 184)"><path clip-path="url(#${id}c)" d="M342 100C360 112 376 128 384 146L350 150C348 136 346 122 336 104Z" fill="#e8553e"/>` +
    `<g transform="translate(400 170) rotate(12)"><rect x="-22" y="-6" width="92" height="64" rx="9" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M-18-1 24 30 66-1" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="24" cy="31" r="9" fill="#e8553e" stroke="${INK}" stroke-width="5"/></g>` +
    `<g fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M356 166 406 170 360 186Z"/><path d="M358 148 414 168 356 172Z"/></g>` +
    `<circle cx="300" cy="160" r="24" fill="#fff"/>${pupila(301, 160, 12, 10)}${parpado(300, 160, 25, "#1b3c8f")}</g>` + ala(false) + `</g>`;
}

export function alimoche() {
  const T = "#1e1533", rad = Math.PI / 180;
  const ala = (sx, sy, swing, spread, lift, lag, brazo, clase) => {
    const an = 180 - swing * lift, bend = -30 * lag, face = Math.abs(Math.sin(an * rad)), largo = 215 * spread * (.74 + .26 * face);
    const px = (u) => sx + largo * u * Math.cos((an + bend * u) * rad), py = (u) => sy - largo * u * Math.sin((an + bend * u) * rad);
    const e = (u, w) => `${f1(px(u) + spread * w * (.35 + .65 * face))} ${f1(py(u) + spread * w * .5 * (1 - face))}`;
    const fan = (al) => [0, 1, 2, 3, 4, 5, 6].map((i) => { const u = .28 + i * .115, fa = (64 - i * 9.5) * rad, len = (96 + i * 13) * spread * al, a = (an + bend * u) * rad, x = px(u), y = py(u); return `M${f1(x)} ${f1(y)}L${f1(x + len * (Math.cos(a) * Math.cos(fa) - Math.sin(fa)))} ${f1(y - len * (Math.sin(a) * Math.cos(fa) - .12 * Math.sin(fa)))}`; }).join("");
    return `<g class="${clase}" style="transform-origin:${sx}px ${sy}px"><g fill="none" stroke-linecap="round"><path d="${fan(1)}" stroke="${T}" stroke-width="31"/><path d="${fan(.8)}" stroke="#66559a" stroke-width="5"/></g><path d="M${e(0, 40)}C${e(.35, 46)} ${e(.7, 34)} ${e(1.06, 8)}C${e(.86, -26)} ${e(.5, -52)} ${e(0, -56)}Q${e(-.24, -8)} ${e(0, 40)}Z" fill="${brazo}" stroke="${T}" stroke-width="10" stroke-linejoin="round"/></g>`;
  };
  return `<g transform="rotate(14 262 240)">` + ala(292, 226, 92, .94, .98, .1, "#d9cfc6", "a-ala lejos") +
    `<g stroke="#e0a63a" stroke-width="12" stroke-linecap="round"><path d="M264 386 218 424M302 380 252 426"/></g>` +
    `<g stroke="${T}" stroke-linejoin="round"><path d="M202 292 66 346a17 17 0 0 0 8 33l184-2Z" fill="#f5efe4" stroke-width="12"/><path d="M252 112 182 124 212 142 166 158 206 170 172 190 222 196Z" fill="#f5efe4" stroke-width="9"/><ellipse cx="368" cy="250" rx="30" ry="34" fill="#e8d3ad" stroke-width="9"/><path d="M384 190c0-56-42-98-96-98-52 0-88 36-98 88-10 54-34 96-72 140 40 34 92 44 140 30 74-20 126-84 126-160Z" fill="#f5efe4" stroke-width="10"/></g>` +
    `<path d="M298 138c40-14 80 6 90 38-6 32-40 50-80 40-22-14-30-52-10-78Z" fill="${PICO}"/><path d="M382 166 438 172 438 194 382 196Z" fill="${PICO}" stroke="${PICO}" stroke-width="8" stroke-linejoin="round"/><path d="M428 168c18 2 26 14 20 34-6-8-12-12-22-12Z" fill="${T}"/><circle cx="328" cy="164" r="20" fill="#fff"/>${pupila(329, 164, 10, 8, T)}${parpado(328, 164, 21, PICO)}` +
    ala(262, 250, 65, 1, .62, .1, "#f5efe4", "a-ala") + `</g>`;
}


const VUELO = { urraca, golondrina, alimoche };
/** SVG de un pájaro volando, mirando a la derecha. */
export const enVuelo = (p) => `<svg class="vuela" viewBox="0 0 520 480" aria-hidden="true" focusable="false">${VUELO[p]()}</svg>`;

// ---------- Huevos, nido y letras ----------
const HUEVO = "M0-134C78-134 97-13 97 32 97 94 53 128 0 128S-97 94-97 32C-97-13-78-134 0-134Z";
const g = (cx, cy, s, r, x) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${r}) scale(${s})">${x}</g>`;
const motas = (c) => `<g fill="${c}"><circle cx="-34" cy="-84" r="9"/><circle cx="26" cy="-98" r="7"/><circle cx="50" cy="82" r="11"/><circle cx="-52" cy="78" r="8"/><circle cx="-6" cy="100" r="7"/></g>`;
const ojo = (x, y, r) => `<g class="ojo" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>${pupila(x, y, r * .53, r * .42)}</g>`;
const GRIETA = "M-64-8-46-36-30-22-12-48 8-30 28-50 42-26 66-14 52 8 56 28 30 30 14 48-6 32-28 46-40 24-60 22Z";
export function huevo(cx, cy, s, r, color, trazo = 14) {
  return g(cx, cy, s, r, `<g class="huevo"><path d="${HUEVO}" fill="${CREMA}" stroke="${INK}" stroke-width="${f1(trazo / s)}"/>` + motas(color) +
    `<path d="${GRIETA}" fill="${INK}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + ojo(0, 2, 32) + `</g>`);
}
// Nido de perfil: medio ancho 200 a escala 1, con el borde en y = 0
export function nido(cx, cy, s, trazo = 14) {
  const id = `n${++serie}`, d = "M-206-22C-110 14 110 14 206-22 212 56 120 104 0 104S-212 56-206-22Z", t = ["#8a5a2b", "#dba468", "#c48a4a"];
  let r = 11, p = ""; const az = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 44; i++) { const u = -1 + 2 * az(), f = az(), l = 26 + az() * 30; p += `<path transform="translate(${f1(u * 196 * (1 - f * .25))} ${f1(4 + f * 86)}) rotate(${f1((az() - .5) * 24 - u * 14)})" d="M${f1(-l)} 0H${f1(l)}" stroke="${t[i % 3]}"/>`; }
  const sueltas = "M-190 4l-44-26M190 4l44-30M-176 44l-42 6";
  return g(cx, cy, s, 0, `<clipPath id="${id}"><path d="${d}"/></clipPath><g fill="none" stroke-linecap="round"><path d="${sueltas}" stroke="${INK}" stroke-width="${f1(12 + 2 * trazo / s * .8)}"/><path d="${sueltas}" stroke="#c48a4a" stroke-width="12"/></g><path d="${d}" fill="#a87238"/><g clip-path="url(#${id})" stroke-width="12" stroke-linecap="round">${p}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="${f1(trazo / s)}" stroke-linejoin="round"/>`);
}
// Letras con relieve; devuelve el dibujo y el ancho
function rotulo(txt, x, base, cap, junta = 0, relieve = 16, borde = 24) {
  const e = cap / L.G.cap; let px = x, d = "";
  for (const c of txt) { d += `<path transform="translate(${f1(px)} ${base}) scale(${e.toFixed(4)})" d="${L[c].d}"/>`; px += L[c].ancho * e + junta; }
  let ex = ""; for (let i = relieve; i >= 0; i -= 2) ex += `<g transform="translate(${f1(-i * .3)} ${i})">${d}</g>`;
  return { svg: `<g fill="${INK}" stroke="${INK}" stroke-width="${f1(borde / e)}" stroke-linejoin="round">${ex}</g><g fill="${CREMA}">${d}</g>`, fin: px - junta };
}
const medir = (txt, cap, junta) => [...txt].reduce((a, c) => a + L[c].ancho * cap / L.G.cap + junta, -junta);


const svg = (w, h, x) => `<svg viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" aria-hidden="true" focusable="false">${x}</svg>`;
/**
 * El huevo del final de la portada: con cada toque se raja un poco más (.raja) y al final se rompe:
 * la cáscara salta en trozos, asoma el loro y la tapa se le queda de sombrero. Las rajas siguen las
 * mismas líneas por las que luego se parte. El paso lo pone vida.js en `data-toque`; lo demás, el CSS de la portada.
 */
export function huevoQueSeRaja() {
  const VERDE = "#3fae5a", AZUL = "#2f74ea";
  const trazo = (n) => `stroke="${INK}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const raja = (n, d) => `<path class="raja r${n}" d="${d}"/>`;
  const mota = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const arriba = mota(-34, -88, 9) + mota(26, -100, 7), abajo = mota(50, 82, 11) + mota(-52, 78, 8) + mota(-6, 100, 7);
  // Un trozo de cáscara: dónde está, su forma y hacia dónde sale volando
  const trozo = (x, y, d, dx, dy, giro) => `<g transform="translate(${x} ${y})"><path class="trozo" style="--dx:${dx}px;--dy:${dy}px;--giro:${giro}deg" d="${d}" fill="${CREMA}" ${trazo(7)}/></g>`;
  const pluma = (a, l, c) => `<path transform="translate(-52 -58) rotate(${a}) scale(${l} 1)" d="M0-13C26-28 66-24 88 0 66 22 26 26 0 13Z" fill="${c}" ${trazo(9)}/>`;
  const dedo = (x, y, a) => `<rect transform="translate(${x} ${y}) rotate(${a})" x="-9.5" y="-15" width="19" height="35" rx="9.5" fill="${AZUL}" ${trazo(7)}/>`;
  const entero = `<g class="entero"><path d="${HUEVO}" fill="${CREMA}" ${trazo(13)}/><g fill="${CORAL}">${arriba}${abajo}</g>` +
    `<path d="${GRIETA}" fill="${INK}" ${trazo(10)}/>${ojo(0, 2, 32)}<g fill="none" ${trazo(7)}>` +
    raja(1, "M28-50 34-76 56-56 82-57") + raja(2, "M-60 22-72 42-96 22") + raja(3, "M-12-48-14-76-38-54-58-74-82-57") + raja(4, "M-14-76 10-54 34-76M56 28 72 42 96 22M14 48 26 64 16 80") + `</g></g>`;
  const loro = `<g class="loro"><g class="cabeza">` +
    pluma(-207, .96, PICO) + pluma(-157, .96, PICO) + pluma(-182, 1.04, CORAL) +
    `<path d="M-74 16V-34C-74-92-36-122 6-122 52-122 78-90 78-44V16C74 48 40 64 2 64S-70 48-74 16Z" fill="${VERDE}" ${trazo(12)}/>` +
    `<g class="pico"><path class="mandibula" d="M50-16C70-16 86-10 92 0 86 18 62 20 48 6Z" fill="#e0a63a" ${trazo(9)}/><path d="M50-70C92-84 128-46 114 8 104-10 84-16 46-14 38-34 40-54 50-70Z" fill="${PICO}" ${trazo(10)}/><circle cx="66" cy="-54" r="5" fill="${INK}"/></g>` +
    `<circle cx="8" cy="-44" r="32" fill="#fff"/>${pupila(8, -44, 17, 13.4)}${parpado(8, -44, 33, VERDE)}<circle cx="0" cy="8" r="11" fill="${CORAL}"/>` +
    `<g class="tapa"><path d="M-82-57C-68-97.4-43-134 0-134S68-97.4 82-57L56-56 34-76 10-54-14-76-38-54-58-74Z" fill="${CREMA}" ${trazo(13)}/><g fill="${CORAL}">${arriba}</g></g>` +
    `</g></g>`;
  return svg(230, 290, g(115, 150, 1, 0, `<g class="roto"><path d="M-97 28C-86-2 86-2 97 28L90 60H-90Z" fill="#b9a98a" ${trazo(13)}/>${loro}` +
    `<path d="M-97 24V32C-97 94-53 128 0 128S97 94 97 32V24L72 42 50 20 26 46 0 24-26 44-50 20-72 42Z" fill="${CREMA}" ${trazo(13)}/><g fill="${CORAL}">${abajo}</g>` +
    dedo(-76, 34, 10) + dedo(-58, 30, 2) + dedo(-40, 34, -8) + dedo(44, 34, 8) + dedo(62, 30, -2) + dedo(80, 34, -10) +
    trozo(-84, -20, "M-16-22 18-12 4 22Z", -92, -34, -260) + trozo(-70, 14, "M-20-10 16-18 8 18Z", -110, 26, 200) + trozo(-40, -44, "M-12-18 20-6-6 18Z", -58, -96, 180) +
    trozo(46, -46, "M-18-12 18-14 4 18Z", 74, -92, 240) + trozo(84, -16, "M-18-16 16-6-4 22Z", 104, -30, -210) + trozo(78, 16, "M-16-18 20 0-8 18Z", 96, 34, 260) + `</g>` + entero));
}

/** «GZ TOOLS» con las O de huevo. En dos líneas para pantallas estrechas. */
export function gzTools(apilado = false) {
  const cap = 190, hs = .84, w = 194 * hs, base = 262;
  const tools = (x0, y) => {
    const t = rotulo("T", x0, y, cap, 0, 16, 24), c1 = t.fin - 4 + w / 2, c2 = c1 + w + 3;
    const ls = rotulo("LS", c2 + w / 2 - 5, y, cap, 2, 16, 24);
    return { fin: ls.fin, svg: t.svg + ls.svg + huevo(c1, y - 104, hs, 0, MENTA, 12) + huevo(c2, y - 104, hs, 0, LILA, 12) + nido((c1 + c2) / 2, y - 18, .87, 12) };
  };
  if (!apilado) { const gz = rotulo("GZ", 30, base, cap, 3, 16, 24), t = tools(gz.fin + 54, base); return svg(t.fin + 30, 340, gz.svg + t.svg); }
  const t = tools(26, 520), capG = 250, ancho = medir("GZ", capG, 4);
  return svg(t.fin + 26, 598, rotulo("GZ", (t.fin + 26 - ancho) / 2, 292, capG, 4, 18, 28).svg + t.svg);
}
