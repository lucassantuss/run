/* =========================================================
   REVEAL: os padrões de entrada reutilizados em todas as seções.
     [data-split]    título: máscara por linha (SplitText)
     [data-reveal]   fade + subida suave, em lote
     [data-mask]     imagem: máscara (clip-path) + scale suave
     [data-parallax] imagem: parallax suave
     [data-line]     linha que se desenha
   ========================================================= */
(function (LS) {
  'use strict';

  var u = LS.utils;
  var MOTION = LS.config.MOTION;

  function splitHeadings() {
    var gs = LS.gs;
    u.qsa('[data-split]').filter(function (el) { return !el.closest('.hero'); }).forEach(function (el) {
      gs.SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit: function (self) {
          gs.gsap.set(el, { autoAlpha: 1 });
          return gs.gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.09,
            ease: MOTION.ease,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true }
          });
        }
      });
    });
  }

  function fadeUps() {
    var gs = LS.gs;
    var items = u.qsa('[data-reveal]');
    if (!items.length) return;
    gs.ScrollTrigger.batch(items, {
      start: 'top 97%',
      once: true,
      onEnter: function (batch) {
        gs.gsap.to(batch, { opacity: 1, y: 0, duration: MOTION.base, ease: MOTION.ease, stagger: MOTION.stagger, overwrite: 'auto' });
      }
    });
  }

  function drawLines() {
    var gs = LS.gs;
    var lines = u.qsa('[data-line]');
    if (!lines.length) return;
    gs.ScrollTrigger.batch(lines, {
      start: 'top 97%',
      once: true,
      onEnter: function (batch) {
        gs.gsap.fromTo(batch, { '--p': 0 }, { '--p': 1, duration: 1.3, ease: MOTION.ease, stagger: MOTION.stagger, overwrite: 'auto' });
      }
    });
  }

  function maskImages() {
    var gsap = LS.gs.gsap;
    u.qsa('[data-mask]').forEach(function (el) {
      var r = getComputedStyle(el).getPropertyValue('--r').trim() || '28px';
      var img = el.querySelector('img');
      var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      tl.fromTo(el,
        { clipPath: 'inset(100% 0% 0% 0% round ' + r + ')' },
        { clipPath: 'inset(0% 0% 0% 0% round ' + r + ')', duration: 1.3, ease: MOTION.easeInOut }
      );
      // Conteúdo na prática: zoom quase imperceptível, a foto mantém o enquadramento normal
      if (img) tl.from(img, { scale: el.closest('.work') ? 1.03 : 1.25, duration: 1.4, ease: MOTION.ease }, 0);
    });
  }

  function parallaxImages() {
    var gsap = LS.gs.gsap;
    u.qsa('[data-parallax]').forEach(function (img) {
      var amount = parseFloat(img.dataset.parallax) || 6;
      gsap.fromTo(img, { yPercent: -amount }, {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  LS.initReveal = function () {
    splitHeadings();
    fadeUps();
    drawLines();
    maskImages();
    parallaxImages();
  };
})(window.LS = window.LS || {});
