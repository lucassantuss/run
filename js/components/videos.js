/* Vídeos do portfólio (js/data/dados.js): entram no começo da grade */
(function (LS) {
  'use strict';

  var u = LS.utils;

  LS.initVideos = function (data) {
    var grid = u.qs('#gallery-track');
    var videos = (data && data.videos) || [];
    if (!grid) return;

    videos.slice().reverse().forEach(function (v) {
      if (!u.isSafeUrl(v.url) || !v.miniatura) return;
      var card = u.externalLink(v.url, 'work');
      var mask = u.create('span', { className: 'mask' });
      mask.setAttribute('data-mask', '');
      mask.appendChild(u.create('img', { src: v.miniatura, alt: '', width: 800, height: 1100, loading: 'lazy', decoding: 'async' }));
      var body = u.create('span', { className: 'work-body' });
      body.setAttribute('data-reveal', '');
      body.appendChild(u.create('strong', { textContent: v.titulo || 'Vídeo' }));
      if (v.categoria) body.appendChild(u.create('span', { textContent: v.categoria }));
      body.appendChild(u.create('em', { textContent: 'Assistir no ' + (v.plataforma || 'site original') + ' ↗' }));
      card.appendChild(mask);
      card.appendChild(body);
      grid.insertBefore(card, grid.firstChild);
    });
  };
})(window.LS = window.LS || {});
