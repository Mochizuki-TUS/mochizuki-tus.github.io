/* =====================================================================
   regression.easy.js — 回帰と過学習シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./regression.easy.js')
           計算の本体は regression.model.js（makeDataA，makeValidation，fitPoly，evalPoly，rmse，makeDatasets，
           bvSweepLambda，designPoly，bayesPosterior，bayesPredictMany，bayesSamples，stdNormals）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A overfit：点にぴったり合わせた曲線は，新しいデータにも合う？（くわしい表示の ① fit に対応）
     B shake  ：測り直すたびに，曲線の形は変わる？（くわしい表示の ② biasvar に対応）
     C band   ：測る点が増えると，予想の幅はどう変わる？（くわしい表示の ③ bayes に対応）
   たとえは 1 つ：点に沿って曲げる「針金」（曲がりやすさ ＝ 多項式の次数，ブレーキ ＝ 正則化）．
   読む順：lib/mlcore.js → lib/mlui.js → regression.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./regression.model.js') : root.MLModels.Regression;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.RegressionEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;            /* くわしい表示 ①②③ の既定の seed と同じ */
  var NOISE = 1.0;                /* 測定のばらつき（ノイズの標準偏差，%）．くわしい表示の既定と同じ */
  /* 曲線の曲がりやすさ（多項式の次数 d）．まっすぐ ＝ 1 次式，ほどよく ＝ 3 次式，くねくね ＝ 9 次式（本文 図6.1 の d = 1，3，9） */
  var FLEX = { stiff: 1, mid: 3, soft: 9 };
  /* ブレーキ（正則化）の強さ ln λ．A はくわしい表示 ① の操作手順 2 の ln λ = −5，B はくわしい表示 ② の既定の ln λ = −3 */
  var LN_BRAKE_A = -5, LN_BRAKE_B = -3;
  var NPTS = [10, 20, 50];        /* A の手持ちの点の数（10 はくわしい表示 ① の既定） */
  var NSET = 15, MAXSETS = 30;    /* B：1 回の測り直しの点の数（くわしい表示 ② の既定 N = 15），重ねる上限 */
  /* C：ベイズ線形回帰．多項式 3 次，σ = 1.0 %，σ_w = 10（くわしい表示 ③ の既定），ありうる曲線の例 3 本 */
  var BAND = { d: 3, sigma: 1.0, sigmaW: 10, maxPts: 40, nSamples: 3, sRange: [-1.4, 1.4] };
  var WHERE = { all: [-1, 1], low: [-1, 0] };   /* C：測る温度の範囲（s）．全体 ＝ 1100〜1500 °C，低い温度だけ ＝ 1100〜1300 °C */

  function lambdaOf(brake, ln) { return brake ? Math.exp(ln) : 0; }

  /* A：手持ちの点 N 個（くわしい表示 ① と同じ列）に，曲がりやすさ flex の曲線を当てはめる．新しいデータ ＝ 検証データ 200 点 */
  function fitState(flex, brake, N, nGrid) {
    var d = FLEX[flex], lam = lambdaOf(brake, LN_BRAKE_A);
    var train = M.makeDataA(C.rng(SEED), N, NOISE), val = M.makeValidation(SEED, NOISE);
    var f = M.fitPoly(train.s, train.y, d, lam);
    var ok = !!f.w && f.w.every(isFinite);
    var xs = C.linspace(-1, 1, nGrid || 241);
    var ys = ok ? M.evalPoly(f.w, xs) : null;
    var fitTrain = ok ? M.evalPoly(f.w, train.s) : null, fitVal = ok ? M.evalPoly(f.w, val.s) : null;
    var lo = Infinity, hi = -Infinity; if (ys) ys.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); });
    return {
      flex: flex, d: d, brake: !!brake, lambda: lam, N: N, train: train, val: val, w: f.w, ok: ok, unique: f.unique,
      trainRMSE: ok ? f.trainRMSE : NaN, valRMSE: ok ? M.rmse(fitVal, val.y) : NaN, maxAbsW: f.maxAbsW,
      xs: xs, ys: ys, fitTrain: fitTrain, fitVal: fitVal, curveMin: lo, curveMax: hi
    };
  }

  /* B：同じやり方で 15 点ずつ n 回測り直したデータ（くわしい表示 ② の最初の n 組と同じ列）に当てはめた曲線の束．
     bias ＝ √(バイアス²)，spread ＝ √分散（どちらも温度について平均した大きさ，%）．計算は bvSweepLambda（② と同じ） */
  function shakeState(flex, brake, n, lo, hi) {
    var d = FLEX[flex], lam = lambdaOf(brake, LN_BRAKE_B), grid = M.midGrid(M.LIMITS.gridBV);
    var out = { flex: flex, d: d, brake: !!brake, lambda: lam, n: n, grid: grid, preds: [], mean: null, bias2: null, variance: null, bias: null, spread: null, outside: 0, sets: [] };
    if (!n) return out;
    var sets = M.makeDatasets(SEED, n, NSET, NOISE), r = M.bvSweepLambda(sets, d, [lam], grid)[0];
    out.sets = sets; out.preds = r.preds; out.mean = r.mean; out.bias2 = r.bias2; out.bias = Math.sqrt(r.bias2);
    if (n >= 2) { out.variance = r.variance; out.spread = Math.sqrt(r.variance); }
    lo = lo == null ? 66 : lo; hi = hi == null ? 100 : hi;
    out.outside = r.preds.filter(function (p) { return p.some(function (v) { return !(v >= lo && v <= hi); }); }).length;
    return out;
  }

  /* C：1 点ずつ測る．全体 ＝ データ A（くわしい表示 ③ の「データ A から 1 点」と同じ列．seed 20261112），
     低い温度だけ ＝ s を [−1, 0] の一様分布から引き y = g(s) + ε（seed 20261112 + 1） */
  function bandPoints(where, n) {
    var r = C.rng(where === 'low' ? SEED + 1 : SEED), s = [], y = [];
    for (var i = 0; i < n; i++) {
      if (where === 'low') { var ss = r.uniform(WHERE.low[0], WHERE.low[1]), e = r.normal(); s.push(ss); y.push(M.trueA(ss) + NOISE * e); }
      else { var d1 = M.makeDataA(r, 1, NOISE); s.push(d1.s[0]); y.push(d1.y[0]); }
    }
    return { s: s, y: y };
  }
  /* 事後分布からの標本に使う z（くわしい表示 ③ の最初の標本と同じ：seed + 7 の 10×13 個の先頭） */
  function bandZ() { return M.stdNormals(C.rng((SEED + 7) >>> 0), M.LIMITS.nSamples[1], 13).slice(0, BAND.nSamples).map(function (z) { return z.slice(0, BAND.d + 1); }); }
  /* 予測：平均，知識不足の帯の半幅 2√(φᵀS_Nφ)（曲線が通りそうな幅），観測値の帯の半幅 2√(σ² + φᵀS_Nφ)（次の 1 回の測定が出そうな幅），標本の曲線 */
  function bandState(where, n, xs) {
    var P = bandPoints(where, n), n1 = BAND.d + 1;
    var post = M.bayesPosterior(M.designPoly(P.s, BAND.d), P.y, BAND.sigma, BAND.sigmaW, n1);
    if (!post.ok) return { ok: false, reason: post.reason, pts: P, n: n };
    xs = xs || C.linspace(BAND.sRange[0], BAND.sRange[1], 141);
    var Phi = M.designPoly(xs, BAND.d), pr = M.bayesPredictMany(post, Phi);
    var Ws = M.bayesSamples(post, bandZ());
    return {
      ok: true, where: where, n: n, pts: P, xs: xs,
      mean: pr.map(function (p) { return p.mean; }),
      halfW: pr.map(function (p) { return 2 * Math.sqrt(p.varW); }),
      halfY: pr.map(function (p) { return 2 * Math.sqrt(p.varY); }),
      samples: Ws.map(function (w) { return M.predict(Phi, w); }),
      at: function (s) { var p = M.bayesPredict(post, M.designPoly([s], BAND.d)[0]); return { mean: p.mean, halfW: 2 * Math.sqrt(p.varW), halfY: 2 * Math.sqrt(p.varY) }; }
    };
  }

  /* 温度 ↔ s（本文の規格化 s = (T − 1300)/200） */
  function sOfT(T) { return (T - 1300) / 200; }
  /* 表示の数の丸め（2〜3 桁）．外れ（%）：0.855 → "0.86"，14.8 → "14.8"．幅（±%）：23.0 → "23"，6.70 → "6.7"，0.785 → "0.79" */
  function pctText(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) < 0.005) return '0'; return Math.abs(v) < 10 ? v.toFixed(2) : Math.abs(v) < 100 ? v.toFixed(1) : String(Math.round(v)); }
  function halfText(v) { if (!isFinite(v)) return '—'; return v >= 10 ? String(Math.round(v)) : v >= 1 ? v.toFixed(1) : v.toFixed(2); }

  var X = {
    SEED: SEED, NOISE: NOISE, FLEX: FLEX, LN_BRAKE_A: LN_BRAKE_A, LN_BRAKE_B: LN_BRAKE_B, NPTS: NPTS, NSET: NSET, MAXSETS: MAXSETS, BAND: BAND, WHERE: WHERE,
    lambdaOf: lambdaOf, fitState: fitState, shakeState: shakeState, bandPoints: bandPoints, bandZ: bandZ, bandState: bandState,
    sOfT: sOfT, pctText: pctText, halfText: halfText
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'regression-derivation.html';
    var INK = '#15202b', SUB = '#5c6670', FAINT = '#9aa3ad', TRUE = '#6b7480', NEWC = '#4a5560', MISS = col.red;
    var FLEXNAME = { stiff: 'Straight', mid: 'Moderate', soft: 'Wiggly' };

    function intText(v) { var r = Math.round(v); return (r < 0 ? '−' : '') + Math.abs(r); }
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    /* 札の飾り：まっすぐ・ほどよく・くねくねの線（64×30 の SVG） */
    function flexIcon(v) {
      var pts = [];
      for (var i = 0; i <= 40; i++) {
        var u = i / 40, y;
        if (v === 'stiff') y = 24 - 16 * u;
        else if (v === 'mid') y = 24 - 22 * Math.sin(u * 1.9) + 4 * u;
        else y = 15 - 11 * Math.sin(u * 14.5) * (0.35 + 0.65 * Math.abs(2 * u - 1));
        pts.push((2 + u * 60).toFixed(1) + ',' + Math.max(2, Math.min(28, y)).toFixed(1));
      }
      return '<svg viewBox="0 0 64 30" focusable="false"><polyline points="' + pts.join(' ') + '" fill="none" stroke="#0f4c81" stroke-width="2.2" stroke-linejoin="round"/></svg>';
    }
    /* 手で条件を変えたとき，前の「やってみよう」の「わかったこと」を隠す（画面と食い違わないように） */
    function forget(tries) { if (tries) { tries.clear(); if (U.postHeightLater) U.postHeightLater(); } }
    function setToggle(b, on, onText, offText) { b.textContent = on ? onText : offText; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); }

    /* ---- 共通の枠：横軸は焼く温度（°C），縦軸は詰まりぐあい（%） ---- */
    function frame(c, box, sR, yR, narrow, opt) {
      opt = opt || {};
      var X0 = box[0], Y0 = box[1], X1 = box[2], Y1 = box[3];
      var PX = function (s) { return X0 + (s - sR[0]) / (sR[1] - sR[0]) * (X1 - X0); };
      var PY = function (v) { return Y1 - (v - yR[0]) / (yR[1] - yR[0]) * (Y1 - Y0); };
      c.save();
      c.fillStyle = '#fff'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      if (opt.shade) opt.shade.forEach(function (r) { c.fillStyle = 'rgba(107,116,128,.10)'; c.fillRect(PX(r[0]), Y0, PX(r[1]) - PX(r[0]), Y1 - Y0); });
      c.strokeStyle = 'rgba(31,35,40,.08)'; c.lineWidth = 1;
      [70, 80, 90, 100].forEach(function (v) { if (v > yR[0] && v <= yR[1]) { c.beginPath(); c.moveTo(X0, PY(v) + 0.5); c.lineTo(X1, PY(v) + 0.5); c.stroke(); } });
      c.strokeStyle = SUB; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X0, Y1 + 0.5); c.lineTo(X1, Y1 + 0.5); c.stroke();
      var temps = narrow ? [1100, 1300, 1500] : [1100, 1200, 1300, 1400, 1500];
      temps.forEach(function (T) { var x = PX(sOfT(T)); c.beginPath(); c.moveTo(x, Y1); c.lineTo(x, Y1 + 5); c.stroke(); });
      c.restore();
      temps.forEach(function (T) { U.label(c, T + ' °C', PX(sOfT(T)), Y1 + 13, { size: 10.5, color: SUB, halo: false }); });
      U.label(c, 'Firing temperature →', X1, Y1 + 28, { size: narrow ? 10.5 : 11, bold: true, color: SUB, align: 'right', halo: false });
      [70, 80, 90, 100].forEach(function (v) { if (v >= yR[0] && v <= yR[1]) U.label(c, String(v), X0 - 4, PY(v), { size: 10.5, color: SUB, align: 'right', halo: false }); });
      U.label(c, '↑ How tightly packed after firing (%)', X0 - 30, Y0 - 11, { size: narrow ? 10.5 : 11, bold: true, color: SUB, align: 'left', halo: false });
      if (yR[1] >= 100 && !opt.noFull) U.label(c, '100 = no gaps', X1 - 4, PY(100) + 9, { size: 10, color: SUB, align: 'right', halo: false });
      return { PX: PX, PY: PY, box: box };
    }
    function clipBox(c, box) { c.beginPath(); c.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.clip(); }
    function pathLine(c, xs, ys, PX, PY, color, w, dash, alpha) {
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha; c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []); c.lineJoin = 'round'; c.beginPath();
      for (var i = 0; i < xs.length; i++) { var py = Math.max(-5000, Math.min(5000, PY(ys[i]))); if (i) c.lineTo(PX(xs[i]), py); else c.moveTo(PX(xs[i]), py); }
      c.stroke(); c.restore();
    }
    function bandFill(c, xs, lo, hi, PX, PY, fill) {
      c.save(); c.beginPath();
      for (var i = 0; i < xs.length; i++) { var py = Math.max(-5000, Math.min(5000, PY(hi[i]))); if (i) c.lineTo(PX(xs[i]), py); else c.moveTo(PX(xs[i]), py); }
      for (var k = xs.length - 1; k >= 0; k--) c.lineTo(PX(xs[k]), Math.max(-5000, Math.min(5000, PY(lo[k]))));
      c.closePath(); c.fillStyle = fill; c.fill(); c.restore();
    }
    function lerpArr(a, b, t) { return b.map(function (v, i) { return a ? a[i] + (v - a[i]) * t : v; }); }

    /* ---------------------------------------------------------------
       A：点にぴったり合わせた曲線は，新しいデータにも合う？
       --------------------------------------------------------------- */
    function OverfitScene(panel) {
      var S = { flex: 'mid', brake: false, N: 10, tested: false, prev: null, morph: 1, drop: 1, grow: 1, prevBars: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      var F = fitState(S.flex, S.brake, S.N);
      var order = null;   /* 新しいデータが現れる順（絵の動きだけ．固定の seed で並べ替え） */
      (function () { var r = C.rng(SEED + 11), idx = []; for (var i = 0; i < F.val.s.length; i++) idx.push(i); for (var j = idx.length - 1; j > 0; j--) { var k = Math.floor(r.uniform() * (j + 1)), t = idx[j]; idx[j] = idx[k]; idx[k] = t; } order = idx; })();
      function stop() { if (player) { player.cancel(); player = null; } S.morph = 1; S.drop = 1; S.grow = 1; setBusy(false); }

      var bMain = E.mainButton('▶ Test on new data', function () { forget(tries); stop(); test(null); });
      var bBrake = E.button('Brake (regularization): off', function () { forget(tries); change({ brake: !S.brake }); });
      var bReset = E.button('Start over', function () { reset(); });
      var pick = E.choice({
        label: 'How easily the curve bends (how soft the wire is)',
        options: [
          { value: 'stiff', label: 'Straight', sub: 'does not bend', icon: flexIcon('stiff') },
          { value: 'mid', label: 'Moderate', sub: 'bends a little', icon: flexIcon('mid') },
          { value: 'soft', label: 'Wiggly', sub: 'bends a lot', icon: flexIcon('soft') }],
        value: S.flex, onChange: function (v) { forget(tries); change({ flex: v }); }
      });
      var pickN = E.choice({
        label: 'Number of points at hand',
        options: NPTS.map(function (n) { return { value: n, label: n + ' points' }; }),
        value: S.N, onChange: function (v) { forget(tries); change({ N: +v }); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bBrake], 'btnrow'));
      ctl.appendChild(pick.el); ctl.appendChild(pickN.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'What if the curve is wiggly?',
          look: 'Keep the 10 points at hand, make the curve “Wiggly,” and test it on new data. Compare the lengths of the two bars.',
          run: function (done) { setup({ flex: 'soft', brake: false, N: 10 }, done); },
          learned: function () { var m = fitState('mid', false, 10); return 'The wiggly curve passes through all 10 points at hand, so its miss there is almost 0. But its miss on new data is ' + pctText(F.valRMSE) + ' %, more than 10 times that of “Moderate” (' + pctText(m.valRMSE) + ' %). This is because it swings widely between the points and has memorized even the scatter of each measurement. This is called overfitting.'; } },
        { label: 'What if you put on the brake?',
          look: 'Keep the curve wiggly and put on a brake (regularization) that dislikes shapes that swing widely. Watch how the curve swings and the two bars.',
          run: function (done) { setup({ flex: 'soft', brake: true, N: 10 }, done); },
          learned: function () { return 'Even with the same wiggly curve, putting on the brake removes the large swings, and the miss on new data falls to ' + pctText(F.valRMSE) + ' %. The miss on the points at hand rises to ' + pctText(F.trainRMSE) + ' %, but the curve fits new data better that way.'; } },
        { label: 'What if there are 50 points?',
          look: 'Keep the curve wiggly with no brake, and use 50 points at hand. Watch how the curve swings and its miss on new data.',
          run: function (done) { setup({ flex: 'soft', brake: false, N: 50 }, done); },
          learned: function () { var t = fitState('soft', false, 10); return 'With 50 points at hand, even the wiggly curve no longer has places where it swings widely between the points, and the miss on new data became ' + pctText(F.valRMSE) + ' % (with 10 points it was ' + pctText(t.valRMSE) + ' %). The more points there are, the less even an easily bending curve misses.'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'fit', deriv: DERIV + '#s2-1' }));

      function bars() { return { tr: F.trainRMSE, va: F.valRMSE }; }
      /* 条件を変える：曲線を前の形から新しい形へ動かす．試したあとなら新しいデータの棒も動かす */
      function change(o, done) {
        stop();
        var old = F, oldBars = bars();
        if (o.flex != null) { S.flex = o.flex; pick.set(o.flex, true); }
        if (o.brake != null) S.brake = o.brake;
        if (o.N != null) { S.N = o.N; pickN.set(o.N, true); }
        F = fitState(S.flex, S.brake, S.N);
        S.prev = old.ok ? { ys: old.ys, N: old.N } : null; S.prevBars = oldBars;
        sync();
        if (!F.ok) { sync('The calculation failed. Press “Start over” to try again.'); draw(); if (done) done(); return; }
        setBusy(true); S.morph = 0;
        player = E.anim(650, function (t) { S.morph = t; draw(); }, function () { player = null; S.morph = 1; setBusy(false); sync(); draw(); if (done) done(); });
      }
      /* 新しいデータ（200 点）を降らせて，2 本目の棒を伸ばす */
      function test(done) {
        S.tested = true; S.prev = null; setBusy(true); S.drop = 0; S.grow = 0; sync();
        player = E.anim(1500, function (t) { S.drop = Math.min(1, t / 0.7); S.grow = Math.max(0, (t - 0.7) / 0.3); draw(); },
          function () { player = null; S.drop = 1; S.grow = 1; setBusy(false); sync(); draw(); if (done) done(); });
      }
      function setup(o, done) {
        stop(); S.tested = false; S.prevBars = null;
        setToggle(bBrake, !!o.brake, 'Brake (regularization): on', 'Brake (regularization): off');
        var same = o.flex === S.flex && !!o.brake === S.brake && o.N === S.N;
        if (same) { sync(); draw(); test(done); return; }
        change(o, function () { test(done); });
      }
      function reset() {
        stop(); S.flex = 'mid'; S.brake = false; S.N = 10; S.tested = false; S.prev = null; S.prevBars = null;
        pick.set('mid', true); pickN.set(10, true); F = fitState(S.flex, S.brake, S.N); tries.clear(); sync(); draw();
      }
      function setBusy(b) { bMain.disabled = b; }

      function sync(msg) {
        setToggle(bBrake, S.brake, 'Brake (regularization): on', 'Brake (regularization): off');
        E.readout(read, [
          { label: 'Miss on the ' + S.N + ' points at hand', value: (F.ok ? pctText(F.trainRMSE) : '—') + ' <small>%</small>', note: 'The size you get by squaring the vertical gaps between the points and the curve, averaging them, and taking the square root (RMSE)' },
          { label: 'Miss on new data (200 points)', value: S.tested && S.grow >= 1 ? pctText(F.valRMSE) + ' <small>%</small>' : '?', note: S.tested ? '' : 'Press “▶ Test on new data” to find out' },
          { label: 'Shape of the curve', value: FLEXNAME[S.flex] + (S.brake ? ' + brake' : ''), note: 'Degree-' + F.d + ' polynomial (' + (F.d + 1) + ' coefficients)' + (msg ? '. ' + msg : '') }]);
      }

      function draw() {
        var G = E.fit(cv, { aspect: 0.74, narrow: 0.9, minHeight: 320, maxHeight: 560 }), c = G.c, W = G.W, H = G.H;
        var narrow = W < 520, barsH = narrow ? 100 : 122;
        var box = [narrow ? 30 : 36, 30, W - (narrow ? 22 : 26), H - barsH - 40];
        var yR = [66, 100], fr = frame(c, box, [-1, 1], yR, narrow), PX = fr.PX, PY = fr.PY;
        var ys = S.prev && S.morph < 1 ? lerpArr(S.prev.ys, F.ys, S.morph) : F.ys;
        var L = U.labeler(c, [box[0], box[1], box[2], box[3]]);
        /* 読み方（左上） */
        var hint1 = 'Red vertical lines = misses', hint2 = 'Shorter = better fit';
        L.add(hint1, box[0] + 6, box[1] + 10, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', dy: [0] });
        L.add(hint2, box[0] + 6, box[1] + 25, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', dy: [0] });
        c.save(); clipBox(c, box);
        /* 本当の関係 */
        var xt = C.linspace(-1, 1, 161);
        pathLine(c, xt, xt.map(M.trueA), PX, PY, TRUE, 2, [7, 5]);
        /* 新しいデータ（試したあと） */
        if (S.tested && F.ok) {
          var nShow = Math.round(S.drop * order.length);
          for (var a = 0; a < nShow; a++) {
            var i = order[a], local = Math.min(1, (S.drop * order.length - a) / 18), yv = F.val.y[i];
            var py = PY(yv) - (1 - local) * 30;
            if (local >= 1) { c.save(); c.globalAlpha = 0.35; c.strokeStyle = MISS; c.lineWidth = 1; c.beginPath(); c.moveTo(PX(F.val.s[i]), PY(yv)); c.lineTo(PX(F.val.s[i]), Math.max(-5000, Math.min(5000, PY(F.fitVal[i])))); c.stroke(); c.restore(); }
            c.save(); c.globalAlpha = 0.35 + 0.5 * local; U.marker(c, PX(F.val.s[i]), py, 'plus', 6, NEWC, true, { width: 1.4, halo: false }); c.restore();
          }
        }
        /* 1 つ前の曲線（薄く）といまの曲線 */
        if (S.prev && S.morph < 1) pathLine(c, F.xs, S.prev.ys, PX, PY, FAINT, 2, [6, 4], 1 - S.morph * 0.6);
        if (ys) pathLine(c, F.xs, ys, PX, PY, col.accent, 3, []);
        /* 手持ちの点と外れの線 */
        if (F.ok) {
          var fitT = S.prev && S.morph < 1 ? null : F.fitTrain;
          for (var k = 0; k < F.train.s.length; k++) {
            if (fitT) { c.save(); c.strokeStyle = MISS; c.lineWidth = 2; c.beginPath(); c.moveTo(PX(F.train.s[k]), PY(F.train.y[k])); c.lineTo(PX(F.train.s[k]), Math.max(-5000, Math.min(5000, PY(fitT[k])))); c.stroke(); c.restore(); }
            U.marker(c, PX(F.train.s[k]), PY(F.train.y[k]), 'circle', narrow ? 9 : 10, col.orange, true);
          }
        }
        c.restore();
        /* 名札 */
        L.block(box[0], box[3] - 2, box[2], H);
        F.train.s.forEach(function (s, k) { L.block(PX(s) - 5, PY(F.train.y[k]) - 5, PX(s) + 5, PY(F.train.y[k]) + 5); });
        var kq = Math.round(F.xs.length * 0.2), yq = ys ? ys[kq] : NaN;
        if (isFinite(yq) && yq > yR[0] + 2 && yq < yR[1] - 2) L.add('Fitted curve', PX(F.xs[kq]), PY(yq) + 16, { color: col.accent, size: 12, bold: true, dy: [0, 14, -30, 28] });
        L.add('True relation (made up)', PX(0.62), PY(M.trueA(0.62)) + 18, { color: TRUE, size: 11, dy: [0, 14, 28, -30] });
        L.add('● Points at hand', box[0] + 6, box[1] + 42, { color: col.orange, size: 11, bold: true, align: 'left', dy: [0, 14] });
        if (S.tested) L.add('+ New data', box[0] + 6, box[1] + 57, { color: NEWC, size: 11, bold: true, align: 'left', dy: [0, 14] });
        if (F.ok && (F.curveMin < yR[0] || F.curveMax > yR[1]) && S.morph >= 1) L.add('The curve swings outside the frame (' + intText(F.curveMin) + ' to ' + intText(F.curveMax) + ' %)', (box[0] + box[2]) / 2, box[3] - 12, { color: col.red, size: narrow ? 10.5 : 11.5, bold: true, dy: [0, -14, -28] });
        drawBars(c, W, H, barsH, narrow);
        cv.setAttribute('role', 'img');
        cv.setAttribute('aria-label', 'A picture of a curve fitted to the ' + S.N + ' points at hand: “' + FLEXNAME[S.flex] + (S.brake ? ' + brake' : '') + '” (degree-' + F.d + ' polynomial). Miss on the points at hand: ' + pctText(F.trainRMSE) + ' %. ' + (S.tested ? 'Miss on 200 points of new data: ' + pctText(F.valRMSE) + ' %. ' : 'Not yet tested on new data. ') + (F.ok && (F.curveMin < yR[0] || F.curveMax > yR[1]) ? 'The curve swings outside the frame.' : ''));
      }
      /* 下の 2 本の棒：手持ちでの外れ／新しいデータでの外れ（横軸 0〜8 %．8 % を超えると はみ出し） */
      function drawBars(c, W, H, barsH, narrow) {
        var top = H - barsH + 6, bx0 = narrow ? 12 : 18, bx1 = W - (narrow ? 70 : 84), MAXV = 8;
        var BX = function (v) { return bx0 + Math.min(v, MAXV) / MAXV * (bx1 - bx0); };
        var rowH = narrow ? 31 : 36, barH = narrow ? 12 : 14;
        c.save(); c.strokeStyle = 'rgba(31,35,40,.12)'; c.beginPath(); c.moveTo(8, top - 6.5); c.lineTo(W - 8, top - 6.5); c.stroke(); c.restore();
        var b = bars(), pb = S.prevBars, xs1 = BX(NOISE), drewPrev = false;
        /* 「測るたびのばらつき」（1 %）の縦の点線：棒の所にだけ描く（文字に重ねない） */
        function sigmaSeg(yb) { c.save(); c.strokeStyle = col.purple; c.lineWidth = 1.6; c.setLineDash([2, 2]); c.beginPath(); c.moveTo(xs1 + 0.5, yb - 3); c.lineTo(xs1 + 0.5, yb + barH + 3); c.stroke(); c.restore(); }
        var rows = [
          { name: '● Miss on the ' + S.N + ' points at hand', v: S.prev && S.morph < 1 && pb ? pb.tr + (b.tr - pb.tr) * S.morph : b.tr, prev: pb ? pb.tr : null, color: col.orange, show: true },
          { name: '+ Miss on new data', v: S.tested ? (S.prev && S.morph < 1 && pb ? pb.va + (b.va - pb.va) * S.morph : b.va * S.grow) : null, prev: pb && S.tested ? pb.va : null, color: NEWC, show: S.tested, hatch: true }];
        rows.forEach(function (r, j) {
          var y = top + j * rowH;
          U.label(c, r.name, bx0, y + 4, { size: narrow ? 11 : 12, bold: true, color: j ? NEWC : col.orange, align: 'left', halo: false });
          var yb = y + 12;
          c.save(); c.fillStyle = '#f1f3f6'; c.fillRect(bx0, yb, bx1 - bx0, barH); c.restore();
          if (r.prev != null && isFinite(r.prev) && Math.abs(r.prev - b[j ? 'va' : 'tr']) > 1e-9) { c.save(); c.strokeStyle = FAINT; c.setLineDash([4, 3]); c.lineWidth = 1.2; c.strokeRect(bx0 + 0.5, yb - 2.5, BX(r.prev) - bx0, barH + 5); c.restore(); drewPrev = true; }
          if (r.v == null) { U.label(c, '? (not tested yet)', bx0 + 8, yb + barH / 2, { size: 11, color: SUB, align: 'left' }); return; }
          var xe = BX(r.v);
          c.save();
          if (r.hatch) {
            c.fillStyle = 'rgba(74,85,96,.18)'; c.fillRect(bx0, yb, xe - bx0, barH);
            c.beginPath(); c.rect(bx0, yb, xe - bx0, barH); c.clip(); c.strokeStyle = NEWC; c.lineWidth = 1.3;
            for (var hx = bx0 - barH; hx < xe; hx += 6) { c.beginPath(); c.moveTo(hx, yb + barH); c.lineTo(hx + barH, yb); c.stroke(); }
          } else { c.fillStyle = r.color; c.fillRect(bx0, yb, xe - bx0, barH); }
          c.restore();
          c.save(); c.strokeStyle = r.color; c.lineWidth = 1.4; c.strokeRect(bx0 + 0.5, yb + 0.5, Math.max(0, xe - bx0 - 1), barH - 1); c.restore();
          sigmaSeg(yb);
          var over = r.v > MAXV;
          if (over) { c.save(); c.fillStyle = col.red; c.beginPath(); c.moveTo(bx1 + 2, yb - 3); c.lineTo(bx1 + 12, yb + barH / 2); c.lineTo(bx1 + 2, yb + barH + 3); c.closePath(); c.fill(); c.restore(); }
          var lx = over ? bx1 + 15 : xe + 6; if (!over && lx < xs1 + 5 && lx + 44 > xs1) lx = xs1 + 5;
          U.label(c, pctText(r.v) + ' %', lx, yb + barH / 2, { size: 12, bold: true, color: over ? col.red : INK, align: 'left' });
        });
        /* 目盛りと「測るたびのばらつき」の線 */
        var yAx = top + 2 * rowH + (narrow ? 0 : 2);
        c.save(); c.strokeStyle = SUB; c.lineWidth = 1;
        [0, 2, 4, 6, 8].forEach(function (v) { c.beginPath(); c.moveTo(BX(v) + 0.5, yAx); c.lineTo(BX(v) + 0.5, yAx + 4); c.stroke(); });
        c.restore();
        [0, 2, 4, 6, 8].forEach(function (v) { U.label(c, v + (v === 8 ? ' %' : ''), BX(v), yAx + 11, { size: 10, color: SUB, halo: false }); });
        U.label(c, '┆ 1 % = measurement scatter', xs1 - 3, yAx + (narrow ? 23 : 25), { size: narrow ? 10 : 10.5, color: col.purple, align: 'left', halo: false });
        if (drewPrev) U.label(c, 'Dashed box = previous miss', W - 8, yAx + (narrow ? 23 : 25), { size: 10, color: SUB, align: 'right', halo: false });
      }

      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.morph = 1; S.drop = 1; S.grow = 1; setBusy(false); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：測り直すたびに，曲線の形は変わる？
       --------------------------------------------------------------- */
    function ShakeScene(panel) {
      var YR = [66, 100];
      var S = { flex: 'mid', brake: false, n: 0, appear: 1, fade: 1 };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      var B = shakeState(S.flex, S.brake, 0, YR[0], YR[1]);
      function stop() { if (player) { player.cancel(); player = null; } S.appear = 1; S.fade = 1; setBusy(false); }
      var bMain = E.mainButton('▶ Measure again and fit a curve', function () { forget(tries); add(1, 700, null); });
      var bTen = E.button('10 times at once', function () { forget(tries); add(10, 150, null); });
      var bBrake = E.button('Brake (regularization): off', function () { forget(tries); stop(); S.brake = !S.brake; recompute(); });
      var bReset = E.button('Start over', function () { reset(); });
      var pick = E.choice({
        label: 'How easily the curve bends (how soft the wire is)',
        options: [
          { value: 'stiff', label: 'Straight', sub: 'does not bend', icon: flexIcon('stiff') },
          { value: 'mid', label: 'Moderate', sub: 'bends a little', icon: flexIcon('mid') },
          { value: 'soft', label: 'Wiggly', sub: 'bends a lot', icon: flexIcon('soft') }],
        value: S.flex, onChange: function (v) { forget(tries); stop(); S.flex = v; recompute(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bTen, bBrake], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'What if you measure again 10 times (wiggly)?',
          look: 'Make the curve “Wiggly” and measure again 10 times. See how widely the bundle of thin lines spreads.',
          run: function (done) { setup('soft', false, done); },
          learned: function () { return 'The wiggly curve changes its shape a lot each time you measure again, and ' + B.outside + ' of the 10 curves swung outside the frame. This is because the curve is pushed around by the scatter in the 15 measured points. The size of this “change each time you measure again” is called the variance.'; } },
        { label: 'What if you measure again 10 times (straight)?',
          look: 'Make the curve “Straight” and measure again 10 times. Compare the thick mean line with the gray dashed line (the true relation).',
          run: function (done) { setup('stiff', false, done); },
          learned: function () { return 'A straight line cannot show the bend where the packing levels off at high temperatures. However many times you measure again, the mean line stays off from the true relation (off by about ' + pctText(B.bias) + ' %). This steady miss, which does not shrink when you measure again, is called the bias.'; } },
        { label: 'What if you measure again 10 times (wiggly + brake)?',
          look: 'Keep the curve “Wiggly,” put on the brake (regularization) that dislikes shapes that swing widely, and measure again 10 times.',
          run: function (done) { setup('soft', true, done); },
          learned: function () { return 'With the brake on, none of the wiggly curves swings outside the frame any more (' + B.outside + ' curves), the spread stays at ' + pctText(B.spread) + ' %, and the offset of the mean line stays at ' + pctText(B.bias) + ' %. What matters is the balance between how easily the curve bends and the force that keeps it from swinging too much.'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'biasvar', deriv: DERIV + '#s2-2' }));

      function recompute() { B = shakeState(S.flex, S.brake, S.n, YR[0], YR[1]); sync(); S.fade = 0; player = E.anim(380, function (t) { S.fade = t; draw(); }, function () { player = null; S.fade = 1; draw(); }); }
      function setup(flex, brake, done) { stop(); S.flex = flex; pick.set(flex, true); S.brake = brake; S.n = 0; B = shakeState(S.flex, S.brake, 0, YR[0], YR[1]); sync(); draw(); add(10, 160, done); }
      function reset() { stop(); S.flex = 'mid'; pick.set('mid', true); S.brake = false; S.n = 0; B = shakeState(S.flex, S.brake, 0, YR[0], YR[1]); tries.clear(); sync(); draw(); }
      /* k 回測り直す．1 回ごとに点が現れ，曲線が左から右へ描かれる（per ms） */
      function add(k, per, done) {
        stop();
        k = Math.min(k, MAXSETS - S.n);
        if (k <= 0) { sync('You can overlay up to ' + MAXSETS + ' curves. Press “Start over” to try again.'); if (done) done(); return; }
        setBusy(true);
        if (U.reducedMotion()) { S.n += k; B = shakeState(S.flex, S.brake, S.n, YR[0], YR[1]); finish(done); return; }
        var left = k;
        (function next() {
          if (left <= 0) { finish(done); return; }
          left--; S.n++; B = shakeState(S.flex, S.brake, S.n, YR[0], YR[1]); S.appear = 0;
          player = E.anim(per, function (t) { S.appear = t; draw(); }, function () { player = null; S.appear = 1; next(); });
        })();
      }
      function finish(done) { S.appear = 1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { bMain.disabled = b || S.n >= MAXSETS; bTen.disabled = b || S.n >= MAXSETS; }
      function big(v) { return v == null ? '—' : v > 10 ? 'more than 10' : pctText(v) + ' <small>%</small>'; }

      function sync(msg) {
        setToggle(bBrake, S.brake, 'Brake (regularization): on', 'Brake (regularization): off');
        E.readout(read, [
          { label: 'Curves overlaid', value: S.n + ' curves', note: 'Each curve uses 15 newly measured points. ' + FLEXNAME[S.flex] + (S.brake ? ' + brake' : '') + ' (degree-' + B.d + ' polynomial)' + (msg ? '. ' + msg : '') },
          { label: 'Spread among the curves (variance)', value: S.n >= 2 ? big(B.spread) : '—', note: S.n >= 2 ? 'The spread at each temperature, averaged over all temperatures' + (B.spread > 10 ? ' (swings outside the frame)' : '') : 'Shown once there are 2 curves' },
          { label: 'Offset of the mean line from the true relation (bias)', value: S.n >= 2 ? big(B.bias) : '—', note: S.n >= 2 ? 'The offset at each temperature, averaged over all temperatures' : 'Shown once there are 2 curves' }]);
        setBusy(!!player);
      }

      function draw() {
        var G = E.fit(cv, { aspect: 0.62, narrow: 0.86, minHeight: 290, maxHeight: 480 }), c = G.c, W = G.W, H = G.H;
        var narrow = W < 520;
        var box = [narrow ? 30 : 36, 30, W - (narrow ? 22 : 26), H - 40];
        var fr = frame(c, box, [-1, 1], YR, narrow), PX = fr.PX, PY = fr.PY;
        var L = U.labeler(c, [box[0], box[1], box[2], box[3]]);
        L.add('Thin lines = curve per measurement', box[0] + 6, box[1] + 10, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', dy: [0] });
        L.add('Thick green line = their mean', box[0] + 6, box[1] + 25, { size: narrow ? 10.5 : 11.5, color: col.green, bold: true, align: 'left', dy: [0] });
        c.save(); clipBox(c, box);
        var g = B.grid, xt = C.linspace(-1, 1, 161);
        pathLine(c, xt, xt.map(M.trueA), PX, PY, TRUE, 2.2, [7, 5]);
        var n = B.preds.length, a0 = 0.18 + 0.5 * S.fade;
        for (var i = 0; i < n - 1; i++) pathLine(c, g, B.preds[i], PX, PY, col.sky, 1.4, [], Math.max(0.25, Math.min(0.7, 6 / n)) * (S.fade < 1 ? a0 : 1));
        if (n) {
          var last = B.preds[n - 1], m = Math.max(2, Math.round(S.appear * g.length));
          var ds = B.sets[n - 1];
          ds.s.forEach(function (s, k) { c.save(); c.globalAlpha = Math.min(1, S.appear * 2.5); U.marker(c, PX(s), PY(ds.y[k]), 'circle', narrow ? 8 : 9, col.orange, true); c.restore(); });
          pathLine(c, g.slice(0, m), last.slice(0, m), PX, PY, col.accent, 2.6, []);
          if (n >= 2 && S.appear >= 1) pathLine(c, g, B.mean, PX, PY, col.green, 4, [], 0.95);
        }
        c.restore();
        L.block(box[0], box[3] - 2, box[2], H);
        L.add('True relation (made up)', PX(0.62), PY(M.trueA(0.62)) + 18, { color: TRUE, size: 11, dy: [0, 14, 28, -30] });
        if (n) {
          L.add('● The 15 points just measured', box[0] + 6, box[1] + 42, { color: col.orange, size: 11, bold: true, align: 'left', dy: [0, 14] });
          L.add('━ Curve fitted to those points', box[0] + 6, box[1] + 57, { color: col.accent, size: 11, bold: true, align: 'left', dy: [0, 14] });
          if (n >= 2 && S.appear >= 1) { var km = Math.round(g.length * 0.3), ym = B.mean[km]; if (ym > YR[0] + 2 && ym < YR[1] - 2) L.add('Mean line', PX(g[km]), PY(ym) - 16, { color: col.green, size: 12, bold: true, dy: [0, -14, 14, 28] }); }
          if (B.outside) L.add('Curves that swung outside the frame: ' + B.outside + '', (box[0] + box[2]) / 2, box[3] - 12, { color: col.red, size: narrow ? 10.5 : 11.5, bold: true, dy: [0, -14] });
        } else {
          L.add('Press “▶ Measure again and fit a curve”', (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, { color: SUB, size: narrow ? 11 : 12.5 });
        }
        cv.setAttribute('role', 'img');
        cv.setAttribute('aria-label', 'A picture overlaying the curves from ' + S.n + ' new measurements (' + FLEXNAME[S.flex] + (S.brake ? ' + brake' : '') + ', degree-' + B.d + ' polynomial). ' + (S.n >= 2 ? 'Spread among the curves: ' + (B.spread > 10 ? 'more than 10 %' : pctText(B.spread) + ' %') + ', ' : '') + (S.n >= 2 ? 'offset of the mean line from the true relation: ' + (B.bias > 10 ? 'more than 10 %' : pctText(B.bias) + ' %') + '. ' : '') + (B.outside ? 'Curves that swung outside the frame: ' + B.outside + '.' : ''));
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.appear = 1; S.fade = 1; setBusy(false); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       C：測る点が増えると，予想の幅はどう変わる？
       --------------------------------------------------------------- */
    function BandScene(panel) {
      var YR = [62, 106], SR = BAND.sRange, T_IN = 1200, T_HI = 1500;
      var S = { where: 'all', n: 0, prev: null, morph: 1, drop: -1 };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      var xs = C.linspace(SR[0], SR[1], 141);
      var Bd = bandState(S.where, 0, xs);
      function stop() { if (player) { player.cancel(); player = null; } S.morph = 1; S.drop = -1; setBusy(false); }
      var bMain = E.mainButton('▶ Measure 1 point', function () { forget(tries); add(1, 750, null); });
      var bTen = E.button('10 points at once', function () { forget(tries); add(10, 170, null); });
      var bReset = E.button('Start over', function () { reset(); });
      var pick = E.choice({
        label: 'Temperatures to measure',
        options: [
          { value: 'all', label: 'Whole range', sub: '1100–1500 °C' },
          { value: 'low', label: 'Low temperatures only', sub: '1100–1300 °C' }],
        value: S.where, onChange: function (v) { forget(tries); stop(); S.where = v; S.n = 0; S.prev = null; Bd = bandState(S.where, 0, xs); sync('The temperatures to measure changed, so the points are cleared and measured again.'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bTen], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'What if you measure 5 points, one at a time?',
          look: 'Clear the points and measure 5 points, one at a time, from the whole range. See how the width of the blue band changes with each point.',
          run: function (done) { setup('all', 5, 650, done); },
          learned: function () { var z = bandState('all', 0, xs).at(X.sOfT(T_IN)); return 'The band got narrower with each point measured. At ' + T_IN + ' °C, the width narrowed from ±' + halfText(z.halfW) + ' % before measuring to ±' + halfText(Bd.at(X.sOfT(T_IN)).halfW) + ' % with 5 points.'; } },
        { label: 'What if you measure 20 points?',
          look: 'Clear the points and measure 20 points from the whole range. Compare the width of the band inside the measured range and outside it (gray background).',
          run: function (done) { setup('all', 20, 110, done); },
          learned: function () { var o = Bd.at(X.sOfT(1560)), i = Bd.at(X.sOfT(T_IN)); return 'With 20 points, the band became very narrow inside the measured range (at ' + T_IN + ' °C, ±' + halfText(i.halfW) + ' %). But at 1560 °C, which was not measured, the band stays wide at ±' + halfText(o.halfW) + ' %. At ' + T_IN + ' °C, the dotted line for “the likely range of the next measurement” is ±' + halfText(i.halfY) + ' %, and it never gets narrower than ±2 %, however many points you add. This is because the scatter of each measurement does not shrink when you add points.'; } },
        { label: 'What if you measure 20 points at low temperatures only?',
          look: 'Choose “Low temperatures only” and measure 20 points. See what happens to the band on the high-temperature side, which is not measured.',
          run: function (done) { setup('low', 20, 110, done); },
          learned: function () { var a = Bd.at(X.sOfT(T_IN)), b = Bd.at(X.sOfT(T_HI)), b0 = bandState('low', 0, xs).at(X.sOfT(T_HI)); return 'When only low temperatures are measured, at ' + T_IN + ' °C the band narrows to ±' + halfText(a.halfW) + ' %, but at ' + T_HI + ' °C it stays wide at ±' + halfText(b.halfW) + ' % (±' + halfText(b0.halfW) + ' % before measuring). The measured points tell you almost nothing about temperatures that were not measured.'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'bayes', deriv: DERIV + '#s2-3' }));

      function setup(where, k, per, done) { stop(); S.where = where; pick.set(where, true); S.n = 0; S.prev = null; Bd = bandState(S.where, 0, xs); sync(); draw(); add(k, per, done); }
      function reset() { stop(); S.where = 'all'; pick.set('all', true); S.n = 0; S.prev = null; Bd = bandState('all', 0, xs); tries.clear(); sync(); draw(); }
      function add(k, per, done) {
        stop();
        k = Math.min(k, BAND.maxPts - S.n);
        if (k <= 0) { sync('You can measure up to ' + BAND.maxPts + ' points. Press “Start over” to try again.'); if (done) done(); return; }
        setBusy(true);
        if (U.reducedMotion()) { S.prev = null; S.n += k; Bd = bandState(S.where, S.n, xs); finish(done); return; }
        var left = k;
        (function next() {
          if (left <= 0) { finish(done); return; }
          left--; S.prev = Bd; S.n++; Bd = bandState(S.where, S.n, xs);
          if (!Bd.ok) { S.prev = null; finish(done); return; }
          S.morph = 0; S.drop = 0;
          player = E.anim(per, function (t) { S.drop = Math.min(1, t / 0.45); S.morph = Math.max(0, (t - 0.35) / 0.65); draw(); }, function () { player = null; S.morph = 1; S.drop = -1; next(); });
        })();
      }
      function finish(done) { S.morph = 1; S.drop = -1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { bMain.disabled = b || S.n >= BAND.maxPts; bTen.disabled = b || S.n >= BAND.maxPts; }

      function sync(msg) {
        if (!Bd.ok) { E.readout(read, [{ label: 'Computation stopped', value: '—', note: Bd.reason }]); return; }
        var a = Bd.at(X.sOfT(T_IN)), b = Bd.at(X.sOfT(T_HI));
        E.readout(read, [
          { label: 'Points measured', value: S.n + ' points', note: (S.where === 'all' ? 'From 1100–1500 °C' : 'From 1100–1300 °C only') + (msg ? '. ' + msg : '') },
          { label: T_IN + ' °C: likely range of the curve', value: '±' + halfText(a.halfW) + ' <small>%</small>', note: S.n ? '' : 'Very wide, because nothing has been measured yet' },
          { label: T_HI + ' °C: likely range of the curve', value: '±' + halfText(b.halfW) + ' <small>%</small>', note: '' }]);
        setBusy(!!player);
      }

      function draw() {
        var G = E.fit(cv, { aspect: 0.62, narrow: 0.86, minHeight: 290, maxHeight: 480 }), c = G.c, W = G.W, H = G.H;
        var narrow = W < 520;
        var box = [narrow ? 30 : 36, 30, W - 14, H - 40];
        var span = WHERE[S.where], shade = [[SR[0], span[0]], [span[1], SR[1]]];
        var fr = frame(c, box, SR, YR, narrow, { shade: shade, noFull: narrow }), PX = fr.PX, PY = fr.PY;
        var L = U.labeler(c, [box[0], box[1], box[2], box[3]]);
        L.add('Narrow band: the curve’s', box[0] + 6, box[1] + 10, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', dy: [0] });
        L.add('path is well known', box[0] + 6, box[1] + 25, { size: narrow ? 10.5 : 11.5, color: INK, align: 'left', dy: [0] });
        L.add('┄ Dotted line = likely range of the next measurement', box[0] + 6, box[1] + 40, { size: 10.5, color: '#1f6f9e', align: 'left', dy: [0] });
        if (!Bd.ok) { cv.setAttribute('aria-label', 'Computation stopped. ' + Bd.reason); return; }
        var t = S.prev && S.prev.ok && S.morph < 1 ? S.morph : 1, P0 = t < 1 ? S.prev : null;
        var mean = lerpArr(P0 && P0.mean, Bd.mean, t), hw = lerpArr(P0 && P0.halfW, Bd.halfW, t), hy = lerpArr(P0 && P0.halfY, Bd.halfY, t);
        c.save(); clipBox(c, box);
        var loY = mean.map(function (m, i) { return m - hy[i]; }), hiY = mean.map(function (m, i) { return m + hy[i]; });
        var loW = mean.map(function (m, i) { return m - hw[i]; }), hiW = mean.map(function (m, i) { return m + hw[i]; });
        if (P0) { pathLine(c, xs, P0.mean.map(function (m, i) { return m - P0.halfW[i]; }), PX, PY, FAINT, 1.6, [5, 4], 1 - t); pathLine(c, xs, P0.mean.map(function (m, i) { return m + P0.halfW[i]; }), PX, PY, FAINT, 1.6, [5, 4], 1 - t); }
        bandFill(c, xs, loW, hiW, PX, PY, 'rgba(15,76,129,.22)');
        pathLine(c, xs, loY, PX, PY, col.sky, 1.3, [3, 3]); pathLine(c, xs, hiY, PX, PY, col.sky, 1.3, [3, 3]);
        pathLine(c, xs, xs.map(M.trueA), PX, PY, TRUE, 2, [7, 5]);
        if (t >= 1) Bd.samples.forEach(function (ys) { pathLine(c, xs, ys, PX, PY, col.purple, 1.4, [1.5, 3]); });
        pathLine(c, xs, mean, PX, PY, col.accent, 2.6, []);
        var ps = Bd.pts;
        ps.s.forEach(function (s, k) {
          var y = PY(ps.y[k]), last = k === ps.s.length - 1 && S.drop >= 0;
          if (last) y = box[1] + (y - box[1]) * E.ease(S.drop);
          U.marker(c, PX(s), y, 'circle', narrow ? 9 : 10, col.orange, true);
        });
        c.restore();
        L.block(box[0], box[3] - 2, box[2], H);
        ps.s.forEach(function (s, k) { L.block(PX(s) - 5, PY(ps.y[k]) - 5, PX(s) + 5, PY(ps.y[k]) + 5); });
        L.add('Not measured', (PX(span[1]) + box[2]) / 2, box[3] - 12, { color: SUB, size: 10.5, dy: [0, -14] });
        var kb = Math.round(xs.length * 0.62), yb = hiW[kb];
        if (yb > YR[0] + 4 && yb < YR[1] - 4) L.add('Blue band: likely range of the curve', PX(xs[kb]), PY(yb) - 12, { color: col.accent, size: 11.5, bold: true, dy: [0, -14, 14, -28, 28] });
        else L.add('Blue band: likely range of the curve (fills the frame)', (box[0] + box[2]) / 2, box[1] + 46, { color: col.accent, size: 11.5, bold: true, dy: [0, 14, 28] });
        var km = Math.round(xs.length * 0.45), ym = mean[km];
        if (ym > YR[0] + 4 && ym < YR[1] - 4) L.add('Middle line: most likely curve', PX(xs[km]), PY(ym) + 14, { color: col.accent, size: 10.5, bold: true, dy: [0, 14, -28, 28, -42] });
        if (t >= 1) L.add('Purple dots: possible curves', box[2] - 4, box[1] + 10, { color: col.purple, size: 10.5, align: 'right', dy: [0, 14, 28] });
        if (S.n) L.add('True relation (made up)', PX(-0.75), PY(M.trueA(-0.75)) + 18, { color: TRUE, size: 11, dy: [0, 14, -28, 28] });
        var a = Bd.at(X.sOfT(T_IN)), b = Bd.at(X.sOfT(T_HI));
        cv.setAttribute('role', 'img');
        cv.setAttribute('aria-label', (S.where === 'all' ? '1100–1500 °C' : '1100–1300 °C') + ', ' + S.n + ' points measured: the band of the likely range of the curve. At ' + T_IN + ' °C ±' + halfText(a.halfW) + ' %, at ' + T_HI + ' °C ±' + halfText(b.halfW) + ' %.');
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.morph = 1; S.drop = -1; setBusy(false); sync(); } },
        state: S
      };
    }

    U.defineScenes({ overfit: OverfitScene, shake: ShakeScene, band: BandScene });
  };

  return X;
});
