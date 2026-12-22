/* 図43.9  HgTe の井戸の厚さと，準位の順序（plot2d-figure.js のデータ．模式図）
 * M(d) は，表43.2 の計算値（5.5 nm で +9，7.0 nm で −10 meV）と，実験の臨界の厚さ 6.3 nm での 0 の 3 点を通る 2 次式（模式）
 * E±(k) = ±√((A k)² + (M − B k²)²)，A = 3.7 eV Å，B = −60 eV Å²．E1 の割合 = ½(1 ± (M − B k²)/|E|)（＋は上のバンド） */
(function () {
  'use strict';
  var num = Plot2D.num, DC = 6.3, A = 3700, B = -60000;                /* meV Å，meV Å² */
  var E1 = '#d06a00', H1 = '#17798c', UP = '#7b2d3b', LO = '#1f4e8c', mix = Plot2D.ramp([H1, '#a8a8a8', E1]);
  var WORDS = {
    level: '<i>k</i> = 0 の準位（模式図）', band: '<i>k</i> = 0 の近くのバンド', sample: '試料のエッジ', energy: 'エネルギー（meV）',
    d: '井戸の厚さ <i>d</i>（nm）', k: '<i>k</i>（Å<sup>−1</sup>）', order: '<i>k</i> = 0 で上にある準位', gap: 'ギャップ', G: '2 端子のコンダクタンス（計算）<i>G</i>', same: '同じ高さ',
    thin: '正常な順序．ふつうの絶縁体で，エッジに電流は流れない．', at: '2 つの準位が交差する．ギャップが閉じる境目である．',
    thick: '逆の順序．量子スピン Hall 絶縁体で，どちらのエッジにも逆向きの 2 本がある．', none: '電流は流れない', closed: 'ギャップが 0', top: '上のエッジ', bottom: '下のエッジ'
  };
  function M(d) { var x = d - DC; return -x * (11.25 + 34 / 21 + 85 / 42 * x); }
  function band(k, m) { var t = m - B * k * k, e = Math.hypot(A * k, t); return { E: e, w: e < 1e-9 ? 0.5 : (1 + t / e) / 2 }; }
  var ds = [];
  for (var i = 0; i <= 60; i++) ds.push(5 + i / 20);
  Plot2D.define('ch43_hgte', {
    maxWidth: 860,
    initial: { d: 5.5 },
    controls: [
      { slider: 'd', label: '<i>d</i>', min: 5, max: 8, step: 0.1, digits: 1, unit: 'nm' },
      { buttons: 'd', values: [5.5, 6.3, 7.0], digits: 1, unit: 'nm' }
    ],
    compute: function (s) {
      var m = Math.abs(s.d - DC) < 1e-9 ? 0 : M(s.d), b = [];
      for (var i = -60; i <= 60; i++) { var k = i * 0.0005, q = band(k, m); q.k = k; b.push(q); }
      return { M: m, side: m > 0 ? 'thin' : m < 0 ? 'thick' : 'at', band: b };
    },
    status: function (s, m) {
      return Plot2D.items([[WORDS.order, m.side === 'thin' ? 'E1' : m.side === 'thick' ? 'H1' : WORDS.same],
        [WORDS.gap, num(2 * Math.abs(m.M), 0) + ' meV'],
        [WORDS.G, m.side === 'thin' ? '0' : m.side === 'thick' ? '2<i>e</i><sup>2</sup>/<i>h</i>' : '\u2014']], WORDS[m.side]);
    },
    probe: ['thin', 'at', 'thick'].map(function (t) { return [{}, { side: t, M: 10 }]; }),
    key: '<span><b style="background:' + E1 + '"></b>E1（主に <i>s</i> 軌道）</span><span><b style="background:' + H1 + '"></b>H1（<i>p</i> 軌道）</span>',
    panels: [
      { title: WORDS.level, flex: 1.15, height: 290,
        alt: function (s, m) { return '井戸の厚さ ' + num(s.d, 1) + ' nm．E1 は ' + num(m.M, 0, true) + ' meV，H1 は ' + num(-m.M, 0, true) + ' meV'; },
        draw: function (p, s, m) {
          var a = p.axes({ box: [60, 8, 10, 50], x: [5, 8], y: [-30, 30], xt: [5, 6, 7, 8].map(function (v) { return [v, String(v)]; }),
            yt: [-30, -20, -10, 0, 10, 20, 30].map(function (v) { return [v, num(v)]; }), xl: WORDS.d, yl: WORDS.energy });
          p.line([[a.X(DC), a.T], [a.X(DC), a.D]], { color: '#999', dash: [3, 4], width: 1.2 });
          p.text('6.3 nm', a.X(DC) + 5, a.T + 14, { align: 'left', px: 14, color: '#555', halo: true });
          p.line([[a.X(s.d), a.T], [a.X(s.d), a.D]], { color: '#333', width: 1.4 });
          [[1, E1, 'E1'], [-1, H1, 'H1']].forEach(function (t) {
            a.curve(ds, ds.map(function (d) { return t[0] * M(d); }), { color: t[1], width: 3.2 });
            p.text(t[2], a.X(7.65), a.Y(t[0] * M(7.65)) - 30 * t[0], { color: t[1], halo: true });
            p.dot(a.X(s.d), a.Y(t[0] * m.M), 5.5, { fill: '#fff', color: t[1], width: 2.6 });
          });
          a.frame();
        } },
      { title: WORDS.band, flex: 1.1, height: 290,
        alt: function (s, m) { return 'k = 0 の近くの 2 本のバンド．ギャップは ' + num(2 * Math.abs(m.M), 0) + ' meV'; },
        draw: function (p, s, m) {
          var a = p.axes({ box: [68, 8, 10, 50], x: [-0.03, 0.03], y: [-100, 100], xt: [-0.02, 0, 0.02].map(function (v) { return [v, v ? num(v, 2) : '0']; }),
            yt: [-100, -50, 0, 50, 100].map(function (v) { return [v, num(v)]; }), xl: WORDS.k, yl: WORDS.energy });
          a.inside(function () {
            [1, -1].forEach(function (sg) {
              for (var i = 1; i < m.band.length; i++) {
                var b = m.band[i - 1], c = m.band[i], w = (b.w + c.w) / 2;
                p.line([[a.X(b.k), a.Y(sg * b.E)], [a.X(c.k), a.Y(sg * c.E)]], { color: Plot2D.css(mix(sg > 0 ? w : 1 - w)), width: 3.2 });
              }
            });
          });
          a.frame();
        } },
      { title: WORDS.sample, flex: 0.85, height: 230,
        alt: function (s, m) { return WORDS[m.side]; },
        draw: function (p, s, m) {
          var w = Math.min(p.W - 12, 240), L = (p.W - w) / 2, R = L + w, T = 34, D = 190, mid = (T + D) / 2, cx = p.W / 2;
          p.text(WORDS.top, cx, T - 14, { px: 14, color: '#555' });
          p.text(WORDS.bottom, cx, D + 15, { px: 14, color: '#555' });
          p.line([[L, T], [R, T], [R, D], [L, D]], { fill: '#f3f2ee', color: '#777', width: 1.6, close: true });
          if (m.side === 'thick') {
            [[T + 16, 1, UP], [T + 38, -1, LO], [D - 38, 1, LO], [D - 16, -1, UP]].forEach(function (t) {
              p.arrow(t[1] > 0 ? L + 14 : R - 14, t[0], t[1] > 0 ? R - 14 : L + 14, t[0], { color: t[2] });
            });
            p.text('<i>G</i> = 2<i>e</i><sup>2</sup>/<i>h</i>', cx, mid, { px: 19 });
          } else if (m.side === 'thin') {
            p.text('<i>G</i> = 0', cx, mid - 11, { px: 19 });
            p.text(WORDS.none, cx, mid + 15, { color: '#444' });
          } else p.text(WORDS.closed, cx, mid, { color: '#b00020' });
        } }
    ]
  });
})();
