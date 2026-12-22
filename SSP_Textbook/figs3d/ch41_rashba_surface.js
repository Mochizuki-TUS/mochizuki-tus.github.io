/* 図41.5　Rashba 項で割れた 2 枚のエネルギー面とスピン．H = c k² + α(σx ky − σy kx)，c = 36.98 eV Å²．部品は assets/surf3d-figure.js
 * スピンの向きは，2×2 の H の固有状態を求めて <σ> を計算する（calc.spin） */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, PI = Math.PI, INK = '#3d4852', C = 36.98, EMAX = 0.5, KMAX = 0.2;
  var LOW = { fill: '#8fb3d9', line: '#1f4e8c' }, UP = { fill: '#e2a39a', line: '#b03a2e' };
  var calc = {
    c: C,
    E: function (k, al, b) { return C * k * k + b * al * k; },            /* b = −1：下の枝，+1：上の枝．al = |αR| */
    kR: function (al) { return al / (2 * C); }, ER: function (al) { return al * al / (4 * C); },
    spin: function (kx, ky, a, b) { return S.spin(S.state([a * ky, -a * kx, 0], b)); },   /* a = αR（符号つき） */
    contour: function (E, al) {                                           /* 等エネルギーの円：[半径, 枝]（外側から） */
      var D = al * al + 4 * C * E, q;
      if (D < 0) return [];
      q = Math.sqrt(D);
      if (E >= 0) return al ? [[(al + q) / (2 * C), -1], [(q - al) / (2 * C), 1]] : [[q / (2 * C), -1]];
      return D < 1e-12 ? [[al / (2 * C), -1]] : [[(al + q) / (2 * C), -1], [(al - q) / (2 * C), -1]];
    }
  };
  var KZ = 1 / KMAX, EZ = 3.6;                                            /* 図の単位：k は 0.2 Å⁻¹ が 1，E は 1 eV が 3.6 */
  function W(kx, ky, E) { return [kx * KZ, ky * KZ, (E - 0.12) * EZ]; }
  function ring(k, E) { return V.circle(function (t) { return W(k * Math.cos(t), k * Math.sin(t), E); }, 72); }
  function sheet(al, b) {
    var kt = calc.contour(EMAX, al).filter(function (q) { return q[1] === b; })[0][0], n = 14, m = 48, P = [], i, j, st = b < 0 ? LOW : UP;
    var kr = b < 0 ? calc.kR(al) : 0, ks = [];
    /* 下の枝は底の円 kR を格子の線に含める */
    if (kr > 0.004) { for (i = 0; i <= 5; i++) ks.push(kr * i / 5); for (i = 1; i <= n - 5; i++) ks.push(kr + (kt - kr) * i / (n - 5)); } else for (i = 0; i <= n; i++) ks.push(kt * i / n);
    for (i = 0; i <= n; i++) { P.push([]); for (j = 0; j <= m; j++) P[i].push(W(ks[i] * Math.cos(2 * PI * j / m), ks[i] * Math.sin(2 * PI * j / m), calc.E(ks[i], al, b))); }
    return V.mesh(P, { fill: st.fill, a: b < 0 ? 0.42 : 0.55, line: st.line, la: 0.22, lw: 0.5, shade: 0.4 }).concat([{ t: 'line', p: ring(kt, EMAX), color: st.line, w: 1.6, bias: 0.01 }]);
  }
  function spins(s, flat) {                                               /* 円と矢印（両方のパネルで共通） */
    var o = [], a = s.al * s.P, L = flat ? 0.036 : 0.05;
    calc.contour(s.E, s.al).forEach(function (q) {
      var st = q[1] < 0 ? LOW : UP, k = q[0], n = k > 0.09 ? 12 : k > 0.045 ? 8 : k > 0.012 ? 4 : 0, i, len = Math.min(L, k);
      o.push({ t: 'line', p: ring(k, s.E), color: st.line, w: 2.4, bias: 0.02 });
      if (s.al > 0) for (i = 0; i < n; i++) {
        var f = 2 * PI * i / n, x = k * Math.cos(f), y = k * Math.sin(f), v = calc.spin(x, y, a, q[1]);
        o.push({ t: 'arrow', a: W(x - v[0] * len / 2, y - v[1] * len / 2, s.E), b: W(x + v[0] * len / 2, y + v[1] * len / 2, s.E), color: st.line, w: 2.4, head: 10, bias: 0.12 });
      }
    });
    return o;
  }
  function f3(v) { return v.toFixed(3); }
  Surf3D.define('ch41_rashba_surface', {
    layout: 'top', state: { al: 3.85, E: 0.1, P: 1 }, calc: calc,
    controls: [
      { type: 'range', key: 'al', label: '|<i>α</i><sub>R</sub>|', min: 0, max: 5, step: 0.05, fmt: function (v) { return v.toFixed(2) + ' eV Å'; } },
      { type: 'range', key: 'E', label: '等エネルギーの線の高さ <i>E</i>', min: -0.12, max: 0.4, step: 0.01, fmt: function (v) { return S.num(v, 2) + ' eV'; } },
      { type: 'choice', key: 'P', label: '分極の向き', options: [[1, '上（<i>α</i><sub>R</sub> ＞ 0）'], [-1, '下（<i>α</i><sub>R</sub> ＜ 0）']] },
      { type: 'choice', label: '初めの値', options: [[{ al: 3.85, E: 0.1, P: 1 }, 'BiTeI']] }
    ],
    readout: function (s) {
      var n = calc.contour(s.E, s.al), t;
      if (!s.al) t = '割れていない．1 枚の面に ↑ と ↓ が重なっている．';
      else if (!n.length) t = 'この高さ <i>E</i> には，状態が無い（底 −<i>E</i><sub>R</sub> より下）．';
      else if (n.length === 1) t = '底の円の上である．';
      else {
        var dir = function (b) { return b * s.P < 0 ? '反時計回り' : '時計回り'; };
        t = s.E > 0 ? 'スピンは，外側の円（下の枝，青）で' + dir(-1) + '，内側の円（上の枝，赤）で' + dir(1) + '．' : s.E < 0 ? 'どちらの円も下の枝（青）で，スピンは同じ' + dir(-1) + '．' : '内側の円は 1 点につぶれている．外側の円のスピンは' + dir(-1) + '．';
      }
      return '<p><i>k</i><sub>R</sub> = <b>' + f3(calc.kR(s.al)) + '</b> Å<sup>−1</sup>，<i>E</i><sub>R</sub> = <b>' + f3(calc.ER(s.al)) + '</b> eV，間隔 4<i>E</i><sub>R</sub> = <b>' + (4 * calc.ER(s.al)).toFixed(2) + '</b> eV</p><p>' + t + '</p>';
    },
    panels: [{
      w: 450, h: 425, half: 1.62, shift: [0, 0.2], view: { az: -62, el: 24 },
      items: function (s) {
        var o = sheet(s.al, -1), kr = calc.kR(s.al), e;
        if (s.al > 0) o = o.concat(sheet(s.al, 1));
        e = 0.27;
        [[W(-e, 0, 0), W(e, 0, 0), '/k_{x}/'], [W(0, -e, 0), W(0, e, 0), '/k_{y}/'], [W(0, 0, -0.17), W(0, 0, 0.6), '/E/']].forEach(function (A, i) {
          var q = [], j, B = V.lerp(A[0], A[1], 0.94); for (j = 0; j <= 24; j++) q.push(V.lerp(A[0], B, j / 24));
          o.push({ t: 'line', p: q, color: '#5b6673', w: 1.1 }, { t: 'arrow', a: V.lerp(A[0], A[1], 0.9), b: A[1], color: '#5b6673', w: 1.1, head: 9 }, { t: 'text', p: A[1], s: A[2], color: INK, dx: i === 2 ? 13 : i ? 9 : 9, dy: i === 2 ? 0 : 10 });
        });
        if (kr > 0.004) {
          var h = calc.ER(s.al);
          o.push({ t: 'line', p: ring(kr, -h), color: '#111111', w: 1.5, dash: [5, 3], bias: 0.03 });
        }
        return o.concat(spins(s, false));
      }
    }, {
      w: 370, h: 390, half: 1.35, center: W(0, 0, 0), shift: [0, 0], view: { az: -90, el: 90 }, fixed: true,
      alt: '等エネルギーの円とスピンの矢印を +z の側から見た図．横軸 kx，縦軸 ky',
      items: function (s) {
        var o = [], g = '#5b6673', i, v, q = 0.21;
        var P = function (x, y) { return W(x, y, s.E - 1); };
        o.push({ t: 'line', p: [P(-q, -q), P(q, -q), P(q, q), P(-q, q), P(-q, -q)], color: '#9aa5b1', w: 1 });
        o.push({ t: 'line', p: [P(-q, 0), P(q, 0)], color: '#c3cad1', w: 1 }, { t: 'line', p: [P(0, -q), P(0, q)], color: '#c3cad1', w: 1 });
        for (i = -2; i <= 2; i++) {
          v = i / 10;
          o.push({ t: 'line', p: [P(v, -q), P(v, -q + 0.007)], color: g, w: 1 }, { t: 'line', p: [P(-q, v), P(-q + 0.007, v)], color: g, w: 1 },
            { t: 'text', p: P(v, -q), s: S.num(v, i ? 1 : 0), dy: 12, color: INK }, { t: 'text', p: P(-q, v), s: S.num(v, i ? 1 : 0), dx: -5, ha: 'right', color: INK });
        }
        o.push({ t: 'text', p: P(0, -q), s: '/k_{x}/ (Å^{\u22121})', dy: 31, color: INK }, { t: 'text', p: P(-q, q), s: '/k_{y}/ (Å^{\u22121})', dx: -6, dy: -13, color: INK },
          { t: 'text', p: P(q, q), s: '/E/ = ' + S.num(s.E, 2) + ' eV', dy: -13, ha: 'right', size: 15, color: INK });
        return o.concat(spins(s, true));
      }
    }]
  });
})();
