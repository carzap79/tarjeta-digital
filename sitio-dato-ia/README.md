# Sitio web de Data Tools S.A.S, opción con Dato asistente virtual (vista previa)

Copia de `sitio-dato/` con el asistente nuevo de Dato. Usa los mismos estilos, imágenes y guion de
`sitio-dato/` (los carga desde esa carpeta), así que solo trae lo que cambia:

| Archivo            | Qué es                                                                                     |
|--------------------|--------------------------------------------------------------------------------------------|
| `index.html`       | La página, igual a la de `sitio-dato/` pero con el asistente nuevo                         |
| `base-conocimiento.md` | Lo que sabe Dato: solo lo que el sitio publica                                          |
| `reglas-dato.md`   | Cómo responde Dato: no inventa datos, dice cuándo no sabe y remite al PBX                    |
| `asistente-ia.js`  | El asistente: botón «Pregúntale a Dato», conversación, voz, dictado y movimientos             |
| `asistente-ia.css` | Lo que se suma a `sitio-dato/asistente.css`: botón de dictado y movimientos de Dato           |

## Qué hace Dato en GitHub Pages

GitHub Pages solo publica páginas, sin servidor. Por eso aquí Dato:

- responde con los textos preparados del sitio, escogidos por palabras clave (los mismos de `sitio-dato/`);
- habla con la voz del equipo del visitante, prefiriendo voces naturales masculinas si el equipo las tiene;
- respira, se mueve al hablar, salta al cambiar de postura y el de la portada sigue el cursor.

La conversación con un modelo de lenguaje, la voz natural y el dictado necesitan un servicio propio de Data Tools
con la clave del modelo (por ejemplo una función en Cloudflare Workers o en Huawei Cloud FunctionGraph). Cuando ese
servicio exista, se publica en la página como `window.DatoServicio` con tres funciones (`use('sample')`,
`use('dictation')` y `use('tts')`); `asistente-ia.js` lo detecta, carga las reglas y la base, y Dato pasa a conversar.
Lo demás del asistente queda igual.

## Cómo cambiar lo que sabe Dato

La base de conocimiento está en `base-conocimiento.md` y las reglas de respuesta en `reglas-dato.md`. La base solo
debe contener lo que Data Tools tiene publicado; Dato no responde nada que no esté ahí. Los textos preparados que usa
sin servicio están en `asistente-ia.js`, en `TEMAS`.
