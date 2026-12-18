# La voz de Dato

Dato habla desde que el visitante lo abre. Cada respuesta tiene una grabación en esta carpeta, con el mismo
nombre que su tema en `asistente.js`. Así suena igual en cualquier teléfono o computador: no depende de las
voces que traiga cada equipo.

- Voz: masculina, español latinoamericano, tono sobrio.
- Origen: voz sintética de código abierto Kokoro (voz `em_alex`), con licencia Apache 2.0, que permite el uso
  comercial. Se generó una sola vez, sin conexión; la página no llama a ningún servicio de voz.
- Formato: MP3 mono, 24 kHz, 48 kbps. Las 17 grabaciones pesan 1,4 MB en total y cada una se descarga solo
  cuando hace falta.

## Qué pasa si falta una grabación

La página revisa al cargar si existe `bienvenida.mp3`. Si no existe, o si una grabación no carga, Dato lee el
texto con la voz del equipo del visitante (y ahí escoge una masculina cuando el equipo la trae). Por eso se
puede cambiar un texto antes de tener su grabación nueva, pero mientras tanto esa respuesta sonará distinta.

## Cómo cambiar o regrabar una respuesta

1. Cambia el `texto` del tema en `asistente.js`.
2. Graba de nuevo el archivo con el mismo nombre. Puede ser con esta misma voz sintética o con una persona:
   la página solo necesita un MP3 con ese nombre.
3. Sube en `asistente.js` el número de `EDICION` (está junto a `GRABACIONES`) para que los navegadores
   descarguen la grabación nueva en lugar de la que tienen guardada.

## Guiones

Lo que dice cada archivo. Las cifras y las siglas van escritas como se pronuncian.

| Archivo | Segundos | Lo que dice |
|---|---|---|
| `bienvenida.mp3` | 7,8 | Hola, soy Dato. Te cuento qué hace Data Tools y te llevo a la parte de la página que te interese. Toca una pregunta o escribe la tuya. |
| `hace.mp3` | 18,33 | Construimos y operamos la tecnología detrás de los trámites de tránsito: registro de automotores y conductores, comparendos y cobro. También operamos tecnología siete por veinticuatro, gestión documental, procesos de negocio y software de salud. Lo hacemos desde mil novecientos noventa y siete. |
| `productos.mp3` | 15,08 | Son nuestras dos plataformas. Circulemos opera los trámites de automotores y conductores, el transporte público y el proceso contravencional. CiDi lleva infractores, cartera y cobro coactivo. Se entregan en la nube o instaladas en la entidad. |
| `integracion.mp3` | 14,98 | Sí. Circulemos opera integrado con el RUNT para los trámites de automotores y conductores, y CiDi con el SIMIT para el proceso contravencional. También se conectan con pasarelas de pago y bancos, y las integraciones se actualizan cuando cambia la norma. |
| `operacion.mp3` | 12,94 | Las dos cosas. Podemos entregar solo el software o asumir también la operación: puntos de atención, mesa de servicios, gestión documental, cartera y monitoreo siete por veinticuatro. Cada entidad escoge el alcance. |
| `seguridad.mp3` | 15,34 | Un centro de operaciones vigila las plataformas día y noche, con respaldos, planes de continuidad, acceso por rol y trazabilidad de cada actuación. El sistema de gestión de seguridad de la información está certificado en ISO veintisiete mil uno. |
| `certificaciones.mp3` | 14,23 | Estamos certificados en ISO veintisiete mil uno, de seguridad de la información, y en ISO nueve mil uno, de gestión de calidad. Y vamos encaminados a ISO cuarenta y dos mil uno, la norma de gobernanza de la inteligencia artificial. |
| `dato.mp3` | 17,49 | Soy Dato, el asistente de Data Tools y la cara de nuestra línea de inteligencia artificial: lectura de documentos, asistentes para ciudadanos y funcionarios, agentes que ejecutan tareas y automatización. En esta página respondo preguntas frecuentes con textos preparados por el equipo. |
| `clientes.mp3` | 20,92 | Trabajamos con organismos de tránsito como la Secretaría de Transporte y Movilidad de Cundinamarca, la Secretaría Distrital de Movilidad de Bogotá, el Departamento Administrativo de Tránsito y Transporte de Cartagena, la Secretaría de Tránsito de Chía y la Municipalidad Provincial del Callao, en Perú. En Ecuador operamos con filial propia en Guayaquil. |
| `sectores.mp3` | 16,58 | Además de tránsito operamos software de salud para clínicas, empresas sociales del Estado, IPS y secretarías de salud. También hacemos gestión documental bajo los lineamientos del Archivo General de la Nación y procesos de negocio como contabilidad, tesorería y nómina. |
| `caso.mp3` | 14,18 | Uno reciente: migramos los datos de un organismo de tránsito departamental a la plataforma nueva mientras sus sedes seguían atendiendo. Fueron quince coma cero siete millones de registros, diez sedes y cero días de interrupción del servicio. |
| `empezar.mp3` | 18,26 | Con una conversación de diagnóstico. Entendemos el proceso, los sistemas actuales y las metas, y con eso preparamos una propuesta con alcance, plan y compromisos de servicio; ahí se define el precio. El primer paso es llamar al PBX, seis cero uno, dos cuarenta y cuatro, diecinueve, veintinueve. |
| `ubicacion.mp3` | 7,16 | Estamos en la avenida de las Américas, número treinta y uno veinte, en Bogotá. Ahí funcionan la sede y el centro de datos. |
| `tramite.mp3` | 11,85 | Desde aquí no puedo consultar ni pagar comparendos, licencias o trámites. Eso se hace con el organismo de tránsito de tu ciudad. Data Tools construye y opera los sistemas que usan esas entidades. |
| `saludo.mp3` | 5,24 | Hola. Pregúntame por nuestras plataformas, por la operación o por cómo empezar un proyecto. |
| `gracias.mp3` | 5,52 | Con gusto. Si quieres ver todo el recorrido, la ruta de un trámite lo muestra parada por parada. |
| `no-se.mp3` | 14,76 | Esa no la tengo en mi lista todavía. Te puedo contar de nuestras plataformas, de la operación o de cómo empezar un proyecto. Y si prefieres hablar con una persona, el PBX es el seis cero uno, dos cuarenta y cuatro, diecinueve, veintinueve. |

`bienvenida.mp3` es el saludo al abrir el asistente y `no-se.mp3` es la respuesta cuando Dato no encuentra el tema.
