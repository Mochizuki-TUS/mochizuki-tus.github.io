/* =====================================================================
   neural-net.easy.js — ニューラルネットワーク シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./neural-net.easy.js')
           計算の本体は neural-net.model.js（makeTask，initNet，trainEpoch，forward，trace，gridPredict）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A learn：ネットワークは 2 色の点を塗り分けられる？（くわしい表示の ② train の分類と同じ学習）
     B flow ：まちがいは，どうやって線に伝わる？（くわしい表示の ① trace と同じ 2–2–1 の 1 ステップ）
   読む順：lib/mlcore.js → lib/mlui.js → neural-net.model.js → この file → ページの UI の script（MLUI.boot）
   乱数は MLCore.rng（seed つき）だけ．Math.random は使わない．
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./neural-net.model.js') : root.MLModels.NeuralNet;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.NeuralNetEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                                   /* くわしい表示の既定の seed（データ・初期値の 2 つ）と同じ */

  /* ---- A：学習のようす ----
     くわしい表示 ② の分類と同じ条件：訓練データ 100 個（検証 200 個），隠れ層 tanh，出力 sigmoid＋交差エントロピー，
     学習率 0.1，ミニバッチ 8，重み減衰 0，初期値は Xavier の乱数．
     「別のデータでやり直す」の k 回目は，データの seed と初期値の seed をどちらも SEED + k にする（k = 0 がくわしい表示の既定） */
  var LEARN = { N: 100, eta: 0.1, batch: 8, act: 'tanh', perPress: 300, maxEpochs: 3000, variants: 5 };
  var TASKS = ['circles', 'moons', 'xor'];
  var H_LIST = [1, 3, 8];
  /* 塗り分けの範囲（くわしい表示 ② の図と同じ） */
  var RANGES = { circles: [[-1.5, 1.5], [-1.5, 1.5]], moons: [[-1.8, 1.8], [-1.3, 1.3]], xor: [[-1.3, 1.3], [-1.3, 1.3]] };

  function learnSeed(variant) { return SEED + (variant || 0); }
  /* 学習の状態を作る（エポック 0）．くわしい表示 ② の newTrainState と同じ順に乱数を使う */
  function learnState(kind, H, variant) {
    var s = learnSeed(variant);
    var task = M.makeTask(kind, s, LEARN.N), rng = C.rng(s);
    var net = M.initNet(rng, task.D, H, LEARN.act, task.out, null);
    return { kind: kind, H: H, variant: variant || 0, task: task, rng: rng, net: net, epoch: 0, ok: true, reason: '' };
  }
  /* n エポック進める（1 エポック：訓練データを並べ替えて 8 個ずつ更新）．NaN などで止まったら false */
  function learnStep(st, n) {
    for (var k = 0; k < n && st.ok; k++) {
      if (st.epoch >= LEARN.maxEpochs) break;
      var o = M.trainEpoch(st.net, st.task.train.X, st.task.train.Y, { eta: LEARN.eta, batch: LEARN.batch, wd: 0 }, st.rng);
      if (!o.ok) { st.ok = false; st.reason = o.reason; break; }
      st.net = o.net; st.epoch++;
    }
    return st.ok;
  }
  /* 正しく分類した個数（ŷ ≥ 0.5 なら 1 と答える．M.accuracy と同じ判定） */
  function countCorrect(net, X, Y) { var c = 0; for (var n = 0; n < X.length; n++) { var p = M.forward(net, X[n]).yhat; if ((p >= 0.5 ? 1 : 0) === Y[n]) c++; } return c; }
  /* 百分率を整数に丸める（個数から計算して，浮動小数点の 0.5 の丸めずれを避ける） */
  function pct(count, total) { return Math.round(count * 100 / total); }
  function learnStats(st) {
    var tr = st.task.train, va = st.task.val, ct = countCorrect(st.net, tr.X, tr.Y), cv = countCorrect(st.net, va.X, va.Y);
    return { epoch: st.epoch, trainCorrect: ct, valCorrect: cv, nTrain: tr.X.length, nVal: va.X.length,
      trainPct: pct(ct, tr.X.length), valPct: pct(cv, va.X.length),
      trainLoss: M.lossOnly(st.net, tr.X, tr.Y, null, 0).L, valLoss: M.lossOnly(st.net, va.X, va.Y, null, 0).L };
  }
  /* 「やってみよう」用：課題・隠れユニット数・エポック数を決めて最初から学習した結果 */
  function learnAfter(kind, H, epochs, variant) { var st = learnState(kind, H, variant); learnStep(st, epochs); return st; }
  /* 塗り分けの格子（ŷ）．M.gridPredict そのもの */
  function answerGrid(net, kind, n) { var R = RANGES[kind]; return M.gridPredict(net, R[0], R[1], n); }
  /* 隠れユニット j の出力 z_j = tanh(W⁽¹⁾_j x + b⁽¹⁾_j) の格子（玉の中の模様） */
  function hiddenGrid(net, j, kind, n) {
    var R = RANGES[kind], Z = [], w = net.W1[j], b = net.b1[j], f = M.ACT[net.act].f;
    for (var i = 0; i < n; i++) { var x2 = R[1][0] + (R[1][1] - R[1][0]) * i / (n - 1), row = []; for (var k = 0; k < n; k++) { var x1 = R[0][0] + (R[0][1] - R[0][0]) * k / (n - 1); row.push(f(w[0] * x1 + w[1] * x2 + b)); } Z.push(row); }
    return Z;
  }

  /* ---- B：信号が流れて，まちがいが戻る ----
     くわしい表示 ① と同じ 2–2–1（tanh，sigmoid＋交差エントロピー），入力 x = (1.0, 0.5)，学習率 0.5，同じ最初の重み．
     n 回分の 1 ステップ（順伝播 → 逆伝播 → 更新）を続けた結果の列．k 番目は k 回直した後の重みから始まる */
  function flowCycles(y, n) {
    var p = M.TRACE_DEFAULT, cur = { W1: p.W1, b1: p.b1, W2: p.W2, b2: p.b2 }, out = [];
    for (var k = 0; k < n; k++) {
      var T = M.trace({ W1: cur.W1, b1: cur.b1, W2: cur.W2, b2: cur.b2, x: p.x, y: y, eta: p.eta });
      out.push(T);
      cur = { W1: T.net2.W1, b1: T.net2.b1, W2: T.net2.W2, b2: T.net2.b2 };
    }
    return out;
  }
  /* 表示の丸め：0.489 → "0.49"，−0.511 → "−0.51"（マイナスは U+2212） */
  function round2(v) { var s = (Math.round(v * 100) / 100).toFixed(2); return s === '-0.00' ? '0.00' : s.replace('-', '−'); }
  function signed2(v) { var s = round2(v); return v > 0 && s !== '0.00' ? '+' + s : s; }

  var X = {
    SEED: SEED, LEARN: LEARN, TASKS: TASKS, H_LIST: H_LIST, RANGES: RANGES,
    learnSeed: learnSeed, learnState: learnState, learnStep: learnStep, countCorrect: countCorrect, pct: pct,
    learnStats: learnStats, learnAfter: learnAfter, answerGrid: answerGrid, hiddenGrid: hiddenGrid,
    flowCycles: flowCycles, round2: round2, signed2: signed2
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'neural-net-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', ANS = col.purple;
    var BR = U.cmap('blueRed');
    /* 塗り分けの色（くわしい表示 ② と同じ：青 0 → 白 0.5 → 赤 1 を白と 45 % 混ぜた色） */
    function soft(t) { var m = /rgb\((\d+),(\d+),(\d+)\)/.exec(BR(t)); return 'rgb(' + [1, 2, 3].map(function (i) { return Math.round(0.55 * (+m[i]) + 0.45 * 255); }).join(',') + ')'; }
    /* 玉の中の模様（z = −1 → 白，+1 → 濃い灰） */
    function grayZ(z) { var t = Math.max(0, Math.min(1, (z + 1) / 2)), a = 250 - t * 150; return 'rgb(' + Math.round(a) + ',' + Math.round(a + 4) + ',' + Math.round(a + 10) + ')'; }
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    /* 線（重み）：太さは |w| とともに太く，正は実線・負は破線（くわしい表示 ① の図と同じ約束） */
    function edge(c, p0, p1, w, width, color, alpha) {
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha; c.strokeStyle = color || 'rgba(31,35,40,.62)'; c.lineWidth = width; c.lineCap = 'round';
      c.setLineDash(w >= 0 ? [] : [Math.max(5, width * 1.6), Math.max(4, width * 1.1)]);
      c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); c.restore();
    }
    function disc(c, x, y, r, fill, stroke, lw) { c.save(); c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fillStyle = fill; c.fill(); c.lineWidth = lw || 1.6; c.strokeStyle = stroke || col.ink; c.stroke(); c.restore(); }

    /* 札の飾り（SVG） */
    function taskIcon(kind) {
      var s = '<svg viewBox="0 0 64 30" focusable="false">';
      function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#b2182b"/>'; }
      function tri(x, y) { return '<path d="M' + x + ' ' + (y - 3) + 'L' + (x + 3) + ' ' + (y + 2.2) + 'L' + (x - 3) + ' ' + (y + 2.2) + 'Z" fill="#0f4c81"/>'; }
      var k, a;
      if (kind === 'circles') { for (k = 0; k < 10; k++) { a = k * Math.PI / 5; s += tri(32 + 13 * Math.cos(a), 15 + 12 * Math.sin(a)); } for (k = 0; k < 5; k++) { a = k * 2 * Math.PI / 5 + 0.3; s += dot(32 + 5 * Math.cos(a), 15 + 5 * Math.sin(a)); } }
      else if (kind === 'moons') { for (k = 0; k < 7; k++) { a = Math.PI * k / 6; s += tri(26 + 13 * Math.cos(a), 17 - 11 * Math.sin(a)); s += dot(39 - 13 * Math.cos(a), 12 + 11 * Math.sin(a)); } }
      else { [[18, 7], [22, 10], [44, 21], [40, 24]].forEach(function (p) { s += dot(p[0], p[1]); }); [[44, 7], [40, 10], [18, 21], [22, 24]].forEach(function (p) { s += tri(p[0], p[1]); }); }
      return s + '</svg>';
    }
    function hIcon(h) {
      var s = '<svg viewBox="0 0 64 30" focusable="false">', n = h, ys = [], k;
      for (k = 0; k < n; k++) ys.push(n === 1 ? 15 : 4 + 22 * k / (n - 1));
      [10, 20].forEach(function (yi) { ys.forEach(function (yh) { s += '<line x1="8" y1="' + yi + '" x2="32" y2="' + yh.toFixed(1) + '" stroke="#9aa3ad" stroke-width="1"/>'; }); });
      ys.forEach(function (yh) { s += '<line x1="32" y1="' + yh.toFixed(1) + '" x2="56" y2="15" stroke="#9aa3ad" stroke-width="1"/>'; });
      s += '<circle cx="8" cy="10" r="3" fill="#fff" stroke="#1f2328"/><circle cx="8" cy="20" r="3" fill="#fff" stroke="#1f2328"/>';
      ys.forEach(function (yh) { s += '<circle cx="32" cy="' + yh.toFixed(1) + '" r="' + (n > 4 ? 2 : 3) + '" fill="#e7eff7" stroke="#0f4c81"/>'; });
      return s + '<circle cx="56" cy="15" r="3" fill="#fff" stroke="#1f2328"/></svg>';
    }
    function yIcon(y) {
      return '<svg viewBox="0 0 64 30" focusable="false">' + (y ? '<circle cx="32" cy="15" r="9" fill="#b2182b"/>' : '<path d="M32 5L43 23H21Z" fill="#0f4c81"/>') + '</svg>';
    }
    var TASK_NAME = { circles: 'Ring', moons: 'Moons', xor: 'Diagonal' };

    /* ---------------------------------------------------------------
       A：ネットワークは 2 色の点を塗り分けられる？
       --------------------------------------------------------------- */
    function LearnScene(panel) {
      var S = { kind: 'circles', H: 3, variant: 0, st: null, prevZ: null, msg: '', running: false };
      S.st = learnState(S.kind, S.H, 0);
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;

      /* 学習を足すと「わかったこと」の割合が画面と食い違うので消す（やってみようは learn を直接呼ぶので消えない） */
      var bMain = E.mainButton('▶ Learn', function () { tries.clear(); learn(LEARN.perPress, null); });
      var bData = E.button('Start over with other data', function () { stop(); S.variant = (S.variant + 1) % LEARN.variants; rebuild('Started over from the beginning with other data and other starting lines.'); tries.clear(); });
      var bReset = E.button('Start over', function () { reset(); });
      var pTask = E.choice({
        label: 'How the points are arranged',
        options: TASKS.map(function (k) { return { value: k, label: TASK_NAME[k], sub: { circles: 'inside and outside', moons: 'interlocking pair', xor: 'diagonal pairs' }[k], icon: taskIcon(k) }; }),
        value: S.kind,
        onChange: function (v) { stop(); S.kind = v; rebuild('The arrangement changed, so we start over from the beginning.'); tries.clear(); }
      });
      var pH = E.choice({
        label: 'Number of middle balls (hidden units)',
        options: H_LIST.map(function (h) { return { value: String(h), label: h + '', icon: hIcon(h) }; }),
        value: String(S.H),
        onChange: function (v) { stop(); S.H = +v; rebuild('The number of balls changed, so we start over from the beginning.'); tries.clear(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(pTask.el);
      ctl.appendChild(pH.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bData, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'With 1 ball?',
          look: 'With the “Ring” arrangement, set the middle balls to 1 and learn 300 times. Look at the shape of the border (black line).',
          run: function (done) { setup('circles', 1); learn(300, done); },
          learned: function () { var s = learnStats(S.st); return 'With 1 ball, the border can only be a straight line. It cannot color just the inside of the ring red, so only ' + s.trainPct + ' % of the points are colored correctly (' + s.valPct + ' % for new points).'; } },
        { label: 'With 3 balls?',
          look: 'Use the same “Ring” with 3 balls and learn 300 times. Compare the patterns inside the balls with the shape of the border.',
          run: function (done) { setup('circles', 3); learn(300, done); },
          learned: function () { var s = learnStats(S.st); return 'With 3 balls, the straight border of each ball (the edge between light and dark in the pattern inside the ball) can be combined into a curved border that surrounds the inside of the ring. Points colored correctly: ' + s.trainPct + ' %; even for new points not used for learning: ' + s.valPct + ' %.'; } },
        { label: 'Diagonal pairs?',
          look: 'Learn the “Diagonal” arrangement (top right and bottom left are red) 300 times each, first with 1 ball and then with 3 balls.',
          run: function (done) {
            setup('xor', 1); learn(300, function () {
              S.oneX = learnStats(S.st);
              setup('xor', 3); learn(300, done);
            });
          },
          learned: function () { var s = learnStats(S.st), o = S.oneX || learnStats(learnAfter('xor', 1, 300, S.variant)); return 'Diagonal pairs cannot be split by one straight line. With 1 ball it was ' + o.trainPct + ' %, but with 3 balls ' + s.trainPct + ' % of the points were colored correctly (' + s.valPct + ' % for new points).'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'train', deriv: DERIV + '#s2-1' }));

      function stop() { if (player) { player.cancel(); player = null; } S.running = false; setBusy(); }
      function rebuild(msg) { S.st = learnState(S.kind, S.H, S.variant); S.prevZ = null; S.msg = msg || ''; sync(); draw(); }
      function setup(kind, H) { stop(); S.kind = kind; S.H = H; pTask.set(kind, true); pH.set(String(H), true); rebuild(''); }
      function reset() { stop(); S.kind = 'circles'; S.H = 3; S.variant = 0; S.oneX = null; pTask.set('circles', true); pH.set('3', true); rebuild(''); tries.clear(); }
      /* n エポックを動きで見せる．1 コマに数エポックずつ（12 ms 以内）．動きを減らす設定ならまとめて */
      function learn(n, done) {
        stop();
        if (!S.st.ok) { sync(); if (done) done(); return; }
        n = Math.min(n, LEARN.maxEpochs - S.st.epoch);
        if (n <= 0) { S.msg = 'You can learn up to ' + LEARN.maxEpochs + ' times. Press “Start over” to begin again.'; sync(); return; }
        S.prevZ = answerGrid(S.st.net, S.kind, gridN());
        S.msg = ''; S.running = true; setBusy();
        var e0 = S.st.epoch, target = e0 + n;
        player = E.anim(Math.max(1600, Math.min(4200, n * 11)), function (t) {
          var want = Math.min(target, e0 + Math.round(t * n)), t0 = Date.now();
          while (S.st.epoch < want && S.st.ok && Date.now() - t0 < 12) learnStep(S.st, 1);
          draw();
        }, function () {
          player = null;
          while (S.st.epoch < target && S.st.ok) learnStep(S.st, 1);
          S.running = false;
          if (!S.st.ok) S.msg = 'Computation stopped: ' + S.st.reason + '. Press “Start over” to begin again.';
          setBusy(); sync(); draw(); if (done) done();
        });
      }
      function setBusy() { bMain.disabled = S.running || !S.st.ok || S.st.epoch >= LEARN.maxEpochs; }
      function gridN() { return (cv.getBoundingClientRect().width || 600) < 520 ? 41 : 61; }

      function sync() {
        var s = learnStats(S.st);
        E.readout(read, [
          { label: 'Points colored correctly', value: s.trainPct + ' %', note: s.epoch ? 'Of the ' + s.nTrain + ' points used for learning' : 'Not learned yet (the starting line thicknesses were set at random)' },
          { label: 'Correct on new points', value: s.valPct + ' %', note: 'Of ' + s.nVal + ' points not used for learning (not drawn in the picture)' },
          { label: 'Times learned', value: s.epoch + '', note: (S.msg ? S.msg : '1 time = looking through all ' + s.nTrain + ' points once and fixing the lines (an epoch)') }]);
        setBusy();
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.56, narrow: 0.86, minHeight: 280, maxHeight: 470 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, st = S.st, net = st.net, R = RANGES[S.kind];
        var top = narrow ? 40 : 44, bot = narrow ? 44 : 46;
        var side_ = Math.max(120, Math.min(H - top - bot, W * 0.62)), mx1 = W - 8, mx0 = mx1 - side_, my0 = top, my1 = top + side_;
        var fs = narrow ? 10.5 : 11.5, fsH = narrow ? 11.5 : 12.5;
        /* ---------- 右：答えの地図 ---------- */
        var box = [mx0, my0, mx1, my1];
        var ax = U.axes(c, box, R[0], R[1], { xticks: [], yticks: [], grid: false });
        var n = gridN(), Z = answerGrid(net, S.kind, n);
        var dx = (R[0][1] - R[0][0]) / (n - 1), dy = (R[1][1] - R[1][0]) / (n - 1);
        U.heatmap(c, ax, Z, { xr: [R[0][0] - dx / 2, R[0][1] + dx / 2], yr: [R[1][0] - dy / 2, R[1][1] + dy / 2], vmin: 0, vmax: 1, cmap: soft });
        if (S.prevZ && S.prevZ.length === n) U.contour(c, ax, S.prevZ, 0.5, { color: '#6b7480', width: 1.6, dash: [4, 4] });
        U.contour(c, ax, Z, 0.5, { color: col.ink, width: 2.6 });
        var T = st.task.train, X1 = [], Y1 = [], X0 = [], Y0 = [];
        T.X.forEach(function (x, k) { if (T.Y[k]) { X1.push(x[0]); Y1.push(x[1]); } else { X0.push(x[0]); Y0.push(x[1]); } });
        U.points(c, ax, X1, Y1, { shape: 'circle', color: col.red, size: narrow ? 6 : 7.5 });
        U.points(c, ax, X0, Y0, { shape: 'triangle', color: col.accent, size: narrow ? 6.5 : 8 });
        c.save(); c.strokeStyle = col.frame; c.lineWidth = 1; c.strokeRect(mx0 + 0.5, my0 + 0.5, side_ - 1, side_ - 1); c.restore();
        if (S.running) U.label(c, 'Times learned: ' + st.epoch + '', mx1 - 6, my0 + 12, { size: fs, bold: true, color: INK, align: 'right' });
        /* 地図の見出しと読み方 */
        U.label(c, 'Answer map', mx0, 12, { size: fsH, bold: true, color: INK, align: 'left', halo: false });
        var hw = U.textWidth(c, 'Answer map', fsH, true);
        U.label(c, narrow ? 'red = answers red' : '(red areas = where it answers red)', mx0 + hw + 6, 12, { size: fs, color: INK, align: 'left', halo: false });
        U.label(c, narrow ? 'black line = border' : 'black line = border; gray dotted = before the press', mx0, 29, { size: fs, color: col.sub, align: 'left', halo: false });
        /* 言葉の目盛（色の帯） */
        var by = my1 + 8, bh = 9;
        for (var i = 0; i < 60; i++) { c.fillStyle = soft(i / 59); c.fillRect(mx0 + side_ * i / 60, by, side_ / 60 + 0.8, bh); }
        c.save(); c.strokeStyle = 'rgba(31,35,40,.35)'; c.strokeRect(mx0 + 0.5, by + 0.5, side_ - 1, bh); c.restore();
        U.label(c, narrow ? '▲ blue' : 'answers blue ▲', mx0, by + bh + 12, { size: fs, color: col.accent, bold: true, align: 'left', halo: false });
        U.label(c, 'unsure', mx0 + side_ / 2, by + bh + 12, { size: fs, color: col.sub, halo: false });
        U.label(c, narrow ? 'red ●' : '● answers red', mx1, by + bh + 12, { size: fs, color: col.red, bold: true, align: 'right', halo: false });
        /* ---------- 左：ネットワーク ---------- */
        var nx1 = mx0 - (narrow ? 10 : 22), nx0 = 6, nW = nx1 - nx0;
        var xin = nx0 + nW * 0.1 + 6, xh = nx0 + nW * 0.52, xo = nx1 - nW * 0.1 - 6;
        var Hn = net.H, gap = (my1 - my0) / Hn, rH = Math.max(7, Math.min(narrow ? 12 : 18, gap * 0.36)), rI = narrow ? 10 : 14;
        var pin = [[xin, my0 + side_ * 0.33], [xin, my0 + side_ * 0.67]], ph = [], po = [xo, my0 + side_ / 2];
        for (var j = 0; j < Hn; j++) ph.push([xh, my0 + gap * (j + 0.5)]);
        function ew(w) { return 0.7 + (narrow ? 5 : 6.5) * (1 - Math.exp(-Math.abs(w) / 2.5)); }
        for (j = 0; j < Hn; j++) for (i = 0; i < 2; i++) edge(c, pin[i], ph[j], net.W1[j][i], ew(net.W1[j][i]));
        for (j = 0; j < Hn; j++) edge(c, ph[j], po, net.W2[j], ew(net.W2[j]));
        /* 入力の玉 */
        [['↔', pin[0]], ['↕', pin[1]]].forEach(function (p) { disc(c, p[1][0], p[1][1], rI, '#f4f6f9'); U.label(c, p[0], p[1][0], p[1][1] + 1, { size: narrow ? 10 : 12, bold: true, color: INK, base: 'middle', halo: false }); });
        /* 中間の玉：中に，その玉の出力 z_j の模様（地図と同じ範囲） */
        var tn = 13;
        for (j = 0; j < Hn; j++) {
          var Zh = hiddenGrid(net, j, S.kind, tn), cx = ph[j][0], cy = ph[j][1];
          c.save(); c.beginPath(); c.arc(cx, cy, rH, 0, 2 * Math.PI); c.clip();
          var cs = 2 * rH / tn;
          for (var a = 0; a < tn; a++) for (var b = 0; b < tn; b++) { c.fillStyle = grayZ(Zh[a][b]); c.fillRect(cx - rH + b * cs, cy + rH - (a + 1) * cs, cs + 0.6, cs + 0.6); }
          c.restore();
          disc(c, cx, cy, rH, 'rgba(0,0,0,0)', col.accent, 1.8);
        }
        /* 出力の玉 */
        disc(c, po[0], po[1], rI, '#eaf6ef');
        U.label(c, 'ans', po[0], po[1] + 1, { size: narrow ? 10 : 12, bold: true, color: INK, base: 'middle', halo: false });
        /* ネットワークの見出しと読み方 */
        U.label(c, 'Network', nx0, 12, { size: fsH, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, narrow ? 'thickness = strength' : 'line thickness = connection strength (dotted = minus)', nx0, 29, { size: fs, color: col.sub, align: 'left', halo: false });
        var ly = my1 + 14;
        U.label(c, 'Input', xin, ly, { size: fs, color: INK, bold: true, halo: false });
        U.label(c, narrow ? 'Mid' : 'Middle balls', xh, ly, { size: fs, color: INK, bold: true, halo: false });
        U.label(c, 'Answer', xo, ly, { size: fs, color: INK, bold: true, halo: false });
        if (!narrow) {
          U.label(c, '(point position)', xin, ly + 15, { size: fs - 1, color: col.sub, halo: false });
          U.label(c, 'pattern in ball = where it reacts', xh, ly + 15, { size: fs - 1, color: col.sub, halo: false });
          U.label(c, '(redness)', xo, ly + 15, { size: fs - 1, color: col.sub, halo: false });
        }
        var s = learnStats(st);
        U.setCanvasLabel(cv, 'Left: a network with 2 inputs, ' + Hn + ' middle ball(s), and 1 answer. Line thickness is connection strength. Right: arrangement “' + TASK_NAME[S.kind] + '” with ' + X1.length + ' red points and ' + X0.length + ' blue points, and the network’s answer map and border. Times learned: ' + s.epoch + ', points colored correctly: ' + s.trainPct + ' %.');
      }
      sync();
      return {
        update: function () { draw(); },
        /* 動きを減らす設定では E.anim が終わった api を返すので，running() で再生中かを確かめる */
        hide: function () { if (player && !player.running()) player = null; if (player) { player.cancel(); player = null; var tg = S.st.epoch; S.running = false; S.msg = 'Stopped partway (learned ' + tg + ' times).'; setBusy(); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：まちがいは，どうやって線に伝わる？
       段階 stage：0 最初，1 信号が流れた，2 答えと比べた，3 まちがいが戻った，4 線を直した
       --------------------------------------------------------------- */
    var STAGES = ['Signal flows', 'Compare', 'Mistake returns', 'Fix the lines'];
    var STAGES_N = ['Flow', 'Compare', 'Return', 'Fix'];
    var MAIN_LABEL = ['▶ Send the signal', '▶ Compare with the correct answer', '▶ Send the mistake back', '▶ Fix the lines', '▶ Send the signal again'];
    function FlowScene(panel) {
      var S = { y: 1, k: 0, stage: 0, t: 1, T: null, prevYhat: null, msg: '' };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function cur() { if (!S.T) S.T = flowCycles(S.y, S.k + 1)[S.k]; return S.T; }

      var bMain = E.mainButton(MAIN_LABEL[0], function () { tries.clear(); next(null); });
      var bAll = E.button('Watch one full round', function () { tries.clear(); playCycle(null); });
      var bReset = E.button('Start over', function () { reset(); });
      var pY = E.choice({
        label: 'Correct answer for this point (its true color)',
        options: [{ value: '1', label: 'Red', sub: 'correct = 1', icon: yIcon(1) }, { value: '0', label: 'Blue', sub: 'correct = 0', icon: yIcon(0) }],
        value: '1',
        onChange: function (v) { stop(); S.y = +v; S.k = 0; S.stage = 0; S.T = null; S.prevYhat = null; S.msg = 'The correct answer changed, so we start over from the starting lines.'; tries.clear(); sync(); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bAll], 'btnrow'));
      ctl.appendChild(pY.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'One full round?',
          look: 'From the starting lines, watch “send the signal → compare → send back → fix” in a row. See which way the answer (redness) moves.',
          run: function (done) { setup(1); playCycle(done); },
          learned: function () { var T = cur(); return 'The correct answer is red (1), but the first answer was ' + round2(T.yhat) + ' and the gap was ' + round2(T.delta2) + '. When the gap came back and the lines were fixed a little, the answer for the same point became ' + round2(T.yhatn) + ', closer to the correct 1.'; } },
        { label: 'If the correct answer is blue?',
          look: 'Set the correct answer for the same point to blue (0) and watch one round. Compare the direction of what comes back and how the lines change with the first one.',
          run: function (done) { setup(0); playCycle(done); },
          learned: function () { var T = cur(); return 'With the correct answer blue (0), the gap becomes ' + signed2(T.delta2) + ', the opposite direction, and every line was fixed in the opposite direction from the red case. The answer moved from ' + round2(T.yhat) + ' to ' + round2(T.yhatn) + ', toward blue.'; } },
        { label: 'Repeat 5 times?',
          look: 'Keep the correct answer red and do one round 5 times in a row. Watch how the answer moves.',
          run: function (done) {
            setup(1);
            var c5 = flowCycles(1, 5), k = 0;
            (function one() { if (k >= 5) { done(); return; } S.prevYhat = k ? c5[k - 1].yhat : null; S.k = k; S.T = c5[k]; S.stage = 0; k++; playCycle(one, true); })();
          },
          learned: function () {
            var c5 = flowCycles(1, 5), seq = [round2(c5[0].yhat)].concat(c5.map(function (T) { return round2(T.yhatn); }));
            return 'The answer went ' + seq.join(' → ') + ', getting closer to the correct 1. The closer it gets, the smaller the gap, so the amount fixed in one round also gets smaller.';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'trace', deriv: DERIV + '#s2-2' }));

      function stop() { if (player) { player.cancel(); player = null; } S.t = 1; setBusy(false); }
      function setup(y) { stop(); S.y = y; pY.set(String(y), true); S.k = 0; S.stage = 0; S.T = null; S.prevYhat = null; S.msg = ''; sync(); draw(); }
      function reset() { stop(); setup(1); tries.clear(); }
      /* 次の段へ（動きつき）．段 4 の後は，直した線で次の 1 回分を始める */
      function next(done, fast) {
        stop();
        if (S.stage === 4) { S.prevYhat = cur().yhat; S.k++; S.T = null; S.stage = 0; }
        S.stage++;
        S.msg = '';
        setBusy(true); sync();
        var ms = fast ? 520 : [0, 1500, 900, 1500, 1300][S.stage];
        S.t = 0;
        player = E.anim(ms, function (t) { S.t = t; draw(); }, function () { player = null; S.t = 1; setBusy(false); sync(); draw(); if (done) done(); });
      }
      /* 1 回分（いまの段から段 4 まで）を続けて */
      function playCycle(done, fast) {
        if (S.stage === 4) { S.prevYhat = cur().yhat; S.k++; S.T = null; S.stage = 0; }
        (function step() { if (S.stage >= 4) { if (done) done(); return; } next(step, fast); })();
      }
      function setBusy(b) { bMain.disabled = !!b; bAll.disabled = !!b; bMain.textContent = MAIN_LABEL[S.stage]; }

      function sync() {
        var T = cur(), st = S.stage;
        E.readout(read, [
          { label: 'Answer (redness)', value: st === 0 ? '—' : (st === 4 ? round2(T.yhat) + ' → ' + round2(T.yhatn) : round2(T.yhat)),
            note: st === 0 ? 'No signal sent yet' : (st === 4 ? 'The answer recomputed for the same point with the fixed lines' : 'Closer to 1 means it answers red; closer to 0, blue') },
          { label: 'Gap from the correct answer', value: st < 2 ? '—' : signed2(T.delta2), note: st < 2 ? 'Appears when the answer is compared with the correct answer (' + (S.y ? 'red = 1' : 'blue = 0') + ')' : (st === 4 ? 'Gap of the answer before fixing. After fixing: ' + signed2(T.yhatn - S.y) : 'gap = answer − correct answer; 0 means a perfect match') },
          { label: 'Times the lines were fixed', value: (S.k + (st === 4 ? 1 : 0)) + '', note: S.msg || ('Current stage: ' + (st === 0 ? 'not started yet' : STAGES[st - 1])) }]);
        bMain.textContent = MAIN_LABEL[S.stage];
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.56, narrow: 0.84, minHeight: 280, maxHeight: 440 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, T = cur(), st = S.stage, t = S.t;
        var fs = narrow ? 10.5 : 11.5;
        /* 段の札（上） */
        var chipY = 14, cw = (W - 12) / 4;
        for (var i = 0; i < 4; i++) {
          var on = st === i + 1, done_ = st > i + 1, x0 = 6 + cw * i;
          c.save(); rr(c, x0 + 2, chipY - 11, cw - 4, 22, 11); c.fillStyle = on ? '#0f4c81' : (done_ ? '#e7eff7' : '#f4f6f9'); c.fill();
          c.lineWidth = 1; c.strokeStyle = on ? '#0f4c81' : '#c9d1da'; c.stroke(); c.restore();
          var lab = '①②③④'[i] + ' ' + (narrow ? STAGES_N[i] : STAGES[i]) + (done_ ? ' ✓' : '');
          U.label(c, lab, x0 + cw / 2, chipY + 1, { size: narrow ? 10.5 : 12, bold: on, color: on ? '#fff' : (done_ ? INK : col.sub), base: 'middle', halo: false });
        }
        /* 配置 */
        var top = 46, bot = H - (narrow ? 40 : 36);
        var gx = W - (narrow ? 44 : 70), xo = W * (narrow ? 0.62 : 0.64), xh = W * 0.38, xi = narrow ? 34 : W * 0.1 + 10;
        var yA = top + (bot - top) * 0.25, yB = top + (bot - top) * 0.75, yO = (top + bot) / 2;
        var pin = [[xi, yA], [xi, yB]], ph = [[xh, yA], [xh, yB]], po = [xo, yO];
        var rN = narrow ? 15 : 20;
        /* 線の太さ：段 4 では古い重みから新しい重みへ */
        var net = T.net, net2 = T.net2, u = st === 4 ? E.ease(t) : 0;
        function wNow(w0, w1) { return w0 + (w1 - w0) * u; }
        function wb(w) { return 1 + (narrow ? 3.6 : 4.5) * Math.min(Math.abs(w), 2.5); }
        var j, k2, edgesIn = [], edgesOut = [];
        for (j = 0; j < 2; j++) for (k2 = 0; k2 < 2; k2++) edgesIn.push({ p0: pin[k2], p1: ph[j], w0: net.W1[j][k2], w1: net2.W1[j][k2], g: T.gW1[j][k2] });
        for (j = 0; j < 2; j++) edgesOut.push({ p0: ph[j], p1: po, w0: net.W2[j], w1: net2.W2[j], g: T.gW2[j] });
        var all = edgesIn.concat(edgesOut);
        if (st === 4) all.forEach(function (e) { edge(c, e.p0, e.p1, e.w0, wb(e.w0), FAINT, 0.55); });
        /* 段 3・4：直す量（オレンジの太さ ∝ |∂L/∂w|）．戻ってきた所まで描く */
        function gOverlay(e, frac) {
          if (frac <= 0) return;
          var x1 = e.p1[0] + (e.p0[0] - e.p1[0]) * frac, y1 = e.p1[1] + (e.p0[1] - e.p1[1]) * frac;
          c.save(); c.strokeStyle = 'rgba(213,94,0,.45)'; c.lineWidth = 2 + Math.min(10, 22 * Math.abs(e.g)); c.lineCap = 'round';
          c.beginPath(); c.moveTo(e.p1[0], e.p1[1]); c.lineTo(x1, y1); c.stroke(); c.restore();
        }
        all.forEach(function (e) { edge(c, e.p0, e.p1, wNow(e.w0, e.w1), wb(wNow(e.w0, e.w1))); });
        if (st === 3) { edgesOut.forEach(function (e) { gOverlay(e, Math.min(1, t * 2)); }); edgesIn.forEach(function (e) { gOverlay(e, Math.max(0, t * 2 - 1)); }); }
        if (st === 4) all.forEach(function (e) { c.save(); c.globalAlpha = 1 - u * 0.8; gOverlay(e, 1); c.restore(); });
        /* 信号（段 1）とまちがい（段 3）の粒 */
        function pulse(e, s, color, back) { if (s <= 0 || s >= 1) return; var a = back ? e.p1 : e.p0, b = back ? e.p0 : e.p1; disc(c, a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, narrow ? 4.5 : 5.5, color, '#fff', 1.4); }
        if (st === 1 && t < 1) { edgesIn.forEach(function (e) { pulse(e, t * 2, col.accent, false); }); edgesOut.forEach(function (e) { pulse(e, t * 2 - 1, col.accent, false); }); }
        if (st === 3 && t < 1) { edgesOut.forEach(function (e) { pulse(e, t * 2, col.orange, true); }); edgesIn.forEach(function (e) { pulse(e, t * 2 - 1, col.orange, true); }); }
        /* 玉 */
        var hidLit = st > 1 || (st === 1 && t >= 0.5), outLit = st > 1 || (st === 1 && t >= 0.98);
        disc(c, pin[0][0], pin[0][1], rN, '#f4f6f9'); disc(c, pin[1][0], pin[1][1], rN, '#f4f6f9');
        U.label(c, '1.0', pin[0][0], pin[0][1] + 1, { size: narrow ? 11 : 13, bold: true, color: INK, base: 'middle', halo: false });
        U.label(c, '0.5', pin[1][0], pin[1][1] + 1, { size: narrow ? 11 : 13, bold: true, color: INK, base: 'middle', halo: false });
        for (j = 0; j < 2; j++) {
          var backLit = (st === 3 && t >= 0.5) || st === 4;
          disc(c, ph[j][0], ph[j][1], rN, hidLit ? '#cfe0f1' : '#f4f6f9', backLit ? col.orange : col.ink, backLit ? 3 : 1.6);
        }
        disc(c, po[0], po[1], rN, outLit ? '#cfe0f1' : '#f4f6f9', (st >= 2) ? col.orange : col.ink, st >= 2 ? 3 : 1.6);
        if (outLit) U.label(c, round2(st === 4 && u > 0.5 ? T.yhatn : T.yhat), po[0], po[1] + 1, { size: narrow ? 10.5 : 12.5, bold: true, color: INK, base: 'middle', halo: false });
        /* 名札 */
        var ly = bot + (narrow ? 16 : 14);
        U.label(c, narrow ? 'Input' : 'Input (point position)', pin[0][0], ly, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, 'Middle balls', ph[0][0], ly, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, 'Answer', po[0], ly, { size: fs, bold: true, color: INK, halo: false });
        /* 正解との比べ：右の目盛（下 ＝ 青 0，上 ＝ 赤 1） */
        var gy0 = top + 8, gy1 = bot - 8, gw = narrow ? 10 : 12;
        for (i = 0; i < 40; i++) { c.fillStyle = soft(1 - i / 39); c.fillRect(gx - gw / 2, gy0 + (gy1 - gy0) * i / 40, gw, (gy1 - gy0) / 40 + 0.8); }
        c.save(); c.strokeStyle = 'rgba(31,35,40,.4)'; c.strokeRect(gx - gw / 2 + 0.5, gy0 + 0.5, gw - 1, gy1 - gy0 - 1); c.restore();
        function GY(v) { return gy1 - v * (gy1 - gy0); }
        U.label(c, 'red 1', gx, gy0 - 8, { size: fs, bold: true, color: col.red, halo: false });
        U.label(c, 'blue 0', gx, gy1 + 11, { size: fs, bold: true, color: col.accent, halo: false });
        var L = U.labeler(c, [0, 30, W, H]);
        L.block(gx - gw / 2 - 2, gy0, gx + gw / 2 + 2, gy1);
        if (st >= 2) {
          U.marker(c, gx + gw / 2 + 8, GY(S.y), 'diamond', 13, ANS, true);
          L.add('goal', gx + gw / 2 + 4, GY(S.y) + (S.y ? 16 : -16), { size: fs, bold: true, color: ANS, align: 'left', dy: [0] });
        }
        if (S.prevYhat !== null && st >= 1 && st < 4) {
          c.save(); c.globalAlpha = 0.6; U.marker(c, gx - gw / 2 - 9, GY(S.prevYhat), 'triangle', 11, FAINT, false); c.restore();
          L.add('previous', gx - gw / 2 - 18, GY(S.prevYhat), { size: fs - 0.5, color: '#6b7480', align: 'right', dy: [0, 14, -14, 28] });
        }
        if (outLit) {
          var ya = st === 4 ? T.yhat + (T.yhatn - T.yhat) * u : T.yhat;
          if (st === 4) {
            c.save(); c.globalAlpha = 0.6; U.marker(c, gx - gw / 2 - 9, GY(T.yhat), 'triangle', 11, FAINT, false); c.restore();
            if (u > 0.5) L.add('was ' + round2(T.yhat), gx - gw / 2 - 18, GY(T.yhat), { size: fs - 0.5, color: '#6b7480', align: 'right', dy: [0, 14, -14, 28] });
          }
          c.save(); c.translate(gx - gw / 2 - 9, GY(ya)); c.rotate(Math.PI / 2); U.marker(c, 0, 0, 'triangle', 13, col.accent, true); c.restore();
          L.add('ans ' + round2(ya), gx - gw / 2 - 18, GY(ya), { size: fs, bold: true, color: col.accent, align: 'right', dy: [0, -14, 14] });
          /* 信号の向きの線（答えの玉 → 目盛） */
          c.save(); c.strokeStyle = 'rgba(15,76,129,.35)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(po[0] + rN, po[1]); c.lineTo(gx - gw / 2 - 16, GY(ya)); c.stroke(); c.restore();
        }
        if (st === 2 || st === 3) {
          /* ずれの矢印（答え → 正解） */
          var a0 = GY(T.yhat), a1 = GY(S.y), uu = st === 2 ? E.ease(t) : 1;
          U.arrow(c, gx + gw / 2 + 4, a0, gx + gw / 2 + 4, a0 + (a1 - a0) * uu, col.orange, 2.6, 8);
          if (uu > 0.6) L.add('gap ' + signed2(T.delta2), gx + gw / 2 - 2, (a0 + a1) / 2, { size: fs + 0.5, bold: true, color: col.orange, align: 'right', dy: [0, -14, 14, -28, 28] });
        }
        /* 段 4：どの線が太く（強く）なり，どの線が細く（弱く）なったか */
        if (st === 4 && u > 0.35) {
          var LT = U.labeler(c, [0, 30, gx - gw - 20, H]);
          [pin[0], pin[1], ph[0], ph[1], po].forEach(function (p) { LT.block(p[0] - rN, p[1] - rN, p[0] + rN, p[1] + rN); });
          all.forEach(function (e, n) {
            var f = n < 4 ? 0.7 : 0.45, tx = e.p0[0] + (e.p1[0] - e.p0[0]) * f, ty = e.p0[1] + (e.p1[1] - e.p0[1]) * f;
            var up = Math.abs(e.w1) > Math.abs(e.w0);
            c.save(); c.globalAlpha = Math.min(1, (u - 0.35) / 0.4);
            LT.add(up ? 'thicker' : 'thinner', tx, ty - 10, { size: fs, bold: true, color: up ? col.green : '#6b7480', dy: [0, -12, 12, -24, 24] });
            c.restore();
          });
        }
        /* 読み方（下の行・上の行） */
        var key = st === 3 || st === 4 ? 'orange thickness = how much that line is fixed' : (narrow ? 'thickness = connection strength' : 'line thickness = connection strength (dotted = minus)');
        U.label(c, key, 8, top - 2, { size: fs, color: st >= 3 ? col.orange : col.sub, bold: st >= 3, align: 'left', halo: false });
        if (st === 4 && !narrow) U.label(c, 'gray = lines before fixing', 8, top + 14, { size: fs, color: col.sub, align: 'left', halo: false });
        U.setCanvasLabel(cv, 'One point with inputs 1.0 and 0.5, and a network with 2 middle balls and 1 answer. The correct answer is ' + (S.y ? 'red (1)' : 'blue (0)') + '. Stage: ' + (st ? STAGES[st - 1] : 'start') + '. ' +
          (st >= 1 ? 'Answer ' + round2(T.yhat) + '. ' : '') + (st >= 2 ? 'Gap ' + signed2(T.delta2) + '. ' : '') + (st === 4 ? 'Answer after fixing the lines ' + round2(T.yhatn) + '.' : ''));
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player && !player.running()) player = null; if (player) { player.cancel(); player = null; S.t = 1; setBusy(false); sync(); } },
        state: S
      };
    }

    U.defineScenes({ learn: LearnScene, flow: FlowScene });
  };

  return X;
});
