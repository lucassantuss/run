/* Botão flutuante (padrão do site /dev/): fica visível em toda a página e some só no contato */
(function (LS) {
  'use strict';

  var u = LS.utils;

  LS.initWhatsappFloat = function () {
    u.qsa('[data-lead]').forEach(function (a) {
      a.addEventListener('click', function () { u.track('generate_lead', { form_id: a.dataset.lead }); });
    });

    var floating = u.qs('.whatsapp-float');
    var contact = document.getElementById('contato');
    if (!floating || !contact || !('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { floating.classList.toggle('is-hidden', entry.isIntersecting); });
    }, { rootMargin: '-40% 0px -40% 0px' });
    obs.observe(contact);
  };
})(window.LS = window.LS || {});
