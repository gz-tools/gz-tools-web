// Las apps de gz-tools. Para añadir una nueva, basta con otra entrada aquí (y su pájaro en plumaje.ts).
export type Pajaro = "urraca" | "golondrina" | "alimoche";

export interface App {
  slug: string;
  nombre: string;
  pajaro: Pajaro;
  pajaroNombre: string;
  repo: string; // owner/name en GitHub
  /** Frase corta para tarjetas y metadatos. */
  resumen: string;
  /** Saludo grande de la cabecera, como dentro de la app. */
  saludo: string;
  /** Presentación en una o dos frases. */
  intro: string;
  sistemas: string[];
  colores: { acento: string; tinta: string; tarjeta: string; texto: string };
  captura: { src: string; alt: string; ancho: number; alto: number };
  funciones: { icono: string; titulo: string; texto: string }[];
  aviso?: string;
  /** Sin versión publicada todavía. */
  pronto?: boolean;
}

export const APPS: App[] = [
  {
    slug: "gz-downloader",
    nombre: "GZ Downloader",
    pajaro: "urraca",
    pajaroNombre: "La urraca",
    repo: "gz-tools/gz-downloader",
    resumen: "Guarda vídeos y música para verlos sin internet.",
    saludo: "Llévatelo al nido.",
    intro:
      "La urraca se lleva al nido lo que le gusta. Pega un enlace y en un momento tienes el vídeo o la canción en tu ordenador, para verlo en el tren, en el avión o donde no llegue el wifi.",
    sistemas: ["Windows", "Linux"],
    colores: { acento: "#58cfae", tinta: "#13211d", tarjeta: "#1d302a", texto: "#e8efec" },
    captura: { src: "/capturas/gz-downloader-app.png", alt: "GZ Downloader: pega un enlace y descarga", ancho: 1016, alto: 799 },
    funciones: [
      { icono: "🎬", titulo: "Vídeo o solo el audio", texto: "En la calidad que elijas: MP4, MKV, MP3, M4A, OGG u OPUS." },
      { icono: "📚", titulo: "Listas y canales enteros", texto: "De una vez. Y puedes seguirlos para bajar lo nuevo." },
      { icono: "⏸️", titulo: "Pausa y sigue", texto: "Todo va a una cola que paras y retomas cuando quieras." },
      { icono: "✂️", titulo: "Sin patrocinios", texto: "Si lo activas, se salta esos trozos del vídeo." },
      { icono: "🧩", titulo: "Botón en el navegador", texto: "«Descargar con GZ» en Chrome y Edge, sin copiar enlaces." },
      { icono: "🔄", titulo: "Se actualiza sola", texto: "Te avisa cuando hay versión nueva y se pone al día." },
    ],
    aviso: "Úsala con contenido tuyo, libre o que tengas permiso para descargar.",
  },
  {
    slug: "gz-drop",
    nombre: "GZ Drop",
    pajaro: "golondrina",
    pajaroNombre: "La golondrina",
    repo: "gz-tools/gz-drop",
    resumen: "Pasa archivos entre el móvil y el PC, sin cables.",
    saludo: "Del móvil al PC, volando.",
    intro:
      "La golondrina va y vuelve entre tus casas. Abre GZ Drop en dos dispositivos conectados al mismo wifi y pásate fotos, vídeos, carpetas o un texto. Sin cables, sin cuentas y sin subir nada a internet.",
    sistemas: ["Windows", "Linux", "Android"],
    colores: { acento: "#86c8ff", tinta: "#0e1631", tarjeta: "#17254a", texto: "#e6eeff" },
    captura: { src: "/capturas/gz-drop-app.png", alt: "GZ Drop: suelta archivos y envíalos a tus dispositivos", ancho: 1056, alto: 779 },
    funciones: [
      { icono: "📱", titulo: "Del móvil al PC, y al revés", texto: "Windows, Linux y Android, todos se ven entre sí." },
      { icono: "📂", titulo: "Carpetas enteras", texto: "Aunque tengan miles de fotos, van del tirón." },
      { icono: "⏯️", titulo: "Si se corta, sigue", texto: "Retoma donde lo dejó, sin volver a mandar lo que ya llegó." },
      { icono: "🔒", titulo: "Todo se queda en casa", texto: "Los archivos van directos de un aparato a otro." },
      { icono: "🙅", titulo: "Nunca machaca nada", texto: "Si un archivo ya existe, no lo sobrescribe." },
      { icono: "🤝", titulo: "Se entiende con LocalSend", texto: "Por si alguien de casa ya lo usa." },
    ],
  },
  {
    slug: "gz-clean",
    nombre: "GZ Clean",
    pajaro: "alimoche",
    pajaroNombre: "El alimoche",
    repo: "gz-tools/gz-clean",
    resumen: "Haz sitio en el disco y quita lo que sobra.",
    saludo: "¿Qué sobra hoy?",
    intro:
      "El alimoche se come lo que sobra. Mira en segundos qué está llenando tu disco, limpia lo que no sirve y desinstala programas sin dejar restos. Todo en un solo programa de pocos megas.",
    sistemas: ["Windows"],
    colores: { acento: "#c3b3ff", tinta: "#17142b", tarjeta: "#251f45", texto: "#efeaff" },
    captura: { src: "/capturas/gz-clean-app.png", alt: "GZ Clean: el disco en anillos, con lo que más ocupa", ancho: 1200, alto: 780 },
    funciones: [
      { icono: "🍩", titulo: "Ve qué ocupa tu disco", texto: "En anillos que exploras con el ratón. Tarda segundos." },
      { icono: "🧹", titulo: "Limpieza segura", texto: "Papelera, temporales, cachés… Nunca toca tus fotos ni documentos." },
      { icono: "📦", titulo: "Desinstala de golpe", texto: "Varios programas a la vez, y busca lo que dejan atrás." },
      { icono: "🚀", titulo: "Tú decides qué arranca", texto: "Elige qué se abre al encender el ordenador." },
      { icono: "👯", titulo: "Archivos repetidos", texto: "Los encuentra y te quedas con el original." },
      { icono: "🛟", titulo: "Todo tiene vuelta atrás", texto: "Lo borrado va a la papelera y crea un punto de restauración." },
    ],
    pronto: true,
  },
];

export const app = (slug: string) => APPS.find((a) => a.slug === slug)!;
