/* ─────────────────────────────────────────────
   Reveal on scroll — FMD Computación
   Agrega .in-view a los elementos cuando entran en pantalla.
   Los grupos revelan sus hijos en cascada (stagger).

   Observa cada elemento por separado (no el contenedor), así
   sobrevive a re-renders y filtros que mueven las cards.
   Al terminar la animación limpia las clases para no interferir
   con los :hover de las cards (transform).

   Expone window.FMDReveal.limpiar(raiz) para que una lista que se
   vuelve a dibujar por una acción del usuario (por ejemplo los
   filtros de servicios) aparezca al instante en vez de animarse.
   ───────────────────────────────────────────── */
(function () {
  'use strict';

  var CLASES = ['reveal', 'in-view'];

  /* Quita el estado de reveal de raiz y de sus hijos: se ven ya.
     Se define siempre, incluso si no vamos a animar nada, así quien
     la llama no necesita preguntar. */
  window.FMDReveal = {
    limpiar: function (raiz) {
      if (!raiz) return;
      var todos = [raiz].concat(Array.prototype.slice.call(raiz.querySelectorAll('.reveal')));
      todos.forEach(function (el) {
        el.classList.remove(CLASES[0], CLASES[1]);
        el.style.transitionDelay = '';
        el.style.willChange = '';
        if (io) io.unobserve(el);
      });
    }
  };

  // Respetar "reducir movimiento": no ocultamos nada.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  // Elementos que se revelan enteros.
  var SINGLES = [
    '.section-head',
    '.page-header',
    '.filtros-bar',
    '.about-photo',
    '.about-text',
    '.contact-info',
    '.contact-form',
    '.carousel-section',
    '.sidebar-card',
    '.cta-panel',
    '.precios-actualizado',
    '.precios-saltos-wrap',
    '.precios-leyenda',
    '.precio-grupo-head',
    '.precios-condiciones'
  ];

  // Contenedores cuyos hijos se revelan en cascada.
  var GROUPS = [
    '.stats-bar-inner',
    '.services-grid',
    '.why-grid',
    '.about-highlights',
    '.projects-slider',
    '.projects-grid',
    '.faqs-div',
    '.proyecto-descripcion',
    '.precios-destacados',
    '.precio-lista',
    '.proyectos-medida'
  ];

  var STAGGER = 70;      // ms entre cada hijo
  var MAX_PASOS = 5;     // tope de la cascada: con 13 cards, la última
                         // esperaba más de un segundo. Ahora el retardo
                         // nunca pasa de MAX_PASOS * STAGGER.

  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      show(entry.target);
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.01,
    // Margen positivo abajo: empezamos a revelar un poco ANTES de que
    // el elemento entre en pantalla, así llega ya visible.
    rootMargin: '0px 0px 12% 0px'
  });

  function show(el) {
    el.classList.add('in-view');
    // Al terminar, quitamos las clases para no dejar un transform
    // que compita con los :hover de las cards.
    var cleanup = function (e) {
      if (e && e.propertyName && e.propertyName !== 'transform') return;
      el.classList.remove('reveal', 'in-view');
      el.style.transitionDelay = '';
      el.style.willChange = '';
      el.removeEventListener('transitionend', cleanup);
    };
    el.addEventListener('transitionend', cleanup);
    setTimeout(cleanup, 1600); // fallback si transitionend no dispara
  }

  function prepare(el, delay) {
    el.classList.add('reveal');
    if (delay) el.style.transitionDelay = delay + 'ms';
    io.observe(el);
  }

  SINGLES.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { prepare(el, 0); });
  });

  GROUPS.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (group) {
      Array.prototype.slice.call(group.children).forEach(function (child, i) {
        prepare(child, Math.min(i, MAX_PASOS) * STAGGER);
      });
    });
  });
})();
