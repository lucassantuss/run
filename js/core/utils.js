/* Funções pequenas compartilhadas */
(function (LS) {
  'use strict';

  var utils = {
    qs: function (selector, scope) { return (scope || document).querySelector(selector); },
    qsa: function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); },

    create: function (tag, props) {
      var el = document.createElement(tag);
      Object.keys(props || {}).forEach(function (k) { el[k] = props[k]; });
      return el;
    },

    externalLink: function (url, className, text) {
      return utils.create('a', { href: url, className: className, textContent: text || '', target: '_blank', rel: 'noopener' });
    },

    isSafeUrl: function (url) { return /^https:\/\//i.test(url || ''); },

    percent: function (n) { return Math.max(0, Math.min(100, Number(n) || 0)); },

    /* Google Analytics (só dispara se o gtag existir na página) */
    track: function (name, params) {
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
    }
  };

  LS.utils = utils;
})(window.LS = window.LS || {});
