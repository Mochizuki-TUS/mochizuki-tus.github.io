/* 図44.5　rhombohedral-R の Brillouin 域（Bi2Te3 の形，引き伸ばしなし），8 つの TRIM の δ，層に平行な表面への射影．部品は assets/surf3d-figure.js
 * 単位は Å⁻¹（2π 込み）．域の頂点と面は，逆格子から数値で作った Wigner–Seitz 胞（面 14，頂点 24） */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, PLUS = '#7b2d3b', MINUS = '#1f4e8c', INK = '#3d4852', GREEN = '#2f7d4f', ZS = 0.85;
  var B = [[1.43254, 0.82708, 0.20765], [-1.43254, 0.82708, 0.20765], [0, -1.65415, 0.20765]];
  var P = [[-0.5076, -0.8271, 0.1038], [-0.4625, -0.801, 0.3115], [-0.9701, -0.0261, 0.1038], [-0.9249, 0.0, 0.3115], [0.5076, -0.8271, 0.1038], [0.4625, -0.801, 0.3115], [0.9701, -0.0261, 0.1038], [0.9249, 0.0, 0.3115], [0.4625, -0.801, -0.3115], [0.4625, -0.8531, -0.1038], [-0.4625, -0.801, -0.3115], [-0.4625, -0.8531, -0.1038], [-0.4625, 0.8531, 0.1038], [-0.4625, 0.801, 0.3115], [0.4625, 0.8531, 0.1038], [0.4625, 0.801, 0.3115], [-0.4625, 0.801, -0.3115], [-0.5076, 0.8271, -0.1038], [-0.9249, 0.0, -0.3115], [-0.9701, 0.0261, -0.1038], [0.4625, 0.801, -0.3115], [0.5076, 0.8271, -0.1038], [0.9249, 0.0, -0.3115], [0.9701, 0.0261, -0.1038]];
  var F = [[20, 22, 8, 10, 18, 16], [10, 8, 9, 11], [19, 17, 16, 18], [10, 11, 0, 2, 19, 18], [22, 20, 21, 23], [22, 23, 6, 4, 9, 8], [16, 17, 12, 14, 21, 20], [4, 5, 1, 0, 11, 9], [17, 19, 2, 3, 13, 12], [3, 2, 0, 1], [14, 15, 7, 6, 23, 21], [5, 4, 6, 7], [14, 12, 13, 15], [15, 13, 3, 1, 5, 7]];
  /* δ：Bi2Te3 は表44.2，Bi と Sb は表44.3 */
  var D = { no: { G: 1, T: 1, L: 1, F: 1 }, yes: { G: -1, T: 1, L: 1, F: 1 }, Sb: { G: -1, T: -1, L: 1, F: -1 }, Bi: { G: -1, T: -1, L: -1, F: -1 } };
  function k(n) { return V.add(V.add(V.mul(B[0], n[0] / 2), V.mul(B[1], n[1] / 2)), V.mul(B[2], n[2] / 2)); }
  /* 濃く描く 8 点．L は −b_i/2，F は (b_j + b_k)/2 をとる（同じ縦の線の上に並ぶ） */
  var PT = [['G', [0, 0, 0]], ['T', [1, 1, 1]], ['L', [-1, 0, 0]], ['L', [0, -1, 0]], ['L', [0, 0, -1]], ['F', [0, 1, 1]], ['F', [1, 0, 1]], ['F', [1, 1, 0]]];
  var calc = {
    points: function () { return PT.map(function (q) { return [q[0], q[1], k(q[1])]; }); }, D: D,
    nu: function (m) {                    /* (ν0; ν1 ν2 ν3) */
      var p = [1, 1, 1, 1];
      PT.forEach(function (q) { var d = D[m][q[0]]; p[0] *= d; q[1].forEach(function (n, i) { if (n % 2) p[i + 1] *= d; }); });
      return p.map(function (x) { return x < 0 ? 1 : 0; });
    },
    surf: function (m) { return [D[m].G * D[m].T, D[m].L * D[m].F]; }
  };
  function sg(v) { return v > 0 ? '＋' : '−'; }
  function dot(p, v, a, r) {
    return v > 0 ? { t: 'dot', p: p, r: r, color: '#ffffff', ring: PLUS, mark: '+', markColor: PLUS, a: a, bias: 0.05 } : { t: 'dot', p: p, r: r, color: MINUS, ring: MINUS, mark: '-', markColor: '#ffffff', a: a, bias: 0.05 };
  }
  function top(d) { d.bias = 0.6; return d; }                    /* 六角形の面に隠れないように，手前に描く */
  function split(a, b, n) { var o = [], i; for (i = 0; i <= n; i++) o.push(V.lerp(a, b, i / n)); return o; }
  function bar(x) { return '<span style="text-decoration:overline">' + x + '</span>'; }
  Surf3D.define('ch44_bz', {
    layout: 'side', state: { m: 'yes', proj: true }, calc: calc,
    controls: [
      { type: 'choice', key: 'm', label: '物質', options: [['no', 'Bi<sub>2</sub>Te<sub>3</sub>（相互作用なし）'], ['yes', 'Bi<sub>2</sub>Te<sub>3</sub>（あり）'], ['Sb', 'Sb'], ['Bi', 'Bi']] },
      { type: 'choice', key: 'proj', label: '射影の線と，表面の Brillouin 域', options: [[true, '表示'], [false, '隠す']] }
    ],
    readout: function (s) {
      var n = calc.nu(s.m), q = calc.surf(s.m), row = function (a, b) { return '<div class="s3d-row"><span>' + a + '</span><b>' + b + '</b></div>'; };
      return row('8 点の積', sg(n[0] ? -1 : 1)) + row('<i>n<sub>i</sub></i> = 1 の 4 点の積', sg(n[1] ? -1 : 1)) +
        row('(<i>ν</i><sub>0</sub>;<i>ν</i><sub>1</sub><i>ν</i><sub>2</sub><i>ν</i><sub>3</sub>)', '(' + n[0] + ';' + n[1] + n[2] + n[3] + ')') +
        '<p>' + (n[0] ? '強いトポロジカル絶縁体' : 'ふつうの絶縁体') + 'の指数．</p>' +
        (s.proj ? '<p>表面では，' + bar('Γ') + ' が ' + sg(q[0]) + '，' + bar('M') + ' が ' + sg(q[1]) + '．' + (q[0] === q[1] ? '符号が同じなので，その間で表面のバンドが <i>E</i><sub>F</sub> を横切るのは偶数回（0 回でもよい）．' : '符号が違うので，その間で表面のバンドが <i>E</i><sub>F</sub> を奇数回横切る．') + '</p>' : '');
    },
    panels: [{
      w: 480, h: 440, half: 1.27, center: [0, 0, 0.27], view: { az: -74, el: 17 },
      items: function (s, view) {
        var o = [], d = D[s.m], q = calc.surf(s.m), side = function (p) { return V.dot(p, view.r) >= -0.02 ? 1 : -1; };
        F.forEach(function (f) {
          var c = [0, 0, 0]; f.forEach(function (i) { c = V.add(c, V.mul(P[i], 1 / f.length)); });
          f.forEach(function (i, j) { o.push({ t: 'poly', p: [c, P[i], P[f[(j + 1) % f.length]]], fill: '#c9c4ba', a: 0.2, shade: 0.35 }); if (i < f[(j + 1) % f.length]) o.push({ t: 'line', p: split(P[i], P[f[(j + 1) % f.length]], 4), color: '#5b6673', w: 1.3, back: 0.45 }); });
        });
        if (s.proj) {
          var R = 0.82708 / Math.cos(Math.PI / 6), hx = [0, 1, 2, 3, 4, 5].map(function (i) { return [R * Math.cos(i * Math.PI / 3), R * Math.sin(i * Math.PI / 3), ZS]; });
          hx.forEach(function (p, i) { o.push({ t: 'poly', p: [[0, 0, ZS], p, hx[(i + 1) % 6]], fill: '#eceae4', a: 0.75 }, { t: 'line', p: split(p, hx[(i + 1) % 6], 4), color: '#5b6673', w: 1.5, bias: 0.01 }); });
          [[0, 0, 0]].concat(PT.slice(2, 5).map(function (e) { return k(e[1]); })).forEach(function (p) { o.push({ t: 'line', p: split(p, [p[0], p[1], ZS], 12), color: '#3d4852', w: 1.3, dash: [2.5, 3.5] }); });
          o.push({ t: 'line', p: split([0, 0, ZS], [0, 0.82708, ZS], 6), color: GREEN, w: 2.6, bias: 0.5 });
          o.push(top(dot([0, 0, ZS], q[0], null, 8)), { t: 'text', p: [0, 0, ZS], s: '~Γ~', dx: 17, dy: -6, color: INK });
          PT.slice(2, 5).forEach(function (e) {
            var p = k(e[1]), a = [p[0], p[1], ZS], b = [-p[0], -p[1], ZS];
            o.push(top(dot(a, q[1], null, 8)), dot(b, q[1], 0.4, 8), { t: 'text', p: a, s: '~M~', dx: 18 * side(a), dy: -6, color: INK });
          });
        }
        PT.forEach(function (e) {
          var p = k(e[1]);
          o.push(dot(p, d[e[0]], null, 8));
          if (!s.proj || Math.hypot(view.r[0], view.r[1]) * Math.abs(view.u ? view.u[2] : 1) > 0.35) o.push({ t: 'text', p: p, s: e[0] === 'G' ? 'Γ' : e[0], dx: 17 * side(p), dy: 0, color: INK });   /* 真上から見たときは，重なる名前を省く */
          if (e[0] !== 'G') o.push(dot(V.mul(p, -1), d[e[0]], 0.4, 7));
        });
        return o;
      }
    }]
  });
})();
