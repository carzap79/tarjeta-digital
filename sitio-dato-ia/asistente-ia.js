/* Data Tools S.A.S · Dato, asistente virtual
   Sin servicio propio, Dato responde con los textos preparados de TEMAS, escogidos por palabras clave, y habla con la
   voz del equipo del visitante. Con el servicio (window.DatoServicio) conversa con un modelo de lenguaje que recibe
   reglas-dato.md y base-conocimiento.md, habla con voz natural y acepta dictado. */
(function () {
  'use strict';

  /* Imágenes de Dato: los mismos stickers del sitio (el recorte de cada uno está en recortes.css) */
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
      texto: 'Soy Dato, el asistente de Data Tools y la cara de nuestra línea de inteligencia artificial: lectura de documentos, asistentes para ciudadanos y funcionarios, agentes que ejecutan tareas y automatización.',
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
  var SALUDO = 'Hola, soy Dato, el asistente virtual de Data Tools. Pregúntame lo que quieras de la empresa: escribe, dicta o toca una pregunta.';
  var NO_SE = 'Esa no la tengo todavía. Te puedo contar de nuestras plataformas, de la operación o de cómo empezar un proyecto. Y si prefieres hablar con una persona, el PBX es ' + CONMUTADOR + '.';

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
  function archivo(pose) { return POSES[pose] ? pose : 'saluda'; }
  function foto(pose) { return FOTOS + POSES[archivo(pose)] + '.jpeg'; }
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
  var ICONO_MIC = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><rect x="7" y="2.5" width="6" height="10" rx="3" fill="currentColor"/><path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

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
  var entrada = el('input', { type: 'text', name: 'pregunta', autocomplete: 'off', maxlength: '300', placeholder: 'Escribe tu pregunta', 'aria-label': 'Escribe tu pregunta para Dato' });
  var mic = el('button', { 'class': 'as__mic', type: 'button', hidden: '', 'aria-label': 'Dictar la pregunta', title: 'Dictar la pregunta', html: ICONO_MIC });
  var enviar = el('button', { type: 'submit', text: 'Preguntar' });
  var formulario = el('form', { 'class': 'as__form' }, [mic, entrada, enviar]);
  var panel = el('section', { 'class': 'as__panel', id: 'as-panel', role: 'dialog', 'aria-label': 'Dato, asistente de Data Tools', tabindex: '-1', hidden: '' }, [
    el('header', { 'class': 'as__cab' }, [
      avatar,
      el('div', { 'class': 'as__titulo' }, [el('strong', { text: 'Dato' }), el('span', { text: 'Asistente virtual de Data Tools' })]),
      botonVoz, botonCerrar
    ]),
    charla, formulario,
    el('p', { 'class': 'as__pie', text: 'Dato responde con la información publicada por Data Tools.' })
  ]);
  var raiz = el('div', { 'class': 'as', id: 'asistente' }, [nota, lanzador, panel]);
  document.body.appendChild(raiz);

  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var iniciado = false, ultimo = null, fallos = 0, ocupado = false;
  var poseActual = 'saluda';

  function ponerPose(pose) {
    escena(pose === 'decide' ? 'pensando' : null);
    if (archivo(pose) === archivo(poseActual)) { poseActual = pose; return; }
    poseActual = pose;
    avatar.className = 'pg pg--' + pose + ' as__avatar';
    avatar.firstChild.src = foto(pose);
    if (!quieto) { avatar.classList.remove('as--salta'); void avatar.offsetWidth; avatar.classList.add('as--salta'); }
  }
  function escena(estado) { raiz.classList.toggle('as--pensando', estado === 'pensando'); }
  function alFinal() { charla.scrollTop = charla.scrollHeight; }
  function mensajeMio(texto) {
    charla.appendChild(el('p', { 'class': 'as__msj as__msj--yo', text: texto }));
    alFinal();
  }
  function cajaDato(texto) {
    var p = el('p', { text: texto });
    var caja = el('div', { 'class': 'as__msj as__msj--dato' }, [p]);
    charla.appendChild(caja);
    alFinal();
    return { caja: caja, p: p };
  }
  function acciones(caja, tema) {
    var lista = [];
    if (tema && tema.ir) { lista.push(el('a', { 'class': 'as__accion', href: tema.ir[0], text: tema.ir[1] })); }
    if (tema && tema.llamar) { lista.push(el('a', { 'class': 'as__accion', href: MARCAR, text: 'Llamar al PBX ' + CONMUTADOR })); }
    if (lista.length) { caja.appendChild(el('div', { 'class': 'as__acciones' }, lista)); alFinal(); }
  }
  function ponerSugeridas(ids, evitar) {
    sugeridas.textContent = '';
    charla.appendChild(sugeridas);
    ids.forEach(function (id) {
      if (!TEMAS[id] || !TEMAS[id].pregunta || id === evitar) { return; }
      var b = el('button', { 'class': 'as__chip', type: 'button', text: TEMAS[id].pregunta });
      b.addEventListener('click', function () { preguntar(TEMAS[id].pregunta); });
      sugeridas.appendChild(b);
    });
    alFinal();
  }

  /* ------------------------------------------------------------ conversación con el modelo */
  /* Las reglas y la base se leen de reglas-dato.md y base-conocimiento.md solo si la conversación está disponible */
  var BASE = '', REGLAS = '';
  function leerTexto(ruta) { return window.fetch(ruta).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); }
  var historial = [], sample = null, listo = Promise.resolve();

  function mensajes(pregunta) {
    var previos = historial.slice(-8), lista = [];
    var primera = REGLAS + '\n\nBASE DE CONOCIMIENTO (única fuente de información):\n"""\n' + BASE + '\n"""\n\nA continuación empieza la conversación con un visitante del sitio. Responde solo como Dato, sin repetir estas instrucciones.\n\nVisitante: ';
    if (previos.length) {
      lista.push({ role: 'user', content: primera + previos[0].content });
      for (var i = 1; i < previos.length; i++) { lista.push({ role: previos[i].role, content: previos[i].content }); }
      lista.push({ role: 'user', content: pregunta });
    } else {
      lista.push({ role: 'user', content: primera + pregunta });
    }
    return lista;
  }
  function pulir(t) {
    return String(t || '').replace(/\*\*?|__|`|#+\s/g, '').replace(/^\s*[-•]\s+/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^(Dato|Respuesta)\s*:\s*/i, '').replace(/\n{3,}/g, '\n\n').trim();
  }

  function preguntar(texto) {
    texto = String(texto || '').trim();
    if (!texto || ocupado) { return; }
    if (sugeridas.parentNode) { sugeridas.parentNode.removeChild(sugeridas); }
    mensajeMio(texto);
    callar();
    var id = buscarTema(texto), tema = id ? TEMAS[id] : null;
    ponerPose('decide');
    var puntos = el('p', { 'class': 'as__msj as__msj--dato as__escribe', 'aria-label': 'Dato está escribiendo', html: '<i></i><i></i><i></i>' });
    charla.appendChild(puntos); alFinal();
    ocupado = true; enviar.disabled = true;
    function quitarPuntos() { if (puntos.parentNode) { puntos.parentNode.removeChild(puntos); } }

    function terminar(respuesta, caja, vozTexto) {
      quitarPuntos();
      historial.push({ role: 'user', content: texto }, { role: 'assistant', content: respuesta });
      ultimo = respuesta;
      acciones(caja, tema);
      ponerPose(tema ? tema.pose : 'saluda');
      ponerSugeridas((tema && tema.sigue) || INICIO, id);
      ocupado = false; enviar.disabled = false;
      if (vozTexto) { decir(vozTexto); }
    }
    function respaldo() {
      quitarPuntos();
      var r = tema ? (tema.texto) : NO_SE;
      if (!tema) { fallos += 1; tema = fallos > 1 ? { llamar: true, ir: ['#contacto', 'Ir a contacto'], pose: 'duda' } : { pose: 'duda' }; }
      var c = cajaDato(r);
      terminar(r, c.caja, (TEMAS[id] && TEMAS[id].voz) || r);
    }

    listo.then(function () {
      if (!sample) { window.setTimeout(respaldo, 450); return; }
      var c = null, dicho = 0, vista = '';
      sample(mensajes(texto), {
        cache: false,
        onText: function (e) {
          var t = e && typeof e.text === 'string' ? e.text : '';
          if (!t || /^Thinking/i.test(t)) { return; }
          vista = pulir(t);
          if (!c) { quitarPuntos(); c = cajaDato(''); }
          c.p.textContent = vista;
          alFinal();
          var corte = Math.max(vista.lastIndexOf('. '), vista.lastIndexOf('? '), vista.lastIndexOf('! '));
          if (corte + 1 > dicho) { encolar(vista.slice(dicho, corte + 1)); dicho = corte + 1; }
        }
      }).then(function (r) {
        var final = pulir(r && r.text) || vista;
        if (!final) { if (c) { c.caja.remove(); } respaldo(); return; }
        if (!c) { quitarPuntos(); c = cajaDato(''); }
        c.p.textContent = final;
        if (final.length > dicho) { encolar(final.slice(dicho)); }
        fallos = 0;
        terminar(final, c.caja, null);
      }).catch(function (err) {
        var codigo = err && err.code;
        if (codigo === 'not_granted') { sample = null; }
        if (c && vista) { terminar(vista, c.caja, null); return; }
        if (c) { c.caja.remove(); }
        respaldo();
      });
    });
  }

  function abrir() {
    raiz.classList.add('as--abierto');
    panel.hidden = false;
    lanzador.setAttribute('aria-expanded', 'true');
    nota.classList.remove('es-visible');
    if (!iniciado) {
      iniciado = true;
      cajaDato(SALUDO);
      ultimo = SALUDO;
      decir(SALUDO);
      ponerSugeridas(INICIO);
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
  /* Voz natural de la página: la «voz 2», un poco pausada. Si no está, la del equipo (prefiere voces naturales masculinas). */
  var VOZ_NATURAL = 'buttery', PAUSA = 0.92;
  var tts = null;
  var sintesis = ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) ? window.speechSynthesis : null;
  var voz = { activa: true, elegida: null, hombre: false };
  try { voz.activa = window.sessionStorage.getItem('dt-dato-voz') !== '0'; } catch (e) { voz.activa = true; }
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
      var puntos = (lugar === -1 ? 1 : 20 - lugar) + (/natural|online|neural|premium|enhanced/i.test(nombre) ? 150 : /google/i.test(nombre) ? 40 : 0) + (hombre ? 100 : 0) - (robotica ? 200 : 0);
      if (puntos > mayor) { mayor = puntos; mejor = v; esHombre = hombre; }
    });
    voz.elegida = mejor; voz.hombre = esHombre;
  }
  function paraVoz(t) {
    return t.replace(/7\s?×\s?24/g, 'siete por veinticuatro')
      .replace(/ISO\/IEC\s?27001(:2022)?/g, 'ISO veintisiete mil uno').replace(/ISO\s?9001(:2015)?/g, 'ISO nueve mil uno')
      .replace(/ISO\/IEC\s?42001/g, 'ISO cuarenta y dos mil uno').replace(/ISO\/IEC/g, 'ISO')
      .replace(/\+?57\s?\(?601\)?\s?244\s?19\s?29|601 244 19 29/g, 'seis cero uno, dos cuarenta y cuatro, diecinueve, veintinueve')
      .replace(/Av\.\s/g, 'avenida ').replace(/\bNo\.\s?(\d)/g, 'número $1').replace(/31-20/g, 'treinta y uno veinte')
      .replace(/15,07/g, 'quince coma cero siete').replace(/99,32\s?%/g, 'noventa y nueve coma treinta y dos por ciento')
      .replace(/\bRUNT\b/g, 'Runt').replace(/\bSIMIT\b/g, 'Simit').replace(/\bCiDi\b/g, 'Sidi').replace(/\bS\.A\.S\b/g, 'S A S')
      .replace(/\bPBX\b/g, 'pe be equis').replace(/\bIPS\b/g, 'I P S').replace(/\bRNA\b/g, 'R N A').replace(/\bRNC\b/g, 'R N C')
      .replace(/\bTIER-2\b/g, 'tier dos').replace(/\bD\.C\./g, 'D C').replace(/US\$\s?/g, 'dólares ');
  }
  function frasesDe(texto) { return (paraVoz(texto).match(/[^.!?]+[.!?]*/g) || [texto]).map(function (f) { return f.trim(); }).filter(Boolean); }
  var pendientes = 0;
  function hablando(si) { raiz.classList.toggle('as--hablando', !!si); }
  function encolar(texto) {
    if (!voz.activa || !texto || !texto.trim()) { return; }
    if (tts) {
      tts.add(frasesDe(texto).map(function (f) { return { text: f, voice: VOZ_NATURAL, language: 'es', rate: PAUSA }; })).catch(function () { /* la detuvo otra respuesta */ });
      return;
    }
    if (!sintesis) { return; }
    frasesDe(texto).forEach(function (frase) {
      var u = new window.SpeechSynthesisUtterance(frase);
      u.lang = voz.elegida ? voz.elegida.lang : 'es-CO';
      if (voz.elegida) { u.voice = voz.elegida; }
      u.rate = 1; u.pitch = voz.hombre ? 0.95 : 0.85;
      pendientes += 1;
      u.onstart = function () { hablando(true); };
      u.onend = u.onerror = function () { pendientes = Math.max(0, pendientes - 1); if (!pendientes) { hablando(false); } };
      sintesis.speak(u);
    });
  }
  function decir(texto) { callar(); encolar(texto); }
  function callar() {
    pendientes = 0;
    if (sintesis) { sintesis.cancel(); }
    if (tts) { try { tts.stop(); } catch (e) { /* nada que detener */ } }
    hablando(false);
  }
  function pintarVoz() {
    botonVoz.classList.toggle('es-activa', voz.activa);
    botonVoz.querySelector('.as__voz-texto').textContent = voz.activa ? 'Voz' : 'Sin voz';
    botonVoz.setAttribute('aria-label', voz.activa ? 'Silenciar la voz de Dato' : 'Sin voz: activar la voz de Dato');
  }
  if (sintesis) {
    elegirVoz();
    if (typeof sintesis.addEventListener === 'function') { sintesis.addEventListener('voiceschanged', elegirVoz); }
  }
  pintarVoz();
  botonVoz.addEventListener('click', function () {
    voz.activa = !voz.activa;
    try { window.sessionStorage.setItem('dt-dato-voz', voz.activa ? '1' : '0'); } catch (e) { /* solo para esta visita */ }
    pintarVoz();
    if (voz.activa && ultimo) { decir(ultimo); } else { callar(); }
  });
  window.addEventListener('pagehide', callar);
  if (!sintesis) { botonVoz.hidden = true; }

  /* ------------------------------------------------------------ dictado */
  function activarDictado(d) {
    if (!d) { return; }
    mic.hidden = false;
    var base = '';
    d.onPartial(function (e) { entrada.value = (base + ' ' + (e && e.text || '')).trim(); });
    d.onFinal(function (e) { base = (base + ' ' + (e && e.text || '')).trim(); entrada.value = base; });
    d.onState(function (e) {
      var escuchando = e && e.state === 'listening';
      mic.classList.toggle('es-escuchando', escuchando);
      raiz.classList.toggle('as--escuchando', escuchando);
      mic.setAttribute('aria-label', escuchando ? 'Terminar de dictar' : 'Dictar la pregunta');
      if (!escuchando && e && e.reason === 'stopped' && entrada.value.trim()) {
        var t = entrada.value; entrada.value = ''; base = ''; preguntar(t);
      }
    });
    mic.addEventListener('click', function () {
      if (mic.classList.contains('es-escuchando')) { d.stop().catch(function () {}); return; }
      callar(); base = ''; entrada.value = '';
      d.start().catch(function (err) { if (err && err.code === 'not_granted') { mic.hidden = true; } });
    });
  }

  /* ------------------------------------------------------------ movimientos: parpadeo y mirada */
  var CON_PARPADEO = {};
  ['decide', 'duda', 'idea'].forEach(function (p) { var i = new Image(); i.src = foto(p); });
  /* Parpadean el Dato de la portada, el del botón y el del panel. Cada imagen guarda su postura en data-base */
  function parpadeables() {
    return Array.prototype.filter.call(document.querySelectorAll('.dato-heroe img, .as__lanzador-dato img, .as__avatar img'), function (img) {
      var m = /dato\/([a-z]+)\.webp$/.exec(img.getAttribute('src') || '');
      return m && CON_PARPADEO[m[1]] && img.offsetParent !== null;
    });
  }
  function cerrarOjos(img, ms) {
    var src = img.getAttribute('src');
    var m = /dato\/([a-z]+)\.webp$/.exec(src || '');
    if (!m) { return; }
    img.setAttribute('src', 'dato/' + m[1] + '-parpadea.webp');
    window.setTimeout(function () { if (img.getAttribute('src') === 'dato/' + m[1] + '-parpadea.webp') { img.setAttribute('src', src); } }, ms);
  }
  function parpadear() {
    if (!document.hidden) {
      parpadeables().forEach(function (img) {
        cerrarOjos(img, 140);
        if (Math.random() < 0.25) { window.setTimeout(function () { cerrarOjos(img, 130); }, 330); }
      });
    }
    window.setTimeout(parpadear, 2600 + Math.random() * 3800);
  }
  if (!quieto) {
    window.setTimeout(parpadear, 2200);
    /* El Dato de la portada sigue el cursor con un giro leve */
    var heroe = document.querySelector('.dato-heroe');
    if (heroe) {
      var esperaMirar = false, cx = 0, cy = 0;
      window.addEventListener('pointermove', function (e) {
        cx = e.clientX; cy = e.clientY;
        if (esperaMirar) { return; }
        esperaMirar = true;
        window.requestAnimationFrame(function () {
          esperaMirar = false;
          var r = heroe.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) { return; }
          var dx = Math.max(-1, Math.min(1, (cx - (r.left + r.width / 2)) / (window.innerWidth / 2)));
          var dy = Math.max(-1, Math.min(1, (cy - (r.top + r.height * 0.3)) / (window.innerHeight / 2)));
          heroe.style.setProperty('--mx', (dx * 8).toFixed(1) + 'px');
          heroe.style.setProperty('--my', (dy * 4).toFixed(1) + 'px');
          heroe.style.setProperty('--mr', (dx * 3).toFixed(2) + 'deg');
        });
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------ detalles */
  var vista = false;
  try { vista = window.sessionStorage.getItem('dt-dato-nota') === '1'; } catch (e) { vista = false; }
  if (!vista) {
    window.setTimeout(function () {
      if (iniciado) { return; }
      nota.classList.add('es-visible');
      try { window.sessionStorage.setItem('dt-dato-nota', '1'); } catch (e) { /* sin almacenamiento */ }
      window.setTimeout(function () { nota.classList.remove('es-visible'); }, 9000);
    }, 5000);
  }
  var bajando = false;
  window.addEventListener('scroll', function () {
    if (bajando) { return; }
    bajando = true;
    window.requestAnimationFrame(function () { bajando = false; raiz.classList.toggle('as--bajo', window.scrollY > 320); });
  }, { passive: true });

  /* ------------------------------------------------------------ servicios de la página */
  /* Conversación, voz natural y dictado: se activan cuando la página tenga un servicio propio de Data Tools,
     publicado como window.DatoServicio con use('sample'), use('dictation') y use('tts'). Sin él, Dato usa TEMAS y la voz del equipo. */
  var servicio = window.DatoServicio;
  if (servicio && typeof servicio.use === 'function') {
    var textos = Promise.all([leerTexto('reglas-dato.md'), leerTexto('base-conocimiento.md')]).then(function (t) { REGLAS = t[0]; BASE = t[1]; });
    var pedido = Promise.all([servicio.use('sample'), textos]).then(function (r) { sample = (REGLAS && BASE && r[0]) || null; }).catch(function () { sample = null; });
    listo = Promise.race([pedido, new Promise(function (r) { window.setTimeout(r, 5000); })]);
    servicio.use('dictation').then(activarDictado).catch(function () {});
    servicio.use('tts').then(function (t) {
      if (!t) { return; }
      tts = t;
      botonVoz.hidden = false;
      if (typeof t.onState === 'function') {
        t.onState(function (e) {
          if (e && e.state === 'speaking') { hablando(true); } else if (e && e.state === 'idle') { hablando(false); }
          if (e && e.reason === 'not_granted') { tts = null; }
        });
      }
    }).catch(function () {});
  }
})();
