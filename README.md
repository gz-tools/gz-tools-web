# gz-tools · web

La web de la bandada: una portada con todas las apps y una página por app, cada una con sus colores y su pájaro.
Hecha con [Astro](https://astro.build), totalmente estática: el HTML ya sale hecho y con el CSS dentro.
En el navegador solo se ejecutan dos scripts pequeños: el que marca la descarga para tu sistema y el que precarga una página al pasar el ratón por su enlace.

## Usarla

```sh
npm install
npm run dev       # http://localhost:4321, se recarga al guardar
npm run build     # genera dist/
npm run preview   # sirve dist/ tal cual quedará publicada
```

Al compilar, la web pregunta a GitHub por la última versión de cada app y pone sus enlaces de descarga directos.
Si no hay red, enlaza a la página de versiones. Con `GITHUB_TOKEN` en el entorno no hay límite de peticiones.
Por eso conviene **volver a compilar cuando publiques una versión nueva**.

## Dónde está cada cosa

| Archivo | Qué es |
| --- | --- |
| `src/data/apps.ts` | Textos, colores, sistemas y funciones de cada app. **Para añadir una app, añade una entrada aquí.** |
| `src/lib/plumaje.ts` | El dibujo de cada pájaro (sale de los iconos aprobados). Una app nueva necesita aquí su pájaro. |
| `src/lib/aves.ts` | Convierte el plumaje en SVG con párpado, para que parpadee. |
| `src/lib/versiones.ts` | Lee la última versión de GitHub al compilar. |
| `src/pages/index.astro` | Portada. |
| `src/pages/[app].astro` | Plantilla de la página de cada app. |
| `src/layouts/Base.astro` | Estilos comunes, letra (Gabarito) y animaciones. |
| `public/capturas/` | Capturas de las apps. |

## Publicarla

Está publicada en Cloudflare Pages (https://tools.gontzi.dev), que la vuelve a compilar con cada push a `main`. El dominio está en `site`, dentro de `astro.config.mjs`.
