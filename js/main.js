/* =========================================================
   ENTRADA DO SITE (carregada por último)
   Estrutura (scripts clássicos, na ordem em que o index.html carrega):
     core/        configuração, registro do GSAP e utilitários
     data/        conteúdo editável (vídeos e audiência)
     components/  comportamentos da página (menu, item ativo, formulário, etc.)
     animations/  GSAP + ScrollTrigger (um arquivo por padrão/seção)
   ========================================================= */
(function (LS) {
  'use strict';

  var root = document.documentElement;
  var data = window.SITE_DATA || {};

  // ano no rodapé
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // 1. conteúdo dinâmico (antes das animações)
  LS.initVideos(data);
  LS.initAudience(data);

  // 2. comportamentos
  LS.initHeader();
  LS.initNavSpy();
  LS.initWhatsappFloat();
  LS.initContactForm();

  // 3. animações (só se o visitante não pediu menos movimento: a classe vem do <head>)
  if (root.classList.contains('js-anim')) {
    try {
      if (!LS.gs.hasGsap) throw new Error('GSAP indisponível');
      LS.initAnimations();
      root.classList.add('anim-ready');
    } catch (err) {
      console.warn('Animações desativadas:', err);
      root.classList.remove('js-anim'); // libera o conteúdo
    }
  }
})(window.LS = window.LS || {});
