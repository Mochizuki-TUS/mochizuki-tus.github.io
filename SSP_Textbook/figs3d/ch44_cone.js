/* 図44.7　表面の Dirac 円錐とスピン．H = ħv(σx ky − σy kx)，ħv = 2.67 eV Å．「足す」で ħ²k²/2m* の項（19.05 eV Å²）を加える（第41章の Rashba）
 * 部品は assets/surf3d-figure.js．スピンは 2×2 の固有状態から <σ> を計算する．軸と見る向きは図41.5 と同じ */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, PI = Math.PI, INK = '#3d4852', GREEN = '#2f7d4f', HV = 2.67, C2 = 19.05, EM = 0.32;
  var LOW = { fill: '#8fb3d9', line: '#1f4e8c' }, UP = { fill: '#cf9aa3', line: '#7b2d3b' };
  var calc = {
    E: function (k, b, q) { return (q ? C2 * k * k : 0) + b * HV * k; },               /* b = +1：上の枝，−1：下の枝．q：k² の項 */
    spin: function (x, y, b) { return S.spin(S.state([HV * y, -HV * x, 0], b)); },
    rings: function (E, q) {                                                         /* [半径, 枝]（外側から） */
      if (!q) return E ? [[Math.abs(E) / HV, E > 0 ? 1 : -1]] : [];
      var D = HV * HV + 4 * C2 * E, r = Math.sqrt(D);
      if (D < 0) return [];
      return [[(HV + r) / (2 * C2), -1]].concat(E ? [[Math.abs(r - HV) / (2 * C2), E > 0 ? 1 : -1]] : []);
    }
  };
  function scale(s) { return s.q ? 1 / 0.22 : 1 / 0.12; }                             /* 円錐の図は k = 0.12，k² を足すと 0.22 Å⁻¹ が 1 */
  function pos(s) { var K = scale(s); return function (x, y, E) { return [x * K, y * K, E / EM * 0.95]; }; }
  function sheet(s, b) {
    var W = pos(s), n = 12, m = 48, kt = b > 0 || !s.q ? (s.q ? (Math.sqrt(HV * HV + 4 * C2 * EM) - HV) / (2 * C2) : EM / HV) : (Math.sqrt(HV * HV + 4 * C2 * EM) + HV) / (2 * C2);
    var P = [], i, j, st = b < 0 ? LOW : UP, k;
    for (i = 0; i <= n; i++) { P.push([]); for (j = 0; j <= m; j++) { k = kt * i / n; P[i].push(W(k * Math.cos(2 * PI * j / m), k * Math.sin(2 * PI * j / m), calc.E(k, b, s.q))); } }
    return V.mesh(P, { fill: st.fill, a: 0.5, line: st.line, la: 0.22, lw: 0.5, shade: 0.4 }).concat([{ t: 'line', p: P[n], color: st.line, w: 1.6, bias: 0.01 }]);
  }
  function ring(W, k, E, col, w, dash) { return { t: 'line', p: V.circle(function (t) { return W(k * Math.cos(t), k * Math.sin(t), E); }, 72), color: col, w: w, dash: dash, bias: 0.02 }; }
  function arrows(W, k, E, b, len, w) {
    var o = [], i, f, x, y, v, st = b < 0 ? LOW : UP;
    len = Math.min(len, k * 1.0);
    for (i = 0; i < 8; i++) {
      f = 2 * PI * i / 8; x = k * Math.cos(f); y = k * Math.sin(f); v = calc.spin(x, y, b);
      o.push({ t: 'arrow', a: W(x - v[0] * len / 2, y - v[1] * len / 2, E), b: W(x + v[0] * len / 2, y + v[1] * len / 2, E), color: st.line, w: w, head: 11, bias: 0.12 });
    }
    return o;
  }
  function onRings(s, W) {
    var o = [], L = 0.34 / scale(s);
    calc.rings(s.E, s.q).forEach(function (r) { o.push(ring(W, r[0], s.E, GREEN, 3)); if (r[0] * scale(s) > 0.05) o = o.concat(arrows(W, r[0], s.E, r[1], L, 2.6)); });
    if (!s.E) o.push({ t: 'dot', p: W(0, 0, 0), r: 4.5, color: GREEN, bias: 0.1 });        /* Dirac 点 */
    return o;
  }
  Surf3D.define('ch44_cone', {
    layout: 'top', state: { E: 0.2, q: false }, calc: calc,
    controls: [
      { type: 'range', key: 'E', label: '<span><i>E</i><sub>F</sub>（Dirac 点から測る）</span>', min: -0.3, max: 0.3, step: 0.01, fmt: function (v) { return S.num(v, 2) + ' eV'; } },
      { type: 'choice', key: 'q', label: '<span><i>k</i><sup>2</sup> の項（第41章の Rashba）</span>', options: [[false, '除く'], [true, '足す']] }
    ],
    readout: function (s) {
      var r = calc.rings(s.E, s.q), t, u = ' Å<sup>−1</sup>', way = function (b) { return b > 0 ? '時計回り' : '反時計回り'; };
      if (!s.q) {
        if (!r.length) return '<p>輪は，1 点（Dirac 点）につぶれている．</p>';
        return '<p>輪は <b>1 つ</b>．<i>k</i><sub>F</sub> = |<i>E</i><sub>F</sub>|/<i>ħv</i> = <b>' + r[0][0].toFixed(3) + '</b>' + u + '</p><p>' + (r[0][1] > 0 ? '上の円錐' : '下の円錐') + 'を切る．スピンは，外側（+<i>z</i> 側）から見て' + way(r[0][1]) + '．</p>';
      }
      if (!r.length) t = 'この高さには，状態が無い．';
      else if (r.length === 1) t = '外側の輪の半径は <b>' + r[0][0].toFixed(3) + '</b>' + u + '．内側の輪は 1 点につぶれている．';
      else t = '輪は <b>2 つ</b>．半径は <b>' + r[0][0].toFixed(3) + '</b> と <b>' + r[1][0].toFixed(3) + '</b>' + u + '．スピンは，' + (r[1][1] > 0 ? '外側で反時計回り，内側で時計回り．' : 'どちらも反時計回り．');
      return '<p>' + t + '</p><p>下の枝が上へ曲がる．横軸の範囲は広げてある．</p>';
    },
    panels: [{
      w: 450, h: 430, half: 1.5, shift: [0, 0.03], view: { az: -62, el: 24 },
      items: function (s) {
        var W = pos(s), K = scale(s), o = sheet(s, -1).concat(sheet(s, 1)), L = 1.3 / K;
        [[W(-L, 0, 0), W(L, 0, 0), '/k_{x}/'], [W(0, -L, 0), W(0, L, 0), '/k_{y}/'], [W(0, 0, s.q ? -0.17 : -0.4), W(0, 0, 0.43), '/E/']].forEach(function (A, i) {
          var q = [], j; for (j = 0; j <= 24; j++) q.push(V.lerp(A[0], A[1], 0.94 * j / 24));
          o.push({ t: 'line', p: q, color: '#5b6673', w: 1.1 }, { t: 'arrow', a: V.lerp(A[0], A[1], 0.9), b: A[1], color: '#5b6673', w: 1.1, head: 9 }, { t: 'text', p: A[1], s: A[2], color: INK, dx: i === 2 ? 13 : 9, dy: i === 2 ? 0 : 10 });
        });
        var e = 1.02 / K, c = [W(-e, -e, s.E), W(e, -e, s.E), W(e, e, s.E), W(-e, e, s.E)];
        c.forEach(function (p, i) { var q = [], j; for (j = 0; j <= 8; j++) q.push(V.lerp(p, c[(i + 1) % 4], j / 8)); o.push({ t: 'line', p: q, color: GREEN, w: 1.4, dash: [6, 4] }); });
        o.push({ t: 'text', p: c[2], s: '/E/_{F}', dx: 14, dy: -4, color: GREEN });
        /* もう一方の円錐の矢印（E = −E_F）．輪は細い線 */
        if (!s.q && s.E) o = o.concat([ring(W, Math.abs(s.E) / HV, -s.E, s.E > 0 ? LOW.line : UP.line, 1.3)], arrows(W, Math.abs(s.E) / HV, -s.E, s.E > 0 ? -1 : 1, 0.3 / K, 1.8));
        return o.concat(onRings(s, W));
      }
    }, {
      w: 370, h: 390, half: 1.4, view: { az: -90, el: 90 }, fixed: true,
      alt: 'EF の輪とスピンの矢印を +z の側から見た図．横軸 kx，縦軸 ky',
      items: function (s) {
        var K = scale(s), o = [], g = '#5b6673', i, v, q = 1.08 / K, st = s.q ? 0.1 : 0.05, W = pos({ q: s.q }), P = function (x, y) { return W(x, y, -1); };
        o.push({ t: 'line', p: [P(-q, -q), P(q, -q), P(q, q), P(-q, q), P(-q, -q)], color: '#9aa5b1', w: 1 }, { t: 'line', p: [P(-q, 0), P(q, 0)], color: '#c3cad1', w: 1 }, { t: 'line', p: [P(0, -q), P(0, q)], color: '#c3cad1', w: 1 });
        for (i = -2; i <= 2; i++) {
          v = i * st;
          o.push({ t: 'line', p: [P(v, -q), P(v, -q + 0.035 / K)], color: g, w: 1 }, { t: 'line', p: [P(-q, v), P(-q + 0.035 / K, v)], color: g, w: 1 },
            { t: 'text', p: P(v, -q), s: S.num(v, i ? (s.q ? 1 : 2) : 0), dy: 12, color: INK }, { t: 'text', p: P(-q, v), s: S.num(v, i ? (s.q ? 1 : 2) : 0), dx: -9, ha: 'right', color: INK });
        }
        o.push({ t: 'text', p: P(0, -q), s: '/k_{x}/ (Å^{\u22121})', dy: 31, color: INK }, { t: 'text', p: P(-q, q), s: '/k_{y}/ (Å^{\u22121})', dx: -6, dy: -13, color: INK },
          { t: 'text', p: P(q, q), s: '/E/_{F} = ' + S.num(s.E, 2) + ' eV', dy: -13, ha: 'right', size: 15, color: GREEN });
        return o.concat(onRings(s, W));
      }
    }]
  });
})();
