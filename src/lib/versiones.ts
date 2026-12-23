// Última versión de cada app, leída de GitHub al compilar (la web no hace ninguna llamada al visitarla).
export interface Descarga {
  sistema: "windows" | "debian" | "fedora" | "linux" | "android";
  etiqueta: string;
  detalle: string;
  url: string;
  mb: number;
}
export interface Version {
  tag: string;
  fecha: string;
  pagina: string;
  descargas: Descarga[];
}

const TIPOS: [RegExp, Omit<Descarga, "url" | "mb">][] = [
  [/x64-setup\.exe$/i, { sistema: "windows", etiqueta: "Windows 10 y 11", detalle: "Instalador, lo habitual" }],
  [/x64\.msi$/i, { sistema: "windows", etiqueta: "Windows 10 y 11", detalle: "Instalador, lo habitual" }],
  [/portable\.exe$/i, { sistema: "windows", etiqueta: "Windows, sin instalar", detalle: "Portable: se abre y ya" }],
  [/\.deb$/i, { sistema: "debian", etiqueta: "Ubuntu, Debian o Mint", detalle: "Paquete .deb" }],
  [/\.rpm$/i, { sistema: "fedora", etiqueta: "Fedora u openSUSE", detalle: "Paquete .rpm" }],
  [/\.AppImage$/i, { sistema: "linux", etiqueta: "Otro Linux", detalle: "AppImage, vale para todos" }],
  [/\.apk$/i, { sistema: "android", etiqueta: "Android", detalle: "Archivo .apk" }],
];

const cache = new Map<string, Promise<Version | null>>();

export function ultimaVersion(repo: string): Promise<Version | null> {
  if (!cache.has(repo)) cache.set(repo, pedir(repo));
  return cache.get(repo)!;
}

async function pedir(repo: string): Promise<Version | null> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "gz-tools-web" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (!r.ok) return null;
    const j = await r.json();
    const descargas: Descarga[] = [];
    for (const [re, tipo] of TIPOS) {
      const a = j.assets?.find((x: any) => re.test(x.name));
      if (a) descargas.push({ ...tipo, url: a.browser_download_url, mb: Math.round((a.size / 1048576) * 10) / 10 });
    }
    return { tag: j.tag_name, fecha: j.published_at, pagina: j.html_url, descargas };
  } catch {
    return null; // sin red al compilar: la web enlaza a la página de versiones
  }
}
