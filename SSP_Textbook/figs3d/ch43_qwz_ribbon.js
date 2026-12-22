/* 図43.4  Qi–Wu–Zhang 模型のリボン（W = 20 列）のバンドとエッジ状態（plot2d-figure.js のデータ）
 * 40×40 の実対称行列を kx ごとに対角化する．H(−kx) は H(kx) を上下に裏返して τz ではさんだものなので，kx > 0 だけを解く．
 * 色：上（下）の 5 列にいる確率が 0.8 を超えた状態 */
(function () {
  'use strict';
  var Q = Plot2D.qwz, num = Plot2D.num, PI = Math.PI;
  var W = 20, M = 80, EDGE = 5, TH = 0.8, UP = '#7b2d3b', LO = '#1f4e8c', GR = '#b8b8b8', EF = '#2f7d4f';
  var WORDS = {
    energy: 'エネルギー <i>E</i>', right: '右上がり', left: '右下がり', net: '正味', chern: 'バルクの Chern 数 <i>C</i>', undef: '決まらない',
    title: 'リボンのバンド（<i>W</i> = 20 列）', gap: 'ギャップ',
    closed: 'バルクのギャップが閉じているので，エッジ状態の本数は決まらない．幅が有限なので，図には少しすき間が残る．',
    mark: '色の線は，端に偏った状態というだけで，本数には数えない．',
    metal: '<i>E<sub>F</sub></i> がバルクのバンドの中にある．エッジ状態の本数は数えられない．',
    thin: 'ギャップが小さく，リボンが細すぎる．エッジ状態の色が消える．',
    none: 'ギャップの中に，状態は無い．',
    up: '上のエッジの電子は右へ，下のエッジの電子は左へ進む．', down: '上のエッジの電子は左へ，下のエッジの電子は右へ進む．'
  };
  /* kx = (i + ½)π/M，i = −M … M−1 の順に，{ k, E[], top[], bot[] } を並べる */
  function solve(u) {
    var pos = [], n = 2 * W, i, j, q;
    for (i = 0; i < M; i++) {
      var k = (i + 0.5) * PI / M, r = Q.ribbon(k, u, W), top = [], bot = [];
      for (q = 0; q < n; q++) {
        var t = 0, b = 0;
        for (j = 0; j < 2 * EDGE; j++) { b += r.V[j * n + q] * r.V[j * n + q]; t += r.V[(n - 1 - j) * n + q] * r.V[(n - 1 - j) * n + q]; }
        top.push(t); bot.push(b);
      }
      pos.push({ k: k, E: Array.from(r.E), top: top, bot: bot });
    }
    return pos.slice().reverse().map(function (o) { return { k: -o.k, E: o.E, top: o.bot, bot: o.top }; }).concat(pos);
  }
  /* 片方のエッジの状態を，隣の kx の同じエッジの状態（エネルギーが近いもの）とつなぐ．最後は 2π 先の最初の行とつなぎ，kx = π の横切りも数える */
  function track(rows, side) {
    var seg = [], dk = PI / M, i, a, b, f = rows[0];
    rows = rows.concat([{ k: f.k + 2 * PI, E: f.E, top: f.top, bot: f.bot }]);
    for (i = 1; i < rows.length; i++) {
      var p = rows[i - 1], q = rows[i];
      for (a = 0; a < p.E.length; a++) if (p[side][a] > TH) {
        var best = -1;
        for (b = 0; b < q.E.length; b++) if (q[side][b] > TH && (best < 0 || Math.abs(q.E[b] - p.E[a]) < Math.abs(q.E[best] - p.E[a]))) best = b;
        if (best >= 0 && Math.abs(q.E[best] - p.E[a]) < 2 * dk) seg.push([p.k, p.E[a], q.k, q.E[best]]);
      }
    }
    return seg;
  }
  function crossings(seg, ef) {
    return seg.filter(function (s) { return (s[1] <= ef) !== (s[3] <= ef); }).map(function (s) {
      return { k: s[0] + (ef - s[1]) / (s[3] - s[1]) * (s[2] - s[0]), s: s[3] > s[1] ? 1 : -1 };
    });
  }
  /* 交点の符号の置き場所：E_F の破線の上か下で，エッジの線から離れたところを選ぶ */
  function place(a, m, c, ef) {
    var x0 = a.X(c.k), y0 = a.Y(ef), best = null, far = -1;
    [34, -34, 46, -46, 58, -58, 70, -70].forEach(function (dx) { [15 * c.s * (dx > 0 ? 1 : -1), -15 * c.s * (dx > 0 ? 1 : -1)].forEach(function (dy) {
      var x = x0 + dx, y = y0 + dy, d = 8;                    /* 8 px 離れていれば十分とする */
      if (x < a.L + 14 || x > a.R - 14) return;
      m.up.concat(m.lo).forEach(function (g) { [0, 0.5, 1].forEach(function (t) {
        d = Math.min(d, Math.hypot(Math.max(0, Math.abs(a.X(g[0] + t * (g[2] - g[0])) - x) - 10), Math.max(0, Math.abs(a.Y(g[1] + t * (g[3] - g[1])) - y) - 6)));
      }); });
      if (d > far + 0.01) { far = d; best = [x, y]; }
    }); });
    return best;
  }
  var last = {};
  Plot2D.define('ch43_qwz_ribbon', {
    maxWidth: 640,
    initial: { u: -3, ef: 0.1 },
    controls: [
      { slider: 'u', label: '<i>u</i>', min: -3.5, max: 3.5, step: 0.1, digits: 1 },
      { buttons: 'u', values: [-3, -2, -1, 0, 1, 2, 3], digits: 0 },
      { slider: 'ef', label: '<i>E<sub>F</sub></i>', min: -0.8, max: 0.8, step: 0.1, digits: 1 }
    ],
    compute: function (s) {
      var m = last;
      if (m.u !== s.u) {
        var rows = solve(s.u), half = Q.gap(s.u) / 2, thin = false;
        rows.forEach(function (r) { r.E.forEach(function (e, n) { if (Math.abs(e) < 0.9 * half && r.top[n] < TH && r.bot[n] < TH) thin = true; }); });
        m = last = { u: s.u, rows: rows, up: track(rows, 'top'), lo: track(rows, 'bot'), half: half, closed: Q.closed(s.u), thin: thin };
        m.mark = m.up.length + m.lo.length > 0;
        m.C = m.closed ? null : Math.round(Q.chern(s.u, 40));
      }
      m.x = crossings(m.up, s.ef);
      m.state = m.closed ? 'closed' : Math.abs(s.ef) >= m.half - 1e-9 ? 'metal' : m.thin ? 'thin' : 'ok';
      m.plus = m.x.filter(function (c) { return c.s > 0; }).length;
      m.minus = m.x.length - m.plus;
      return m;
    },
    status: function (s, m) {
      var ok = m.state === 'ok', dash = '\u2014', net = m.plus - m.minus;
      return Plot2D.items([['上のエッジで <i>E<sub>F</sub></i> を横切る線の正味の本数', ok ? num(net, 0, true) : dash],
        [WORDS.chern, m.closed ? WORDS.undef : num(m.C, 0, true)]],
        ok ? (net > 0 ? WORDS.up : net < 0 ? WORDS.down : WORDS.none) : WORDS[m.state] + (m.state === 'closed' && m.mark ? WORDS.mark : ''));
    },
    probe: ['closed', 'metal', 'thin', 'ok'].map(function (t) { return [{}, { state: t, plus: 1, minus: 0, C: 1, mark: true }]; }),
    key: '<span><b style="background:' + UP + '"></b>上のエッジ</span><span><b style="background:' + LO + '"></b>下のエッジ</span><span><b style="background:' + GR +
      '"></b>そのほか</span><span><b style="background:repeating-linear-gradient(90deg,' + EF + ' 0 7px,transparent 7px 10px)"></b><i>E<sub>F</sub></i></span>',
    panels: [
      { title: WORDS.title, height: 360,
        alt: function (s, m) { return 'u = ' + num(s.u, 1) + ' のリボンのバンド．' + (m.state === 'ok' ? '上のエッジで Fermi 準位を横切る線は，右上がり ' + m.plus + ' 本，右下がり ' + m.minus + ' 本' : ''); },
        draw: function (p, s, m) {
          var a = p.axes({ box: [54, 8, 32, 50], x: [-PI, PI], y: [-3, 3], yt: [-3, -2, -1, 0, 1, 2, 3].map(function (v) { return [v, num(v)]; }),
            xt: [[-PI, '\u2212π'], [-PI / 2, '\u2212π/2'], [0, '0'], [PI / 2, 'π/2'], [PI, 'π']], xl: '<i>k<sub>x</sub></i>', yl: WORDS.energy });
          a.inside(function () {
            var x = [-PI].concat(m.rows.map(function (r) { return r.k; }), [PI]), R = m.rows, n;
            for (n = 0; n < 2 * W; n++) a.curve(x, [R[0].E[n]].concat(R.map(function (r) { return r.E[n]; }), [R[R.length - 1].E[n]]), { color: GR, width: 0.9 });
            p.line([[a.L, a.Y(s.ef)], [a.R, a.Y(s.ef)]], { color: EF, width: 1.8, dash: [7, 4] });
            [[m.lo, LO], [m.up, UP]].forEach(function (t) { t[0].forEach(function (g) {
              [0, 2 * PI].forEach(function (z) {                     /* 右端をまたぐ線は，左端にも描く */
                if (z && g[2] < PI) return;
                p.line([[a.X(g[0] - z), a.Y(g[1])], [a.X(g[2] - z), a.Y(g[3])]], { color: t[1], width: 3 });
              });
            }); });
          });
          a.frame();
          if (m.state === 'ok') m.x.forEach(function (c) {
            var q = place(a, m, c, s.ef);
            p.dot(a.X(c.k), a.Y(s.ef), 5.5, { fill: '#fff', color: UP, width: 2.4 });
            p.text((c.s > 0 ? '+' : '\u2212') + '1', q[0], q[1], { color: UP, halo: true, px: 16 });
          });
          p.text('<i>E<sub>F</sub></i>', a.R + 8, a.Y(s.ef), { color: EF, align: 'left' });
        } }
    ],
    _test: { solve: solve, track: track, crossings: crossings }
  });
})();
