/* =====================================================================
   distributions.easy.js — 確率分布シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./distributions.easy.js')
           計算の本体は distributions.model.js（drawSample，curve，sampleStats，pathSeed，RunningMedian，make）と MLCore をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A board：玉を落とすと，どんな形に積もる？（釘の板．二項分布 → Gauss 分布．くわしい表示の ① shape に対応）
     B dice ：サイコロを何個も振って平均すると？（標本平均のばらつきが 1/√k で縮む．くわしい表示の ② mean に対応）
     C light：平均がまとまらないこともある？（でたらめな向きのライト ＝ Cauchy 分布．くわしい表示の ② mean に対応）
   読む順：lib/mlcore.js → lib/mlui.js → distributions.model.js → この file → ページの UI の script（MLUI.boot）
   乱数は MLCore.rng（seed つき）だけ．Math.random は使わない．
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./distributions.model.js') : root.MLModels.Distributions;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.DistributionsEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                                   /* くわしい表示の既定の seed と同じ */

  /* ---- A：釘の板．段の数 N，右へ進む確率 μ．玉 1 個は N 回の「右か左か」（右 ＝ 一様乱数 u < μ）．
     右へ進んだ回数 ＝ 受け皿の番号．これは MLCore の二項乱数（n 回の Bernoulli の和）と同じ乱数の使い方なので，
     板の玉の列は，くわしい表示 ① で「二項分布（N, μ）」の標本を引いた列と同じになる（seed 20261112） */
  var ROWS = [6, 12, 24];
  var TILTS = { even: 0.5, right: 0.7 };
  var MAX_BALLS = 5000;
  function boardRng() { return C.rng(SEED); }
  /* 玉 1 個の道筋（1 ＝ 右，0 ＝ 左） */
  function ballPath(rng, N, mu) { var p = new Array(N); for (var i = 0; i < N; i++) p[i] = rng.uniform() < mu ? 1 : 0; return p; }
  function pathSum(p) { var s = 0; for (var i = 0; i < p.length; i++) s += p[i]; return s; }
  /* 最初から n 個落としたときの受け皿の番号の列 */
  function boardBalls(N, mu, n) { var r = boardRng(), out = []; for (var i = 0; i < n; i++) out.push(pathSum(ballPath(r, N, mu))); return out; }
  /* 受け皿ごとの数と，平均・ばらつき（標本と計算） */
  function boardState(N, mu, slots) {
    var counts = []; for (var k = 0; k <= N; k++) counts.push(0);
    slots.forEach(function (s) { counts[s]++; });
    var st = M.sampleStats(slots), cv = M.curve('binomial', { N: N, mu: mu }, [-0.5, N + 0.5]);
    var top = 0; counts.forEach(function (c, i) { if (c > counts[top]) top = i; });
    return {
      N: N, mu: mu, n: slots.length, counts: counts, top: top, topCount: counts[top],
      mean: st.mean, sd: st.variance === null ? null : Math.sqrt(st.variance),
      tMean: N * mu, tSd: Math.sqrt(N * mu * (1 - mu)),
      pmf: cv.ys.slice(), expected: cv.ys.map(function (p) { return p * slots.length; })
    };
  }
  /* なめらかな山（Gauss 分布 𝒩(Nμ, Nμ(1−μ))）の高さを「受け皿 1 つあたりの玉の数」で */
  function boardGauss(N, mu, n, x) { return n * C.normPdf(x, N * mu, Math.sqrt(N * mu * (1 - mu))); }

  /* ---- B：サイコロ．1 回に k 個振って，目の平均を出す．目 ＝ ⌊6u⌋ + 1．
     1 個の目の平均 3.5，分散 35/12．k 個の平均の標準偏差は √(35/12)/√k */
  var DICE = [1, 4, 16];
  var DIE_MEAN = 3.5, DIE_VAR = 35 / 12;
  var MAX_ROUNDS = 2000;
  function diceRng() { return C.rng(SEED); }
  function rollDie(rng) { return Math.floor(rng.uniform() * 6) + 1; }
  function rollRound(rng, k) { var f = []; for (var i = 0; i < k; i++) f.push(rollDie(rng)); return f; }
  function roundMean(f) { var s = 0; for (var i = 0; i < f.length; i++) s += f[i]; return s / f.length; }
  /* 最初から R 回（1 回に k 個）振ったときの平均の列 */
  function diceMeans(k, R) { var r = diceRng(), out = []; for (var i = 0; i < R; i++) out.push(roundMean(rollRound(r, k))); return out; }
  /* 平均の散らばり：値 j/k（j = k, …, 6k）ごとの数と，密度（数 /（回数 × 幅 1/k））．標本の平均・標準偏差と計算の値 */
  function diceState(k, means) {
    var counts = []; for (var j = k; j <= 6 * k; j++) counts.push(0);
    means.forEach(function (m) { counts[Math.round(m * k) - k]++; });
    var R = means.length, st = M.sampleStats(means);
    /* 絵の柱：16 個のときは隣り合う 5 つの値（幅 5/16）を 1 本にまとめる（3.5 を中心に左右対称）．1 個・4 個は値ごと（幅 1，1/4） */
    var g = k === 16 ? 5 : 1, bins = [], j0, j;
    if (g === 1) { for (j = k; j <= 6 * k; j++) bins.push({ c: j / k, w: 1 / k, n: counts[j - k] }); }
    else {
      var mid = 3.5 * k, h = (g - 1) / 2;
      for (j0 = mid - g * Math.ceil((mid - k) / g); j0 - h <= 6 * k; j0 += g) {
        var nn = 0; for (j = j0 - h; j <= j0 + h; j++) if (j >= k && j <= 6 * k) nn += counts[j - k];
        bins.push({ c: j0 / k, w: g / k, n: nn });
      }
    }
    bins.forEach(function (b) { b.d = R ? b.n / (R * b.w) : 0; });
    return {
      k: k, R: R, counts: counts, bins: bins, density: counts.map(function (c) { return R ? c * k / R : 0; }),
      mean: st.mean, sd: st.variance === null ? null : Math.sqrt(st.variance),
      tMean: DIE_MEAN, tSd: Math.sqrt(DIE_VAR / k)
    };
  }
  /* k 個の平均が j/k になる確率（たたみ込みで正確に）．試験と解説ページの確かめに使う */
  function diceExact(k) {
    var p = [1];
    for (var i = 0; i < k; i++) { var q = []; for (var a = 0; a < p.length + 6; a++) q.push(0); p.forEach(function (v, s) { for (var f = 1; f <= 6; f++) q[s + f] += v / 6; }); p = q; }
    return p.slice(k, 6 * k + 1);                         /* 和 s = k, …, 6k（平均 s/k） */
  }

  /* ---- C：ライトと壁．ライトは壁から 1 目盛り（γ = 1）の所にあり，壁のほうのでたらめな向き θ（−90° から 90° まで一様）を向く．
     当たる場所 x = tan θ は Cauchy 分布（x0 = 0，γ = 1）に従う．MLCore の Cauchy 乱数 tan(π(u − 1/2)) は，まさにこの作り方．
     「日」j の乱数の seed は pathSeed(20261112, j)．日 1（j = 0）は，くわしい表示 ② の Cauchy の系列 1 と同じ列 */
  var LIGHT = { x0: 0, gamma: 1 };
  var MAX_SHOTS = 5000;
  function lightRng(j) { return C.rng(M.pathSeed(SEED, j)); }
  function lightDist() { return M.make('cauchy', LIGHT); }
  function lightShots(j, n) { return M.drawSample('cauchy', LIGHT, lightRng(j), n); }
  function angleOf(x) { return Math.atan((x - LIGHT.x0) / LIGHT.gamma); }      /* 光の向き（ラジアン．正面が 0） */
  /* 平均と真ん中の値（中央値）の推移．平均は補正つきの和（Kahan），中央値は二つのヒープ（くわしい表示 ② と同じ作り） */
  function Tracker() {
    var sum = 0, comp = 0, n = 0, rm = M.RunningMedian(), maxAbs = 0, means = [], meds = [];
    return {
      add: function (x) {
        var y = x - comp, t = sum + y; comp = (t - sum) - y; sum = t; n++;
        rm.add(x); if (Math.abs(x) > maxAbs) maxAbs = Math.abs(x);
        means.push(sum / n); meds.push(rm.median());
      },
      n: function () { return n; }, mean: function () { return n ? sum / n : null; }, median: function () { return n ? rm.median() : null; },
      maxAbs: function () { return maxAbs; }, means: means, meds: meds
    };
  }
  function lightTrace(xs) { var t = Tracker(); xs.forEach(function (x) { t.add(x); }); return t; }

  /* ---- 表示の数の丸め（2〜3 桁．マイナスは U+2212） */
  function sgn(v, s) { return (v < 0 ? '−' : '') + s; }
  function num(v) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    var a = Math.abs(v);
    if (Math.round(a * 100) === 0) return '0.00';
    if (a < 10) return sgn(v, a.toFixed(2));
    if (a < 100) return sgn(v, a.toFixed(1));
    if (a < 1000) return sgn(v, String(Math.round(a)));
    var e = Math.pow(10, Math.floor(Math.log10(a)) - 1);
    return sgn(v, '約 ' + String(Math.round(a / e) * e));
  }
  function f1(v) { return v === null || !isFinite(v) ? '—' : sgn(v, Math.abs(v).toFixed(1)); }
  function f2(v) { return v === null || !isFinite(v) ? '—' : sgn(v, Math.abs(v).toFixed(2)); }
  /* 計算の値（6，8.4，12 のように，末尾の 0 を落とす） */
  function fT(v) { var t = f2(v); return t.indexOf('.') >= 0 ? t.replace(/0+$/, '').replace(/\.$/, '') : t; }

  var X = {
    SEED: SEED, ROWS: ROWS, TILTS: TILTS, MAX_BALLS: MAX_BALLS, DICE: DICE, DIE_MEAN: DIE_MEAN, DIE_VAR: DIE_VAR, MAX_ROUNDS: MAX_ROUNDS,
    LIGHT: LIGHT, MAX_SHOTS: MAX_SHOTS,
    boardRng: boardRng, ballPath: ballPath, pathSum: pathSum, boardBalls: boardBalls, boardState: boardState, boardGauss: boardGauss,
    diceRng: diceRng, rollDie: rollDie, rollRound: rollRound, roundMean: roundMean, diceMeans: diceMeans, diceState: diceState, diceExact: diceExact,
    lightRng: lightRng, lightDist: lightDist, lightShots: lightShots, angleOf: angleOf, Tracker: Tracker, lightTrace: lightTrace,
    num: num, f1: f1, f2: f2, fT: fT
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'distributions-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', CALC = col.purple;

    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function lbl(c, t, x, y, o) { U.label(c, t, x, y, Object.assign({ halo: false }, o || {})); }
    function line(c, x0, y0, x1, y1, color, w, dash) { c.save(); c.strokeStyle = color; c.lineWidth = w || 1; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); }
    function dot(c, x, y, r, fill, stroke) { c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fillStyle = fill; c.fill(); if (stroke) { c.lineWidth = 1; c.strokeStyle = stroke; c.stroke(); } }

    /* 札の飾り（小さな SVG） */
    function rowsIcon(n) {
      var s = '', R = n === 6 ? 3 : n === 12 ? 5 : 8;
      for (var r = 0; r < R; r++) for (var k = 0; k <= r; k++) s += '<circle cx="' + (32 + (k - r / 2) * (52 / R)).toFixed(1) + '" cy="' + (4 + r * (22 / R)).toFixed(1) + '" r="1.4" fill="#0f4c81"/>';
      return '<svg viewBox="0 0 64 30" focusable="false">' + s + '</svg>';
    }
    function tiltIcon(mu) {
      var pts = []; for (var i = 0; i <= 12; i++) { var x = 4 + i * 4.67, y = 28 - 24 * Math.exp(-0.5 * Math.pow((i - 12 * mu) / 1.7, 2)); pts.push(x.toFixed(1) + ',' + y.toFixed(1)); }
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="#0f4c81" stroke-width="2"/></svg>';
    }
    function diceIcon(k) {
      var n = k === 1 ? 1 : k === 4 ? 4 : 8, s = '', sz = k === 1 ? 16 : k === 4 ? 11 : 8;
      for (var i = 0; i < n; i++) { var x = 32 - (Math.min(n, 4) * (sz + 2)) / 2 + (i % 4) * (sz + 2), y = (n > 4 ? 3 : 15 - sz / 2) + Math.floor(i / 4) * (sz + 3); s += '<rect x="' + x + '" y="' + y + '" width="' + sz + '" height="' + sz + '" rx="2" fill="#fff" stroke="#0f4c81" stroke-width="1.3"/>'; }
      return '<svg viewBox="0 0 64 30" focusable="false">' + s + '</svg>';
    }

    /* ---------------------------------------------------------------
       A：玉を落とすと，どんな形に積もる？
       --------------------------------------------------------------- */
    function BoardScene(panel) {
      var S = { N: 12, tilt: 'even', rng: boardRng(), slots: [], prev: null, calc: false, ball: null, ballT: 0, trail: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function mu() { return TILTS[S.tilt]; }
      function cur() { return boardState(S.N, mu(), S.slots); }
      function stop() { if (player) { player.cancel(); player = null; } flush = null; S.ball = null; setBusy(false); }

      var bDrop = E.mainButton('▶ 玉を 1 個落とす', function () { tries.clear(); drop(1); });
      var bMany = E.button('100 個まとめて落とす', function () { tries.clear(); drop(100); });
      var bCalc = E.button('計算した形を重ねる', function () { S.calc = !S.calc; sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pickN = E.choice({
        label: '釘の段の数',
        options: ROWS.map(function (n) { return { value: n, label: n + ' 段', sub: n === 6 ? '少ない' : n === 12 ? 'ふつう' : '多い', icon: rowsIcon(n) }; }),
        value: S.N,
        onChange: function (v) { stop(); tries.clear(); S.N = Number(v); S.rng = boardRng(); S.slots = []; S.prev = null; S.trail = null; sync('段の数を変えたので，受け皿を空にしました．'); draw(); }
      });
      var pickT = E.choice({
        label: '右へ進む割合',
        options: [
          { value: 'even', label: '半々', sub: 'まっすぐな板', icon: tiltIcon(0.5) },
          { value: 'right', label: '7 割が右', sub: '右へ傾けた板', icon: tiltIcon(0.7) }],
        value: S.tilt,
        onChange: function (v) { stop(); tries.clear(); S.prev = S.slots.length ? { N: S.N, counts: cur().counts.slice(), n: S.slots.length, name: S.tilt === 'even' ? '半々のとき' : '7 割が右のとき' } : null; S.tilt = v; S.rng = boardRng(); S.slots = []; S.trail = null; sync('板を変えたので，受け皿を空にしました（前の形は灰色の線）．'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bDrop);
      ctl.appendChild(U.buttonRow([bMany, bCalc], 'btnrow'));
      ctl.appendChild(pickN.el);
      ctl.appendChild(pickT.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '100 個落とすと？',
          look: '12 段・半々の板に 100 個落とします．どの受け皿に多くたまるかを見ます．',
          run: function (done) { setup(12, 'even', false, null); play(take(100), done); },
          learned: function () { var s = cur(); return 'いちばん多くたまったのは ' + s.top + ' 番の受け皿（' + s.topCount + ' 個）で，両端の 0 番と 12 番には' + (s.counts[0] + s.counts[12] ? ' ' + (s.counts[0] + s.counts[12]) + ' 個しか来ませんでした．' : '，1 個も来ませんでした．') + '右と左が半々に近くなる道筋がいちばん多いので，真ん中あたりが高い山になります．'; } },
        { label: '段を増やして 2000 個落とすと？',
          look: '24 段の板に 2000 個落とし，計算した形（○ と破線）と見比べます．',
          run: function (done) { setup(24, 'even', true, null); play(take(2000), done); },
          learned: function () { var s = cur(); return '積もった形は，計算で求めた高さ（○：二項分布）と，なめらかな釣鐘の山（破線：Gauss 分布）にほとんど重なりました．右へ進んだ回数の平均は ' + f1(s.mean) + ' 回（計算では 12 回），ばらつきの幅は ±' + f1(s.sd) + ' 回（計算では ±' + f2(s.tSd) + ' 回）です．1 段ごとの小さな偶然をたくさん足し合わせると，この釣鐘の形になります．'; } },
        { label: '右へ進みやすくすると？',
          look: '12 段の板で，7 割が右へ進むようにして 1000 個落とします．灰色の線は，半々の板に 1000 個落としたときの形です．',
          run: function (done) {
            var b = boardBalls(12, 0.5, 1000), sb = boardState(12, 0.5, b);
            setup(12, 'right', true, { N: 12, counts: sb.counts, n: 1000, name: '半々のとき' }); play(take(1000), done);
          },
          learned: function () { var s = cur(); return '山の頂上が右へ動き，右へ進んだ回数の平均は ' + f1(s.mean) + ' 回（計算では 12 × 0.7 = 8.4 回）になりました．山の形は残りますが，左右対称ではなく，左へ少し長く裾を引いています．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'shape', deriv: DERIV + '#s2-1' }));

      function setup(N, tilt, calc, prev) { stop(); S.N = N; pickN.set(N, true); S.tilt = tilt; pickT.set(tilt, true); S.calc = calc; S.rng = boardRng(); S.slots = []; S.prev = prev; S.trail = null; sync(); draw(); }
      function reset() { setup(12, 'even', false, null); tries.clear(); sync(); draw(); }
      function room() { return MAX_BALLS - S.slots.length; }
      function take(n) { n = Math.min(n, room()); var out = []; for (var i = 0; i < n; i++) out.push(ballPath(S.rng, S.N, mu())); return out; }
      function drop(n) {
        stop();
        var list = take(n);
        if (!list.length) { sync('落とせるのは ' + MAX_BALLS + ' 個までです．「最初から」でやり直してください．'); return; }
        play(list, null);
      }
      /* 道筋の列 list を見せながら受け皿に足す．1 個なら釘を 1 段ずつ跳ねる動き，たくさんなら約 1.8 秒でまとめて */
      function play(list, done) {
        setBusy(true);
        if (U.reducedMotion()) { list.forEach(function (p) { S.slots.push(pathSum(p)); }); S.trail = list[list.length - 1]; finish(done); return; }
        if (list.length === 1) {
          var p = list[0];
          S.ball = p; S.ballT = 0;
          player = E.anim(260 + 70 * S.N, function (t) { S.ballT = t; draw(); }, function () { player = null; S.ball = null; S.slots.push(pathSum(p)); S.trail = p; finish(done); });
          return;
        }
        var k = 0, ms = list.length >= 1000 ? 2200 : 1600;
        /* 別のタブへ移って再生を止めたときも，引いた玉は全部受け皿に入れる（乱数の列をくわしい表示とそろえておく） */
        flush = function () { while (k < list.length) { S.slots.push(pathSum(list[k])); S.trail = list[k]; k++; } };
        player = E.anim(ms, function (t) {
          var want = Math.round(t * list.length);
          while (k < want) { S.slots.push(pathSum(list[k])); S.trail = list[k]; k++; }
          draw();
        }, function () { player = null; flush(); flush = null; finish(done); });
      }
      var flush = null;
      function finish(done) { S.ball = null; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { [bDrop, bMany].forEach(function (x) { x.disabled = b || room() <= 0; }); }

      function sync(msg) {
        var s = cur();
        E.readout(read, [
          { label: '落とした玉', value: s.n + ' 個', note: msg || '' },
          { label: '右へ進んだ回数の平均', value: s.n ? f1(s.mean) + ' 回 <small>くらい</small>' : '—', note: '計算では ' + fT(s.tMean) + ' 回（段の数 × 右へ進む割合）' },
          { label: 'ばらつきの幅（標準偏差）', value: s.n > 1 ? '±' + f1(s.sd) + ' 回' : '—', note: '計算では ±' + f2(s.tSd) + ' 回' }]);
        bCalc.setAttribute('aria-pressed', S.calc ? 'true' : 'false');
        bCalc.classList.toggle('on', S.calc);
        bCalc.textContent = S.calc ? '計算した形を隠す' : '計算した形を重ねる';
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.66, narrow: 1.03, minHeight: 330, maxHeight: 520 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, s = cur(), N = S.N;
        var X0 = 14, X1 = W - 14, cx = (X0 + X1) / 2, dx = (X1 - X0) / (N + 1);
        var top = narrow ? 52 : 44, boardBot = Math.round(H * (narrow ? 0.46 : 0.48));
        var dy = (boardBot - top) / N;
        var binTop = boardBot + 14, axisY = H - (narrow ? 50 : 46), binH = axisY - binTop;
        var px = function (k, r) { return cx + (k - r / 2) * dx; };          /* r 段目で右へ k 回進んだ所 */
        var py = function (r) { return top + r * dy; };
        /* 読み方（上の 2 行） */
        var hs = narrow ? 10.5 : 11.5;
        lbl(c, '釘 1 段ごとに右か左へ（右へ進む割合：' + (S.tilt === 'even' ? '半々' : '7 割') + '）', X0, 12, { size: hs, color: INK, align: 'left' });
        lbl(c, '高く積もった受け皿 ＝ 玉がよく落ちる所', X0, 28, { size: hs, color: INK, align: 'left' });
        /* 落とし口と釘 */
        c.save(); c.fillStyle = '#e9edf2'; c.strokeStyle = '#5c6670'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(cx - 12, top - 14); c.lineTo(cx + 12, top - 14); c.lineTo(cx + 4, top - 4); c.lineTo(cx - 4, top - 4); c.closePath(); c.fill(); c.stroke(); c.restore();
        var pr = Math.max(1.4, Math.min(3, dx * 0.12, dy * 0.22));
        for (var r = 0; r < N; r++) for (var k = 0; k <= r; k++) dot(c, px(k, r), py(r) + dy * 0.5, pr, '#5c6670');
        /* 最後の玉の道筋（薄く） */
        var path = S.ball || S.trail;
        if (path) {
          var steps = S.ball ? Math.min(N, Math.floor(S.ballT * (N + 1))) : N;
          c.save(); c.strokeStyle = 'rgba(213,94,0,.45)'; c.lineWidth = 2; c.setLineDash([]); c.beginPath(); c.moveTo(cx, top - 6);
          var kk = 0; for (var r2 = 0; r2 <= steps; r2++) { c.lineTo(px(kk, r2), py(r2) + (r2 < N ? dy * 0.5 - pr - 2 : dy * 0.5)); if (r2 < N) kk += path[r2]; }
          if (!S.ball) c.lineTo(px(kk, N), binTop + 4);
          c.stroke(); c.restore();
        }
        /* 受け皿 */
        var br = Math.max(1.6, Math.min(dx * 0.42, 7)), cap = Math.floor(binH * 0.66 / (2 * br));
        var maxC = 0; s.counts.forEach(function (v) { maxC = Math.max(maxC, v); });
        var refMax = 0;
        if (S.calc) s.expected.forEach(function (v) { refMax = Math.max(refMax, v); });
        var prev = S.prev && S.prev.N === N ? S.prev : null, pScale = prev ? (s.n ? s.n / prev.n : 1) : 0;
        if (prev) prev.counts.forEach(function (v) { refMax = Math.max(refMax, v * pScale); });
        var stackMode = Math.max(maxC, refMax) <= cap;
        var perCount = stackMode ? 2 * br : binH * 0.68 / Math.max(maxC, refMax, 1);
        c.save(); c.strokeStyle = '#c3cad3'; c.lineWidth = 1;
        for (k = 0; k <= N + 1; k++) { var xw = X0 + k * dx; c.beginPath(); c.moveTo(xw, binTop - 4); c.lineTo(xw, axisY); c.stroke(); }
        c.restore();
        s.counts.forEach(function (v, k3) {
          var xc = px(k3, N);
          if (stackMode) { for (var i = 0; i < v; i++) dot(c, xc, axisY - br - i * 2 * br, br - 0.4, col.accent); }
          else if (v) { c.fillStyle = 'rgba(15,76,129,.85)'; c.fillRect(xc - dx * 0.38, axisY - v * perCount, dx * 0.76, v * perCount); }
        });
        /* 前の形（灰色の階段の線．玉の数をいまにそろえて） */
        if (prev) {
          c.save(); c.strokeStyle = '#6b7480'; c.lineWidth = 1.6; c.setLineDash([5, 3]); c.beginPath();
          prev.counts.forEach(function (v, k4) { var h = axisY - v * pScale * perCount, xl = px(k4, N) - dx / 2; if (k4 === 0) c.moveTo(xl, axisY); c.lineTo(xl, h); c.lineTo(xl + dx, h); });
          c.lineTo(px(N, N) + dx / 2, axisY); c.stroke(); c.restore();
        }
        /* 計算した形：○ ＝ 二項分布の高さ，破線 ＝ Gauss 分布 */
        if (S.calc && s.n) {
          c.save(); c.strokeStyle = CALC; c.lineWidth = 2; c.setLineDash([7, 4]); c.beginPath();
          for (var i2 = 0; i2 <= 200; i2++) { var xv = -0.5 + (N + 1) * i2 / 200, yv = axisY - boardGauss(N, mu(), s.n, xv) * perCount; yv = Math.max(binTop - 6, yv); if (i2) c.lineTo(px(xv, N), yv); else c.moveTo(px(xv, N), yv); }
          c.stroke(); c.restore();
          s.expected.forEach(function (v, k5) { var yy = axisY - v * perCount; if (yy > binTop - 6) U.marker(c, px(k5, N), yy, 'circle', Math.max(6, Math.min(10, dx * 0.6)), CALC, '#fff'); });
        }
        /* 落ちている玉 */
        if (S.ball) {
          var tt = S.ballT * (N + 1), r3 = Math.min(N, Math.floor(tt)), fr = tt - r3, k6 = 0;
          for (var i3 = 0; i3 < r3; i3++) k6 += S.ball[i3];
          var xa, ya, xb, yb;
          if (r3 < N) { xa = px(k6, r3); ya = r3 === 0 ? top - 6 : py(r3) + dy * 0.5 - pr - 3; xb = px(k6 + S.ball[r3], r3 + 1); yb = py(r3 + 1) + dy * 0.5 - pr - 3; if (r3 + 1 === N) yb = binTop; }
          else { xa = xb = px(k6, N); ya = binTop; yb = axisY - br; fr = 1; }
          var xbx = xa + (xb - xa) * fr, ybx = ya + (yb - ya) * fr - Math.sin(Math.PI * fr) * dy * 0.6;
          dot(c, xbx, ybx, Math.max(3, Math.min(6, dx * 0.4)), col.orange, '#fff');
        }
        /* 軸と言葉の目盛り */
        line(c, X0, axisY + 0.5, X1, axisY + 0.5, '#5c6670', 1.2);
        var stepK = N <= 12 ? (narrow && N === 12 ? 2 : 1) : (narrow ? 4 : 2);
        for (k = 0; k <= N; k += stepK) lbl(c, String(k), px(k, N), axisY + 11, { size: 10.5, color: col.sub });
        var ws = narrow ? 10.5 : 11.5;
        lbl(c, '左の端', X0, axisY + 27, { size: ws, color: INK, align: 'left' });
        lbl(c, '真ん中', cx, axisY + 27, { size: ws, color: INK });
        lbl(c, '右の端', X1, axisY + 27, { size: ws, color: INK, align: 'right' });
        lbl(c, '横軸：受け皿の番号 ＝ 右へ進んだ回数', cx, axisY + (narrow ? 43 : 41), { size: ws, bold: true, color: col.sub });
        /* 名札 */
        /* 名札は受け皿の上の余白に，左から 1 行ずつ */
        var ly0 = binTop + 6, lsz = narrow ? 10.5 : 11.5;
        if (!s.n) lbl(c, '受け皿（まだ空です）', cx, binTop + binH * 0.55, { size: 12, color: col.sub, halo: true });
        else { lbl(c, '玉 ' + s.n + ' 個', X1 - 4, ly0, { size: 12, bold: true, color: col.accent, align: 'right', halo: true }); }
        if (S.calc && s.n) { lbl(c, '○ 計算した高さ（二項分布）', X0 + 4, ly0, { size: lsz, color: CALC, align: 'left', halo: true }); ly0 += 15;
          lbl(c, '破線：なめらかな山（Gauss 分布）', X0 + 4, ly0, { size: lsz, color: CALC, align: 'left', halo: true }); ly0 += 15; }
        if (prev) lbl(c, '灰色の線：' + prev.name + 'の形', X0 + 4, ly0, { size: lsz, color: '#4b545e', align: 'left', halo: true });
        U.setCanvasLabel(cv, N + ' 段の釘の板（右へ進む割合 ' + (S.tilt === 'even' ? '半々' : '7 割') + '）．落とした玉 ' + s.n + ' 個．' +
          (s.n ? 'いちばん多い受け皿は ' + s.top + ' 番で ' + s.topCount + ' 個．右へ進んだ回数の平均 ' + f1(s.mean) + ' 回（計算では ' + fT(s.tMean) + ' 回）．' : '') +
          (S.calc ? '計算した形（二項分布の高さと Gauss 分布の山）を重ねています．' : '') + (prev ? '灰色の線は' + prev.name + 'の形．' : ''));
      }
      sync();
      return { update: function () { draw(); }, hide: function () { if (player) { player.cancel(); player = null; if (S.ball) { S.slots.push(pathSum(S.ball)); S.trail = S.ball; } if (flush) { flush(); flush = null; } S.ball = null; setBusy(false); sync(); } }, state: S };
    }

    /* ---------------------------------------------------------------
       B：サイコロを何個も振って平均すると？
       --------------------------------------------------------------- */
    function DiceScene(panel) {
      var S = { k: 4, rng: diceRng(), means: [], faces: null, roll: 0, fall: -1, prev: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function cur() { return diceState(S.k, S.means); }
      function stop() { if (player) { player.cancel(); player = null; } flush = null; S.roll = 0; S.fall = -1; setBusy(false); }
      var bRoll = E.mainButton('▶ 振って平均する', function () { tries.clear(); go(1); });
      var bMany = E.button('100 回まとめて', function () { tries.clear(); go(100); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({
        label: '1 回に振るサイコロの数',
        options: DICE.map(function (k) { return { value: k, label: k + ' 個', sub: k === 1 ? '平均しない' : '平均する', icon: diceIcon(k) }; }),
        value: S.k,
        onChange: function (v) { stop(); tries.clear(); S.prev = S.means.length ? { k: S.k, bins: cur().bins } : null; S.k = Number(v); S.rng = diceRng(); S.means = []; S.faces = null; sync('数を変えたので，記録を消しました（前の形は灰色の線）．'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bRoll);
      ctl.appendChild(U.buttonRow([bMany], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      function prevOf(k) { return { k: k, bins: diceState(k, diceMeans(k, 200)).bins }; }
      var tries = E.tryList([
        { label: '1 個ずつだと？',
          look: '1 個だけ振ることを 200 回くり返します．形と幅を見ます．',
          run: function (done) { setup(1, null); play(take(200), 0, done); },
          learned: function () { var s = cur(); return '1 個だけでは，1 から 6 のどの目も同じくらい出て，形は平らです．ばらつきの幅は ±' + f2(s.sd) + '（計算では ±' + f2(s.tSd) + '）です．'; } },
        { label: '4 個ずつ平均すると？',
          look: '4 個の平均を 200 回出します．灰色の線（1 個のとき）と比べます．',
          run: function (done) { setup(4, prevOf(1)); play(take(200), 0, done); },
          learned: function () { var s = cur(); return '4 個の平均は 3.5 の近くに集まり，山の形になりました．ばらつきの幅は ±' + f2(s.sd) + '（計算では ±' + f2(s.tSd) + '）で，1 個のとき（計算では ±1.71）の半分くらいです．1 回の中で大きい目と小さい目が混ざり，打ち消し合うことが多いからです．'; } },
        { label: '16 個ずつ平均すると？',
          look: '16 個の平均を 200 回出します．灰色の線（4 個のとき）と比べます．',
          run: function (done) { setup(16, prevOf(4)); play(take(200), 0, done); },
          learned: function () { var s = cur(); return '16 個の平均はさらにまとまり，ばらつきの幅は ±' + f2(s.sd) + '（計算では ±' + f2(s.tSd) + '）になりました．数を 4 倍にするたびに，幅はおよそ半分になります．山の形も，A の釘の板と同じような釣鐘の形に近くなります（中心極限定理）．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'mean', deriv: DERIV + '#s2-2' }));

      function setup(k, prev) { stop(); S.k = k; pick.set(k, true); S.rng = diceRng(); S.means = []; S.faces = null; S.prev = prev; sync(); draw(); }
      function reset() { setup(4, null); tries.clear(); sync(); draw(); }
      function take(R) { R = Math.min(R, MAX_ROUNDS - S.means.length); var out = []; for (var i = 0; i < R; i++) out.push(rollRound(S.rng, S.k)); return out; }
      function go(R) {
        stop();
        var list = take(R);
        if (!list.length) { sync('平均を出せるのは ' + MAX_ROUNDS + ' 回までです．「最初から」でやり直してください．'); return; }
        play(list, R === 1 ? 900 : 0, null);
      }
      function play(list, per, done) {
        setBusy(true);
        if (U.reducedMotion()) { list.forEach(function (f) { S.means.push(roundMean(f)); }); S.faces = list[list.length - 1]; finish(done); return; }
        if (per > 0) {
          var f = list[0], spin = rollRound(C.rng(SEED + 7 + S.means.length), 6 * f.length);
          flush = function () { S.faces = f; S.means.push(roundMean(f)); };
          player = E.anim(per, function (t) {
            if (t < 0.55) { var j = Math.floor(t / 0.55 * 6); S.faces = spin.slice(j * f.length, (j + 1) * f.length); S.roll = 1; S.fall = -1; }
            else { S.faces = f; S.roll = 0; S.fall = Math.min(1, (t - 0.55) / 0.4); }
            draw();
          }, function () { player = null; flush = null; S.faces = f; S.roll = 0; S.fall = -1; S.means.push(roundMean(f)); finish(done); });
          return;
        }
        var k = 0;
        /* 別のタブへ移って再生を止めたときも，振った分は全部記録に足す */
        flush = function () { while (k < list.length) { S.means.push(roundMean(list[k])); S.faces = list[k]; k++; } };
        player = E.anim(1600, function (t) {
          var want = Math.round(t * list.length);
          while (k < want) { S.means.push(roundMean(list[k])); S.faces = list[k]; k++; }
          draw();
        }, function () { player = null; flush(); flush = null; finish(done); });
      }
      var flush = null;
      function finish(done) { S.roll = 0; S.fall = -1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { [bRoll, bMany].forEach(function (x) { x.disabled = b || S.means.length >= MAX_ROUNDS; }); }

      function sync(msg) {
        var s = cur();
        E.readout(read, [
          { label: '平均を出した回数', value: s.R + ' 回', note: '1 回に ' + S.k + ' 個振る' + (msg ? '．' + msg : '') },
          { label: '平均の平均', value: s.R ? f2(s.mean) + ' <small>くらい</small>' : '—', note: 'サイコロ 1 個の目の平均は 3.5' },
          { label: 'ばらつきの幅（標準偏差）', value: s.R > 1 ? '±' + f2(s.sd) : '—', note: '計算では ±' + f2(s.tSd) }]);
        setBusy(!!player);
      }

      function die(c, x, y, sz, v, hl) {
        c.save(); c.fillStyle = '#fff'; c.strokeStyle = hl ? col.orange : '#5c6670'; c.lineWidth = hl ? 2 : 1.3;
        var r = sz * 0.18; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + sz, y, x + sz, y + sz, r); c.arcTo(x + sz, y + sz, x, y + sz, r); c.arcTo(x, y + sz, x, y, r); c.arcTo(x, y, x + sz, y, r); c.closePath(); c.fill(); c.stroke();
        var P = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .25], [.73, .25], [.27, .5], [.73, .5], [.27, .75], [.73, .75]] }[v];
        c.fillStyle = v === 1 ? '#b2182b' : INK;
        P.forEach(function (p) { c.beginPath(); c.arc(x + p[0] * sz, y + p[1] * sz, Math.max(1.2, sz * (v === 1 ? 0.13 : 0.09)), 0, 2 * Math.PI); c.fill(); });
        c.restore();
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 1.0, minHeight: 330, maxHeight: 500 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, s = cur(), k = S.k;
        var X0 = 16, X1 = W - 16;
        /* サイコロの列（上） */
        var perRow = narrow ? 8 : 16, rows = Math.ceil(k / perRow), sz = Math.min(narrow ? 30 : 34, (X1 - X0 - 120) / Math.min(k, perRow) - 6);
        if (k === 1) sz = narrow ? 40 : 44;
        var trayY = 10, trayH = rows * (sz + 6) + 6;
        lbl(c, S.faces ? (S.roll ? '振っています…' : '出た目') : 'まだ振っていません', X0, trayY + 8, { size: narrow ? 11 : 12, bold: true, color: INK, align: 'left' });
        var dx0 = X0;
        if (S.faces) S.faces.forEach(function (v, i) { die(c, dx0 + (i % perRow) * (sz + 6), trayY + 20 + Math.floor(i / perRow) * (sz + 6), sz, v, false); });
        var meanNow = S.faces && !S.roll ? roundMean(S.faces) : null;
        if (meanNow !== null) lbl(c, (k === 1 ? '目 ' + meanNow : '平均 ' + num(meanNow)), X1, trayY + 20 + sz / 2, { size: narrow ? 15 : 18, bold: true, color: col.orange, align: 'right' });
        /* 散らばりの図（下） */
        var axisY = H - (narrow ? 50 : 46), histTop = trayY + 20 + trayH + (narrow ? 30 : 26);
        var PX = function (v) { return X0 + (v - 0.5) / 6 * (X1 - X0); };
        var dmax = 0.6; s.bins.forEach(function (b) { dmax = Math.max(dmax, b.d); }); if (S.prev) S.prev.bins.forEach(function (b) { dmax = Math.max(dmax, b.d); });
        dmax *= 1.1;
        var PY = function (d) { return axisY - Math.min(d, dmax) / dmax * (axisY - histTop); };
        lbl(c, '高い所 ＝ 平均がよく出る値', X0, histTop - 16, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left' });
        c.save(); c.fillStyle = 'rgba(15,76,129,.82)';
        s.bins.forEach(function (b) { if (!b.d) return; var w = b.w * (X1 - X0) / 6, gap = k === 1 ? w * 0.08 : 0.6; c.fillRect(PX(b.c) - w / 2 + gap, PY(b.d), w - 2 * gap, axisY - PY(b.d)); });
        c.restore();
        if (S.prev) {
          var pb = S.prev.bins, scl = (X1 - X0) / 6;
          c.save(); c.strokeStyle = '#6b7480'; c.lineWidth = 1.6; c.setLineDash([5, 3]); c.beginPath(); c.moveTo(PX(pb[0].c) - pb[0].w * scl / 2, axisY);
          pb.forEach(function (b) { c.lineTo(PX(b.c) - b.w * scl / 2, PY(b.d)); c.lineTo(PX(b.c) + b.w * scl / 2, PY(b.d)); });
          var lb = pb[pb.length - 1]; c.lineTo(PX(lb.c) + lb.w * scl / 2, axisY); c.stroke(); c.restore();
        }
        /* 落ちてくる平均 */
        if (S.fall >= 0 && meanNow !== null) {
          var fx = PX(meanNow), fy = trayY + 20 + sz + (axisY - 6 - trayY - 20 - sz) * S.fall;
          U.marker(c, fx, fy, 'triangleDown', 14, col.orange, true);
        }
        /* ばらつきの幅（±1 標準偏差）の目印 */
        if (s.R > 1) {
          var by = histTop + 6, xa = PX(s.mean - s.sd), xb = PX(s.mean + s.sd);
          line(c, xa, by, xb, by, col.orange, 2); line(c, xa, by - 5, xa, by + 5, col.orange, 2); line(c, xb, by - 5, xb, by + 5, col.orange, 2);
        }
        line(c, X0, axisY + 0.5, X1, axisY + 0.5, '#5c6670', 1.2);
        for (var v2 = 1; v2 <= 6; v2++) { line(c, PX(v2), axisY, PX(v2), axisY + 4, '#5c6670', 1.2); lbl(c, String(v2), PX(v2), axisY + 12, { size: 10.5, color: col.sub }); }
        var ws = narrow ? 10.5 : 11.5;
        lbl(c, '小さい目ばかり', X0, axisY + 27, { size: ws, color: INK, align: 'left' });
        lbl(c, '3.5', PX(3.5), axisY + 27, { size: ws, color: INK });
        lbl(c, '大きい目ばかり', X1, axisY + 27, { size: ws, color: INK, align: 'right' });
        lbl(c, '横軸：' + (k === 1 ? '出た目' : k + ' 個の目の平均'), (X0 + X1) / 2, axisY + (narrow ? 43 : 41), { size: ws, bold: true, color: col.sub });
        var L = U.labeler(c, [0, 0, W, H]);
        L.block(0, 0, W, histTop - 6); L.block(X0, axisY - 2, X1, H);
        if (s.R > 1) L.add('ばらつきの幅 ±' + f2(s.sd), PX(s.mean), histTop + 20, { size: 11.5, bold: true, color: col.orange, dy: [0, 14, 28] });
        if (!s.R) L.add('ここに平均が積み上がります', (X0 + X1) / 2, (histTop + axisY) / 2, { size: 12, color: col.sub });
        if (S.prev) L.add('灰色の線：' + S.prev.k + ' 個のとき', X1 - 4, histTop + 40, { size: 11, color: '#4b545e', align: 'right', dy: [0, 14, 28, 42] });
        U.setCanvasLabel(cv, '1 回に ' + k + ' 個のサイコロを振って平均を出す．' + s.R + ' 回．' + (meanNow !== null ? '最後の平均 ' + num(meanNow) + '．' : '') +
          (s.R > 1 ? '平均の平均 ' + f2(s.mean) + '，ばらつきの幅 ±' + f2(s.sd) + '（計算では ±' + f2(s.tSd) + '）．' : '') + (S.prev ? '灰色の線は ' + S.prev.k + ' 個のときの形．' : ''));
      }
      sync();
      return { update: function () { draw(); }, hide: function () { if (player) { player.cancel(); player = null; /* 振っている途中の分も記録に足して止める */ if (flush) { flush(); flush = null; } S.roll = 0; S.fall = -1; setBusy(false); sync(); } }, state: S };
    }

    /* ---------------------------------------------------------------
       C：平均がまとまらないこともある？
       --------------------------------------------------------------- */
    function LightScene(panel) {
      var S = { day: 0, rng: lightRng(0), xs: [], tr: Tracker(), beam: null, beamT: 1, prev: null, ang: 0 };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null, D = lightDist();
      function stop() { if (player) { player.cancel(); player = null; } flush = null; S.pend = null; S.beamT = 1; setBusy(false); }
      var bShot = E.mainButton('▶ 光を当てる', function () { tries.clear(); go(1); });
      var bMany = E.button('100 回まとめて', function () { tries.clear(); go(100); });
      var bDay = E.button('別の日にやり直す', function () { stop(); tries.clear(); keepPrev(); setDay(S.day + 1); sync('別の日の記録を始めました（前の日の平均は灰色の線）．'); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bShot);
      ctl.appendChild(U.buttonRow([bMany, bDay], 'btnrow'));
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '10 回当てると？',
          look: '1 日目に 10 回だけ光を当てます．当たった場所（壁の上の点）の散らばり方を見ます．',
          run: function (done) { setup(0, null); play(take(10), 320, done); },
          learned: function () { var near = S.xs.filter(function (x) { return Math.abs(x) <= 1; }).length; return '10 回のうち ' + near + ' 回は正面から 1 目盛りの中に当たりましたが，いちばん遠いものは ' + num(S.tr.maxAbs()) + ' 目盛りも離れた所に当たりました．たいていは正面の近くですが，ときどき，とても遠くに当たります．'; } },
        { label: '1000 回当てると？',
          look: '1 日目に 1000 回当てます．下の図で，平均（実線）と真ん中の値（破線）の動きを比べます．',
          run: function (done) { setup(0, null); play(take(1000), 0, done); },
          learned: function () { return '1000 回当てても，平均は ' + num(S.tr.mean()) + ' で，正面（0）から大きく外れています．とても遠くに当たった 1 回（' + num(S.tr.maxAbs()) + ' 目盛り）が，平均を大きく引っぱるからです．真ん中の値は ' + num(S.tr.median()) + ' で，正面の近くに落ち着いています．'; } },
        { label: '別の日にもう一度？',
          look: '2 日目に 1000 回当てます．灰色の線（1 日目の平均）と比べます．',
          run: function (done) {
            var t0 = lightTrace(lightShots(0, 1000));
            setup(1, { means: t0.means.slice(), mean: t0.mean(), day: 1 }); play(take(1000), 0, done);
          },
          learned: function () { return '2 日目の 1000 回では，平均は ' + num(S.tr.mean()) + ' でした（1 日目は ' + num(S.prev.mean) + '）．平均は日によって大きく違い，回数を増やしても落ち着きません．真ん中の値は ' + num(S.tr.median()) + ' で，どちらの日も正面の近くです．サイコロ（B）と違って，この光の当たる場所の散らばり方（Cauchy 分布）には，決まった平均の値がないのです．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'mean', deriv: DERIV + '#s2-3' }));

      function keepPrev() { S.prev = S.xs.length ? { means: S.tr.means.slice(), mean: S.tr.mean(), day: S.day + 1 } : null; }
      function setDay(d) { S.day = d; S.rng = lightRng(d); S.xs = []; S.tr = Tracker(); S.beam = null; S.ang = 0; }
      function setup(d, prev) { stop(); setDay(d); S.prev = prev; sync(); draw(); }
      function reset() { setup(0, null); tries.clear(); sync(); draw(); }
      function take(n) { n = Math.min(n, MAX_SHOTS - S.xs.length); var out = []; for (var i = 0; i < n; i++) out.push(D.sample(S.rng)); return out; }
      function go(n) {
        stop();
        var list = take(n);
        if (!list.length) { sync('記録できるのは ' + MAX_SHOTS + ' 回までです．「別の日にやり直す」か「最初から」を押してください．'); return; }
        play(list, n === 1 ? 900 : 0, null);
      }
      function add(x) { S.xs.push(x); S.tr.add(x); S.beam = x; }
      function play(list, per, done) {
        setBusy(true);
        if (U.reducedMotion()) { list.forEach(add); S.ang = angleOf(S.beam); finish(done); return; }
        var k = 0, at = 0;
        /* 別のタブへ移って再生を止めたときも，引いた分は全部記録に足す（乱数の列をくわしい表示 ② とそろえておく） */
        flush = function () { if (per > 0) k = at; while (k < list.length) add(list[k++]); S.ang = angleOf(S.beam); };
        if (per > 0) {
          (function next() {
            at = k;
            if (k >= list.length) { flush = null; finish(done); return; }
            var x = list[k++], a0 = S.ang, a1 = angleOf(x);
            S.beam = null;
            player = E.anim(per, function (t) {
              /* ライトが回って止まる → 光が伸びて壁に当たる */
              var u = Math.min(1, t / 0.5); S.ang = a0 + (a1 - a0) * u;
              if (t >= 0.5) { if (S.beam === null) S.pend = x; S.beamT = Math.min(1, (t - 0.5) / 0.4); }
              draw();
            }, function () { player = null; S.ang = a1; S.pend = null; add(x); S.beamT = 1; next(); });
          })();
          return;
        }
        player = E.anim(list.length >= 1000 ? 2400 : 1600, function (t) {
          var want = Math.round(t * list.length);
          while (k < want) add(list[k++]);
          if (S.beam !== null) S.ang = angleOf(S.beam);
          draw();
        }, function () { player = null; flush(); flush = null; finish(done); });
      }
      var flush = null;
      function finish(done) { S.beamT = 1; S.pend = null; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { [bShot, bMany].forEach(function (x) { x.disabled = b || S.xs.length >= MAX_SHOTS; }); bDay.disabled = b; }

      function sync(msg) {
        var n = S.tr.n();
        E.readout(read, [
          { label: '光を当てた回数', value: n + ' 回', note: (S.day + 1) + ' 日目' + (msg ? '．' + msg : '') },
          { label: '当たった場所の平均', value: n ? num(S.tr.mean()) : '—', note: '正面が 0．1 目盛り ＝ ライトから壁までの距離' },
          { label: '当たった場所の真ん中の値（中央値）', value: n ? num(S.tr.median()) : '—', note: '小さい順に並べたときの真ん中' }]);
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.66, narrow: 1.02, minHeight: 360, maxHeight: 520 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, n = S.tr.n();
        var X0 = 16, X1 = W - 16, cx = (X0 + X1) / 2;
        /* 上：壁とライト．1 目盛り ＝ ライトから壁までの距離（図の上でも同じ長さにして，光の向きを本物どおりに描く） */
        var R = narrow ? 4 : 6, unit = (X1 - X0) / (2 * R);
        var stripTop = 28, stripH = narrow ? 58 : 66, wallY = stripTop + stripH, lampY = wallY + unit;
        var PXw = function (x) { return cx + x * unit; };
        lbl(c, 'ライトは毎回，壁のほうのでたらめな向きを向きます', X0, 10, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left' });
        /* 記録の帯（当たった場所に点を積む） */
        c.save(); c.fillStyle = '#f4f6f9'; c.fillRect(X0, stripTop, X1 - X0, stripH); c.restore();
        var d = narrow ? 5 : 6, cnt = {}, outL = 0, outR = 0, maxLev = 0, pts = [];
        S.xs.forEach(function (x) {
          if (x < -R) { outL++; return; } if (x > R) { outR++; return; }
          var b = Math.floor((PXw(x) - X0) / d); cnt[b] = (cnt[b] || 0) + 1; maxLev = Math.max(maxLev, cnt[b]); pts.push([b, cnt[b] - 1]);
        });
        var dyl = Math.min(d, (stripH - d) / Math.max(1, maxLev));
        pts.forEach(function (p) { dot(c, X0 + (p[0] + 0.5) * d, wallY - d / 2 - p[1] * dyl, d / 2 - 0.4, col.accent); });
        /* 壁 */
        c.save(); c.fillStyle = '#cfd6de'; c.fillRect(X0, wallY, X1 - X0, 5); c.restore();
        for (var g = -R; g <= R; g++) { line(c, PXw(g), wallY + 5, PXw(g), wallY + 10, '#5c6670', 1); lbl(c, String(g).replace('-', '−'), PXw(g), wallY + 18, { size: 10, color: col.sub }); }
        /* 範囲の外に当たった数 */
        if (outL) lbl(c, '← ' + outL + ' 回', X0 + 2, stripTop + 24, { size: 11, bold: true, color: col.red, align: 'left' });
        if (outR) lbl(c, outR + ' 回 →', X1 - 2, stripTop + 24, { size: 11, bold: true, color: col.red, align: 'right' });
        /* ライトと光 */
        var lx = cx, ly = lampY;
        var bx = S.pend != null ? S.pend : S.beam;
        if (bx !== null && bx !== undefined) {
          var tx = PXw(bx), ex, ey, frac = S.pend != null ? S.beamT : 1;
          var ang = angleOf(bx);
          /* 壁（y = wallY + 5）まで．絵の外なら絵の端で止め，矢じりを付ける */
          var dist = (ly - wallY) / Math.cos(ang), full = Math.min(dist, Math.abs(Math.sin(ang)) > 1e-9 ? (Math.sign(Math.sin(ang)) > 0 ? (X1 - lx) : (lx - X0)) / Math.abs(Math.sin(ang)) : dist);
          ex = lx + Math.sin(ang) * full * frac; ey = ly - Math.cos(ang) * full * frac;
          c.save(); c.strokeStyle = 'rgba(213,94,0,.85)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(lx, ly); c.lineTo(ex, ey); c.stroke(); c.restore();
          if (frac >= 1) {
            if (bx >= -R && bx <= R) U.marker(c, tx, wallY + 2, 'diamond', 10, col.orange, true);
            else lbl(c, (bx > 0 ? '' : '← ') + num(bx) + ' の所' + (bx > 0 ? ' →' : ''), bx > 0 ? X1 - 2 : X0 + 2, stripTop + 40, { size: 11.5, bold: true, color: col.orange, align: bx > 0 ? 'right' : 'left', halo: true });
          }
        }
        /* ライト（向きは S.ang） */
        c.save(); c.translate(lx, ly); c.rotate(S.ang);
        c.fillStyle = '#1f2328'; c.beginPath(); c.moveTo(-7, 2); c.lineTo(7, 2); c.lineTo(4, -12); c.lineTo(-4, -12); c.closePath(); c.fill();
        c.restore();
        dot(c, lx, ly + 4, 5, '#5c6670');
        line(c, lx, wallY + 22, lx, ly - 14, '#9aa3ad', 1, [3, 3]);
        lbl(c, 'ライト（壁から 1 目盛り）', lx + 12, ly + 4, { size: 10.5, color: col.sub, align: 'left' });
        lbl(c, '壁に当たった所（1 回 1 点）', X0 + 4, stripTop + 9, { size: 10.5, color: col.sub, align: 'left' });

        /* 下：平均と真ん中の値の動き．横軸 ＝ 当てた回数，縦軸 ＝ 壁の上の場所 */
        var gTop = ly + (narrow ? 36 : 32), gBot = H - (narrow ? 44 : 40), YR = 3;
        var nMax = Math.max(10, n, S.prev ? S.prev.means.length : 0);
        var GX = function (i) { return X0 + 34 + (i - 1) / Math.max(1, nMax - 1) * (X1 - X0 - 34); };
        var GY = function (v) { return (gTop + gBot) / 2 - Math.max(-YR, Math.min(YR, v)) / YR * (gBot - gTop) / 2; };
        c.save(); c.fillStyle = '#fafbfc'; c.fillRect(X0 + 34, gTop, X1 - X0 - 34, gBot - gTop); c.restore();
        line(c, X0 + 34, GY(0), X1, GY(0), '#5c6670', 1);
        [-YR, -1, 1, YR].forEach(function (v) { line(c, X0 + 34, GY(v), X1, GY(v), 'rgba(31,35,40,.10)', 1); });
        [-YR, 0, YR].forEach(function (v) { lbl(c, (v > 0 ? '+' : '') + String(v).replace('-', '−'), X0 + 30, GY(v), { size: 10, color: col.sub, align: 'right' }); });
        function series(arr, color, w, dash) {
          if (!arr.length) return;
          c.save(); c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash); c.lineJoin = 'round'; c.beginPath();
          var step = Math.max(1, Math.floor(arr.length / 1500));
          for (var i = 0; i < arr.length; i += step) { var x = GX(i + 1), y = GY(arr[i]); if (i) c.lineTo(x, y); else c.moveTo(x, y); }
          c.lineTo(GX(arr.length), GY(arr[arr.length - 1]));
          c.stroke(); c.restore();
          /* 枠の外 */
          var last = arr[arr.length - 1];
          if (Math.abs(last) > YR) U.marker(c, GX(arr.length), GY(last) + (last > 0 ? 6 : -6), last > 0 ? 'triangle' : 'triangleDown', 10, color, true);
        }
        if (S.prev) series(S.prev.means, '#9aa3ad', 1.8, [5, 3]);
        series(S.tr.meds, col.accent, 2.2, [7, 4]);
        series(S.tr.means, col.orange, 2.4, []);
        lbl(c, '横軸：光を当てた回数（' + nMax + ' 回まで）', (X0 + X1) / 2 + 17, gBot + 14, { size: narrow ? 10.5 : 11.5, bold: true, color: col.sub });
        lbl(c, '縦軸：壁の上の場所（±3 の外は枠の端に）', (X0 + X1) / 2 + 17, gBot + 30, { size: narrow ? 10 : 11, color: col.sub });
        var L = U.labeler(c, [X0 + 34, gTop, X1, gBot]);
        if (n) {
          L.add('実線：平均 ' + num(S.tr.mean()), X1 - 4, gTop + 10, { size: 11.5, bold: true, color: col.orange, align: 'right', dy: [0, 14] });
          L.add('破線：真ん中の値 ' + num(S.tr.median()), X1 - 4, gBot - 10, { size: 11.5, bold: true, color: col.accent, align: 'right', dy: [0, -14] });
        } else L.add('ここに平均と真ん中の値の動きを描きます', (X0 + X1) / 2 + 17, (gTop + gBot) / 2 - 14, { size: 12, color: col.sub });
        if (S.prev) L.add('灰色の線：' + S.prev.day + ' 日目の平均', X0 + 40, gTop + 10, { size: 11, color: '#4b545e', align: 'left', dy: [0, 14, 28] });
        U.setCanvasLabel(cv, (S.day + 1) + ' 日目．光を当てた回数 ' + n + ' 回．' + (n ? '最後に当たった場所 ' + num(S.beam) + '．当たった場所の平均 ' + num(S.tr.mean()) + '，真ん中の値 ' + num(S.tr.median()) + '．いちばん遠い所 ' + num(S.tr.maxAbs()) + ' 目盛り．' : '') + (S.prev ? '灰色の線は ' + S.prev.day + ' 日目の平均．' : ''));
      }
      sync();
      return { update: function () { draw(); }, hide: function () { if (player) { player.cancel(); player = null; S.pend = null; if (flush) { flush(); flush = null; } S.beamT = 1; setBusy(false); sync(); } }, state: S };
    }

    U.defineScenes({ board: BoardScene, dice: DiceScene, light: LightScene });
  };

  return X;
});
