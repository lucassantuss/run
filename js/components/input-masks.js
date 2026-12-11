/* =========================================================
   MÁSCARAS DOS CAMPOS DO FORMULÁRIO
     e-mail   : sem espaços, minúsculas, só caracteres válidos, um único @
     WhatsApp : ajusta enquanto digita: (11) 90000-0000 ou (11) 0000-0000 (aceita +55 colado)
   O campo Orçamento é texto livre (sem máscara), de propósito.
   Para adicionar outra máscara, crie a função e chame em LS.initInputMasks.
   ========================================================= */
(function (LS) {
  'use strict';

  /* ---------- e-mail ---------- */
  function maskEmail(input) {
    function clean(value) {
      var v = value.replace(/\s+/g, '').toLowerCase().replace(/[^a-z0-9@._+\-]/g, '').replace(/\.{2,}/g, '.');
      var at = v.indexOf('@');
      return at === -1 ? v : v.slice(0, at + 1) + v.slice(at + 1).replace(/@/g, '');
    }
    input.addEventListener('input', function () {
      var next = clean(input.value);
      if (next === input.value) return;
      var caret = input.selectionStart;
      input.value = next;
      /* type="email" não aceita setSelectionRange: o try evita erro nesses navegadores */
      try {
        if (document.activeElement === input && caret !== null) {
          var pos = Math.max(0, caret - 1);
          input.setSelectionRange(pos, pos);
        }
      } catch (e) { /* mantém o cursor no fim */ }
    });
    input.addEventListener('blur', function () { input.value = clean(input.value).replace(/\.+$/, ''); });
  }

  /* ---------- WhatsApp ---------- */
  function formatPhone(digits) {
    if (!digits) return '';
    if (digits.length <= 2) return '(' + digits;
    var number = digits.slice(2);
    var cut = digits.length > 10 ? 5 : 4;
    return '(' + digits.slice(0, 2) + ') ' + number.slice(0, cut) + (number.length > cut ? '-' + number.slice(cut) : '');
  }

  function maskPhone(input) {
    input.addEventListener('input', function (e) {
      var raw = input.value;
      if (/^\+5?5?$/.test(raw)) return; // ainda digitando o +55
      var caret = input.selectionStart;
      var before = raw.slice(0, caret).replace(/\D/g, '').length;
      var digits = raw.replace(/\D/g, '');
      // remove o código do país em números colados ou preenchidos pelo navegador
      var typed = e.inputType === 'insertText' && (e.data || '').length === 1;
      if (/^\s*\+55/.test(raw) || (!typed && /^55\d{10,11}$/.test(digits))) {
        digits = digits.slice(2);
        before = Math.max(0, before - 2);
      }
      // tecla Delete antes de um símbolo apaga o próximo número
      if (e.inputType === 'deleteContentForward' && formatPhone(digits).length > raw.length) {
        digits = digits.slice(0, before) + digits.slice(before + 1);
      }
      digits = digits.slice(0, 11);
      input.value = formatPhone(digits);
      // mantém o cursor depois do mesmo número
      var pos = 0;
      for (var seen = 0; pos < input.value.length && seen < before; pos++) {
        if (/\d/.test(input.value.charAt(pos))) seen++;
      }
      if (document.activeElement === input) input.setSelectionRange(pos, pos);
    });
  }

  LS.initInputMasks = function (form) {
    var f = form.elements;
    if (f.email) maskEmail(f.email);
    if (f.whatsapp) maskPhone(f.whatsapp);
  };
})(window.LS = window.LS || {});
