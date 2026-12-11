/* =========================================================
   GSAP: registro único dos plugins.
   Os scripts (gsap, ScrollTrigger, SplitText, ScrollToPlugin) vêm de assets/vendor,
   carregados com defer no <head> do index.html antes deste arquivo.
   ========================================================= */
(function (LS) {
  'use strict';

  var w = window;
  var hasGsap = Boolean(w.gsap && w.ScrollTrigger && w.SplitText);

  if (hasGsap) {
    var plugins = [w.ScrollTrigger, w.SplitText];
    if (w.ScrollToPlugin) plugins.push(w.ScrollToPlugin);
    w.gsap.registerPlugin.apply(w.gsap, plugins);
    w.gsap.defaults({ ease: 'expo.out', duration: 1 });
    w.ScrollTrigger.config({ ignoreMobileResize: true });
  }

  LS.gs = { hasGsap: hasGsap, gsap: w.gsap, ScrollTrigger: w.ScrollTrigger, SplitText: w.SplitText };
})(window.LS = window.LS || {});
