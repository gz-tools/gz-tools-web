// Las imágenes dibujadas de la web, en los dos idiomas:
// - para compartir (1200×630), una por app y la de la portada, en public/og/;
// - la ilustración de GZ Downloader (1200×800), en public/capturas/.
// Vuelve a ejecutarlo al añadir una app o cambiar un lema:
//   npm i --no-save playwright-core && node herramientas/imagenes.mjs
// Usa el navegador de NAVEGADOR (por defecto, Brave en Windows).
import fs from "node:fs";
import { createServer } from "vite";
import { chromium } from "playwright-core";
import sharp from "sharp";

const raiz = new URL("../", import.meta.url);
const vite = await createServer({ root: process.cwd(), configFile: false, server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
const { apps } = await vite.ssrLoadModule("/src/data/apps.ts");
const { textos } = await vite.ssrLoadModule("/src/i18n.ts");
const { enVuelo, gzTools, nido } = await vite.ssrLoadModule("/src/lib/bandada.js");
await vite.close();

const lee = (r, c) => fs.readFileSync(new URL(r, raiz), c);
const fuente = lee("node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2", "base64");
const base = `<style>@font-face{font-family:"Gabarito Variable";font-weight:400 900;src:url(data:font/woff2;base64,${fuente})}${lee("src/estilos.css", "utf8")}
  *{animation:none!important} body{width:1200px;height:630px;overflow:hidden} .cielo{height:630px} .cielo>div:not(.rayos){position:absolute} svg{width:100%;overflow:visible}
  .suelo{left:0;right:0;bottom:0;background:var(--ink);color:var(--crema);display:flex;align-items:center;gap:26px;padding:0 48px;font-weight:700;white-space:nowrap}
  .suelo b{color:var(--pico);font-weight:900;letter-spacing:-.025em}</style>`;
const pajaro = (p, estilo) => `<div style="${estilo}">${enVuelo(p)}</div>`;

const portada = (t) => `${base}<div class="cielo tres" style="--cx:57%;--cy:62%"><div class="rayos"></div>
  ${pajaro("urraca", "width:262px;left:88px;top:8px;transform:scaleX(-1) rotate(-6deg)")}${pajaro("golondrina", "width:228px;left:500px;top:2px;rotate:-20deg")}${pajaro("alimoche", "width:240px;right:80px;top:14px;rotate:-8deg")}
  <div class="suelo" style="height:104px;font-size:30px"><b style="font-size:46px">${t.menudos}</b>${t.lema}</div>
  <div style="left:42px;width:1116px;bottom:62px">${gzTools()}</div></div>`;

const app = (a, t) => `${base}<div class="cielo" style="--fondo:${a.colores.acento};--cx:77%;--cy:45%"><div class="rayos"></div>
  ${pajaro(a.pajaro, "width:430px;right:44px;top:48px;rotate:-10deg")}
  <div style="left:64px;top:0;bottom:96px;width:660px;display:flex;flex-direction:column;justify-content:center;gap:34px">
    <h1 class="cartel" style="font-size:${a.nombre.length > 9 ? 112 : 138}px;line-height:1;text-wrap:auto">${a.nombre}</h1>
    <p style="font-weight:900;font-size:44px;line-height:1.08;letter-spacing:-.015em;text-wrap:balance">${a.resumen}</p>
  </div>
  <div class="suelo" style="height:96px;font-size:32px"><b style="font-size:40px">GZ Tools</b><span style="margin-right:auto">tools.gontzi.dev</span>${t.gratis} ${t.para(a.sistemas)}.</div></div>`;

// GZ Downloader: la urraca llega al nido con algo que brilla. Sin vídeos ni webs de nadie.
const NIDO = {
  es: ["Todo lo que<br>brilla, al nido", "Vídeos, listas o solo la música.<br>En MP4, en MP3 o como más te guste."],
  en: ["If it shines,<br>it's going<br>in the nest", "Videos, playlists or just the music.<br>In MP4, MP3 or whatever suits you."],
};
const ficha = (x, y, giro, color, dentro, lado = 150) => `<g transform="translate(${x} ${y}) rotate(${giro})"><rect x="${-lado / 2}" y="${-lado / 2}" width="${lado}" height="${lado}" rx="34" fill="${color}" stroke="#13211d" stroke-width="12"/>${dentro}</g>`;
const play = '<path d="M-22-34 36 0-22 34Z" fill="#13211d" stroke="#13211d" stroke-width="12" stroke-linejoin="round"/>';
const nota = '<g fill="#13211d" stroke="#13211d" stroke-width="10" stroke-linejoin="round"><ellipse cx="-24" cy="30" rx="15" ry="11"/><ellipse cx="28" cy="20" rx="15" ry="11"/><path d="M-12 28V-30L40-42V18" fill="none" stroke-width="12"/><path d="M-12-30 40-42V-24L-12-12Z"/></g>';
const letras = (t) => `<text text-anchor="middle" y="15" font-family="Gabarito Variable" font-weight="900" font-size="46" letter-spacing="-1" fill="#13211d">${t}</text>`;
const brillo = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-10C1.500-2.500 2.500-1.500 10 0 2.500 1.500 1.500 2.500 0 10-1.500 2.500-2.500 1.500-10 0-2.500-1.500-1.500-2.500 0-10Z" fill="#fff6e6"/>`;
const alNido = ([titulo, texto]) => `${base}<style>body{height:800px}.cielo{height:800px}</style><div class="cielo" style="--fondo:#0d4a3d;--cx:74%;--cy:66%"><div class="rayos" style="opacity:.28"></div>
  <div style="inset:0"><svg viewBox="0 0 1200 800" style="position:absolute;inset:0">
    ${ficha(742, 566, -13, "#86c8ff", nota)}${ficha(1040, 560, 12, "#c3b3ff", letras("MP3"))}${ficha(892, 556, -2, "#fff6e6", letras("MP4"), 160)}
    ${nido(890, 628, 1.22, 14)}
    ${ficha(666, 236, -14, "#ffc83d", play, 132)}${brillo(566, 150, 3.4)}${brillo(612, 330, 2.2)}${brillo(1120, 420, 2.8)}</svg></div>
  <div style="width:470px;left:704px;top:14px;transform:scaleX(-1) rotate(-4deg)">${enVuelo("urraca")}</div>
  <div style="left:64px;top:0;bottom:0;width:620px;display:flex;flex-direction:column;justify-content:center;gap:30px;color:#fff6e6">
    <h1 style="font-size:92px;font-weight:800;line-height:.96;letter-spacing:-.035em;text-wrap:initial">${titulo}</h1><p style="font-size:33px;font-weight:500;line-height:1.32;color:#bfe9dc">${texto}</p></div></div>`;

const b = await chromium.launch({ executablePath: process.env.NAVEGADOR ?? "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe" });
fs.mkdirSync(new URL("public/og/", raiz), { recursive: true });
await Promise.all(["es", "en"].flatMap((i) => [["gz-tools", portada(textos(i))], ...apps(i).map((a) => [a.slug, app(a, textos(i))])].map(async ([n, html]) => {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(html);
  await p.evaluate(() => document.fonts.ready);
  await sharp(await p.screenshot()).png({ palette: true, dither: 0 }).toFile(`public/og/${n}-${i}.png`);
})));
for (const i of ["es", "en"]) {
  const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
  await p.setContent(alNido(NIDO[i]));
  await p.evaluate(() => document.fonts.ready);
  await sharp(await p.screenshot()).webp({ quality: 90 }).toFile(`public/capturas/${i === "en" ? "en/" : ""}gz-downloader-app.webp`);
}
await b.close();
