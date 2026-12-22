/* 図42.9  Qi–Wu–Zhang 模型の Berry 曲率と Chern 数（plot2d-figure.js のデータ）
 * 下のバンドの Ω_z = ½ d·(∂x d × ∂y d)/|d|³．C は 40×40 に区切った格子の和（42.8節のプログラムと同じ方法） */
(function () {
  'use strict';
  var Q = Plot2D.qwz, num = Plot2D.num, PI = Math.PI, N = 121;
  var col = Plot2D.ramp(['#1b4f91', '#6fa3d0', '#ffffff', '#e08a78', '#a01226']), LO = '#1f4e8c', RED = '#b00020';
  var WORDS = {
    map: '<i>Ω<sub>z</sub></i>（赤が正，青が負）', stair: '全部足して 2π で割った <i>C</i> と，ギャップ', gap: 'ギャップ', chern: 'Chern 数 <i>C</i>', undef: '決まらない', max: '色の上限',
    closed: 'ギャップが 0．<i>C</i> は決まらない．', zero: '正の部分と負の部分が，ちょうど打ち消し合う．', plus: '合計は +2π である．', minus: '合計は \u22122π である．'
  };
  Plot2D.define('ch42_chern_u', {
    maxWidth: 780,
    initial: { u: -1 },
    controls: [
      { slider: 'u', label: '<i>u</i>', min: -3, max: 3, step: 0.1, digits: 1 },
      { buttons: 'u', values: [-3, -2, -1, 0, 1, 2, 3], digits: 0 }
    ],
    compute: function (s) {
      var m = { closed: Q.closed(s.u), gap: Q.gap(s.u), map: [], max: 0 }, i, j;
      if (m.closed) return m;
      m.C = Math.round(Q.chern(s.u, 40));
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var v = Q.omega(-PI + 2 * PI * i / (N - 1), -PI + 2 * PI * j / (N - 1), s.u);
        m.map.push(v); m.max = Math.max(m.max, Math.abs(v));
      }
      return m;
    },
    status: function (s, m) {
      return Plot2D.items([[WORDS.gap, num(m.gap, 1)], [WORDS.chern, m.closed ? WORDS.undef : num(m.C, 0, true)]],
        m.closed ? WORDS.closed : m.C > 0 ? WORDS.plus : m.C < 0 ? WORDS.minus : WORDS.zero);
    },
    probe: [[true, 0], [false, 0], [false, 1], [false, -1]].map(function (t) { return [{}, { closed: t[0], C: t[1], gap: 2 }]; }),
    panels: [
      { title: WORDS.map, flex: 1, height: 372,
        alt: function (s, m) { return m.closed ? 'ギャップが 0 で，Berry 曲率は決まらない' : 'u = ' + num(s.u, 1) + ' のときの Berry 曲率の色の図．大きさの最大は ' + num(m.max, 2); },
        draw: function (p, s, m) {
          var T = [[-PI, '\u2212π'], [0, '0'], [PI, 'π']];
          var a = p.axes({ box: [46, 8, 12, 98], x: [-PI, PI], y: [-PI, PI], xt: T, yt: T, xl: '<i>k<sub>x</sub></i>', yl: '<i>k<sub>y</sub></i>', ylx: 14, equal: true });
          if (m.closed) { p.text('ギャップが 0', (a.L + a.R) / 2, (a.T + a.D) / 2, { color: RED }); return; }
          p.raster(a, N, N, function (i, j) { return col(0.5 + 0.5 * m.map[j * N + i] / m.max); });
          a.frame();
          var y = a.D + 58, w = Math.min(150, (a.R - a.L) * 0.6), cx = (a.L + a.R) / 2, g = p.g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
          for (var i = 0; i <= 8; i++) g.addColorStop(i / 8, Plot2D.css(col(i / 8)));
          p.line([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2, y + 12], [cx - w / 2, y + 12]], { fill: g, color: '#666', width: 1, close: true });
          p.text(num(-m.max, 2), cx - w / 2 - 6, y + 6, { px: 14, align: 'right' });
          p.text(num(m.max, 2, true), cx + w / 2 + 6, y + 6, { px: 14, align: 'left' });
          p.text('0', cx, y + 16, { px: 14, base: 'top' });
        } },
      { title: WORDS.stair, flex: 1, height: 372,
        alt: function (s, m) { return 'u に対する Chern 数の階段と，ギャップ．いまの u は ' + num(s.u, 1); },
        draw: function (p, s, m) {
          var XT = [-3, -2, -1, 0, 1, 2, 3], a = p.axes({ box: [48, 8, 10, 198], x: [-3, 3], y: [-1.5, 1.5], xt: XT.map(function (v) { return [v, '']; }),
            yt: [-1, 0, 1].map(function (v) { return [v, num(v, 0, true)]; }), yl: '<i>C</i>' });
          var b = p.axes({ box: [48, 192, 10, 50], x: [-3, 3], y: [0, 2.4], xt: XT.map(function (v) { return [v, num(v)]; }), yt: [0, 1, 2].map(function (v) { return [v, String(v)]; }), xl: '<i>u</i>', yl: WORDS.gap });
          [-2, 0, 2].forEach(function (x) { [a, b].forEach(function (q) { p.line([[q.X(x), q.T], [q.X(x), q.D]], { color: '#bbb', dash: [3, 4] }); }); });
          [[-3, -2, 0], [-2, 0, 1], [0, 2, -1], [2, 3, 0]].forEach(function (t) { a.curve([t[0], t[1]], [t[2], t[2]], { color: LO, width: 3.2, cap: 'butt' }); });
          b.curve([-3, -2, -1, 0, 1, 2, 3], [2, 0, 2, 0, 2, 0, 2], { color: '#444', width: 2.4 });
          [a, b].forEach(function (q) { p.line([[q.X(s.u), q.T], [q.X(s.u), q.D]], { color: '#7b2d3b', width: 1.5 }); });
          if (!m.closed) p.dot(a.X(s.u), a.Y(m.C), 6, { fill: '#fff', color: '#7b2d3b', width: 2.6 });
          p.dot(b.X(s.u), b.Y(m.gap), 6, { fill: '#fff', color: '#7b2d3b', width: 2.6 });
        } }
    ]
  });
})();
