/* =========================================================
   ITEM ATIVO DO MENU
   Marca no menu a seção que está cruzando a linha de leitura (40% da altura da tela)
   enquanto a pessoa rola. Usa a posição real de cada seção, então funciona também
   com as seções fixadas pelo pin. Seções sem item próprio herdam o item da seção ligada.
   ========================================================= */
(function (LS) {
  'use strict';

  var u = LS.utils;
  var PARENT = { marcas: 'sobre', faq: 'contato' }; // seção -> item do menu

  LS.initNavSpy = function () {
    var links = u.qsa('#nav-links a:not(.btn)');
    var sections = u.qsa('main section[id]');
    if (!links.length || !sections.length) return;

    var current = null;
    var ticking = false;

    function update() {
      ticking = false;
      var line = window.innerHeight * 0.4;
      var active = sections[0].id;

      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].getBoundingClientRect();
        if (r.top <= line && r.bottom > line) { active = sections[i].id; break; }
      }
      /* no fim da página, a última seção */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1].id;
      }
      active = PARENT[active] || active;
      if (active === current) return;
      current = active;

      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    function request() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('load', request);
    update();
  };
})(window.LS = window.LS || {});
