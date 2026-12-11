/* =========================================================
   MÉTRICAS (vidro): momento-chave com pin.
   Entrada em sequência e rápida (~1,3 s): título, painel 1 e seus números, painel 2 e seus números;
   os valores contam enquanto cada painel aparece. É por tempo, então nunca fica vazia
   ao chegar por um link do menu.
   Desktop: a seção fica fixa por um curto trecho enquanto a foto de fundo se aproxima (scrub leve).
   Mobile / telas baixas: sem pin, só parallax suave no fundo.
   ========================================================= */
(function (LS) {
  'use strict';

  var u = LS.utils;

  function formatValue(n, short) {
    if (short) return (Math.floor(n / 100) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1 }) + ' mil';
    return Math.round(n).toLocaleString('pt-BR');
  }

  /* O valor real já está no HTML: sem JS nunca aparece zero.
     A contagem começa em 60% do valor para nunca exibir um número próximo de zero. */
  function countUp(gsap, el) {
    var target = Number(el.dataset.value);
    var finalText = el.dataset.short;
    if (!target || !finalText) return;
    var short = finalText.indexOf('mil') !== -1;
    var state = { p: 0 };
    gsap.to(state, {
      p: 1,
      duration: 1.2,
      ease: 'power3.out',
      onUpdate: function () { el.textContent = formatValue(target * (0.6 + 0.4 * state.p), short); },
      onComplete: function () { el.textContent = finalText; }
    });
  }

  LS.initGlass = function (opts) {
    var gs = LS.gs;
    var gsap = gs.gsap;
    var stage = u.qs('#metricas');
    if (!stage) return;
    var bg = u.qs('.stage-bg', stage);
    var head = u.qs('.stage-head', stage);
    var panels = u.qsa('[data-glass]', stage).filter(function (p) { return !p.hidden; });

    /* entrada por tempo, em sequência */
    var reveal = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    reveal.to(head, { opacity: 1, y: 0, duration: 0.6 }, 0);
    panels.forEach(function (panel, i) {
      var at = 0.1 + i * 0.4;
      reveal.to(panel, { opacity: 1, y: 0, duration: 0.7 }, at);
      reveal.to(u.qsa('.metric', panel), { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, at + 0.15);
      reveal.call(function () {
        u.qsa('.count', panel).forEach(function (el) { countUp(gsap, el); });
      }, null, at + 0.2);
    });
    gs.ScrollTrigger.create({ trigger: stage, start: 'top 80%', once: true, onEnter: function () { reveal.play(); } });

    var fits = stage.offsetHeight <= window.innerHeight + 2;

    if (opts.pin && fits) {
      /* pin curto: a foto se aproxima enquanto a seção fica parada */
      gsap.fromTo(bg, { scale: 1.14 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top top', end: '+=55%', pin: true, scrub: 0.3, anticipatePin: 1 }
      });
      return;
    }

    /* sem pin */
    if (bg) {
      gsap.fromTo(bg, { yPercent: -3 }, {
        yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  };
})(window.LS = window.LS || {});
