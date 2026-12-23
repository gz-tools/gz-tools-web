// Cambia de idioma sin recargar: pide la otra versión de la página y sustituye solo los textos.
// Los pájaros siguen volando y te quedas donde estabas. Si algo falla, el enlace funciona como siempre.
const ATRIBUTOS = ["href", "src", "alt", "title", "lang", "hreflang", "content", "aria-label", "data-frases", "data-para", "data-local", "data-plantilla"];
const pedidas = new Map();

function pide(url) {
  if (!pedidas.has(url)) {
    const p = fetch(url).then(async (r) => {
      if (!r.ok) throw new Error(r.status);
      const doc = new DOMParser().parseFromString(await r.text(), "text/html");
      // Las capturas que cambian y ya se ven, listas antes del cambio, para que no parpadeen.
      const aqui = [...document.images];
      await Promise.all([...doc.images].map((n, i) => {
        const v = aqui[i], src = n.getAttribute("src");
        if (!v?.complete || !v.naturalWidth || v.getAttribute("src") === src) return;
        const im = new Image();
        im.src = src;
        return im.decode().catch(() => {});
      }));
      return doc;
    });
    p.catch(() => pedidas.delete(url));
    pedidas.set(url, p);
  }
  return pedidas.get(url);
}

/** Deja `a` como `b` tocando lo mínimo: los dibujos son iguales en los dos idiomas y no se tocan. */
function iguala(a, b) {
  if (a.nodeType !== 1) {
    if (a.data !== b.data) a.data = b.data;
    return;
  }
  if (/^(svg|script|style)$/i.test(a.tagName)) return;
  for (const n of ATRIBUTOS) {
    const v = b.getAttribute(n);
    if (v === null) a.removeAttribute(n);
    else if (a.getAttribute(n) !== v) a.setAttribute(n, v);
  }
  if (a.id === "voz" || a.classList.contains("dice")) return void (a.textContent = "");
  const x = [...a.childNodes], y = [...b.childNodes];
  if (x.length === y.length && x.every((n, i) => n.nodeName === y[i].nodeName)) x.forEach((n, i) => iguala(n, y[i]));
  else a.replaceChildren(...y.map((n) => document.importNode(n, true)));
}

async function cambia(url, apunta) {
  let doc;
  try {
    doc = await pide(url);
  } catch {
    location.href = url;
    return;
  }
  // Lo que hay en el centro de la pantalla se queda en su sitio, aunque los textos midan distinto.
  const alto = innerHeight / 2;
  const ancla = scrollY > 0 && [...document.querySelectorAll("main > *, main > div > section, h2, h3, li, figure, details, footer")]
    .filter((n) => n.offsetHeight && !n.closest("header, .fijo"))
    .map((n) => ({ n, y: n.getBoundingClientRect().top }))
    .sort((p, q) => Math.abs(p.y - alto) - Math.abs(q.y - alto))[0];
  const raiz = document.documentElement;
  raiz.style.overflowAnchor = "none"; // que el navegador no corrija también por su cuenta
  document.querySelectorAll(".habla").forEach((n) => n.classList.remove("habla"));
  raiz.lang = doc.documentElement.lang;
  iguala(document.head, doc.head);
  // El cuerpo, pieza a pieza: el navegador puede haber añadido cosas suyas (plumas que caen, extensiones).
  for (const s of [".saltar", "header", "main", "footer"]) iguala(document.querySelector(s), doc.querySelector(s));
  if (apunta) history.pushState(null, "", url);
  dispatchEvent(new Event("idioma"));
  if (ancla && ancla.n.isConnected) scrollBy({ top: ancla.n.getBoundingClientRect().top - ancla.y, behavior: "instant" });
  setTimeout(() => (raiz.style.overflowAnchor = ""), 200);
}

const boton = document.querySelector(".idioma");
// Al acercarse al botón ya se va pidiendo: cuando pulsas, está.
for (const e of ["pointerenter", "pointerdown", "focus"]) boton.addEventListener(e, () => pide(boton.href).catch(() => {}));
boton.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  cambia(boton.href, true);
});
let ruta = location.pathname;
addEventListener("idioma", () => (ruta = location.pathname));
addEventListener("popstate", () => { if (location.pathname !== ruta) cambia(location.pathname, false); });
