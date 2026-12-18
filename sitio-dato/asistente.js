/* Data Tools S.A.S · Dato guía
   Asistente de preguntas frecuentes. No usa servidor ni inteligencia artificial:
   las respuestas están escritas aquí, en TEMAS, y Dato escoge la que mejor
   coincide con las palabras de la pregunta.

   Para cambiar una respuesta, edita su «texto».
   Para que reconozca la pregunta con otras palabras, agrega «claves»
   (en minúsculas y sin tildes; un asterisco al final acepta terminaciones: opera* = opera, operan, operación).
   «factor» resta un poco de peso a los temas generales para que, en un empate, gane el más específico.

   Dato habla desde que lo abren. Cada respuesta tiene su grabación en voz/<clave>.mp3 (voz masculina,
   español latino). Si cambias un «texto», hay que volver a grabar ese archivo; mientras tanto, o si la
   grabación no carga, lo lee la voz del equipo del visitante. Ver voz/guiones.md. */
(function () {
  'use strict';

  var FOTOS = 'https://web-datatools.pages.dev/assets/img/dato/WhatsApp%20Image%202026-07-13%20at%20';
  var POSES = {
    saluda: '09.32.21%20(2)', idea: '09.32.21%20(1)', duda: '09.32.20%20(5)', portatil: '09.32.20%20(4)',
    conexion: '09.32.19%20(1)', optimiza: '09.32.19%20(4)', tablero: '09.32.21', corazon: '09.32.20%20(2)',
    cohete: '09.32.19%20(2)', celebra: '09.32.20%20(3)', decide: '09.32.19%20(3)', analiza: '09.32.20%20(1)'
  };
  var CONMUTADOR = '601 244 19 29';
  var MARCAR = 'tel:+57' + CONMUTADOR.replace(/\s/g, '');

  /* ------------------------------------------------------------ respuestas */
  var TEMAS = {
    hace: {
      pregunta: '¿Qué hace Data Tools?',
      claves: ['que hace*', 'que hacen', 'a que se dedica*', 'servicios', 'data tools', 'datatools', 'quienes son', 'empresa', 'que ofrecen', 'soluciones'],
      factor: 0.9,
      pose: 'saluda',
      texto: 'Construimos y operamos la tecnología detrás de los trámites de tránsito: registro de automotores y conductores, comparendos y cobro. También operamos tecnología 7×24, gestión documental, procesos de negocio y software de salud. Lo hacemos desde 1997.',
      ir: ['#ruta', 'Ver la ruta de un trámite'],
      sigue: ['productos', 'operacion', 'empezar']
    },
    productos: {
      pregunta: '¿Qué son Circulemos y CiDi?',
      claves: ['circulemos', 'cidi', 'producto*', 'plataforma*', 'software', 'sistema*', 'modulo*', 'comparendo*', 'infractor*', 'cartera', 'cobro*', 'licencia*', 'registro*', 'tramite*'],
      factor: 0.95,
      pose: 'portatil',
      texto: 'Son nuestras dos plataformas. Circulemos opera los trámites de automotores y conductores, el transporte público y el proceso contravencional. CiDi lleva infractores, cartera y cobro coactivo. Se entregan en la nube o instaladas en la entidad.',
      ir: ['#productos', 'Ver las fichas de producto'],
      sigue: ['integracion', 'operacion', 'caso']
    },
    integracion: {
      pregunta: '¿Se integran con RUNT y SIMIT?',
      claves: ['runt', 'simit', 'integra*', 'conecta*', 'pasarela*', 'banco*', 'pagos en linea', 'pago en linea'],
      pose: 'conexion',
      texto: 'Sí. Circulemos opera integrado con el RUNT para los trámites de automotores y conductores, y CiDi con el SIMIT para el proceso contravencional. También se conectan con pasarelas de pago y bancos, y las integraciones se actualizan cuando cambia la norma.',
      ir: ['#productos', 'Ver las integraciones'],
      sigue: ['productos', 'seguridad', 'empezar']
    },
    operacion: {
      pregunta: '¿Operan el servicio completo?',
      claves: ['opera*', 'terceriza*', 'servicio completo', 'solo software', 'solo el software', 'mesa de servicios', 'soporte', 'puntos de atencion', 'ventanilla*', 'bpo', 'ito'],
      pose: 'optimiza',
      texto: 'Las dos cosas. Podemos entregar solo el software o asumir también la operación: puntos de atención, mesa de servicios, gestión documental, cartera y monitoreo 7×24. Cada entidad escoge el alcance.',
      ir: ['#ruta', 'Ver la ruta de un trámite'],
      sigue: ['seguridad', 'clientes', 'empezar']
    },
    seguridad: {
      pregunta: '¿Cómo cuidan la seguridad?',
      claves: ['segur*', 'disponib*', 'datos personales', 'habeas data', 'continuidad', 'respaldo*', 'centro de datos', 'nube', 'caida*', 'se cae'],
      pose: 'analiza',
      texto: 'Un centro de operaciones vigila las plataformas día y noche, con respaldos, planes de continuidad, acceso por rol y trazabilidad de cada actuación. El sistema de gestión de seguridad de la información está certificado en ISO/IEC 27001:2022.',
      ir: ['#respaldo', 'Ver lo que nos respalda'],
      sigue: ['certificaciones', 'operacion', 'empezar']
    },
    certificaciones: {
      pregunta: '¿Qué certificaciones tienen?',
      claves: ['certifica*', 'iso', '27001', '9001', '42001', 'calidad', 'norma iso', 'normas iso', 'gobernanza', 'gobierno de la ia', 'sello*', 'acredita*'],
      prioridad: 0.5,
      pose: 'celebra',
      texto: 'Estamos certificados en ISO/IEC 27001:2022, de seguridad de la información, y en ISO 9001:2015, de gestión de calidad. Y vamos encaminados a ISO/IEC 42001, la norma de gobernanza de la inteligencia artificial.',
      ir: ['#respaldo', 'Ver lo que nos respalda'],
      sigue: ['seguridad', 'dato', 'empezar']
    },
    dato: {
      pregunta: '¿Quién es Dato?',
      claves: ['dato', 'quien eres', 'que eres', 'como te llamas', 'tu nombre', 'robot', 'inteligencia artificial', 'ia', 'asistente*', 'que hace dato', 'que haces', 'que sabes hacer', 'eres una persona', 'eres humano'],
      pose: 'corazon',
      texto: 'Soy Dato, el asistente de Data Tools y la cara de nuestra línea de inteligencia artificial: lectura de documentos, asistentes para ciudadanos y funcionarios, agentes que ejecutan tareas y automatización. En esta página respondo preguntas frecuentes con textos preparados por el equipo.',
      ir: ['#dato', 'Ver qué hace Dato'],
      sigue: ['hace', 'productos', 'empezar']
    },
    clientes: {
      pregunta: '¿Con qué entidades trabajan?',
      claves: ['cliente*', 'entidad*', 'con quien trabajan', 'quienes confian', 'experiencia', 'trayectoria', 'cundinamarca', 'cartagena', 'chia', 'callao', 'peru', 'ecuador', 'guayaquil', 'filial*', 'referencia*', 'paises', 'pais'],
      pose: 'tablero',
      texto: 'Trabajamos con organismos de tránsito como la Secretaría de Transporte y Movilidad de Cundinamarca, la Secretaría Distrital de Movilidad de Bogotá, el Departamento Administrativo de Tránsito y Transporte de Cartagena, la Secretaría de Tránsito de Chía y la Municipalidad Provincial del Callao, en Perú. En Ecuador operamos con filial propia en Guayaquil.',
      ir: ['#entidades', 'Ver las entidades'],
      sigue: ['caso', 'sectores', 'empezar']
    },
    sectores: {
      pregunta: '¿En qué otros sectores trabajan?',
      claves: ['salud', 'clinica*', 'hospital*', 'ips', 'documental', 'archivo*', 'digitaliza*', 'nomina', 'contab*', 'tesoreria', 'sector*', 'otros servicios', 'historia clinica'],
      pose: 'idea',
      texto: 'Además de tránsito operamos software de salud para clínicas, empresas sociales del Estado, IPS y secretarías de salud. También hacemos gestión documental bajo los lineamientos del Archivo General de la Nación y procesos de negocio como contabilidad, tesorería y nómina.',
      ir: ['#otras', 'Ver otras operaciones'],
      sigue: ['clientes', 'operacion', 'empezar']
    },
    caso: {
      pregunta: '¿Tienen un caso para mostrar?',
      claves: ['caso*', 'migra*', 'ejemplo*', 'resultado*', 'cifra*', 'exito'],
      pose: 'celebra',
      texto: 'Uno reciente: migramos los datos de un organismo de tránsito departamental a la plataforma nueva mientras sus sedes seguían atendiendo. Fueron 15,07 millones de registros, 10 sedes y cero días de interrupción del servicio.',
      ir: ['#caso', 'Ver el caso'],
      sigue: ['productos', 'seguridad', 'empezar']
    },
    empezar: {
      pregunta: '¿Cómo empezamos?',
      claves: ['empez*', 'comenz*', 'iniciar un proyecto', 'cotiza*', 'propuesta', 'contrat*', 'contact*', 'hablar', 'asesor*', 'telefono', 'llamar', 'correo', 'email', 'precio*', 'costo*', 'cuanto vale', 'cuanto cuesta', 'tarifa*', 'demo', 'reunion', 'pbx', 'whatsapp'],
      pose: 'cohete',
      texto: 'Con una conversación de diagnóstico. Entendemos el proceso, los sistemas actuales y las metas, y con eso preparamos una propuesta con alcance, plan y compromisos de servicio; ahí se define el precio. El primer paso es llamar al PBX ' + CONMUTADOR + '.',
      ir: ['#contacto', 'Ir a contacto'],
      llamar: true,
      sigue: ['hace', 'productos', 'ubicacion']
    },
    ubicacion: {
      pregunta: '¿Dónde están?',
      claves: ['donde estan', 'donde quedan', 'donde queda', 'direccion', 'ubica*', 'oficina*', 'sede', 'como llegar', 'horario*'],
      pose: 'saluda',
      texto: 'Estamos en la Av. de las Américas No. 31-20, en Bogotá. Ahí funcionan la sede y el centro de datos. El PBX es ' + CONMUTADOR + '.',
      voz: 'Estamos en la avenida de las Américas, número treinta y uno veinte, en Bogotá. Ahí funcionan la sede y el centro de datos.',
      ir: ['#contacto', 'Ir a contacto'],
      llamar: true,
      sigue: ['empezar', 'hace', 'clientes']
    },
    tramite: {
      claves: ['mi comparendo', 'mis comparendos', 'un comparendo', 'pagar', 'multa', 'multas', 'fotomulta*', 'mi licencia', 'mi tramite', 'mi vehiculo', 'mi carro', 'mi moto', 'consultar comparendo*', 'consultar mi*', 'paz y salvo', 'impuesto*', 'me llego', 'me pusieron', 'debo'],
      prioridad: 6,
      pose: 'duda',
      texto: 'Desde aquí no puedo consultar ni pagar comparendos, licencias o trámites. Eso se hace con el organismo de tránsito de tu ciudad. Data Tools construye y opera los sistemas que usan esas entidades.',
      sigue: ['hace', 'clientes', 'dato']
    },
    saludo: {
      claves: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'que tal'],
      pose: 'saluda',
      texto: 'Hola. Pregúntame por nuestras plataformas, por la operación o por cómo empezar un proyecto.',
      sigue: ['hace', 'productos', 'empezar']
    },
    gracias: {
      claves: ['gracias', 'muchas gracias', 'chao', 'adios', 'hasta luego', 'perfecto', 'genial'],
      pose: 'corazon',
      texto: 'Con gusto. Si quieres ver todo el recorrido, la ruta de un trámite lo muestra parada por parada.',
      ir: ['#ruta', 'Ver la ruta de un trámite'],
      sigue: ['productos', 'caso', 'empezar']
    }
  };
  var INICIO = ['hace', 'productos', 'integracion', 'operacion', 'certificaciones', 'empezar'];
  var SALUDO = 'Hola, soy Dato. Te cuento qué hace Data Tools y te llevo a la parte de la página que te interese. Toca una pregunta o escribe la tuya.';
  var NO_SE = 'Esa no la tengo en mi lista todavía. Te puedo contar de nuestras plataformas, de la operación o de cómo empezar un proyecto. Y si prefieres hablar con una persona, el PBX es ' + CONMUTADOR + '.';

  /* ------------------------------------------------------------ utilidades */
  function el(etiqueta, atributos, hijos) {
    var e = document.createElement(etiqueta), k;
    for (k in (atributos || {})) {
      if (k === 'text') { e.textContent = atributos[k]; }
      else if (k === 'html') { e.innerHTML = atributos[k]; }
      else { e.setAttribute(k, atributos[k]); }
    }
    (hijos || []).forEach(function (h) { e.appendChild(h); });
    return e;
  }
  function foto(pose) { return FOTOS + POSES[pose] + '.jpeg'; }
  function sticker(pose, clase) {
    return el('span', { 'class': 'pg pg--' + pose + ' ' + clase }, [el('img', { src: foto(pose), alt: '', width: '1254', height: '1254' })]);
  }
  function limpiar(t) {
    return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Prepara las claves una sola vez */
  Object.keys(TEMAS).forEach(function (id) {
    TEMAS[id].reglas = TEMAS[id].claves.map(function (c) {
      var prefijo = c.charAt(c.length - 1) === '*';
      var base = limpiar(prefijo ? c.slice(0, -1) : c);
      var n = base.split(' ').length;
      return { base: base, prefijo: prefijo, peso: n * n };
    });
  });

  function buscarTema(pregunta) {
    var texto = limpiar(pregunta);
    if (!texto) { return null; }
    var relleno = ' ' + texto + ' ', mejor = null, puntaje = 0;
    Object.keys(TEMAS).forEach(function (id) {
      var t = TEMAS[id], suma = 0;
      t.reglas.forEach(function (r) {
        var hay = r.prefijo ? relleno.indexOf(' ' + r.base) !== -1 : relleno.indexOf(' ' + r.base + ' ') !== -1;
        if (hay) { suma += r.peso; }
      });
      if (suma > 0) { suma = suma * (t.factor || 1) + (t.prioridad || 0); }
      if (suma > puntaje) { puntaje = suma; mejor = id; }
    });
    return mejor;
  }

  /* ------------------------------------------------------------ interfaz */
  var ICONO_VOZ = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path class="as__v-si" d="M13 7.2c1 .8 1 4.8 0 5.6M15.3 5c2.2 2 2.2 8 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="as__v-no" d="M13 7.6l4.8 4.8M17.8 7.6L13 12.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  var nota = el('p', { 'class': 'nota as__nota', 'aria-hidden': 'true', html: '¿Dudas? Pregúntame.<svg class="trazo" viewBox="0 0 40 44"><path d="M6 4c14 6 22 18 22 34"/><path d="M18 28l10 10 8-12"/></svg>' });
  var lanzador = el('button', { 'class': 'as__lanzador', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'as-panel' }, [
    el('span', { 'class': 'as__lanzador-texto', text: 'Pregúntale a Dato' }),
    sticker('saluda', 'as__lanzador-dato')
  ]);
  var avatar = sticker('saluda', 'as__avatar');
  var botonVoz = el('button', { 'class': 'as__voz es-activa', type: 'button', 'aria-label': 'Silenciar la voz de Dato', html: ICONO_VOZ + '<span class="as__voz-texto">Voz</span><span class="as__ondas" aria-hidden="true"><i></i><i></i><i></i></span>' });
  var botonCerrar = el('button', { 'class': 'as__cerrar', type: 'button', 'aria-label': 'Cerrar el asistente', text: '×' });
  var charla = el('div', { 'class': 'as__charla', role: 'log', 'aria-live': 'polite', 'aria-label': 'Conversación con Dato' });
  var sugeridas = el('div', { 'class': 'as__sugeridas', 'aria-label': 'Preguntas sugeridas' });
  var entrada = el('input', { type: 'text', name: 'pregunta', autocomplete: 'off', maxlength: '160', placeholder: 'Escribe tu pregunta', 'aria-label': 'Escribe tu pregunta para Dato' });
  var formulario = el('form', { 'class': 'as__form' }, [entrada, el('button', { type: 'submit', text: 'Preguntar' })]);
  var panel = el('section', { 'class': 'as__panel', id: 'as-panel', role: 'dialog', 'aria-label': 'Dato, asistente de Data Tools', tabindex: '-1', hidden: '' }, [
    el('header', { 'class': 'as__cab' }, [
      avatar,
      el('div', { 'class': 'as__titulo' }, [el('strong', { text: 'Dato' }), el('span', { text: 'Respondo preguntas frecuentes' })]),
      botonVoz, botonCerrar
    ]),
    charla, formulario,
    el('p', { 'class': 'as__pie', text: 'Respuestas preparadas por el equipo de Data Tools.' })
  ]);
  var raiz = el('div', { 'class': 'as', id: 'asistente' }, [nota, lanzador, panel]);
  document.body.appendChild(raiz);

  var iniciado = false, ultimo = null, fallos = 0, espera = null;

  function ponerPose(pose) {
    avatar.className = 'pg pg--' + pose + ' as__avatar';
    avatar.firstChild.src = foto(pose);
  }
  function alFinal() { charla.scrollTop = charla.scrollHeight; }

  function mensajeMio(texto) {
    charla.appendChild(el('p', { 'class': 'as__msj as__msj--yo', text: texto }));
    alFinal();
  }
  /* «clave» es el nombre de la grabación de esa respuesta: voz/<clave>.mp3 */
  function mensajeDato(texto, tema, clave) {
    var caja = el('div', { 'class': 'as__msj as__msj--dato' }, [el('p', { text: texto })]);
    var acciones = [];
    if (tema && tema.ir) { acciones.push(el('a', { 'class': 'as__accion', href: tema.ir[0], text: tema.ir[1] })); }
    if (tema && tema.llamar) { acciones.push(el('a', { 'class': 'as__accion', href: MARCAR, text: 'Llamar al PBX' })); }
    if (acciones.length) { caja.appendChild(el('div', { 'class': 'as__acciones' }, acciones)); }
    charla.appendChild(caja);
    alFinal();
    ultimo = { texto: (tema && tema.voz) || texto, clave: clave };
    decir(ultimo.texto, ultimo.clave);
  }
  function ponerSugeridas(ids) {
    /* Las preguntas sugeridas van dentro de la conversación, debajo de la última respuesta */
    sugeridas.textContent = '';
    charla.appendChild(sugeridas);
    ids.forEach(function (id) {
      if (!TEMAS[id] || !TEMAS[id].pregunta) { return; }
      var b = el('button', { 'class': 'as__chip', type: 'button', text: TEMAS[id].pregunta });
      b.addEventListener('click', function () { preguntar(TEMAS[id].pregunta, id); });
      sugeridas.appendChild(b);
    });
    alFinal();
  }

  function preguntar(texto, idDirecto) {
    texto = String(texto).trim();
    if (!texto) { return; }
    if (sugeridas.parentNode) { sugeridas.parentNode.removeChild(sugeridas); }
    mensajeMio(texto);
    callar();
    var id = idDirecto || buscarTema(texto);
    preparar(id || 'no-se');
    ponerPose('decide');
    var puntos = el('p', { 'class': 'as__msj as__msj--dato as__escribe', 'aria-label': 'Dato está escribiendo', html: '<i></i><i></i><i></i>' });
    charla.appendChild(puntos);
    alFinal();
    window.clearTimeout(espera);
    espera = window.setTimeout(function () {
      if (puntos.parentNode) { puntos.parentNode.removeChild(puntos); }
      if (id) {
        fallos = 0;
        ponerPose(TEMAS[id].pose);
        mensajeDato(TEMAS[id].texto, TEMAS[id], id);
        ponerSugeridas(TEMAS[id].sigue || INICIO);
      } else {
        fallos += 1;
        ponerPose('duda');
        mensajeDato(NO_SE, fallos > 1 ? { llamar: true, ir: ['#contacto', 'Ir a contacto'] } : null, 'no-se');
        ponerSugeridas(INICIO);
      }
    }, 520);
  }

  function abrir() {
    raiz.classList.add('as--abierto');
    panel.hidden = false;
    lanzador.setAttribute('aria-expanded', 'true');
    nota.classList.remove('es-visible');
    if (!voz.grabada) { preparar(); }
    if (!iniciado) {
      iniciado = true;
      mensajeDato(SALUDO, null, 'bienvenida');
      ponerSugeridas(INICIO);
      ['decide', 'duda', 'idea'].forEach(function (p) { var i = new Image(); i.src = foto(p); });
    }
    var tactil = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    (tactil ? panel : entrada).focus();
    alFinal();
  }
  function cerrar() {
    callar();
    raiz.classList.remove('as--abierto');
    panel.hidden = true;
    lanzador.setAttribute('aria-expanded', 'false');
    lanzador.focus();
  }

  lanzador.addEventListener('click', abrir);
  botonCerrar.addEventListener('click', cerrar);
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = entrada.value;
    entrada.value = '';
    preguntar(t);
  });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cerrar(); } });
  charla.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a.as__accion') : null;
    if (a && a.getAttribute('href').charAt(0) === '#' && window.innerWidth <= 720) { cerrar(); }
  });

  /* ------------------------------------------------------------ voz */
  /* Dato habla desde que lo abren. Primero intenta la grabación de la respuesta (voz/<clave>.mp3: la misma
     voz masculina en cualquier equipo). Si las grabaciones no están o una no carga, lee el texto la voz del
     equipo del visitante, y ahí se prefiere una masculina cuando el equipo la trae. El visitante puede
     silenciarlo con el botón «Voz»; esa elección dura lo que dure la visita. */
  var GRABACIONES = 'voz/', EDICION = '1';
  var sintesis = ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) ? window.speechSynthesis : null;
  var audio = null;
  try { audio = new window.Audio(); audio.preload = 'auto'; } catch (e) { audio = null; }
  var voz = { activa: true, grabada: false, libre: false, pendiente: null, elegida: null, hombre: false };
  try { voz.activa = window.sessionStorage.getItem('dt-dato-voz') !== '0'; } catch (e) { voz.activa = true; }

  function clip(clave) { return GRABACIONES + clave + '.mp3?v=' + EDICION; }

  /* Nombres de las voces masculinas en español que traen Windows, Edge, macOS, iOS y Android.
     Las «robóticas» son voces sintéticas antiguas de Apple: se dejan como último recurso. */
  var HOMBRE = /(?:^|[^a-záéíóúüñ])(gonzalo|jorge|alonso|[aá]lvaro|tom[aá]s|ra[uú]l|pablo|juan|carlos|diego|andr[eé]s|luis|rodrigo|emilio|lorenzo|mateo|federico|manuel|marcelo|mario|javier|roberto|v[ií]ctor|sebasti[aá]n|alex)(?![a-záéíóúüñ])|es-us-x-es[df]/i;
  var ROBOTICA = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|eloquence|espeak/i;

  function elegirVoz() {
    var orden = ['es-co', 'es-mx', 'es-us', 'es-419', 'es-pe', 'es-cl', 'es-ar', 'es-es'];
    var mejor = null, mayor = -1000, esHombre = false;
    (sintesis.getVoices() || []).forEach(function (v) {
      var idioma = String(v.lang || '').toLowerCase().replace('_', '-');
      if (idioma.indexOf('es') !== 0) { return; }
      var nombre = String(v.name || ''), lugar = orden.indexOf(idioma);
      var robotica = ROBOTICA.test(nombre), hombre = !robotica && HOMBRE.test(nombre);
      var puntos = (lugar === -1 ? 1 : 20 - lugar) + (/natural|online|google|neural|premium|enhanced/i.test(nombre) ? 30 : 0)
        + (hombre ? 100 : 0) - (robotica ? 200 : 0);
      if (puntos > mayor) { mayor = puntos; mejor = v; esHombre = hombre; }
    });
    voz.elegida = mejor;
    voz.hombre = esHombre;
  }
  function paraVoz(t) {
    return t.replace(/7×24/g, 'siete por veinticuatro')
      .replace(/ISO\/IEC 27001:2022/g, 'ISO veintisiete mil uno').replace(/ISO 9001:2015/g, 'ISO nueve mil uno')
      .replace(/ISO\/IEC 42001/g, 'ISO cuarenta y dos mil uno')
      .replace(new RegExp(CONMUTADOR, 'g'), 'seis cero uno, dos cuarenta y cuatro, diecinueve, veintinueve')
      .replace(/15,07/g, 'quince coma cero siete')
      .replace(/\bRUNT\b/g, 'Runt').replace(/\bSIMIT\b/g, 'Simit').replace(/\bCiDi\b/g, 'Sidi')
      .replace(/\bPBX\b/g, 'pe be equis').replace(/\bIPS\b/g, 'I P S');
  }
  function hablando(si) { raiz.classList.toggle('as--hablando', !!si); }
  function callar() {
    voz.pendiente = null;
    if (audio && !audio.paused) { audio.pause(); }
    if (sintesis) { sintesis.cancel(); }
    hablando(false);
  }

  /* Lectura con la voz del equipo: es la reserva cuando no hay grabación */
  function leer(texto) {
    if (!sintesis || !texto) { hablando(false); return; }
    var frases = (paraVoz(texto).match(/[^.!?]+[.!?]*/g) || [texto]).map(function (f) { return f.trim(); }).filter(Boolean);
    frases.forEach(function (frase, i) {
      var u = new window.SpeechSynthesisUtterance(frase);
      u.lang = voz.elegida ? voz.elegida.lang : 'es-CO';
      if (voz.elegida) { u.voice = voz.elegida; }
      u.rate = voz.hombre ? 0.98 : 1;
      u.pitch = voz.hombre ? 0.95 : 1;
      u.onstart = function () { hablando(true); };
      if (i === frases.length - 1) { u.onend = u.onerror = function () { hablando(false); }; }
      sintesis.speak(u);
    });
  }

  /* Se llama dentro de un toque del visitante. Deja el reproductor autorizado para sonar después sin otro
     toque (los teléfonos lo exigen) y, si ya se sabe qué respuesta viene, la va cargando. */
  function preparar(clave) {
    if (!audio) { return; }
    var ruta = (clave && voz.grabada && voz.activa) ? clip(clave) : '';
    if (ruta && audio.getAttribute('src') !== ruta) { audio.setAttribute('src', ruta); }
    if (ruta || !voz.libre) { try { audio.load(); } catch (e) { /* sin reproductor: lee la voz del equipo */ } }
    voz.libre = true;
  }

  function decir(texto, clave) {
    callar();
    if (!voz.activa || !texto) { return; }
    if (audio && voz.grabada && clave) {
      var ruta = clip(clave);
      if (audio.getAttribute('src') !== ruta) { audio.setAttribute('src', ruta); }
      else if (audio.error) { leer(texto); return; }
      else { try { audio.currentTime = 0; } catch (e) { /* todavía no carga: empieza desde el inicio */ } }
      voz.pendiente = texto;
      voz.libre = true;
      var intento = audio.play();
      if (intento && typeof intento.catch === 'function') { intento.catch(function () { /* la interrumpió otra respuesta */ }); }
      return;
    }
    leer(texto);
  }

  function pintarVoz() {
    botonVoz.classList.toggle('es-activa', voz.activa);
    botonVoz.querySelector('.as__voz-texto').textContent = voz.activa ? 'Voz' : 'Sin voz';
    botonVoz.setAttribute('aria-label', voz.activa ? 'Silenciar la voz de Dato' : 'Sin voz: activar la voz de Dato');
    botonVoz.setAttribute('title', voz.activa ? 'Silenciar a Dato' : 'Activar la voz de Dato');
  }

  if (audio) {
    audio.addEventListener('playing', function () { voz.pendiente = null; hablando(true); });
    audio.addEventListener('ended', function () { hablando(false); });
    audio.addEventListener('pause', function () { hablando(false); });
    audio.addEventListener('error', function () {
      var texto = voz.pendiente;
      voz.pendiente = null;
      hablando(false);
      if (texto && voz.activa) { leer(texto); }
    });
    /* ¿Están las grabaciones en el servidor? Se pregunta una vez; si están, se adelanta la carga del saludo */
    if (typeof window.fetch === 'function') {
      window.fetch(clip('bienvenida'), { method: 'HEAD' }).then(function (r) {
        voz.grabada = !!(r && r.ok);
        if (voz.grabada && voz.activa && !iniciado) { audio.setAttribute('src', clip('bienvenida')); }
      }).catch(function () { voz.grabada = false; });
    }
  }
  if (sintesis) {
    elegirVoz();
    if (typeof sintesis.addEventListener === 'function') { sintesis.addEventListener('voiceschanged', elegirVoz); }
  }
  if (audio || sintesis) {
    pintarVoz();
    botonVoz.addEventListener('click', function () {
      voz.activa = !voz.activa;
      try { window.sessionStorage.setItem('dt-dato-voz', voz.activa ? '1' : '0'); } catch (e) { /* sin almacenamiento: vale solo para esta página */ }
      pintarVoz();
      if (voz.activa && ultimo) { decir(ultimo.texto, ultimo.clave); } else { callar(); }
    });
    window.addEventListener('pagehide', callar);
  } else {
    botonVoz.hidden = true;
  }

  /* ------------------------------------------------------------ detalles */
  /* Nota a mano junto al botón, una vez por visita */
  var vista = false;
  try { vista = window.sessionStorage.getItem('dt-dato-nota') === '1'; } catch (e) { vista = false; }
  if (!vista) {
    window.setTimeout(function () {
      if (iniciado) { return; }
      nota.classList.add('es-visible');
      try { window.sessionStorage.setItem('dt-dato-nota', '1'); } catch (e) { /* sin almacenamiento: no pasa nada */ }
      window.setTimeout(function () { nota.classList.remove('es-visible'); }, 9000);
    }, 5000);
  }
  /* En pantallas pequeñas el rótulo se recoge al bajar por la página */
  var pendiente = false;
  window.addEventListener('scroll', function () {
    if (pendiente) { return; }
    pendiente = true;
    window.requestAnimationFrame(function () {
      pendiente = false;
      raiz.classList.toggle('as--bajo', window.scrollY > 320);
    });
  }, { passive: true });
})();
