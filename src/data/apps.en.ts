// Las apps en inglés: solo los textos. Lo demás (colores, capturas, repositorio) sale de apps.ts.
import type { Textos } from "./apps";

export const EN: Record<string, Textos> = {
  "gz-downloader": {
    pajaroNombre: "The magpie",
    resumen: "Carries videos and music back to the nest.",
    lema: "Sees something shiny, takes it home.",
    intro:
      "Copy a video's link, paste it and it's yours: for the train, for the plane, or for your grandparents' village, where wifi is just a legend.",
    frases: ["Mine!", "Is that shiny?", "I'll take it.", "It wasn't me."],
    alt: [
      "GZ Downloader just opened: the magpie asks “What are we grabbing today?”",
      "The magpie flies back to the nest with something shiny in its beak. There are already videos and songs in there, in MP4 and MP3",
    ],
    pasos: [
      { titulo: "Copy the link", texto: "Of a video, a playlist or a whole channel." },
      { titulo: "Paste it", texto: "Ctrl+V, anywhere in the window. No aiming required." },
      { titulo: "Hit Download", texto: "And go get a coffee. A short one, it won't take long." },
    ],
    funciones: [
      { titulo: "Video, or just the music", texto: "You pick format and quality. Not sure? Leave it as it is and you'll be fine." },
      { titulo: "Whole playlists and channels", texto: "In one sitting. You can follow them to hear about new stuff." },
      { titulo: "Goodbye, “this video is sponsored by…”", texto: "Turn it on and it skips those bits." },
      { titulo: "Pause and carry on", texto: "Whenever it suits you. The magpie will wait." },
      { titulo: "A button in your browser", texto: "Download with GZ, in Chrome and Edge. For those who consider copy and paste a sport." },
      { titulo: "Updates itself", texto: "It tells you when there's a new version and catches up." },
    ],
    aviso:
      "Magpies are known thieves, but you're not: use it with content that's yours, free to use, or that you have permission to download.",
  },
  "gz-drop": {
    pajaroNombre: "The swallow",
    resumen: "Flies things from your phone to your PC.",
    lema: "A courier. Punctual, and no fees.",
    intro:
      "Still sending photos to yourself on WhatsApp? It's fine, we've all done it. Open GZ Drop on your phone and your computer, pick what to send and the swallow does the rest.",
    frases: ["On my way!", "Where do I sign?", "Delivered.", "No tip, thanks."],
    alt: [
      "GZ Drop just opened: the swallow says “Looking for your devices…”",
      "GZ Drop on a phone: if a transfer is cut off, it shows what's missing and carries on from there",
    ],
    pasos: [
      { titulo: "Open it on both", texto: "On your phone and your computer, both on the same wifi." },
      { titulo: "Pick what to send", texto: "Photos, videos, a folder, or that text you were about to copy by hand." },
      { titulo: "Tap who it's for", texto: "Done. The swallow is already on its way back." },
    ],
    funciones: [
      { titulo: "Phone to PC, and back", texto: "And from one PC to another. Windows, Android and Linux get along without arguing." },
      { titulo: "Whole folders", texto: "All 3,000 holiday photos too, including the 40 identical ones of the sunset." },
      { titulo: "If it's cut off, it picks up where it was", texto: "No starting from scratch, and no swearing." },
      { titulo: "Everything stays at home", texto: "Files go straight from one device to the other, with no detour through the internet." },
      { titulo: "The other person doesn't have the app?", texto: "Show them a QR code and they can download it from their browser." },
      { titulo: "Gets on well with LocalSend", texto: "In case someone at home already uses it and doesn't fancy moving." },
    ],
  },
  "gz-clean": {
    pajaroNombre: "The vulture",
    resumen: "Gobbles up what your disk doesn't need.",
    lema: "A vulture, yes, but one of the good ones.",
    intro:
      "Your disk is full and you swear you haven't saved a thing. The vulture circles over it, shows you who's hogging the space and eats the leftovers. It's the job, and it's a job with snacks.",
    frases: ["Yum.", "Are you going to eat that?", "Smells like cache.", "Saving room for dessert."],
    alt: [
      "GZ Clean just opened: the vulture asks “Which drive shall I sniff?”",
      "GZ Clean shows what fills the disk as coloured rings, and asks “What shall I eat?”",
    ],
    pasos: [
      { titulo: "Choose a drive", texto: "Or a single folder, if you already have a suspect." },
      { titulo: "See who's hogging it", texto: "You get a colourful doughnut. The biggest slice is usually the culprit." },
      { titulo: "Feed the bird", texto: "You decide what goes. The vulture is delighted." },
    ],
    funciones: [
      { titulo: "See what fills your disk", texto: "In a doughnut you explore with the mouse. Zero calories: this one slims." },
      { titulo: "Clean out the useless stuff", texto: "Temporary files, caches, update leftovers. Your personal folders and passwords aren't touched." },
      { titulo: "Uninstall for good", texto: "It finds what programs leave lying around when they go, and shows you before deleting anything." },
      { titulo: "Find duplicate files", texto: "Yes, “final_essay(2).docx”, we're looking at you." },
      { titulo: "Decide what opens at startup", texto: "So your PC stops taking as long as a coffee." },
      { titulo: "Almost everything can be undone", texto: "What you delete while exploring the disk, and duplicates, go to the Recycle Bin. Caches don't, but nobody has ever missed them." },
    ],
  },
};
