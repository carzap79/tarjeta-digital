# Sitio web de Data Tools S.A.S, opción con Dato guía (vista previa)

Esta carpeta es una copia de `sitio/` con un asistente agregado: Dato responde preguntas frecuentes desde un
botón flotante. Sirve para comparar las dos opciones lado a lado.

- Opción sin asistente: https://carzap79.github.io/tarjeta-digital/sitio/
- Opción con Dato guía: https://carzap79.github.io/tarjeta-digital/sitio-dato/

## Qué cambia frente a `sitio/`

| Archivo         | Cambio                                                                                         |
|-----------------|------------------------------------------------------------------------------------------------|
| `asistente.js`  | Nuevo. El asistente completo: preguntas, respuestas, voz y cambio de sticker                    |
| `asistente.css` | Nuevo. Aspecto del botón y del panel                                                            |
| `voz/`          | Nuevo. Las grabaciones de la voz de Dato (una por respuesta) y sus guiones en `voz/guiones.md`  |
| `index.html`    | Carga los archivos nuevos, agrega anclas a tres secciones (`entidades`, `caso`, `otras`) y muestra las certificaciones ISO 9001:2015 e ISO/IEC 42001 (en camino) |
| `estilos.css`   | Igual al de `sitio/` más la nota «en camino» de la certificación ISO/IEC 42001                  |
| Los demás       | Iguales a los de `sitio/`                                                                       |

## Cómo funciona el asistente

No usa servidor ni inteligencia artificial. Las respuestas están escritas en `asistente.js`, en la lista `TEMAS`,
y Dato escoge la que mejor coincide con las palabras de la pregunta. Cuando no encuentra ninguna, lo dice y
remite al PBX. Las preguntas sobre trámites personales (pagar un comparendo, consultar una licencia) tienen una
respuesta propia que aclara que eso se hace con el organismo de tránsito.

Dato habla desde que el visitante lo abre: el saludo y cada respuesta suenan con una voz masculina grabada, la
misma en cualquier equipo. El botón «Voz» del panel la silencia, y esa elección dura lo que dure la visita. Los
navegadores no dejan sonar nada antes del primer toque, así que la voz arranca al tocar a Dato y no al cargar la
página. Si falta una grabación, lee el texto la voz del equipo del visitante. Los detalles están en
`voz/guiones.md`.

## Cómo editar las respuestas

Abre `asistente.js` y busca `TEMAS`. Cada tema tiene:

- `pregunta`: el texto del botón de pregunta sugerida.
- `claves`: palabras o frases que activan el tema, en minúsculas y sin tildes. Un asterisco al final acepta
  terminaciones: `opera*` reconoce «opera», «operan» y «operación».
- `texto`: lo que Dato responde. Si lo cambias, hay que volver a grabar su archivo en `voz/`.
- `voz` (opcional): cómo debe leerse en voz alta cuando el texto tiene direcciones o siglas.
- `ir` (opcional): la sección de la página a la que lleva el botón de la respuesta.
- `pose`: el sticker de Dato que acompaña la respuesta.
- `sigue`: las tres preguntas que se sugieren después.

## Para pasar a un asistente con inteligencia artificial

El panel puede quedarse igual. Lo que cambia es quién responde: en lugar de buscar en `TEMAS`, la función
`preguntar` enviaría la pregunta a un servicio propio de Data Tools y mostraría lo que este devuelva. Ese servicio
necesita una base de conocimiento aprobada, reglas de respuesta y aviso de tratamiento de datos.
