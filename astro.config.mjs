// @ts-check
import { defineConfig } from "astro/config";

// Web estática: todo se genera al compilar y se sirve tal cual, sin JavaScript de frameworks.
export default defineConfig({
  site: "https://tools.gontzi.dev",
  trailingSlash: "always",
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
