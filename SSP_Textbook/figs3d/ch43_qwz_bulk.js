/* 図43.2  Qi–Wu–Zhang 模型のバンド，4 つの TRIM の符号，Chern 数（plot2d-figure.js のデータ）
 * E± = ±√(sin²kx + sin²ky + m²)，m = u + cos kx + cos ky．軌道 1 の割合 = ½(1 ± m/|d|)（＋は上のバンド）
 * C は 40×40 に区切った格子の和（Plot2D.qwz.chern） */
(function () {
  'use strict';
  var Q = Plot2D.qwz, num = Plot2D.num, PI = Math.PI;
  var mix = Plot2D.ramp(['#17798c', '#a8a8a8', '#d06a00']);          /* 軌道 2 ← 半々 → 軌道 1 */
  var WORDS = {
    left: 'バンド（線の色は軌道の割合）', right: '4 つの点での <i>τ<sub>z</sub></i> の係数の符号',
    energy: 'エネルギー <i>E</i>', product: '符号の積', undef: '決まらない',
    gap: 'ギャップ', chern: 'Chern 数 <i>C</i>',
    closed: { '-2': 'Γ でギャップが閉じている．満ちたバンドが決まらないので，整数も決まらない．',
      '0': 'X と Y でギャップが閉じている．満ちたバンドが決まらないので，整数も決まらない．',
      '2': 'M でギャップが閉じている．満ちたバンドが決まらないので，整数も決まらない．' },
    open: ['4 点とも符号は −．どの点でも，下のバンドは軌道 1 である．', 'Γ だけ符号が違う．Γ でだけ，軌道 2 が下に来ている．',
      'M だけ符号が違う．M でだけ，軌道 1 が下に来ている．', '4 点とも符号は ＋．どの点でも，下のバンドは軌道 2 である．']
  };
  /* Γ → X → M → Γ */
  var path = [], S2 = Math.SQRT2, n = 60, i;
  for (i = 0; i < n; i++) path.push([i / n, PI * i / n, 0]);
  for (i = 0; i < n; i++) path.push([1 + i / n, PI, PI * i / n]);
  for (i = 0; i <= n; i++) path.push([2 + S2 * i / n, PI * (1 - i / n), PI * (1 - i / n)]);

  Plot2D.define('ch43_qwz_bulk', {
    maxWidth: 780,
    initial: { u: -3 },
    controls: [
      { slider: 'u', label: '<i>u</i>', min: -3.5, max: 3.5, step: 0.1, digits: 1 },
      { buttons: 'u', values: [-3, -2, -1, 0, 1, 2, 3], digits: 0 }
    ],
    compute: function (s) {
      var closed = Q.closed(s.u);
      return {
        closed: closed, gap: Q.gap(s.u), C: closed ? null : Math.round(Q.chern(s.u, 40)),
        band: path.map(function (p) {
          var d = Q.d(p[1], p[2], s.u), r = Math.hypot(d[0], d[1], d[2]);
          return { x: p[0], E: r, w: r < 1e-9 ? 0.5 : (1 + d[2] / r) / 2 };
        }),
        c: [s.u + 2, s.u, s.u, s.u - 2]
      };
    },
    status: function (s, m) {
      return Plot2D.items([[WORDS.gap, num(m.gap, 1)], [WORDS.chern, m.closed ? WORDS.undef : num(m.C, 0, true)]],
        m.closed ? WORDS.closed[String(Math.round(s.u))] : WORDS.open[s.u < -2 ? 0 : s.u < 0 ? 1 : s.u < 2 ? 2 : 3]);
    },
    probe: [-3, -2, -1, 0, 1, 2, 3].map(function (u) { return [{ u: u }, { closed: Q.closed(u), gap: 2, C: 1 }]; }),
    key: '<span><b style="background:#d06a00"></b>軌道 1</span><span><b style="background:#a8a8a8"></b>半々</span><span><b style="background:#17798c"></b>軌道 2</span>',
    panels: [
      { title: WORDS.left, flex: 1.45, height: 330,
        alt: function (s, m) { return 'u = ' + num(s.u, 1) + ' のときの，Γ→X→M→Γ に沿った 2 本のバンド．ギャップは ' + num(m.gap, 1); },
        draw: function (p, s, m) {
          var end = 2 + S2, a = p.axes({ box: [48, 8, 8, 32], x: [0, end], y: [-6, 6], yt: [-6, -4, -2, 0, 2, 4, 6].map(function (v) { return [v, num(v)]; }),
            xt: [[0, 'Γ'], [1, 'X'], [2, 'M'], [end, 'Γ']], yl: WORDS.energy, grid: true });
          [1, -1].forEach(function (sg) {
            for (var i = 1; i < m.band.length; i++) {
              var b = m.band[i - 1], c = m.band[i], w = (b.w + c.w) / 2;
              p.line([[a.X(b.x), a.Y(sg * b.E)], [a.X(c.x), a.Y(sg * c.E)]], { color: Plot2D.css(mix(sg > 0 ? w : 1 - w)), width: 3.2 });
            }
          });
          a.frame();
        } },
      { title: WORDS.right, flex: 1, height: 330,
        alt: function (s, m) { return ['Γ', 'X', 'Y', 'M'].map(function (t, i) { return t + ' ' + num(m.c[i], 1, true); }).join('，') + '．Chern 数 ' + (m.closed ? WORDS.undef : m.C); },
        draw: function (p, s, m) {
          var cx = p.W / 2, h = Math.min(74, p.W * 0.24), T = 40, D = T + 2 * h - 12;
          var at = [['Γ', cx - h, D, '<i>u</i>+2'], ['X', cx + h, D, '<i>u</i>'], ['Y', cx - h, T, '<i>u</i>'], ['M', cx + h, T, '<i>u</i>\u22122']];
          p.line([[cx - h, D], [cx + h, D], [cx + h, T], [cx - h, T]], { color: '#b9c0c0', width: 1.2, close: true });
          at.forEach(function (q, i) {
            var c = m.c[i], zero = Math.abs(c) < 1e-9, pos = c > 0, up = q[2] === T;
            p.dot(q[1], q[2], 16, { fill: zero ? '#fff' : pos ? '#333' : '#fff', color: zero ? '#b00020' : '#333', width: zero ? 2.5 : 1.8 });
            p.text(zero ? '0' : pos ? '＋' : '−', q[1], q[2], { px: 17, color: zero ? '#b00020' : pos ? '#fff' : '#333' });
            p.text(q[0], q[1] + (q[1] < cx ? -31 : 31), q[2], { px: 16 });
            p.text(q[3] + ' = ' + num(c, 1, true), q[1], q[2] + (up ? -27 : 28), { px: 14, color: '#333' });
          });
          var y = D + 68, prod = m.c.reduce(function (t, c) { return t * c; }, 1);
          p.text(WORDS.product + '　' + (m.closed ? '0' : prod > 0 ? '＋' : '−'), cx, y, {});
          p.text('<i>C</i> = ' + (m.closed ? '？' : num(m.C, 0, true)), cx, y + 32, { px: 22, color: m.closed ? '#b00020' : '#111' });
        } }
    ]
  });
})();
