# emilcestrucchi.com.ar

Sitio de Emilce Strucchi. Es un sitio estático armado con [Eleventy](https://www.11ty.dev/), publicado en GitHub Pages y editable desde [Pages CMS](https://app.pagescms.org).

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Libros (uno por archivo) | `src/libros/*.md` |
| Artículos | `src/articulos/*.md` |
| Taller, coaching, contacto, sobre mí | `src/paginas/*.md` |
| Parte de arriba del inicio | `src/_data/inicio.json` |
| Testimonios | `src/_data/testimonios.json` |
| Mail, WhatsApp y redes | `src/_data/contacto.json` |
| GTM, Meta Pixel, clave de Web3Forms, URL | `src/_data/config.json` (no aparece en el panel) |
| Plantillas | `src/_includes/` |
| Estilos | `src/css/estilos.css` |
| Formulario, menú y medición | `src/js/sitio.js` |
| Qué se puede editar desde el panel | `.pages.yml` |
| Publicación automática | `.github/workflows/publicar.yml` |

Las URLs son las mismas que tenía el sitio viejo (`/moiko.html`, `/emilce.html`, etc.). Un libro o artículo nuevo toma la URL del nombre de su archivo.

## Medición

- GTM `GTM-KSJVNNW` en todas las páginas.
- Meta Pixel con `PageView` y `Contact` al hacer clic en mail, WhatsApp o en el enlace al formulario, igual que antes.
- Eventos en el `dataLayer`:
  - `contacto_enviado`: el formulario se envió bien. Incluye `formulario_motivo`, `formulario_libro` y `formulario_pagina`.
  - `contacto_error`: falló el envío.
  - `clic_contacto`: clic en mail, WhatsApp, enlace al formulario o compra en la editorial. Incluye `metodo_contacto` y `enlace`.

Se quitó el gtag de Universal Analytics (`UA-56245806-1`), que dejó de funcionar en 2024.

## Trabajar en tu compu

```bash
npm install
npm start        # http://localhost:8080
npm run build    # arma el sitio en _site/
```
