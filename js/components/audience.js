/* Painel "Dados detalhados da audiência" (js/data/dados.js) */
(function (LS) {
  'use strict';

  var u = LS.utils;

  LS.initAudience = function (data) {
    var aud = data && data.audiencia;
    var box = u.qs('#audiencia');
    if (!aud || aud.mostrar !== true || !box) return;

    var kpis = u.qs('#aud-kpis');
    (aud.indicadores || []).forEach(function (k) {
      var item = u.create('div');
      item.appendChild(u.create('dt', { textContent: k.nome }));
      item.appendChild(u.create('dd', { textContent: k.valor }));
      kpis.appendChild(item);
    });

    var growth = aud.evolucao || [];
    var max = Math.max.apply(null, growth.map(function (g) { return g.seguidores; }).concat(1));
    var columns = u.qs('#aud-growth');
    growth.forEach(function (g) {
      var li = u.create('li');
      li.appendChild(u.create('b', { textContent: (g.seguidores / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + 'k' }));
      var track = u.create('span', { className: 'track' });
      var fill = u.create('i');
      fill.style.height = u.percent((g.seguidores / max) * 100) + '%';
      track.appendChild(fill);
      li.appendChild(track);
      li.appendChild(u.create('span', { textContent: g.mes }));
      columns.appendChild(li);
    });

    var demo = u.qs('#aud-demo');
    (aud.demografia || []).forEach(function (group) {
      var block = u.create('div', { className: 'demo-group' });
      block.appendChild(u.create('h4', { textContent: group.titulo }));
      group.itens.forEach(function (item) {
        var row = u.create('div', { className: 'bar' });
        row.appendChild(u.create('span', { textContent: item.nome }));
        var track = u.create('span', { className: 'track' });
        var fill = u.create('i');
        fill.style.width = u.percent(item.percentual) + '%';
        track.appendChild(fill);
        row.appendChild(track);
        row.appendChild(u.create('span', { textContent: u.percent(item.percentual) + '%' }));
        block.appendChild(row);
      });
      demo.appendChild(block);
    });

    // o aviso só some quando você marcar exemplo: false
    u.qs('#aud-flag').hidden = aud.exemplo === false;
    box.hidden = false;
  };
})(window.LS = window.LS || {});
