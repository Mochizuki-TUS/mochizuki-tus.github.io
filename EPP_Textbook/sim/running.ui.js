/* running.ui.js — 遮蔽と反遮蔽，ひもの切断：場面の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_RUNNING, K = U.color;
  var GL = '#6c3483', RED = '#c0392b', NAVY = '#1a5276', TAU = 2 * Math.PI;   /* グルーオン＝紫，＋と赤の色荷＝赤，−＝紺 */

  /* ---------------- 共通の絵 ---------------- */
  function circ(c, x, y, r, fill, line, w) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w || 1.5; c.stroke(); } }
  function ball(c, x, y, r, txt, o) { circ(c, x, y, r, o.open ? '#fff' : o.color, o.color, o.w || 1.8); U.label(c, txt, x, y, { size: o.size || r * 1.25, bold: true, color: o.open ? o.color : '#fff', halo: false, box: false }); }
  function coil(c, x0, y0, x1, y1, r, w) {                    /* グルーオン：巻いた線 */
    var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = Math.max(2, Math.round((L - 2 * r) / 6)), i, N = n * 14;
    c.save(); c.strokeStyle = GL; c.lineWidth = w || 2; c.lineJoin = 'round'; c.beginPath();
    for (i = 0; i <= N; i++) { var t = i / N, f = t * n * TAU, a = r + (L - 2 * r) * t - r * Math.cos(f), b = r * Math.sin(f), x = x0 + ux * a - uy * b, y = y0 + uy * a + ux * b; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke(); c.restore();
  }
  /* 対の列を描く．pairs は EPP_RUNNING.columns の結果．中心が pr より内側の印は濃く，外は薄い．先頭の印には金色の輪．描いた印を cv.eppMarks に残す */
  function drawPairs(c, q, pairs, angle, pr, near, far, o) {
    var b = q.b, marks = [];
    function at(rho, k, side) { var a = angle(k) + side * Math.asin(Math.min(0.9, (b + 1) / rho)); return [rho * Math.cos(a), -rho * Math.sin(a)]; }
    pairs.forEach(function (p) {
      var n = at(p.near, p.col, p.side), f = at(p.far, p.col, p.side), mx = (n[0] + f[0]) / 2, my = (n[1] + f[1]) / 2, w = o.turn ? o.turn(p) : 0;
      function rot(v) { var x = v[0] - mx, y = v[1] - my; return [q.cx + mx + x * Math.cos(w) - y * Math.sin(w), q.cy + my + x * Math.sin(w) + y * Math.cos(w)]; }
      n = rot(n); f = rot(f); var In = Math.hypot(n[0] - q.cx, n[1] - q.cy) <= pr + 1e-6, Fi = Math.hypot(f[0] - q.cx, f[1] - q.cy) <= pr + 1e-6;
      c.save(); c.globalAlpha = In ? 1 : 0.35; c.lineCap = 'round'; c.strokeStyle = '#a9b4bb'; c.lineWidth = 2 * b + 4; c.beginPath(); c.moveTo(n[0], n[1]); c.lineTo(f[0], f[1]); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2 * b + 2; c.stroke(); c.restore();
      [[f, far, Fi, 0], [n, near, In, p.m === 0 && In && o.gold]].forEach(function (e) {
        c.save(); if (!e[2]) c.globalAlpha = 0.35; if (e[3]) circ(c, e[0][0], e[0][1], b + 3, 'rgba(255,196,40,1)');
        ball(c, e[0][0], e[0][1], b, e[1].t, { color: e[1].c, open: e[1].open, size: b * 1.6, w: 1.2 }); c.restore();
        marks.push({ x: e[0][0] - q.cx, y: e[0][1] - q.cy, t: e[1].t, on: e[2] });
      });
    });
    return marks;
  }
  /* 地図の場所取り：W ≥ 560 では左に円い地図，右に計数とグラフ．狭いときは上から順に */
  function layout(W, H) {
    if (W >= 560) { var s = Math.min(H, W * 0.5); return { wide: true, cx: s / 2 + 4, cy: H / 2 + 8, R: s / 2 - 42, b: 7, step: 27, core: 17, tok: [s + 34, 58], tr: Math.min(11, (W - s - 90) / 30), box: [s + 62, 150, W - 18, H - 46] }; }
    var R = Math.min(W * 0.29, 108); return { wide: false, cx: W / 2, cy: R + 32, R: R, b: 5.3, step: 20, core: 14, tok: [14, 2 * R + 84], tr: 9, box: [46, 2 * R + 154, W - 14, H - 42] };
  }
  function scaleMap(q, r0, r1) { return function (r) { return q.core + 8 + (q.R - q.core - 8) * Math.log(r / r0) / Math.log(r1 / r0); }; }
  function tokens(c, q, title, n, col, sign, off, tail) {      /* 差し引きの絵：n 個の印のうち off 個を消す．n − off が，球の中の印を数えた合計 */
    U.label(c, title, q.tok[0], q.tok[1] - (q.wide ? 26 : 20), { size: q.wide ? 13 : 12, align: 'left', bold: true });
    var r = q.tr, i, x;
    for (i = 0; i < n; i++) {
      x = q.tok[0] + r + i * (2 * r + 3); var gone = i >= n - off;
      ball(c, x, q.tok[1], r - 1, sign, { color: gone ? '#b8c0c6' : col, open: gone, size: r * 1.5 });
      if (gone) { c.strokeStyle = K.bad; c.lineWidth = 2; c.beginPath(); c.moveTo(x - r, q.tok[1] + r); c.lineTo(x + r, q.tok[1] - r); c.stroke(); }
    }
    U.label(c, tail, q.tok[0], q.tok[1] + (q.wide ? 24 : 20), { size: q.wide ? 12 : 11, align: 'left', color: K.sub });
  }
  function probe(c, q, rho, col, tint) { circ(c, q.cx, q.cy, rho, tint); c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, rho, null, col, 2.4); c.restore(); }
  function ray(c, q, rho, col) { if (rho > q.core + 16) U.arrow(c, q.cx + q.core, q.cy, q.cx + rho, q.cy, { color: col, width: 2, head: 9 }); }
  function fm(r) { return U.html(U.fmt(r, r >= 100 ? 3 : 2)) + ' fm'; }
  function energy(r) { var q = M.Q(r); return q >= 1000 ? U.fmt(q / 1000, 2) + ' TeV' : q >= 1 ? U.fmt(q, q >= 100 ? 3 : 2) + ' GeV' : q >= 1e-3 ? U.fmt(q * 1000, 2) + ' MeV' : U.fmt(q * 1e6, 2) + ' keV'; }

  /* =================================================================
     場面 1：電荷は，近くで見ると強くなる？
     ================================================================= */
  function setupScreen(S) {
    var NEAR = M.dist(M.MZ), FAR = 1e4, N = 8, Z = 12, starts = M.screenStarts(N, NEAR), align = 1;   /* Z：中心の電荷の印の数．N：打ち消す列の数（遠くでも Z − N が残る） */
    var order = [0, 4, 6, 2, 7, 5, 1, 3], rnd = U.rng(5), tilt = [];     /* 列の始まりを四方に散らす順と，そろう前のばらばらの向き */
    for (var i = 0; i < 80; i++) tilt.push((rnd() - 0.5) * 2 * Math.PI);
    var xs = [], ys = []; for (i = 0; i <= 120; i++) { var rr = NEAR * Math.pow(FAR / NEAR, i / 120); xs.push(rr); ys.push(M.alphaRatio(rr)); }
    var inner = null;                                     /* いま球の中に描いてある印の数（絵から数えたもの） */
    function sum(g) { return Z - g.near + g.far; }         /* 中心の電荷 Z から，球の中の印を差し引きした合計（中心と同じ符号の量） */
    function tail(g) { var s = S.get('sign'), p = s < 0 ? g.near : g.far, m = s < 0 ? g.far : g.near, h = s < 0 ? '−' : '+'; return '中心 ' + h + Z + '，中の + ' + p + ' 個と − ' + m + ' 個で，合計 ' + h + sum(g); }

    S.canvas({
      aspect: 0.56, narrow: 1.48, maxHeight: 500, minHeight: 330,
      label: function () { var g = inner; return '電荷のまわりに電子と陽電子の対が並ぶ模式図．見る距離は ' + U.fmt(S.get('r'), 3) + ' fm．' + (align === 1 && g ? tail(g) : '対の向きがそろう途中'); },
      draw: function (c, W, H) {
        var q = layout(W, H), r = S.get('r'), rho = scaleMap(q, NEAR, FAR), pr = rho(r), sg = S.get('sign');
        var near = sg < 0 ? { t: '+', c: RED } : { t: '−', c: NAVY }, far = sg < 0 ? { t: '−', c: NAVY } : { t: '+', c: RED }, col = sg < 0 ? NAVY : RED;
        probe(c, q, pr, K.accent, 'rgba(14,107,123,.09)');
        /* 対の列：始まりの距離から外へ，端と端がとなり合って並ぶ */
        var pairs = M.columns(starts.map(function (s) { return rho(s); }), q.R, q.step);
        var marks = drawPairs(c, q, pairs, function (k) { return (22.5 + 45 * order[k]) * Math.PI / 180; }, pr, near, far, { gold: align === 1, turn: function (p) { return (1 - align) * tilt[(p.col * 7 + p.m) % 80]; } });
        inner = { near: 0, far: 0 }; marks.forEach(function (m) { if (m.on) inner[m.t === near.t ? 'near' : 'far']++; });
        S.cv.eppMarks = { marks: marks, pr: pr };           /* 絵の印の一覧（数と札が合うかを確かめるため） */
        c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, pr, null, K.accent, 2.4); c.restore();
        ball(c, q.cx, q.cy, q.core, (sg < 0 ? '−' : '+') + Z, { color: col, size: q.core * 0.85 });
        ray(c, q, pr, K.accent);
        U.label(c, '見る距離 *r* = ' + U.fmt(r, r >= 100 ? 3 : 2) + ' fm', q.wide ? 8 : 6, 13, { size: q.wide ? 14 : 12.5, align: 'left', bold: true, color: K.accent });
        tokens(c, q, '球の中の電荷（変化を誇張．実際は 2 % 以下）', Z, col, sg < 0 ? '−' : '+', align === 1 ? Z - sum(inner) : 0, align === 1 ? tail(inner) : align < 0.5 ? '向きがばらばらで，平均すると打ち消しは無い' : '対の向きがそろうと，打ち消しが始まる');
        var ax = U.axes(c, { box: q.box, x: [NEAR, FAR], y: [1, 1.02], xlog: true, xticks: [0.01, 1, 100, 1e4], yticks: [1, 1.01, 1.02], xlabel: '← 近い　距離 *r* [fm]　遠い →', ylabel: '電荷の力の強さ *α*(*r*)／*α*(∞)' });
        ax.vline(386, { color: K.faint });
        ax.line(xs, ys, { color: NAVY, width: 3 });
        U.label(c, '386 fm', ax.X(386), ax.box[1] + (q.wide ? 34 : 9), { size: 11, color: K.sub });
        if (align === 1) { ax.point(r, M.alphaRatio(r), { color: K.accent, r: 7 }); }
      }
    });
    S.caption('<b style="color:' + RED + '">＋</b> 陽電子　<b style="color:' + NAVY + '">−</b> 電子　<b style="color:#e0a000">●</b> 相手がとなりにいない，列の先頭．濃い印が球の中．円は模式図（対数の目盛），グラフは計算値です．');
    S.main('▶ 近づいてみる', function () { var r = S.get('r'); zoom(r < NEAR * 1.05 ? FAR : r, NEAR); });
    function zoom(a, b, done) { align = 1; S.anim(4200, function (t) { S.controls.r.set(t === 1 ? b : a * Math.pow(b / a, t)); }, done); }
    S.slider({ id: 'r', label: '見る距離 <i>r</i>', min: NEAR, max: FAR, value: 386, log: true, format: fm, onChange: function () { align = 1; } });
    S.choice({ id: 'sign', label: '中心に置く電荷', value: -1, options: [{ value: -1, label: '電子（−）', icon: ico(NAVY, '−') }, { value: 1, label: '陽電子（+）', icon: ico(RED, '+') }], onChange: function () { align = 1; } });
    function ico(col, t) { return U.svg.html(28, 26, function (g) { U.svg.el(g, 'circle', { cx: 14, cy: 13, r: 11, fill: col }); U.svg.label(g, t, 14, 13, { color: '#fff', bold: true, size: 16, halo: false }); }); }
    S.readout(function () {
      var r = S.get('r'), up = 100 * (M.alphaRatio(r) - 1);
      return [{ label: '電荷の力の強さ <i>α</i>（電子の対だけの計算）', value: '約 1/' + U.fmt(M.alphaInv(r), 3), note: '遠くでは 1/137（微細構造定数）．すべての荷電粒子の対を入れると，0.0022 fm で 1/129' },
        { label: '遠くで測った値と比べて', value: up < 0.05 ? 'ほぼ同じ' : '約 ' + U.fmt(up, 2) + ' % 強い', note: '電子の対だけの計算です．すべてを入れると，0.0022 fm で約 6 % 強くなります' },
        { label: 'この距離を見るのに要るエネルギー', value: '約 ' + energy(r), note: '近くを見るほど，高いエネルギーが要ります' }];
    });
    S.reset(function () { align = 1; });
    S.tries([
      { label: '電荷を置いた瞬間', look: 'ばらばらだった対の向きが，どうそろうかを見ます．中心に近い端は，どちらの電荷でしょうか．',
        run: function (done) { S.controls.sign.set(-1); S.controls.r.set(386); align = 0; S.anim(2200, function (t) { align = t; }, done, { ease: true }); },
        learned: '電子（−）に，陽電子（+）の側が引き寄せられます．となりどうしの + と − は打ち消し合い，列の先頭の + が残ります．その分だけ，外から見た電荷は中心の電荷より小さくなります（遮蔽）．' },
      { label: '加速器でうんと近づく', look: '球を小さくしていきます．球の中の + と − の数，合計，グラフの点の動きを見ます．',
        run: function (done) { S.controls.sign.set(-1); zoom(386, NEAR, done); },
        learned: function () { return '近づくと対の雲の内側に入り，打ち消しが減って電荷の力が強く見えます．' + U.fmt(NEAR, 2) + ' fm（<i>Z</i> 粒子の質量 91 GeV に当たる距離）で，1/137 が 1/' + U.fmt(M.alphaInv(NEAR), 3) + ' になりました．これは電子の対だけの計算です．ミュオンやクォークなどの対も入れると 1/129 になります．'; } },
      { label: '遠くへ離れる', look: '1 fm から 10000 fm まで離れます．グラフがどこで平らになるかを見ます．',
        run: function (done) { S.controls.sign.set(-1); zoom(1, FAR, done); },
        learned: '約 386 fm（電子の換算 Compton 波長）より遠くでは，1/137 のまま変わりません．電気の力は消えずに，決まった強さで残ります．' }
    ]);
  }

  /* =================================================================
     場面 2：色の力は，近くと遠くで，どちらが強い？
     ================================================================= */
  function setupAsym(S) {
    var NEAR = 0.0002, FAR = 0.197, EDGE = 1, NG = 11, Z = 4, glue = M.cloudStarts(NG, NEAR, FAR);
    function nf() { return S.get('world') === 'real' ? null : S.get('nf'); }
    function curve(f) { var xs = [], ys = []; for (var i = 0; i <= 100; i++) { var r = NEAR * Math.pow(FAR / NEAR, i / 100), a = M.alphas(M.Q(r), f); xs.push(r); ys.push(a > 0.8 ? null : a); } return [xs, ys]; }
    var real = curve(null);
    function terms(r) { var f = nf(), k = f == null ? M.flavors(M.Q(r)) : f; return { k: k, q: M.quarkTerm(k).toFixed(1), up: M.beta0(k) > 0 }; }     /* 札と読み出しで同じ数を使う */
    function val(r) { return M.alphas(M.Q(r), nf()); }

    S.canvas({
      aspect: 0.56, narrow: 1.48, maxHeight: 500, minHeight: 330,
      label: function () { var r = S.get('r'), v = val(r); return 'クォークのまわりのグルーオンの雲の模式図．見る距離は ' + U.fmt(r, 2) + ' fm．色の力の強さは' + (v > 1 ? ' 1 を超え，この式は使えない' : '約 ' + U.fmt(v, 2)); },
      draw: function (c, W, H) {
        var q = layout(W, H), r = S.get('r'), rho = scaleMap(q, NEAR, FAR), pr = rho(r), f = nf(), P = M.quarkStarts(f, NEAR, FAR), T = terms(r);
        circ(c, q.cx, q.cy, q.R + (q.wide ? 34 : 22), '#eef0f1'); circ(c, q.cx, q.cy, q.R, '#fff');
        probe(c, q, pr, GL, 'rgba(108,52,131,.09)');
        var used = []; for (var u = q.core; u <= q.R; u += 10) used.push([u, 0]);      /* 先に置いた物（矢印，対）．グルーオンはそこから離して置く */
        drawPairs(c, q, M.columns(P.map(function (s) { return rho(s); }), q.R, q.step), function (k) { return P.length > 1 ? ((k * (P.length % 5 ? 5 : 3)) % P.length + 0.5) / P.length * TAU : 2; }, pr, { t: 'q̄', c: '#a06f00', open: true }, { t: 'q', c: NAVY }, { gold: true })
          .forEach(function (m) { used.push([m.x, -m.y]); });
        glue.forEach(function (s0, k) {
          var d = rho(s0), best = -1, a = 0, len = q.wide ? 26 : 20;
          for (var j = 0; j < 48; j++) { var b = 0.62 + k * 2.39996 + j * TAU / 48, near = 1e9; used.forEach(function (p) { near = Math.min(near, Math.hypot(p[0] - d * Math.cos(b), p[1] - d * Math.sin(b))); }); near = Math.min(near, 34); if (near > best + 0.5) { best = near; a = b; } }
          used.push([d * Math.cos(a), d * Math.sin(a)]);
          var x = q.cx + d * Math.cos(a), y = q.cy - d * Math.sin(a), tx = -Math.sin(a) * len / 2, ty = -Math.cos(a) * len / 2;
          c.save(); if (s0 > r * 1.0001) c.globalAlpha = 0.3; else { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x, y, len * 0.5, 0, TAU); c.fill(); }
          coil(c, x - tx, y - ty, x + tx, y + ty, q.wide ? 5 : 4, q.wide ? 2.2 : 1.8); c.restore();
        });
        c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, pr, null, GL, 2.4); c.restore();
        U.label(c, '閉じ込めの領域', q.cx, q.cy + q.R + (q.wide ? 17 : 11), { size: q.wide ? 12 : 11, color: K.sub });
        ball(c, q.cx, q.cy, q.core, 'q', { color: NAVY });
        ray(c, q, pr, GL);
        U.label(c, '見る距離 *r* = ' + U.fmt(r, 2) + ' fm', q.wide ? 8 : 6, 13, { size: q.wide ? 14 : 12.5, align: 'left', bold: true, color: GL });
        gauge(c, q, r, T);
        var ax = U.axes(c, { box: q.box, x: [NEAR, EDGE], y: [0, 0.5], xlog: true, xticks: [0.001, 0.01, 0.1, 1], yticks: [0, 0.2, 0.4], xlabel: '← 近い　距離 *r* [fm]　遠い →', ylabel: '色の力の強さ *α*_{s}(*r*)' });
        c.fillStyle = '#eceff0'; c.fillRect(ax.X(FAR), q.box[1], q.box[2] - ax.X(FAR), q.box[3] - q.box[1]);
        if (q.wide || !(val(r) > 1)) U.label(c, '閉じ込め', (ax.X(FAR) + q.box[2]) / 2, (q.box[1] + q.box[3]) / 2, { size: 11, color: K.sub, halo: false });
        ax.line(real[0], real[0].map(function (d) { return M.ALPHA0 * M.alphaRatio(d); }), { color: '#b9770e', width: 2.4, dash: U.dash.dashed });
        var low = !q.wide && f >= 17;      /* 右端で曲線と重なるときは，凡例の形で左上に書く */
        U.label(c, q.wide ? '電気の力 *α*（ほとんど平ら）' : low ? '- - 電気の力 *α*' : '電気の力 *α*', low ? ax.X(NEAR) + 6 : ax.X(FAR) - 4, low ? ax.Y(0.24) : ax.Y(0) - (q.wide ? 13 : 10), { size: 11, align: low ? 'left' : 'right', color: '#8a5806' });
        if (f != null) { ax.line(real[0], real[1], { color: K.ghost, width: 3 }); }
        var me = curve(f); ax.line(me[0], me[1], { color: GL, width: 3 });
        var v = val(r); if (v <= 0.5) ax.point(r, v, { color: GL, r: 7 });
        else { var tx0 = ax.X(r), ty0 = q.box[1]; c.fillStyle = GL; c.beginPath(); c.moveTo(tx0, ty0 + 1); c.lineTo(tx0 - 7, ty0 + 13); c.lineTo(tx0 + 7, ty0 + 13); c.closePath(); c.fill(); U.label(c, v > 1 ? '1 を超える' : '約 ' + U.fmt(v, 2), tx0 + (v > 1 ? 5 : -11), ty0 + (q.wide ? 30 : 25), { size: q.wide ? 12 : 11, align: v > 1 ? 'left' : 'right', bold: true, color: GL }); }
        if (f != null) U.label(c, (W < 330 ? 'もし ' : 'もしも ') + f + ' 種類（灰色が現実）', q.box[0] + 6, q.box[1] + 10, { size: 12, align: 'left', bold: true, color: GL });
      }
    });
    /* 差し引きの帯：長さは，中心の色荷 Z ＋ 足した効き目 − 引いた効き目．目盛の線は，いちばん近い所での長さ */
    function gauge(c, q, r, T) {
      var x = q.tok[0], y = q.tok[1], w = q.wide ? Math.min(300, q.box[2] - x) : q.box[2] - x - 4, u = w / (Z + NG), add = Z + NG * Math.log(r / NEAR) / Math.log(FAR / NEAR), sub = M.quarkSum(r, nf(), NEAR, FAR), left = Math.max(0, add - sub), h = q.wide ? 9 : 7;
      U.label(c, '球の中に見える色荷（誇張した模式図）', x, y - (q.wide ? 26 : 20), { size: q.wide ? 13 : 12, align: 'left', bold: true });
      c.fillStyle = '#eef0f1'; c.fillRect(x, y - h, w, 2 * h); c.fillStyle = GL; c.fillRect(x, y - h, left * u, 2 * h);
      c.save(); c.beginPath(); c.rect(x + left * u, y - h, (add - left) * u, 2 * h); c.fillStyle = '#fff'; c.fill(); c.clip(); c.strokeStyle = K.bad; c.lineWidth = 1.5; c.beginPath(); for (var i = -h * 2; i < w; i += 6) { c.moveTo(x + i, y + h); c.lineTo(x + i + 2 * h, y - h); } c.stroke(); c.restore();
      c.strokeStyle = GL; c.lineWidth = 1.2; c.strokeRect(x, y - h, add * u, 2 * h);
      c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(x + Z * u, y - h - 4); c.lineTo(x + Z * u, y + h + 4); c.stroke();
      U.label(c, 'いまの距離での効き目：足す 11，引く ' + T.q, x, y + (q.wide ? 24 : 19), { size: q.wide ? 12 : 11, align: 'left' });
      U.label(c, '印は効き目の目安で，粒子の個数ではありません', x, y + (q.wide ? 42 : 34), { size: q.wide ? 12 : 11, align: 'left', color: K.sub });
    }
    S.caption('<b style="color:' + GL + '">紫のコイル</b> グルーオン（足す）　<b style="color:#e0a000">●</b> 反クォーク <i>q̄</i>（引く）．帯の紫が残りの色荷，斜線が引かれた分，黒い線がいちばん近い所での長さです．円は模式図（対数の目盛），グラフは計算値です．');
    S.main('▶ 遠ざかってみる', function () { var r = S.get('r'); go(null, r > FAR * 0.95 ? NEAR : r); });
    function go(done, from) { var a = from || NEAR; S.anim(4200, function (t) { S.controls.r.set(t === 1 ? FAR : a * Math.pow(FAR / a, t)); }, done); }
    S.slider({ id: 'r', label: '見る距離 <i>r</i>', min: NEAR, max: FAR, value: 0.02, log: true, format: fm });
    S.choice({ id: 'world', label: 'クォークの種類の数', value: 'real', options: [{ value: 'real', label: '現実の世界', sub: '近いほど多く，3〜5 種類' }, { value: 'if', label: 'もしもの世界', sub: 'つまみで決める' }] });
    S.slider({ id: 'nf', label: 'もしも，クォークが <i>n</i><sub>f</sub> 種類だったら', min: 0, max: 20, step: 1, value: 5, format: function (v) { return v + ' 種類'; }, onChange: function () { S.controls.world.set('if'); } });
    S.readout(function () {
      var r = S.get('r'), v = val(r), T = terms(r);
      return [{ label: '色の力の強さ（強い力の結合定数 <i>α</i><sub>s</sub>）', value: v > 1 ? '1 を超える' : '約 ' + U.fmt(v, 2), note: v > 1 ? 'この式が使えないほど強くなっています' : '電気の力 <i>α</i> の約 ' + U.fmt(v / (M.ALPHA0 * M.alphaRatio(r)), 2) + ' 倍' },
        { label: '遠ざかると', value: T.up ? '強くなる（反遮蔽）' : '弱くなる（遮蔽）', note: '効き目の比べ合い：グルーオンが足す 11，クォーク ' + T.k + ' 種類が引く ' + T.q },
        { label: 'この距離を見るのに要るエネルギー', value: '約 ' + energy(r), note: '近くを見るほど，高いエネルギーが要ります' }];
    });
    S.reset(function () {});
    S.tries([
      { label: 'クォークのそばから離れる', look: '現実の世界で，陽子の半径の約 4 分の 1（0.2 fm）まで離れます．紫の印と帯の増え方，グラフの点の動きを見ます．',
        run: function (done) { S.controls.world.set('real'); go(done); },
        learned: function () { return '遠いほど，球の中にグルーオンの色荷が多く入り，色の力が強くなります．強さは 0.0022 fm の ' + U.fmt(M.alphas(M.MZ), 2) + ' から 0.2 fm の ' + U.fmt(M.alphas(1), 2) + ' へ，約 3 倍です．逆に近いほど弱く，クォークは自由に近づきます（漸近的自由）．この式が使えるのは，ここまでです．'; } },
      { label: 'クォークが 20 種類なら？', look: 'クォークの種類をふやした世界です．帯の斜線（引かれた分）と，曲線の傾きを見ます．',
        run: function (done) { S.controls.world.set('if'); S.controls.nf.set(20); go(done); },
        learned: '引く効き目 13.3 が足す効き目 11 を上回り，遠いほど弱くなりました．電気の力と同じ向きです．入れ替わるのは 17 種類からで，現実の 3〜5 種類（全部でも 6 種類）ではグルーオンが勝ちます．' },
      { label: 'クォークが 0 種類なら？', look: 'グルーオンだけの世界です．曲線が灰色（現実）よりどうなるかを見ます．',
        run: function (done) { S.controls.world.set('if'); S.controls.nf.set(0); go(done); },
        learned: '引く相手がいないので，遠ざかると現実より急に強くなり，途中で 1 を超えて，この式が使えなくなります．' }
    ]);
  }

  /* =================================================================
     場面 3：クォークを引き離すと，どうなる？
     ================================================================= */
  function setupString(S) {
    var RMIN = 0.2, RMAX = 1.6, R0 = 0.4, RB = M.breakR(), geo = { s: 1, cx: 0, y: 0 }, mode = function () { return S.get('kind'); };
    var lines = [0.28, 0.62, 1.0, 1.42, 1.9, 2.45].map(function (th) { return M.fieldLine(1, th, 0.03, 9); });    /* 半分の距離を 1 とした形．距離に合わせて拡大する */
    function broken(r) { return mode() === 'color' && r >= RB; }

    var f = S.canvas({
      aspect: 0.6, narrow: 1.12, maxHeight: 450, minHeight: 340,
      label: function () { var r = S.get('r'); return mode() === 'color' ? (broken(r) ? 'ひもが切れて，中間子が 2 個できた絵' : 'クォークと反クォークが 1 本のひもでつながった絵') + '．距離は ' + U.fmt(r, 2) + ' fm' : '陽電子と電子のまわりに電気力線が広がる絵．距離は ' + U.fmt(r, 2) + ' fm'; },
      draw: function (c, W, H) {
        var small = W < 560, r = S.get('r'), top = Math.round(H * (small ? 0.45 : 0.5)), y = top * 0.5, br = small ? 14 : 18;
        geo = { s: Math.min(430, (W - 2 * br - 24) / RMAX), cx: W / 2, y: y };
        var xl = W / 2 - r * geo.s / 2, xr = W / 2 + r * geo.s / 2;
        c.fillStyle = '#f7f9fa'; c.fillRect(0, 0, W, top);
        if (mode() === 'color') colorPart(c, W, top, y, br, xl, xr, r, small); else elPart(c, W, top, y, br, xl, xr, r, small);
        /* 距離の寸法線 */
        var yd = top - 17; c.strokeStyle = K.faint; c.lineWidth = 1; c.beginPath(); [xl, xr].forEach(function (x) { c.moveTo(x, y + br + (broken(r) ? 40 : 3)); c.lineTo(x, yd + 5); }); c.stroke();
        var mid = '*r* = ' + r.toFixed(2) + ' fm', wd = U.textWidth(c, mid, 12.5, true) / 2 + 6;
        if (xr - xl > 2 * wd + 30) { U.arrow(c, W / 2 - wd, yd, xl, yd, { color: K.sub, width: 1.6, head: 8 }); U.arrow(c, W / 2 + wd, yd, xr, yd, { color: K.sub, width: 1.6, head: 8 }); }
        U.label(c, mid, W / 2, yd, { size: 12.5, bold: true });
        graph(c, [small ? 46 : 64, top + 32, W - 16, H - 44], r, small);
      }
    });
    function tube(c, a, b, y, br) {                      /* 色の力線をまとめた管（ひも） */
      var x0 = a + br * 0.7, x1 = b - br * 0.7, L = x1 - x0, w = (br < 16 ? 10 : 13) * Math.min(1, L / 30); if (L < 4) return;
      function env(t) { return Math.pow(1 - Math.pow(Math.abs(2 * t - 1), 6), 0.5); }
      function path(k, rev) { for (var i = 0; i <= 40; i++) { var t = rev ? 1 - i / 40 : i / 40, x = x0 + L * t, yy = y + k * w * env(t); if (i || rev) c.lineTo(x, yy); else c.moveTo(x, yy); } }
      c.beginPath(); path(-1); path(1, true); c.closePath(); c.fillStyle = 'rgba(108,52,131,.16)'; c.fill();
      c.strokeStyle = GL; c.lineWidth = 1.6; [-0.9, -0.45, 0, 0.45, 0.9].forEach(function (k) { c.beginPath(); path(k); c.stroke(); });
      if (L > 34) for (var j = -1; j <= 1; j++) headAt(c, x0 + L * 0.5 + 5, y + j * w * 0.72, 0, GL);
    }
    function headAt(c, x, y, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(5, 0); c.lineTo(-5, -4); c.lineTo(-5, 4); c.closePath(); c.fill(); c.restore(); }
    function q2(c, x, y, br) { ball(c, x, y, br, '反赤', { color: RED, open: true, size: br * 0.72, w: 3 }); }
    function colorPart(c, W, top, y, br, xl, xr, r, small) {
      if (!broken(r)) {
        tube(c, xl, xr, y, br); ball(c, xl, y, br, '赤', { color: RED, size: br * 0.95 }); q2(c, xr, y, br);
        U.label(c, 'クォーク *q*', xl - 4, y - br - 13, { size: 12, align: r < 0.55 ? 'right' : 'center' }); U.label(c, '反クォーク *q̄*', xr + 4, y - br - 13, { size: 12, align: r < 0.55 ? 'left' : 'center' });
        U.label(c, '色の力線は，1 本の管（ひも）にまとまる', W / 2, 14, { size: small ? 12 : 14, bold: true, color: GL });
        return;
      }
      var l = Math.min(0.4 * geo.s, (xr - xl - 2 * br - 20) / 2), a = xl + l, b = xr - l;
      var k = 1 - (r - RB) / 0.16;
      if (k > 0) { c.save(); c.globalAlpha = k; c.strokeStyle = '#e0a000'; c.lineWidth = 3; c.beginPath(); for (var i = 0; i < 12; i++) { var t = i * TAU / 12, u = br * 1.6, v = br * (2.1 + 0.6 * (i % 2)); c.moveTo(W / 2 + u * Math.cos(t), y + u * Math.sin(t)); c.lineTo(W / 2 + v * Math.cos(t), y + v * Math.sin(t)); } c.stroke(); c.restore(); }
      [[xl, a], [b, xr]].forEach(function (p) {
        c.fillStyle = '#fff'; c.strokeStyle = K.good; c.lineWidth = 1.8; c.beginPath(); c.arc(p[0], y, br + 7, Math.PI / 2, 1.5 * Math.PI); c.arc(p[1], y, br + 7, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.stroke();
        tube(c, p[0], p[1], y, br); ball(c, p[0], y, br, '赤', { color: RED, size: br * 0.95 }); q2(c, p[1], y, br);
        U.label(c, xr - xl - l < 130 ? '中間子' : '中間子（色は白）', (p[0] + p[1]) / 2, y - br - 21, { size: small ? 11.5 : 13, bold: true, color: K.good });
      });
      [[xl, 'もとの', '*q*'], [a, '新しい', '*q̄*'], [b, '新しい', '*q*'], [xr, 'もとの', '*q̄*']].forEach(function (p, i) { var col = i % 3 ? K.bad : K.ink; U.label(c, p[1], p[0], y + br + 16, { size: small ? 11 : 12, bold: true, color: col }); U.label(c, p[2], p[0], y + br + 31, { size: small ? 12 : 14, bold: true, color: col }); });
      U.label(c, W < 330 ? 'ひもが切れて，新しい対ができた（模式図）' : 'ひもが切れて，まん中に新しい対ができた（模式図）', W / 2, 13, { size: small ? 12 : 14, bold: true, color: K.bad });
    }
    function elPart(c, W, top, y, br, xl, xr, r, small) {
      var h = (xr - xl) / 2, cx = W / 2, col = '#b9770e';
      c.save(); c.beginPath(); c.rect(0, 24, W, top - 54); c.clip(); c.strokeStyle = col; c.lineWidth = 1.6;
      function draw(p, sg) { c.beginPath(); p.forEach(function (v, i) { var X = cx + v[0] * h, Y = y - sg * v[1] * h; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.stroke(); var m = Math.min(Math.floor(p.length / 2), Math.floor(1.15 / 0.03)), a = p[m], b = p[m + 1]; headAt(c, cx + a[0] * h, y - sg * a[1] * h, Math.atan2(-sg * (b[1] - a[1]), b[0] - a[0]), col); }
      lines.forEach(function (p) { draw(p, 1); draw(p, -1); }); draw(straight(), 1); c.restore();
      ball(c, xl, y, br, 'e^{+}', { color: RED, size: br * 0.95 }); ball(c, xr, y, br, 'e^{−}', { color: NAVY, size: br * 0.95 });
      U.label(c, '電気力線は，まわりに広がって薄まる', W / 2, 14, { size: small ? 12 : 14, bold: true, color: '#8a5806' });
    }
    function straight() { var p = []; for (var i = 0; i <= 60; i++) p.push([-1 + i / 30, 0]); return p; }
    function graph(c, box, r, small) {
      var xs = [], i, col = mode() === 'color'; for (i = 0; i <= 90; i++) xs.push(0.1 + 1.6 * i / 90);
      var ax = U.axes(c, { box: box, x: [0, 1.7], y: col ? [-0.4, 1.4] : [-8, 2], xticks: [0, 0.5, 1, 1.5], yticks: col ? [0, 0.5, 1] : [-8, -4, 0], xlabel: (col ? 'クォークの対' : '陽電子と電子') + 'の距離 *r* [fm]', ylabel: col ? '対のエネルギー *V*(*r*) [GeV]' : '対のエネルギー *V*(*r*) [MeV]' });
      if (!col) {
        ax.hline(0, { color: K.faint }); ax.line(xs, xs.map(function (x) { return 1000 * M.Ve(x); }), { color: '#b9770e', width: 3 }); ax.point(r, 1000 * M.Ve(r), { color: '#b9770e', r: 7 });
        U.label(c, '離すほど，増え方がゆるくなる', ax.X(1.15), ax.Y(1.1), { size: 12, color: '#8a5806' }); return;
      }
      ax.line(xs, xs.map(function (x) { return M.V(x) < M.E_PAIR ? null : M.V(x); }), { color: K.ghost, width: 2.4, dash: U.dash.dashed });
      ax.hline(M.E_PAIR, { color: K.good });
      ax.line(xs.filter(function (x) { return x < RB; }).concat([RB]), xs.filter(function (x) { return x < RB; }).concat([RB]).map(M.V), { color: GL, width: 3 });
      if (broken(r)) ax.line([RB, r], [M.E_PAIR, M.E_PAIR], { color: GL, width: 4 });
      U.label(c, box[2] < 320 ? '対をつくれるエネルギー' : '新しい対をつくれるエネルギー', ax.X(0.06), ax.Y(M.E_PAIR) - 10, { size: small ? 11 : 12, align: 'left', color: K.good });
      U.label(c, '切れなかった場合', ax.X(1.12), ax.Y(1.18), { size: 11, align: 'right', color: K.sub });
      ax.point(r, broken(r) ? M.E_PAIR : M.V(r), { color: broken(r) ? K.bad : GL, r: 7 });
    }

    /* 絵の玉を左右に引く操作（つまみと同じ） */
    var cv = f.cv, grab = 0; cv.style.cursor = 'grab';
    function hit(e) { var r = S.get('r') * geo.s / 2; return Math.abs(e.offsetY - geo.y) > 46 ? 0 : Math.abs(e.offsetX - geo.cx + r) < 30 ? -1 : Math.abs(e.offsetX - geo.cx - r) < 30 ? 1 : 0; }
    cv.addEventListener('pointerdown', function (e) { if (e.button) return; grab = hit(e); if (grab) { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 無視 */ } cv.style.cursor = 'grabbing'; } });
    cv.addEventListener('pointermove', function (e) { if (!grab) { cv.style.cursor = hit(e) ? 'grab' : 'default'; return; } S.operate(function () { S.controls.r.set(Math.round(200 * grab * (e.offsetX - geo.cx) / geo.s) / 100); }); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function () { grab = 0; cv.style.cursor = 'default'; }); });

    var capOf = null;
    function setCap() { var m = mode(); if (m === capOf) return; capOf = m; S.caption(m === 'em' ? '玉を左右に引いても動かせます．力線とグラフは計算した形です．' : CAP); }
    var CAP = ('玉を左右に引いても動かせます．切れる距離は目安です（エネルギーが 0.66 GeV に届く所で切れるとした，粗い見積もり）．ひもの太さは模式的です．');
    S.main('▶ 引き離す', function () { pull(1.5); });
    function pull(to, done) { S.anim(4200, function (t) { S.controls.r.set(U.lerp(R0, to, t)); }, done); }
    S.slider({ id: 'r', label: '引き離す距離 <i>r</i>', min: RMIN, max: RMAX, step: 0.01, value: R0, format: function (v) { return v.toFixed(2) + ' fm'; } });
    S.choice({ id: 'kind', label: '引き離す相手', value: 'color', options: [{ value: 'color', label: '色の力', sub: 'クォークと反クォーク', icon: ic(true) }, { value: 'em', label: '電気の力', sub: '陽電子と電子', icon: ic(false) }] });
    function ic(col) { return U.svg.html(64, 28, function (g) { (col ? [-3, 0, 3] : [-11, 0, 11]).forEach(function (d) { U.svg.el(g, 'path', { d: 'M10 14 Q 32 ' + (14 + (col ? d : 2 * d)) + ' 54 14', fill: 'none', stroke: col ? GL : '#b9770e', 'stroke-width': 1.6 }); }); U.svg.el(g, 'circle', { cx: 9, cy: 14, r: 6, fill: RED }); U.svg.el(g, 'circle', { cx: 55, cy: 14, r: 6, fill: col ? '#fff' : NAVY, stroke: col ? RED : NAVY, 'stroke-width': 2 }); }); }
    function kg(r) { return 1000 * M.ton(M.Fe(r)); }
    setCap();
    S.readout(function () {
      var r = S.get('r'); setCap();
      if (mode() === 'em') return [{ label: '対のエネルギー', value: U.mn((1000 * M.Ve(r)).toFixed(1)) + ' MeV', note: '縦軸の単位は，クォークの対の 1000 分の 1（MeV）です' }, { label: '引き合う力', value: '約 ' + U.fmt(kg(r), 2) + ' kg 重', note: '距離が 2 倍になると 4 分の 1' }, { label: 'いまの状態', value: '引き離せる', note: '遠くまで離せば，力はなくなっていきます' }];
      if (broken(r)) return [{ label: '対のエネルギー', value: '約 0.66 GeV', note: 'たまった分は，新しいクォークの対に変わりました' }, { label: '引き合う力', value: 'ほぼ 0', note: 'もとの 2 個をつなぐひもは，もうありません' }, { label: 'いまの状態', value: '中間子が 2 個', note: 'クォーク 1 個だけでは取り出せません' }];
      return [{ label: '対のエネルギー', value: '約 ' + U.mn(M.V(r).toFixed(2)) + ' GeV', note: '0.66 GeV に届くと，新しい対をつくれます' }, { label: '引き合う力', value: '約 ' + U.fmt(M.ton(M.F(r)), 2) + ' トン重', note: 'ひもが切れるまでは，約 15 トン重より弱くなりません' }, { label: 'いまの状態', value: 'ひもでつながっている', note: '離すほど，ひもにエネルギーがたまります' }];
    });
    S.reset(function () {});
    S.tries([
      { label: '切れるまで引く', look: 'ひものまん中と，グラフの点が緑の線に届く瞬間を見ます．クォークは 1 個で出てくるでしょうか．',
        run: function (done) { S.controls.kind.set('color'); pull(1.5, done); },
        learned: function () { return '約 ' + RB.toFixed(2) + ' fm でエネルギーが足り，新しいクォークの対ができてひもが切れました．残ったのは中間子 2 個で，クォーク 1 個だけは出てきません（閉じ込め）．'; } },
      { label: '電気の力と比べる', look: '同じ距離だけ陽電子と電子を引き離します．力線の広がり方と，引き合う力の変わり方を見ます．',
        run: function (done) { S.controls.kind.set('em'); pull(1.6, done); },
        learned: function () { return '電気力線は広がって薄まり，力は 0.4 fm の約 ' + U.fmt(kg(0.4), 2) + ' kg 重から 1.6 fm の約 ' + U.fmt(kg(1.6), 2) + ' kg 重へ，16 分の 1 になりました．離すのに要るエネルギーには上限があるので，電子は 1 個だけで取り出せます．'; } },
      { label: '切れる直前で止める', look: 'ひもの太さと，引き合う力を見ます．離れるほど力は弱まるでしょうか．',
        run: function (done) { S.controls.kind.set('color'); pull(0.8, done); },
        learned: function () { return '0.8 fm でも，約 ' + U.fmt(M.ton(M.F(0.8)), 2) + ' トン重で引き合っています．力線が広がらずに同じ太さのひもにまとまるので，ひもが切れるまでは，離しても約 15 トン重より弱くなりません．'; } }
    ]);
  }

  EPPUI.boot({
    name: 'running', title: '遮蔽と反遮蔽 — 近くの力，遠くの力', lead: '電気の力と色の力を，距離を変えて見比べます．同じ真空の中で，強まる向きが逆になります．',
    links: [{ href: '../ch10_qed.html#sec10-6-4', label: '本文 10.6.4 項' }, { href: '../ch11_qcd.html#sec11-6', label: '本文 11.6 節' }, { href: '../ch03_forces.html#sec3-3-5', label: '本文 3.3.5 項' }],
    scenes: [
      { key: 'screen', tab: '電荷に近づく', title: '電荷は，近くで見ると強くなる？', lead: '真空では，電子と陽電子の対が生まれては消えています．点線の球の中の電荷の合計が，その距離から見える電荷です．', setup: setupScreen },
      { key: 'asymptotic', tab: '色の力を測る', title: '色の力は，近くと遠くで，どちらが強い？', lead: 'クォークのまわりでは，グルーオンも色荷をもっています．点線の球を広げると，中に入る色荷はどう変わるでしょうか．', setup: setupAsym },
      { key: 'string', tab: 'クォークを引き離す', title: 'クォークを引き離すと，1 個だけ取り出せる？', lead: '中間子の中のクォークと反クォークを，左右に引き離していきます．', setup: setupString }
    ]
  });
})();
