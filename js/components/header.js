/* =========================================================
   CABEÇALHO: estado ao rolar, menu mobile e links âncora.
   Os links âncora são tratados aqui (e não pelo CSS) porque seções com
   pin do ScrollTrigger mudam de posição enquanto fixadas.
   ========================================================= */
(function (LS) {
  'use strict';

  var u = LS.utils;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BREAKPOINT = 940; // o mesmo valor do @media do menu em css/components.css

  function initMenu() {
    var toggle = u.qs('#menu-toggle');
    var nav = u.qs('#nav-links');
    if (!toggle || !nav) return;

    function isOpen() { return nav.classList.contains('open'); }

    function setMenu(open) {
      nav.classList.toggle('open', open);
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    toggle.addEventListener('click', function () { setMenu(!isOpen()); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > BREAKPOINT && isOpen()) setMenu(false);
    });
  }

  /* topo real do alvo, considerando o espaçador criado pelo pin */
  function targetTop(el) {
    var spacer = el.parentElement && el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
    return Math.max(0, Math.round(spacer.getBoundingClientRect().top + window.scrollY));
  }

  /* Rolagem até a seção. Com GSAP (ScrollToPlugin) a duração é proporcional à distância
     e o movimento pode ser interrompido pela pessoa; sem GSAP, usa a rolagem nativa. */
  function scrollToTarget(top) {
    var gs = LS.gs;
    var distance = Math.abs(top - window.scrollY);
    var canTween = gs && gs.hasGsap && gs.gsap.plugins && gs.gsap.plugins.scrollTo && !reduceMotion;
    if (!canTween) {
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    gs.gsap.to(window, {
      scrollTo: { y: top, autoKill: true },
      duration: Math.min(1.5, Math.max(0.6, distance / 3200)),
      ease: 'power3.inOut',
      overwrite: true
    });
  }

  function initAnchors() {
    u.qsa('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        var target = document.getElementById(hash.slice(1));
        if (!target) return;
        e.preventDefault();
        /* aguarda o menu mobile fechar (o html perde overflow:hidden) antes de medir */
        requestAnimationFrame(function () {
          scrollToTarget(hash === '#inicio' ? 0 : targetTop(target));
          if (history.pushState) history.pushState(null, '', hash);
        });
      });
    });
  }

  LS.initHeader = function () {
    initMenu();
    initAnchors();
  };
})(window.LS = window.LS || {});
