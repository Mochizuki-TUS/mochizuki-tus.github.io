/* 図44.3  相互作用の強さと準位の交差（plot2d-figure.js のデータ．模式図）
 * 2×2 の行列 [[Ez, xζ/√2], [xζ/√2, Exy − xζ/2]] の固有値（eV）．＋：Ez = 0.1938，Exy = 0.6164．−：Ez = 0，Exy = −0.8978．ζ = 0.8368
 * 占有されている 14 対のうち 13 対（− が 7，＋ が 6）は変わらず，いちばん上の 1 対が，交差の前は −，後は ＋ */
(function () {
  'use strict';
  var num = Plot2D.num, ZETA = 0.8368, PL = '#7b2d3b', MI = '#1f4e8c', RED = '#b00020';
  var LEVEL = { p: [0.1938, 0.6164], m: [0, -0.8978] };
  var WORDS = {
    graph: 'Γ 点の準位（模式図）', pairs: '占有されている 14 対の偶奇', energy: 'エネルギー（eV）', x: '相互作用の強さ', real: '本物の結晶',
    gap: '2 つの準位の間隔', delta: 'Γ 点の <i>δ</i>', undef: '決まらない', count: '− の対の数',
    kind: ['ふつうの絶縁体', 'トポロジカル絶縁体'],
    note: ['＋ の準位が上，− の準位が下にある．', '− の準位が上に来て，順序が入れ替わっている．', '2 つの準位が重なる．ギャップが閉じていて，決まらない．']
  };
  /* [低いほう, 高いほう] */
  function eig(c, x) {
    var a = c[0], d = c[1] - x * ZETA / 2, b = x * ZETA / Math.SQRT2, r = Math.hypot((a - d) / 2, b);
    return [(a + d) / 2 - r, (a + d) / 2 + r];
  }
  function calc(x) {
    var p = eig(LEVEL.p, x), m = eig(LEVEL.m, x);
    return { p: p[0], p2: p[1], m: m[1], m2: m[0], gap: p[0] - m[1], minus: p[0] > m[1] ? 8 : 7 };
  }
  var lo = 0, hi = 1, i, xs = [], rows;
  for (i = 0; i < 60; i++) { var h = (lo + hi) / 2; if (calc(h).gap > 0) lo = h; else hi = h; }
  for (i = 0; i <= 120; i++) xs.push(i / 100);
  rows = xs.map(calc);

  Plot2D.define('ch44_levels', {
    maxWidth: 780, cross: lo,
    initial: { x: 0 },
    controls: [
      { slider: 'x', label: '強さ', min: 0, max: 1.2, step: 0.01, digits: 3 },
      { buttons: 'x', values: [0, lo, 1], digits: 1 }      /* まん中は交差の値そのもの（0.4027） */
    ],
    compute: function (s) {
      var m = calc(s.x);
      m.state = Math.abs(m.gap) < 1e-9 ? 2 : m.gap > 0 ? 0 : 1;         /* 2：ちょうど交差（ボタンでだけ選べる） */
      return m;
    },
    status: function (s, m) {
      return Plot2D.items([[WORDS.gap, num(Math.abs(m.gap), m.state < 2 && Math.abs(m.gap) < 0.01 ? 3 : 2) + ' eV'], [WORDS.delta, m.state === 2 ? WORDS.undef : m.state ? '\u22121' : '+1']], WORDS.note[m.state]);
    },
    probe: [0, 1, 2].map(function (t) { return [{}, { gap: 0.2, state: t }]; }),
    key: '<span><b style="background:' + PL + '"></b>＋ の準位</span><span><b style="background:' + MI + '"></b>− の準位</span><span>細い線：押す側の準位</span>',
    panels: [
      { title: WORDS.graph, flex: 1.5, height: 350,
        alt: function (s, m) { return '強さ ' + num(s.x, 3) + ' のとき，＋ の準位は ' + num(m.p, 2) + ' eV，− の準位は ' + num(m.m, 2) + ' eV'; },
        draw: function (p, s, m) {
          var a = p.axes({ box: [58, 8, 16, 50], x: [0, 1.2], y: [-1.8, 1.1], xt: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2].map(function (v) { return [v, v ? num(v, 1) : '0']; }),
            yt: [-1.5, -1, -0.5, 0, 0.5, 1].map(function (v) { return [v, v ? num(v, 1) : '0']; }), xl: WORDS.x, yl: WORDS.energy });
          p.line([[a.X(1), a.T], [a.X(1), a.D]], { color: '#999', dash: [3, 4], width: 1.2 });
          p.line([[a.X(s.x), a.T], [a.X(s.x), a.D]], { color: '#333', width: 1.4 });
          p.text(WORDS.real, a.X(1) - 5, a.Y(-1.0), { px: 14, align: 'right', color: '#555', halo: true });
          a.inside(function () {
            [['p2', PL, 1.3], ['m2', MI, 1.3], ['p', PL, 3.4], ['m', MI, 3.4]].forEach(function (t) {
              a.curve(xs, rows.map(function (r) { return r[t[0]]; }), { color: t[1], width: t[2] });
            });
          });
          [['GM3+', 0.6164, -13, PL], ['GM1+', 0.1938, -13, PL], ['GM2\u2212', 0, 14, MI], ['GM3\u2212', -0.8978, -13, MI]].forEach(function (t) {
            p.text(t[0], a.X(0) + 8, a.Y(t[1]) + t[2], { px: 14, align: 'left', color: t[3], halo: true });
          });
          a.frame();
          p.dot(a.X(s.x), a.Y(m.m), 6, { fill: '#fff', color: MI, width: 2.8 });
          p.dot(a.X(s.x), a.Y(m.p), 6, { fill: '#fff', color: PL, width: 2.8 });
        } },
      { title: WORDS.pairs, flex: 1, height: 250,
        alt: function (s, m) { return m.state === 2 ? WORDS.note[2] : '− の対は ' + m.minus + ' 個．' + WORDS.kind[m.state]; },
        draw: function (p, s, m) {
          var d = Math.min(36, (p.W - 8) / 7), x0 = p.W / 2 - 3 * d, r = d * 0.38, cx = p.W / 2;
          for (var k = 0; k < 14; k++) {
            var top = k === 13, sg = top ? (m.state === 2 ? 0 : m.state ? 1 : -1) : k < 7 ? -1 : 1, x = x0 + (k % 7) * d, y = 28 + (k < 7 ? 0 : 1) * (d + 4);
            if (top) p.dot(x, y, r + 4, { color: '#222', width: 1.6 });
            p.dot(x, y, r, { fill: sg ? (sg > 0 ? PL : MI) : '#fff', color: sg ? (sg > 0 ? PL : MI) : RED, width: 1.5 });
            p.text(sg ? (sg > 0 ? '＋' : '−') : '？', x, y, { px: 15, color: sg ? '#fff' : RED });
          }
          var c = m.state === 2;
          p.text(WORDS.count + '　' + (c ? '？' : m.minus), cx, 128, { color: c ? RED : '#222' });
          p.text(c ? '<i>δ</i> = ？' : '<i>δ</i> = (\u22121)<sup>' + m.minus + '</sup> = ' + (m.state ? '\u22121' : '+1'), cx, 164, { px: 20, color: c ? RED : '#111' });
          p.text(c ? WORDS.undef : WORDS.kind[m.state], cx, 204, { px: 17, color: c ? RED : '#111' });
        } }
    ],
    _test: { calc: calc }
  });
})();
