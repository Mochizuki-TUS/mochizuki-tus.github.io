/* =====================================================================
   classifier.easy.js — 分類とカーネルのシミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./classifier.easy.js')
           計算の本体は classifier.model.js（makeData，logisticEval，gdApply，makeKernel，smo，svmSummary，svmDecision，linearW，gridValues）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A line：● の家と ■ の家を，線 1 本で分けられる？（ロジスティック回帰の勾配降下法．くわしい表示の ① logistic に対応）
     B road：2 つの村の間に，いちばん広い道を通すには？（SVM．くわしい表示の ② svm に対応）
   読む順：lib/mlcore.js → lib/mlui.js → classifier.model.js → この file → ページの UI の script（MLUI.boot）
   乱数は MLCore.rng（seed つき）だけ．Math.random は使わない．
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./classifier.model.js') : root.MLModels.Classifier;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.ClassifierEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;          /* くわしい表示の既定の seed と同じ．「別のデータでやり直す」で SEED + k */
  var N = 60;                   /* 点（家）の数．くわしい表示の既定と同じ */
  var RANGE = M.RANGE;          /* 地図の範囲 [−3.5, 3.5]（両軸） */

  /* ---- A：線を引く（ロジスティック回帰．1 次の特徴，λ = 0.01，η = 0.01．くわしい表示 ① の既定と同じ） ---- */
  var LAMBDA = 0.01, ETA = 0.01;
  /* 学習前の線（わざと向きのずれた線から始める．くわしい表示は w = 0，b = 0 から始める） */
  var START = { w: [-0.6, 1.4], b: 0.6 };
  var STEPS = 20;               /* 主役のボタン 1 回で進む学習の回数 */
  var MAXT = 5000;              /* やさしい表示で進める学習の上限 */
  var LN9 = Math.log(9);
  /* データの型（札の順）．key は classifier.model.js の DATASETS */
  var KINDS = ['linear', 'overlap', 'circles'];

  function dataFor(kind, k) { return M.makeData(kind, N, C.rng(SEED + (k || 0))); }
  /* いまの線の状態：正しい側の点の数，損失 L，‖w‖，「どちらとも言えない帯」（p = 0.1〜0.9）の幅 2 ln 9 / ‖w‖，反対側の点の番号 */
  function lineState(d, w, b) {
    var e = M.logisticEval(d.X, d.y, w, b, LAMBDA), wrong = [];
    for (var n = 0; n < d.X.length; n++) { var a = b + w[0] * d.X[n][0] + w[1] * d.X[n][1]; if ((a >= 0) !== (d.y[n] === 1)) wrong.push(n); }
    var correct = d.X.length - wrong.length;
    return { L: e.L, ce: e.ce, wnorm: e.wnorm, correct: correct, N: d.X.length, acc: d.X.length ? correct / d.X.length : null, wrong: wrong,
      band: e.wnorm > 0 ? 2 * LN9 / e.wnorm : Infinity, finite: isFinite(e.L) && isFinite(e.wnorm) };
  }
  /* 勾配降下法を n 回（くわしい表示 ① の 1 ステップと同じ：gdApply → logisticEval） */
  function trainLine(d, w, b, n) {
    var e = M.logisticEval(d.X, d.y, w, b, LAMBDA);
    for (var i = 0; i < n; i++) { var r = M.gdApply(w, b, e, ETA); w = r.w; b = r.b; e = M.logisticEval(d.X, d.y, w, b, LAMBDA); if (!isFinite(e.L)) break; }
    return { w: w, b: b };
  }
  /* 学習前の線から t 回学習した線 */
  function lineAfter(kind, k, t) { var d = dataFor(kind, k), r = trainLine(d, START.w.slice(), START.b, t); return { d: d, w: r.w, b: r.b, s: lineState(d, r.w, r.b) }; }
  /* 地図の点 x での「● の村らしさ」p = σ(w·x + b) */
  function probAt(w, b, x) { return C.sigmoid(b + w[0] * x[0] + w[1] * x[1]); }

  /* ---- B：道を通す（SVM．C = 10．まっすぐ＝線形カーネル，曲がってよい＝多項式 2 次カーネル (xᵀx′ + 1)²．
     RBF カーネルではデータから離れた所で f が b に戻り，|f| ≤ 1 の「道」が地図の大部分を覆ってしまうので，やさしい表示では 2 次曲線の道にする） ---- */
  var ROAD_C = 10;
  var SHAPES = { straight: { kernel: 'linear', gamma: 0 }, curved: { kernel: 'poly2', gamma: 0 } };
  function kernelOf(shape) { var s = SHAPES[shape]; return M.makeKernel(s.kernel, s.gamma); }
  /* 向き θ（道の横断方向 u = (cos θ, sin θ)）で，家に触れずに通せる道：
     gap = min_{●} u·x − max_{■} u·x（正なら道幅），道の中心は両者の中点 */
  function gapAt(Xs, y01, th) {
    var u0 = Math.cos(th), u1 = Math.sin(th), pm = Infinity, nm = -Infinity;
    for (var n = 0; n < Xs.length; n++) { var v = u0 * Xs[n][0] + u1 * Xs[n][1]; if (y01[n] === 1) { if (v < pm) pm = v; } else if (v > nm) nm = v; }
    return { gap: pm - nm, center: 0.5 * (pm + nm), u: [u0, u1] };
  }
  /* いちばん広い向き：0.25° 刻みで探して黄金分割で詰める．家に触れずに通せる向きの範囲 [lo, hi]（θ* を含む連続した範囲）も返す */
  function widestStraight(Xs, y01) {
    var K = 1440, best = -Infinity, bi = 0, i;
    for (i = 0; i < K; i++) { var g = gapAt(Xs, y01, 2 * Math.PI * i / K).gap; if (g > best) { best = g; bi = i; } }
    var a = 2 * Math.PI * (bi - 1) / K, b = 2 * Math.PI * (bi + 1) / K, r = (Math.sqrt(5) - 1) / 2;
    for (i = 0; i < 60; i++) { var c1 = b - r * (b - a), c2 = a + r * (b - a); if (gapAt(Xs, y01, c1).gap > gapAt(Xs, y01, c2).gap) b = c2; else a = c1; }
    var th = 0.5 * (a + b), top = gapAt(Xs, y01, th);
    if (!(top.gap > 0)) return { ok: false, gap: top.gap, theta: th };
    var step = 2 * Math.PI / K, lo = th, hi = th;
    for (i = 0; i < K / 2 && gapAt(Xs, y01, lo - step).gap > 0; i++) lo -= step;
    for (i = 0; i < K / 2 && gapAt(Xs, y01, hi + step).gap > 0; i++) hi += step;
    return { ok: true, theta: th, gap: top.gap, center: top.center, lo: lo, hi: hi };
  }
  /* SVM で道を通す（くわしい表示 ② と同じ smo，svmSummary）．
     edge：道の端に触れている家（0 < α < C），inroad：道の中か反対側にある家（α = C），wrong：反対側の家 */
  function roadSolve(Xs, y01, shape) {
    var ypm = M.toPM(y01), kern = kernelOf(shape), r = M.smo(Xs, ypm, ROAD_C, kern);
    if (!r.ok) return { ok: false, reason: r.reason };
    var s = M.svmSummary(Xs, ypm, r.alpha, r.b, r.K, ROAD_C), edge = [], inroad = [], wrong = [];
    for (var n = 0; n < Xs.length; n++) { if (s.type[n] === 1) edge.push(n); else if (s.type[n] === 2) inroad.push(n); if (ypm[n] * s.f[n] <= 0) wrong.push(n); }
    var out = { ok: true, shape: shape, alpha: r.alpha, b: r.b, ypm: ypm, kern: kern, converged: r.converged, iter: r.iter, sum: s, edge: edge, inroad: inroad, wrong: wrong,
      nSV: s.nSV, correct: Xs.length - wrong.length, N: Xs.length, margin: s.margin };
    if (shape === 'straight') { out.w = M.linearW(Xs, ypm, r.alpha); out.width = s.margin; }
    return out;
  }
  /* 道のスコア f(x)（|f| ≤ 1 が道，f = 0 が中央線） */
  function roadF(sol, Xs, x) { return M.svmDecision(x, Xs, sol.ypm, sol.alpha, sol.b, sol.kern, false).f; }
  /* 道の端に触れている家と，道にはみ出した家だけを残したデータ */
  function keepSV(Xs, y01, sol) {
    var X2 = [], y2 = [], idx = [];
    for (var n = 0; n < Xs.length; n++) if (sol.sum.type[n] !== 0) { X2.push(Xs[n]); y2.push(y01[n]); idx.push(n); }
    return { X: X2, y: y2, idx: idx };
  }
  /* 地図の格子（n × n．端の点が範囲の端）での値 */
  function grid(fn, n) { return M.gridValues(function (a, b) { return fn([a, b]); }, n, RANGE); }

  /* 表示の数の丸め */
  function r2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function r1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function pct(a, b) { return String(Math.round(100 * a / b)); }
  function deg(rad) { return rad * 180 / Math.PI; }

  var X = {
    SEED: SEED, N: N, RANGE: RANGE, LAMBDA: LAMBDA, ETA: ETA, START: START, STEPS: STEPS, MAXT: MAXT, KINDS: KINDS,
    ROAD_C: ROAD_C, SHAPES: SHAPES,
    dataFor: dataFor, lineState: lineState, trainLine: trainLine, lineAfter: lineAfter, probAt: probAt,
    kernelOf: kernelOf, gapAt: gapAt, widestStraight: widestStraight, roadSolve: roadSolve, roadF: roadF, keepSV: keepSV, grid: grid,
    r2: r2, r1: r1, pct: pct, deg: deg
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'classifier-derivation.html';
    var INK = '#15202b', POS = col.orange, NEG = col.accent;   /* ● の村（y = 1）は橙，■ の村（y = 0）は紺．くわしい表示と同じ */
    var POSRGB = [213, 94, 0], NEGRGB = [15, 76, 129];
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }

    /* ---- 地図の描画の部品 ---- */
    /* 地図の枠：広い画面では左に正方形，右に説明の欄．狭い画面では上に正方形，下に説明の行 */
    function layout(W, H, narrow) {
      var pad = 10, side, x0, y0, info;
      if (narrow) { side = Math.min(W - 2 * pad, H - 62); x0 = (W - side) / 2; y0 = pad; info = [pad, y0 + side + 8, W - pad, H - 4]; }
      else { side = Math.min(H - 2 * pad, W * 0.64); x0 = pad; y0 = (H - side) / 2; info = [x0 + side + 16, pad, W - pad, H - pad]; }
      var box = [x0, y0, x0 + side, y0 + side];
      return { box: box, info: info, side: side, X: function (v) { return x0 + (v - RANGE[0]) / (RANGE[1] - RANGE[0]) * side; }, Y: function (v) { return y0 + side - (v - RANGE[0]) / (RANGE[1] - RANGE[0]) * side; } };
    }
    /* 格子の値 G（M.gridValues の形）を色に塗る．color(v) → [r, g, b]．小さな画像を作って滑らかに拡大する */
    var off = null;
    function paintField(c, Lb, G, color) {
      var n = G.xs.length;
      if (!off) off = document.createElement('canvas');
      if (off.width !== n) { off.width = n; off.height = n; }
      var oc = off.getContext('2d'), img = oc.createImageData(n, n), p = img.data;
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
        var rgb = color(G.Z[i][j]), k = ((n - 1 - i) * n + j) * 4;
        p[k] = rgb[0]; p[k + 1] = rgb[1]; p[k + 2] = rgb[2]; p[k + 3] = 255;
      }
      oc.putImageData(img, 0, 0);
      var b = Lb.box, h = Lb.side / (n - 1) / 2;
      c.save(); c.beginPath(); c.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); c.clip();
      c.imageSmoothingEnabled = true; c.drawImage(off, b[0] - h, b[1] - h, Lb.side + 2 * h, Lb.side + 2 * h); c.restore();
    }
    function mix(rgb, t) { return [Math.round(255 + (rgb[0] - 255) * t), Math.round(255 + (rgb[1] - 255) * t), Math.round(255 + (rgb[2] - 255) * t)]; }
    function contour(c, Lb, G, level, opt) {
      var ax = { box: Lb.box, xr: RANGE, yr: RANGE, X: Lb.X, Y: Lb.Y };
      U.contour(c, ax, G.Z, level, { xr: RANGE, yr: RANGE, color: opt.color, width: opt.width, dash: opt.dash });
    }
    /* 方眼（1 目盛り ＝ 1．道幅を測る物差し） */
    function gridLines(c, Lb) {
      c.save(); c.strokeStyle = 'rgba(31,35,40,.10)'; c.lineWidth = 1;
      for (var v = -3; v <= 3; v++) { var px = Math.round(Lb.X(v)) + 0.5, py = Math.round(Lb.Y(v)) + 0.5; c.beginPath(); c.moveTo(px, Lb.box[1]); c.lineTo(px, Lb.box[3]); c.moveTo(Lb.box[0], py); c.lineTo(Lb.box[2], py); c.stroke(); }
      c.restore();
    }
    function frame(c, Lb) { var b = Lb.box; c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1; c.strokeRect(b[0] + 0.5, b[1] + 0.5, b[2] - b[0] - 1, b[3] - b[1] - 1); c.restore(); }
    function houses(c, Lb, d, opt) {
      opt = opt || {};
      var sz = Lb.side < 300 ? 7.5 : 9;
      for (var n = 0; n < d.X.length; n++) {
        var a = opt.alpha ? opt.alpha(n) : 1; if (a <= 0) continue;
        c.save(); c.globalAlpha = a;
        U.marker(c, Lb.X(d.X[n][0]), Lb.Y(d.X[n][1]), d.y[n] === 1 ? 'circle' : 'square', sz, d.y[n] === 1 ? POS : NEG, true);
        c.restore();
      }
    }
    function cross(c, x, y, r) {
      c.save(); c.lineCap = 'round';
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 4.2; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke();
      c.strokeStyle = '#b2182b'; c.lineWidth = 2; c.stroke(); c.restore();
    }
    function ring(c, x, y, r, shape) {
      c.save(); c.setLineDash([]);
      function path() { c.beginPath(); if (shape === 'diamond') { c.moveTo(x, y - r * 1.3); c.lineTo(x + r * 1.1, y); c.lineTo(x, y + r * 1.3); c.lineTo(x - r * 1.1, y); c.closePath(); } else c.arc(x, y, r, 0, 2 * Math.PI); }
      path(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke();
      path(); c.lineWidth = 2; c.strokeStyle = col.ink; c.stroke(); c.restore();
    }
    /* 説明の欄（広い画面は右の欄に縦に，狭い画面は下に横に）．items: [{kind:'pos'|'neg'|'line'|'dash'|'cross'|'ring'|'diamond'|'road'|'text', label}] */
    function legend(c, Lb, items, narrow) {
      var b = Lb.info, x = b[0], y = b[1] + 10, size = narrow ? 10.5 : 11.5, lh = narrow ? 17 : 21;
      items.forEach(function (it) {
        var w = it.kind === 'text' ? 0 : 22;
        if (narrow && x + w + U.textWidth(c, it.label, size, it.bold) > b[2]) { x = b[0]; y += lh; }
        var cy = y;
        if (it.kind === 'pos') U.marker(c, x + 8, cy, 'circle', 9, POS, true);
        else if (it.kind === 'neg') U.marker(c, x + 8, cy, 'square', 9, NEG, true);
        else if (it.kind === 'line' || it.kind === 'dash') { c.save(); c.strokeStyle = it.kind === 'line' ? INK : '#8a939c'; c.lineWidth = it.kind === 'line' ? 2.6 : 1.8; c.setLineDash(it.kind === 'dash' ? [6, 4] : []); c.beginPath(); c.moveTo(x, cy); c.lineTo(x + 18, cy); c.stroke(); c.restore(); }
        else if (it.kind === 'cross') cross(c, x + 8, cy, 4.5);
        else if (it.kind === 'ring' || it.kind === 'diamond') { U.marker(c, x + 8, cy, 'circle', 7, '#9aa3ad', true); ring(c, x + 8, cy, 7, it.kind === 'diamond' ? 'diamond' : 'circle'); }
        else if (it.kind === 'road') { c.save(); c.fillStyle = '#c3c9d1'; c.fillRect(x, cy - 6, 18, 12); c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.setLineDash([3, 2]); c.beginPath(); c.moveTo(x + 1, cy); c.lineTo(x + 17, cy); c.stroke(); c.restore(); }
        U.label(c, it.label, x + w, cy, { size: size, bold: !!it.bold, color: it.color || INK, align: 'left', halo: false });
        if (narrow) x += w + U.textWidth(c, it.label, size, it.bold) + 14; else y += lh;
      });
      return y;
    }
    /* 色の目盛り（言葉つき）：● の村らしい（橙）／どちらとも言えない（白）／■ の村らしい（紺） */
    function colorKey(c, x0, y0, w, h, vertical, size) {
      var g = vertical ? c.createLinearGradient(0, y0, 0, y0 + h) : c.createLinearGradient(x0, 0, x0 + w, 0);
      var P = 'rgb(' + mix(POSRGB, 0.62).join(',') + ')', Q = 'rgb(' + mix(NEGRGB, 0.62).join(',') + ')';
      if (vertical) { g.addColorStop(0, P); g.addColorStop(0.5, '#fff'); g.addColorStop(1, Q); } else { g.addColorStop(0, Q); g.addColorStop(0.5, '#fff'); g.addColorStop(1, P); }
      c.save(); c.fillStyle = g; c.fillRect(x0, y0, w, h); c.strokeStyle = '#9aa3ad'; c.lineWidth = 1; c.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1); c.restore();
      if (vertical) {
        U.label(c, '● の村らしい', x0 + w + 6, y0 + 6, { size: size, color: INK, align: 'left', halo: false });
        U.label(c, 'どちらとも言えない', x0 + w + 6, y0 + h / 2, { size: size, color: INK, align: 'left', halo: false });
        U.label(c, '■ の村らしい', x0 + w + 6, y0 + h - 6, { size: size, color: INK, align: 'left', halo: false });
      } else {
        U.label(c, '■ の村らしい', x0, y0 + h + 9, { size: size, color: INK, align: 'left', halo: false });
        U.label(c, 'どちらとも', x0 + w / 2, y0 + h + 9, { size: size, color: INK, align: 'center', halo: false });
        U.label(c, '● の村らしい', x0 + w, y0 + h + 9, { size: size, color: INK, align: 'right', halo: false });
      }
    }
    /* 札の飾り：データの型の小さな散布図（実際のデータの最初の 24 点） */
    function dataIcon(kind) {
      var d = M.makeData(kind, 24, C.rng(SEED)), s = '<svg viewBox="0 0 64 30" focusable="false">';
      d.X.forEach(function (p, n) {
        var x = 32 + p[0] * 8.6, y = 15 - p[1] * 4.2;
        if (x < 2 || x > 62 || y < 2 || y > 28) return;
        s += d.y[n] ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.9" fill="#d55e00"/>' : '<rect x="' + (x - 1.7).toFixed(1) + '" y="' + (y - 1.7).toFixed(1) + '" width="3.4" height="3.4" fill="#0f4c81"/>';
      });
      return s + '</svg>';
    }
    function roadIcon(shape) {
      var path = shape === 'straight' ? 'M6,26 L58,4' : 'M6,28 C10,2 54,2 58,28';
      return '<svg viewBox="0 0 64 30" focusable="false"><path d="' + path + '" fill="none" stroke="#c3c9d1" stroke-width="9" stroke-linecap="round"/><path d="' + path + '" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 2"/></svg>';
    }
    var KIND_OPTS = [
      { value: 'linear', label: '離れている', sub: '線で分けられる', icon: dataIcon('linear') },
      { value: 'overlap', label: '混ざっている', sub: '少し重なる', icon: dataIcon('overlap') },
      { value: 'circles', label: '輪の形', sub: '内側と外側', icon: dataIcon('circles') }];
    var KIND_NAME = { linear: '離れている', overlap: '混ざっている', circles: '輪の形' };

    /* ---------------------------------------------------------------
       A：● の家と ■ の家を，線 1 本で分けられる？
       --------------------------------------------------------------- */
    function LineScene(panel) {
      var S = { kind: 'overlap', k: 0, d: dataFor('overlap', 0), w: START.w.slice(), b: START.b, t: 0, prev: null, msg: '' };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      function stop() { if (player) { player.cancel(); player = null; } setBusy(false); }

      var bMain = E.mainButton('▶ 学習を進める（20 回）', function () { tries.clear(); learn(STEPS, 1000, null); });
      var bMany = E.button('まとめて 200 回', function () { tries.clear(); learn(200, 1400, null); });
      var bNew = E.button('別のデータでやり直す', function () { stop(); S.k = (S.k + 1) % 50; S.d = dataFor(S.kind, S.k); restart(); tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({ label: '家の並び方（教育用の合成データ）', options: KIND_OPTS, value: S.kind,
        onChange: function (v) { stop(); S.kind = v; S.d = dataFor(v, S.k); restart(); tries.clear(); sync(); draw(); } });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bMany], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '学習すると線はどう動く？',
          look: '「混ざっている」で，向きのずれた線から 100 回学習します．線の回り方と，✕（反対側の家）の数を見ます．',
          run: function (done) { setup('overlap'); var c0 = cur().correct; learn(100, 2600, function () { S.c0 = c0; done(); }); },
          learned: function () { var s = cur(); return '最初の線では正しい側の家は ' + S.c0 + ' 軒でしたが，100 回の学習で線が回り，' + s.correct + ' 軒（' + pct(s.correct, s.N) + ' %）が正しい側に来ました．✕ が残っているのは 2 つの村が混ざっている所の家で，まっすぐな線ではどう引いても全部は分けられません．'; } },
        { label: 'くっきり分かれていると？',
          look: '「離れている」で 1000 回学習します．全部が正しい側に来たあと，背景の色の変わり目がどうなるかを見ます．',
          run: function (done) { setup('linear'); var s0 = null; learn(1000, 3200, done, function () { if (!s0 && cur().correct === S.d.X.length) { s0 = { t: S.t, s: cur() }; S.first = s0; } }); },
          learned: function () { var s = cur(), f = S.first; return f ? f.t + ' 回目で ' + s.N + ' 軒すべてが正しい側に来ました．その後も学習を続けると，線の向きは少しずつ変わり続け，色の変わり目がくっきりして，「どちらとも言えない」帯の幅は ' + r2(f.s.band) + ' から ' + r2(s.band) + ' に狭まりました．まちがいの大きさ（損失）も ' + r2(f.s.L) + ' から ' + r2(s.L) + ' に下がり続けます．全部当たったあとも学習はすぐには止まらず，しばらくは自信を強める方向に進みます．' : '全部の家が正しい側に来る前に止まりました．'; } },
        { label: '輪の形だと？',
          look: '「輪の形」で 300 回学習します．正しい側の家がどこまで増えるかを見ます．',
          run: function (done) { setup('circles'); learn(300, 2400, done); },
          learned: function () { var s = cur(); return '300 回学習しても，正しい側の家は ' + s.correct + ' 軒（' + pct(s.correct, s.N) + ' %）で止まります．内側の輪と外側の輪は，まっすぐな線 1 本ではどう引いても分けられません．B の「曲がってよい」道で試してみましょう．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'logistic', deriv: DERIV + '#s2-1' }));

      function cur() { return lineState(S.d, S.w, S.b); }
      function restart() { S.w = START.w.slice(); S.b = START.b; S.t = 0; S.prev = null; S.msg = ''; }
      function setup(kind) { stop(); S.kind = kind; pick.set(kind, true); S.k = 0; S.d = dataFor(kind, 0); restart(); S.first = null; sync(); draw(); }
      function reset() { stop(); S.kind = 'overlap'; pick.set('overlap', true); S.k = 0; S.d = dataFor('overlap', 0); restart(); tries.clear(); sync(); draw(); }
      /* n 回学習する様子を ms ミリ秒で見せる（1 コマごとに本物の学習を何回か進める） */
      function learn(n, ms, done, onStep) {
        stop();
        n = Math.min(n, MAXT - S.t);
        if (n <= 0) { S.msg = '学習は ' + MAXT + ' 回までです．「最初から」でやり直してください．'; sync(); return; }
        S.prev = { w: S.w.slice(), b: S.b }; S.msg = '';
        var k = 0; setBusy(true);
        function adv(want) {
          while (k < want) {
            var r = trainLine(S.d, S.w, S.b, 1); S.w = r.w; S.b = r.b; S.t++; k++;
            if (!cur().finite) { S.msg = '計算が数として扱えない値（NaN）になったので止めました．「最初から」でやり直してください．'; k = n; break; }
            if (onStep) onStep();
          }
        }
        player = E.anim(ms, function (t) { adv(Math.round(t * n)); draw(); },
          function () { player = null; adv(n); setBusy(false); sync(); draw(); if (done) done(); });
      }
      function setBusy(b) { bMain.disabled = b || S.t >= MAXT; bMany.disabled = b || S.t >= MAXT; }

      function sync() {
        var s = cur();
        E.readout(read, [
          { label: '正しい側にある家', value: s.correct + ' / ' + s.N + ' 軒', note: pct(s.correct, s.N) + ' %．✕ は線の反対側にある家' },
          { label: 'まちがいの大きさ（損失）', value: r2(s.L), note: '小さいほど，どの家も自信をもって正しい側にある' },
          { label: '学習した回数', value: S.t + ' 回', note: S.msg || (S.t ? '' : 'まだ学習していない（わざと向きをずらした線から始めます）') }]);
        setBusy(!!(player && player.running()));
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 0.98, minHeight: 300, maxHeight: 480 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 560, Lb = layout(W, H, narrow), s = cur(), w = S.w, b = S.b;
        /* 背景：その場所に家が建ったら，どちらの村の家らしいか（p = σ(w·x + b)） */
        var G = grid(function (x) { return probAt(w, b, x); }, narrow ? 81 : 101);
        paintField(c, Lb, G, function (p) { return p >= 0.5 ? mix(POSRGB, 0.62 * (2 * p - 1)) : mix(NEGRGB, 0.62 * (1 - 2 * p)); });
        /* どちらとも言えない帯（p = 0.1 と 0.9）を点線で */
        contour(c, Lb, G, 0.1, { color: 'rgba(31,35,40,.45)', width: 1, dash: [2, 3] });
        contour(c, Lb, G, 0.9, { color: 'rgba(31,35,40,.45)', width: 1, dash: [2, 3] });
        /* 1 つ前の線（薄い破線） */
        if (S.prev && (S.prev.w[0] !== w[0] || S.prev.w[1] !== w[1] || S.prev.b !== b)) {
          var Gp = grid(function (x) { return S.prev.b + S.prev.w[0] * x[0] + S.prev.w[1] * x[1]; }, 41);
          contour(c, Lb, Gp, 0, { color: '#8a939c', width: 1.8, dash: [6, 4] });
        }
        /* いまの線（p = 0.5） */
        gridLines(c, Lb);
        contour(c, Lb, G, 0.5, { color: INK, width: 2.8 });
        houses(c, Lb, S.d);
        s.wrong.forEach(function (n) { var p = S.d.X[n]; cross(c, Lb.X(p[0]) + 6, Lb.Y(p[1]) - 6, 3.6); });
        frame(c, Lb);
        /* 地図の中の読み方（2 行．左上） */
        var Lab = U.labeler(c, Lb.box);
        Lab.add('色が濃い所 ＝ その村の家らしいと自信がある', Lb.box[0] + 6, Lb.box[1] + 12, { size: narrow ? 10 : 11.5, align: 'left', color: INK, dy: [0, 4, 8] });
        Lab.add('線 ＝ 境目（ここで五分五分）', Lb.box[0] + 6, Lb.box[1] + (narrow ? 26 : 29), { size: narrow ? 10 : 11.5, align: 'left', color: INK, dy: [0, 4, 8] });
        /* 説明の欄 */
        var items = [{ kind: 'pos', label: 'の村の家' }, { kind: 'neg', label: 'の村の家' }, { kind: 'line', label: '境目の線（いま）' }];
        if (S.prev) items.push({ kind: 'dash', label: '1 つ前の線' });
        items.push({ kind: 'cross', label: '線の反対側にある家' });
        if (narrow) {
          legend(c, Lb, items, true);
        } else {
          var yEnd = legend(c, Lb, items, false);
          U.label(c, '背景の色', Lb.info[0], yEnd + 8, { size: 11.5, bold: true, color: INK, align: 'left', halo: false });
          colorKey(c, Lb.info[0], yEnd + 22, 16, 92, true, 11);
          U.label(c, '点線の間 ＝ どちらとも言えない帯', Lb.info[0], yEnd + 132, { size: 11, color: col.sub, align: 'left', halo: false });
          U.label(c, '学習 ' + S.t + ' 回', Lb.info[0], Lb.info[3] - 8, { size: 13, bold: true, color: col.accent, align: 'left', halo: false });
        }
        U.setCanvasLabel(cv, '家の地図（' + KIND_NAME[S.kind] + '）．● の村の家と ■ の村の家が ' + s.N + ' 軒．学習 ' + S.t + ' 回の境目の線で，正しい側にある家は ' + s.correct + ' 軒，反対側は ' + s.wrong.length + ' 軒．背景の色は，その場所がどちらの村らしいかを表す．');
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; setBusy(false); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：2 つの村の間に，いちばん広い道を通すには？
       --------------------------------------------------------------- */
    function RoadScene(panel) {
      var S = { kind: 'linear', shape: 'straight', k: 0, d: dataFor('linear', 0), sol: null, grow: 1, sweep: null, fade: null, ghost: null, msg: '' };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null, field = null;
      function stop() { if (player) { player.cancel(); player = null; } if (S.sweep) S.sweep = null; S.grow = 1; if (S.fade) { applyRemove(); } setBusy(false); }

      var bMain = E.mainButton('▶ いちばん広い道を通す', function () { tries.clear(); build(null); });
      var bNew = E.button('別のデータでやり直す', function () { stop(); S.k = (S.k + 1) % 50; S.d = dataFor(S.kind, S.k); clearRoad(); tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pk = E.choice({ label: '家の並び方（教育用の合成データ）', options: KIND_OPTS, value: S.kind,
        onChange: function (v) { stop(); S.kind = v; S.d = dataFor(v, S.k); clearRoad(); tries.clear(); sync(); draw(); } });
      var ps = E.choice({ label: '道の形', value: S.shape,
        options: [{ value: 'straight', label: 'まっすぐ', sub: '直線の道', icon: roadIcon('straight') }, { value: 'curved', label: '曲がってよい', sub: '曲がった道', icon: roadIcon('curved') }],
        onChange: function (v) { stop(); S.shape = v; clearRoad(); tries.clear(); sync(); draw(); } });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(pk.el);
      ctl.appendChild(ps.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '向きを変えると道幅は？',
          look: '「離れている」「まっすぐ」で，道の向きを少しずつ変えながら，家に触れずに通せる道幅を比べます．',
          run: function (done) { setup('linear', 'straight'); build(done); },
          learned: function () { var ws = widestStraight(S.d.X, S.d.y), g20 = gapAt(S.d.X, S.d.y, ws.theta + 20 * Math.PI / 180).gap; return '道の向きを変えると，家に触れずに通せる道幅も変わります．いちばん広いのは道幅 ' + r2(S.sol.width) + ' の向きで，そこから 20° 回すと ' + r2(g20) + ' に狭まります．いちばん広い道は，両側の家からいちばん離れた所を通るので，新しい家が少しずれて建っても反対側に入りにくくなります．'; } },
        { label: '端に触れていない家を消すと？',
          look: '道を通したあとで，道の端に触れていない家をすべて消して，道を通し直します．道が動くかを見ます．',
          run: function (done) { setup('linear', 'straight'); solveNow(); removeOthers(done); },
          learned: function () { var g = S.ghost; return '道の端に触れている ' + S.sol.N + ' 軒だけを残して ' + g.removed + ' 軒を消しても，道はほとんど動きませんでした（道幅 ' + r2(g.width) + ' → ' + r2(S.sol.width) + '）．道を決めているのは，端に触れている家だけです．この家を「サポートベクトル」と呼びます．'; } },
        { label: '輪の形だと？',
          look: '「輪の形」で，まっすぐな道を通したあと，曲がってよい道に替えて通し直します．反対側に残る家の数を比べます．',
          run: function (done) { setup('circles', 'straight'); build(function () { S.straightRes = S.sol; wait(1100, function () { S.shape = 'curved'; ps.set('curved', true); clearRoad(); build(done); }); }); },
          learned: function () { var a = S.straightRes, s = S.sol; return 'まっすぐな道では ' + a.wrong.length + ' 軒が反対側に残りました（道の中か反対側にある家は ' + a.inroad.length + ' 軒）．曲がってよい道にすると，内側の輪をぐるりと囲む道ができ，' + s.correct + ' 軒すべてが正しい側に来ました．曲がった道を決めている家は，端に触れている ' + s.nSV + ' 軒だけです．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'svm', deriv: DERIV + '#s2-2' }));

      function wait(ms, fn) { player = E.anim(ms, function () {}, function () { player = null; fn(); }); }
      function clearRoad() { S.sol = null; field = null; S.grow = 1; S.sweep = null; S.fade = null; S.ghost = null; S.msg = ''; }
      function setup(kind, shape) { stop(); S.kind = kind; pk.set(kind, true); S.shape = shape; ps.set(shape, true); S.k = 0; S.d = dataFor(kind, 0); clearRoad(); sync(); draw(); }
      function reset() { stop(); setup('linear', 'straight'); tries.clear(); sync(); draw(); }
      function solveNow() {
        var sol = roadSolve(S.d.X, S.d.y, S.shape);
        if (!sol.ok) { S.sol = null; field = null; S.msg = sol.reason; return false; }
        S.sol = sol; field = grid(function (x) { return roadF(sol, S.d.X, x); }, 121);
        return true;
      }
      /* 道を通す：まっすぐで家に触れずに通せるときは向きを変えて道幅を比べてから，それ以外は道を中央線から広げて見せる */
      function build(done) {
        stop(); S.ghost = null;
        if (!solveNow()) { sync(); draw(); if (done) done(); return; }
        setBusy(true);
        var ws = S.shape === 'straight' ? widestStraight(S.d.X, S.d.y) : { ok: false };
        if (ws.ok) {
          var span = Math.min(ws.hi - ws.lo, Math.PI * 0.9), a0 = Math.max(ws.lo, ws.theta - span * 0.55) + span * 0.04, a1 = Math.min(ws.hi, ws.theta + span * 0.55) - span * 0.04;
          S.sweep = { ws: ws, th: a0 };
          player = E.anim(2600, function (t) {
            var th = t < 0.4 ? a0 + (a1 - a0) * (t / 0.4) : t < 0.75 ? a1 + (ws.theta - a1) * ((t - 0.4) / 0.35) : ws.theta;
            S.sweep.th = th; sync(); draw();
          }, function () { player = null; S.sweep = null; finish(done); });
        } else {
          S.grow = 0;
          player = E.anim(1300, function (t) { S.grow = t; draw(); }, function () { player = null; S.grow = 1; finish(done); });
        }
      }
      function finish(done) { setBusy(false); sync(); draw(); if (done) done(); }
      /* 端に触れていない家を薄くして消し，残った家で道を通し直す */
      function removeOthers(done) {
        var keep = keepSV(S.d.X, S.d.y, S.sol);
        S.ghost = { width: S.sol.width, field: field, removed: S.d.X.length - keep.X.length };
        S.fade = { keep: keep, t: 0 }; setBusy(true);
        player = E.anim(1500, function (t) { S.fade.t = t; draw(); }, function () { player = null; applyRemove(); finish(done); });
      }
      function applyRemove() { var keep = S.fade.keep; S.fade = null; S.d = { X: keep.X, y: keep.y }; solveNow(); }
      function setBusy(b) { bMain.disabled = b; }

      function sweepRoad() {
        var sw = S.sweep, g = gapAt(S.d.X, S.d.y, sw.th);
        return { th: sw.th, gap: g.gap, center: g.center, u: g.u };
      }
      function sync() {
        var sol = S.sol, rows;
        if (S.sweep) {
          var r = sweepRoad();
          rows = [{ label: 'いまの向きの道幅', value: r2(r.gap), note: '向きを変えながら比べています' },
            { label: '道の向き', value: Math.round(deg(r.th) - deg(S.sweep.ws.theta)) + '°', note: 'いちばん広い向きを 0° としたずれ' },
            { label: '正しい側の家', value: S.d.X.length + ' / ' + S.d.X.length + ' 軒' }];
        } else if (!sol) {
          rows = [{ label: '道幅', value: '—', note: S.msg || 'まだ道を通していません．▶ を押してください' },
            { label: '道を決めている家', value: '—' },
            { label: '正しい側の家', value: '—' }];
        } else {
          rows = [{ label: '道幅', value: sol.shape === 'straight' ? r2(sol.width) : '場所で変わる', note: sol.shape === 'straight' ? '地図の方眼 1 つ分を 1 とした幅' : '曲がった道の幅は場所によって違います（解説ページ 2.2）' },
            { label: '道を決めている家', value: sol.nSV + ' 軒', note: '○ 端に触れている家 ' + sol.edge.length + '・◇ 道の中か反対側の家 ' + sol.inroad.length },
            { label: '正しい側の家', value: sol.correct + ' / ' + sol.N + ' 軒', note: pct(sol.correct, sol.N) + ' %' }];
        }
        E.readout(read, rows);
        setBusy(!!(player && player.running()));
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 0.98, minHeight: 300, maxHeight: 480 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 560, Lb = layout(W, H, narrow), sol = S.sol;
        var ROAD = [195, 201, 209];
        /* 地図：道（|f| ≤ s）は灰色，道の外はどちらの村の側かで薄い色 */
        var G = null, s = 1;
        if (S.sweep) { var r = sweepRoad(); G = grid(function (x) { return (r.u[0] * x[0] + r.u[1] * x[1] - r.center) / (0.5 * r.gap); }, 81); }
        else if (sol && field) { G = field; s = Math.max(0.001, S.grow); }
        if (G) {
          paintField(c, Lb, G, function (f) { return Math.abs(f) <= s ? ROAD : (f > 0 ? mix(POSRGB, 0.16) : mix(NEGRGB, 0.16)); });
          contour(c, Lb, G, s, { color: '#4a525b', width: 1.6 });
          contour(c, Lb, G, -s, { color: '#4a525b', width: 1.6 });
          contour(c, Lb, G, 0, { color: '#fff', width: 2.2, dash: [8, 6] });
        } else {
          c.save(); c.fillStyle = '#fbfbf7'; c.fillRect(Lb.box[0], Lb.box[1], Lb.side, Lb.side); c.restore();
        }
        gridLines(c, Lb);
        if (S.ghost && !S.fade) {   /* 消す前の道の端（比べるための破線） */
          contour(c, Lb, S.ghost.field, 1, { color: col.purple, width: 1.6, dash: [5, 4] });
          contour(c, Lb, S.ghost.field, -1, { color: col.purple, width: 1.6, dash: [5, 4] });
        }
        var keepSet = null;
        if (S.fade) { keepSet = {}; S.fade.keep.idx.forEach(function (i) { keepSet[i] = true; }); }
        houses(c, Lb, S.d, { alpha: function (n) { return keepSet && !keepSet[n] ? 1 - S.fade.t : 1; } });
        if (sol && !S.sweep && S.grow >= 1) {
          sol.edge.forEach(function (n) { var p = S.d.X[n]; if (p) ring(c, Lb.X(p[0]), Lb.Y(p[1]), 8.5, 'circle'); });
          sol.inroad.forEach(function (n) { var p = S.d.X[n]; if (p) ring(c, Lb.X(p[0]), Lb.Y(p[1]), 8.5, 'diamond'); });
        }
        frame(c, Lb);
        /* 地図の中の読み方 */
        var Lab = U.labeler(c, Lb.box), fs = narrow ? 10 : 11.5;
        if (!G) {
          Lab.add('まだ道はありません', Lb.box[0] + Lb.side / 2, Lb.box[1] + 14, { size: fs + 1, bold: true, color: INK });
          Lab.add('▶ を押すと，2 つの村の間に道を通します', Lb.box[0] + Lb.side / 2, Lb.box[1] + 32, { size: fs, color: INK });
        } else {
          var soft = sol && !S.sweep && sol.inroad.length > 0;
          Lab.add(soft ? '灰色の帯 ＝ 道（◇ の家は道の中か反対側）' : '灰色の帯 ＝ 道（家に触れずに通す）', Lb.box[0] + 6, Lb.box[1] + 12, { size: fs, align: 'left', color: INK, dy: [0, 4, 8] });
          Lab.add(soft ? 'はみ出しを少し許して，広い道を探す' : '道幅がいちばん広くなる所を探す', Lb.box[0] + 6, Lb.box[1] + (narrow ? 26 : 29), { size: fs, align: 'left', color: INK, dy: [0, 4, 8] });
        }
        if (S.ghost && !S.fade) Lab.add('紫の破線 ＝ 家を消す前の道の端', Lb.box[0] + 6, Lb.box[3] - 12, { size: fs, align: 'left', color: col.purple, bold: true, dy: [0, -4, -8] });
        /* 説明の欄 */
        var items = [{ kind: 'pos', label: 'の村の家' }, { kind: 'neg', label: 'の村の家' }, { kind: 'road', label: '道（白い破線が中央）' },
          { kind: 'ring', label: '道の端に触れている家' }, { kind: 'diamond', label: '道の中か反対側にある家' }];
        if (narrow) legend(c, Lb, items, true);
        else {
          var yEnd = legend(c, Lb, items, false);
          if (S.sweep) inset(c, Lb.info[0], yEnd + 6, Lb.info[2] - Lb.info[0], Math.min(150, Lb.info[3] - yEnd - 12));
          else if (sol) {
            U.label(c, sol.shape === 'straight' ? '道幅 ' + r2(sol.width) : '曲がった道', Lb.info[0], yEnd + 14, { size: 14, bold: true, color: col.accent, align: 'left', halo: false });
            U.label(c, '道を決めている家 ' + sol.nSV + ' 軒', Lb.info[0], yEnd + 36, { size: 12, bold: true, color: INK, align: 'left', halo: false });
            U.label(c, '（○ と ◇ の印の家）', Lb.info[0], yEnd + 54, { size: 11, color: col.sub, align: 'left', halo: false });
          }
        }
        var lab = '家の地図（' + KIND_NAME[S.kind] + '，' + S.d.X.length + ' 軒）．';
        if (S.sweep) { var rr = sweepRoad(); lab += 'まっすぐな道の向きを変えながら道幅を比べている．いまの道幅 ' + r2(rr.gap) + '．'; }
        else if (sol) lab += (sol.shape === 'straight' ? 'まっすぐな道．道幅 ' + r2(sol.width) + '．' : '曲がってよい道．') + '道の端に触れている家 ' + sol.edge.length + ' 軒，道の中か反対側にある家 ' + sol.inroad.length + ' 軒，正しい側の家 ' + sol.correct + ' 軒．';
        else lab += 'まだ道は通していない．';
        U.setCanvasLabel(cv, lab);
      }
      /* 向きと道幅の小さなグラフ（向きを比べている間だけ，広い画面の右の欄に） */
      function inset(c, x0, y0, w, h) {
        if (h < 70) return;
        var ws = S.sweep.ws, lo = ws.lo, hi = ws.hi, gx0 = x0 + 4, gx1 = x0 + w - 6, gy0 = y0 + 38, gy1 = y0 + h - 18;
        U.label(c, '向きと道幅', x0, y0 + 8, { size: 11.5, bold: true, color: INK, align: 'left', halo: false });
        c.save(); c.strokeStyle = '#9aa3ad'; c.lineWidth = 1; c.beginPath(); c.moveTo(gx0, gy1 + 0.5); c.lineTo(gx1, gy1 + 0.5); c.stroke();
        c.strokeStyle = col.accent; c.lineWidth = 2; c.beginPath();
        for (var i = 0; i <= 80; i++) { var th = lo + (hi - lo) * i / 80, g = Math.max(0, gapAt(S.d.X, S.d.y, th).gap), px = gx0 + (gx1 - gx0) * i / 80, py = gy1 - g / ws.gap * (gy1 - gy0); if (i) c.lineTo(px, py); else c.moveTo(px, py); }
        c.stroke(); c.restore();
        var cur = sweepRoad(), cx = gx0 + (gx1 - gx0) * (cur.th - lo) / (hi - lo), cy = gy1 - Math.max(0, cur.gap) / ws.gap * (gy1 - gy0);
        var pkx = gx0 + (gx1 - gx0) * (ws.theta - lo) / (hi - lo);
        c.save(); c.strokeStyle = 'rgba(31,35,40,.35)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(pkx, gy0 - 2); c.lineTo(pkx, gy1); c.stroke(); c.restore();
        U.label(c, 'いちばん広い', pkx, gy0 - 8, { size: 10.5, bold: true, color: col.accent, halo: true });
        U.marker(c, cx, cy, 'circle', 9, col.orange, true);
        U.label(c, '横：道の向き　縦：道幅', x0, gy1 + 11, { size: 10.5, color: col.sub, align: 'left', halo: false });
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.sweep = null; S.grow = 1; if (S.fade) applyRemove(); setBusy(false); sync(); } },
        state: S
      };
    }

    U.defineScenes({ line: LineScene, road: RoadScene });
  };

  return X;
});
