/* =========================================================
   ORQUESTRADOR DAS ANIMAÇÕES
   Ordem importa: seções com pin são criadas na ordem do documento,
   para o ScrollTrigger calcular as posições seguintes corretamente.
   gsap.matchMedia refaz tudo quando a tela muda de faixa (ex.: girar o celular).
   ========================================================= */
(function (LS) {
  'use strict';

  LS.initAnimations = function () {
    var gs = LS.gs;
    if (!gs.hasGsap) throw new Error('GSAP não carregou');
    var MQ = LS.config.MQ;

    var mm = gs.gsap.matchMedia();
    /* 'base' sempre vale: o matchMedia só executa se ao menos uma condição for verdadeira */
    mm.add({ pin: MQ.pin, wide: MQ.wide, base: '(min-width: 0px)' }, function (ctx) {
      var c = ctx.conditions;
      LS.initHeroScroll({ wide: c.wide });
      LS.initGlass({ pin: c.pin });
      LS.initReveal();
    });

    /* fontes e imagens mudam alturas: recalcula posições */
    function refresh() { gs.ScrollTrigger.refresh(); }
    window.addEventListener('load', refresh, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  };
})(window.LS = window.LS || {});
