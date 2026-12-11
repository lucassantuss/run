/* Formulário de proposta: valida, monta a mensagem e abre o WhatsApp */
(function (LS) {
  'use strict';

  var u = LS.utils;

  LS.initContactForm = function () {
    var form = u.qs('#contact-form');
    if (!form) return;
    var fields = form.elements;
    var status = u.qs('#form-status');

    // botões dos formatos já selecionam o tipo no formulário
    u.qsa('[data-format]').forEach(function (a) {
      a.addEventListener('click', function () { fields.formato.value = a.dataset.format; });
    });

    LS.initInputMasks(form);

    function value(name) { return fields[name].value.trim(); }

    function validate() {
      var errors = [];
      var invalid = [];
      function fail(names, message) {
        errors.push(message);
        names.forEach(function (n) { invalid.push(fields[n]); });
      }
      if (!value('nome')) fail(['nome'], 'Informe seu nome.');
      if (!value('empresa')) fail(['empresa'], 'Informe a empresa ou marca.');
      var email = value('email');
      var phone = value('whatsapp');
      if (!email && !phone) fail(['email', 'whatsapp'], 'Informe um e-mail ou WhatsApp.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(['email'], 'Confira o e-mail.');
      var digits = phone.replace(/\D/g, '').length;
      if (phone && (digits < 10 || digits > 11)) fail(['whatsapp'], 'Confira o WhatsApp (com DDD).');
      return { errors: errors, invalid: invalid };
    }

    form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      Array.prototype.forEach.call(fields, function (f) { f.removeAttribute('aria-invalid'); });
      var result = validate();
      status.className = '';
      status.textContent = '';
      if (result.errors.length) {
        status.className = 'error';
        status.textContent = result.errors.join(' ');
        result.invalid.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
        result.invalid[0].focus();
        return;
      }

      var lines = ['Olá Lucas! Vim pelo seu site e quero uma proposta comercial.', ''];
      [
        ['Nome', 'nome'],
        ['Marca/empresa', 'empresa'],
        ['E-mail', 'email'],
        ['WhatsApp', 'whatsapp'],
        ['Tipo de parceria', 'formato'],
        ['Orçamento estimado', 'orcamento'],
        ['Data/período', 'periodo'],
        ['Mensagem', 'mensagem']
      ].forEach(function (item) {
        if (value(item[1])) lines.push(item[0] + ': ' + value(item[1]));
      });

      var url = 'https://wa.me/' + LS.config.WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      u.track('generate_lead', { form_id: 'contact-form' });
      window.open(url, '_blank', 'noopener');

      // link de reserva caso o navegador bloqueie a nova aba
      status.textContent = 'Abrindo o WhatsApp... Não abriu? ';
      status.appendChild(u.externalLink(url, '', 'Toque aqui para enviar'));
    });
  };
})(window.LS = window.LS || {});
