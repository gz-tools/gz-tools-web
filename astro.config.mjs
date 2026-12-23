// @ts-check
import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";

// Web estática: todo se genera al compilar y se sirve tal cual, sin JavaScript de frameworks.
export default defineConfig({
  site: "https://tools.gontzi.dev",
  trailingSlash: "always",
  integrations: [{
    name: "404-en-ingles",
    hooks: {
      // Cloudflare busca el 404.html de la carpeta: así lo que falte dentro de /en/ sale en inglés.
      "astro:build:done": ({ dir }) => copyFile(new URL("en/404/index.html", dir), new URL("en/404.html", dir)),
    },
  }],
  build: {
    // El CSS va dentro del HTML: una petición menos antes de pintar.
    inlineStylesheets: "always",
  },
  prefetch: {
    // Precarga las páginas de las apps al pasar el ratón por un enlace.
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});
