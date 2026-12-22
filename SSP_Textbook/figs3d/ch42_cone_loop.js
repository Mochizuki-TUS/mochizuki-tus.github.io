/* 図42.3　円錐の上を 1 周する輪：角 θ と点の数 N．赤：大円の弧で結んだ N 角形，青：N → ∞ の円．部品は assets/surf3d-figure.js
 * γ = −N arg(cos²(θ/2) + sin²(θ/2) e^{2πi/N})（折り返さない），立体角は N 角形の +z 側 */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, D = Math.PI / 180, RED = '#c0392b', BLUE = '#1f6fb5', INK = '#3d4852', NAVY = '#1f4e8c';
  function sph(t, p) { return [Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)]; }
  var calc = {
    gamma: function (th, N) {
      var c = Math.cos(th * D / 2), s = Math.sin(th * D / 2), f = 2 * Math.PI / N;
      return -N * Math.atan2(s * s * Math.sin(f), c * c + s * s * Math.cos(f));
    },
    gammaProduct: function (th, N) {     /* 内積の積から（−π〜π に折り返した値） */
      var L = [], j; for (j = 0; j < N; j++) L.push(S.state(sph(th * D, 2 * Math.PI * j / N), 1)); return S.loopPhase(L);
    },
    solidAngle: function (th, N) {       /* 三角形（+z，n_0，n_1）の立体角の N 倍 */
      var a = sph(th * D, 0), b = sph(th * D, 2 * Math.PI / N), z = [0, 0, 1];
      return N * 2 * Math.atan2(V.dot(z, V.cross(a, b)), 1 + V.dot(a, b) + V.dot(b, z) + V.dot(z, a));
    },
    limit: function (th) { return -Math.PI * (1 - Math.cos(th * D)); }
  };
  function row(a, v) { return '<div class="s3d-row"><span>' + a + '</span><b>' + S.num(v, 4) + '</b></div>'; }
  Surf3D.define('ch42_cone_loop', {
    layout: 'side', state: { th: 60, N: 3 }, calc: calc,
    controls: [
      { type: 'range', key: 'th', label: '<i>z</i> 軸となす角 <i>θ</i>', min: 10, max: 170, step: 1, fmt: function (v) { return v + '°'; } },
      { type: 'range', key: 'N', label: '点の数 <i>N</i>', min: 3, max: 60, step: 1, fmt: function (v) { return String(v); } }
    ],
    readout: function (s) {
      return row('<i>γ</i>/π（内積の積から）', calc.gamma(s.th, s.N) / Math.PI) +
        row('−（<i>N</i> 角形の立体角）/2π', -calc.solidAngle(s.th, s.N) / (2 * Math.PI)) +
        row('極限 −(1−cos <i>θ</i>)', calc.limit(s.th) / Math.PI);
    },
    panels: [{
      w: 460, h: 440, half: 1.55, shift: [0, 0.08], view: { az: 35, el: 24 },
      items: function (s) {
        var o = [{ t: 'disc', p: [0, 0, 0], R: 1, fill: '#e9edf2', a: 0.6, line: '#8a96a3', lw: 1.2 }], t = s.th * D, N = s.N, f = 2 * Math.PI / N, j, k, m;
        var n = []; for (j = 0; j < N; j++) n.push(sph(t, j * f));
        [0, 30, 60, 90, 120, 150].forEach(function (p) { o.push({ t: 'line', p: V.circle(function (q) { return sph(q, p * D); }, 72), color: '#8a96a3', w: 0.7, a: 0.45, back: 0.35, bias: -0.004 }); });
        [30, 60, 90, 120, 150].forEach(function (h) { o.push({ t: 'line', p: V.circle(function (q) { return sph(h * D, q); }, 72), color: '#8a96a3', w: 0.7, a: 0.45, back: 0.35, bias: -0.004 }); });
        /* N 角形の内側（+z 側）：方位角 φ ごとに，大円の弧の極角 Θ(φ) まで塗る */
        var sub = Math.max(1, Math.ceil(48 / N)), P = [], nr = 9, c = V.cross(n[0], n[1 % N]);
        for (j = 0; j < N; j++) for (k = 0; k < sub; k++) P.push([j, k * f / sub]);
        P.push([N - 1, f]);
        P = P.map(function (q) {
          var edge = Math.atan2(c[2], -(c[0] * Math.cos(q[1]) + c[1] * Math.sin(q[1]))), col = [], i;
          for (i = 0; i <= nr; i++) col.push(sph(edge * i / nr, q[0] * f + q[1]));
          return col;
        });
        o = o.concat(V.mesh(P, { fill: '#e8998d', a: 0.42, line: '#e8998d', la: 0.25, lw: 0.5, shade: 0.3 }));
        o.push({ t: 'line', p: [[0, 0, -1.3], [0, 0, 1]], color: '#8a96a3', w: 1, dash: [4, 3] }, { t: 'arrow', a: [0, 0, 1], b: [0, 0, 1.4], color: '#8a96a3', w: 1.2, head: 8 },
          { t: 'text', p: [0, 0, 1.5], s: '/z/', color: INK });
        [['/x/', [1, 0, 0]], ['/y/', [0, 1, 0]]].forEach(function (A) {
          o.push({ t: 'line', p: [V.mul(A[1], -1), A[1]], color: '#8a96a3', w: 1, dash: [4, 3], bias: -0.01 }, { t: 'arrow', a: A[1], b: V.mul(A[1], 1.3), color: '#8a96a3', w: 1.2, head: 8 }, { t: 'text', p: V.mul(A[1], 1.42), s: A[0], color: INK });
        });
        o.push({ t: 'line', p: V.circle(function (q) { return sph(t, q); }, 96), color: BLUE, w: 2.2, back: 0.45, bias: 0.012 });
        for (j = 0; j < N; j++) {
          m = V.arc(n[j], n[(j + 1) % N], Math.max(2, Math.ceil(60 / N)));
          o.push({ t: 'line', p: m, color: RED, w: 2.8, back: 0.45, bias: 0.02 });
          if (N <= 12) {
            o.push({ t: 'arrow', a: [0, 0, 0], b: n[j], color: NAVY, w: 2, head: 11, back: 0.5, bias: 0.015 });
          } else o.push({ t: 'line', p: [[0, 0, 0], V.mul(n[j], 0.5), n[j]], color: NAVY, w: 0.9, a: 0.55, back: 0.5 });
          o.push({ t: 'dot', p: n[j], r: N <= 12 ? 4 : 2.6, color: RED, back: 0.5, bias: 0.03 });
        }
        /* 進む向き：最初の辺の中ほど */
        m = V.arc(n[0], n[1], 12); k = N <= 6 ? 8 : 12;
        o.push({ t: 'arrow', a: m[k - 3], b: m[k], color: RED, w: 2.8, head: N <= 24 ? 13 : 9, back: 0.5, bias: 0.05 });
        /* 角 θ の印（x z 面の中） */
        var g = [], G; for (j = 0; j <= 20; j++) g.push(V.mul(sph(t * j / 20, 0), 0.34));
        G = V.mul(sph(t / 2, 0), 0.5);
        o.push({ t: 'line', p: g, color: INK, w: 1.4, bias: 0.02 }, { t: 'text', p: G, s: '/θ/', size: 15, color: INK });
        return o;
      }
    }]
  });
})();
