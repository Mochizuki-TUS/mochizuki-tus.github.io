/* =====================================================================
   inference-mcmc.easy.js — 近似推論と MCMC シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./inference-mcmc.easy.js')
           計算の本体は inference-mcmc.model.js（makeTarget，mhInit，mhStep，minKLqp，klInit，momentMatch，klPQ，qTerms）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A walk ：歩き回るだけで，山の形を写し取れる？（Metropolis–Hastings 法．くわしい表示の ② mh に対応）
     B trace：こぶが 2 つの形を，釣鐘 1 つでなぞると？（KL の 2 つの向き．くわしい表示の ① approx に対応）
   読む順：lib/mlcore.js → lib/mlui.js → inference-mcmc.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./inference-mcmc.model.js') : root.MLModels.InferenceMCMC;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.InferenceMCMCEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                                   /* くわしい表示 ② の既定の seed と同じ */

  /* ---------- A：歩き回って形を写し取る（MH 法） ----------
     目標の形はくわしい表示 ② の既定と同じ二重井戸 b = 2（p̃(x) = exp[−2(x² − 1)²]．山が x = ±1 に 2 つ）．
     旅人は 1 人（連鎖 1 本）．出発点はくわしい表示の「散らす」の連鎖 1 と同じ p の 5 % 点（−1.2327）．
     乱数も連鎖 1 と同じ rng(seed)．したがって同じ提案幅なら，くわしい表示 ② の連鎖 1 と同じ足あとの列になる */
  var WALK = { kind: 'well', params: { b: 2 } };
  var STEPS = { small: 0.03, mid: 1, big: 10 };          /* 歩幅（提案幅 s） */
  var _walkT = null;
  function walkTarget() { if (!_walkT) _walkT = M.makeTarget(WALK.kind, WALK.params); return _walkT; }
  function walkInit(step) { return M.mhInit(walkTarget(), { K: 1, seed: SEED, s: STEPS[step], init: 'spread' }); }
  /* 1 歩進める（M.mhStep そのもの）．戻り値は直前の 1 歩 {x, xp, lp, lpp, lnr, r, acc, u, accepted} */
  function walkStep(st, step) { return M.mhStep(st, walkTarget(), STEPS[step]); }
  /* 足あと：初期値は数えず，1 歩ごとに「いる場所」を 1 つ（動けなかったときも，その場にもう 1 つ）．n 歩目まで */
  function footprints(st, n) { var xs = st.chains[0].xs; return xs.slice(1, n == null ? xs.length : 1 + n); }
  /* 目標の形で x < 0（左の山）にある確率．格子の上で p を積分する（x = 0 の点は半分ずつ） */
  function leftMass(T) {
    var g = T.grid, s = 0;
    for (var i = 0; i < g.x.length; i++) { if (g.x[i] < 0) s += g.w[i] * g.p[i]; else if (g.x[i] === 0) s += 0.5 * g.w[i] * g.p[i]; }
    return s;
  }
  /* 歩いたあとのまとめ：歩いた数，動けた回数と割合（受理率），左の山にいた割合，谷（x = 0）を越えた回数，足あとを付けた場所の数，同じ場所に続けてとどまった最長の歩数 */
  function walkSummary(fp, moved) {
    var n = fp.length, left = 0, cross = 0, places = {}, nPlaces = 0, run = 1, maxStay = n ? 1 : 0;
    for (var i = 0; i < n; i++) {
      if (fp[i] < 0) left++;
      if (i && ((fp[i] < 0) !== (fp[i - 1] < 0))) cross++;
      if (i && fp[i] === fp[i - 1]) { run++; if (run > maxStay) maxStay = run; } else run = 1;
      var k = String(fp[i]); if (!places[k]) { places[k] = 1; nPlaces++; }
    }
    return { n: n, moved: moved, acc: n ? moved / n : null, left: n ? left / n : null, cross: cross, places: nPlaces, maxStay: maxStay };
  }
  /* 足あとの数を区間ごとに数え，目標の形と同じ「面積 1」にそろえた高さにする（C.histogram の density） */
  function footHist(fp, range, bins) { return C.histogram(fp, { bins: bins, range: range }); }
  /* 直前の 1 歩を言葉にするための数：高さの比 r = p̃(x′)/p̃(x)（上限 1 で打ち切ると受理確率），くじ u，結果 */
  function stepWords(last) {
    if (!last) return null;
    var up = last.lnr >= 0;
    return { up: up, ratio: up ? 1 : Math.exp(last.lnr), lottery: last.u, accepted: last.accepted, x: last.x, xp: last.xp };
  }

  /* ---------- B：こぶが 2 つの形を釣鐘 1 つでなぞる（KL の 2 つの向き） ----------
     なぞりたい形はくわしい表示 ① の「双峰」の既定 w = 0.6，d = 6（左のこぶ 6 割，右のこぶ 4 割．各こぶの標準偏差 1）．
     釣鐘は Gauss 分布 𝒩(m, s²)．
       'qp'（はみ出さない）：KL(q‖p) を最小にする q．M.minKLqp を，なぞり始めの釣鐘 STARTS[start] から．
         なぞり始めは，くわしい表示 ① の初期値 M.klInit（左右のモードの近く，広く中央から）と中心は同じで，幅だけを変えて（左・右は 1 → 2.5，真ん中は 4.66 → 4）
         押したときに動きが見えるようにした．行き着く釣鐘は M.klInit から始めたときと同じ（試験で差 10⁻⁶ 以下を確かめる）．
       'pq'（取りこぼさない）：KL(p‖q) を最小にする q．M.momentMatch（平均と分散の一致．なぞり始めによらない） */
  var STARTS = { left: { m: -3, s: 2.5 }, wide: { m: -0.6, s: 4 }, right: { m: 3, s: 2.5 } };
  var TRACE = { kind: 'mix', params: { w: 0.6, d: 6 } };
  var _traceT = null, _fits = {};
  function traceTarget() { if (!_traceT) _traceT = M.makeTarget(TRACE.kind, TRACE.params); return _traceT; }
  function traceStart(start) { var a = STARTS[start]; return { m: a.m, s: a.s }; }
  function traceFit(method, start) {
    var key = method + '|' + (method === 'qp' ? start : '-');
    if (_fits[key]) return _fits[key];
    var T = traceTarget(), m, s, r;
    if (method === 'qp') { r = M.minKLqp(T, traceStart(start)); m = r.m; s = r.s; }
    else { r = M.momentMatch(T); m = r.mean; s = r.sd; }
    return (_fits[key] = bellInfo(m, s));
  }
  /* 釣鐘 𝒩(m, s²) の数：両向きの KL（nat），右側（x > 0）の確率の見積もり，谷の真ん中（x = 平均 −0.6）での高さ */
  function bellInfo(m, s) {
    var T = traceTarget(), q = M.gaussQ(m, s, false);
    return { m: m, s: s, klqp: M.qTerms(T, q).klqp, klpq: M.klPQ(T, q), right: 1 - C.normCdf(0, m, s), qAt: function (x) { return C.normPdf(x, m, s); } };
  }
  /* なぞり始め → なぞった結果へ動かす絵の途中の釣鐘（中心 m と ln s を同じ割合で動かす．絵の演出で，最適化がたどった道すじではない） */
  /* 斜線で示す所：釣鐘 q が形 p の RATIO 倍より高い所（はみ出し．形がほとんど無い所にかぶさった所）は +1，
     形 p が釣鐘 q の RATIO 倍より高い所（取りこぼし．覆い残した所）は −1，それ以外は 0．
     どちらも高さが floor（絵の最大の高さの 1 %）未満の所は印を付けない（両方ほぼ 0 の遠い裾）．
     KL(q‖p) の中身 q ln(q/p) は q/p が大きい所で大きく，KL(p‖q) の中身 p ln(p/q) は p/q が大きい所で大きい */
  var RATIO = 3;
  function shadeKind(p, q, floor) {
    if (Math.max(p, q) < floor) return 0;
    if (q > RATIO * p) return 1;
    if (p > RATIO * q) return -1;
    return 0;
  }
  function bellBetween(a, b, t) { return { m: a.m + (b.m - a.m) * t, s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * t) }; }

  /* ---------- 表示の数の丸め ---------- */
  function mn(s) { return String(s).replace(/-/g, '−'); }
  function fix(v, d) { var t = v.toFixed(d); if (/^-0\.?0*$/.test(t)) t = t.slice(1); return mn(t); }

  var X = {
    SEED: SEED, WALK: WALK, STEPS: STEPS, TRACE: TRACE, STARTS: STARTS,
    walkTarget: walkTarget, walkInit: walkInit, walkStep: walkStep, footprints: footprints, leftMass: leftMass, walkSummary: walkSummary, footHist: footHist, stepWords: stepWords,
    traceTarget: traceTarget, traceStart: traceStart, traceFit: traceFit, bellInfo: bellInfo, bellBetween: bellBetween, RATIO: RATIO, shadeKind: shadeKind,
    fix: fix, mn: mn
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'inference-mcmc-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', HILL = 'rgba(0,135,108,.16)', HILL_LINE = '#2f6b5a';
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function f2(v) { return fix(v, 2); }

    /* 札の飾り：歩幅（山の上に足あとを 3 つ） */
    function stepIcon(gap) {
      var pts = []; for (var i = 0; i <= 32; i++) { var u = -1.6 + 3.2 * i / 32, y = Math.exp(-2 * Math.pow(u * u - 1, 2)); pts.push((2 + i / 32 * 60).toFixed(1) + ',' + (27 - 20 * y).toFixed(1)); }
      var dots = [-1, 0, 1].map(function (k) { var u = -1 + k * gap, xx = 32 + k * gap * 18.75; if (xx < 4 || xx > 60) return ''; var y = 27 - 20 * Math.exp(-2 * Math.pow(u * u - 1, 2)); return '<circle cx="' + xx.toFixed(1) + '" cy="' + (y - 2.5).toFixed(1) + '" r="2.4" fill="#d55e00"/>'; }).join('');
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="#2f6b5a" stroke-width="1.6"/>' + dots + '</svg>';
    }
    /* 札の飾り：なぞり方（こぶ 2 つと釣鐘） */
    function traceIcon(m, s) {
      var a = [], b = [];
      for (var i = 0; i <= 40; i++) {
        var u = -7 + 14 * i / 40, X0 = (2 + i / 40 * 60).toFixed(1);
        var p = 0.6 * Math.exp(-0.5 * (u + 3) * (u + 3)) + 0.4 * Math.exp(-0.5 * (u - 3) * (u - 3));
        a.push(X0 + ',' + (28 - 30 * p).toFixed(1));
        b.push(X0 + ',' + (28 - 22 * Math.exp(-0.5 * (u - m) * (u - m) / (s * s)) * Math.min(1, 1.4 / s)).toFixed(1));
      }
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + a.join(' ') + '" fill="none" stroke="#2f6b5a" stroke-width="1.4"/><polyline points="' + b.join(' ') + '" fill="none" stroke="#0f4c81" stroke-width="2"/></svg>';
    }
    function hatch(c, x0, y0, x1, y1, color, gap, dir) {
      c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
      c.strokeStyle = color; c.lineWidth = 1;
      var h = y1 - y0;
      for (var x = x0 - h; x < x1 + h; x += gap) { c.beginPath(); if (dir > 0) { c.moveTo(x, y1); c.lineTo(x + h, y0); } else { c.moveTo(x, y0); c.lineTo(x + h, y1); } c.stroke(); }
      c.restore();
    }

    /* ---------------------------------------------------------------
       A：歩き回るだけで，山の形を写し取れる？
       --------------------------------------------------------------- */
    function WalkScene(panel) {
      var T = walkTarget(), RANGE = T.plotRange, BINS = 48, GOAL_LEFT = leftMass(T);
      var S = { step: 'mid', st: walkInit('mid'), shown: 0, one: null, oneT: 1 };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      var MAXN = M.LIMITS.maxSteps;

      /* 歩き足すと「わかったこと」の数（歩数・割合）が画面と食い違うので消す（やってみようは walk を直接呼ぶので消えない） */
      var bMain = E.mainButton('▶ 100 歩あるく', function () { tries.clear(); walk(100, 2600); });
      var bOne = E.button('1 歩だけ（くわしく見る）', function () { tries.clear(); one(); });
      var bMany = E.button('1000 歩まとめて', function () { tries.clear(); walk(1000, 1600); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({
        label: '旅人の歩幅',
        options: [
          { value: 'small', label: '小さい', sub: 'ちょこちょこ', icon: stepIcon(0.18) },
          { value: 'mid', label: 'ほどよい', sub: 'ほどほど', icon: stepIcon(0.75) },
          { value: 'big', label: '大きい', sub: '大また', icon: stepIcon(1.6) }],
        value: S.step,
        onChange: function (v) { stop(); S.step = v; restart(); tries.clear(); sync('歩幅を変えたので，出発点から歩き直します．'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bOne, bMany], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'ほどよい歩幅で歩くと？',
          look: '「ほどよい」歩幅で 2000 歩あるきます．下の足あとの山が，点線の目標の形に近づくかを見ます．',
          run: function (done) { setup('mid'); walk(2000, 2200, done); },
          learned: function () { var w = sum(); return '足あとの山が，目標の 2 つの山の形に近づきました．旅人は谷を何度も越えて両方の山を行き来し，左の山にいた割合は ' + f2(w.left) + '（目標 ' + f2(GOAL_LEFT) + '）です．動けたのは ' + U.fmtInt(w.n) + ' 歩のうち ' + U.fmtInt(w.moved) + ' 回（' + f2(w.acc) + '）で，残りはその場にとどまりました．'; } },
        { label: '歩幅が小さすぎると？',
          look: '「小さい」歩幅で 2000 歩あるきます．足あとが右の山にも付くかを見ます．',
          run: function (done) { setup('small'); walk(2000, 2200, done); },
          learned: function () { var w = sum(); return 'ほとんど毎回動けた（' + f2(w.acc) + '）のに，' + U.fmtInt(w.n) + ' 歩のあいだ一度も谷を越えられず，足あとは左の山にしかありません（左の山にいた割合 ' + f2(w.left) + '）．1 歩が小さいと，谷の向こうへ行くまでにとても多くの歩数が要ります．足あとの山を見て「形はこうだ」と思うと，右の山を見落とします．'; } },
        { label: '歩幅が大きすぎると？',
          look: '「大きい」歩幅で 2000 歩あるきます．動けた割合と，足あとの積み重なり方を見ます．',
          run: function (done) { setup('big'); walk(2000, 2200, done); },
          learned: function () { var w = sum(); return '候補の場所の大半が山のすその外の低い所に出るので，ほとんど断られます（動けたのは ' + U.fmtInt(w.n) + ' 歩のうち ' + U.fmtInt(w.moved) + ' 回，' + f2(w.acc) + '）．足あとは ' + w.places + ' か所にしか付かず，同じ場所に何十個も積み重なって（最長 ' + w.maxStay + ' 歩），足あとの山はとがった棒の寄せ集めになりました．形を細かく写し取るには，もっと多くの歩数が要ります．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'mh', deriv: DERIV + '#s2-1' }));

      function stop() { if (player) { player.cancel(); player = null; } S.shown = S.st.chains[0].n; S.oneT = 1; setBusy(false); }
      function restart() { S.st = walkInit(S.step); S.shown = 0; S.one = null; S.oneT = 1; }
      function setup(step) { stop(); S.step = step; pick.set(step, true); restart(); sync(); draw(); }
      function reset() { stop(); S.step = 'mid'; pick.set('mid', true); restart(); tries.clear(); sync(); draw(); }
      function sum() { return walkSummary(footprints(S.st, S.shown), movedUpTo(S.shown)); }
      /* 動けた回数（n 歩目まで）．足あとの列で「前と違う場所に移った」回数と同じ（提案が同じ値になることは起こらない） */
      function movedUpTo(n) { var xs = S.st.chains[0].xs, k = 0; for (var i = 1; i <= n; i++) if (xs[i] !== xs[i - 1]) k++; return k; }
      function room() { return MAXN - S.st.chains[0].n; }

      /* n 歩あるく．計算は先に全部すませ（M.mhStep），絵は ms ミリ秒かけて足あとを 1 歩ずつ見せる */
      function walk(n, ms, done) {
        stop();
        n = Math.min(n, room());
        if (n <= 0) { sync('歩けるのは ' + U.fmtInt(MAXN) + ' 歩までです．「最初から」でやり直してください．'); return; }
        var from = S.st.chains[0].n;
        for (var i = 0; i < n; i++) walkStep(S.st, S.step);
        S.one = null;
        setBusy(true);
        player = E.anim(ms, function (t) {
          var lin = Math.min(1, t);
          S.shown = from + Math.round(lin * n);
          draw();
        }, function () { player = null; S.shown = S.st.chains[0].n; setBusy(false); sync(); draw(); if (done) done(); });
      }
      /* 1 歩だけ：候補 → 高さを比べる → 進むかとどまるか，をゆっくり見せる */
      function one() {
        stop();
        if (room() <= 0) { sync('歩けるのは ' + U.fmtInt(MAXN) + ' 歩までです．「最初から」でやり直してください．'); return; }
        var last = walkStep(S.st, S.step);
        S.one = stepWords(last); S.oneT = 0;
        setBusy(true);
        player = E.anim(2400, function (t) { S.oneT = t; S.shown = S.st.chains[0].n - (t < 0.82 ? 1 : 0); draw(); },
          function () { player = null; S.oneT = 1; S.shown = S.st.chains[0].n; setBusy(false); sync(); draw(); });
      }
      function setBusy(b) { [bMain, bOne, bMany].forEach(function (x) { x.disabled = b || room() <= 0; }); }

      function sync(msg) {
        var w = sum();
        E.readout(read, [
          { label: '歩いた数', value: U.fmtInt(w.n) + ' 歩', note: msg || (w.n ? '足あとは 1 歩に 1 つ（動けなかった歩も，その場に 1 つ）' : '旅人は左の山のすそ（x ＝ ' + fix(S.st.x0[0], 2) + '）にいます') },
          { label: '動けた割合', value: w.n ? f2(w.acc) : '—', note: w.n ? U.fmtInt(w.n) + ' 歩のうち ' + U.fmtInt(w.moved) + ' 回動けた（受理率）' : 'まだ歩いていません' },
          { label: '左の山にいた割合', value: w.n ? f2(w.left) : '—', note: '目標の形では ' + f2(GOAL_LEFT) + '（左右の山は同じ大きさ）' }]);
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.66, narrow: 0.98, minHeight: 320, maxHeight: 520 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, fs = narrow ? 10.5 : 11.5;
        var st = S.st, ch = st.chains[0], n = S.shown, fp = footprints(st, n);
        var X0 = 14, X1 = W - 14;
        var PX = function (x) { return X0 + (x - RANGE[0]) / (RANGE[1] - RANGE[0]) * (X1 - X0); };
        var axisY = H - (narrow ? 40 : 38);
        var topY0 = narrow ? 50 : 46, topY1 = Math.round(H * 0.47), botY0 = topY1 + (narrow ? 34 : 30), botY1 = axisY - 2;
        var xs = C.linspace(RANGE[0], RANGE[1], 361), py = xs.map(T.pdf), pmax = 0;
        py.forEach(function (v) { pmax = Math.max(pmax, v); });
        /* ---- 上：目標の形（山）と旅人 ---- */
        var TY = function (v) { return topY1 - v / (pmax * 1.12) * (topY1 - topY0); };
        c.save(); c.beginPath(); c.moveTo(PX(xs[0]), topY1);
        xs.forEach(function (x, i) { c.lineTo(PX(x), TY(py[i])); }); c.lineTo(PX(xs[xs.length - 1]), topY1); c.closePath();
        c.fillStyle = HILL; c.fill(); c.strokeStyle = HILL_LINE; c.lineWidth = 2.2; c.lineJoin = 'round';
        c.beginPath(); xs.forEach(function (x, i) { if (i) c.lineTo(PX(x), TY(py[i])); else c.moveTo(PX(x), TY(py[i])); }); c.stroke();
        c.strokeStyle = 'rgba(31,35,40,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X0, topY1 + 0.5); c.lineTo(X1, topY1 + 0.5); c.stroke();
        c.restore();
        /* 谷の線（x = 0）を上下に */
        c.save(); c.strokeStyle = 'rgba(92,102,112,.45)'; c.setLineDash([3, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(PX(0), topY0 - 4); c.lineTo(PX(0), axisY); c.stroke(); c.restore();
        var L = U.labeler(c, [0, 0, W, H]);
        /* 読み方（2 行） */
        U.label(c, '上：目標の形（山が高い所ほど，長くいてほしい場所）', X0, 12, { size: fs, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, narrow ? '高い方へは必ず進む．低い方へは高さの比の確率で進む' : '決まり：高い方へは必ず進む．低い方へは，高さの比の確率で進む（半分の高さなら 2 回に 1 回）', X0, 29, { size: fs - 0.5, color: INK, align: 'left', halo: false });
        L.block(0, 0, W, topY0 - 6);
        /* 1 歩だけ：候補と高さの比べ */
        var cur = ch.xs[n], O = S.one, t = S.oneT;
        if (O && n === ch.n - 1 && t < 1) cur = O.x;
        if (O && (t < 1 || n === ch.n)) {
          /* 判定の文（上の 2 行）．場所を先に取っておき，候補の名札がそこへ動かないようにする（文は t ≥ 0.55 で出す） */
          var verdict, small = O.ratio < 0.005, tiny = small && !O.accepted, rs = small ? mn(O.ratio.toPrecision(2)) : fix(O.ratio, 2);
          if (O.up) verdict = ['候補の方が高い → 必ず進む', ''];
          else {
            var uu = small ? mn(O.lottery.toPrecision(2)) : fix(O.lottery, 2); if (!small && uu === rs) { uu = fix(O.lottery, 3); rs = fix(O.ratio, 3); }
            verdict = tiny ? ['候補の高さは，いまの高さのほぼ 0 倍（ずっと低い）', 'くじ ' + uu + ' → ほぼ必ず断られて，とどまる']
              : ['候補の高さは，いまの ' + rs + ' 倍 → ' + rs + ' の確率で進む', 'くじ ' + uu + ' → ' + (O.accepted ? rs + ' より小さいので進む' : rs + ' 以上なので，とどまる')];
          }
          var vy = topY0 + 2, vh = fs + 4;
          var vx = PX(O.x) > (X0 + X1) / 2 ? X0 + 4 : X1 - 4, al = vx < (X0 + X1) / 2 ? 'left' : 'right';
          var vw = Math.max(U.textWidth(c, verdict[0], fs, true), verdict[1] ? U.textWidth(c, verdict[1], fs, true) : 0);
          var vL = al === 'left' ? vx : vx - vw;
          L.block(vL - 1, vy - vh / 2, vL + vw + 1, vy + (verdict[1] ? 16 : 0) + vh / 2);
          var showCand = t >= 0.05 || t === 1, xp = O.xp, inside = xp >= RANGE[0] && xp <= RANGE[1];
          if (showCand) {
            var cx = inside ? PX(xp) : (xp < RANGE[0] ? X0 + 6 : X1 - 6), cy = inside ? TY(T.pdf(xp)) - 6 : topY1 - 10;
            if (t >= 0.3 || t === 1) {
              /* 高さの棒（いま・候補） */
              var gx = PX(O.x);
              c.save(); c.lineWidth = 3; c.strokeStyle = 'rgba(213,94,0,.55)'; c.beginPath(); c.moveTo(gx, topY1); c.lineTo(gx, TY(T.pdf(O.x))); c.stroke();
              if (inside) { c.strokeStyle = 'rgba(15,76,129,.6)'; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(cx, topY1); c.lineTo(cx, TY(T.pdf(xp))); c.stroke(); }
              c.restore();
            }
            c.save(); c.setLineDash([2, 3]); c.strokeStyle = col.accent; c.lineWidth = 1.4; c.beginPath();
            var wx = PX(O.x), wy = TY(T.pdf(O.x)) - 8; c.moveTo(wx, wy); c.quadraticCurveTo((wx + cx) / 2, Math.min(wy, cy) - 26, cx, cy - 6); c.stroke(); c.restore();
            c.save(); c.fillStyle = '#fff'; c.strokeStyle = col.accent; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 6, 0, 2 * Math.PI); c.fill(); c.stroke(); c.restore();
            /* 旅人の絵と高さの棒の上に名札を重ねない（小さい歩幅では候補が旅人のすぐ隣に出る） */
            var wbx = PX(O.x), wby = TY(T.pdf(O.x));
            L.block(wbx - 10, wby - 32, wbx + 10, topY1);
            if (O.accepted && inside) L.block(cx - 10, TY(T.pdf(xp)) - 32, cx + 10, TY(T.pdf(xp)));   /* 進んだ後の旅人の位置 */
            L.add(inside ? '候補' : '候補は図の外（とても低い）', cx, cy - 18, { size: fs, bold: true, color: col.accent, dy: [0, -12, 12, -24, 24, -36] });
          }
          if (t >= 0.55 || t === 1) {
            var vopt = { size: fs, bold: true, color: O.accepted ? col.green : col.red, align: al };
            U.label(c, verdict[0], vx, vy, vopt);
            if (verdict[1]) U.label(c, verdict[1], vx, vy + 16, vopt);
          }
          if (t >= 0.82 || t === 1) cur = O.accepted ? O.xp : O.x;
          if (t > 0.82 && t < 1 && O.accepted) { var tt = (t - 0.82) / 0.18; cur = O.x + (O.xp - O.x) * tt; }
        }
        /* 旅人 */
        var wxp = Math.max(RANGE[0], Math.min(RANGE[1], cur)), wyp = TY(T.pdf(wxp));
        walker(c, PX(wxp), wyp - 3);
        L.block(PX(wxp) - 10, wyp - 30, PX(wxp) + 10, wyp);
        L.add('旅人', PX(wxp) + (wxp > 0 ? -26 : 26), wyp - 22, { size: fs, bold: true, color: col.orange, dy: [0, -12, 12] });
        /* ---- 下：足あとの山 ---- */
        U.label(c, '下：足あとを積み上げた山（点線は目標の形）', X0, botY0 - 14, { size: fs, bold: true, color: INK, align: 'left', halo: false });
        var hist = n ? footHist(fp, RANGE, BINS) : null, gmax = pmax * 1.12;
        if (hist) hist.density.forEach(function (v) { gmax = Math.max(gmax, v * 1.05); });
        var BY = function (v) { return botY1 - Math.min(v / gmax, 1) * (botY1 - botY0); };
        if (hist) {
          c.save(); c.fillStyle = 'rgba(15,76,129,.30)'; c.strokeStyle = 'rgba(15,76,129,.8)'; c.lineWidth = 1;
          for (var b = 0; b < BINS; b++) { if (!hist.counts[b]) continue; var a0 = PX(hist.edges[b]), a1 = PX(hist.edges[b + 1]), yb = BY(hist.density[b]); c.fillRect(a0 + 0.5, yb, a1 - a0 - 1, botY1 - yb); c.strokeRect(a0 + 1, yb + 0.5, a1 - a0 - 2, botY1 - yb - 0.5); }
          c.restore();
        }
        c.save(); c.strokeStyle = INK; c.lineWidth = 1.8; c.setLineDash([3, 3]); c.beginPath();
        xs.forEach(function (x, i) { if (i) c.lineTo(PX(x), BY(py[i])); else c.moveTo(PX(x), BY(py[i])); }); c.stroke(); c.restore();
        if (!n) U.label(c, 'まだ足あとがありません．「▶ 100 歩あるく」を押してください', (X0 + X1) / 2, (botY0 + botY1) / 2 + 6, { size: fs, color: col.sub });
        /* 軸と言葉の目盛 */
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, axisY + 0.5); c.lineTo(X1, axisY + 0.5); c.stroke(); c.restore();
        U.label(c, '左の山', PX(-1), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '谷', PX(0), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '右の山', PX(1), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '横軸：場所 x', (X0 + X1) / 2, axisY + 29, { size: fs - 0.5, color: col.sub, halo: false });
        var w = sum();
        U.setCanvasLabel(cv, '目標の形は，谷をはさんで同じ大きさの山が 2 つ並んだ形です．歩幅「' + ({ small: '小さい', mid: 'ほどよい', big: '大きい' })[S.step] + '」の旅人が ' + w.n + ' 歩あるき，いまの場所は x ＝ ' + fix(cur, 2) + '．' + (w.n ? '動けた割合 ' + f2(w.acc) + '，左の山にいた割合 ' + f2(w.left) + '（目標 ' + f2(GOAL_LEFT) + '）．足あとを付けた場所は ' + w.places + ' か所．' : 'まだ足あとはありません．') + (S.one && S.oneT === 1 ? '直前の 1 歩は' + (S.one.accepted ? '進みました．' : 'とどまりました．') : ''));
      }
      function walker(c, x, y) {
        c.save();
        c.fillStyle = col.orange; c.strokeStyle = '#fff'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x, y - 15); c.lineTo(x + 7, y); c.closePath(); c.fill(); c.stroke();   /* 体 */
        c.beginPath(); c.arc(x, y - 20, 5.5, 0, 2 * Math.PI); c.fill(); c.stroke();              /* 頭 */
        c.restore();
      }
      restart();
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.shown = S.st.chains[0].n; S.oneT = 1; setBusy(false); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：こぶが 2 つの形を，釣鐘 1 つでなぞると？
       --------------------------------------------------------------- */
    function TraceScene(panel) {
      var T = traceTarget(), RANGE = T.plotRange, RIGHT = 1 - leftMass(T);
      var S = { method: 'qp', start: 'left', bell: null, fitted: false, prev: null, last: null };
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      var bMain = E.mainButton('▶ 釣鐘でなぞる', function () { tries.clear(); play(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pM = E.choice({
        label: 'なぞり方',
        options: [
          { value: 'qp', label: 'はみ出さない', sub: '無い所にかぶせない', icon: traceIcon(-3, 1) },
          { value: 'pq', label: '取りこぼさない', sub: 'ある所は全部覆う', icon: traceIcon(-0.6, 3.1) }],
        value: S.method,
        onChange: function (v) { stop(); S.method = v; toStart(); tries.clear(); sync(); draw(); }
      });
      var pS = E.choice({
        label: 'なぞり始めの場所',
        options: [{ value: 'left', label: '左から' }, { value: 'wide', label: '真ん中から' }, { value: 'right', label: '右から' }],
        value: S.start,
        onChange: function (v) { stop(); S.start = v; toStart(); tries.clear(); sync(); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(pM.el);
      ctl.appendChild(pS.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: 'はみ出さないようになぞると？',
          look: '「はみ出さない」なぞり方で，左からなぞります．釣鐘がどこに落ち着くか，右のこぶがどうなるかを見ます．',
          run: function (done) { setup('qp', 'left'); play(done); },
          learned: function () { var f = traceFit('qp', 'left'); return '釣鐘は左のこぶと同じ位置・同じ幅に収まりました（真ん中 ' + fix(f.m, 2) + '，幅 ' + f2(f.s) + '）．釣鐘は面積 1 なので，6 割のこぶより高く描かれます．右のこぶは覆っていないので，右側にある確率の見積もりは ' + f2(f.right) + ' で，本当の ' + f2(RIGHT) + ' を見落とします．形がほとんど無い所（谷）にかぶさるのをきらうと，こぶの 1 つに収まります．'; } },
        { label: 'なぞり始めを右にすると？',
          look: '同じ「はみ出さない」なぞり方で，右からなぞります．釣鐘が落ち着く場所を，1 つ目と比べます．',
          run: function (done) { setup('qp', 'right'); play(done); },
          learned: function () { var f = traceFit('qp', 'right'), g = traceFit('qp', 'left'); return '今度は右のこぶに収まりました（真ん中 ' + fix(f.m, 2) + '，幅 ' + f2(f.s) + '）．はみ出さないなぞり方では，どちらのこぶに落ち着くかが，なぞり始めの場所で変わります．形全体とのずれは，大きい左のこぶに収まった方が小さくなります（ずれの大きさ ' + f2(g.klqp) + ' と ' + f2(f.klqp) + '）．'; } },
        { label: '取りこぼさないようになぞると？',
          look: '「取りこぼさない」なぞり方にします．釣鐘の幅と，真ん中がどこに来るかを見ます．',
          run: function (done) { setup('pq', 'left'); play(done); },
          learned: function () { var f = traceFit('pq', 'left'); return '釣鐘は 2 つのこぶを両方覆うように広がり（幅 ' + f2(f.s) + '），真ん中は谷の ' + fix(f.m, 2) + ' に来ました．谷では形がほとんど無いのに，釣鐘はそこをいちばん高く見積もっています（x ＝ ' + fix(f.m, 2) + ' での高さ：釣鐘 ' + f2(f.qAt(f.m)) + '，本当の形 ' + f2(T.pdf(f.m)) + '）．どちらのなぞり方にも，得意な所と苦手な所があります．'; } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'approx', deriv: DERIV + '#s2-2' }));

      function stop() { if (player) { player.cancel(); player = null; var b = traceFit(S.method, S.start); S.bell = b; S.fitted = true; S.last = { m: b.m, s: b.s }; } setBusy(false); }
      function toStart() { if (S.last) S.prev = S.last; S.fitted = false; S.bell = traceStart(S.start); }
      function setup(m, s) { stop(); S.method = m; pM.set(m, true); S.start = s; pS.set(s, true); S.prev = S.last; S.fitted = false; S.bell = traceStart(s); sync(); draw(); }
      function reset() { stop(); S.prev = null; S.last = null; S.method = 'qp'; pM.set('qp', true); S.start = 'left'; pS.set('left', true); S.fitted = false; S.bell = traceStart('left'); tries.clear(); sync(); draw(); }
      function play(done) {
        stop();
        var a = traceStart(S.start), b = traceFit(S.method, S.start);
        if (S.fitted) S.prev = S.last;
        S.fitted = false; setBusy(true);
        player = E.anim(1300, function (t) { S.bell = bellBetween(a, b, t); draw(); }, function () { player = null; S.bell = b; S.fitted = true; S.last = { m: b.m, s: b.s }; setBusy(false); sync(); draw(); if (done) done(); });
      }
      function setBusy(b) { bMain.disabled = b; }
      function info() { return S.fitted ? traceFit(S.method, S.start) : bellInfo(S.bell.m, S.bell.s); }

      function sync() {
        var f = info(), where = f.m < -1.5 ? '左のこぶの上' : f.m > 1.5 ? '右のこぶの上' : '谷のあたり';
        E.readout(read, [
          { label: '釣鐘の真ん中', value: fix(f.m, 2), note: S.fitted ? where + (S.method === 'pq' ? '（なぞり始めによらず同じ）' : '') : 'なぞり始めの釣鐘（まだなぞっていません）' },
          { label: '釣鐘の幅', value: f2(f.s), note: 'こぶ 1 つの幅は 1.00' },
          { label: '右側（x &gt; 0）にある確率の見積もり', value: f2(f.right), note: '本当の形では ' + f2(RIGHT) }]);
        setBusy(!!player);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.6, narrow: 0.95, minHeight: 300, maxHeight: 470 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, fs = narrow ? 10.5 : 11.5;
        var X0 = 14, X1 = W - 14, axisY = H - (narrow ? 40 : 38), Y0 = narrow ? 64 : 58, Y1 = axisY - 2;
        var PX = function (x) { return X0 + (x - RANGE[0]) / (RANGE[1] - RANGE[0]) * (X1 - X0); };
        var xs = C.linspace(RANGE[0], RANGE[1], 401), py = xs.map(T.pdf);
        var bell = S.bell, qy = xs.map(function (x) { return C.normPdf(x, bell.m, bell.s); });
        var prev = S.prev, ymax = 0;
        py.forEach(function (v) { ymax = Math.max(ymax, v); }); qy.forEach(function (v) { ymax = Math.max(ymax, v); });
        if (prev) ymax = Math.max(ymax, C.normPdf(prev.m, prev.m, prev.s));
        ymax *= 1.12;
        var PY = function (v) { return Y1 - v / ymax * (Y1 - Y0); };
        /* なぞりたい形 */
        c.save(); c.beginPath(); c.moveTo(PX(xs[0]), Y1); xs.forEach(function (x, i) { c.lineTo(PX(x), PY(py[i])); }); c.lineTo(PX(xs[xs.length - 1]), Y1); c.closePath(); c.fillStyle = HILL; c.fill(); c.restore();
        /* はみ出し（釣鐘が形の 3 倍より高い所）：／の斜線，取りこぼし（形が釣鐘の 3 倍より高い所）：＼の細かい斜線．縦の帯ごとに塗る */
        var overA = 0, underA = 0, overX = null, underX = null, overBest = 0, underBest = 0, floor = 0.01 * ymax;
        for (var i = 0; i < xs.length - 1; i++) {
          var a0 = PX(xs[i]), a1 = PX(xs[i + 1]), pm = (py[i] + py[i + 1]) / 2, qm = (qy[i] + qy[i + 1]) / 2, kind = shadeKind(pm, qm, floor);
          if (kind > 0) { hatch(c, a0, PY(qm), a1 + 0.6, PY(pm), 'rgba(213,94,0,.75)', 6, 1); overA += qm - pm; if (qm - pm > overBest) { overBest = qm - pm; overX = (xs[i] + xs[i + 1]) / 2; } }
          else if (kind < 0) { hatch(c, a0, PY(pm), a1 + 0.6, PY(qm), 'rgba(123,50,148,.6)', 4, -1); underA += pm - qm; if (pm - qm > underBest) { underBest = pm - qm; underX = (xs[i] + xs[i + 1]) / 2; } }
        }
        c.save(); c.strokeStyle = HILL_LINE; c.lineWidth = 2.2; c.lineJoin = 'round'; c.beginPath(); xs.forEach(function (x, i) { if (i) c.lineTo(PX(x), PY(py[i])); else c.moveTo(PX(x), PY(py[i])); }); c.stroke(); c.restore();
        if (prev) { c.save(); c.strokeStyle = FAINT; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); xs.forEach(function (x, i) { var v = C.normPdf(x, prev.m, prev.s); if (i) c.lineTo(PX(x), PY(v)); else c.moveTo(PX(x), PY(v)); }); c.stroke(); c.restore(); }
        c.save(); c.strokeStyle = col.accent; c.lineWidth = 3.2; c.setLineDash(S.fitted || player ? [] : [9, 4]); c.lineJoin = 'round'; c.beginPath(); xs.forEach(function (x, i) { if (i) c.lineTo(PX(x), PY(qy[i])); else c.moveTo(PX(x), PY(qy[i])); }); c.stroke(); c.restore();
        c.save(); c.strokeStyle = 'rgba(31,35,40,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X0, Y1 + 0.5); c.lineTo(X1, Y1 + 0.5); c.stroke(); c.restore();
        /* 読み方（2 行） */
        U.label(c, '緑の山 ＝ なぞりたい形（左のこぶ 6 割，右のこぶ 4 割）', X0, 12, { size: fs, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, narrow ? '太い線 ＝ 釣鐘．／ ＝ はみ出し，＼ ＝ 取りこぼし' : '太い線 ＝ 釣鐘．／の斜線 ＝ はみ出し（形がほとんど無い所），＼の斜線 ＝ 取りこぼし', X0, 29, { size: fs - 0.5, color: INK, align: 'left', halo: false });
        var L = U.labeler(c, [0, 0, W, H]);
        L.block(0, 0, W, Y0 - 16);
        var kq = 0; qy.forEach(function (v, i) { if (v > qy[kq]) kq = i; });
        var bname = S.fitted ? 'なぞった釣鐘' : player ? '釣鐘（動いている）' : 'なぞり始めの釣鐘';
        L.add(bname, Math.min(Math.max(PX(xs[kq]), X0 + 50), X1 - 50), PY(qy[kq]) - 12, { size: fs + 0.5, bold: true, color: col.accent });
        if (prev) { var kp = 0, pv = xs.map(function (x) { return C.normPdf(x, prev.m, prev.s); }); pv.forEach(function (v, i) { if (v > pv[kp]) kp = i; }); L.add('1 つ前の釣鐘', Math.min(Math.max(PX(xs[kp]), X0 + 40), X1 - 40), PY(pv[kp]) - 10, { size: fs, color: '#6b7480' }); }
        var dxs = (X1 - X0) / 401;
        if (overX !== null && overA * dxs > 3) L.add('はみ出し', PX(overX), (PY(C.normPdf(overX, bell.m, bell.s)) + PY(T.pdf(overX))) / 2, { size: fs, bold: true, color: col.orange });
        if (underX !== null && underA * dxs > 3) L.add('取りこぼし', PX(underX), PY(T.pdf(underX)) - 10, { size: fs, bold: true, color: col.purple });
        /* 軸と言葉の目盛 */
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, axisY + 0.5); c.lineTo(X1, axisY + 0.5); c.stroke(); c.restore();
        U.label(c, '左のこぶ', PX(-3), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '谷', PX(0), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '右のこぶ', PX(3), axisY + 13, { size: fs, bold: true, color: INK, halo: false });
        U.label(c, '横軸：x', (X0 + X1) / 2, axisY + 29, { size: fs - 0.5, color: col.sub, halo: false });
        var f = info();
        U.setCanvasLabel(cv, 'なぞりたい形は，左に大きいこぶ（6 割），右に小さいこぶ（4 割）がある形です．' + (S.fitted ? '「' + (S.method === 'qp' ? 'はみ出さない' : '取りこぼさない') + '」なぞり方でなぞった' : 'なぞり始めの') + '釣鐘は，真ん中 ' + fix(f.m, 2) + '，幅 ' + f2(f.s) + '．右側にある確率の見積もり ' + f2(f.right) + '（本当は ' + f2(RIGHT) + '）．');
      }

      S.bell = traceStart(S.start);
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { stop(); sync(); } },
        state: S
      };
    }

    U.defineScenes({ walk: WalkScene, trace: TraceScene });
  };

  return X;
});
