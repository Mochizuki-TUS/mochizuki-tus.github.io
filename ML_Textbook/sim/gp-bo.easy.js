/* =====================================================================
   gp-bo.easy.js — ガウス過程とベイズ最適化シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./gp-bo.easy.js')
           計算の本体は gp-bo.model.js（gpFit，gpPredict，gpPredictOne，observeC，boCreate，boStep，boModel，
           randomRun，recommend，regretCurve，compareSeeds，sampleFunctions）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A predict：測った点から，測っていない所の性能を予想できる？（ガウス過程回帰．くわしい表示の ① gp に対応）
     B search ：少ない実験で，いちばん性能の高い量を見つけられる？（ベイズ最適化とランダム探索．② bo，③ compare に対応）
   たとえ：添加物の量（0〜10 mol%）を変えて試料を作り，性能を測る．性能の点数 ＝ 62.5 × (y + 5)
           （y はデータ C の値 log10(伝導度)．真の曲線の最大 −3.4 が 100 点，−5.0 が 0 点．教育用の合成データ）
   読む順：lib/mlcore.js → lib/mlui.js → gp-bo.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./gp-bo.model.js') : root.MLModels.GpBo;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.GpBoEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                         /* くわしい表示の既定の seed と同じ */
  var SF = 0.8, SIGMA = 0.05, M0 = -4.5;       /* くわしい表示の既定（σ_f，モデルのノイズ σ，観測がないときの平均関数） */
  /* 予想の線のなめらかさ（長さスケール ℓ，mol%）．ほどほど ＝ くわしい表示の既定 1.00 mol%．なだらか ＝ ③ の「BO が負ける例」の 10 mol% */
  var ELLS = { rough: 0.3, normal: 1, smooth: 10 };
  var GRID = C.linspace(0, 10, M.LIMITS.nPlot);   /* 201 点（くわしい表示の曲線と同じ格子） */
  var LEVEL_Z = 2;                              /* 帯 ＝ 予想 ± 2σ*（約 95 %．くわしい表示の「潜在関数の帯」） */

  /* 性能の点数（データ C の y を 1 次式で直しただけ．真の最大 −3.4 → 100 点，−5.0 → 0 点） */
  var SCORE_K = 62.5, SCORE_Y0 = -5;
  function toScore(y) { return SCORE_K * (y - SCORE_Y0); }
  function scoreWidth(dy) { return SCORE_K * dy; }

  /* ---------- A：点から予想する ---------- */
  var A_START = [1.6, 5.2, 8.2];                          /* 開いたときに測ってある 3 か所（乱数は SEED から順に） */
  var A_X8 = [0.4, 1.6, 2.8, 4.0, 5.2, 6.4, 8.2, 9.4];    /* くわしい表示 ① の「例の 8 点」と同じ添加量 */
  var A_GAP = 7.3, A_MARK = 3.4;                          /* やってみよう 2 で測るすき間，▼ の初期位置 */
  function aRng() { return C.rng(SEED); }
  /* rng から順に，添加量 xs で観測値（真の値 ＋ ノイズ 0.05）を引く */
  function observeAll(rng, xs) { return xs.map(function (x) { return M.observeC(rng, x); }); }
  function hpOf(ellKey) { return { ell: ELLS[ellKey], sf: SF, sigma: SIGMA }; }
  function meanFn(Y) { return Y.length ? M.meanOf(Y) : M0; }   /* くわしい表示 ① の既定（m に ȳ を使う．観測がなければ −4.5） */
  /* 予想のまとめ：格子の上の予想 μ*（y），潜在関数の標準偏差 σ*，と読み出しに使う数．mark は ▼ の添加量 */
  function predictState(Xs, Ys, ellKey, mark) {
    var hp = hpOf(ellKey), m = meanFn(Ys), fit = M.gpFit(Xs, Ys, hp, m);
    if (!fit.ok) return { ok: false, reason: fit.reason };
    var pr = M.gpPredict(fit, GRID), sd = pr.var.map(Math.sqrt);
    if (!C.allFinite(pr.mu) || !C.allFinite(sd)) return { ok: false, reason: '予想に NaN または無限大が出ました．' };
    var kb = 0, kw = 0;
    for (var i = 1; i < GRID.length; i++) { if (pr.mu[i] > pr.mu[kb]) kb = i; if (sd[i] > sd[kw]) kw = i; }
    var out = { ok: true, N: Xs.length, ell: hp.ell, m: m, mu: pr.mu, sd: sd, jitter: fit.jitter, nClipped: pr.nClipped,
      bestX: GRID[kb], bestScore: toScore(pr.mu[kb]), wideX: GRID[kw], wideHalf: scoreWidth(LEVEL_Z * sd[kw]) };
    if (mark != null) { var p = M.gpPredictOne(fit, mark); out.mark = { x: mark, score: toScore(p.mu), half: scoreWidth(LEVEL_Z * Math.sqrt(p.var)) }; }
    return out;
  }
  /* 帯の外にはみ出した本当の曲線の割合（格子 201 点のうち，|真の値 − μ*| > 2σ* の点の割合） */
  function outsideShare(st) {
    var n = 0; for (var i = 0; i < GRID.length; i++) if (Math.abs(M.trueC(GRID[i]) - st.mu[i]) > LEVEL_Z * st.sd[i]) n++;
    return n / GRID.length;
  }
  /* 1 点での帯の半分の幅（点数） */
  function halfAt(Xs, Ys, ellKey, x) { var f = M.gpFit(Xs, Ys, hpOf(ellKey), meanFn(Ys)); return f.ok ? scoreWidth(LEVEL_Z * Math.sqrt(M.gpPredictOne(f, x).var)) : NaN; }

  /* ---------- B：いちばんを探す ---------- */
  var B_BUDGET = 20, B_N0 = 3, B_R0 = 2;     /* 予算 20 回（初期点 3 を含む）．開いたときの勝負は ③ の繰り返し r = 2 と同じ */
  var WINS_200 = { wins: 163, n: 200 };      /* ③ の既定（予算 20，200 回）で BO の方が小さかった回数（試験で model.js と照合） */
  function boOptions(ellKey) { return { mode: 'max', kind: 'ei', xi: 0, kappa: 2, fbestDef: 'obs', n0: B_N0, budget: B_BUDGET, ell: ELLS[ellKey], sf: SF, sigma: SIGMA, fitEll: false }; }
  /* 1 回の勝負：おまかせ（ベイズ最適化．seed は ③ の繰り返し r と同じ）と あてずっぽう（ランダム探索．同じく） */
  function newGame(r, ellKey) {
    var sd = M.compareSeeds(SEED, r);
    return { r: r, ellKey: ellKey, seeds: sd, st: M.boCreate(boOptions(ellKey), C.rng(sd.bo)), rand: M.randomRun(B_BUDGET, sd.random) };
  }
  /* 開いた時の勝負：最初の B_N0 回（一様乱数の初期点）まで進めておく（計算と乱数の列は newGame から進めたものと同じ） */
  function startGame(r, ellKey) { var g = newGame(r, ellKey); for (var i = 0; i < B_N0; i++) gameStep(g); return g; }
  /* 1 回進める（おまかせ 1 回 ＋ あてずっぽう 1 回）．戻り値 true なら進んだ */
  function gameStep(g) {
    if (g.st.done || g.st.error) return false;
    M.boStep(g.st);
    return !g.st.error;
  }
  function nOf(g) { return g.st.X.length; }
  /* いま見えている状態：代理モデルの予想（N ≥ 1），次の候補と獲得関数（初期点のあと），両者のいちばん（観測値が最大の点）と単純後悔 */
  function gameView(g) {
    var st = g.st, n = st.X.length, v = { ok: true, n: n, done: st.done, error: st.error, initPhase: n < B_N0 };
    if (st.error) { v.ok = false; v.reason = st.error; return v; }
    if (n > 0) {
      var md = M.boModel(st);
      if (!md.ok) return { ok: false, n: n, reason: md.reason };
      var pr = M.gpPredict(md.fit, GRID);
      v.mu = pr.mu; v.sd = pr.var.map(Math.sqrt);
      if (!C.allFinite(v.mu) || !C.allFinite(v.sd)) return { ok: false, n: n, reason: '予想に NaN または無限大が出ました．' };
      if (!st.done && n >= B_N0) { v.acq = md.acq.acq; v.acqX = md.acq.xs; v.xNext = md.acq.xNext; v.kNext = md.acq.k; v.muNext = md.acq.mu[md.acq.k]; v.sdNext = md.acq.s[md.acq.k]; }
    }
    var rX = g.rand.X.slice(0, n), rY = g.rand.Y.slice(0, n);
    v.randX = rX; v.randY = rY;
    v.recBO = n ? M.recommend(st.X, st.Y) : null;
    v.recRand = n ? M.recommend(rX, rY) : null;
    v.regretBO = n ? M.regretCurve(st.X, st.Y)[n - 1] : null;
    v.regretRand = n ? M.regretCurve(rX, rY)[n - 1] : null;
    return v;
  }
  /* 本当のいちばん（7.0 mol%）から d mol% 以内を初めて測ったのは何回目か（無ければ 0） */
  function firstNear(Xs, d) { for (var i = 0; i < Xs.length; i++) if (Math.abs(Xs[i] - M.TRUE_MAX.x) <= d) return i + 1; return 0; }
  /* 勝負の判定：本当のいちばんとの差（単純後悔）が小さい方の勝ち */
  function verdict(v) { if (v.regretBO == null) return null; return v.regretBO < v.regretRand ? 'bo' : v.regretBO > v.regretRand ? 'rand' : 'draw'; }
  /* 勝負を最後まで進めた結果（試験・解説の数値用） */
  function playOut(r, ellKey) { var g = newGame(r, ellKey); while (gameStep(g)) { /* 予算まで */ } return { g: g, v: gameView(g) }; }
  /* 「次に測る価値」の最大値（EI，y の単位）が点数で 0.01 点に満たない（画面では「どこもほぼ 0」と書く） */
  var EI_TINY_PTS = 0.01;
  function eiTiny(amax) { return SCORE_K * amax < EI_TINY_PTS; }

  /* 札の絵：なめらかさの思い込みごとの「ありそうな曲線」1 本（事前分布からの標本．標準 Gauss 乱数は 3 つで共通） */
  var ICON_X = C.linspace(0, 10, 41), ICON_Z = null;
  function iconCurve(ellKey) {
    if (!ICON_Z) ICON_Z = M.normalVectors(C.rng(SEED + 7), 1, ICON_X.length);
    var fit0 = M.gpFit([], [], hpOf(ellKey), 0), s = M.sampleFunctions(fit0, ICON_X, ICON_Z);
    return s.ok ? s.paths[0] : null;
  }

  /* 表示の丸め */
  function pts(v) { return String(Math.round(v)).replace(/-/g, '−'); }
  function mol1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function mol2(x) { return (Math.round(x * 100) / 100).toFixed(2); }
  function pct(v) { return String(Math.round(100 * v)); }

  var X = {
    SEED: SEED, SF: SF, SIGMA: SIGMA, M0: M0, ELLS: ELLS, GRID: GRID, LEVEL_Z: LEVEL_Z, SCORE_K: SCORE_K, SCORE_Y0: SCORE_Y0,
    A_START: A_START, A_X8: A_X8, A_GAP: A_GAP, A_MARK: A_MARK, B_BUDGET: B_BUDGET, B_N0: B_N0, B_R0: B_R0, WINS_200: WINS_200,
    toScore: toScore, scoreWidth: scoreWidth, aRng: aRng, observeAll: observeAll, hpOf: hpOf, meanFn: meanFn,
    predictState: predictState, outsideShare: outsideShare, halfAt: halfAt,
    boOptions: boOptions, newGame: newGame, startGame: startGame, gameStep: gameStep, gameView: gameView, nOf: nOf, firstNear: firstNear, verdict: verdict, playOut: playOut, EI_TINY_PTS: EI_TINY_PTS, eiTiny: eiTiny,
    iconCurve: iconCurve, pts: pts, mol1: mol1, mol2: mol2, pct: pct
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'gp-bo-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', ANS = col.purple, BAND = 'rgba(15,76,129,.18)';
    var YR = [-25, 135];                         /* 縦軸（点数）の範囲 */

    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function lerpArr(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
    /* 札の飾り：ありそうな曲線 1 本（64×30 の SVG） */
    function ellIcon(k) {
      var p = iconCurve(k); if (!p) return '';
      var lim = 2.6 * SF;
      var pl = p.map(function (v, i) { return (2 + i / (p.length - 1) * 60).toFixed(1) + ',' + (15 - Math.max(-1, Math.min(1, v / lim)) * 12).toFixed(1); }).join(' ');
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pl + '" fill="none" stroke="#0f4c81" stroke-width="2"/></svg>';
    }
    function ellChoice(value, onChange) {
      return E.choice({
        label: '予想の線のなめらかさ（思い込み）',
        options: [
          { value: 'rough', label: 'でこぼこ', sub: '細かく上下する', icon: ellIcon('rough') },
          { value: 'normal', label: 'ほどほど', sub: 'ふつう', icon: ellIcon('normal') },
          { value: 'smooth', label: 'なだらか', sub: 'ゆっくり変わる', icon: ellIcon('smooth') }],
        value: value, onChange: onChange
      });
    }
    /* 縦軸（点数）と横軸（添加物の量）を描き，座標の変換を返す．box = [x0, y0, x1, y1] */
    function frame(c, box, opt) {
      opt = opt || {};
      var x0 = box[0], y0 = box[1], x1 = box[2], y1 = box[3], yr = opt.yr || YR;
      var PX = function (x) { return x0 + x / 10 * (x1 - x0); }, PY = function (s) { return y1 - (s - yr[0]) / (yr[1] - yr[0]) * (y1 - y0); };
      c.save(); c.fillStyle = '#fff'; c.fillRect(x0, y0, x1 - x0, y1 - y0);
      c.strokeStyle = 'rgba(31,35,40,.08)'; c.lineWidth = 1;
      (opt.yticks || [0, 50, 100]).forEach(function (s) { var p = Math.round(PY(s)) + 0.5; c.beginPath(); c.moveTo(x0, p); c.lineTo(x1, p); c.stroke(); });
      [2, 4, 6, 8].forEach(function (x) { var p = Math.round(PX(x)) + 0.5; c.beginPath(); c.moveTo(p, y0); c.lineTo(p, y1); c.stroke(); });
      c.strokeStyle = '#5c6670'; c.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1);
      c.restore();
      (opt.yticks || [0, 50, 100]).forEach(function (s) { U.label(c, String(s), x0 - 4, PY(s), { size: 10, color: col.sub, align: 'right', halo: false }); });
      if (opt.xaxis) {
        [0, 2, 4, 6, 8, 10].forEach(function (x) { U.label(c, String(x), PX(x), y1 + 10, { size: 10.5, color: col.sub, align: x === 0 ? 'left' : x === 10 ? 'right' : 'center', halo: false }); });
        U.label(c, '横軸：添加物の量（mol%）', (x0 + x1) / 2, y1 + 27, { size: opt.narrow ? 10.5 : 11.5, bold: true, color: col.sub, halo: false });
      }
      if (opt.ytitle) U.label(c, opt.ytitle, x0 - (opt.narrow ? 27 : 31), (y0 + y1) / 2, { size: 10.5, color: col.sub, rotate: -Math.PI / 2, halo: false });
      return { PX: PX, PY: PY, box: box };
    }
    function clip(c, box) { c.beginPath(); c.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.clip(); }
    function bandPath(c, f, mu, sd) {
      c.beginPath();
      for (var i = 0; i < GRID.length; i++) { var y = f.PY(toScore(mu[i] + LEVEL_Z * sd[i])); if (i) c.lineTo(f.PX(GRID[i]), y); else c.moveTo(f.PX(GRID[i]), y); }
      for (i = GRID.length - 1; i >= 0; i--) c.lineTo(f.PX(GRID[i]), f.PY(toScore(mu[i] - LEVEL_Z * sd[i])));
      c.closePath();
    }
    function curve(c, f, ys, color, w, dash, alpha) {
      c.save(); clip(c, f.box); c.globalAlpha = alpha == null ? 1 : alpha; c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []); c.lineJoin = 'round'; c.beginPath();
      for (var i = 0; i < GRID.length; i++) { var X0 = f.PX(GRID[i]), Y0 = f.PY(ys[i]); if (i) c.lineTo(X0, Y0); else c.moveTo(X0, Y0); }
      c.stroke(); c.restore();
    }
    var TRUE_S = GRID.map(function (x) { return toScore(M.trueC(x)); });
    function drawBand(c, f, mu, sd, alpha) {
      c.save(); clip(c, f.box); c.globalAlpha = alpha == null ? 1 : alpha; bandPath(c, f, mu, sd); c.fillStyle = BAND; c.fill(); c.restore();
      curve(c, f, mu.map(toScore), col.accent, 3, [], alpha);
    }
    function drawPrevEdges(c, f, mu, sd) {
      curve(c, f, mu.map(function (m, i) { return toScore(m + LEVEL_Z * sd[i]); }), FAINT, 1.6, [6, 4]);
      curve(c, f, mu.map(function (m, i) { return toScore(m - LEVEL_Z * sd[i]); }), FAINT, 1.6, [6, 4]);
    }
    function dot(c, x, y, shape, size, color, ring) {
      if (ring) { c.save(); c.beginPath(); c.arc(x, y, size * 0.95, 0, 2 * Math.PI); c.strokeStyle = col.orange; c.lineWidth = 2.2; c.stroke(); c.restore(); }
      U.marker(c, x, y, shape, size, color, true);
    }

    /* ---------------------------------------------------------------
       A：測った点から，測っていない所の性能を予想できる？
       --------------------------------------------------------------- */
    function PredictScene(panel) {
      var S = { ell: 'normal', rng: aRng(), X: [], Y: [], mark: A_MARK, reveal: false, prev: null, morph: 1, drop: null, err: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null, view = null, f = null;
      function stop() { if (player) { player.cancel(); player = null; } S.rest = null; S.drop = null; S.morph = 1; setBusy(false); }

      var bMain = E.mainButton('▶ 試料を作って測る', function () { tries.clear(); measure([S.mark]); });
      var bAns = E.button('答え合わせ', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bUndo = E.button('1 つ戻す', function () { stop(); tries.clear(); if (S.X.length) { S.fresh = false; S.prev = view; S.X.pop(); S.Y.pop(); S.morph = 1; recompute(); } sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var rMark = U.range({ label: '測る所 ▼（添加物の量）', min: 0, max: 10, step: 0.1, value: S.mark, unit: 'mol%', fmt: mol1,
        onInput: function (v) { tries.clear(); S.mark = v; recompute(); sync(); draw(); } });
      var pick = ellChoice(S.ell, function (v) { stop(); tries.clear(); S.fresh = false; S.prev = view; S.ell = v; recompute(); animMorph(500, null); });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(rMark.el);
      ctl.appendChild(U.buttonRow([bAns, bUndo], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '8 か所で測ると？',
          look: '記録を消して，8 か所で試料を作って測ります．測った所の上と，測っていない 6.4〜8.2 mol% の間とで，帯の太さを比べます．',
          run: function (done) { setup('normal', []); setMark(7.0); playList(A_X8, 330, done); },
          learned: function () {
            var a = halfAt(S.X, S.Y, S.ell, 6.4), b = halfAt(S.X, S.Y, S.ell, 7.0);
            return '測った 6.4 mol% の上では，帯の太さは ±' + pts(a) + ' 点しかありません．測っていない 7.0 mol% では ±' + pts(b) + ' 点で，約 ' + Math.round(b / a) + ' 倍の太さです．測った所の近くほど予想に自信があり，測った所から離れるほど自信がなくなります．';
          } },
        { label: 'すき間を 1 回測ると？',
          look: '8 か所を測ったあと，いちばん大きなすき間（7.3 mol%）で 1 回だけ測ります．すき間の帯がどう変わるかを見ます．',
          run: function (done) { setup('normal', []); S.Y = observeAll(S.rng, A_X8); S.X = A_X8.slice(); recompute(); setMark(A_GAP); draw(); playList([A_GAP], 900, function () { setMark(7.0); done(); }); },
          learned: function () {
            var before = halfAt(S.X.slice(0, 8), S.Y.slice(0, 8), S.ell, 7.0), after = halfAt(S.X, S.Y, S.ell, 7.0);
            return '7.3 mol% で測った性能は ' + pts(toScore(S.Y[8])) + ' 点でした．すぐ隣の 7.0 mol% の帯の太さは，±' + pts(before) + ' 点から ±' + pts(after) + ' 点まで細くなりました．1 回測るだけで，その近くの予想は確かになります．測っていない所の予想を確かめるには，そこを測るのがいちばんです．';
          } },
        { label: 'なだらかだと思い込むと？',
          look: '8 か所を測ってから，思い込みを「なだらか」にして，隠してあった本当の曲線を出します．帯の中に本当の曲線が入っているかを見ます．',
          run: function (done) { setup('normal', []); S.Y = observeAll(S.rng, A_X8); S.X = A_X8.slice(); recompute(); setMark(7.0); draw();
            S.fresh = false; S.prev = view; S.ell = 'smooth'; pick.set('smooth', true); recompute(); animMorph(700, function () { S.reveal = true; sync(); draw(); done(); }); },
          learned: function () {
            return '帯は細い（7.0 mol% で ±' + pts(view.mark.half) + ' 点）のに，本当の曲線の約 ' + pct(outsideShare(view)) + ' % が帯の外にはみ出しています．性能がゆっくりしか変わらないと思い込むと，2 つの山を表せないまま「自信がある」と言ってしまいます．帯が細いのは，思い込みが正しいときだけ当てになります．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'gp', deriv: DERIV + '#s2-1' }));

      function setMark(x) { S.mark = x; rMark.set(x, true); recompute(); }
      function setup(ell, xs) { stop(); S.ell = ell; pick.set(ell, true); S.rng = aRng(); S.X = []; S.Y = []; S.reveal = false; S.prev = null; S.err = null; S.fresh = false; if (xs.length) { S.Y = observeAll(S.rng, xs); S.X = xs.slice(); } recompute(); sync(); }
      function reset() { setup('normal', A_START); setMark(A_MARK); tries.clear(); sync(); draw(); }
      function recompute() { var v = predictState(S.X, S.Y, S.ell, S.mark); if (!v.ok) { S.err = v.reason; return; } S.err = null; view = v; }
      function room() { return M.LIMITS.maxObsGP - S.X.length; }
      function measure(xs) {
        stop();
        if (room() < xs.length) { sync('測れるのは ' + M.LIMITS.maxObsGP + ' 個までです．「1 つ戻す」か「最初から」を使ってください．'); return; }
        playList(xs.map(function (x) { return Math.round(C.clamp(x, 0, 10) * 1000) / 1000; }), 900, null);
      }
      /* 添加量の列を 1 つずつ測って見せる：点が落ちる（前半）→ 予想の線と帯が描き変わる（後半）．1 つ前の帯の縁は薄く残す */
      function playList(xs, per, done) {
        setBusy(true);
        var k = 0;
        /* 再生の途中で別の場面へ移ったとき（hide）は，残りを動きなしで測り終える（記録を途中で切らない） */
        S.rest = function () { while (k < xs.length && !S.err) { var x1 = xs[k]; k++; S.X.push(x1); S.Y.push(M.observeC(S.rng, x1)); recompute(); } finish(done); };
        (function next() {
          if (k >= xs.length) { S.rest = null; finish(done); return; }
          var x = xs[k]; k++;
          var y = M.observeC(S.rng, x);
          S.prev = view; S.X.push(x); S.Y.push(y); S.fresh = true; recompute();
          if (S.err) { S.rest = null; finish(done); return; }
          S.drop = { x: x, y: y, t: 0 }; S.morph = 0;
          play(per, function (t) { S.drop.t = Math.min(1, t / 0.45); S.morph = Math.max(0, (t - 0.45) / 0.55); draw(); },
            function () { player = null; S.drop = null; S.morph = 1; next(); });
        })();
      }
      function animMorph(ms, done) { setBusy(true); S.morph = 0; S.rest = function () { finish(done); }; play(ms, function (t) { S.morph = t; draw(); }, function () { player = null; S.rest = null; finish(done); }); }
      /* 動きを減らす設定では E.anim が done() を先に呼んでから戻るので，終わった再生を player に残さない（残すと主役のボタンが押せなくなる） */
      function play(ms, frame, done) { var p = E.anim(ms, frame, done); if (p.running()) player = p; }
      function finish(done) { S.drop = null; S.morph = 1; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { bMain.disabled = b || room() <= 0; bUndo.disabled = b || !S.X.length; }

      function sync(msg) {
        if (S.err) { E.readout(read, [{ label: '計算を止めました', value: '—', note: S.err }]); return; }
        var mk = view.mark;
        E.readout(read, [
          { label: '測った試料の数', value: view.N + ' 個', note: msg || '' },
          { label: '▼ の所の予想', value: pts(mk.score) + ' 点 <small>くらい</small>', note: '自信の幅（帯の太さ） ±' + pts(mk.half) + ' 点' },
          { label: '帯がいちばん太い所', value: mol1(view.wideX) + ' mol%', note: '予想の線が，いちばん自信のない所' }]);
        bAns.textContent = S.reveal ? '答えを隠す' : '答え合わせ';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 0.87, minHeight: 300, maxHeight: 470 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, gs = narrow ? 10.5 : 11.5;
        U.label(c, '帯が細い所 ＝ 予想に自信がある', 12, 12, { size: gs, color: INK, align: 'left', halo: false });
        U.label(c, '帯が太い所 ＝ まだよく分からない', 12, 29, { size: gs, color: INK, align: 'left', halo: false });
        var box = [narrow ? 40 : 46, 44, W - 12, H - (narrow ? 44 : 42)];
        f = frame(c, box, { xaxis: true, ytitle: '縦軸：性能（点）', narrow: narrow });
        if (S.err || !view) { U.label(c, '計算を止めました：' + S.err, (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, { size: 12, color: col.red }); U.setCanvasLabel(cv, '計算を止めました．' + S.err); return; }
        var L = U.labeler(c, [box[0], box[1], box[2], box[3]]);
        var showPrev = S.prev && S.prev.ok && S.prev !== view;
        var mu = view.mu, sd = view.sd;
        if (showPrev && S.morph < 1) { mu = lerpArr(S.prev.mu, view.mu, S.morph); sd = lerpArr(S.prev.sd, view.sd, S.morph); }
        if (showPrev) drawPrevEdges(c, f, S.prev.mu, S.prev.sd);
        drawBand(c, f, mu, sd);
        if (S.reveal) curve(c, f, TRUE_S, ANS, 2.2, [9, 3, 2, 3]);
        /* ▼ 測る所 */
        var mx = f.PX(S.mark);
        c.save(); c.strokeStyle = INK; c.lineWidth = 1.2; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(mx, box[1] + 12); c.lineTo(mx, box[3]); c.stroke(); c.restore();
        U.marker(c, mx, box[1] + 7, 'triangleDown', 13, INK, true);
        L.block(mx - 8, box[1], mx + 8, box[1] + 14);
        /* 測った点 */
        var n = S.X.length;
        for (var i = 0; i < n; i++) {
          var px = f.PX(S.X[i]), py = f.PY(toScore(S.Y[i]));
          if (S.drop && i === n - 1) { py = box[1] + (py - box[1]) * E.ease(S.drop.t); }
          dot(c, px, py, 'circle', 9, INK, i === n - 1 && !S.drop && S.fresh);
          L.block(px - 6, py - 6, px + 6, py + 6);
        }
        /* 名札 */
        var kq = 0; for (i = 0; i < GRID.length; i++) if (mu[i] > mu[kq]) kq = i;
        L.add('予想の線', f.PX(GRID[kq]), f.PY(toScore(mu[kq])) - 16, { color: col.accent, size: 12, bold: true, dy: [0, -14, 14, -28, 28] });
        var kw = 0; for (i = 0; i < GRID.length; i++) if (sd[i] > sd[kw]) kw = i;
        L.add('自信の幅（帯）', f.PX(GRID[kw]), f.PY(toScore(mu[kw] + LEVEL_Z * sd[kw])) + 12, { color: col.accent, size: 11.5, dy: [0, 14, 28, -14, 42] });
        if (n) L.add('測った性能', f.PX(S.X[0]) + 8, f.PY(toScore(S.Y[0])) + 16, { color: INK, size: 11, align: 'left', dy: [0, 14, -14, 28, -28] });
        if (showPrev) L.add('1 つ前の帯（薄い破線）', f.PX(1.0), f.PY(toScore(S.prev.mu[20] - LEVEL_Z * S.prev.sd[20])) + 10, { color: '#6b7480', size: 10.5, align: 'left', dy: [0, 14, -14, 28] });
        if (S.reveal) L.add('隠してあった本当の曲線', f.PX(7.0) + 8, f.PY(100) - 2, { color: ANS, size: 11.5, bold: true, align: 'left', dy: [0, -14, 14, -28, 28] });
        L.add('測る所', mx + 10, box[1] + 9, { color: INK, size: 11, bold: true, align: S.mark > 7.5 ? 'right' : 'left', dy: [0, 14, 28] });
        var mk = view.mark;
        U.setCanvasLabel(cv, '測った試料 ' + view.N + ' 個．予想の線と自信の幅の帯．帯がいちばん太いのは ' + mol1(view.wideX) + ' mol%．▼ の ' + mol1(S.mark) + ' mol% では予想 ' + pts(mk.score) + ' 点，自信の幅 ±' + pts(mk.half) + ' 点．' + (S.reveal ? '本当の曲線を表示中．' : ''));
      }
      /* 絵をクリック（タップ）：その添加量で測る */
      cv.addEventListener('click', function (e) {
        if (!f || player) return;
        var r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, b = f.box;
        if (px < b[0] - 4 || px > b[2] + 4 || py < b[1] || py > b[3] + 4) return;
        var x = Math.round(C.clamp((px - b[0]) / (b[2] - b[0]) * 10, 0, 10) * 10) / 10;
        tries.clear(); setMark(x); measure([x]);
      });
      cv.style.cursor = 'crosshair';

      reset();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; var r = S.rest; S.rest = null; S.drop = null; S.morph = 1; if (r) r(); else { setBusy(false); sync(); } } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：少ない実験で，いちばん性能の高い量を見つけられる？
       --------------------------------------------------------------- */
    function SearchScene(panel) {
      var S = { ell: 'normal', r: B_R0, g: null, view: null, prev: null, morph: 1, drop: 1, reveal: false };
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      function stop() { if (player) { player.cancel(); player = null; } S.rest = null; S.morph = 1; S.drop = 1; setBusy(false); }

      var bMain = E.mainButton('▶ 次の実験をおまかせ', function () { tries.clear(); run(1, 1000, null); });
      var bAll = E.button('残りをまとめて', function () { tries.clear(); run(B_BUDGET, 170, null); });
      var bAns = E.button('答え合わせ', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bNew = E.button('別の始め方で勝負', function () { stop(); S.r = (S.r + 1) % 200; newG(); tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = ellChoice(S.ell, function (v) { stop(); S.ell = v; newG(); tries.clear(); sync('思い込みを変えたので，同じ最初の 3 回からやり直します．'); draw(); });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bAll, bAns], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '最初の 3 回のあと，どこを選ぶ？',
          look: '最初の 3 回を測った状態から，おまかせで 1 回だけ進めます．押す前の ▼（次はここ）と「次に測る価値」の山がどこにあり，4 回目の点（○）がどこに落ちるかを見ます．',
          run: function (done) { setup('normal'); run(1, 1100, done); },
          learned: function () {
            var st = S.g.st;
            return '最初の 3 回（' + st.X.slice(0, 3).map(mol1).join('，') + ' mol%）は，でたらめに選んだ結果，左の小さな山の近くに集まりました．4 回目におまかせが選んだのは ' + mol1(st.X[3]) + ' mol%（○）：まだ何も測っていない右側です．予想は高くありませんが，帯が太く，本当はもっと高いかもしれない所です．おまかせは「予想が高い所」だけでなく，「よく分からない所」も調べに行きます．';
          } },
        { label: '20 回で勝負すると？',
          look: '最初の 3 回を測った状態から，20 回目まで進めます．おまかせの点が集まる所と，あてずっぽうの点の散らばり方を見比べます．',
          run: function (done) { setup('normal'); run(B_BUDGET, 170, done); },
          learned: function () {
            var v = S.view, st = S.g.st;
            return 'おまかせは ' + firstNear(st.X, 0.5) + ' 回目に本当のいちばん（7.0 mol%）の近くを測り，そのあとは 7 mol% の近くを何度も確かめました．20 回でのいちばんは，おまかせが ' + mol2(v.recBO.x) + ' mol%（本当のいちばんとの差 ' + diffText(v.regretBO) + ' 点），あてずっぽうが ' + mol2(v.recRand.x) + ' mol%（差 ' + diffText(v.regretRand) + ' 点）でした．ただし 1 回の勝負では，あてずっぽうが勝つこともあります．始め方を ' + WINS_200.n + ' 通り変えて 20 回ずつ勝負すると，おまかせの勝ちは ' + WINS_200.wins + ' 回でした．';
          } },
        { label: 'なだらかだと思い込むと？',
          look: '思い込みを「なだらか」にして，同じ最初の 3 回から 20 回目まで進めます．7 mol% の近くを測るのが何回目になるかを見ます．',
          run: function (done) { setup('smooth'); run(B_BUDGET, 170, done); },
          learned: function () {
            var v = S.view, st = S.g.st, ref = playOut(S.r, 'normal'), w = verdict(v);
            var vs = 'この回は，あてずっぽう（差 ' + diffText(v.regretRand) + ' 点）' + (w === 'bo' ? 'にはまだ勝っています．' : w === 'rand' ? 'に負けました．' : 'と引き分けです．');
            return '「なだらか」では，本当のいちばんから 0.5 mol% 以内を初めて測ったのは ' + firstNear(st.X, 0.5) + ' 回目でした（「ほどほど」なら ' + firstNear(ref.g.st.X, 0.5) + ' 回目）．20 回でのいちばんとの差は ' + diffText(v.regretBO) + ' 点（「ほどほど」なら ' + diffText(ref.v.regretBO) + ' 点）です．' + vs + '予想の線をなだらかすぎると思い込むと，帯が細くなりすぎて「もう分かった」と判断し，見当違いの所をくり返し測ります．おまかせの良さは，予想（思い込み）が合っているかどうかに大きく左右されます．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'bo', deriv: DERIV + '#s2-2' }));

      function diffText(v) { var s = SCORE_K * v; return s < 9.95 ? (Math.round(s * 10) / 10).toFixed(1) : String(Math.round(s)); }
      function newG() { S.g = startGame(S.r, S.ell); S.view = gameView(S.g); S.prev = null; S.reveal = false; S.morph = 1; S.drop = 1; }
      function setup(ell) { stop(); S.ell = ell; pick.set(ell, true); S.r = B_R0; newG(); sync(); draw(); }
      function reset() { setup('normal'); tries.clear(); sync(); draw(); }
      /* k 回進める（1 回あたり per ms）．1 回ごとに：▼ の所へ点が落ちる（前半）→ 予想と「次に測る価値」が描き変わる（後半） */
      function run(k, per, done) {
        stop();
        if (S.g.st.done) { sync('20 回の実験が終わりました．「別の始め方で勝負」か「最初から」でやり直せます．'); if (done) done(); return; }
        setBusy(true);
        var left = k;
        /* 再生の途中で別の場面へ移ったとき（hide）は，残りを動きなしで進め終える（記録を途中で切らない） */
        S.rest = function () { while (left > 0 && !S.g.st.done && !S.g.st.error) { left--; gameStep(S.g); } S.view = gameView(S.g); S.prev = null; finish(done); };
        (function next() {
          if (left <= 0 || S.g.st.done) { S.rest = null; finish(done); return; }
          left--;
          S.prev = S.view;
          if (!gameStep(S.g)) { S.view = gameView(S.g); S.rest = null; finish(done); return; }
          S.view = gameView(S.g);
          if (!S.view.ok) { S.rest = null; finish(done); return; }
          S.drop = 0; S.morph = 0;
          var p = E.anim(per, function (t) { S.drop = Math.min(1, t / 0.45); S.morph = Math.max(0, (t - 0.45) / 0.55); draw(); },
            function () { player = null; S.drop = 1; S.morph = 1; next(); });
          if (p.running()) player = p;   /* 動きを減らす設定では終わった再生を残さない（A の play と同じ） */
        })();
      }
      function finish(done) { S.drop = 1; S.morph = 1; if (S.g.st.done) S.reveal = true; setBusy(false); sync(); draw(); if (done) done(); }
      function setBusy(b) { var end = S.g && S.g.st.done; bMain.disabled = b || end; bAll.disabled = b || end; }

      function sync(msg) {
        var v = S.view;
        if (!v || !v.ok) { E.readout(read, [{ label: '計算を止めました', value: '—', note: v ? v.reason : '' }]); return; }
        var note1 = msg || (v.n <= B_N0 ? '最初の ' + B_N0 + ' 回（■）は，手がかりがないので，どちらも でたらめに選びました' : '');
        if (!msg && v.done) {
          var w = verdict(v);
          note1 = '勝負の結果：' + (w === 'bo' ? 'おまかせの勝ち' : w === 'rand' ? 'あてずっぽうの勝ち' : '引き分け') + '（本当のいちばんとの差 ' + diffText(v.regretBO) + ' 点 対 ' + diffText(v.regretRand) + ' 点）';
        }
        E.readout(read, [
          { label: '実験の回数', value: v.n + ' / ' + B_BUDGET + ' 回', note: note1 },
          { label: 'おまかせ のいちばん', value: v.recBO ? mol2(v.recBO.x) + ' mol%' : '—', note: v.recBO ? '測った性能 ' + pts(toScore(v.recBO.yObs)) + ' 点' : 'まだ測っていません' },
          { label: 'あてずっぽう のいちばん', value: v.recRand ? mol2(v.recRand.x) + ' mol%' : '—', note: v.recRand ? '測った性能 ' + pts(toScore(v.recRand.yObs)) + ' 点' : 'まだ測っていません' }]);
        bAns.textContent = S.reveal ? '答えを隠す' : '答え合わせ';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.78, narrow: 0.88, minHeight: 300, maxHeight: 580 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, v = S.view, n = v ? v.n : 0;
        var x0 = narrow ? 40 : 46, x1 = W - 12;
        var hTop = 18, axisH = narrow ? 44 : 42;
        var avail = H - hTop - axisH - 18 - 16;
        var h1 = Math.round(avail * 0.56), h2 = Math.round(avail * 0.16), h3 = avail - h1 - h2;
        var b1 = [x0, hTop + 2, x1, hTop + 2 + h1], b2 = [x0, b1[3] + 4, x1, b1[3] + 4 + h2], b3 = [x0, b2[3] + 18, x1, b2[3] + 18 + h3];
        var ts = narrow ? 11.5 : 12.5;
        U.label(c, 'おまかせ（ベイズ最適化）', x0, 9, { size: ts, bold: true, color: col.accent, align: 'left', halo: false });
        U.label(c, '■ 最初の 3 回　● おまかせ', x1, 9, { size: narrow ? 10 : 11, color: INK, align: 'right', halo: false });
        var f1 = frame(c, b1, { ytitle: '性能（点）', narrow: narrow });
        if (!v || !v.ok) { U.label(c, '計算を止めました：' + (v ? v.reason : ''), (x0 + x1) / 2, (b1[1] + b1[3]) / 2, { size: 12, color: col.red }); return; }
        var L1 = U.labeler(c, b1);
        var showPrev = S.prev && S.prev.ok && S.prev.mu && S.morph < 1;
        if (v.mu) {
          var mu = v.mu, sd = v.sd;
          if (showPrev) { mu = lerpArr(S.prev.mu, v.mu, S.morph); sd = lerpArr(S.prev.sd, v.sd, S.morph); }
          drawBand(c, f1, mu, sd, S.prev && !S.prev.mu ? Math.max(0.15, S.morph) : 1);
        } else {
          U.label(c, 'まだ何も測っていません', (x0 + x1) / 2, (b1[1] + b1[3]) / 2, { size: 12.5, color: col.sub, halo: false });
        }
        if (S.reveal) curve(c, f1, TRUE_S, ANS, 2, [9, 3, 2, 3]);
        /* 次に測る所 ▼（初期点のあと） */
        var showNext = v.xNext != null && !(player && S.drop < 1);
        if (showNext) {
          var nx = f1.PX(v.xNext);
          c.save(); c.strokeStyle = col.orange; c.lineWidth = 1.4; c.setLineDash([5, 3]); c.beginPath(); c.moveTo(nx, b1[1] + 12); c.lineTo(nx, b2[3]); c.stroke(); c.restore();
          U.marker(c, nx, b1[1] + 7, 'triangleDown', 13, col.orange, true);
          L1.block(nx - 8, b1[1], nx + 8, b1[1] + 14); L1.block(nx - 3, b1[1], nx + 3, b1[3]);
          L1.add('次はここ', nx + (v.xNext > 7.5 ? -10 : 10), b1[1] + 9, { color: col.orange, size: 11.5, bold: true, align: v.xNext > 7.5 ? 'right' : 'left', dy: [0, 14, 28] });
        }
        /* おまかせの点（初期点 ■，選んだ点 ●．最後の点は落ちてくる） */
        var st = S.g.st;
        for (var i = 0; i < n; i++) {
          var px = f1.PX(st.X[i]), py = f1.PY(toScore(st.Y[i]));
          if (i === n - 1 && S.drop < 1) py = b1[1] + (py - b1[1]) * E.ease(S.drop);
          dot(c, px, py, st.kind[i] === 'init' ? 'square' : 'circle', 9, INK, i === n - 1 && S.drop >= 1 && player === null && S.prev);
          L1.block(px - 6, py - 6, px + 6, py + 6);
        }
        if (v.recBO && S.drop >= 1) { var bx = f1.PX(v.recBO.x), by = f1.PY(toScore(v.recBO.yObs)); U.marker(c, bx, by - 13, 'diamond', 11, col.green, true); L1.add('いちばん', bx, by - 28, { color: col.green, size: 11, bold: true, dy: [0, -14, 14, -28] }); }
        if (S.reveal) L1.add('本当の曲線', f1.PX(7.0) + 8, f1.PY(100) + 2, { color: ANS, size: 11, bold: true, align: 'left', dy: [0, 14, -14, 28] });
        if (n && v.mu) { var kw = 0; for (i = 0; i < GRID.length; i++) if (v.sd[i] > v.sd[kw]) kw = i; L1.add('帯 ＝ 自信の幅', f1.PX(GRID[kw]), f1.PY(toScore(v.mu[kw] + LEVEL_Z * v.sd[kw])) + 12, { color: col.accent, size: 11, dy: [0, 14, 28, -14] }); }
        /* 次に測る価値（獲得関数 EI） */
        c.save(); c.fillStyle = '#f7f8fa'; c.fillRect(b2[0], b2[1], b2[2] - b2[0], b2[3] - b2[1]); c.strokeStyle = 'rgba(31,35,40,.2)'; c.strokeRect(b2[0] + 0.5, b2[1] + 0.5, b2[2] - b2[0] - 1, b2[3] - b2[1] - 1); c.restore();
        var stripTxt;
        if (v.acq && !(player && S.drop < 1)) {
          var amax = 0; v.acq.forEach(function (a) { amax = Math.max(amax, a); });
          if (amax > 0) {
            var X2 = function (x) { return f1.PX(x); }, Y2 = function (a) { return b2[3] - 2 - a / amax * (b2[3] - b2[1] - 6); };
            c.save(); c.beginPath(); c.moveTo(X2(v.acqX[0]), b2[3] - 2);
            v.acqX.forEach(function (x, j) { c.lineTo(X2(x), Y2(v.acq[j])); });
            c.lineTo(X2(v.acqX[v.acqX.length - 1]), b2[3] - 2); c.closePath(); c.fillStyle = 'rgba(213,94,0,.22)'; c.fill();
            c.strokeStyle = col.orange; c.lineWidth = 1.8; c.beginPath(); v.acqX.forEach(function (x, j) { if (j) c.lineTo(X2(x), Y2(v.acq[j])); else c.moveTo(X2(x), Y2(v.acq[j])); }); c.stroke(); c.restore();
          }
          stripTxt = amax <= 0 ? '次に測る価値：どこもほぼ 0（「もう分かった」と判断）'
            : eiTiny(amax) ? '次に測る価値：どこもほぼ 0（0 に近い山を拡大して描いています）'
            : '次に測る価値：山が高い所 ＝ 予想が高いか，帯が太い所';
        } else if (v.done) stripTxt = '20 回の実験が終わりました';
        else stripTxt = n < B_N0 ? '最初の 3 回は，手がかりがないので でたらめに選びます' : '';
        if (stripTxt) U.label(c, stripTxt, b2[0] + 5, b2[1] + 9, { size: narrow ? 10 : 10.5, color: INK, align: 'left' });
        /* あてずっぽう */
        U.label(c, 'あてずっぽう（でたらめに選ぶ）', x0, b3[1] - 8, { size: narrow ? 11 : 12, bold: true, color: col.orange, align: 'left', halo: false });
        var f3 = frame(c, b3, { xaxis: true, yticks: [0, 100], narrow: narrow });
        var L3 = U.labeler(c, b3);
        if (S.reveal) curve(c, f3, TRUE_S, ANS, 1.8, [9, 3, 2, 3]);
        for (i = 0; i < v.randX.length; i++) {
          var rx = f3.PX(v.randX[i]), ry = f3.PY(toScore(v.randY[i]));
          if (i === n - 1 && S.drop < 1) ry = b3[1] + (ry - b3[1]) * E.ease(S.drop);
          U.marker(c, rx, ry, 'square', 8, col.orange, true);
          L3.block(rx - 5, ry - 5, rx + 5, ry + 5);
        }
        if (v.recRand && S.drop >= 1) { var qx = f3.PX(v.recRand.x), qy = f3.PY(toScore(v.recRand.yObs)); U.marker(c, qx, qy - 11, 'diamond', 10, col.green, true); L3.add('いちばん', qx, qy - 24, { color: col.green, size: 10.5, bold: true, dy: [0, 14, -14, 28] }); }
        U.setCanvasLabel(cv, 'おまかせとあてずっぽうの実験 ' + n + ' 回．' + (v.recBO ? 'おまかせのいちばんは ' + mol2(v.recBO.x) + ' mol%，あてずっぽうのいちばんは ' + mol2(v.recRand.x) + ' mol%．' : '') + (v.xNext != null ? 'おまかせが次に測る所は ' + mol2(v.xNext) + ' mol%．' : '') + (S.reveal ? '本当の曲線を表示中（いちばんは 7.0 mol%）．' : ''));
      }

      reset();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; var r = S.rest; S.rest = null; S.drop = 1; S.morph = 1; if (r) r(); else { setBusy(false); sync(); } } },
        state: S
      };
    }

    U.defineScenes({ predict: PredictScene, search: SearchScene });
  };

  return X;
});
