# Sitio web de Data Tools S.A.S (vista previa)

Esta carpeta contiene la versión nueva del sitio web de Data Tools. Es un sitio estático: no necesita
compilación ni servidor de aplicaciones. Lo que está en la carpeta es exactamente lo que se publica.

Mientras el sitio está en construcción se publica con GitHub Pages en:

https://carzap79.github.io/tarjeta-digital/sitio/

## Archivos

| Archivo            | Contenido                                                                 |
|--------------------|---------------------------------------------------------------------------|
| `index.html`       | La página completa: textos, secciones y enlaces                            |
| `estilos.css`      | Colores, tipografía, cuadrícula y componentes                              |
| `guion.js`         | Menú en pantallas pequeñas y recorrido de la ruta del trámite              |
| `fuentes-1.css`    | Tipografía Overpass (títulos y texto), incluida dentro del archivo         |
| `fuentes-2.css`    | Tipografías Overpass Mono (placas y datos) y Architects Daughter (notas)   |
| `img/`             | Logo oficial y stickers de Dato (la imagen de portada va en dos mitades: `dato-saluda-a.svg` y `dato-saluda-b.svg`) |

## Cómo cambiar los textos

Todos los textos están en `index.html`, en español y sin plantillas. Cada sección empieza con un
comentario que dice qué es (portada, ruta del trámite, productos, Dato, respaldo, preguntas, contacto).
Basta con editar el texto entre las etiquetas y guardar; GitHub Pages publica el cambio en uno o dos minutos.

## Imágenes

Las imágenes de Dato y el logo están guardadas como archivos `.svg` que llevan la imagen dentro.
Se hizo así para poder subirlas como texto. Si más adelante se quiere reemplazar una imagen, se puede
subir un `.png` o `.webp` normal a la carpeta `img/` y cambiar la ruta en `index.html`.

## Antes de pasar al dominio definitivo

1. Quitar la línea `<meta name="robots" content="noindex">` de `index.html` para que los buscadores indexen el sitio.
2. Quitar el aviso «Vista previa» del pie de página.
3. Confirmar las cifras y los clientes que aparecen con nombre.
4. Definir el correo o el formulario de contacto.
5. Copiar la carpeta al servicio de publicación definitivo (por ejemplo Cloudflare Pages) y apuntar `www.datatools.com.co`.

## Origen del contenido

Los textos de servicios, productos, valores, trayectoria y datos de contacto se tomaron del sitio oficial
www.datatools.com.co y de las tarjetas digitales del equipo que están en este mismo repositorio.
