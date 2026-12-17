# Sitio web de Data Tools S.A.S (vista previa)

Esta carpeta contiene la versión nueva del sitio web de Data Tools. Es un sitio estático: no necesita
compilación ni servidor de aplicaciones. Lo que está en la carpeta es exactamente lo que se publica.

Mientras el sitio está en construcción se publica con GitHub Pages en:

https://carzap79.github.io/tarjeta-digital/sitio/

## Archivos

| Archivo        | Contenido                                                                                   |
|----------------|---------------------------------------------------------------------------------------------|
| `index.html`   | La página completa: textos, secciones y enlaces                                              |
| `estilos.css`  | Colores, tipografía, cuadrícula y componentes                                                |
| `recortes.css` | Contorno de cada sticker de Dato (lo recorta por el borde blanco y lo encuadra en su caja)   |
| `guion.js`     | Menú en pantallas pequeñas y recorrido de la ruta del trámite                                |

## De dónde salen las imágenes y las tipografías

- **Dato**: las 15 imágenes originales están publicadas en `web-datatools.pages.dev/assets/img/dato/` y el sitio
  las toma de allí. Si esa página se da de baja, los stickers dejan de verse en este sitio.
- **Logo**: `logo-circulo.png`, que ya está en la raíz de este repositorio.
- **Tipografías**: Overpass, Overpass Mono y Architects Daughter, servidas por Google Fonts.

Para que el sitio no dependa de la otra página, basta con subir las imágenes de Dato a una carpeta `img/`
dentro de `sitio/` (en GitHub: **Add file → Upload files**) y cambiar en `index.html` el comienzo de cada ruta
`https://web-datatools.pages.dev/assets/img/dato/` por `img/`. Los nombres de archivo y los recortes no cambian.

## Cómo cambiar los textos

Todos los textos están en `index.html`, en español y sin plantillas. Cada sección empieza con un
comentario que dice qué es (portada, entidades, ruta del trámite, productos, caso, Dato, otras operaciones,
respaldo, preguntas, contacto). Basta con editar el texto entre las etiquetas y guardar; GitHub Pages publica
el cambio en uno o dos minutos.

## Antes de pasar al dominio definitivo

1. Quitar la línea `<meta name="robots" content="noindex">` de `index.html` para que los buscadores indexen el sitio.
2. Quitar el aviso «Vista previa» del pie de página.
3. Confirmar las cifras y los clientes que aparecen con nombre.
4. Definir el correo o el formulario de contacto.
5. Subir las imágenes de Dato y el logo a la carpeta del sitio, como se explica arriba.
6. Copiar la carpeta al servicio de publicación definitivo (por ejemplo Cloudflare Pages) y apuntar `www.datatools.com.co`.

## Origen del contenido

Los textos de servicios, productos, valores, trayectoria y datos de contacto se tomaron del sitio oficial
www.datatools.com.co y de las tarjetas digitales del equipo que están en este mismo repositorio.
