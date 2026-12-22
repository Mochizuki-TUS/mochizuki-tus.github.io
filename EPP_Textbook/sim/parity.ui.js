/* parity.ui.js — 鏡の世界と P・C・T の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_PARITY, K = Object.assign({}, U.color, { axial: '#14684a', rotation: '#14684a', polar: '#b03a2e' }), SCREW = '#44546a';
  /* このページの色は，となりに並ぶ本文の図6.1・6.2 に合わせる：軸性ベクトルと回転は緑，極性ベクトルは赤 */
  function scr(s) { return '<span class="scr">' + s + '</span>'; }
  function scale(v, k) { return [v[0] * k, v[1] * k, v[2] * k]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function path(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); }
  function fillPts(c, pts, col, line) { path(c, pts); c.closePath(); c.fillStyle = col; c.fill(); if (line) { c.lineWidth = 1.4; c.strokeStyle = line; c.stroke(); } }
  function seg(c, a, b, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.restore(); }
  function dot(c, p, r, col, open) { c.save(); c.beginPath(); c.arc(p.x, p.y, r, 0, 2 * Math.PI); c.fillStyle = open ? '#fff' : col; c.fill(); c.lineWidth = open ? 2.4 : 1.5; c.strokeStyle = open ? col : '#fff'; c.stroke(); c.restore(); }
  /* 主役の後に出す「次の一手」．text() が空なら隠す */
  function nextHint(S, text) { var p = U.el('p', 'next'); p.setAttribute('aria-live', 'polite'); p.hidden = true; S.root.querySelector('.slot-main').appendChild(p); return function () { var t = S.running() ? '' : text(); if (p.innerHTML !== t) p.innerHTML = t; p.hidden = !t; }; }
  function withAlpha(c, a, fn) { c.save(); c.globalAlpha = a; fn(); c.restore(); }

  /* =================================================================
     場面 1：鏡に映すと，矢印はどうなる？
     ================================================================= */
  function setupMirror(S) {
    var k = 0, phase = 0, view, main, more, hint = false, tell;                 /* k：移す操作の進み（0＝もとの物だけ，1＝移し終えた） */
    var QA = 75 * Math.PI / 180;                       /* 輪の上の目印の点 A の場所 */
    var NAME = { p: '運動量 **p**', B: '磁場 **B**', S: 'スピン **S**' };
    function obj() { return S.get('obj'); }
    function op() { return S.get('op'); }
    function ax() { return S.get('axis'); }
    function isAxial() { return obj() === 'B' || obj() === 'S'; }
    function right() { return view.dir([0, 1, 0])[0] >= 0 ? 1 : -1; }        /* 鏡の向こう側（y > 0）が画面の右か左か */
    function result() { var a = M.frame(ax()).a; return isAxial() ? M.axial(M.OPS[op()], a) : M.polar(M.OPS[op()], a); }
    function same() { return M.dot(result(), M.frame(ax()).a) > 0; }
    function dirWord(v) { return ax() === 'z' ? (v[2] > 0 ? '上向き' : '下向き') : (v[1] * right() > 0 ? '右向き' : '左向き'); }
    function rotWord(v) { return ax() === 'z' ? '上から見て' + (v[2] > 0 ? '反時計回り' : '時計回り') : '右から見て' + (v[1] * right() > 0 ? '反時計回り' : '時計回り'); }
    function open() { return Math.abs(view.dir(M.frame(ax()).a)[2]); }           /* 輪の開き具合（0＝真横から見て線になる，1＝正面） */
    function hand(o) { return M.handedness(M.OPS[o], ax()) > 0 ? '右ねじ' : '左ねじ'; }
    function word(v, o) { return obj() === 'screw' ? hand(o) : obj() === 'p' ? dirWord(v) : rotWord(v); }

    S.canvas({
      aspect: 0.64, narrow: 0.94, minHeight: 290, maxHeight: 450,
      label: function () {
        var t = { p: '運動量の矢印', B: '円電流と磁場', S: '回るこまとスピン', screw: 'ねじ' }[obj()], a = M.frame(ax()).a;
        return t + 'を' + (op() === 'M' ? '鏡に映す絵' : '点 O について反転する絵') + '．もとは' + word(a, 'I') + (k === 1 ? '．移した後は' + word(result(), op()) : '．まだ移していない');
      },
      draw: function (c, W, H) {
        var small = W < 480, fs = small ? 12 : 14, d = S.get('dist'), f = M.frame(ax()), O = op(), ts = Math.min(1, W / 6.3 / 48);   /* 狭い幅では，矢印を点とみなす長さも縮める */
        view.place(W / 2, H / 2 - (small ? 2 : 4), Math.min(W / 6.3, (H - 128) / 3.3));
        var c0 = [0, -d, 0], L = M.partial(O, k), near = d < 1.15, orgFaint = near && k > 0;
        var P0 = view.project(c0), P1 = view.project([0, d, 0]), o = view.project([0, 0, 0]);
        /* 鏡の板／反転の中心 */
        function plate() {
          var q = [[-1.15, 0, -1.4], [1.15, 0, -1.4], [1.15, 0, 1.4], [-1.15, 0, 1.4]].map(view.project);
          c.save(); path(c, q); c.closePath(); c.fillStyle = 'rgba(120,175,205,.24)'; c.fill(); c.strokeStyle = '#5b8fa8'; c.lineWidth = 1.6; c.stroke(); c.restore();
          var low = q.reduce(function (a, b) { return a.y > b.y ? a : b; }), mx = (q[0].x + q[1].x) / 2; U.label(c, '鏡', mx, low.y + 13, { size: fs, bold: true, color: '#3c7088' });
        }
        /* 奥にある方から描く */
        var list = [{ depth: view.dir(c0)[2], draw: function () { body(c, M.OPS.I, c0, { alpha: orgFaint ? 0.3 : 1, org: true, small: small, ts: ts, mk: W < 350, tiny: W < 350, fs: fs, quiet: orgFaint }); } }];
        if (O === 'M') list.push({ depth: near ? -9 : 0, draw: plate });
        if (k > 0) list.push({ depth: view.dir(M.mul(L, c0))[2] + 1e-6 + (near ? 9 : 0), draw: function () { body(c, L, M.mul(L, c0), { alpha: 1, small: small, ts: ts, mk: W < 350, tiny: W < 350, fs: fs, k: k }); } });
        /* 点がどこへ移るか（点線） */
        var from = mark(f), a0 = view.project(add(c0, from)), a1 = view.project(M.mul(M.OPS[O], add(c0, from)));
        if (k > 0) seg(c, a0, a1, K.sub, 1.3, U.dash.dotted);
        U.sortByDepth(list).forEach(function (it) { it.draw(); });
        if (O === 'P') { dot(c, o, small ? 4.5 : 5.5, K.ink); U.label(c, small ? 'O' : '点 O', o.x + (small || (obj() === 'p' && ax() === 'y') ? 0 : 7), o.y - (obj() === 'p' && ax() === 'y' ? 18 : 14), { size: fs, bold: true, align: S.get('dist') < 0.3 || (!small && !(obj() === 'p' && ax() === 'y')) ? 'left' : 'center' }); }
        /* 名札：もと／移した後 */
        var s = right(), off = Math.max(Math.abs(P1.x - W / 2), W * 0.26), xo = W / 2 - s * off, xi = W / 2 + s * off, a = f.a, R = result();
        U.label(c, orgFaint ? 'もと（うすい絵）' : 'もと', xo, 16, { size: fs + 1, bold: true, color: K.sub });
        var col = obj() === 'p' ? K.polar : obj() === 'screw' ? SCREW : K.rotation;
        if (isAxial() && open() < 0.22) { small2(xo, a, s < 0); if (k === 1) small2(xi, R, s > 0); }
        U.label(c, word(a, 'I'), xo, H - 34, { size: fs, bold: true, color: col });
        /* 輪が線につぶれて見える向きのとき，回る向きの小さな図を隅に出す */
        function small2(x, v, atRight) {
          var ref = ax() === 'z' ? v[2] : v[1] * right(), sx = atRight ? W - 40 : 40;
          U.rotArrow(c, { x: sx, y: 54, r: 17, tilt: 90, sense: ref > 0 ? 'ccw' : 'cw', color: K.rotation, width: 2.4, head: 11 });
          U.label(c, (ax() === 'z' ? '上から' : '右から') + (small ? '' : '見た図'), sx, 84, { size: 11, bold: true, color: K.rotation });
        }
        if (k === 1) {
          U.label(c, O === 'M' ? '鏡の中' : '反転した後', xi, 16, { size: fs + 1, bold: true, color: K.accent });
          U.label(c, word(R, O), xi, H - 34, { size: fs, bold: true, color: col });
          var sm = obj() === 'screw' ? '右と左が入れかわった' : (same() ? '同じ' : '逆') + (isAxial() ? '回り・' + (obj() === 'B' ? '**B**' : '**S**') + ' も' + (same() ? '同じ' : '逆') : '向き');
          U.label(c, '→ ' + sm, xi, H - 14, { size: W < 306 ? fs - 1 : fs, bold: true, color: K.ink });
        } else if (k === 0) {
          U.label(c, O === 'M' ? 'どう映る？' : 'どう移る？', near ? xi : P1.x, near ? 16 : P1.y, { size: small ? 14 : 18, bold: true, color: K.faint });
        }
      }
    });
    /* 視点のボタン：物の向きごとに，輪が線につぶれない角度にする */
    var PRE = [{ label: '斜め上', yaw: -30, pitch: 22 }, { label: '前から', yaw: 0, pitch: 16 }, { label: '上から', yaw: 0, pitch: 88 }], ANG = { z: [[-30, 22], [0, 16], [0, 88]], screw: [[-30, 22], [0, 16], [-30, 52]], y: [[-30, 22], [-22, 12], [-32, 50]] };
    view = S.view3({ yaw: -30, pitch: 22, presets: PRE });
    /* 目印の点：輪の上の A，粒子の位置，ねじの上端 */
    function mark(f) { return isAxial() && obj() === 'B' ? M.comb(f, Math.cos(QA), Math.sin(QA), 0) : [0, 0, 0]; }

    /* 1 つの物を，写像 L で移して，中心 ctr に描く */
    function body(c, L, ctr, o) {
      var f = M.frame(ax()), w = obj(), end = o.org || o.k === 1;
      function at(x, y, z) { return view.project(add(ctr, M.mul(L, M.comb(f, x, y, z)))); }
      if (w === 'p') momentum(); else if (w === 'B') loop(); else if (w === 'S') top(); else screw();
      function tag(t) { return o.quiet ? null : t; }
      /* 矢印の名札：縦なら先に，横なら先の少し上に */
      function tipName(b, t, col) { if (end && !o.quiet && ax() === 'y') U.label(c, t, b.x, b.y - (o.small ? 15 : 18), { size: o.fs + 3, bold: true, color: col }); return end && ax() === 'z' ? tag(t) : null; }
      function vname(b, keep) { return o.org || keep ? b : '−' + b; }

      /* 視線に沿って点に見える矢印は，⊙（手前向き）・⊗（奥向き）で描く */
      function endOn(a, b, v) { return Math.hypot(b.x - a.x, b.y - a.y) < 22 * o.ts && Math.hypot(v[0], v[1], v[2]) > 0.9; }
      function sightMark(q, v, name, col) {
        var out = view.dir(v)[2] > 0; withAlpha(c, o.alpha, function () { U.dirMark(c, q.x, q.y, out ? 'out' : 'in', { r: 12, color: col }); });
        if (!o.quiet) U.label(c, name + (o.tiny ? (out ? '（手前）' : '（奥）') : out ? '（手前向き）' : '（奥向き）'), q.x, q.y + (o.mk ? 21 : 26), { size: o.mk ? 10 : o.fs, bold: true, color: col });
      }
      function momentum() {
        var v = M.polar(L, f.a), a = view.project(ctr), b = view.project(add(ctr, scale(v, 1.25)));
        var low = ax() === 'y' ? 14 : 0;                          /* 横のときは p と重ならないよう，r を少し下にずらして描く */
        if (op() === 'P' && S.get('dist') > 0.5) { var z0 = view.project([0, 0, 0]), e = Math.max(0, 1 - 13 / (Math.hypot(a.x - z0.x, a.y - z0.y) || 1)); U.arrow(c, z0.x, z0.y + low, U.lerp(z0.x, a.x, e), U.lerp(z0.y, a.y, e) + low, { color: K.sub, width: 1.5, head: 9, alpha: o.alpha }); if (end && !o.quiet) { var m = view.project(scale(ctr, 0.5)); U.label(c, o.org ? '**r**' : '−**r**', m.x, m.y + low + (low ? 13 : -13), { size: o.fs, color: K.sub }); } }
        if (endOn(a, b, v)) { sightMark(a, v, vname('**p**', M.dot(v, f.a) > 0), K.polar); return; }
        U.arrow(c, a.x, a.y, b.x, b.y, { color: K.polar, width: o.small ? 4 : 5, alpha: o.alpha, label: tipName(b, vname('**p**', M.dot(v, f.a) > 0), K.polar), labelOpt: { size: o.fs + 3 } });
        withAlpha(c, o.alpha, function () { dot(c, a, o.small ? 7 : 9, K.particle); });
      }
      function vector(v, from, to, name) {                       /* 軸性ベクトルの矢印．点に見えるときは ⊙ と ⊗ */
        var a = view.project(add(ctr, scale(v, from))), b = view.project(add(ctr, scale(v, to))), L2 = Math.hypot(b.x - a.x, b.y - a.y);
        if (endOn(a, b, v)) { sightMark(b, v, name, K.axial); return; }
        if (L2 > 4) U.arrow(c, a.x, a.y, b.x, b.y, { color: K.axial, width: o.small ? 4 : 5, alpha: o.alpha, label: tipName(b, name, K.axial), labelOpt: { size: o.fs + 3 } });
      }
      function ring(part, r) {                                   /* 回転の輪．移し終えた絵は部品で，途中の絵は点ごとに */
        var v = M.axial(L, f.a);
        if (end) { U.rotArrow(c, { view: view, center: ctr, axis: v, r: r, sense: '+', color: K.rotation, phase: phase + 0.35, width: o.small ? 3.4 : 4.4, part: part, alpha: o.alpha }); return; }
        var N = 64, i, pts = [], mid = view.project(ctr).depth; for (i = 0; i <= N; i++) { var t = 2 * Math.PI * i / N; pts.push(at(r * Math.cos(t), r * Math.sin(t), 0)); }
        c.save(); c.strokeStyle = c.fillStyle = K.rotation; c.lineWidth = part === 'near' ? 3.4 : 1.6; if (part === 'far') c.setLineDash([5, 5]);
        c.beginPath(); for (i = 0; i < N; i++) if ((pts[i].depth + pts[i + 1].depth) / 2 >= mid === (part === 'near')) { c.moveTo(pts[i].x, pts[i].y); c.lineTo(pts[i + 1].x, pts[i + 1].y); } c.stroke(); c.restore();
        for (i = 0; i < 6; i++) { var q = phase + 0.35 + i * Math.PI / 3, p0 = at(r * Math.cos(q), r * Math.sin(q), 0), p1 = at(r * Math.cos(q + 0.16), r * Math.sin(q + 0.16), 0); if ((p0.depth >= mid) !== (part === 'near') || Math.hypot(p1.x - p0.x, p1.y - p0.y) < 3) continue; var g = Math.atan2(p1.y - p0.y, p1.x - p0.x); U.arrow(c, p0.x - 7 * Math.cos(g), p0.y - 7 * Math.sin(g), p0.x + 7 * Math.cos(g), p0.y + 7 * Math.sin(g), { color: K.rotation, width: 1, head: 14 }); }
      }
      function loop() {
        var v = M.axial(L, f.a);
        var A = at(Math.cos(QA), Math.sin(QA), 0), T = at(Math.cos(QA) - 0.72 * Math.sin(QA), Math.sin(QA) + 0.72 * Math.cos(QA), 0), C = view.project(ctr), back = A.depth < C.depth - 1e-6;
        ring('far', 1); if (back) spot(); vector(v, -0.35, 1.25, vname('**B**', M.dot(v, f.a) > 0)); ring('near', 1); if (!back) spot();
        /* 目印の点 A と，そこを流れる電流 j．輪の奥側にあるときは，うすい破線で輪の後ろに */
        function spot() {
          var u = Math.hypot(A.x - C.x, A.y - C.y) || 1, ex = (A.x - C.x) / u, ey = (A.y - C.y) / u, al = o.alpha * (back ? 0.6 : 1), len = Math.hypot(T.x - A.x, T.y - A.y), jn = o.org ? '**j**' : op() === 'P' ? '−**j**' : '**j**′';
          var flat = len < 13 * o.ts;
          if (end && flat) { var out = T.depth > A.depth; withAlpha(c, al, function () { U.dirMark(c, A.x, A.y, out ? 'out' : 'in', { r: 7, color: K.polar }); }); if (!o.quiet) U.label(c, jn + (o.tiny ? (out ? '（手前）' : '（奥）') : out ? '（手前向き）' : '（奥向き）'), A.x + ex * (o.mk ? 1 : 10) - (o.small && ey < 0 ? 52 : 0), A.y + (ey >= 0 ? (o.mk ? 29 : 34) : -34), { size: o.mk ? 10.5 : o.fs, bold: true, color: K.polar }); }
          else {
            U.arrow(c, A.x, A.y, T.x, T.y, { color: K.polar, width: o.small ? 2.6 : 3.2, dash: back ? [4, 3] : null, alpha: al, label: end ? tag(jn) : null, labelOpt: { size: o.fs } });
            withAlpha(c, al, function () { dot(c, A, o.small ? 4.5 : 5.5, K.polar, back); });
          }
          if (end) U.label(c, o.org ? 'A' : 'A′', A.x + ex * 8 - (o.small && ey < 0 && flat ? 22 : 6), A.y + (ey >= 0 ? 15 : o.small && flat ? -4 : -15), { size: o.fs, bold: true, color: K.polar });
        }
      }
      function top() {
        var v = M.axial(L, f.a), b = 0.62, i;
        function circ(z) { var p = []; for (var j = 0; j < 48; j++) { var t = j * Math.PI / 24; p.push(at(b * Math.cos(t), b * Math.sin(t), z)); } return p; }
        ring('far', 1);
        withAlpha(c, o.alpha, function () {
          U.sortByDepth([
            { depth: view.dir(M.mul(L, f.a))[2] * -0.4, draw: function () { fillPts(c, hull(circ(0).concat([at(0, 0, -0.74)])), '#c9b48f', '#8c7750'); } },
            { depth: 0, draw: function () { fillPts(c, circ(0), '#e8dcc2', '#8c7750'); for (i = 0; i < 6; i += 2) { var p = [at(0, 0, 0)], q0 = phase + i * Math.PI / 3; for (var j = 0; j <= 8; j++) p.push(at(b * Math.cos(q0 + j * Math.PI / 24), b * Math.sin(q0 + j * Math.PI / 24), 0)); fillPts(c, p, 'rgba(140,119,80,.38)'); } } },
            { depth: view.dir(M.mul(L, f.a))[2] * 0.4, draw: function () { c.lineCap = 'round'; seg(c, at(0, 0, 0), at(0, 0, 0.45), '#8c7750', o.small ? 5 : 7); } }
          ]).forEach(function (q) { q.draw(); });
        });
        vector(v, 0.8, 1.32, vname('**S**', M.dot(v, f.a) > 0));
        ring('near', 1);
      }
      function screw() {
        var N = 132, turns = 2.5, r = 0.6, h = 1.15, i, pts = [];
        for (i = 0; i <= N; i++) { var t = 2 * Math.PI * turns * (i / N - 0.5), p = at(r * Math.cos(t), r * Math.sin(t), h * (2 * i / N - 1)); p.near = view.dir(M.mul(L, M.comb(f, Math.cos(t), Math.sin(t), 0)))[2] >= 0; pts.push(p); }
        function strands(near) { c.lineCap = 'round'; for (var a = 0; a < N;) { if (pts[a].near !== near) { a++; continue; } var e = a; while (e < N && pts[e].near === near) e++; path(c, pts.slice(a, e + 1)); if (near) { c.setLineDash([]); c.strokeStyle = '#fff'; c.lineWidth = o.small ? 9 : 11; c.stroke(); c.strokeStyle = SCREW; c.lineWidth = o.small ? 5.5 : 7; } else { c.setLineDash([5, 6]); c.strokeStyle = SCREW; c.lineWidth = 1.8; } c.stroke(); a = e; } c.setLineDash([]); }
        withAlpha(c, o.alpha, function () { strands(false); c.lineCap = 'round'; seg(c, at(0, 0, -1.35), at(0, 0, 1.35), '#a9b4ba', o.small ? 9 : 12); strands(true); });
      }
    }
    function hull(P) {                                            /* 点を囲む輪郭（凸包） */
      function cr(o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
      function half(Q) { var h = []; Q.forEach(function (p) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); }); h.pop(); return h; }
      var q = P.slice().sort(function (a, b) { return a.x - b.x || a.y - b.y; }); return half(q).concat(half(q.reverse()));
    }

    S.caption('緑は回る向きで決まる矢印と回転，赤は進む向きの矢印．太い実線が手前，細い破線が奥です．点線は，点の移り先です．');
    S.loop(function (dt) { if (obj() === 'B' || obj() === 'S') phase += 1.1 * dt; }, { stopLabel: '回転を止める', startLabel: '回転を動かす' });

    main = S.main('▶ 鏡に映す', function () { hint = true; go(); });
    tell = nextHint(S, function () {
      if (!hint || k !== 1) return '';
      if (obj() === 'screw') return ax() === 'z' ? '次は，「くわしい設定」の「物の向き」を「横」にかえてみましょう．' : '次は，下の「やってみよう」を試してみましょう．';
      if (op() === 'M') return obj() === 'B' ? '次は，「移す物」を「運動量」にかえてみましょう．' : '次は，「移し方」を「点 O で反転」にかえてみましょう．';
      return obj() === 'p' ? '次は，「移す物」を「磁場」にかえてみましょう．' : '次は，「移す物」を「ねじ」にかえてみましょう．';
    });
    function go(done) { k = 0; S.anim(1900, function (t) { k = t; }, done, { ease: true }); }
    function sync() { main.label(op() === 'M' ? '▶ 鏡に映す' : '▶ 点 O で反転する'); ANG[obj() === 'screw' && ax() === 'z' ? 'screw' : ax()].forEach(function (q, i) { PRE[i].yaw = q[0]; PRE[i].pitch = q[1]; }); }
    function changed() { k = 0; hint = false; sync(); }
    function turned() { changed(); view.home(); }
    function icon(fn) { return U.svg.html(58, 40, fn); }
    S.choice({ id: 'obj', label: '移す物', value: 'B', options: [
      { value: 'p', label: '運動量', sub: '飛ぶ粒子', icon: icon(function (g) { U.svg.arrow(g, 12, 20, 50, 20, { color: K.polar, width: 4 }); U.svg.el(g, 'circle', { cx: 12, cy: 20, r: 5.5, fill: K.particle }); }) },
      { value: 'B', label: '磁場', sub: '円電流', icon: icon(function (g) { var q = { x: 29, y: 25, r: 21, tilt: 28, width: 2.4, head: 11, color: K.rotation }; U.svg.rotArrow(g, Object.assign({ part: 'far' }, q)); U.svg.arrow(g, 29, 33, 29, 3, { color: K.axial, width: 3, head: 9 }); U.svg.rotArrow(g, Object.assign({ part: 'near' }, q)); }) },
      { value: 'S', label: 'スピン', sub: '回るこま', icon: icon(function (g) { U.svg.el(g, 'polygon', { points: '17,17 41,17 29,37', fill: '#c9b48f', stroke: '#8c7750' }); U.svg.el(g, 'ellipse', { cx: 29, cy: 17, rx: 12, ry: 4, fill: '#e8dcc2', stroke: '#8c7750' }); U.svg.arrow(g, 29, 14, 29, 1, { color: K.axial, width: 3, head: 8 }); }) },
      { value: 'screw', label: 'ねじ', sub: '右と左', icon: icon(function (g) { U.svg.el(g, 'rect', { x: 25.5, y: 2, width: 7, height: 36, rx: 3, fill: '#a9b4ba' }); [9, 19, 29].forEach(function (y) { U.svg.el(g, 'line', { x1: 18, y1: y + 5, x2: 40, y2: y - 3, stroke: SCREW, 'stroke-width': 4, 'stroke-linecap': 'round' }); }); }) }], onChange: turned });
    S.choice({ id: 'op', label: '移し方', value: 'M', options: [
      { value: 'M', label: '鏡に映す', sub: '鏡映' }, { value: 'P', label: '点 O で反転', sub: '空間反転 ' + scr('𝒫') }], onChange: changed });
    S.choice({ id: 'axis', label: '物の向き', value: 'z', options: [
      { value: 'z', label: '縦', sub: '鏡に平行' }, { value: 'y', label: '横', sub: '鏡に垂直' }], onChange: turned });
    S.slider({ id: 'dist', label: '鏡（点 O）からの距離', min: 0, max: 1.8, step: 0.1, value: 1.8, format: function (v) { return v < 0.05 ? '真ん中に重ねる' : v < 1.15 ? '近い' : '離れている'; } });
    more = U.el('details', 'more', '<summary>くわしい設定</summary>'); S.controls.axis.el.parentNode.appendChild(more); more.appendChild(S.controls.axis.el); more.appendChild(S.controls.dist.el);
    S.readout(function () {
      tell(); var w = obj(), done = k === 1, q = '？', R = result(), a = M.frame(ax()).a;
      if (w === 'screw') return [{ label: 'ねじの向き', value: done ? '右ねじ → ' + hand(op()) : '右ねじ → ？', note: done ? '鏡映でも空間反転でも，右と左が入れかわります' : '' }];
      var kind = isAxial() ? '軸性ベクトル' : '極性ベクトル';
      return [{ label: U.html(NAME[w]) + ' の矢印', value: done ? (same() ? '同じ向き' : '逆向き') : q, note: dirWord(a) + ' → ' + (done ? dirWord(R) : q) },
        { label: '矢印の種類', value: done ? kind : q, note: !done ? '' : isAxial() ? '回る向きで決まる矢印．空間反転では変わりません' : '進む向きを表す矢印．空間反転で逆向きになります' }];
    });
    S.button('もとに戻す', function () { k = 0; hint = false; });
    S.reset(function () { k = 0; phase = 0; hint = false; more.open = false; sync(); });
    function prepare(o, p, axis, dist) { S.controls.obj.set(o); S.controls.op.set(p); S.controls.axis.set(axis); S.controls.dist.set(dist); hint = false; more.open = axis !== 'z' || dist < 1.8; view.home(); sync(); }
    S.tries([
      { label: '飛ぶ粒子を，平行な鏡に映す', look: '矢印は鏡に平行です．磁場と同じ変わり方をするでしょうか．', run: function (done) { prepare('p', 'M', 'z', 1.8); go(done); },
        learned: '運動量の矢印は，鏡の中でも上向きのままです．磁場やスピンの矢印は，同じ鏡で逆向きになります．回る向きが逆になるからです．矢印には，映したときの変わり方がちがう 2 種類があります．' },
      { label: '輪の中心を点 O に重ねて反転する', look: '点 A がどこへ移るか，そこで電流がどちらへ流れるかを見ます．', run: function (done) { prepare('B', 'P', 'z', 0); go(done); },
        learned: '点 A は反対側の A′ へ移り，そこを流れる電流は逆向きの −<b><i>j</i></b> になります．もとの輪も，A′ ではその向きに流れていました．だから輪は自分に重なり，回る向きも磁場 <b><i>B</i></b> も変わりません．' },
      { label: '右ねじを鏡に映す', look: '手前の太い線の傾きを，左右でくらべます．', run: function (done) { prepare('screw', 'M', 'z', 1.8); go(done); },
        learned: '右ねじは左ねじになります．どう回しても，左ねじを右ねじに重ねることはできません．「右と左の区別」は，鏡に映すと入れかわる性質です．' }
    ]);
  }

  /* =================================================================
     場面 2：自然は右と左を区別する？（Wu の実験）
     ================================================================= */
  function setupWu(S) {
    var seed = 20, el = [], T = 1, phase = 0, hint = false, tell, N = M.WU.N, cam = U.view3({ yaw: 0, pitch: 20 });
    function broken() { return S.get('law') === 'real'; }
    function pol() { return S.get('pol') / 100; }
    function start(i) { return 0.9 * Math.sqrt(i / N); }                         /* はじめはゆっくり，だんだん速く */
    function landed() { var n = 0; while (n < el.length && T >= start(n) + 0.1 - 1e-9) n++; return T >= 1 ? el.length : n; }
    function counts() { var n = landed(), up = 0; for (var i = 0; i < n; i++) if (el[i][2] > 0) up++; return { along: up, against: n - up, n: n }; }   /* J は上向き（+z） */
    function fire(done, sd) { seed = sd || seed + 1; el = M.electrons(N, M.asym(pol(), broken()), U.rng(seed)); T = 0; S.anim(5200, function (t) { T = t; }, done); }
    function clear() { el = []; T = 1; hint = false; }
    function verdict(q) { var d = q.against - q.along; var none = !broken() || pol() <= 0.02; return Math.abs(d) < 2 * Math.sqrt(q.n) ? (none ? '電子に偏りは見えない' : '偏りはばらつきに隠れて見えない') : none ? '差は偶然のばらつき' : d > 0 ? '電子は **J** と逆向きに多い' : '電子は **J** と同じ向きに多い'; }

    S.canvas({
      aspect: 0.66, narrow: 0.98, minHeight: 302, maxHeight: 460,
      label: function () { var q = counts(); return 'スピンを上にそろえたコバルト 60 から電子が出る絵．スピンの向きへ ' + q.along + ' 個，逆向きへ ' + q.against + ' 個' + (S.get('side') === 'none' ? '' : '．となりに，移した世界を並べている'); },
      draw: function (c, W, H) {
        var side = S.get('side');
        if (side === 'none') panel(c, W / 2 - Math.min(W, 420) / 2, W / 2 + Math.min(W, 420) / 2, H, 'I', W);
        else {
          panel(c, 0, W / 2, H, 'I', W); panel(c, W / 2, W, H, side, W);
          if (side === 'M') { c.fillStyle = 'rgba(120,175,205,.35)'; c.fillRect(W / 2 - 4, 40, 8, H - 80); c.strokeStyle = '#5b8fa8'; c.strokeRect(W / 2 - 4, 40, 8, H - 80); U.label(c, '鏡', W / 2, 30, { size: 12, bold: true, color: '#3c7088' }); }
          else { U.arrow(c, W / 2 - 15, H / 2, W / 2 + 15, H / 2, { color: K.sub, width: 2.4 }); U.label(c, '𝒫', W / 2, H / 2 - 15, { size: 16, color: K.sub }); }
        }
      }
    });
    function panel(c, x0, x1, H, op, W) {
      var small = W < 480, fs = small ? 11.5 : 14, cx = (x0 + x1) / 2, cy = H / 2 + 2, R = Math.min((x1 - x0) / 2 - (small ? 12 : 26), H / 2 - 88);
      var w = M.world(op, el), up = w.J[2] > 0, q = counts(), P = pol(), rn = Math.max(small ? 13 : 17, R * 0.15), i;
      cam.place(cx, cy, R);
      var unreal = op !== 'I' && broken() && P > 0.02;
      U.label(c, op === 'I' ? (broken() ? '実際の自然' : x1 - x0 < 240 ? 'もし保存していたら' : 'もしパリティが保存していたら') : op === 'M' ? '鏡の中の世界' : '反転した世界', cx, 15, { size: fs + 1, bold: true, color: op === 'I' ? K.accent : K.ink });
      if (op !== 'I') U.label(c, unreal ? '自然界には無い' : '同じように起こる', cx, 33, { size: fs - 0.5, bold: true, color: unreal ? K.bad : K.good });
      /* 球（電子を数える所）と，上下を分ける輪 */
      var eq = [], j; for (j = 0; j <= 72; j++) { var t = j * Math.PI / 36; eq.push(cam.project([Math.cos(t), Math.sin(t), 0])); }
      c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.fillStyle = '#f7fafb'; c.fill(); c.strokeStyle = '#b4c0c6'; c.lineWidth = 1.4; c.stroke();
      c.lineWidth = 1.2; eq.slice(0, 72).forEach(function (p, n) { if (p.depth < 0 && n % 2) return; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(eq[n + 1].x, eq[n + 1].y); c.stroke(); }); c.restore();
      /* 当たった点：奥 → 手前 */
      var n = q.n, r = small ? 1.7 : 2.5, pts = w.dirs.slice(0, n).map(cam.project);
      c.save(); c.fillStyle = K.polar; c.globalAlpha = 0.28; pts.forEach(function (p) { if (p.depth < 0) { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); } }); c.restore();
      c.save(); c.fillStyle = K.polar; c.globalAlpha = 0.8; pts.forEach(function (p) { if (p.depth >= 0) { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); } }); c.restore();
      /* 原子核とスピン */
      var lo = { x: cx, y: cy, r: R * (small ? 0.42 : 0.36), tilt: 20, sense: up ? 'ccw' : 'cw', phase: phase, width: small ? 2.6 : 3.6, head: small ? 10 : 14, color: K.rotation, alpha: 0.25 + 0.75 * Math.min(1, P * 1.5) }, len = R * 0.92 * P, s = up ? -1 : 1;
      if (P > 0.02) U.rotArrow(c, Object.assign({ part: 'far' }, lo));
      c.save(); c.beginPath(); c.arc(cx, cy, rn, 0, 2 * Math.PI); c.fillStyle = '#e4edf5'; c.fill(); c.strokeStyle = K.particle; c.lineWidth = 2; c.stroke(); c.restore();
      if (len > rn + 8) U.arrow(c, cx, cy + s * rn, cx, cy + s * len, { color: K.axial, width: small ? 4 : 5.5 });
      U.label(c, '^{60}Co', cx, cy, { size: small ? 9.5 : 11.5, bold: true, color: K.particle, halo: false });
      if (P > 0.02) U.rotArrow(c, Object.assign({ part: 'near' }, lo));
      /* 飛んでいる電子 */
      for (i = n; i < el.length && T > start(i); i++) { var u = U.clamp((T - start(i)) / 0.1, 0, 1), a = cam.project(scale(w.dirs[i], 0.16 + 0.84 * Math.max(0, u - 0.22))), b = cam.project(scale(w.dirs[i], 0.16 + 0.84 * u)); seg(c, a, b, 'rgba(176,58,46,.55)', small ? 1.3 : 2); c.fillStyle = K.polar; c.beginPath(); c.arc(b.x, b.y, r + 0.8, 0, 7); c.fill(); }
      if (len > rn + 8) U.label(c, '**J**', cx + (small ? 9 : 12), cy + s * (len - 6), { size: fs + 3, align: 'left', color: K.axial });
      /* 上下の計数の棒 */
      var bw = (x1 - x0) - (small ? 24 : 60), max = N * 0.72;
      [[true, cy - R - 24, cy - R - 12], [false, cy + R + 24, cy + R + 5]].forEach(function (z) {
        var same = z[0] === up, v = z[0] ? q.along : q.against, len2 = bw * Math.min(1, v / max);     
        if (op === 'P') v = z[0] ? q.against : q.along, len2 = bw * Math.min(1, v / max);
        c.fillStyle = '#eceff0'; c.fillRect(cx - bw / 2, z[2], bw, 7); c.fillStyle = K.polar; c.fillRect(cx - bw / 2, z[2], len2, 7);
        U.label(c, P > 0.02 ? (same ? '**J** の向きへ ' : '**J** と逆向きへ ') + v + ' 個' : (z[0] ? '上へ ' : '下へ ') + v + ' 個', cx, z[1], { size: fs, bold: true, color: K.polar });
      });
      var rs = { size: fs, bold: true, color: K.rotation }, rw = up ? '反時計回り' : '時計回り', rn2 = op === 'I' ? '' : up ? '（同じ）' : '（逆）';
      if (P <= 0.02) U.label(c, 'スピンはばらばら', cx, H - 32, rs);
      else if (x1 - x0 < 153) { U.label(c, '上から見て', cx, H - 45, rs); U.label(c, rw + rn2, cx, H - 30, rs); }
      else U.label(c, '上から見て' + rw + rn2, cx, H - 32, rs);
      if (q.n === N) { var vd = verdict(q), m = op === 'I' ? vd : /逆向き/.test(vd) ? '電子は **J** と同じ向きに多い' : /同じ/.test(vd) ? '電子は **J** と逆向きに多い' : vd; if (W < 360) m = m.replace('偏りはばらつきに', 'ばらつきに'); if (x1 - x0 < 153) m = m.replace('電子は ', '').replace('隠れて見えない', '隠れている'); U.label(c, m, cx, H - 13, { size: fs, bold: true, color: K.ink }); }
    }
    S.caption('緑の矢印 ' + U.html('**J**') + ' は原子核のスピン（そろい具合が低いほど短い），赤い点は電子が当たった所（うすい点は奥）．模式図，教育用の合成データ．<br>そろい具合 67 % と電子の速さ（光速の 60 %）は，説明のために置いた値です．このとき，上半分と下半分の数の差は全体の約 20 % です．本文の「約 40 %」は，' + U.html('**J**') + ' の真上と真下でくらべた偏りにあたります．');
    S.loop(function (dt) { phase += 1.1 * dt; }, { stopLabel: '回転を止める', startLabel: '回転を動かす' });

    S.main('▶ 崩壊させる', function () { hint = true; fire(); });
    tell = nextHint(S, function () {
      if (!hint || !el.length) return ''; var side = S.get('side');
      if (!broken()) return '次は，「どちらの自然で試すか」を「実際の自然」に戻してみましょう．';
      return side === 'none' ? '次は，「となりに並べる」で「鏡の世界」を選んでみましょう．' : side === 'M' ? '次は，「となりに並べる」で「反転した世界」を選んでみましょう．' : '次は，「どちらの自然で試すか」で「もし保存していたら」を選んでみましょう．';
    });
    S.choice({ id: 'law', label: 'どちらの自然で試すか', value: 'real', options: [
      { value: 'real', label: '実際の自然' }, { value: 'even', label: 'もし保存していたら', sub: 'パリティを保つ仮想の世界' }], onChange: clear });
    S.choice({ id: 'side', label: 'となりに並べる', value: 'none', options: [
      { value: 'none', label: 'なし' }, { value: 'M', label: '鏡の世界', sub: '横に置いた鏡' }, { value: 'P', label: '反転した世界', sub: '空間反転 ' + scr('𝒫') }] });
    S.slider({ id: 'pol', label: 'スピンのそろい具合（偏極度 <i>P</i>）', min: 0, max: 100, step: 1, value: 67, format: function (v) { return v + ' %'; }, onChange: clear });
    S.readout(function () {
      tell(); var q = counts(), side = S.get('side'), P = pol(), on = P > 0.02, rows = [{ label: on ? '<b><i>J</i></b> の向きへ出た電子' : '上へ出た電子', value: q.along + ' 個' }, { label: on ? '<b><i>J</i></b> と逆向きへ出た電子' : '下へ出た電子', value: q.against + ' 個', note: q.n ? '全部で ' + q.n + ' 個' : 'まだ崩壊させていません' }];
      if (side !== 'none') rows.push({ label: side === 'M' ? '鏡の世界の実験は' : '反転した世界の実験は', value: broken() && on ? '自然界には無い' : '同じように起こる', note: broken() && on ? '電子が <b><i>J</i></b> と同じ向きに多く出る世界です' : 'もとの実験と見分けがつきません' });
      return rows;
    });
    S.reset(function () { seed = 20; clear(); phase = 0; });
    function prepare(law, side, p) { S.controls.law.set(law); S.controls.side.set(side); S.controls.pol.set(p); hint = false; }
    S.tries([
      { label: '上と下の数をくらべる', look: '電子は，スピンの矢印 <b><i>J</i></b> の側と反対側に，同じ数だけ出るでしょうか．', run: function (done) { prepare('real', 'none', 67); fire(done, 31); },
        learned: function () { var q = counts(); return 'スピンと逆向きに ' + q.against + ' 個，スピンの向きに ' + q.along + ' 個でした．電子はスピンと逆向きに多く出ます．パリティが保存していれば，差は偶然のばらつきだけになるはずです．差は ' + (q.against - q.along) + ' 個で，全体の約 ' + Math.round(100 * (q.against - q.along) / q.n) + ' % です．本文の「約 40 %」は真上と真下でくらべた偏りで，上半分と下半分にまとめて数えると，約半分に薄まります．'; } },
      { label: '同じ実験を鏡に映す', look: '鏡の中で，スピンの回る向きと，電子の多い側がそれぞれどうなるかを見ます．', run: function (done) { prepare('real', 'M', 67); fire(done, 31); },
        learned: '鏡の中ではスピンが逆回りになり，<b><i>J</i></b> は下を向きます．電子が下に多いことは変わりません．すると電子は <b><i>J</i></b> と同じ向きに多く出ることになりますが，そういう <sup>60</sup>Co は自然界にありません．自然は右と左を区別しています．' },
      { label: 'スピンをばらばらにする', look: '試料が温まって，スピンのそろい具合が 0 % になった場合です．偏りは残るでしょうか．', run: function (done) { prepare('real', 'none', 0); fire(done, 34); },
        learned: function () { var q = counts(); return '上へ ' + q.along + ' 個，下へ ' + q.against + ' 個で，はっきりした偏りは見えません．実際の実験でも，試料が温まると偏りが消えました．偏りがスピンの向きから生まれている証拠です．'; } }
    ]);
  }

  /* =================================================================
     場面 3：粒子と反粒子，時間を逆に
     ================================================================= */
  function setupCpt(S) {
    var S0 = { anti: false, p: 1, S: -1 }, path0 = [S0], ops = [], T = 1, phase = 0, visited = {}, main, hint = false, tell;
    var LEGS = { P: ['P'], C: ['C'], CP: ['P', 'C'], T: ['T'], CPT: ['P', 'C', 'T'] };
    var SCR = { P: '𝒫', C: '𝒞', T: '𝒯', CP: '𝒞𝒫', CPT: '𝒞𝒫𝒯' }, WHAT = { P: '**p** だけが逆向き．**S** はそのまま', C: '粒子が反粒子に．**p** と **S** はそのまま', T: '**p** も **S** も逆向き' };
    function key(s) { return (s.anti ? 'a' : 'n') + (M.helicity(s) > 0 ? 'R' : 'L'); }
    function name(s) { return (M.helicity(s) > 0 ? '右巻き' : '左巻き') + ' ' + (s.anti ? 'ν̄' : 'ν'); }
    function cur() { return path0[path0.length - 1]; }
    function visit(s) { visited[key(s)] = s; }
    visit(S0);
    function leg() { var n = ops.length; if (!n || T >= 1) return null; var i = Math.min(n - 1, Math.floor(T * n)); return { i: i, u: U.ease(U.clamp((T * n - i) * 1.25, 0, 1)) }; }
    function go(done) {
      var s = cur(); ops = LEGS[S.get('op')]; path0 = [s]; ops.forEach(function (o) { path0.push(M.step(path0[path0.length - 1], o)); }); T = 0;
      S.anim(1700 * ops.length, function (t) { T = t; path0.forEach(function (q, i) { if (t >= i / ops.length) visit(q); }); }, done);
    }
    S.canvas({
      aspect: 0.66, narrow: 1.0, minHeight: 308, maxHeight: 460,
      label: function () { var s = cur(); return '左巻きと右巻きのニュートリノと反ニュートリノの 4 つのます．いまの状態は' + name(s) + '．自然界に' + (M.seen(s) ? '実在する' : '見つかっていない'); },
      draw: function (c, W, H) {
        var small = W < 480, fs = small ? 11.5 : 14, top = small ? 40 : 46, bot = 28, gx = small ? 6 : 12, w = (W - 3 * gx) / 2, h = (H - top - bot - gx) / 2, l = leg();
        function cell(s) { var col = M.helicity(s) > 0 ? 1 : 0, row = s.anti ? 1 : 0; return { x: gx + col * (w + gx), y: top + row * (h + gx) }; }
        function mid(s) { var q = cell(s); return { x: q.x + w / 2, y: q.y + (small ? Math.min(h * 0.43, h - 56 - ringR(h)) : h * 0.43) }; }        /* 章に埋め込んだ狭い幅では，言葉の行に重ならないよう上へ */
        U.label(c, '左巻き', gx + w / 2, 13, { size: fs + 1, bold: true }); U.label(c, '右巻き', gx * 2 + w * 1.5, 13, { size: fs + 1, bold: true });
        U.label(c, small ? '**S** が **p** と逆' : 'スピン **S** が，進む向き **p** と逆', gx + w / 2, top - 13, { size: fs - 0.5, color: K.sub }); U.label(c, small ? '**S** が **p** と同じ' : 'スピン **S** が，進む向き **p** と同じ', gx * 2 + w * 1.5, top - 13, { size: fs - 0.5, color: K.sub });
        [[false, -1], [false, 1], [true, -1], [true, 1]].forEach(function (q) {
          var s = { anti: q[0], p: 1, S: q[1] }, b = cell(s), kk = key(s), v = visited[kk], ok = M.seen(s), here = !l && key(cur()) === kk, m = mid(s);
          c.save(); c.fillStyle = v ? (ok ? '#f0f8f4' : '#f7f3ef') : '#fafbfb'; c.fillRect(b.x, b.y, w, h); c.lineWidth = here ? 3 : 1.4; c.strokeStyle = here ? K.accent : '#b9c4c9'; if (v && !ok) c.setLineDash([7, 5]); c.strokeRect(b.x, b.y, w, h); c.restore();
          U.label(c, q[0] ? '反ニュートリノ ν̄' : 'ニュートリノ ν', b.x + 8, b.y + 13, { size: fs, bold: true, align: 'left', color: q[0] ? '#8a6000' : K.particle });
          if (v) {
            U.label(c, ok ? '✓ 実在する' : '✕ 見つかっていない', m.x, b.y + h - 13, { size: fs, bold: true, color: ok ? K.good : K.bad });
            if (!here && !(l && (key(path0[l.i]) === kk && ops[l.i] === 'T'))) token(c, m.x, m.y, v.p, v.S, v.anti, 0.3, small, h, w);
          } else U.label(c, '？', m.x, m.y + 6, { size: 26, bold: true, color: K.faint });
          if (here) U.label(c, q[1] > 0 ? '後ろから見て時計回り' : '後ろから見て反時計回り', m.x, b.y + h - (small ? 29 : 33), { size: W < 306 ? 10.5 : fs - 0.5, bold: true, color: K.rotation });
        });
        var s = cur();
        if (!l) { var m1 = mid(s); token(c, m1.x, m1.y, s.p, s.S, s.anti, 1, small, h, w); }
        else { var a = path0[l.i], b2 = path0[l.i + 1], ma = mid(a), mb = mid(b2); token(c, U.lerp(ma.x, mb.x, l.u), U.lerp(ma.y, mb.y, l.u), U.lerp(a.p, b2.p, l.u), U.lerp(a.S, b2.S, l.u), l.u < 0.5 ? a.anti : b2.anti, 1, small, h, w); }
        var o = l ? ops[l.i] : null;
        U.label(c, l ? SCR[o] + '：' + WHAT[o] : ops.length ? SCR[S.get('op')] + ' の後：' + name(s) + (S.get('op') === 'CPT' ? (small ? '（**p** は同じ，**S** は逆）' : '（**p** はもとの向き，**S** は逆向き）') : '') : 'いま：' + name(s) + '．どの操作をするか選びます', W / 2, H - 13, { size: fs, bold: true, color: K.ink });
      }
    });
    function ringR(h) { return Math.min(27, (h - 77) / 2); }                      /* 狭い幅の輪の半径 */
    /* 進みながら回る玉．p，Sz は −1〜1（途中の値も描く） */
    function token(c, x, y, p, Sz, anti, al, small, h, w) {
      var R = small ? ringR(h) : 40, r = small ? Math.min(13, R * 0.55) : 18, len = small ? Math.min(56, w / 2 - 24) : 88, sy = y + R + (small ? 10 : 13), sg = p >= 0 ? 1 : -1, i;
      /* うしろに流れる線＝進んでいる向き */
      if (Math.abs(p) > 0.5) { c.save(); c.strokeStyle = K.polar; c.globalAlpha = 0.35 * al; c.lineWidth = 2; for (i = -1; i <= 1; i++) { var off = ((phase * 14 + (i + 1) * 9) % 26); c.beginPath(); c.moveTo(x - sg * (R * 0.5 + 10 + off), y + i * 8); c.lineTo(x - sg * (R * 0.5 + 22 + off), y + i * 8); c.stroke(); } c.restore(); }
      var lo = { x: x, y: y, r: R, axisAngle: 0, tilt: 28, sense: Sz >= 0 ? 'ccw' : 'cw', phase: phase, width: small ? 2.6 : 3.6, head: small ? 10 : 14, color: K.rotation, alpha: al * Math.max(0.15, Math.abs(Sz)) };
      U.rotArrow(c, Object.assign({ part: 'far' }, lo));
      withAlpha(c, al, function () { dot(c, { x: x, y: y }, r, anti ? K.antiparticle : K.particle, anti); });
      U.label(c, anti ? 'ν̄' : 'ν', x, y, { size: small ? 15 : 19, bold: true, color: anti ? '#8a6000' : '#fff', halo: false });
      if (Math.abs(p) > 0.08) U.arrow(c, x + sg * r, y, x + p * len, y, { color: K.polar, width: small ? 3.4 : 4.4, alpha: al, label: al === 1 ? '**p**' : null, labelOpt: { size: small ? 14 : 17 } });
      U.rotArrow(c, Object.assign({ part: 'near' }, lo));
      if (Math.abs(Sz) > 0.08) U.arrow(c, x - Sz * R, sy, x + Sz * R, sy, { color: K.axial, width: small ? 3.4 : 4.4, alpha: al, label: al === 1 ? '**S**' : null, labelOpt: { size: small ? 14 : 17 } });
    }
    S.caption('赤の矢印 ' + U.html('**p**') + ' は進む向き，緑の矢印 ' + U.html('**S**') + ' はスピンです．「後ろから」は，玉の後ろから進む向きを見た場合です．模式図．');
    S.loop(function (dt) { phase += 1.3 * dt; }, { stopLabel: '動きを止める', startLabel: '動かす' });
    var DO = { P: '▶ 空間反転する', C: '▶ 反粒子に入れかえる', CP: '▶ 空間反転して，反粒子にする', T: '▶ 運動を逆にする', CPT: '▶ 3 つともほどこす' };
    main = S.main(DO.P, function () { hint = true; go(); });
    function sync() { main.label(DO[S.get('op')]); }
    tell = nextHint(S, function () {
      if (!hint || !ops.length) return '';
      return { P: '次は，「粒子 ↔ 反粒子」を選んで，続けてほどこしてみましょう．', C: '次は，「最初から」を押して，「両方」を選んでみましょう．', CP: '次は，「最初から」を押して，「運動を逆に」を選んでみましょう．', T: '次は，「3 つとも」を選んでみましょう．', CPT: '次は，下の「やってみよう」を試してみましょう．' }[S.get('op')];
    });
    S.choice({ id: 'op', label: 'いまの状態にほどこす操作', value: 'P', options: [
      { value: 'P', label: '空間反転', sub: scr('𝒫') }, { value: 'C', label: '粒子 ↔ 反粒子', sub: '荷電共役 ' + scr('𝒞') }, { value: 'CP', label: '両方', sub: scr('𝒞𝒫') }, { value: 'T', label: '運動を逆に', sub: '時間反転 ' + scr('𝒯') }, { value: 'CPT', label: '3 つとも', sub: scr('𝒞𝒫𝒯') }], onChange: function () { ops = []; path0 = [cur()]; hint = false; sync(); } });
    S.readout(function () {
      tell(); var l = leg(), s = l ? path0[l.i] : cur();
      return [{ label: 'いまの状態', value: U.html(name(s)) }, { label: '自然界に', value: M.seen(s) ? '実在する' : '見つかっていない' }, { label: '進む向きとスピン', value: M.helicity(s) > 0 ? '同じ向き' : '逆向き', note: 'ヘリシティ <i>h</i> = ' + (M.helicity(s) > 0 ? '+1' : '−1') }];
    });
    function init() { path0 = [S0]; ops = []; T = 1; visited = {}; hint = false; visit(S0); sync(); }
    S.reset(function () { init(); phase = 0; });
    function run(op) { return function (done) { S.controls.op.set(op); init(); go(done); }; }
    S.tries([
      { label: '左巻きの ν を空間反転する', look: '進む向きだけが逆になります．移った先のますに，その粒子はいるでしょうか．', run: run('P'),
        learned: '右巻きの <i>ν</i> になりますが，そういうニュートリノは見つかっていません．弱い相互作用には，左巻きの <i>ν</i> だけが現れます．' },
      { label: '空間反転のあと，反粒子に入れかえる', look: '左巻きの ν に，空間反転と荷電共役を続けてほどこします．最後のますを見ます．', run: run('CP'),
        learned: '右巻きの反ニュートリノになり，これは実在します．片方だけでは無い粒子に移りますが，両方を続けると，ある粒子に戻ります．' },
      { label: '運動を逆にする', look: '左巻きの ν の運動を逆にします．2 本の矢印と，ますの場所を見ます．', run: run('T'),
        learned: '進む向きもスピンも逆になるので，2 つの矢印の関係は変わりません．左巻きは左巻きのままです．' }
    ]);
  }

  EPPUI.boot({
    name: 'parity', title: '鏡の世界と P・C・T', lead: '矢印や回転を鏡に映して，自然が右と左を区別するかどうかを確かめます．',
    links: [{ href: '../ch06_discrete_symmetry.html#sec6-1', label: '本文 6.1 節' }, { href: '../ch06_discrete_symmetry.html#sec6-2', label: '本文 6.2 節' }, { href: '../ch06_discrete_symmetry.html#sec6-4', label: '本文 6.4 節' }],
    scenes: [
      { key: 'mirror', tab: '矢印を映す', title: '鏡に映すと，矢印はどうなる？', lead: '左の物を鏡に映すと，右に何が見えるでしょうか．はじめは，円電流とそれが作る磁場 <b><i>B</i></b> です．', setup: setupMirror },
      { key: 'wu', tab: '電子を数える', title: '自然は右と左を区別する？', lead: 'スピンの向きをそろえたコバルト 60（<sup>60</sup>Co）の原子核から，電子が出ます．スピンの向きと逆向きで，出る数をくらべます．', setup: setupWu },
      { key: 'cpt', tab: '粒子を入れかえる', title: '反対向きに回るニュートリノは，どこにいる？', lead: '進みながら回るニュートリノ <i>ν</i> に，3 つの操作をほどこします．移った先の粒子は，自然界にいるでしょうか．', setup: setupCpt }
    ]
  });
})();
