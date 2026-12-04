/* =====================================================================
   latent.easy.js — 潜在変数シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./latent.easy.js')
           計算の本体は latent.model.js（makeData，initParams，makeRun（k-means），kmeansAssign，
           makePCA2D，transform2D，pca，cov2，projStats，axisAngle）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A group：点の群れを，自動で仲間分けできる？（k-means．くわしい表示の ① em に対応）
     B axis ：点の群れは，どの向きにいちばん広がっている？（2 次元の PCA．くわしい表示の ② pca に対応）
   読む順：lib/mlcore.js → lib/mlui.js → latent.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./latent.model.js') : root.MLModels.Latent;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.LatentEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261113;                       /* くわしい表示のデータの既定の seed と同じ */
  /* A：点の群れ．くわしい表示 ① のデータ「分離」「細長い」と同じ作り方・同じ seed・同じ点の数 */
  var N_GROUP = 150;
  var GROUP_DATA = { round: 'separated', long: 'elongated' };
  var GROUP_K = { round: 3, long: 2 };       /* 群れを選んだときの旗の本数（くわしい表示と同じく，塊の数） */
  var KS = [2, 3, 4];

  function groupData(kind) { return M.makeData(GROUP_DATA[kind], C.rng(SEED), N_GROUP); }
  /* 旗の置き方 place（＝くわしい表示の「初期値の seed」）．データ点から K 個を選んで旗（平均）にする */
  function groupStart(D, K, place) { return M.initParams(D.X, K, C.rng(place), { outlierIndex: -1 }); }
  /* k-means を 1 歩ずつ進める器（くわしい表示 ① と同じ M.makeRun(…, 'kmeans', …)） */
  function groupRun(D, K, place) { return M.makeRun(D.X, 'kmeans', groupStart(D, K, place), {}); }
  function counts(r, K) { var c = []; for (var k = 0; k < K; k++) c.push(0); if (r) r.forEach(function (k) { c[k]++; }); return c; }
  /* 最後まで進めたときのまとめ（試験と「わかったこと」の数）．
     歩みの列 steps：'E'（近い旗の色に塗る）と 'M'（旗を真ん中へ動かす）．Js はそれぞれの歩みのあとの J */
  function groupToEnd(kind, K, place) {
    var D = groupData(kind), R = groupRun(D, K, place), st = R.st, Js = [], steps = [], changed = [];
    for (var g = 0; g < 2 * M.LIMITS.maxIter + 2; g++) {
      var before = st.r ? st.r.slice() : null;
      if (!R.E()) break;
      steps.push('E'); Js.push(st.J);
      changed.push(before ? st.r.filter(function (k, i) { return k !== before[i]; }).length : st.r.length);
      if (st.converged) break;
      if (!R.M()) break;
      steps.push('M'); Js.push(st.J);
    }
    return { D: D, st: st, iter: st.iter, J: st.J, counts: counts(st.r, K), Js: Js, steps: steps, changed: changed, J0: Js[0] };
  }
  /* 旗の縄張り：格子の各点にいちばん近い旗の番号（k-means の割り当てと同じ関数） */
  function regionGrid(mu, xr, yr, nx, ny) {
    var pts = [];
    for (var iy = 0; iy < ny; iy++) for (var ix = 0; ix < nx; ix++) pts.push([xr[0] + (ix + 0.5) * (xr[1] - xr[0]) / nx, yr[0] + (iy + 0.5) * (yr[1] - yr[0]) / ny]);
    return M.kmeansAssign(pts, mu).r;
  }
  /* 本当の塊（データを作った成分）ごとに，どの旗の仲間になったかの表：tab[真の塊][旗] */
  function crossTab(label, r, K) {
    var nT = 0; label.forEach(function (l) { nT = Math.max(nT, l + 1); });
    var tab = []; for (var a = 0; a < nT; a++) { tab.push([]); for (var k = 0; k < K; k++) tab[a].push(0); }
    label.forEach(function (l, i) { if (l >= 0) tab[l][r[i]]++; });
    return tab;
  }

  /* B：2 次元の点群．くわしい表示 ② の「2 次元の点群」の既定（100 点，seed 20261113）と同じデータ．
     縦の目盛り：'as'（そのまま）か 'x10'（x₂ を 10 倍の数で書く＝くわしい表示の倍率 c = 10） */
  var N_AXIS = 100;
  var SCALES = { as: 1, x10: 10 };
  function axisData(scale) {
    var X0 = M.makePCA2D(C.rng(SEED), N_AXIS), Xs = M.transform2D(X0, SCALES[scale], false).X;
    var P = M.pca(Xs), S = M.cov2(Xs), v1 = [P.V[0][0], P.V[1][0]];
    return { scale: scale, X: Xs, mean: P.mean, S: S, lambdas: P.lambdas, trace: P.total, best: M.axisAngle(v1), v1: v1 };
  }
  /* 棒の向き φ（度）のときの影：影の位置 t_n ＝ u・(x_n − 平均)，影の広がり（分散）uᵀSu，消えた分（再構成誤差） */
  function axisState(A, phi) {
    var ps = M.projStats(A.S, phi), u = ps.u, m = A.mean;
    var t = A.X.map(function (p) { return u[0] * (p[0] - m[0]) + u[1] * (p[1] - m[1]); });
    return { phi: phi, u: u, spread: ps.varProj, lost: ps.recErr, total: ps.trace, t: t, sd: Math.sqrt(Math.max(ps.varProj, 0)) };
  }
  /* 「自動で探す」で棒を回す量：いまの向きから 1 周（180°）回して，さらにいちばん広い向きまで進める */
  function sweepTotal(phi0, best) { var d = ((best - phi0) % 180 + 180) % 180; return 180 + d; }
  function mod180(a) { a = a % 180; if (a < 0) a += 180; return a; }

  /* 表示の数の丸め（2〜3 桁） */
  function num3(v) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    var a = Math.abs(v);
    var s = a >= 100 ? String(Math.round(v)) : a >= 10 ? (Math.round(v * 10) / 10).toFixed(1) : (Math.round(v * 100) / 100).toFixed(2);
    return s.replace('-', '−');
  }
  function degText(phi) { return String(Math.round(phi)) + '°'; }
  function pctText(x) { return String(Math.round(100 * x)) + ' %'; }

  var X = {
    SEED: SEED, N_GROUP: N_GROUP, GROUP_DATA: GROUP_DATA, GROUP_K: GROUP_K, KS: KS, N_AXIS: N_AXIS, SCALES: SCALES,
    groupData: groupData, groupStart: groupStart, groupRun: groupRun, counts: counts, groupToEnd: groupToEnd,
    regionGrid: regionGrid, crossTab: crossTab,
    axisData: axisData, axisState: axisState, sweepTotal: sweepTotal, mod180: mod180,
    num3: num3, degText: degText, pctText: pctText
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'latent-derivation.html';
    var INK = '#15202b', STICK = '#d3d8de', STICK_EDGE = '#4a535c';
    var CCOL = [col.accent, col.orange, col.green, col.purple];        /* くわしい表示 ① と同じ色と形 */
    var CSHP = ['circle', 'square', 'triangle', 'diamond'];

    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function mix(hex, t) {
      var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
      return 'rgb(' + Math.round(255 + (r - 255) * t) + ',' + Math.round(255 + (g - 255) * t) + ',' + Math.round(255 + (b - 255) * t) + ')';
    }
    /* 縦横の縮尺をそろえた範囲（くわしい表示と同じ考え方） */
    function equalRanges(pts, box, pad) {
      var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var dx = Math.max(x1 - x0, 1e-9), dy = Math.max(y1 - y0, 1e-9);
      x0 -= dx * pad; x1 += dx * pad; y0 -= dy * pad; y1 += dy * pad; dx = x1 - x0; dy = y1 - y0;
      var w = box[2] - box[0], h = box[3] - box[1], sc = Math.min(w / dx, h / dy);
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = w / sc / 2, hy = h / sc / 2;
      return { xr: [cx - hx, cx + hx], yr: [cy - hy, cy + hy] };
    }
    /* 小さな絵（札の飾り） */
    function flagsIcon(n) {
      var s = '<svg viewBox="0 0 64 30" focusable="false">';
      for (var i = 0; i < n; i++) { var x = 32 + (i - (n - 1) / 2) * 13; s += '<line x1="' + x + '" y1="27" x2="' + x + '" y2="5" stroke="#1f2328" stroke-width="1.4"/><path d="M' + x + ' 5 L' + (x + 9) + ' 9 L' + x + ' 13 Z" fill="' + CCOL[i] + '"/>'; }
      return s + '</svg>';
    }
    function cloudIcon(kind) {
      var s = '<svg viewBox="0 0 64 30" focusable="false">';
      if (kind === 'round') s += '<circle cx="16" cy="20" r="6" fill="#9aa3ad"/><circle cx="46" cy="20" r="6" fill="#9aa3ad"/><circle cx="31" cy="8" r="6" fill="#9aa3ad"/>';
      else s += '<ellipse cx="25" cy="12" rx="17" ry="4" transform="rotate(-30 25 12)" fill="#9aa3ad"/><ellipse cx="39" cy="18" rx="17" ry="4" transform="rotate(-30 39 18)" fill="#9aa3ad"/>';
      return s + '</svg>';
    }
    function scaleIcon(sc) {
      var s = '<svg viewBox="0 0 64 30" focusable="false">';
      if (sc === 'as') s += '<ellipse cx="32" cy="15" rx="20" ry="6" transform="rotate(-36 32 15)" fill="none" stroke="#0f4c81" stroke-width="2"/>';
      else s += '<ellipse cx="32" cy="15" rx="13" ry="3.2" transform="rotate(-85 32 15)" fill="none" stroke="#0f4c81" stroke-width="2"/>';
      return s + '</svg>';
    }
    function drawFlag(c, x, y, k, alpha, dashed) {
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha;
      var h = 36, fw = 22, fh = 16;
      c.strokeStyle = '#1f2328'; c.lineWidth = 2; c.setLineDash(dashed ? [3, 3] : []);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
      c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + fw, y - h + fh / 2); c.lineTo(x, y - h + fh); c.closePath();
      if (dashed) { c.strokeStyle = CCOL[k]; c.lineWidth = 1.5; c.stroke(); }
      else { c.fillStyle = CCOL[k]; c.fill(); c.lineWidth = 1; c.strokeStyle = '#fff'; c.stroke(); }
      c.setLineDash([]);
      if (!dashed) {
        c.fillStyle = '#fff'; c.font = 'bold 11px ' + U.font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), x + 7, y - h + fh / 2 + 0.5);
        c.beginPath(); c.arc(x, y, 3.4, 0, 2 * Math.PI); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = '#1f2328'; c.stroke();
      }
      c.restore();
    }

    /* ---------------------------------------------------------------
       A：点の群れを，自動で仲間分けできる？
       --------------------------------------------------------------- */
    function GroupScene(panel) {
      var S = { kind: 'round', K: 3, place: 1, D: null, R: null, stage: 'none', prevR: null, prevMu: null, prevJ: null, changed: null, anim: null, token: 0 };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;

      var bMain = E.mainButton('▶ Plant the flags', function () { stop(); tries.clear(); stepOnce(780, function () { finish(); }); });
      var bAuto = E.button('Run to the end', function () { stop(); tries.clear(); playAll(420, null); });
      var bPlace = E.button('Place flags differently', function () { stop(); S.place++; rebuild(); tries.clear(); stepOnce(700, function () { finish(); }); });
      var bReset = E.button('Start over', function () { reset(); });
      var pickK = E.choice({
        label: 'Number of groups (flags)',
        options: KS.map(function (k) { return { value: k, label: k + ' flags', icon: flagsIcon(k) }; }),
        value: S.K,
        onChange: function (v) { stop(); S.K = +v; rebuild(); tries.clear(); sync(); draw(); }
      });
      var pickD = E.choice({
        label: 'Cloud of points',
        options: [{ value: 'round', label: 'Round clumps', sub: '3 clumps', icon: cloudIcon('round') }, { value: 'long', label: 'Long clumps', sub: '2 clumps', icon: cloudIcon('long') }],
        value: S.kind,
        onChange: function (v) { stop(); S.kind = v; S.K = GROUP_K[v]; pickK.set(S.K, true); S.place = 1; rebuild(); tries.clear(); sync(); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bAuto, bPlace], 'btnrow'));
      ctl.appendChild(pickK.el);
      ctl.appendChild(pickD.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'Can it find the 3 clumps?',
          look: 'Plant 3 flags in the round clumps and run to the end. Watch where the point colors and the flags settle, and how “Total distance to flags” changes.',
          run: function (done) { setup('round', 3, 1); playAll(430, done); },
          learned: function () { var st = S.R.st, c = counts(st.r, S.K); return st.iter + ' rounds of repeating were enough: no point changed color any more, and each of the 3 clumps became one group (' + c.join(' / ') + ' points). The total distance to the flags started at ' + num3(S.firstJ) + ' at the first painting, got smaller with every step, and stopped at ' + num3(st.J) + ' (no step made it larger).'; } },
        { label: 'What if the flags start in bad places?',
          look: 'With the same round clumps, change only where the flags start (placement 8) and run to the end. See whether the result matches the 3 clumps.',
          run: function (done) { setup('round', 3, 8); playAll(400, done); },
          learned: function () { var st = S.R.st, c = counts(st.r, S.K), good = groupToEnd('round', 3, 1); return 'This time it stopped with one flag in charge of 2 clumps and the remaining clump split between 2 flags (' + c.join(' / ') + ' points). The total distance to the flags is ' + num3(st.J) + ', much larger than the ' + num3(good.J) + ' of the good split, yet repainting and moving the flags no longer change it. Where the flags start decides where the grouping settles.'; } },
        { label: 'What about long clumps?',
          look: 'Plant 2 flags in 2 long, slanted clumps and run to the end. See whether the edge between the pale territories follows the clumps.',
          run: function (done) { setup('long', 2, 1); playAll(300, done); },
          learned: function () { var st = S.R.st, c = counts(st.r, S.K); return 'The edge between the territories of 2 flags is always a straight line exactly halfway between them. So it cut across the long clumps (' + c.join(' / ') + ' points) instead of giving 75 / 75 points, one group per clump. A method that also uses the shape of the clumps (the EM algorithm for a Gaussian mixture) can be tried in ① of the detailed view.'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'em', deriv: DERIV + '#s2-1' }));

      function rebuild() {
        S.D = groupData(S.kind); S.R = groupRun(S.D, S.K, S.place);
        S.stage = 'none'; S.prevR = null; S.prevMu = null; S.prevJ = null; S.changed = null; S.anim = null; S.firstJ = null; S.rg = null;
      }
      function setup(kind, K, place) { stop(); S.kind = kind; pickD.set(kind, true); S.K = K; pickK.set(K, true); S.place = place; rebuild(); sync(); draw(); }
      function reset() { stop(); S.kind = 'round'; pickD.set('round', true); S.K = 3; pickK.set(3, true); S.place = 1; rebuild(); tries.clear(); sync(); draw(); }
      function stop() { S.token++; if (player) { player.cancel(); player = null; } S.anim = null; setBusy(false); }
      function finish() { player = null; S.anim = null; setBusy(false); sync(); draw(); }
      /* 1 歩：旗を立てる → 塗る → 動かす → 塗る → …（塗っても色が変わらなければ終わり） */
      function stepOnce(ms, done) {
        var st = S.R.st;
        if (S.stage === 'done') { if (done) done(); return; }
        setBusy(true);
        if (S.stage === 'none') { S.stage = 'placed'; run('drop', ms, done); return; }
        if (S.stage === 'placed' || S.stage === 'moved') {
          S.prevR = st.r ? st.r.slice() : null; S.prevJ = st.J;
          S.R.E();
          if (S.firstJ === null) S.firstJ = st.J;
          var pr = S.prevR;
          S.changed = st.r.map(function (k, i) { return !!pr && pr[i] !== k; });
          S.stage = st.converged ? 'done' : 'painted';
          run('paint', ms, done); return;
        }
        if (S.stage === 'painted') {
          S.prevMu = st.params.mu.map(function (m) { return m.slice(); }); S.prevJ = st.J;
          S.R.M(); S.stage = 'moved';
          run('move', ms, done);
        }
      }
      function run(type, ms, done) {
        S.anim = { type: type, t: 0 };
        player = E.anim(ms, function (t) { S.anim = { type: type, t: t }; draw(); }, function () { player = null; S.anim = null; sync(); draw(); if (done) done(); });
      }
      /* 終わるまで続けて進める */
      function playAll(per, done) {
        var my = ++S.token;
        setBusy(true);
        (function next() {
          if (my !== S.token) return;
          if (S.stage === 'done') { finish(); if (done) done(); return; }
          stepOnce(per, function () { if (my !== S.token) return; setBusy(true); next(); });
        })();
      }
      function setBusy(b) {
        var done = S.stage === 'done';
        bMain.disabled = b || done; bAuto.disabled = b || done; bPlace.disabled = b;
      }
      function mainLabel() {
        return S.stage === 'none' ? '▶ Plant the flags' : S.stage === 'painted' ? '▶ Move flags to group centers' : S.stage === 'done' ? '✓ Grouping is finished' : '▶ Paint with nearest flag color';
      }
      function stageNote() {
        var st = S.R.st;
        if (S.stage === 'none') return 'No flags planted yet.';
        if (S.stage === 'placed') return 'The flags were planted at points chosen at random (placement ' + S.place + ').';
        if (S.stage === 'painted') { var n = S.changed.filter(Boolean).length; return S.prevR ? 'Points that changed color: ' + n + ' (black rings).' : 'Every point was painted the color of its nearest flag.'; }
        if (S.stage === 'moved') return 'The flags moved, so some points may now have a different nearest flag.';
        return 'Repainting changes no point’s color, so the grouping has settled here (' + st.iter + ' rounds). This way of grouping is called k-means.';
      }
      function sync() {
        var st = S.R.st, c = st.r ? counts(st.r, S.K) : null;
        E.readout(read, [
          { label: 'Rounds repeated', value: st.iter + '', note: 'One round is “paint → move the flags”' },
          { label: 'Total distance to flags', value: st.J === null ? '—' : num3(st.J), note: 'Each point’s distance to its flag, squared and added up. Smaller means tighter groups' + (S.prevJ !== null && st.J !== null ? ' (one step ago: ' + num3(S.prevJ) + ')' : '') },
          { label: 'Points in each group', value: c ? c.join(' / ') + ' <small>points</small>' : '—', note: stageNote() }]);
        bMain.textContent = mainLabel();
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.74, narrow: 0.93, minHeight: 300, maxHeight: 500 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, st = S.R.st, Xd = S.D.X, K = S.K, a = S.anim;
        var top = narrow ? 44 : 40;
        var box = [narrow ? 26 : 30, top, W - 10, H - 32];
        var rg = equalRanges(Xd, box, 0.08);
        var ax = U.axes(c, box, rg.xr, rg.yr, { xticks: [], yticks: [], grid: false, zero: false, xl: 'Measurement 1 →', yl: 'Measurement 2 →' });
        /* 旗の位置（動かしている途中は前の位置と新しい位置の間） */
        var mu = st.params.mu, showFlags = S.stage !== 'none';
        if (a && a.type === 'move' && S.prevMu) mu = mu.map(function (m, k) { return [S.prevMu[k][0] + (m[0] - S.prevMu[k][0]) * a.t, S.prevMu[k][1] + (m[1] - S.prevMu[k][1]) * a.t]; });
        /* 縄張り（いちばん近い旗が決まる範囲）を薄く塗る */
        if (showFlags && !(a && a.type === 'drop')) {
          var nx = narrow ? 48 : 64, ny = Math.max(8, Math.round(nx * (box[3] - box[1]) / (box[2] - box[0])));
          var asg = regionGrid(mu, rg.xr, rg.yr, nx, ny), cw = (box[2] - box[0]) / nx, ch = (box[3] - box[1]) / ny;
          c.save();
          for (var iy = 0; iy < ny; iy++) for (var ix = 0; ix < nx; ix++) { c.fillStyle = mix(CCOL[asg[iy * nx + ix]], 0.11); c.fillRect(box[0] + ix * cw, box[3] - (iy + 1) * ch, cw + 0.6, ch + 0.6); }
          c.restore();
          c.save(); c.strokeStyle = U.colors.frame; c.lineWidth = 1; c.strokeRect(box[0] + 0.5, box[1] + 0.5, box[2] - box[0] - 1, box[3] - box[1] - 1); c.restore();
        }
        /* 点：まだ塗っていなければ灰色の白抜き．塗っている途中は，旗に近い点から順に色が付く */
        var r = st.r, maxd = 0, dd = null;
        if (a && a.type === 'paint' && r) {
          dd = Xd.map(function (p, i) { var m = st.params.mu[r[i]]; var d = Math.hypot(p[0] - m[0], p[1] - m[1]); maxd = Math.max(maxd, d); return d; });
        }
        for (var n = 0; n < Xd.length; n++) {
          var px = ax.X(Xd[n][0]), py = ax.Y(Xd[n][1]), k = -1;
          if (r) {
            k = r[n];
            if (dd && a.t < dd[n] / (maxd || 1) * 0.85 + 0.05) k = S.prevR ? S.prevR[n] : -1;
          }
          if (k < 0) U.marker(c, px, py, 'circle', 7, '#8a939c', false, { width: 1.2 });
          else U.marker(c, px, py, CSHP[k], 7.5, CCOL[k], mix(CCOL[k], 0.85), { stroke: CCOL[k], width: 1 });
          if ((S.stage === 'painted') && S.changed && S.changed[n] && (!dd || a.t >= dd[n] / (maxd || 1) * 0.85 + 0.05)) {
            c.save(); c.beginPath(); c.arc(px, py, 7.2, 0, 2 * Math.PI); c.strokeStyle = '#1f2328'; c.lineWidth = 1.6; c.stroke(); c.restore();
          }
        }
        /* 旗 */
        if (showFlags) {
          if (a && a.type === 'move' && S.prevMu) {
            for (var k0 = 0; k0 < K; k0++) {
              var ox = ax.X(S.prevMu[k0][0]), oy = ax.Y(S.prevMu[k0][1]);
              drawFlag(c, ox, oy, k0, 0.55, true);
              c.save(); c.strokeStyle = '#1f2328'; c.globalAlpha = 0.5; c.setLineDash([4, 3]); c.lineWidth = 1.4; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ax.X(mu[k0][0]), ax.Y(mu[k0][1])); c.stroke(); c.restore();
            }
          }
          for (var k1 = 0; k1 < K; k1++) {
            var fx = ax.X(mu[k1][0]), fy = ax.Y(mu[k1][1]), al = 1;
            if (a && a.type === 'drop') { fy -= (1 - a.t) * 60; al = Math.min(1, 0.2 + a.t); }
            drawFlag(c, fx, fy, k1, al, false);
          }
        }
        /* 読み方（絵の上の帯） */
        var fs = narrow ? 10.5 : 11.5;
        U.label(c, 'Flag = group center; color and shape = flag’s group', box[0], 12, { size: fs, color: INK, align: 'left', halo: false });
        U.label(c, showFlags ? 'Pale color = area nearest to that flag' : 'A cloud of points not yet grouped', box[0], 28, { size: fs, color: col.sub, align: 'left', halo: false });
        if (showFlags) U.label(c, 'Placement ' + S.place + '', W - 12, 28, { size: fs, color: col.sub, align: 'right', halo: false });
        var c2 = r ? counts(r, K) : null;
        U.setCanvasLabel(cv, 'Cloud of points (' + (S.kind === 'round' ? '3 round clumps' : '2 long clumps') + ', 150 points). ' + (showFlags ? 'Flags: ' + K + ' (placement ' + S.place + '). ' : 'No flags planted yet. ') + (c2 ? 'Points in each group: ' + c2.join(' / ') + '. Total distance to flags: ' + num3(st.J) + '. ' : '') + (S.stage === 'done' ? 'The grouping has settled.' : ''));
      }
      rebuild();
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player || S.anim) { stop(); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：点の群れは，どの向きにいちばん広がっている？
       --------------------------------------------------------------- */
    function AxisScene(panel) {
      var S = { scale: 'as', phi: 0, A: axisData('as'), found: false, sweep: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      var bMain = E.mainButton('▶ Search automatically', function () { stop(); tries.clear(); search(null); });
      var bReset = E.button('Start over', function () { reset(); });
      var rPhi = U.range({ label: 'Stick direction (0° = horizontal, 90° = vertical)', min: 0, max: 180, step: 1, value: 0, fmt: function (v) { return degText(v); },
        onInput: function (v) { stop(); tries.clear(); S.phi = v; sync(); draw(); } });
      var pick = E.choice({
        label: 'Vertical scale (how measurement 2 is written)',
        options: [{ value: 'as', label: 'As is', sub: 'original numbers', icon: scaleIcon('as') }, { value: 'x10', label: '× 10', sub: 'numbers written 10 times larger', icon: scaleIcon('x10') }],
        value: S.scale,
        onChange: function (v) { stop(); S.scale = v; S.A = axisData(v); S.found = false; S.sweep = null; tries.clear(); sync(); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(rPhi.el);
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'Which direction is widest?',
          look: 'Starting from horizontal (0°), the stick turns automatically through one full turn (a stick looks the same again after 180°) and stops where the shadow spread is largest. Look at the direction where it stops and at the shadow spread.',
          run: function (done) { setup('as', 0); search(done); },
          learned: function () { var A = S.A, h = axisState(A, 0); return 'With the stick at ' + degText(A.best) + ', the shadow spread reached its largest value, ' + num3(A.lambdas[0]) + ' (at horizontal, 0°, it was ' + num3(h.spread) + '). This is the longest direction of the cloud (the direction of the first principal component). Of the total spread ' + num3(A.trace) + ', ' + pctText(A.lambdas[0] / A.trace) + ' can be described by positions on this one stick alone.'; } },
        { label: 'What if the stick is at a right angle?',
          look: 'Turn the stick to a right angle (90° away) from the widest direction. Look at the shadow spread and at what was lost in the shadows.',
          run: function (done) { setup('as', S.scale === 'as' ? S.phi : 0); S.found = true; sync(); draw(); rotateTo(mod180(S.A.best + 90), done); },
          learned: function () { var A = S.A, s = axisState(A, S.phi); return 'At ' + degText(S.phi) + ', at a right angle to the widest direction, the shadow spread is smallest, ' + num3(s.spread) + ', and the amount lost in the shadows is largest, ' + num3(s.lost) + '. In every direction the shadow spread plus the amount lost is ' + num3(A.trace) + '. So “the direction with the widest shadows” is also “the direction that loses the least when points become shadows.”'; } },
        { label: 'What if the vertical scale is × 10?',
          look: 'With the same cloud, rewrite only measurement 2 with numbers 10 times larger (like writing cm in mm), and search for the widest direction again.',
          run: function (done) { setup('x10', 0); search(done); },
          learned: function () { var A = S.A, B = axisData('as'); return 'Just writing measurement 2 with numbers 10 times larger changed the widest direction from ' + degText(B.best) + ' to ' + degText(A.best) + ', almost vertical. Which direction is “wide” depends on how the scale is chosen. When comparing quantities with different units, consider dividing each by its standard deviation so that they match (standardization).'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'pca', deriv: DERIV + '#s2-2' }));

      function stop() { if (player) { player.cancel(); player = null; } S.sweep = null; setBusy(false); }
      function setup(scale, phi) { stop(); S.scale = scale; pick.set(scale, true); S.A = axisData(scale); S.found = false; S.phi = phi; rPhi.set(phi, true); sync(); draw(); }
      function reset() { setup('as', 0); tries.clear(); }
      function setBusy(b) { bMain.disabled = b; }
      /* 自動で探す：いまの向きから 1 周（180°）回し，さらにいちばん広い向きまで進めて止める．回しながら，それまでにいちばん広かった向きを薄く残す */
      function search(done) {
        var phi0 = S.phi, best = S.A.best, total = sweepTotal(phi0, best);
        S.sweep = { phi: phi0, v: axisState(S.A, phi0).spread };
        setBusy(true);
        player = E.anim(Math.round(2400 * total / 270), function (t) {
          S.phi = mod180(phi0 + total * t);
          var v = axisState(S.A, S.phi).spread;
          if (v > S.sweep.v) S.sweep = { phi: S.phi, v: v };
          rPhi.set(S.phi, true); sync(); draw();
        }, function () { player = null; S.phi = best; S.found = true; S.sweep = null; rPhi.set(best, true); setBusy(false); sync(); draw(); if (done) done(); });
      }
      function rotateTo(target, done) {
        var phi0 = S.phi, d = target - phi0;
        setBusy(true);
        player = E.anim(Math.max(500, Math.round(1400 * Math.abs(d) / 120)), function (t) { S.phi = phi0 + d * t; rPhi.set(S.phi, true); sync(); draw(); },
          function () { player = null; S.phi = target; rPhi.set(target, true); setBusy(false); sync(); draw(); if (done) done(); });
      }
      function sync() {
        var A = S.A, s = axisState(A, S.phi);
        E.readout(read, [
          { label: 'Shadow spread', value: num3(s.spread), note: 'How widely the shadows are scattered (variance). Larger means wider' },
          { label: 'Lost in the shadows', value: num3(s.lost), note: 'How far points are from their shadows (reconstruction error). The two always add up to ' + num3(s.total) },
          { label: 'Widest direction', value: S.found ? degText(A.best) : '?', note: S.found ? 'Shadow spread there: ' + num3(A.lambdas[0]) + ' (direction of the first principal component)' : 'Press “Search automatically” to find it' }]);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.8, narrow: 0.98, minHeight: 340, maxHeight: 560 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, A = S.A, s = axisState(A, S.phi), u = s.u, m = A.mean;
        var stripH = narrow ? 66 : 70, top = narrow ? 44 : 40;
        var box = [narrow ? 26 : 30, top, W - 10, H - stripH - 40];
        /* 棒の長さ：真ん中からいちばん遠い点まで（向きによらず同じ）．下の帯もこの長さ */
        var Rm = 0; A.X.forEach(function (p) { Rm = Math.max(Rm, Math.hypot(p[0] - m[0], p[1] - m[1])); }); Rm *= 1.04;
        var ext = [[m[0] - Rm, m[1] - Rm], [m[0] + Rm, m[1] + Rm]].concat(A.X);
        var rg = equalRanges(ext, box, 0.02);
        var ax = U.axes(c, box, rg.xr, rg.yr, { xticks: [], yticks: [], grid: false, zero: false, xl: 'Measurement 1 →', yl: S.scale === 'as' ? 'Measurement 2 →' : 'Measurement 2 (× 10) →' });
        c.save(); c.beginPath(); c.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.clip();
        /* いちばん広い向き（分かったら緑の一点鎖線．探している途中は，それまでにいちばん広かった向きを薄く） */
        var gphi = S.found ? A.best : (S.sweep ? S.sweep.phi : null);
        if (gphi !== null) {
          var gu = M.unitAt(gphi);
          c.save(); c.strokeStyle = col.green; c.globalAlpha = S.found ? 0.9 : 0.5; c.lineWidth = 2; c.setLineDash([9, 3, 2, 3]);
          c.beginPath(); c.moveTo(ax.X(m[0] - 3 * Rm * gu[0]), ax.Y(m[1] - 3 * Rm * gu[1])); c.lineTo(ax.X(m[0] + 3 * Rm * gu[0]), ax.Y(m[1] + 3 * Rm * gu[1])); c.stroke(); c.restore();
        }
        /* 光の筋（点から棒へまっすぐ下ろした線）＝ 影にして消えた分 */
        c.save(); c.strokeStyle = 'rgba(92,102,112,.38)'; c.lineWidth = 1;
        A.X.forEach(function (p, i) { var t = s.t[i]; c.beginPath(); c.moveTo(ax.X(p[0]), ax.Y(p[1])); c.lineTo(ax.X(m[0] + t * u[0]), ax.Y(m[1] + t * u[1])); c.stroke(); });
        c.restore();
        /* 棒 */
        var e0 = [ax.X(m[0] - Rm * u[0]), ax.Y(m[1] - Rm * u[1])], e1 = [ax.X(m[0] + Rm * u[0]), ax.Y(m[1] + Rm * u[1])];
        c.save(); c.lineCap = 'round'; c.strokeStyle = STICK_EDGE; c.lineWidth = 9; c.beginPath(); c.moveTo(e0[0], e0[1]); c.lineTo(e1[0], e1[1]); c.stroke();
        c.strokeStyle = STICK; c.lineWidth = 6; c.beginPath(); c.moveTo(e0[0], e0[1]); c.lineTo(e1[0], e1[1]); c.stroke(); c.restore();
        /* 点と影 */
        A.X.forEach(function (p) { U.marker(c, ax.X(p[0]), ax.Y(p[1]), 'circle', 6.5, col.accent, true); });
        A.X.forEach(function (p, i) { var t = s.t[i]; U.marker(c, ax.X(m[0] + t * u[0]), ax.Y(m[1] + t * u[1]), 'diamond', 6, col.orange, true, { stroke: '#5a2a00', width: 0.9 }); });
        U.marker(c, ax.X(m[0]), ax.Y(m[1]), 'cross', 12, col.ink, true, { width: 2.4 });
        /* 角の目印（横から棒までの角） */
        var cx0 = ax.X(m[0]), cy0 = ax.Y(m[1]), ar = narrow ? 30 : 36;
        c.save(); c.strokeStyle = col.ink; c.lineWidth = 1.3; c.beginPath(); c.arc(cx0, cy0, ar, 0, -S.phi * Math.PI / 180, true); c.stroke();
        c.setLineDash([3, 3]); c.beginPath(); c.moveTo(cx0, cy0); c.lineTo(cx0 + ar + 10, cy0); c.stroke(); c.restore();
        c.restore();
        var L = U.labeler(c, box);
        var hp = S.phi / 2 * Math.PI / 180;
        L.add(degText(S.phi), cx0 + (ar + 16) * Math.cos(hp), cy0 - (ar + 16) * Math.sin(hp), { size: 12, bold: true, color: INK, dy: [0, -12, 12] });
        L.add('Center', cx0, cy0 + 16, { size: 10.5, color: col.sub, dy: [0, 12, -30] });
        var lab = [m[0] + Rm * 0.92 * u[0], m[1] + Rm * 0.92 * u[1]];
        L.add('Stick', ax.X(lab[0]), ax.Y(lab[1]) - 14, { size: 12, bold: true, color: STICK_EDGE });
        if (gphi !== null) { var gu2 = M.unitAt(gphi); L.add(S.found ? 'Widest direction' : 'Widest so far', ax.X(m[0] - Rm * 0.8 * gu2[0]), ax.Y(m[1] - Rm * 0.8 * gu2[1]) + 14, { size: 11, bold: true, color: col.green }); }
        /* 下の帯：影だけを横に並べたもの */
        var sy = H - stripH - 4, sx0 = box[0] + 8, sx1 = box[2] - 8, mid = sy + stripH * 0.56;
        c.save(); c.fillStyle = '#f4f6f9'; c.fillRect(box[0], sy, box[2] - box[0], stripH); c.restore();
        var TX = function (t) { return (sx0 + sx1) / 2 + t / Rm * (sx1 - sx0) / 2; };
        c.save(); c.lineCap = 'round'; c.strokeStyle = STICK_EDGE; c.lineWidth = 9; c.beginPath(); c.moveTo(sx0, mid); c.lineTo(sx1, mid); c.stroke();
        c.strokeStyle = STICK; c.lineWidth = 6; c.beginPath(); c.moveTo(sx0, mid); c.lineTo(sx1, mid); c.stroke(); c.restore();
        s.t.forEach(function (t) { U.marker(c, TX(t), mid, 'diamond', 6, col.orange, true, { stroke: '#5a2a00', width: 0.9 }); });
        /* 広がりの幅（真ん中から ±2 × 標準偏差） */
        function bracket(sd, y, color, dash, w) {
          var a0 = TX(-2 * sd), a1 = TX(2 * sd);
          c.save(); c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash);
          c.beginPath(); c.moveTo(a0, y + 5); c.lineTo(a0, y); c.lineTo(a1, y); c.lineTo(a1, y + 5); c.stroke(); c.restore();
        }
        if (S.found) bracket(Math.sqrt(A.lambdas[0]), mid + 13, col.green, [9, 3, 2, 3], 1.6);
        bracket(s.sd, mid - 12, col.orange, [], 2.2);
        U.label(c, 'Shadows only, in a row', box[0] + 6, sy + 10, { size: narrow ? 10 : 10.5, color: col.sub, align: 'left', halo: false });
        U.label(c, 'Shadow spread', TX(0), mid - 19, { size: narrow ? 10.5 : 11, bold: true, color: col.orange, halo: true });
        if (S.found) U.label(c, 'At the widest', TX(0), mid + 25, { size: 10, color: col.green, halo: true });
        /* 読み方（絵の上の帯） */
        var fs = narrow ? 10.5 : 11.5;
        U.label(c, 'Shadow (◆) = point dropped straight onto the stick', box[0], 12, { size: fs, color: INK, align: 'left', halo: false });
        U.label(c, 'Widest shadows = direction the cloud stretches', box[0], 28, { size: fs, color: col.sub, align: 'left', halo: false });
        U.setCanvasLabel(cv, 'A cloud of 100 points and a stick through the center (direction ' + degText(S.phi) + '). ' + (S.scale === 'x10' ? 'Measurement 2 is written with numbers 10 times larger. ' : '') + 'Shadow spread ' + num3(s.spread) + ', lost in the shadows ' + num3(s.lost) + '. ' + (S.found ? 'The widest direction is ' + degText(A.best) + '.' : ''));
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.sweep = null; setBusy(false); sync(); } },
        state: S
      };
    }

    U.defineScenes({ group: GroupScene, axis: AxisScene });
  };

  return X;
});
