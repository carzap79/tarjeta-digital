/* Data Tools S.A.S · comportamiento del sitio
   1. Menú en pantallas pequeñas: abre y cierra la lista de enlaces.
   2. Ruta del trámite: el carro baja por la vía con el desplazamiento de la página (eso lo hace el CSS);
      aquí solo se marcan las paradas por las que ya pasó y cuál es la actual. */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- menú */
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu');
  if (boton && menu) {
    var cerrar = function () {
      menu.classList.remove('abierto');
      boton.setAttribute('aria-expanded', 'false');
    };
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { cerrar(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { cerrar(); }
    });
  }

  /* ---------------------------------------------------------------- ruta */
  var carro = document.querySelector('.carro');
  var paradas = Array.prototype.slice.call(document.querySelectorAll('.parada'));
  var pendiente = false;

  function medir() {
    pendiente = false;
    if (!carro || !paradas.length) { return; }
    var c = carro.getBoundingClientRect();
    var centro = c.top + c.height / 2;
    var actual = -1;
    paradas.forEach(function (p, i) {
      var pasada = p.getBoundingClientRect().top + 28 <= centro;
      p.classList.toggle('es-pasada', pasada);
      if (pasada) { actual = i; }
    });
    paradas.forEach(function (p, i) {
      p.classList.toggle('es-actual', i === actual);
    });
  }

  function pedir() {
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(medir);
    }
  }

  if (carro) {
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    window.addEventListener('load', pedir);
    medir();
  }
})();
