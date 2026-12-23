// Las apps de GZ Tools. Para añadir una nueva, basta con otra entrada aquí, sus textos en apps.en.ts y su pájaro en plumaje.ts y bandada.js.
import { EN } from "./apps.en";
import type { Idioma } from "../i18n";

export type Pajaro = "urraca" | "golondrina" | "alimoche";
export interface Captura { src: string; alt: string; ancho: number; alto: number }

export interface App {
  slug: string;
  nombre: string;
  pajaro: Pajaro;
  pajaroNombre: string;
  repo: string; // owner/name en GitHub
  /** Frase corta para tarjetas y metadatos. */
  resumen: string;
  /** Quién es el pájaro, en una línea. */
  lema: string;
  intro: string;
  /** Lo que contesta el pájaro cuando lo tocas. */
  frases: string[];
  sistemas: string[];
  colores: { acento: string; tinta: string; claro: string };
  /** Pantalla de inicio de la app, y la app trabajando. */
  inicio: Captura;
  accion: Captura;
  /** Cuál de las dos sale en la portada de la web. */
  enPortada: "inicio" | "accion";
  pasos: { titulo: string; texto: string }[];
  funciones: { icono: string; titulo: string; texto: string }[];
  aviso?: string;
}

/** Lo que cambia de un idioma a otro. */
export interface Textos extends Pick<App, "pajaroNombre" | "resumen" | "lema" | "intro" | "frases" | "pasos" | "aviso"> {
  /** Descripción de las capturas: inicio y acción. */
  alt: [string, string];
  /** En el mismo orden que en apps.ts, de donde sale el icono. */
  funciones: { titulo: string; texto: string }[];
}

const cap = (n: string, alt: string, ancho: number, alto: number): Captura => ({ src: `/capturas/${n}.webp`, alt, ancho, alto });

const ES: App[] = [
  {
    slug: "gz-downloader",
    nombre: "GZ Downloader",
    pajaro: "urraca",
    pajaroNombre: "La urraca",
    repo: "gz-tools/gz-downloader",
    resumen: "Se lleva vídeos y música al nido.",
    lema: "Ve algo que brilla y se lo lleva.",
    intro:
      "Copias el enlace de un vídeo, lo pegas y ya es tuyo: para el tren, para el avión o para el pueblo de tus abuelos, donde el wifi es una leyenda.",
    frases: ["¡Mío!", "¿Eso brilla?", "Me lo llevo.", "Yo no he sido."],
    sistemas: ["Windows", "Linux"],
    colores: { acento: "#58cfae", tinta: "#13211d", claro: "#dff5ed" },
    inicio: cap("gz-downloader-inicio", "GZ Downloader recién abierto: la urraca pregunta «¿Qué nos llevamos hoy?»", 1124, 791),
    accion: cap("gz-downloader-app", "La urraca vuelve al nido con algo brillante en el pico. En el nido ya hay vídeos y canciones, en MP4 y en MP3", 1200, 800),
    enPortada: "inicio",
    pasos: [
      { titulo: "Copia el enlace", texto: "El de un vídeo, una lista o un canal entero." },
      { titulo: "Pégalo", texto: "Con Ctrl+V, en cualquier parte de la ventana. No hace falta apuntar." },
      { titulo: "Dale a Descargar", texto: "Y ve a por un café. Corto, que no tarda." },
    ],
    funciones: [
      { icono: "🎬", titulo: "Vídeo o solo la música", texto: "Tú eliges formato y calidad. Si no sabes cuál, deja el que viene y acertarás." },
      { icono: "📚", titulo: "Listas y canales enteros", texto: "De una sentada. Puedes seguirlos para enterarte de lo nuevo." },
      { icono: "✂️", titulo: "Adiós, «este vídeo está patrocinado por…»", texto: "Si lo activas, se salta esos trozos." },
      { icono: "⏸️", titulo: "Pausa y sigue", texto: "Cuando te venga bien. La urraca espera." },
      { icono: "🧩", titulo: "Un botón en tu navegador", texto: "«Descargar con GZ», en Chrome y Edge. Para quien considera que copiar y pegar es deporte." },
      { icono: "🔄", titulo: "Se actualiza sola", texto: "Te avisa cuando hay versión nueva y se pone al día." },
    ],
    aviso: "La urraca tiene fama de ladrona, pero tú no: úsala con contenido tuyo, libre o que tengas permiso para descargar.",
  },
  {
    slug: "gz-drop",
    nombre: "GZ Drop",
    pajaro: "golondrina",
    pajaroNombre: "La golondrina",
    repo: "gz-tools/gz-drop",
    resumen: "Pasa cosas del móvil al PC, volando.",
    lema: "Mensajera, puntual y sin comisiones.",
    intro:
      "¿Todavía te mandas las fotos a ti mismo por WhatsApp? No pasa nada, todos lo hemos hecho. Abre GZ Drop en el móvil y en el ordenador, elige qué mandar y la golondrina se encarga.",
    frases: ["¡Voy volando!", "¿Dónde firmo?", "Entregado.", "Sin propina, gracias."],
    sistemas: ["Windows", "Android", "Linux"],
    colores: { acento: "#86c8ff", tinta: "#0e1631", claro: "#e4f2ff" },
    inicio: cap("gz-drop-inicio", "GZ Drop recién abierto: la golondrina dice «Buscando a los tuyos…»", 1124, 791),
    accion: cap("gz-drop-app", "GZ Drop en el móvil: si un envío se corta, enseña qué falta y sigue donde iba", 1440, 630),
    enPortada: "accion",
    pasos: [
      { titulo: "Ábrelo en los dos", texto: "En el móvil y en el ordenador, con los dos en el mismo wifi." },
      { titulo: "Elige qué mandar", texto: "Fotos, vídeos, una carpeta o ese texto que ibas a copiar a mano." },
      { titulo: "Toca a quién", texto: "Listo. La golondrina ya está de vuelta." },
    ],
    funciones: [
      { icono: "📱", titulo: "Del móvil al PC, y al revés", texto: "Y de un PC a otro. Windows, Android y Linux se entienden sin discutir." },
      { icono: "📂", titulo: "Carpetas enteras", texto: "Las 3.000 fotos de las vacaciones también, incluidas las 40 iguales del atardecer." },
      { icono: "🔁", titulo: "Si se corta, sigue donde iba", texto: "No hay que empezar de cero ni soltar palabrotas." },
      { icono: "🏠", titulo: "Todo se queda en casa", texto: "Los archivos van directos de un aparato a otro, sin darse una vuelta por internet." },
      { icono: "🔗", titulo: "¿El otro no tiene la app?", texto: "Le enseñas un código QR y lo descarga desde su navegador." },
      { icono: "🤝", titulo: "Se lleva bien con LocalSend", texto: "Por si alguien de casa ya lo usa y no quiere mudarse." },
    ],
  },
  {
    slug: "gz-clean",
    nombre: "GZ Clean",
    pajaro: "alimoche",
    pajaroNombre: "El alimoche",
    repo: "gz-tools/gz-clean",
    resumen: "Se zampa lo que le sobra a tu disco.",
    lema: "Un buitre, sí, pero de los buenos.",
    intro:
      "Tu disco está lleno y juras que no has guardado nada. El alimoche lo sobrevuela, te enseña quién se está comiendo el sitio y se come él lo que sobra. Es su trabajo y además le gusta.",
    frases: ["Ñam.", "¿Te vas a comer eso?", "Huele a caché.", "Dejo sitio para el postre."],
    sistemas: ["Windows"],
    colores: { acento: "#c3b3ff", tinta: "#17142b", claro: "#efeaff" },
    inicio: cap("gz-clean-inicio", "GZ Clean recién abierto: el alimoche pregunta «¿Qué disco olfateo?»", 1124, 791),
    accion: cap("gz-clean-app", "GZ Clean enseña en anillos de colores qué ocupa el disco y pregunta «¿Qué me como?»", 1200, 780),
    enPortada: "accion",
    pasos: [
      { titulo: "Elige un disco", texto: "O una sola carpeta, si ya tienes sospechosa." },
      { titulo: "Mira quién ocupa", texto: "Sale un dónut de colores. El trozo más grande suele ser el culpable." },
      { titulo: "Dale de comer", texto: "Tú decides qué sobra. El alimoche, encantado." },
    ],
    funciones: [
      { icono: "🍩", titulo: "Mira qué ocupa tu disco", texto: "En un dónut que exploras con el ratón. No engorda: adelgaza." },
      { icono: "🧹", titulo: "Limpia lo que no sirve", texto: "Temporales, cachés, restos de actualizaciones. Tus carpetas personales y tus contraseñas no se tocan." },
      { icono: "📦", titulo: "Desinstala de verdad", texto: "Busca lo que los programas dejan tirado al irse, y te lo enseña antes de borrar nada." },
      { icono: "👯", titulo: "Encuentra archivos repetidos", texto: "Sí, «trabajo_final(2).docx», va por ti." },
      { icono: "🚀", titulo: "Decide qué se abre al encender", texto: "Para que el PC deje de tardar lo que un café." },
      { icono: "🛟", titulo: "Casi todo tiene vuelta atrás", texto: "Lo que borras al explorar el disco y los repetidos van a la Papelera. Las cachés no, pero nadie las ha echado nunca de menos." },
    ],
  },
];

const enIngles = ES.map((a): App => {
  const { alt, funciones, ...t } = EN[a.slug];
  const cap = (c: Captura, i: 0 | 1) => ({ ...c, alt: alt[i], src: c.src.replace("/capturas/", "/capturas/en/") });
  return {
    ...a, ...t,
    inicio: cap(a.inicio, 0),
    accion: cap(a.accion, 1),
    funciones: funciones.map((f, i) => ({ icono: a.funciones[i].icono, ...f })),
  };
});
export const apps = (idioma: Idioma) => (idioma === "en" ? enIngles : ES);
