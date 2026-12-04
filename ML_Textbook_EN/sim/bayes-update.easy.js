/* =====================================================================
   bayes-update.easy.js — ベイズ更新シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./bayes-update.easy.js')
           計算の本体は bayes-update.model.js（betaSummary，gaussPosterior，drawBernoulli，drawGauss）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A coin ：このコインは表が出やすい？（Beta–Bernoulli．くわしい表示の ① beta に対応）
     B scale：何度も量ると，本当の重さに近づく？（Gauss 分布の平均，ノイズの分散は既知．くわしい表示の ② gauss に対応）
   読む順：lib/mlcore.js → lib/mlui.js → bayes-update.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./bayes-update.model.js') : root.MLModels.BayesUpdate;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.BayesUpdateEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                                   /* くわしい表示の既定の seed と同じ */
  /* A：コイン．本当の表の出やすさ μ（隠しておき，「答え合わせ」で見せる）．コイン k の乱数の seed は SEED + k．
     コイン 1（k = 0）は，くわしい表示の既定（真の μ = 0.70，seed 20261112）と同じ列になる */
  var COINS = [0.70, 0.35, 0.55, 0.85, 0.20, 0.50];
  /* 最初の思い込み（事前分布 Beta(a, b)）．くわしい表示の型「一様 Beta(1,1)」「弱い Beta(2,2)」「強い Beta(20,20)」と同じ */
  var PRIORS = { none: { a: 1, b: 1 }, weak: { a: 2, b: 2 }, strong: { a: 20, b: 20 } };
  var LEVEL = 0.95;

  function coinRng(k) { return C.rng(SEED + k); }
  /* コイン k を n 回投げた結果（1＝表，0＝裏）．1 回ずつ投げても同じ列（同じ乱数の続き）になる */
  function coinTosses(k, n) { return M.drawBernoulli(coinRng(k), COINS[k], n); }
  /* 予想の山（事後分布）のまとめ：表の回数・裏の回数，Beta(a+m, b+l)，予想（事後平均＝次に表が出る確率），95 % の範囲，頂上（MAP） */
  function coinState(prior, obs) {
    var p = PRIORS[prior], c = M.countObs(obs), s = M.betaSummary(p.a, p.b, c.m, c.l, LEVEL);
    return { heads: c.m, tails: c.l, N: c.N, a: s.aN, b: s.bN, mean: s.mean, lo: s.ci[0], hi: s.ci[1], width: s.ci[1] - s.ci[0], peak: s.map };
  }
  /* 山の形：Beta(a, b) の密度を [0, 1] の n 点で（端で発散するときは null） */
  function betaCurve(a, b, n) {
    var D = C.dist.beta({ a: a, b: b }), x = C.linspace(0, 1, n || 301);
    return { x: x, y: x.map(function (u) { var v = D.pdf(u); return isFinite(v) ? v : null; }) };
  }

  /* B：りんごの重さ．計算は無次元の量 μ（くわしい表示の ② と同じ）で行い，画面では g に直す：重さ (g) = 300 + 10 × μ．
     事前分布は μ0 = 0，σ0 = 2（＝「だいたい 300 g．1 標準偏差で 20 g」）．はかりのふらつき σ は 0.5，1，2（＝ 5，10，20 g）．
     りんご k の本当の重さ μ_真 と乱数の seed（SEED + k）．りんご 1 は，くわしい表示の既定（真の μ = 1.5，seed 20261112）と同じ列 */
  var G0 = 300, GS = 10;
  var APPLES = [1.5, -0.8, 0.6, 2.4, -1.9];
  var SCALES = { fine: 0.5, normal: 1, rough: 2 };
  var PRIOR_G = { mu0: 0, sigma0: 2 };
  function toGram(v) { return G0 + GS * v; }
  function appleRng(k) { return C.rng(SEED + k); }
  function readings(k, scale, n) { return M.drawGauss(appleRng(k), APPLES[k], SCALES[scale], n); }
  /* 重さの予想のまとめ（g）：予想（事後の平均），その 95 % の幅（±），次の表示の 95 % の幅（±．予測分布） */
  function scaleState(scale, xs) {
    var p = M.gaussPosterior(PRIOR_G.mu0, PRIOR_G.sigma0, SCALES[scale], xs, LEVEL);
    return {
      N: p.N, est: toGram(p.muN), sd: GS * p.sigmaN, half: GS * (p.ci[1] - p.muN), lo: toGram(p.ci[0]), hi: toGram(p.ci[1]),
      nextHalf: GS * (p.predInt[1] - p.muN), nextLo: toGram(p.predInt[0]), nextHi: toGram(p.predInt[1]),
      noise: GS * SCALES[scale], mean: p.N ? toGram(p.xbar) : null, raw: p
    };
  }
  /* 山の形（g の軸）：Gauss 分布 𝒩(m, s²) の密度を [lo, hi] の n 点で */
  function gaussCurve(m, s, lo, hi, n) {
    var x = C.linspace(lo, hi, n || 401);
    return { x: x, y: x.map(function (u) { return C.normPdf(u, m, s); }) };
  }
  /* 点の積み上げ（記録の帯）：px の位置を幅 d の区間に分け，同じ区間の何個目かを返す */
  function stack(px, d) {
    var cnt = {}, out = [];
    for (var i = 0; i < px.length; i++) { var k = Math.floor(px[i] / d); cnt[k] = (cnt[k] || 0) + 1; out.push({ bin: k, level: cnt[k] - 1 }); }
    return out;
  }
  /* 表示の数の丸め（2〜3 桁）：0.62 → "0.62"，313.84 → "314"，4.43 → "4.4" */
  function round2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function gramText(v) { return Math.abs(v) >= 10 ? String(Math.round(v)) : (Math.round(v * 10) / 10).toFixed(1); }

  var X = {
    SEED: SEED, COINS: COINS, PRIORS: PRIORS, LEVEL: LEVEL, G0: G0, GS: GS, APPLES: APPLES, SCALES: SCALES, PRIOR_G: PRIOR_G,
    coinRng: coinRng, coinTosses: coinTosses, coinState: coinState, betaCurve: betaCurve,
    toGram: toGram, appleRng: appleRng, readings: readings, scaleState: scaleState, gaussCurve: gaussCurve, stack: stack,
    round2: round2, gramText: gramText
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors, mn = U.mn;
    var DERIV = 'bayes-update-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', ANS = col.purple;

    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    /* 小さな山の絵（札の飾り）．Beta(a, b) を 64×30 の SVG で */
    function priorIcon(a, b) {
      var cv = betaCurve(a, b, 33), ym = 0; cv.y.forEach(function (v) { ym = Math.max(ym, v || 0); });
      var top = Math.max(ym, 1.6);
      var pts = cv.x.map(function (u, i) { return (2 + u * 60).toFixed(1) + ',' + (28 - (cv.y[i] || 0) / top * 24).toFixed(1); }).join(' ');
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pts + '" fill="none" stroke="#0f4c81" stroke-width="2"/></svg>';
    }
    function scaleIcon(s) {
      var pts = []; for (var i = 0; i <= 32; i++) { var u = -3 + 6 * i / 32; pts.push((2 + i / 32 * 60).toFixed(1) + ',' + (28 - 24 * Math.exp(-0.5 * u * u / (s * s))).toFixed(1)); }
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="#d55e00" stroke-width="2"/></svg>';
    }

    /* ---------------------------------------------------------------
       A：このコインは表が出やすい？
       --------------------------------------------------------------- */
    function CoinScene(panel) {
      var S = { prior: 'none', coin: 0, rng: coinRng(0), obs: [], prev: null, reveal: false, drop: -1, dropT: 1, fade: 1 };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function busy() { return !!(player && player.running()); }   /* 動きを減らす設定では E.anim が done() の後に戻るので，終わった再生が残る */
      /* 再生を途中で止めたときは，引いてある結果を全部記録に足す（乱数だけ先へ進んで記録が切れないように） */
      function stopPlayer() { if (player) { player.cancel(); player = null; } if (S.rest) { var r = S.rest; S.rest = null; r(); } S.drop = -1; S.dropT = 1; S.fade = 1; setBusy(false); }

      var bToss = E.mainButton('▶ Toss the coin', function () { tries.clear(); toss(1); });
      var bTen = E.button('Toss 10 times at once', function () { tries.clear(); toss(10); });
      var bAns = E.button('Check the answer', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bNew = E.button('Switch to another coin', function () { stopPlayer(); S.coin = (S.coin + 1) % COINS.length; S.rng = coinRng(S.coin); S.obs = []; S.prev = null; S.reveal = false; tries.clear(); sync(); draw(); });
      var bReset = E.button('Start over', function () { reset(); });
      var pick = E.choice({
        label: 'Starting belief (your guess before tossing)',
        options: [
          { value: 'none', label: 'Know nothing', sub: 'Every value equally likely', icon: priorIcon(1, 1) },
          { value: 'weak', label: 'Probably fair', sub: 'A loose belief', icon: priorIcon(2, 2) },
          { value: 'strong', label: 'Surely fair', sub: 'A firm belief', icon: priorIcon(20, 20) }],
        value: S.prior,
        onChange: function (v) { stopPlayer(); tries.clear(); S.prev = curState(); S.prior = v; S.fade = 0; animFade(null); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bToss);
      ctl.appendChild(U.buttonRow([bTen, bAns], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'Three heads in a row?',
          look: 'Starting from “Know nothing,” we make three heads in a row. Watch where the top of the hill and the “Guess” number end up.',
          run: function (done) { setup('none', []); play([1, 1, 1], 380, done, 0); },
          learned: function () { var s = curState(); return 'Even after three heads in a row, the guess (▲) is not “only heads (1)” but about ' + round2(s.mean) + '. The top of the hill is at the right end, but ▲ is where the hill balances left and right, so the part of the hill spread out to the left pulls it to the left of the top. The hill is still wide, and any value in the range ' + round2(s.lo) + '–' + round2(s.hi) + ' is possible. Three tosses are not enough to be sure.'; } },
        { label: 'What if the belief is strong?',
          look: 'Choose “Surely fair” and toss 30 times. See that the hill hardly moves away from 0.5.',
          run: function (done) { setup('strong', []); var l = draw30(); play(l, 90, done, l.length); },
          learned: function () { var s = curState(), t = coinState('none', S.obs); return 'With the same ' + s.N + ' tosses (' + s.heads + ' heads), starting from “Surely fair” keeps the guess at about ' + round2(s.mean) + ' (with “Know nothing” it would be about ' + round2(t.mean) + '). The stronger the starting belief, the less the guess moves when you see data.'; } },
        { label: 'What if we toss many times?',
          look: 'Starting from “Know nothing,” toss 200 times. See how the width of the hill changes, and whether the difference in starting belief remains.',
          run: function (done) { setup('none', []); var l = draw200(); play(l, 0, done, l.length); },
          learned: function () { var s = curState(), t = coinState('strong', S.obs); return S.obs.length + ' tosses make the hill narrow: the likely range has shrunk to ' + round2(s.lo) + '–' + round2(s.hi) + ' (width ' + round2(s.width) + '). Even starting from “Surely fair,” the guess is about ' + round2(t.mean) + ', close to the ' + round2(s.mean) + ' of “Know nothing.” As the data grow, the difference in starting belief becomes small. Use “Check the answer” to see whether the true chance of heads is inside the range.'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'beta', deriv: DERIV + '#s2-1' }));

      function draw30() { var r = coinRng(S.coin); return M.drawBernoulli(r, COINS[S.coin], 30); }
      function draw200() { var r = coinRng(S.coin); return M.drawBernoulli(r, COINS[S.coin], 200); }
      /* やってみよう：コインはそのまま，データを消して思い込みを選び直す（乱数は最初から） */
      function setup(prior, obs) { stopPlayer(); S.prior = prior; pick.set(prior, true); S.rng = coinRng(S.coin); S.obs = obs.slice(); S.prev = null; S.reveal = false; sync(); draw(); }
      function reset() { stopPlayer(); S.prior = 'none'; pick.set('none', true); S.coin = 0; S.rng = coinRng(0); S.obs = []; S.prev = null; S.reveal = false; tries.clear(); sync(); draw(); }
      function curState() { return coinState(S.prior, S.obs); }
      function room() { return M.LIMITS.maxObsBeta - S.obs.length; }
      function toss(n) {
        stopPlayer();
        n = Math.min(n, room());
        if (n <= 0) { sync('You can toss up to ' + M.LIMITS.maxObsBeta + ' times. Use “Start over” to begin again.'); return; }
        play(M.drawBernoulli(S.rng, COINS[S.coin], n), n === 1 ? 520 : 110, null, 0);
      }
      /* 結果の列 list を 1 つずつ足して見せる．per：1 つあたりの時間（ms．0 なら 1 コマに何個も足して約 1.6 秒で）．
         skip：S.rng を進める回数（やってみようで新しい乱数から引いた分だけ進め，あとで投げる「続き」をそろえる） */
      function play(list, per, done, skip) {
        for (var i = 0; i < (skip || 0); i++) S.rng.uniform();
        S.prev = curState();
        setBusy(true);
        if (U.reducedMotion()) { S.obs = S.obs.concat(list); S.fade = 1; finish(done); return; }
        var k = 0;
        S.rest = function () { while (k < list.length) { S.obs.push(list[k]); k++; } };
        if (per > 0) {
          (function next() {
            if (k >= list.length) { finish(done); return; }
            S.obs.push(list[k]); k++; S.drop = S.obs.length - 1;
            player = E.anim(per, function (t) { S.dropT = Math.min(1, t * 1.6); S.fade = Math.max(0, Math.min(1, t * 1.6 - 0.6)); draw(); }, function () { player = null; S.drop = -1; next(); });
          })();
        } else {
          player = E.anim(1600, function (t) {
            var want = Math.round(t * list.length);
            while (k < want) { S.obs.push(list[k]); k++; }
            S.fade = 1; draw();
          }, function () { player = null; while (k < list.length) { S.obs.push(list[k]); k++; } finish(done); });
        }
      }
      function finish(done) { S.rest = null; S.drop = -1; S.dropT = 1; S.fade = 1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { [bToss, bTen].forEach(function (x) { x.disabled = b || room() <= 0; }); }
      function animFade(done) { player = E.anim(420, function (t) { S.fade = t; draw(); }, function () { player = null; S.fade = 1; sync(); draw(); if (done) done(); }); }

      function sync(msg) {
        var s = curState();
        E.readout(read, [
          { label: 'Guess: chance of heads on the next toss', value: round2(s.mean) + ' <small>or so</small>', note: 'Position of ▲. If you cut the hill out of cardboard, this is where it balances left and right (not always the top)' },
          { label: 'Likely range (95 %)', value: round2(s.lo) + '–' + round2(s.hi), note: s.N ? '' : 'No tosses yet, so this is still the starting belief' },
          { label: 'Number of tosses', value: s.N + '', note: 'Heads ' + s.heads + ' · tails ' + s.tails + (msg ? '. ' + msg : '') }]);
        bAns.textContent = S.reveal ? 'Hide the answer' : 'Check the answer';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        setBusy(busy());
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.6, narrow: 0.78, minHeight: 280, maxHeight: 470 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, s = curState();
        /* --- コインの列（上） --- */
        var r = narrow ? 9 : 11, rowY = 12 + r;
        var lab = 'Coin ' + (S.coin + 1) + ' results';
        U.label(c, lab, 14, rowY, { size: narrow ? 11 : 12.5, bold: true, color: INK, align: 'left', base: 'middle', halo: false });
        var x0 = 14 + U.textWidth(c, lab, narrow ? 11 : 12.5, true) + 10;
        var cntTxt = 'Heads ' + s.heads + ' · tails ' + s.tails;
        var cntW = U.textWidth(c, cntTxt, narrow ? 11 : 12.5, true);
        U.label(c, cntTxt, W - 14, rowY, { size: narrow ? 11 : 12.5, bold: true, color: col.accent, align: 'right', base: 'middle', halo: false });
        var K = Math.max(3, Math.floor((W - 14 - cntW - 10 - x0) / (2 * r + 4)));
        var n = S.obs.length, start = Math.max(0, n - K), xc = x0 + r;
        if (start > 0) { U.label(c, '…', xc, rowY, { size: 14, color: col.sub, base: 'middle', halo: false }); xc += 2 * r + 4; start++; }
        if (!n) U.label(c, 'No tosses yet', x0, rowY, { size: narrow ? 11 : 12, color: col.sub, align: 'left', base: 'middle', halo: false });
        for (var i = start; i < n; i++) {
          var y = rowY, sx = 1;
          if (i === S.drop && S.dropT < 1) { var t = S.dropT; y = rowY - (1 - t) * (rowY + r + 4) * 1.4; sx = Math.abs(Math.cos(t * Math.PI * 3)); y = Math.min(y, rowY); }
          coin(c, xc, y, r, S.obs[i], sx);
          xc += 2 * r + 4;
        }
        /* --- 予想の山 --- */
        var box = [16, rowY + r + (narrow ? 34 : 30), W - 16, H - (narrow ? 62 : 58)];
        var cur = betaCurve(s.a, s.b), prev = (S.prev && (S.prev.a !== s.a || S.prev.b !== s.b)) ? betaCurve(S.prev.a, S.prev.b) : null;
        var ymax = 0; cur.y.forEach(function (v) { if (v !== null) ymax = Math.max(ymax, v); });
        if (prev) prev.y.forEach(function (v) { if (v !== null) ymax = Math.max(ymax, v); });
        ymax = Math.max(1.6, ymax * 1.18);
        var X0 = box[0], X1 = box[2], Y0 = box[1], Y1 = box[3];
        var PX = function (u) { return X0 + u * (X1 - X0); }, PY = function (v) { return Y1 - v / ymax * (Y1 - Y0); };
        /* 軸と言葉の目盛 */
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, Y1 + 0.5); c.lineTo(X1, Y1 + 0.5); c.stroke();
        [0, 0.25, 0.5, 0.75, 1].forEach(function (u) { c.beginPath(); c.moveTo(PX(u), Y1); c.lineTo(PX(u), Y1 + 5); c.stroke(); });
        c.restore();
        [0, 0.25, 0.5, 0.75, 1].forEach(function (u) { U.label(c, String(u), PX(u), Y1 + 14, { size: 10.5, color: col.sub, align: u === 0 ? 'left' : u === 1 ? 'right' : 'center', halo: false }); });
        var wsz = narrow ? 10.5 : 11.5;
        U.label(c, 'Only tails', X0, Y1 + 31, { size: wsz, color: INK, align: 'left', halo: false });
        U.label(c, 'Fifty-fifty', PX(0.5), Y1 + 31, { size: wsz, color: INK, align: 'center', halo: false });
        U.label(c, 'Only heads', X1, Y1 + 31, { size: wsz, color: INK, align: 'right', halo: false });
        U.label(c, 'Horizontal axis: chance of heads', PX(0.5), Y1 + (narrow ? 50 : 48), { size: wsz, bold: true, color: col.sub, align: 'center', halo: false });
        /* 1 つ前の山（薄く） */
        if (prev) {
          c.save(); c.globalAlpha = 0.9; curveLine(c, prev, PX, PY, FAINT, 2, [6, 4]); c.restore();
        }
        /* いまの山：95 % の範囲を塗り，線を描く（切り替えのときは濃さを上げていく） */
        c.save(); c.globalAlpha = prev ? Math.max(0.15, S.fade) : 1;
        var Dq = C.dist.beta({ a: s.a, b: s.b });
        c.beginPath(); c.moveTo(PX(s.lo), Y1);
        C.linspace(s.lo, s.hi, 160).forEach(function (u) { c.lineTo(PX(u), PY(Dq.pdf(u))); });
        c.lineTo(PX(s.hi), Y1); c.closePath();
        c.fillStyle = 'rgba(15,76,129,.18)'; c.fill();
        curveLine(c, cur, PX, PY, col.accent, 3, []);
        c.restore();
        var L = U.labeler(c, [0, 0, W, H]);
        L.block(X0, Y1 - 2, X1, H);
        /* 本当の出やすさ（答え合わせ） */
        var mu = COINS[S.coin];
        if (S.reveal) {
          c.save(); c.strokeStyle = ANS; c.lineWidth = 2; c.setLineDash([9, 3, 2, 3]); c.beginPath(); c.moveTo(PX(mu), Y0 - 6); c.lineTo(PX(mu), Y1); c.stroke(); c.restore();
          L.add('True chance ' + round2(mu), PX(mu) + 5, Y0 + 2, { color: ANS, size: 12, bold: true, align: 'left', dy: [0, 14, 28] });
          L.block(PX(mu) - 3, Y0 + 12, PX(mu) + 3, Y1);
        }
        /* 予想（事後平均）：横軸の上の ▲ */
        U.marker(c, PX(s.mean), Y1 - 7, 'triangle', 13, col.orange, true);
        L.add('Guess ' + round2(s.mean), PX(s.mean), Y1 - 22, { color: col.orange, size: 12.5, bold: true });
        /* 山の名札 */
        var kq = 0; cur.y.forEach(function (v, i) { if (v !== null && (cur.y[kq] === null || v > cur.y[kq])) kq = i; });
        var curName = s.N ? 'Current guess hill' : 'Starting belief (no tosses yet)';
        L.add(curName, Math.min(Math.max(PX(cur.x[kq]), X0 + 60), X1 - 60), PY(cur.y[kq]) - 12, { color: col.accent, size: 12.5, bold: true });
        if (prev) {
          var kp = 0; prev.y.forEach(function (v, i) { if (v !== null && (prev.y[kp] === null || v > prev.y[kp])) kp = i; });
          L.add('Previous hill', Math.min(Math.max(PX(prev.x[kp]), X0 + 40), X1 - 40), PY(prev.y[kp]) - 10, { color: '#6b7480', size: 11.5 });
        }
        L.add('Shaded: likely range (95 %)', PX((s.lo + s.hi) / 2), PY(ymax * 0.06) - 4, { color: col.accent, size: 11, dy: [0, -14, -28, 14] });
        /* 山の読み方（2 行．山と反対の側に） */
        var keyLeft = s.mean > 0.5, kx = keyLeft ? X0 + 4 : X1 - 4, al = keyLeft ? 'left' : 'right';
        L.add('Higher part = more likely value', kx, Y0 + 4, { size: narrow ? 10.5 : 11.5, color: INK, align: al, dy: [0, 10, 20] });
        L.add('Narrower hill = more confident', kx, Y0 + 20, { size: narrow ? 10.5 : 11.5, color: INK, align: al, dy: [0, 10, 20] });
        L.add('▲ Guess = where the hill balances', kx, Y0 + 36, { size: narrow ? 10.5 : 11.5, color: col.orange, align: al, dy: [0, 10, 20] });
        U.setCanvasLabel(cv, 'Coin ' + (S.coin + 1) + '. Tosses: ' + s.N + ' (heads ' + s.heads + ', tails ' + s.tails + '). The guess hill for the chance of heads lies between ' + round2(s.lo) + ' and ' + round2(s.hi) + ', and the guess is ' + round2(s.mean) + '.' + (S.reveal ? ' The true chance of heads is ' + round2(mu) + '.' : ''));
      }
      function curveLine(c, cvr, PX, PY, color, w, dash) {
        c.save(); c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash); c.lineJoin = 'round'; c.beginPath();
        var on = false; cvr.x.forEach(function (u, i) { var v = cvr.y[i]; if (v === null) { on = false; return; } if (!on) { c.moveTo(PX(u), PY(v)); on = true; } else c.lineTo(PX(u), PY(v)); });
        c.stroke(); c.restore();
      }
      function coin(c, x, y, r, head, sx) {
        c.save(); c.translate(x, y); c.scale(Math.max(0.08, sx), 1);
        c.beginPath(); c.arc(0, 0, r, 0, 2 * Math.PI);
        c.fillStyle = head ? col.accent : '#fff'; c.fill();
        c.lineWidth = 1.6; c.strokeStyle = head ? col.accent : '#5c6670'; c.stroke();
        if (sx > 0.5) { c.fillStyle = head ? '#fff' : INK; c.font = 'bold ' + Math.round(r * 1.15) + 'px ' + U.font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(head ? 'H' : 'T', 0, 1); }
        c.restore();
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { stopPlayer(); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：何度も量ると，本当の重さに近づく？
       --------------------------------------------------------------- */
    function ScaleScene(panel) {
      var S = { scale: 'normal', apple: 0, rng: appleRng(0), xs: [], prev: null, reveal: false, showNext: false, fly: -1, flyT: 1, fade: 1, display: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function busy() { return !!(player && player.running()); }
      var bMeas = E.mainButton('▶ Weigh it on the scale', function () { tries.clear(); measure(1); });
      var bTen = E.button('Weigh 10 times at once', function () { tries.clear(); measure(10); });
      var bNext = E.button('Range of the next reading', function () { S.showNext = !S.showNext; sync(); draw(); });
      var bAns = E.button('Check the answer', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bNew = E.button('Switch to another apple', function () { stop(); S.apple = (S.apple + 1) % APPLES.length; S.rng = appleRng(S.apple); S.xs = []; S.prev = null; S.reveal = false; S.display = null; tries.clear(); sync(); draw(); });
      var bReset = E.button('Start over', function () { reset(); });
      var pick = E.choice({
        label: 'Type of scale (how much the reading wobbles)',
        options: [
          { value: 'fine', label: 'Small wobble', sub: 'about 5 g', icon: scaleIcon(0.5) },
          { value: 'normal', label: 'Normal', sub: 'about 10 g', icon: scaleIcon(1) },
          { value: 'rough', label: 'Large wobble', sub: 'about 20 g', icon: scaleIcon(2) }],
        value: S.scale,
        onChange: function (v) { stop(); tries.clear(); S.scale = v; S.rng = appleRng(S.apple); S.xs = []; S.prev = null; S.display = null; sync('You changed the scale, so the record is cleared and the weighing starts again.'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMeas);
      ctl.appendChild(U.buttonRow([bTen, bAns], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNext, bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'Weigh just once?',
          look: 'Clear the record and weigh just once. Look at how wide the guess hill is.',
          run: function (done) { setup(); S.showNext = false; play(take(1), 700, done); },
          learned: function () { var s = cur(); return 'The first reading was ' + gramText(X.toGram(S.xs[0])) + ' g. The guess for the weight is about ' + gramText(s.est) + ' g, but the width is as large as ±' + gramText(s.half) + ' g. With only one weighing, you cannot tell the wobble of the scale from the true weight.'; } },
        { label: 'Weigh 20 times?',
          look: 'Clear the record and weigh 20 times. Compare the spread of the dots with the width of the hill.',
          run: function (done) { setup(); S.showNext = false; play(take(20), 110, done); },
          learned: function () { var s = cur(), one = scaleState(S.scale, S.xs.slice(0, 1)); return 'After 20 weighings, the dots of the readings are still scattered by about ' + gramText(s.noise) + ' g, but the width of the weight guess has shrunk to ±' + gramText(s.half) + ' g (it was ±' + gramText(one.half) + ' g after one weighing). The more times you weigh, the surer your idea of the true weight becomes.'; } },
        { label: 'What will the next reading be?',
          look: 'After 20 weighings, compare the range where “the next single reading” is likely to fall (hatched) with the width of the weight guess.',
          run: function (done) { setup(); play(take(20), 0, function () { S.showNext = true; sync(); draw(); done(); }); },
          learned: function () { var s = cur(); return 'Even though the width of the weight guess has shrunk to ±' + gramText(s.half) + ' g, the next single reading is expected to fall within about ±' + gramText(s.nextHalf) + ' g. The wobble of the scale does not get smaller however many times you weigh. Weighing can only reduce the part that comes from “not knowing the true weight.”'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'gauss', deriv: DERIV + '#s2-2' }));

      function cur() { return scaleState(S.scale, S.xs); }
      /* 再生を途中で止めたときは，量ってある値を全部記録に足す（乱数だけ先へ進んで記録が切れないように） */
      function stop() { if (player) { player.cancel(); player = null; } if (S.rest) { var r = S.rest; S.rest = null; r(); } S.fly = -1; S.flyT = 1; S.fade = 1; setBusy(false); }
      function setup() { stop(); S.rng = appleRng(S.apple); S.xs = []; S.prev = null; S.reveal = false; S.display = null; sync(); draw(); }
      function reset() { stop(); S.scale = 'normal'; pick.set('normal', true); S.apple = 0; S.rng = appleRng(0); S.xs = []; S.prev = null; S.reveal = false; S.showNext = false; S.display = null; tries.clear(); sync(); draw(); }
      function take(n) { n = Math.min(n, M.LIMITS.maxObsGauss - S.xs.length); return n > 0 ? M.drawGauss(S.rng, APPLES[S.apple], SCALES[S.scale], n) : []; }
      function measure(n) {
        stop();
        var list = take(n);
        if (!list.length) { sync('You can weigh up to ' + M.LIMITS.maxObsGauss + ' times. Use “Start over” to begin again.'); return; }
        play(list, n === 1 ? 900 : 120);
      }
      /* 量った値の列 list（計算の単位）を 1 つずつ記録に足して見せる．per：1 つあたりの時間（ms．0 なら約 1.4 秒でまとめて） */
      function play(list, per, done) {
        S.prev = cur(); setBusy(true);
        if (!list.length) { finish(done); return; }
        if (U.reducedMotion()) { S.xs = S.xs.concat(list); S.display = list[list.length - 1]; finish(done); return; }
        var k = 0, held = null;   /* held：はかりに載せたが，まだ記録に足していない値 */
        S.rest = function () { if (held !== null) { S.xs.push(held); held = null; } while (k < list.length) { S.xs.push(list[k]); k++; } S.display = list[list.length - 1]; };
        if (per > 0) {
          (function next() {
            if (k >= list.length) { finish(done); return; }
            var v = list[k]; k++; held = v;
            var big = per >= 500;
            player = E.anim(per, function (t) {
              /* 表示がふらついてから止まる（はかりの絵だけの動き）→ 点が記録の帯へ落ちる → 山が描き変わる */
              var a = big ? Math.max(0, 1 - t / 0.45) : 0;
              S.display = v + a * 0.9 * Math.sin(t * 40);
              if (big && t < 0.45) { S.fly = -1; } else { if (S.fly < 0) { S.xs.push(v); held = null; S.fly = S.xs.length - 1; } S.flyT = big ? (t - 0.45) / 0.3 : t * 1.5; S.fade = big ? (t - 0.7) / 0.3 : t; }
              S.flyT = Math.max(0, Math.min(1, S.flyT)); S.fade = Math.max(0, Math.min(1, S.fade));
              draw();
            }, function () { player = null; if (S.fly < 0) S.xs.push(v); held = null; S.fly = -1; S.display = v; next(); });
          })();
        } else {
          player = E.anim(1400, function (t) { var want = Math.round(t * list.length); while (k < want) { S.xs.push(list[k]); k++; } S.display = S.xs.length ? S.xs[S.xs.length - 1] : null; S.fade = 1; draw(); },
            function () { player = null; while (k < list.length) { S.xs.push(list[k]); k++; } S.display = list[list.length - 1]; finish(done); });
        }
      }
      function finish(done) { S.rest = null; S.fly = -1; S.flyT = 1; S.fade = 1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { [bMeas, bTen].forEach(function (x) { x.disabled = b || S.xs.length >= M.LIMITS.maxObsGauss; }); }

      function sync(msg) {
        var s = cur();
        E.readout(read, [
          { label: 'Guess of the apple’s weight', value: gramText(s.est) + ' g <small>or so</small>', note: s.N ? '' : 'Belief before weighing: a typical apple is about 300 g' },
          { label: 'Width of the guess (95 %)', value: '±' + gramText(s.half) + ' g', note: gramText(s.lo) + '–' + gramText(s.hi) + ' g, somewhere in this range' },
          S.showNext ? { label: 'Width of the next reading (95 %)', value: '±' + gramText(s.nextHalf) + ' g', note: 'Number of weighings: ' + s.N + '' + (msg ? '. ' + msg : '') }
                     : { label: 'Number of weighings', value: s.N + '', note: msg || '' }]);
        bAns.textContent = S.reveal ? 'Hide the answer' : 'Check the answer';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        bNext.setAttribute('aria-pressed', S.showNext ? 'true' : 'false');
        bNext.classList.toggle('on', S.showNext);
        setBusy(busy());
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.6, narrow: 0.9, minHeight: 320, maxHeight: 480 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, s = cur();
        /* --- はかりの絵（左上） --- */
        var sw = narrow ? 128 : 150, sh = narrow ? 70 : 78, sxp = 12, syp = 8;
        scaleDrawing(c, sxp, syp, sw, sh, S.display);
        var tx = sxp + sw + 14;
        U.label(c, 'Weighings: ' + s.N + '', tx, syp + 14, { size: narrow ? 11.5 : 12.5, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, 'Higher part = more likely weight', tx, syp + 34, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', halo: false });
        U.label(c, 'Narrower hill = more confident', tx, syp + 50, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', halo: false });
        /* --- 横軸（g）の範囲 --- */
        var lo = 240, hi = 360;
        S.xs.forEach(function (x) { var g = X.toGram(x); lo = Math.min(lo, Math.floor((g - 6) / 10) * 10); hi = Math.max(hi, Math.ceil((g + 6) / 10) * 10); });
        if (S.showNext) { lo = Math.min(lo, Math.floor(s.nextLo / 10) * 10); hi = Math.max(hi, Math.ceil(s.nextHi / 10) * 10); }
        var X0 = 16, X1 = W - 16, axisY = H - (narrow ? 46 : 42);
        var stripH = narrow ? 64 : 70, stripTop = axisY - stripH, curveBot = stripTop - 22, curveTop = syp + sh + 18;
        var PX = function (g) { return X0 + (g - lo) / (hi - lo) * (X1 - X0); };
        /* 山 */
        var prior = gaussCurve(X.toGram(PRIOR_G.mu0), GS * PRIOR_G.sigma0, lo, hi);
        var cc = gaussCurve(s.est, s.sd, lo, hi), pc = S.prev && S.prev.N !== s.N ? gaussCurve(S.prev.est, S.prev.sd, lo, hi) : null;
        var ymax = 0; cc.y.forEach(function (v) { ymax = Math.max(ymax, v); }); if (pc && S.fade < 1) pc.y.forEach(function (v) { ymax = Math.max(ymax, v); });
        ymax *= 1.15;
        var PY = function (v) { return curveBot - Math.min(v / ymax, 1.05) * (curveBot - curveTop); };
        c.save(); c.strokeStyle = 'rgba(31,35,40,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X0, curveBot + 0.5); c.lineTo(X1, curveBot + 0.5); c.stroke(); c.restore();
        if (s.N) line(c, prior, PX, PY, FAINT, 1.6, [3, 3]);
        if (pc) { c.save(); c.globalAlpha = 1 - 0.6 * S.fade; line(c, pc, PX, PY, FAINT, 2, [6, 4]); c.restore(); }
        c.save(); c.globalAlpha = pc ? Math.max(0.15, S.fade) : 1;
        c.beginPath(); c.moveTo(PX(s.lo), curveBot);
        C.linspace(s.lo, s.hi, 120).forEach(function (g) { c.lineTo(PX(g), PY(C.normPdf(g, s.est, s.sd))); });
        c.lineTo(PX(s.hi), curveBot); c.closePath(); c.fillStyle = 'rgba(15,76,129,.18)'; c.fill();
        line(c, cc, PX, PY, col.accent, 3, []);
        c.restore();
        /* 記録の帯（1 回 1 点．同じ所に積み上げる） */
        c.save(); c.fillStyle = '#f4f6f9'; c.fillRect(X0, stripTop, X1 - X0, stripH); c.restore();
        if (S.showNext) {
          c.save(); c.beginPath(); c.rect(PX(s.nextLo), stripTop, PX(s.nextHi) - PX(s.nextLo), stripH); c.clip();
          c.strokeStyle = 'rgba(213,94,0,.45)'; c.lineWidth = 1.2;
          for (var hx = PX(s.nextLo) - stripH; hx < PX(s.nextHi); hx += 7) { c.beginPath(); c.moveTo(hx, stripTop + stripH); c.lineTo(hx + stripH, stripTop); c.stroke(); }
          c.restore();
          c.save(); c.strokeStyle = col.orange; c.lineWidth = 1.6; c.strokeRect(PX(s.nextLo), stripTop, PX(s.nextHi) - PX(s.nextLo), stripH); c.restore();
        }
        var d = narrow ? 7 : 8, px = S.xs.map(function (x) { return PX(X.toGram(x)) - X0; }), st = stack(px, d);
        var maxLev = 0; st.forEach(function (p) { maxLev = Math.max(maxLev, p.level); });
        var dy = Math.min(d, (stripH - d) / Math.max(1, maxLev));
        S.xs.forEach(function (x, i) {
          var gx = X0 + (st[i].bin + 0.5) * d, gy = stripTop + stripH - d / 2 - 1 - st[i].level * dy;
          if (i === S.fly && S.flyT < 1) { var t = S.flyT, fx = sxp + sw / 2, fy = syp + sh * 0.35; gx = fx + (gx - fx) * t; gy = fy + (gy - fy) * t; }
          c.beginPath(); c.arc(gx, gy, d / 2 - 0.6, 0, 2 * Math.PI); c.fillStyle = col.orange; c.fill(); c.lineWidth = 0.8; c.strokeStyle = '#fff'; c.stroke();
        });
        /* 軸 */
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, axisY + 0.5); c.lineTo(X1, axisY + 0.5); c.stroke();
        var stepG = (hi - lo) > 160 ? 40 : 20;
        for (var g = Math.ceil(lo / stepG) * stepG; g <= hi; g += stepG) { c.beginPath(); c.moveTo(PX(g), axisY); c.lineTo(PX(g), axisY + 5); c.stroke(); }
        c.restore();
        for (g = Math.ceil(lo / stepG) * stepG; g <= hi; g += stepG) U.label(c, String(g), PX(g), axisY + 14, { size: 10.5, color: col.sub, align: g === lo ? 'left' : g === hi ? 'right' : 'center', halo: false });
        U.label(c, 'Horizontal axis: weight (g)', (X0 + X1) / 2, axisY + (narrow ? 32 : 30), { size: narrow ? 10.5 : 11.5, bold: true, color: col.sub, halo: false });
        var L = U.labeler(c, [0, 0, W, H]);
        L.block(0, 0, tx + 220, syp + sh + 4);
        L.block(X0, stripTop, X1, H);
        L.add('Record: scale readings (one dot each)', X0 + 4, stripTop + 10, { size: 10.5, color: col.sub, align: 'left', dy: [0] });
        if (S.reveal) {
          var tg = X.toGram(APPLES[S.apple]);
          c.save(); c.strokeStyle = ANS; c.lineWidth = 2; c.setLineDash([9, 3, 2, 3]); c.beginPath(); c.moveTo(PX(tg), curveTop - 4); c.lineTo(PX(tg), axisY); c.stroke(); c.restore();
          L.add('True weight ' + gramText(tg) + ' g', PX(tg) + 5, curveTop + 4, { color: ANS, size: 12, bold: true, align: 'left', dy: [0, 14, 28] });
          L.block(PX(tg) - 3, curveTop + 14, PX(tg) + 3, axisY);
        }
        if (S.showNext) L.add('Likely range of the next reading (95 %)', (PX(s.nextLo) + PX(s.nextHi)) / 2, stripTop - 9, { size: 11, bold: true, color: col.orange, dy: [0, -12] });
        U.marker(c, PX(s.est), curveBot - 7, 'triangle', 13, col.accent, true);
        var kq = 0; cc.y.forEach(function (v, i) { if (v > cc.y[kq]) kq = i; });
        L.add(s.N ? 'Guess of the apple’s weight (' + gramText(s.est) + ' g)' : 'Belief before weighing (about 300 g)', Math.min(Math.max(PX(cc.x[kq]), X0 + 80), X1 - 80), PY(cc.y[kq]) - 12, { color: col.accent, size: 12.5, bold: true });
        if (s.N) L.add('Belief before weighing', PX(X.toGram(PRIOR_G.mu0) - 22), PY(C.normPdf(X.toGram(PRIOR_G.mu0) - 22, 300, 20)) - 8, { color: '#6b7480', size: 11 });
        U.setCanvasLabel(cv, 'Apple ' + (S.apple + 1) + '. Number of weighings: ' + s.N + '. ' + (S.display !== null ? 'Last reading ' + gramText(X.toGram(S.display)) + ' g. ' : '') + 'The guess of the apple’s weight is ' + gramText(s.est) + ' g, with a 95 % width of ±' + gramText(s.half) + ' g.' + (S.showNext ? ' The 95 % width of the next reading is ±' + gramText(s.nextHalf) + ' g.' : '') + (S.reveal ? ' True weight ' + gramText(X.toGram(APPLES[S.apple])) + ' g.' : ''));
      }
      function line(c, cvr, PX, PY, color, w, dash) {
        c.save(); c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash); c.lineJoin = 'round'; c.beginPath();
        cvr.x.forEach(function (g, i) { if (i) c.lineTo(PX(g), PY(cvr.y[i])); else c.moveTo(PX(g), PY(cvr.y[i])); });
        c.stroke(); c.restore();
      }
      function scaleDrawing(c, x, y, w, h, val) {
        c.save();
        /* 台 */
        c.fillStyle = '#e9edf2'; c.strokeStyle = '#5c6670'; c.lineWidth = 1.2;
        rr(c, x, y + h * 0.42, w, h * 0.58, 8); c.fill(); c.stroke();
        c.fillStyle = '#cfd6de'; rr(c, x + 8, y + h * 0.34, w - 16, h * 0.1, 3); c.fill(); c.stroke();
        /* りんご */
        var ax = x + w * 0.27, ay = y + h * 0.2, ar = h * 0.17;
        c.fillStyle = '#c0392b'; c.beginPath(); c.arc(ax - ar * 0.35, ay, ar, 0, 2 * Math.PI); c.arc(ax + ar * 0.35, ay, ar, 0, 2 * Math.PI); c.fill();
        c.strokeStyle = '#6b3e1e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ax, ay - ar * 0.8); c.lineTo(ax + 2, ay - ar * 1.5); c.stroke();
        c.fillStyle = '#2e7d32'; c.beginPath(); c.ellipse(ax + ar * 0.55, ay - ar * 1.3, ar * 0.45, ar * 0.2, -0.5, 0, 2 * Math.PI); c.fill();
        /* 表示 */
        var dx = x + w * 0.5, dw = w * 0.44, dy0 = y + h * 0.56, dh = h * 0.32;
        c.fillStyle = '#1f2328'; rr(c, dx, dy0, dw, dh, 4); c.fill();
        c.restore();
        var txt = val === null || val === undefined ? '— g' : gramText(X.toGram(val)) + ' g';
        U.label(c, txt, dx + dw - 5, dy0 + dh / 2 + 1, { size: Math.round(dh * 0.62), bold: true, color: '#7fe0a8', align: 'right', base: 'middle', halo: false });
        U.label(c, 'Scale', x + w * 0.25, y + h * 0.72, { size: 10.5, color: col.sub, halo: false });
      }
      function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { stop(); sync(); } },
        state: S
      };
    }

    U.defineScenes({ coin: CoinScene, scale: ScaleScene });
  };

  return X;
});
