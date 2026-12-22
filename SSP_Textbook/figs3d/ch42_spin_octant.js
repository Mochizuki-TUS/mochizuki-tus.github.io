/* 図42.2　3 つの向きの輪：単位球の上の +x → +y → +z → +x．立体角 π/2，Berry 位相 −π/4．部品は assets/surf3d-figure.js */
(function () {
  'use strict';
  var S = Surf3D, V = S.v3, RED = '#c0392b', INK = '#3d4852', NAVY = '#1f4e8c';
  var ex = [1, 0, 0], ey = [0, 1, 0], ez = [0, 0, 1];
  function octant() {                   /* 八分の一の面：極角・方位角を 0〜90° */
    var n = 14, P = [], i, j, a, b;
    for (i = 0; i <= n; i++) { P.push([]); for (j = 0; j <= n; j++) { a = Math.PI / 2 * i / n; b = Math.PI / 2 * j / n; P[i].push([Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b), Math.cos(a)]); } }
    return V.mesh(P, { fill: '#e8998d', a: 0.55, line: '#e8998d', la: 0.35, lw: 0.6, shade: 0.35 });
  }
  function grid() {                     /* 球の経線と緯線（30° ごと） */
    var o = [], k;
    function put(f) { o.push({ t: 'line', p: V.circle(f, 72), color: '#8a96a3', w: 0.8, a: 0.55, back: 0.35, bias: -0.004 }); }
    for (k = 0; k < 6; k++) (function (p) { put(function (t) { return [Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)]; }); })(k * Math.PI / 6);
    for (k = -2; k <= 2; k++) (function (h) { put(function (t) { return [Math.cos(h) * Math.cos(t), Math.cos(h) * Math.sin(t), Math.sin(h)]; }); })(k * Math.PI / 6);
    return o;
  }
  var calc = {
    states: function () { return [S.state(ex, 1), S.state(ey, 1), S.state(ez, 1)]; },
    gamma: function () { return S.loopPhase(calc.states()); },
    solidAngle: function () { return 2 * Math.atan2(V.dot(ex, V.cross(ey, ez)), 1 + V.dot(ex, ey) + V.dot(ey, ez) + V.dot(ez, ex)); }
  };
  Surf3D.define('ch42_spin_octant', {
    layout: 'none', state: {}, calc: calc,
    panels: [{
      w: 460, h: 440, half: 1.62, shift: [0, 0.06], view: { az: 45, el: 29.5 },
      items: function () {
        var o = [{ t: 'disc', p: [0, 0, 0], R: 1, fill: '#e9edf2', a: 0.6, line: '#8a96a3', lw: 1.2 }].concat(grid(), octant());
        [[ex, '/x/', ey], [ey, '/y/', ez], [ez, '/z/', ex]].forEach(function (A) {
          var e = A[0], q = V.arc(e, A[2], 24);
          o.push({ t: 'line', p: [V.mul(e, -1.3), V.mul(e, 0)], color: '#8a96a3', w: 1, dash: [4, 3], bias: -0.01 });
          o.push({ t: 'arrow', a: e, b: V.mul(e, 1.5), color: '#8a96a3', w: 1.2, head: 8, bias: -0.005 });   /* 軸 */
          o.push({ t: 'text', p: V.mul(e, 1.6), s: A[1], size: 14, color: INK });
          o.push({ t: 'arrow', a: [0, 0, 0], b: e, color: NAVY, w: 3, head: 13, bias: 0.01 });
          o.push({ t: 'line', p: q, color: RED, w: 3, bias: 0.03 });
          o.push({ t: 'arrow', a: q[11], b: q[14], color: RED, w: 3, head: 14, bias: 0.05 });
        });
        o.push({ t: 'text', p: ex, s: '*+/x/*', size: 15, color: NAVY, dx: -4, dy: 22 }, { t: 'text', p: ey, s: '*+/y/*', size: 15, color: NAVY, dx: 4, dy: 22 },
          { t: 'text', p: ez, s: '*+/z/*', size: 15, color: NAVY, dx: 24, dy: -8 });
        return o;
      }
    }]
  });
})();
