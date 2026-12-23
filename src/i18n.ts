// Los textos de la web en los dos idiomas. El español vive en la raíz y el inglés en /en/.
export type Idioma = "es" | "en";

/** Las dos versiones de cada página: `src/pages/[...idioma]/`. */
export const IDIOMAS = [
  { params: { idioma: undefined }, idioma: "es" as Idioma },
  { params: { idioma: "en" }, idioma: "en" as Idioma },
];
/** `ruta("en", "gz-drop/")` → `/en/gz-drop/` */
export const ruta = (idioma: Idioma, r = "") => (idioma === "en" ? `/en/${r}` : `/${r}`);

const lista = (l: string[], y: string) => l.join(", ").replace(/, ([^,]+)$/, ` ${y} $1`);

const es = {
  local: "es-ES",
  og: "es_ES",
  // Cabecera y pie
  inicio: "GZ Tools, inicio",
  saltar: "Saltar al contenido",
  otroIdioma: { codigo: "EN", nombre: "English", etiqueta: "Read this page in English" },
  saludar: (pajaro: string, app: string) => `Saludar ${`a ${pajaro.toLowerCase()}`.replace("a el ", "al ")} de ${app}`,
  menudos: "Menudos pájaros.",
  lema: "Programas pequeños, gratis y con mucha pluma.",
  pie: "Pie",
  falla: (app: string) => `Algo falla en ${app}`,
  github: "GZ Tools en GitHub",
  autor: "A estos pájaros les da de comer",
  legal: "Aquí no hay cookies. Ni de las que se comen, que las acabó el alimoche.",
  // Portada
  tituloPortada: "GZ Tools · Menudos pájaros",
  descripcion:
    "Programas pequeños, gratis y con mucha pluma: GZ Downloader se lleva vídeos y música, GZ Drop pasa cosas del móvil al PC y GZ Clean se zampa lo que le sobra a tu disco.",
  conocelos: "Conócelos",
  hola: "Hola, pasa, que hay sitio en el nido",
  hola1:
    "Aquí hacemos programas para esas tareas tontas que siempre acaban en «¿y esto cómo se hacía?». Cada uno hace <b>una sola cosa</b>, la hace bien y tiene un pájaro que se lo toma muy en serio.",
  hola2:
    "No cuestan nada, no llevan anuncios y no te piden que te registres. El pájaro tampoco quiere tu correo. No sabría qué hacer con él.",
  descargarGratis: "Descargar gratis",
  verQueHace: "Ver qué hace",
  para: (s: string[]) => `Para ${lista(s, "y")}`,
  huevo: "Tocar el huevo",
  frasesHuevo: ["¡Eh! Que estoy durmiendo.", "Todavía no.", "Todavía no, te lo repito.", "Oye, que se raja.", "¡Que se raja! ¡Que se raja!", "¡Hola! ¡Hola!", "Vale, me has visto.", "¿Te lo repito? Vale, me has visto.", "No, ya no quepo dentro.", "¿Que cuándo salgo? ¿Que cuándo salgo?", "Pronto. Pronto."],
  quedan: "Quedan huevos por abrir",
  quedan1: "Algo se mueve ahí dentro. Pásate de vez en cuando. O dale unos toquecitos, a ver qué pasa.",
  // Página de cada app
  version: (v: string, fecha: string) => `Versión ${v}, del ${fecha}.`,
  gratis: "Gratis.",
  asiDeFacil: "Así de fácil",
  sabeHacer: "Lo que sabe hacer",
  cualBajo: "¿Y cuál me bajo?",
  buscaSistema: "Busca tu sistema y listo.",
  cualTuya: "¿Que cuál te bajas? <b>Esta.</b>",
  haElegido: (pajaro: string) => `${pajaro} ha mirado qué aparato tienes y te ha elegido la buena. No ha mirado nada más, palabra de pájaro.`,
  cualNinguna: "Para tu aparato no hay. Todavía.",
  tanLejos: "Ningún pájaro ha llegado volando tan lejos. Si es para otro, elige aquí y listo.",
  descargar: "Descargar",
  otrasDescargas: "Otras descargas",
  dramatico: "¿Windows se pone dramático al instalar? Es normal: pulsa <b>Más información</b> y luego <b>Ejecutar de todas formas</b>.",
  todosArchivos: "Todos los archivos de esta versión",
  irDescargas: "Ir a las descargas",
  otras: "Las otras apps",
  descargarPara: "Descargar para ",
  // Tipos de descarga: nombre y detalle
  tipos: {
    instalador: ["Windows 10 y 11", "Instalador, lo habitual"],
    portable: ["Windows, sin instalar", "Portable: se abre y ya"],
    deb: ["Ubuntu, Debian o Mint", "Paquete .deb"],
    rpm: ["Fedora u openSUSE", "Paquete .rpm"],
    appimage: ["Otro Linux", "AppImage, vale para todos"],
    apk: ["Android", "Archivo .apk"],
  },
  // Página no encontrada
  titulo404: "Esto no está en el nido · GZ Tools",
  desc404: "Esta página no existe.",
  nada: "Aquí no hay nada",
  nada1: "La golondrina ha dado tres vueltas y no encuentra esta página. El alimoche jura que él no ha sido.",
  volver: "Volver al nido",
  // Preguntas
  preguntan: "Lo que todo el mundo pregunta",
  preguntas: [
    {
      q: "Windows me ha sacado una pantalla azul que da miedo",
      a: "Tranquilidad. Es el aviso de «Windows protegió su PC», y sale con los programas que no han pagado una firma digital. Los pájaros no tienen tarjeta. Pulsa <b>Más información</b> y luego <b>Ejecutar de todas formas</b>. Descárgalos siempre desde aquí o desde <a href='https://github.com/gz-tools'>nuestro GitHub</a>, y así sabes que son los de verdad.",
    },
    { q: "¿Gratis, gratis? ¿Dónde está el truco?", a: "No hay truco. Ni versión «premium», ni prueba de 7 días, ni anuncios." },
    {
      q: "¿Me espiáis?",
      a: "No. No tenemos servidores ni recogemos nada sobre ti. Los tres miran en GitHub si hay versión nueva, y poco más: GZ Downloader se conecta además a la web del vídeo (y a SponsorBlock, si le pides que quite los patrocinios).",
    },
    {
      q: "¿Y si el alimoche se come algo que quería?",
      a: "Lo que borras al explorar el disco, los archivos repetidos y los restos de programas van a la <b>Papelera</b>, así que puedes recuperarlos. Las cachés y los temporales sí se borran para siempre, pero nadie los ha echado nunca de menos.",
    },
    {
      q: "GZ Drop no encuentra mi otro aparato",
      a: "Casi siempre es por una de estas: no están en el mismo wifi, uno de los dos tiene la app cerrada o estáis en una red de invitados, que no deja que los aparatos se vean. Si Windows pregunta por el firewall, permite las redes privadas.",
    },
    { q: "¿Y para Mac o iPhone?", a: "De momento no. Ningún pájaro ha llegado volando tan lejos." },
    {
      q: "Algo falla, o tengo una idea buenísima",
      a: "Queremos oír las dos cosas. Tienes los enlaces de cada app al final de la página. No hace falta saber de informática: con «hice esto y pasó esto otro» nos vale.",
    },
  ],
};

const en: typeof es = {
  local: "en-GB",
  og: "en_GB",
  inicio: "GZ Tools, home",
  saltar: "Skip to content",
  otroIdioma: { codigo: "ES", nombre: "Español", etiqueta: "Leer esta página en español" },
  saludar: (pajaro, app) => `Say hello to ${pajaro.toLowerCase()} from ${app}`,
  menudos: "Odd birds.",
  lema: "Small, free programs with plenty of feathers.",
  pie: "Footer",
  falla: (app) => `Something's wrong with ${app}`,
  github: "GZ Tools on GitHub",
  autor: "These birds are fed by",
  legal: "No cookies here. Not even the edible kind: the vulture finished them.",
  tituloPortada: "GZ Tools · Odd birds",
  descripcion:
    "Small, free programs with plenty of feathers: GZ Downloader saves videos and music, GZ Drop moves things from your phone to your PC and GZ Clean gobbles up what your disk doesn't need.",
  conocelos: "Meet them",
  hola: "Come on in, there's room in the nest",
  hola1:
    "We make programs for those silly little jobs that always end in “wait, how did I do this last time?”. Each one does <b>a single thing</b>, does it well, and has a bird that takes it very seriously.",
  hola2:
    "They cost nothing, carry no ads and never ask you to sign up. The bird doesn't want your email either. It wouldn't know what to do with it.",
  descargarGratis: "Download for free",
  verQueHace: "See what it does",
  para: (s) => `For ${lista(s, "and")}`,
  huevo: "Tap the egg",
  frasesHuevo: ["Hey! I'm sleeping.", "Not yet.", "Not yet. I repeat: not yet.", "Careful, it's cracking.", "It's cracking! It's cracking!", "Hello! Hello!", "OK, you saw me.", "Shall I repeat that? OK, you saw me.", "No, I don't fit back in.", "When am I coming out? When am I coming out?", "Soon. Soon."],
  quedan: "Some eggs haven't hatched yet",
  quedan1: "Something's moving in there. Drop by now and then. Or give it a few little taps and see what happens.",
  version: (v, fecha) => `Version ${v}, ${fecha}.`,
  gratis: "Free.",
  asiDeFacil: "It's this easy",
  sabeHacer: "What it can do",
  cualBajo: "So which one do I get?",
  buscaSistema: "Find your system and you're set.",
  cualTuya: "Which one do you get? <b>This one.</b>",
  haElegido: (pajaro) => `${pajaro} checked what device you have and picked the right one. That's all it looked at, bird's honour.`,
  cualNinguna: "Nothing for your device. Yet.",
  tanLejos: "No bird has flown that far. If it's for another one, pick it here and you're set.",
  descargar: "Download",
  otrasDescargas: "Other downloads",
  dramatico: "Is Windows being dramatic about installing it? That's normal: press <b>More info</b> and then <b>Run anyway</b>.",
  todosArchivos: "All the files in this version",
  irDescargas: "Go to downloads",
  otras: "The other apps",
  descargarPara: "Download for ",
  tipos: {
    instalador: ["Windows 10 and 11", "Installer, the usual choice"],
    portable: ["Windows, no install", "Portable: just open it"],
    deb: ["Ubuntu, Debian or Mint", ".deb package"],
    rpm: ["Fedora or openSUSE", ".rpm package"],
    appimage: ["Any other Linux", "AppImage, works on all of them"],
    apk: ["Android", ".apk file"],
  },
  titulo404: "This isn't in the nest · GZ Tools",
  desc404: "This page doesn't exist.",
  nada: "Nothing here",
  nada1: "The swallow has flown round three times and can't find this page. The vulture swears it wasn't him.",
  volver: "Back to the nest",
  preguntan: "What everybody asks",
  preguntas: [
    {
      q: "Windows showed me a scary blue screen",
      a: "Don't panic. It's the “Windows protected your PC” notice, and it appears with programs that haven't paid for a digital signature. Birds don't have credit cards. Press <b>More info</b> and then <b>Run anyway</b>. Always download them from here or from <a href='https://github.com/gz-tools'>our GitHub</a>, so you know they're the real ones.",
    },
    { q: "Free as in free? What's the catch?", a: "There's no catch. No “premium” version, no 7-day trial, no ads." },
    {
      q: "Are you spying on me?",
      a: "No. We have no servers and collect nothing about you. All three check GitHub for new versions, and that's about it: GZ Downloader also connects to the video's website (and to SponsorBlock, if you ask it to remove sponsors).",
    },
    {
      q: "What if the vulture eats something I wanted?",
      a: "What you delete while exploring the disk, duplicate files and program leftovers go to the <b>Recycle Bin</b>, so you can get them back. Caches and temporary files are deleted for good, but nobody has ever missed them.",
    },
    {
      q: "GZ Drop can't find my other device",
      a: "It's almost always one of these: they're not on the same wifi, the app is closed on one of them, or you're on a guest network, which stops devices from seeing each other. If Windows asks about the firewall, allow private networks.",
    },
    {
      q: "Are the apps in English too?",
      a: "All three are. They follow your computer's language, and you can change it in the settings.",
    },
    { q: "What about Mac or iPhone?", a: "Not yet. No bird has flown that far." },
    {
      q: "Something's broken, or I have a brilliant idea",
      a: "We want to hear both. The links for each app are at the bottom of the page. You don't need to be technical: “I did this and that happened” is plenty.",
    },
  ],
};

export const textos = (idioma: Idioma) => (idioma === "en" ? en : es);
