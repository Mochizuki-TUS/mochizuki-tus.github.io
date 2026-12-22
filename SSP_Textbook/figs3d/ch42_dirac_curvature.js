/* 図42.5  質量のある Dirac 模型の Berry 曲率（plot2d-figure.js のデータ．v = 1，ky = 0 の断面）
 * E± = ±√(m² + k²)，下のバンドの Ω_z = m / [2 (m² + k²)^{3/2}] */
(function () {
  'use strict';
  var num = Plot2D.num, xs = [], i;
  for (i = -400; i <= 400; i++) xs.push(i / 200);
  var WORDS = {
    band: 'バンドのエネルギー <i>E</i><sub>±</sub>', curv: '下のバンドの Berry 曲率 <i>Ω<sub>z</sub></i>', gap: 'ギャップ', peak: '<i>k</i> = 0 の曲率', phase: '平面全体で足した曲率',
    zero: 'ギャップが 0．<i>k</i> = 0 の曲率は決まらない．', plus: '<i>m</i> が正なので，曲率は山になる．', minus: '<i>m</i> が負なので，曲率は谷になる．', cut: '先は図の外に出ている．', mid: 'ギャップが 0．曲率は決まらない'
  };
  function omega(k, m) { return m / (2 * Math.pow(m * m + k * k, 1.5)); }
  var XT = [-2, -1, 0, 1, 2].map(function (v) { return [v, num(v)]; });
  Plot2D.define('ch42_dirac_curvature', {
    maxWidth: 560, stack: true,
    initial: { m: 0.5 },
    controls: [
      { slider: 'm', label: '<i>m</i>', min: -1, max: 1, step: 0.05, digits: 2 },
      { buttons: 'm', values: [-0.5, -0.25, 0, 0.25, 0.5], digits: 2 }
    ],
    compute: function (s) { return { peak: s.m ? omega(0, s.m) : null }; },
    status: function (s, m) {
      return Plot2D.items([[WORDS.gap, num(2 * Math.abs(s.m), 2)], [WORDS.peak, s.m ? num(m.peak, 2, true) : '\u2014'],
        [WORDS.phase, s.m ? (s.m > 0 ? '+π' : '\u2212π') : '\u2014']],
        !s.m ? WORDS.zero : (s.m > 0 ? WORDS.plus : WORDS.minus) + (Math.abs(m.peak) > 8 + 1e-9 ? WORDS.cut : ''));
    },
    probe: [-0.1, 0, 0.5].map(function (m) { return [{ m: m }, { peak: m ? omega(0, m) : null }]; }),
    panels: [
      { title: WORDS.band, height: 205,
        alt: function (s) { return 'm = ' + num(s.m, 2) + ' のときの上下 2 本のバンド．ギャップは ' + num(2 * Math.abs(s.m), 2); },
        draw: function (p, s) {
          var a = p.axes({ box: [52, 8, 10, 28], x: [-2, 2], y: [-2.5, 2.5], xt: XT, yt: [-2, -1, 0, 1, 2].map(function (v) { return [v, num(v)]; }), yl: '<i>E</i>', grid: true });
          [1, -1].forEach(function (sg) { a.curve(xs, xs.map(function (k) { return sg * Math.hypot(k, s.m); }), { color: '#444', width: 2.6 }); });
        } },
      { title: WORDS.curv, height: 235,
        alt: function (s, m) { return s.m ? 'k = 0 の曲率は ' + num(m.peak, 2, true) : WORDS.mid; },
        draw: function (p, s) {
          var a = p.axes({ box: [52, 8, 10, 48], x: [-2, 2], y: [-8, 8], xt: XT, yt: [-8, -4, 0, 4, 8].map(function (v) { return [v, num(v)]; }), xl: '<i>k<sub>x</sub></i>', yl: '<i>Ω<sub>z</sub></i>', grid: true });
          p.line([[a.L, a.Y(0)], [a.R, a.Y(0)]], { color: '#999', width: 1 });
          if (!s.m) { p.text(WORDS.mid, (a.L + a.R) / 2, a.Y(3.6), { color: '#b00020', halo: true }); return; }
          var col = s.m > 0 ? '#b2182b' : '#2166ac', ys = xs.map(function (k) { return omega(k, s.m); });
          a.inside(function () {
            p.line([[a.X(-2), a.Y(0)]].concat(xs.map(function (k, i) { return [a.X(k), a.Y(ys[i])]; }), [[a.X(2), a.Y(0)]]), { fill: s.m > 0 ? 'rgba(178,24,43,.16)' : 'rgba(33,102,172,.16)', close: true });
            a.curve(xs, ys, { color: col, width: 2.6 });
          });
          a.frame();
        } }
    ]
  });
})();
