// Última versión de cada app, leída de GitHub al compilar: la página ya sale con los enlaces puestos.
// Si GitHub no contesta (tiene un tope de peticiones por hora), se usa la última que se guardó en versiones.json.
// Y si después se publica otra, ultima.js pone los enlaces al día en el navegador.
import fs from "node:fs/promises";
import { descargasDe, type Descarga } from "./tipos";
import guardadas from "../data/versiones.json";

export interface Version {
  tag: string;
  fecha: string;
  pagina: string;
  descargas: Descarga[];
}

const copia = guardadas as unknown as Record<string, Version>;
const cache = new Map<string, Promise<Version | null>>();

export function ultimaVersion(repo: string): Promise<Version | null> {
  if (!cache.has(repo)) cache.set(repo, pedir(repo));
  return cache.get(repo)!;
}

async function pedir(repo: string): Promise<Version | null> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "gz-tools-web" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers, signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error(`GitHub responde ${r.status}`);
    const j = await r.json();
    const v: Version = { tag: j.tag_name, fecha: j.published_at, pagina: j.html_url, descargas: descargasDe(j) };
    if (copia[repo]?.tag !== v.tag) {
      copia[repo] = v;
      await fs.writeFile("src/data/versiones.json", JSON.stringify(copia, null, 2) + "\n");
    }
    return v;
  } catch (e) {
    console.warn(`[versiones] ${repo}: ${(e as Error).message}. Uso la guardada (${copia[repo]?.tag ?? "ninguna"}).`);
    return copia[repo] ?? null;
  }
}
