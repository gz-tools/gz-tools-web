# GZ Tools · web

La web de la bandada: una portada con todas las apps y una página por app, cada una con sus colores y su pájaro.
Hecha con [Astro](https://astro.build), totalmente estática: el HTML ya sale hecho y con el CSS dentro.
En el navegador solo se ejecutan cinco scripts pequeños: el que marca la descarga para tu sistema, el que da vida a los pájaros (miran al ratón y contestan si los tocas), el que comprueba cuál es la última versión, el que cambia de idioma sin recargar y el que precarga una página al pasar el ratón por su enlace.

## Usarla

```sh
npm install
npm run dev       # http://localhost:4321, se recarga al guardar
npm run build     # genera dist/
npm run preview   # sirve dist/ tal cual quedará publicada
```

Al compilar, la web pregunta a GitHub por la última versión de cada app y pone sus enlaces de descarga directos.
Si GitHub no contesta, usa la copia de `src/data/versiones.json`, que se actualiza sola al compilar. Con `GITHUB_TOKEN` en el entorno no hay límite de peticiones.
Si después publicas otra versión no hace falta tocar la web: al entrar en una app o ir a pulsar «Descargar», el navegador pregunta a GitHub cuál es la última y corrige los enlaces.

## Dónde está cada cosa

| Archivo | Qué es |
| --- | --- |
| `src/data/apps.ts` | Textos, frases del pájaro, colores, sistemas y funciones de cada app. **Para añadir una app, añade una entrada aquí.** |
| `src/data/apps.en.ts` | Los textos de cada app en inglés. |
| `src/i18n.ts` | El resto de textos de la web, en español y en inglés. |
| `src/lib/plumaje.ts` | El dibujo de cada pájaro posado. Una app nueva necesita aquí su pájaro. |
| `src/lib/aves.ts` | Convierte el plumaje en SVG con párpado, para que parpadee. |
| `src/lib/bandada.js` | Los pájaros en vuelo, los huevos, el nido y el rótulo «GZ TOOLS». Una app nueva necesita aquí su pájaro volando. |
| `src/lib/vida.js` | Ojos que siguen al puntero, respuestas y plumas. |
| `src/lib/idioma.js` | Cambia de idioma sin recargar la página. |
| `src/lib/versiones.ts` | Lee la última versión de GitHub al compilar. |
| `src/lib/ultima.js` | Comprueba en el navegador que la descarga sea la última versión. |
| `src/lib/tipos.js` | Qué archivos de cada versión se ofrecen y para qué sistema. |
| `src/pages/[...idioma]/index.astro` | Portada, en los dos idiomas (`/` y `/en/`). |
| `src/pages/[...idioma]/[app].astro` | Plantilla de la página de cada app. |
| `src/layouts/Base.astro` | Esqueleto común de las páginas. |
| `src/estilos.css` | Estilos comunes y animaciones. Sin movimiento si el sistema lo pide. |
| `public/capturas/` | Capturas de las apps. Las que están en inglés, en `en/`. |
| `herramientas/imagenes.mjs` | Genera las imágenes para compartir (`public/og/`) y la ilustración de GZ Downloader. |

## Publicarla

Está publicada en Cloudflare Pages (https://tools.gontzi.dev), que la vuelve a compilar con cada push a `main`. El dominio está en `site`, dentro de `astro.config.mjs`.
