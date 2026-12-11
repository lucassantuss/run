/* =========================================================
   CONFIG: valores usados por todo o site.
   Scripts clássicos (sem import/export) para o site abrir também por duplo clique
   (file://) e na Vercel, sem build. Tudo fica no namespace window.LS.
   Para trocar o número de WhatsApp, edite apenas aqui (e os links wa.me no HTML).
   ========================================================= */
(function (LS) {
  'use strict';

  LS.config = {
    WHATSAPP_NUMBER: '5511933401221',

    /* Media queries (as mesmas usadas no CSS) */
    MQ: {
      wide: '(min-width: 901px)',
      /* telas onde o pin das métricas funciona bem */
      pin: '(min-width: 900px) and (min-height: 640px)'
    },

    /* Padrão de movimento: curvas e tempos únicos para o site inteiro */
    MOTION: {
      ease: 'expo.out',        // entradas
      easeInOut: 'expo.inOut', // máscaras
      base: 1,
      stagger: 0.1
    }
  };
})(window.LS = window.LS || {});
