/* 図39.2　操作が矢印（磁気モーメント）をどう変えるか：電流の輪と矢印の前と後．部品は assets/surf3d-figure.js
 * 後の輪は，前の輪の点を操作の行列で 1 点ずつ移して作る．矢印はどちらも m ∝ ∮ r × dr から決める（向きを手で書かない） */
(function () {
  'use strict';
  var V = Surf3D.v3, RED = '#7b2d3b', BLUE = '#1f4e8c', GREY = '#4a5568', INK = '#1a1a1a';
  var PALE = { ring: '#7f9fc8', arrow: '#bd8791' }, FULL = { ring: BLUE, arrow: RED };
  var R = 0.62, L = 0.66, N = 72;                       /* 輪の半径，矢印の長さの半分，輪の分割 */
  var OPS = {
    mz: { M: [1, 1, -1], c: [0, 0, 1.12] },             /* 鏡映面 z = 0（矢印に垂直） */
    my: { M: [1, -1, 1], c: [0, -1.25, 0] },            /* 鏡映面 y = 0（矢印に平行） */
    inv: { M: [-1, -1, -1], c: [0, -0.72, 0.86] },      /* 反転の中心は原点 */
    rev: { M: [1, 1, 1], c: [0, -1.12, 0], rev: true, to: [0, 1.12, 0] }     /* 場所は同じ．並べて描くために後だけ横へずらす */
  };
  function act(M, p) { return [M[0] * p[0], M[1] * p[1], M[2] * p[2]]; }
  /* 輪の点の列（並びの順が電流の向き） */
  function before(op) { return V.circle(function (f) { return V.add(op.c, [R * Math.cos(f), R * Math.sin(f), 0]); }, N); }
  function after(op) {
    var q = before(op).map(function (p) { return act(op.M, p); });
    if (op.to) q = q.map(function (p) { return V.add(p, V.add(op.to, V.mul(op.c, -1))); });
    return op.rev ? q.reverse() : q;
  }
  function centre(q) { var s = [0, 0, 0], i; for (i = 0; i < q.length - 1; i++) s = V.add(s, q[i]); return V.mul(s, 1 / (q.length - 1)); }
  function moment(q) {                                  /* ½∮ r × dr を π R² で割った値 */
    var s = [0, 0, 0], i;
    for (i = 0; i + 1 < q.length; i++) s = V.add(s, V.cross(q[i], q[i + 1]));
    return V.mul(s, 0.5 / (Math.PI * R * R));
  }
  function cone(tip, d, h, r, color, bias) {            /* 立体の矢じり */
    var a = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e = V.unit(V.cross(d, a)), f = V.cross(d, e), b = V.add(tip, V.mul(d, -h)), n = 14;
    var c = V.circle(function (t) { return V.add(b, V.add(V.mul(e, r * Math.cos(t)), V.mul(f, r * Math.sin(t)))); }, n), o = [], i;
    for (i = 0; i < n; i++) o.push({ t: 'poly', p: [tip, c[i], c[i + 1]], fill: color, line: color, lw: 0.5, bias: bias });
    o.push({ t: 'poly', p: c.slice(0, n), fill: color, line: color, lw: 0.5, bias: bias });
    return o;
  }
  function loop(q, col, name, view, bias, right) {
    var c = centre(q), m = V.unit(moment(q)), o = [], i, p = [];
    o.push({ t: 'line', p: q, color: col.ring, w: 2.4, bias: bias });
    [6, 30, 54].forEach(function (j) {                 /* 電流の向きの矢じり */
      var d = V.unit(V.add(q[j + 1], V.mul(q[j - 1], -1)));
      o = o.concat(cone(V.add(q[j], V.mul(d, 0.11)), d, 0.22, 0.075, col.ring, bias + 0.05));
    });
    for (i = 0; i <= 6; i++) p.push(V.add(c, V.mul(m, -L + i * (2 * L - 0.2) / 6)));
    o.push({ t: 'line', p: p, color: col.arrow, w: 4.4, bias: bias });
    o = o.concat(cone(V.add(c, V.mul(m, L)), m, 0.27, 0.105, col.arrow, bias + 0.02));
    var s = V.dot(m, view.t), top = V.add(c, V.mul(view.t, L + 0.01));      /* ほぼ真上・真下から見たとき：手前向きは点，奥向きは × */
    if (s > 0.97) o.push({ t: 'dot', p: top, r: 2.6, color: '#ffffff', bias: bias + 0.1 });
    if (s < -0.97) [1, -1].forEach(function (k) {
      var h = V.add(V.mul(view.r, 0.066), V.mul(view.u, 0.066 * k));
      o.push({ t: 'line', p: [V.add(top, V.mul(h, -1)), V.add(top, h)], color: '#ffffff', w: 1.8, bias: bias + 0.1 });
    });
    o.push({ t: 'text', p: V.add(c, V.add(V.mul(view.r, right ? 0.62 : -0.62), V.mul(view.u, 0.46))), s: '*' + name + '*', size: 14, color: GREY });
    return o;
  }
  function split(a, b, n) { var o = [], i; for (i = 0; i <= n; i++) o.push(V.lerp(a, b, i / n)); return o; }
  function panel(key, title, line, result, good, alt) {
    var op = OPS[key];
    return {
      w: 330, h: 396, half: 1.98, view: { az: 28, el: 20 }, alt: alt,
      items: function (s, v) {
        var q0 = before(op), q1 = after(op), n = key === 'mz' ? [0, 0, 1] : key === 'my' ? [0, 1, 0] : null, o = [], side = 0;
        if (n) side = (V.dot(q0[0], n) > 0 ? 1 : -1) * (V.dot(v.t, n) >= 0 ? 10 : -10);     /* 面より手前のものを必ず後に描く */
        var way = V.dot(V.add(centre(q1), V.mul(centre(q0), -1)), v.r);      /* 前・後の文字は，互いに離れる側に置く */
        o = o.concat(loop(q0, PALE, '前', v, side, way < -0.3), loop(q1, FULL, '後', v, -side, way > 0.3));
        if (key !== 'rev') {                            /* 輪の上の 1 点と，その行き先 */
          var a = q0[46], b = act(op.M, a), mid = V.lerp(a, b, 0.5), d = V.unit(V.add(b, V.mul(a, -1))), e = V.add(b, V.mul(d, -0.09));
          o.push({ t: 'line', p: split(a, mid, 12), color: INK, w: 1.3, dash: [5, 4], bias: side });
          o.push({ t: 'line', p: split(mid, V.add(e, V.mul(d, -0.12)), 12), color: INK, w: 1.3, dash: [5, 4], bias: -side });
          o = o.concat(cone(e, d, 0.17, 0.06, INK, -side + 0.06));
          o.push({ t: 'dot', p: a, r: 3.6, color: INK, bias: side + 0.1 }, { t: 'dot', p: b, r: 3.6, color: INK, bias: -side + 0.1 });
        }
        if (n) {
          var w = 0.86, P = key === 'mz' ? [[-w, -w, 0], [w, -w, 0], [w, w, 0], [-w, w, 0]] : [[-w, 0, -w], [w, 0, -w], [w, 0, w], [-w, 0, w]];
          o.push({ t: 'poly', p: P, fill: '#ecd3d8', a: 0.72, line: RED, lw: 1.2 });
          /* 面の名前：(a) は画面でいちばん右の角，(b) はいちばん下の角 */
          var e0 = key === 'mz' ? v.r : V.mul(v.u, -1), best = P.reduce(function (x, y) { return V.dot(y, e0) > V.dot(x, e0) + 1e-9 ? y : x; });
          o.push({ t: 'text', p: best, s: '鏡映面 /m/', color: RED, dx: key === 'mz' ? 4 : 0, dy: key === 'mz' ? 24 : 14 });
        } else if (key === 'inv') {
          o.push({ t: 'dot', p: [0, 0, 0], r: 5, color: '#ffffff', ring: INK, bias: 0.2 }, { t: 'text', p: [0, 0, 0], s: '反転の中心 ~1~', color: INK, ha: 'left', dx: 11, dy: -9 });
        } else {
          o.push({ t: 'arrow', a: [0, -0.24, 0], b: [0, 0.24, 0], color: INK, w: 2, head: 10 }, { t: 'text', p: V.mul(v.u, 0.26), s: '1′', size: 16, color: INK });
        }
        o.push({ t: 'text', p: V.mul(v.u, 2.16), s: '*' + title + '*', size: 15, color: INK },
          { t: 'text', p: V.mul(v.u, -1.93), s: line, size: 14, color: GREY },
          { t: 'text', p: V.mul(v.u, -2.17), s: '*' + result + '*', size: 15, color: good ? BLUE : '#b03a2e' });
        return o;
      }
    };
  }
  Surf3D.define('ch39_arrow_rules', {
    layout: 'none', cols: 2, state: {}, calc: { OPS: OPS, before: before, after: after, moment: moment, centre: centre },
    panels: [
      panel('mz', '(a) /m/：磁気モーメントが鏡映面に垂直', '鏡映面に垂直な矢印は', 'そのまま', true, '(a) 磁気モーメントの矢印が鏡映面に垂直なとき：輪は同じ向きに回り，矢印はそのまま．'),
      panel('my', '(b) /m/：磁気モーメントが鏡映面に平行', '鏡映面に平行な矢印は', '逆になる', false, '(b) 磁気モーメントの矢印が鏡映面に平行なとき：輪は逆に回り，矢印は逆になる．'),
      panel('inv', '(c) ~1~：反転', 'どの向きの矢印も', 'そのまま', true, '(c) 反転：輪の回り方も矢印もそのまま．'),
      panel('rev', '(d) 1′：矢印を逆にする操作', '輪の場所は変わらず，矢印は', '逆になる', false, '(d) 矢印を逆にする操作：輪の場所は同じで，回り方と矢印が逆になる．')
    ]
  });
})();
