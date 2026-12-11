/* =========================================================
   HERO (rolagem)
   A entrada do hero (título por máscara, texto, botões, zoom da foto) é CSS puro,
   em css/motion.css: roda no primeiro paint, sem depender do GSAP.
   Aqui fica só o que acompanha a rolagem: leve parallax da foto e saída suave do texto.
   No celular a foto fica parada (aparece inteira), só o texto sai.
   ========================================================= */
(function (LS) {
  'use strict';

  LS.initHeroScroll = function (opts) {
    var gsap = LS.gs.gsap;
    var hero = LS.utils.qs('.hero');
    if (!hero) return;

    if (opts && opts.wide) {
      gsap.to('.hero-media img', {
        yPercent: 5,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
    }
    gsap.to('.hero-copy', {
      y: -50,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: '35% top', end: 'bottom 25%', scrub: true }
    });
  };
})(window.LS = window.LS || {});
