// «Descargar gratis» da siempre la última versión: al pulsar, se comprueba en GitHub cuál es.
// Los enlaces ya vienen puestos de cuando se compiló la web, así que si GitHub no contesta se usan esos.
import { descargasDe, enlaces, fechaDe, pesoDe } from "./tipos";

const pedidas = new Map(); // repo → promesa con la versión (o null si no se pudo)
const sabidas = new Map(); // repo → última versión que dijo GitHub
const CADUCA = 5 * 60_000; // con la pestaña abierta mucho rato, se vuelve a preguntar

function pide(repo) {
  if (!pedidas.has(repo)) {
    const p = fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(4000) })
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
      .then((v) => {
        // Una versión recién creada puede no tener aún los archivos subidos: hasta entonces vale la anterior.
        if (!v || !descargasDe(v).length) { pedidas.delete(repo); return; }
        sabidas.set(repo, v);
        pon(repo, v);
        setTimeout(() => pedidas.delete(repo), CADUCA);
      });
    pedidas.set(repo, p);
  }
  return pedidas.get(repo);
}

/** Pone en la página los enlaces, el número, la fecha y el peso de esa versión. */
function pon(repo, v) {
  const d = descargasDe(v);
  for (const b of document.querySelectorAll(`[data-repo="${repo}"][data-enlaces]`)) b.dataset.enlaces = JSON.stringify({ ...JSON.parse(b.dataset.enlaces), ...enlaces(d) });
  for (const x of d) {
    const a = document.querySelector(`.descarga[data-repo="${repo}"][data-tipo="${x.tipo}"]`);
    if (!a) continue;
    a.href = x.url;
    a.querySelector(".peso").textContent = pesoDe(x.mb, a.dataset.local);
  }
  const n = document.querySelector(`.version[data-repo="${repo}"]`);
  if (n) n.textContent = n.dataset.plantilla.replace("{v}", v.tag_name.replace(/^v/, "")).replace("{f}", fechaDe(v.published_at, n.dataset.local));
  const t = document.querySelector(`.todos[data-repo="${repo}"]`);
  if (t) t.href = v.html_url;
  window.tuDescarga?.();
}

const alPulsar = new WeakSet(); // enlaces que ya están esperando
for (const a of document.querySelectorAll("a[data-repo]")) {
  for (const e of ["pointerenter", "pointerdown", "focus"]) a.addEventListener(e, () => pide(a.dataset.repo));
  a.addEventListener("click", async (e) => {
    // Sin instalador para este sistema, el enlace lleva a la lista de descargas y no hay nada que esperar.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !/^https:/.test(a.getAttribute("href"))) return;
    e.preventDefault();
    if (alPulsar.has(a)) return;
    alPulsar.add(a);
    await pide(a.dataset.repo);
    alPulsar.delete(a);
    location.href = a.href;
  });
}
// En la página de una app se enseña el número de versión: se comprueba al entrar.
const actual = document.querySelector(".version[data-repo]")?.dataset.repo;
if (actual) {
  pide(actual);
  addEventListener("visibilitychange", () => document.hidden || pide(actual)); // y al volver a la pestaña
}
// Al cambiar de idioma vuelven los textos de cuando se compiló: se ponen al día otra vez.
addEventListener("idioma", () => sabidas.forEach((v, repo) => pon(repo, v)));
