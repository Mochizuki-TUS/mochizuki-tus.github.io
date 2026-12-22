/* 図41.7　1 次の項の 3 つの型とスピンの向き（kz = 0 の面，+z の側から見る）．部品は assets/surf3d-figure.js
 * スピンは H = b(k)·σ（係数は正）の固有状態の <σ>．半径は図41.5 の初期値（E = 0.10 eV） */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, PI = Math.PI, INK = '#3d4852', C = 36.98, A0 = 3.85, E0 = 0.1, Q = Math.sqrt(A0 * A0 + 4 * C * E0);
  var KO = (Q + A0) / (2 * C), KI = (Q - A0) / (2 * C), LOW = '#1f4e8c', UP = '#b03a2e';
  var b = { R: function (x, y) { return [y, -x, 0]; }, D: function (x, y) { return [x, -y, 0]; }, P: function (x, y) { return [x, y, 0]; } };
  var name = { R: '/σ_{x}k_{y}/ \u2212 /σ_{y}k_{x}/', D: '/σ_{x}k_{x}/ \u2212 /σ_{y}k_{y}/', P: '/σ_{x}k_{x}/ + /σ_{y}k_{y}/ + /σ_{z}k_{z}/' };
  var calc = { b: b, KO: KO, KI: KI, spin: function (ty, x, y, s) { return S.spin(S.state(b[ty](x, y), s)); } };
  var words = {
    R: '<p><b>Rashba 型</b>（点群 3<i>m</i>，4<i>mm</i>，6<i>mm</i>）</p><p>スピンは，どこでも <b><i>k</i></b> に垂直である．</p>',
    D: '<p><b>Dresselhaus 型</b>（点群 <span style="text-decoration:overline">4</span>2<i>m</i>）</p><p>スピンは，<i>x</i> 軸，<i>y</i> 軸の上で <b><i>k</i></b> に平行，45° の方向で <b><i>k</i></b> に垂直である．</p>',
    P: '<p><b><i>k</i> に平行な型</b>（点群 23，432．<i>k<sub>z</sub></i> = 0 の面）</p><p>スピンは，どこでも <b><i>k</i></b> に平行である（外側は内向き，内側は外向き）．</p>'
  };
  Surf3D.define('ch41_spin_textures', {
    layout: 'side', state: { ty: 'R' }, calc: calc,
    controls: [{ type: 'choice', key: 'ty', label: '1 次の項の型', options: [['R', 'Rashba 型'], ['D', 'Dresselhaus 型'], ['P', '<b><i>k</i></b> に平行な型']] }],
    readout: function (s) { return words[s.ty] + '<p>青：下の枝（外側），赤：上の枝（内側）．</p>'; },
    panels: [{
      w: 440, h: 440, half: 1.42, shift: [0, 0.03], view: { az: -90, el: 90 }, fixed: true,
      items: function (s) {
        var o = [], i;
        [[[1, 0, 0], '/k_{x}/'], [[0, 1, 0], '/k_{y}/']].forEach(function (A, j) {
          o.push({ t: 'arrow', a: V.mul(A[0], -1.28), b: V.mul(A[0], 1.28), color: '#9aa5b1', w: 1.1, head: 9, bias: -1 }, { t: 'text', p: V.mul(A[0], 1.28), s: A[1], color: INK, dx: j ? 15 : -2, dy: j ? 2 : 15 });
        });
        [[1, -1, 16, LOW, 0.3], [KI / KO, 1, 8, UP, 0.13]].forEach(function (c) {
          o.push({ t: 'line', p: V.circle(function (t) { return [c[0] * Math.cos(t), c[0] * Math.sin(t), 0]; }, 96), color: c[3], w: 1.8, a: 0.55 });
          for (i = 0; i < c[2]; i++) {
            var f = 2 * PI * i / c[2], x = c[0] * Math.cos(f), y = c[0] * Math.sin(f), v = calc.spin(s.ty, x, y, c[1]);
            var L = c[4] / 2; o.push({ t: 'arrow', a: [x - v[0] * L, y - v[1] * L, 0], b: [x + v[0] * L, y + v[1] * L, 0], color: c[3], w: c[1] < 0 ? 2.6 : 2, head: c[1] < 0 ? 12 : 9, bias: 1 });
          }
        });
        o.push({ t: 'text', p: [-1.41, 1.3, 0], s: name[s.ty], size: 15, ha: 'left', color: INK });
        return o;
      }
    }]
  });
})();
