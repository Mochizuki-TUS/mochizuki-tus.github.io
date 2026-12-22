/* 図42.10　d(k) = (sin kx, sin ky, u + cos kx + cos ky) が Brillouin 域の全体で描く閉じた面．原点を包めば C ≠ 0．部品は assets/surf3d-figure.js
 * 赤：dz > u の側のふくらみ（向きづけの符号 +），青：dz < u の側（−）．C は下のバンド，四角形ごとの内積の積（Fukui–Hatsugai–Suzuki）で計算する */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, PI = Math.PI, INK = '#3d4852';
  function d(a, b, u) { return [Math.sin(a), Math.sin(b), u + Math.cos(a) + Math.cos(b)]; }
  function closed(u) { return Math.abs(u) < 1e-6 || Math.abs(Math.abs(u) - 2) < 1e-6; }
  var memo = {};
  var calc = {
    d: d,
    gap: function (u) { return 2 * Math.min(Math.abs(u + 2), Math.abs(u), Math.abs(u - 2)); },     /* 最小の 2|d| */
    chernRaw: function (u, N) {
      var s = [], i, j, tot = 0;
      for (i = 0; i < N; i++) { s.push([]); for (j = 0; j < N; j++) s[i].push(S.state(d(2 * PI * i / N, 2 * PI * j / N, u), -1)); }
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) { var p = (i + 1) % N, q = (j + 1) % N; tot += S.loopPhase([s[i][j], s[p][j], s[p][q], s[i][q]]); }
      return tot / (2 * PI);
    },
    chern: function (u) { if (closed(u)) return null; var k = u.toFixed(3); if (memo[k] == null) memo[k] = Math.round(calc.chernRaw(u, 20)); return memo[k]; }
  };
  function surface(u, half) {
    var n = 32, o = [], i, j, h = 2 * PI / n, P = [];
    function K(m) { return -PI + m * h; }
    for (i = 0; i <= n; i++) { P.push([]); for (j = 0; j <= n; j++) P[i].push(d(K(i), K(j), u)); }
    function put(q) {
      var z = 0; q.forEach(function (p) { z += (p[2] - u) / q.length; });
      var c = z > 0 ? ['#d98880', '#8e2f23'] : ['#7fa8d1', '#1f4e8c'];
      o.push({ t: 'poly', p: q, fill: c[0], a: half ? 0.6 : 0.34, line: c[1], la: half ? 0.35 : 0.25, lw: 0.5, shade: 0.45 });
    }
    for (i = 0; i < n; i++) for (j = half ? n / 2 : 0; j < n; j++) {
      var a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], e = P[i][j + 1], w = function (p) { return Math.abs(p[2] - u) < 1e-9; };
      if (w(a) && w(c)) { put([a, b, c]); put([a, c, e]); } else if (w(b) && w(e)) { put([a, b, e]); put([b, c, e]); } else put([a, b, c, e]);
    }
    if (half) [0, PI].forEach(function (y) {      /* 切り口（dy = 0）の円 */
      o.push({ t: 'line', p: V.circle(function (t) { return d(t, y, u); }, 64), color: y ? '#1f4e8c' : '#a93226', w: 2.2, bias: 0.02 });
    });
    return o;
  }
  Surf3D.define('ch42_d_surface', {
    layout: 'side', state: { u: -1, half: false }, calc: calc,
    controls: [
      { type: 'range', key: 'u', label: '<i>u</i>', min: -3, max: 3, step: 0.1, fmt: function (v) { return S.num(v, 1); } },
      { type: 'choice', key: 'half', label: '面の見せ方', options: [[false, '全体'], [true, '半分に切る（<i>d<sub>y</sub></i> ＞ 0）']] }
    ],
    readout: function (s) {
      var C = calc.chern(s.u), g = calc.gap(s.u);
      if (C === null) return '<div class="s3d-row"><span>ギャップ</span><b>0</b></div><p>原点が面の上にある．<i>C</i> は決まらない．</p>';
      return '<div class="s3d-row"><span>ギャップ（2|<b style="font-weight:700"><i>d</i></b>| の最小値）</span><b>' + g.toFixed(1) + '</b></div><div class="s3d-row"><span>下のバンドの Chern 数 <i>C</i></span><b>' + (C > 0 ? '+' : '') + S.num(C, 0) + '</b></div><p>' +
        (C === 0 ? '原点は面の外側にある．' : '原点は' + (C > 0 ? '上（赤）' : '下（青）') + 'のふくらみの内側にある．') + '</p>';
    },
    panels: [{
      w: 420, h: 560, half: 3.75, center: [0, 0, 0], view: { az: -58, el: 20 },
      items: function (s) {
        var o = surface(s.u, s.half);
        [[[1, 0, 0], 2.1, '/d_{x}/'], [[0, 1, 0], 2.1, '/d_{y}/'], [[0, 0, 1], 4.5, '/d_{z}/']].forEach(function (A) {
          var e = A[0], L = A[1], q = [], i;
          for (i = 0; i <= 30; i++) q.push(V.mul(e, -L + 2 * L * i / 30));
          o.push({ t: 'line', p: q, color: '#5b6673', w: 1.1 }, { t: 'arrow', a: V.mul(e, L), b: V.mul(e, L + 0.35), color: '#5b6673', w: 1.1, head: 9 }, { t: 'text', p: V.mul(e, L + 0.35), s: A[2], color: INK, dx: e[2] ? 16 : e[0] ? -4 : 6, dy: e[2] ? 0 : 13 });
        });
        o.push({ t: 'dot', p: [0, 0, 0], r: 5.5, color: '#111111', ring: '#ffffff', bias: 1.2 });
        return o;
      }
    }]
  });
})();
