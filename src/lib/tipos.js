// @ts-check
// Qué archivos de una versión se ofrecen y para qué sistema. Lo usan la compilación (versiones.ts) y el navegador (ultima.js).
/** @typedef {{ sistema: "windows" | "debian" | "fedora" | "linux" | "android", tipo: "instalador" | "portable" | "deb" | "rpm" | "appimage" | "apk", url: string, mb: number }} Descarga */

/** @type {[RegExp, Descarga["sistema"], Descarga["tipo"]][]} */
const TIPOS = [
  [/x64-setup\.exe$/i, "windows", "instalador"],
  [/x64\.msi$/i, "windows", "instalador"],
  [/portable\.exe$/i, "windows", "portable"],
  [/\.deb$/i, "debian", "deb"],
  [/\.rpm$/i, "fedora", "rpm"],
  [/\.AppImage$/i, "linux", "appimage"],
  [/\.apk$/i, "android", "apk"],
];

/** Las descargas de una versión de GitHub, con el instalador habitual de cada sistema delante. @returns {Descarga[]} */
export const descargasDe = (/** @type {any} */ version) => TIPOS.flatMap(([re, sistema, tipo]) => {
  const a = version.assets?.find((/** @type {any} */ x) => re.test(x.name));
  return a ? [{ sistema, tipo, url: a.browser_download_url, mb: Math.round((a.size / 1048576) * 10) / 10 }] : [];
});

/** Sistema → enlace del instalador, para los botones de descarga. */
export const enlaces = (/** @type {Descarga[]} */ d) => Object.fromEntries([...d].reverse().map((x) => [x.sistema, x.url]));

export const fechaDe = (/** @type {string} */ iso, /** @type {string} */ local) =>
  new Date(iso).toLocaleDateString(local, { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" });
export const pesoDe = (/** @type {number} */ mb, /** @type {string} */ local) => `${mb.toLocaleString(local, { maximumFractionDigits: mb < 10 ? 1 : 0 })} MB`;
