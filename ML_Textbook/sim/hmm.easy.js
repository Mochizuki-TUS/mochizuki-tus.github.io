/* =====================================================================
   hmm.easy.js — 系列モデルのシミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./hmm.easy.js')
           計算の本体は hmm.model.js（sampleHMM，analyze，forwardBackwardScaled，sampleRW，kalman，kalmanSummary，kalmanSteady）をそのまま使う．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A guess：炉はいま，正常？ それとも劣化？（隠れ Markov モデルのフィルタリングと平滑化．くわしい表示の ① hmm に対応）
     B track：ぶれる体重計で，本当の体重は分かる？（1 次元の Kalman フィルター．くわしい表示の ② kalman に対応）
   読む順：lib/mlcore.js → lib/mlui.js → hmm.model.js → この file → ページの UI の script（MLUI.boot）
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./hmm.model.js') : root.MLModels.Hmm;
  var X = factory(C, M);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.HmmEasy = X; }
  if (!node && root && root.document) X.pre(root);
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                 /* くわしい表示の既定の seed と同じ */
  var T = 100;                         /* 系列の長さ（くわしい表示の既定 T = 100 と同じ） */
  var NREC = 5;                        /* 「別の記録に替える」「別の人に替える」で回す数（seed は SEED + k） */

  /* ---- A：炉（隠れ Markov モデル）．パラメーターはくわしい表示 ① の既定と同じ ---- */
  var PI = [0.95, 0.05], A11 = 0.97, A22 = 0.95;
  /* 温度計の当てになり具合 ＝ 出力分布の離れ具合 s（くわしい表示 ① のつまみ s）．ふつう ＝ 既定の 0.7 */
  var CLUES = { none: 0, normal: 0.7, good: 0.9 };
  /* 炉の記録 k（seed SEED + k）を，温度計 clue で作る．記録 0・ふつう はくわしい表示 ① の既定と同じ系列．
     状態の列 z は clue によらない（乱数を状態 → 観測の順に 1 つずつ使い，状態の引き方は B に関係しないため） */
  function guessData(k, clue) {
    var A = M.makeA(A11, A22), B = M.discreteB(CLUES[clue]);
    var d = M.sampleHMM(C.rng(SEED + k), PI, A, T, { type: 'discrete', B: B });
    var logE = M.logEmissionDiscrete(B, d.x);
    var res = M.analyze(PI, A, logE, d.z);
    return { k: k, clue: clue, s: CLUES[clue], z: d.z, x: d.x, A: A, B: B, logE: logE, res: res,
      filter: res.scaled.filter.map(function (p) { return p[1]; }) };
  }
  /* 届いた n 個の目盛りだけで「あとから見直した」確率 γ_t(2) = p(z_t = 2 | x_{1:n})（t = 1..n）．n = T ならくわしい表示の平滑化と同じ */
  function guessSmooth(g, n) {
    if (n <= 0) return [];
    if (n === T) return g.res.scaled.gamma.map(function (p) { return p[1]; });
    var fb = M.forwardBackwardScaled(PI, g.A, g.logE.slice(0, n));
    return fb.gamma.map(function (p) { return p[1]; });
  }
  /* 「確率が 0.5 より上なら劣化」と判断したときに，最初の n 時間で当たった割合（model.js の argmaxRows・accuracy と同じ規則） */
  function hitRate(z, probs, n) {
    if (!n) return null;
    var P = probs.slice(0, n).map(function (p) { return [1 - p, p]; });
    return M.accuracy(z.slice(0, n), M.argmaxRows(P));
  }
  /* 判断を誤った時刻（1 始まり） */
  function misses(z, probs, n) {
    var out = []; for (var t = 0; t < n; t++) if ((probs[t] > 1 - probs[t] ? 1 : 0) !== z[t]) out.push(t + 1);
    return out;
  }
  /* 劣化の区間（1 始まりの [始め, 終わり] の列） */
  function runs(z) {
    var out = [], s0 = -1;
    for (var t = 0; t <= z.length; t++) { var on = t < z.length && z[t] === 1; if (on && s0 < 0) s0 = t + 1; if (!on && s0 > 0) { out.push([s0, t]); s0 = -1; } }
    return out;
  }
  /* from 時（1 始まり）以降で，確率が 0.5 を最初に超える時刻（無ければ null） */
  function firstAbove(probs, from) { for (var t = from - 1; t < probs.length; t++) if (probs[t] > 0.5) return t + 1; return null; }
  /* 確率に添える言葉（画面に出す小数 2 桁に丸めた値で選ぶ．丸めた数と言葉が食い違わないように） */
  function word(p) { p = Math.round(p * 100) / 100; return p < 0.2 ? 'きっと正常' : p < 0.4 ? 'たぶん正常' : p <= 0.6 ? 'どちらとも言えない' : p <= 0.8 ? 'たぶん劣化' : 'きっと劣化'; }

  /* ---- B：体重（1 次元の Kalman フィルター）．計算は無次元の量 v（くわしい表示 ② と同じ）で行い，画面では kg に直す：
     体重 (kg) = 60 + 0.5 × v．過程ノイズの分散 q = 0.2（＝ 1 日に 0.22 kg くらい上下），μ_0 = 0，P_0 = 1（＝ 量る前の見当 60 kg，±1.0 kg）．
     体重計のぶれ（観測ノイズの分散 r）は 0.1，1，4（標準偏差 0.16，0.5，1.0 kg）．人 k の seed は SEED + k．人 0・ふつう はくわしい表示 ② の既定と同じ系列 ---- */
  var KG0 = 60, KGS = 0.5, Q = 0.2, MU0 = 0, P0 = 1;
  var NOISES = { small: 0.1, normal: 1, big: 4 };
  function toKg(v) { return KG0 + KGS * v; }
  /* 見当の幅（95 % くらい）：±2√P_t を kg に直したもの */
  function halfKg(P) { return KGS * 2 * Math.sqrt(P); }
  /* 人 k の 100 日．noise：体重計のぶれ，miss：量れない日（くわしい表示 ② の「観測の欠け」と同じ日）を入れるか．
     フィルターはデータと同じ q，r を使う（くわしい表示 ② の「データと同じ q, r を使う」） */
  function trackData(k, noise, miss) {
    var r = NOISES[noise], raw = M.sampleRW(C.rng(SEED + k), T, Q, r, MU0, P0);
    var mask = miss ? M.missingMask(T) : raw.x.map(function () { return false; });
    var x = M.applyMask(raw.x, mask), kf = M.kalman(x, Q, r, MU0, P0);
    return { k: k, noise: noise, miss: !!miss, r: r, z: raw.z, xAll: raw.x, x: x, mask: mask, kf: kf,
      sum: kf.error ? null : M.kalmanSummary(raw.z, x, kf), steady: M.kalmanSteady(Q, r) };
  }
  /* 最初の n 日の要約（kg）：推定のずれ・表示のずれ（2 乗平均の平方根） */
  function trackErr(tr, n) {
    var se = 0, so = 0, no = 0;
    for (var t = 0; t < n; t++) { var d = tr.kf.mu[t] - tr.z[t]; se += d * d; if (tr.x[t] !== null) { var e = tr.x[t] - tr.z[t]; so += e * e; no++; } }
    return { est: n ? KGS * Math.sqrt(se / n) : null, obs: no ? KGS * Math.sqrt(so / no) : null };
  }

  /* 表示の数の丸め */
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function kg1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function pct(v) { return String(Math.round(v * 100)); }

  var X = {
    SEED: SEED, T: T, NREC: NREC, PI: PI, A11: A11, A22: A22, CLUES: CLUES,
    guessData: guessData, guessSmooth: guessSmooth, hitRate: hitRate, misses: misses, runs: runs, firstAbove: firstAbove, word: word,
    KG0: KG0, KGS: KGS, Q: Q, MU0: MU0, P0: P0, NOISES: NOISES, toKg: toKg, halfKg: halfKg, trackData: trackData, trackErr: trackErr,
    f2: f2, kg1: kg1, pct: pct
  };

  /* =================================================================
     読み込みの直後（MLUI.boot より前）：?mode=hand（くわしい表示 ① の手計算モード）だけで開かれたら，① を開く
     （旧ページ hmm.html?mode=hand と同じ画面にするため．?level= や #KEY や ?only= があればそちらに従う）
     ================================================================= */
  X.pre = function (w) {
    try {
      var L = w.location;
      if (/[?&]mode=hand(?:&|$)/.test(L.search) && !/[?&](level|only)=/.test(L.search) && !L.hash && w.history && w.history.replaceState)
        w.history.replaceState(null, '', L.pathname + L.search + '#hmm');
    } catch (e) { /* 何もしない */ }
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'hmm-derivation.html';
    var INK = '#15202b', ANS = col.purple, LOWC = col.sky, HIC = col.orange;
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function hatch(c, x0, y0, x1, y1, color, gap) {
      c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
      c.strokeStyle = color; c.lineWidth = 1;
      for (var hx = x0 - (y1 - y0); hx < x1; hx += gap || 5) { c.beginPath(); c.moveTo(hx, y1); c.lineTo(hx + (y1 - y0), y0); c.stroke(); }
      c.restore();
    }
    /* 札の飾り：状態ごとの目盛りの出方（正常・劣化 × 低・中・高 の棒） */
    function clueIcon(s) {
      var B = M.discreteB(s), h = '';
      [0, 1].forEach(function (j) {
        for (var v = 0; v < 3; v++) {
          var x = 4 + j * 31 + v * 9, bh = Math.max(1, B[j][v] * 36);
          h += '<rect x="' + x + '" y="' + (27 - bh).toFixed(1) + '" width="7" height="' + bh.toFixed(1) + '" fill="' + (j ? '#7b3294' : '#0f4c81') + '"' + (j ? ' fill-opacity=".75"' : '') + '/>';
        }
      });
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="27.5" x2="62" y2="27.5" stroke="#9aa3ad" stroke-width="1"/>' + h + '</svg>';
    }
    function noiseIcon(r) {
      var s = Math.sqrt(r) / 2, pts = [];
      for (var i = 0; i <= 32; i++) { var u = -1.25 + 2.5 * i / 32; pts.push((2 + i / 32 * 60).toFixed(1) + ',' + (28 - 24 * Math.exp(-0.5 * u * u / (s * s))).toFixed(1)); }
      return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="#d55e00" stroke-width="2"/></svg>';
    }

    /* ---------------------------------------------------------------
       A：炉はいま，正常？ それとも劣化？
       --------------------------------------------------------------- */
    function GuessScene(panel) {
      var S = { rec: 0, clue: 'normal', n: 0, grow: 1, reveal: false, review: false, playing: false };
      var G = guessData(0, 'normal');
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function stop() { if (player) { player.cancel(); player = null; } S.grow = 1; S.playing = false; }

      var bMain = E.mainButton('▶ 続けて受け取る', function () { tries.clear(); if (S.playing) { stop(); sync(); draw(); } else play(T, 90, null); });
      var bOne = E.button('1 つだけ受け取る', function () { stop(); tries.clear(); play(S.n + 1, 650, null); });
      var bAns = E.button('答え合わせ', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bRev = E.button('あとから見直す', function () { S.review = !S.review; sync(); draw(); });
      var bNew = E.button('別の記録に替える', function () { stop(); S.rec = (S.rec + 1) % NREC; G = guessData(S.rec, S.clue); S.n = 0; S.reveal = false; S.review = false; tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({
        label: '温度計の当てになり具合',
        options: [
          { value: 'none', label: '手がかりなし', sub: 'どちらでも同じ出方', icon: clueIcon(0) },
          { value: 'normal', label: 'ふつう', sub: '劣化だと高め', icon: clueIcon(0.7) },
          { value: 'good', label: 'よく当たる', sub: 'ほぼ目盛りで分かる', icon: clueIcon(0.9) }],
        value: S.clue,
        onChange: function (v) { stop(); S.clue = v; G = guessData(S.rec, v); S.n = 0; S.review = false; tries.clear(); sync('温度計を替えたので，最初から受け取り直します．'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bOne, bAns, bRev], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '劣化が始まったら，すぐ気づける？',
          look: '答え合わせを出したまま，64 時間目から 1 時間ずつ受け取ります．本当の状態が劣化に変わったあと，線が 0.5 を超えるのはいつかを見ます．',
          run: function (done) { setup('normal', 64, true, false); play(75, 550, done); },
          learned: function () {
            var on = runs(G.z)[0][0], up = firstAbove(G.filter, on), xo = M.SYMBOLS[G.x[on - 1]];
            return '本当は ' + on + ' 時間目から劣化していますが，確率が 0.5 を超えたのは ' + up + ' 時間目（' + (up - on) + ' 時間遅れ）でした．' + on + ' 時間目の目盛りは「' + xo + '」で，どちらの状態でも同じ確率（3 回に 1 回）で出るので，判断の材料になりませんでした．「高」が続いて，ようやく劣化らしいと分かります．';
          } },
        { label: 'あとから見直すと？',
          look: '100 時間ぶんを全部受け取ってから「あとから見直す」を押した状態にします．点線（あとの目盛りも使った確率）と実線（その時までの目盛りで出した確率）を比べます．',
          run: function (done) { setup('normal', 0, true, false); play(T, 0, function () { S.review = true; sync(); draw(); done(); }); },
          learned: function () {
            var on = runs(G.z)[0][0], sm = guessSmooth(G, T);
            return '点線（あとの目盛りも使った確率）は，あとから届いた「高」の続きを知っているので，劣化が始まった ' + on + ' 時間目にもう ' + f2(sm[on - 1]) + ' です（実線は ' + f2(G.filter[on - 1]) + '）．実線では誤って劣化と判断した 42〜44・47 時間目のまちがいも消え，当たった割合は ' + f2(hitRate(G.z, G.filter, T)) + ' から ' + f2(hitRate(G.z, sm, T)) + ' に上がりました．ただし見直しは，後の目盛りが届いてからしかできません．';
          } },
        { label: '温度計が当てにならないと？',
          look: '「手がかりなし」の温度計で 100 時間ぶんを受け取ります．線が目盛りに反応するかを見ます．',
          run: function (done) { setup('none', 0, true, false); play(T, 0, done); },
          learned: function () {
            var mx = Math.max.apply(null, G.filter), ok = hitRate(G.z, G.filter, T), nn = G.z.filter(function (v) { return v === 0; }).length;
            return '目盛りが炉の状態と関係なく出るので，線は目盛りに反応せず，なめらかに ' + f2(mx) + ' くらいまで上がるだけです（どの時間も 0.5 より下）．いつも「正常」と答えることになり，当たった割合は ' + f2(ok) + '．これは 100 時間のうち正常だった ' + nn + ' 時間ぶんで，「いつも正常と答える」のと同じです．手がかりが状態について何も語らなければ，当てようがありません．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);

      /* やってみよう：炉 1 の記録に戻し，温度計と受け取った数をそろえる（わかったことの数を解説ページと同じにするため） */
      function setup(clue, n, reveal, review) {
        stop(); S.rec = 0; S.clue = clue; pick.set(clue, true); G = guessData(0, clue); S.n = n; S.reveal = reveal; S.review = review; sync(); draw();
      }
      function reset() { stop(); S.rec = 0; S.clue = 'normal'; pick.set('normal', true); G = guessData(0, 'normal'); S.n = 0; S.reveal = false; S.review = false; tries.clear(); sync(); draw(); }
      /* 受け取った数を target まで増やして見せる．per：1 つあたりの時間（ms．0 なら全体を約 1.5 秒で） */
      function play(target, per, done) {
        target = Math.min(T, target);
        if (S.n >= target) { finish(done); return; }
        if (U.reducedMotion()) { S.n = target; finish(done); return; }
        S.playing = true; sync();
        if (per > 0) {
          (function next() {
            if (S.n >= target) { finish(done); return; }
            S.n++; S.grow = 0; sync();   /* 読み出しを絵の時刻 n にそろえる */
            player = E.anim(per, function (t) { S.grow = t; draw(); }, function () { player = null; S.grow = 1; sync(); next(); });
          })();
        } else {
          var n0 = S.n;
          player = E.anim(1500, function (t) { S.n = Math.max(S.n, n0 + Math.round(t * (target - n0))); S.grow = 1; draw(); }, function () { player = null; S.n = target; finish(done); });
        }
      }
      function finish(done) { player = null; S.grow = 1; S.playing = false; sync(); draw(); if (done) done(); }

      function sync(msg) {
        var n = S.n, p = n ? G.filter[n - 1] : null;
        var rows = [
          { label: 'いま劣化している確率', value: n ? f2(p) + ' <small>くらい</small>' : '—', note: n ? word(p) + '（' + n + ' 時間目までの目盛りから）' : 'まだ目盛りが届いていません' },
          { label: '届いた目盛り', value: n + ' 個', note: (n ? 'いまの目盛り：' + M.SYMBOLS[G.x[n - 1]] + '（' + n + ' 時間目）' : '炉 ' + (S.rec + 1) + ' の記録') + (msg ? '．' + msg : '') }];
        if (S.reveal && n) {
          var hf = hitRate(G.z, G.filter, n), hs = S.review ? hitRate(G.z, guessSmooth(G, n), n) : null;
          rows.push({ label: '当たった割合', value: f2(hf), note: '0.5 より上なら劣化と判断したとき（' + n + ' 時間のうち ' + Math.round(hf * n) + ' 時間）' + (hs !== null ? '．見直すと ' + f2(hs) : '') });
        } else rows.push({ label: '当たった割合', value: '？', note: '「答え合わせ」で本当の状態と比べます' });
        E.readout(read, rows);
        bMain.textContent = S.playing ? '❚❚ 止める' : '▶ 続けて受け取る';
        bMain.disabled = !S.playing && S.n >= T;
        bOne.disabled = S.n >= T;
        bAns.textContent = S.reveal ? '答えを隠す' : '答え合わせ';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        bRev.setAttribute('aria-pressed', S.review ? 'true' : 'false'); bRev.classList.toggle('on', S.review);
        bRev.disabled = !S.n;
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 0.88, minHeight: 290, maxHeight: 480 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, n = S.n, fs = narrow ? 10.5 : 11.5;
        var LW = narrow ? 58 : 76, X0 = LW, X1 = W - 12;
        var XT = function (t) { return X0 + (t - 0.5) / T * (X1 - X0); };   /* t：1 始まりの時刻（ます目の中心） */
        var cw = (X1 - X0) / T;
        /* --- 上：温度計と読み方 --- */
        var topH = narrow ? 58 : 62;
        thermo(c, 10, 4, topH - 6, n ? G.x[n - 1] : null, n > 1 ? G.x[n - 2] : null, S.grow);
        var tx = 12 + 50;
        U.label(c, n ? n + ' 時間目の目盛り：' + M.SYMBOLS[G.x[n - 1]] : 'まだ目盛りが届いていません', tx, 16, { size: narrow ? 11.5 : 13, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, '線が上ほど ＝ 劣化していそう', tx, 34, { size: fs, color: INK, align: 'left', halo: false });
        U.label(c, '線が 0.5 より上 ＝「劣化」と判断', tx, 50, { size: fs, color: INK, align: 'left', halo: false });
        /* --- 届いた目盛りの帯（高・中・低の 3 段） --- */
        var sTop = topH + 4, sH = narrow ? 40 : 44, rowY = function (v) { return sTop + sH * (2 - v + 0.5) / 3; };
        c.save(); c.fillStyle = '#f4f6f9'; c.fillRect(X0, sTop, X1 - X0, sH); c.restore();
        U.label(c, '目盛り', 8, sTop + sH / 2, { size: fs, bold: true, color: INK, align: 'left', halo: false });
        ['低', '中', '高'].forEach(function (s, v) { U.label(c, s, X0 - 4, rowY(v), { size: 9.5, color: col.sub, align: 'right', halo: false }); });
        var gs = Math.max(3.2, Math.min(7, cw * 0.95));
        for (var t = 1; t <= n; t++) {
          var v = G.x[t - 1], y = rowY(v), alpha = (t === n) ? Math.max(0.15, S.grow) : 1;
          if (t === n && S.grow < 1) y = sTop - 6 + (y - sTop + 6) * S.grow;
          c.save(); c.globalAlpha = alpha;
          U.marker(c, XT(t), y, v === 2 ? 'triangle' : v === 0 ? 'triangleDown' : 'circle', gs, v === 2 ? HIC : v === 0 ? LOWC : col.gray, true, { halo: false });
          c.restore();
        }
        /* --- 劣化している確率の図 --- */
        var tH = 22, mkH = S.reveal ? (S.review ? 22 : 13) : 0, axH = narrow ? 36 : 38;
        var pTop = sTop + sH + 14, pBot = H - axH - tH - mkH - 10;
        var PY = function (p) { return pBot - p * (pBot - pTop); };
        c.save(); c.strokeStyle = 'rgba(31,35,40,.10)'; c.lineWidth = 1;
        [0, 0.25, 0.75, 1].forEach(function (p) { c.beginPath(); c.moveTo(X0, PY(p) + 0.5); c.lineTo(X1, PY(p) + 0.5); c.stroke(); });
        c.strokeStyle = '#5c6670'; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X0, PY(0.5) + 0.5); c.lineTo(X1, PY(0.5) + 0.5); c.stroke();
        c.setLineDash([]); c.strokeStyle = '#5c6670'; c.strokeRect(X0 + 0.5, pTop + 0.5, X1 - X0 - 1, pBot - pTop);
        c.restore();
        U.label(c, 'きっと劣化', X0 - 4, PY(0.97), { size: 9.5, color: ANS, align: 'right', bold: true, halo: false });
        U.label(c, '0.5', X0 - 4, PY(0.5), { size: 9.5, color: col.sub, align: 'right', halo: false });
        U.label(c, 'きっと正常', X0 - 4, PY(0.03), { size: 9.5, color: col.accent, align: 'right', bold: true, halo: false });
        if (!narrow) { U.label(c, '劣化して', X0 - 4, PY(0.75) - 6, { size: 9.5, color: col.sub, align: 'right', halo: false }); U.label(c, 'いる確率', X0 - 4, PY(0.75) + 6, { size: 9.5, color: col.sub, align: 'right', halo: false }); }
        /* 本当の状態が劣化の時刻（答え合わせ）：図の中にも薄い斜線 */
        if (S.reveal) runs(G.z).forEach(function (r) { hatch(c, XT(r[0]) - cw / 2, pTop, XT(r[1]) + cw / 2, pBot, 'rgba(123,50,148,.18)', 6); });
        var L = U.labeler(c, [X0, pTop, X1, pBot]);
        /* その場の確率（実線と塗り） */
        if (n) {
          var pts = [];
          for (t = 1; t <= n; t++) {
            var pp = G.filter[t - 1];
            if (t === n && S.grow < 1 && n > 1) pp = G.filter[n - 2] + (pp - G.filter[n - 2]) * S.grow;
            pts.push([XT(t), PY(pp)]);
          }
          c.save(); c.beginPath(); c.moveTo(pts[0][0], PY(0)); pts.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(pts[pts.length - 1][0], PY(0)); c.closePath(); c.fillStyle = 'rgba(15,76,129,.10)'; c.fill(); c.restore();
          c.save(); c.strokeStyle = col.accent; c.lineWidth = 2.4; c.lineJoin = 'round'; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.restore();
          if (n === 1) U.marker(c, pts[0][0], pts[0][1], 'circle', 5, col.accent, true);
          /* あとから見直した確率（点線） */
          if (S.review) {
            var sm = guessSmooth(G, n);
            c.save(); c.strokeStyle = ANS; c.lineWidth = 2.2; c.setLineDash([3, 3]); c.beginPath();
            sm.forEach(function (p, i) { var x = XT(i + 1), y = PY(p); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.restore();
          }
          var last = pts[pts.length - 1];
          U.marker(c, last[0], last[1], 'circle', 10, col.accent, true);
          L.block(last[0] - 6, last[1] - 6, last[0] + 6, last[1] + 6);
          L.add(f2(G.filter[n - 1]), last[0] - 8, last[1] - 14, { color: col.accent, size: 12, bold: true, align: 'right', dy: [0, 28, -14, 14] });
          L.add(narrow ? 'その時までの確率（実線）' : 'その時までの目盛りで出した確率（実線）', XT(Math.max(1, Math.min(n, 12))), PY(0.86), { color: col.accent, size: fs, bold: true, align: 'left', dy: [0, 14, 28] });
          if (S.review) L.add(narrow ? '見直した確率（点線）' : 'あとの目盛りも使った確率（点線）', XT(Math.max(1, Math.min(n, 12))), PY(0.70), { color: ANS, size: fs, bold: true, align: 'left', dy: [0, 14, 28, -14] });
        } else {
          L.add('目盛りが届くと，ここに線が描かれます', (X0 + X1) / 2, PY(0.5) - 14, { color: col.sub, size: fs });
        }
        /* --- 本当の状態の帯 --- */
        var tTop = pBot + 8;
        U.label(c, '本当の状態', 8, tTop + tH / 2, { size: narrow ? 9.5 : fs, bold: true, color: INK, align: 'left', halo: false });
        if (S.reveal) {
          c.save(); c.fillStyle = '#fff'; c.fillRect(X0, tTop, X1 - X0, tH); c.restore();
          runs(G.z).forEach(function (r) {
            var a = XT(r[0]) - cw / 2, b = XT(r[1]) + cw / 2;
            c.save(); c.fillStyle = 'rgba(123,50,148,.22)'; c.fillRect(a, tTop, b - a, tH); c.restore();
            hatch(c, a, tTop, b, tTop + tH, 'rgba(123,50,148,.7)', 5);
          });
          var rs = runs(G.z);
          var Lt = U.labeler(c, [X0, tTop, X1, tTop + tH]);
          rs.forEach(function (r) { var a = XT(r[0]) - cw / 2, b = XT(r[1]) + cw / 2; Lt.block(a, tTop, b, tTop + tH); });
          if (rs.length) { var r0 = rs[0], txt = '劣化 ' + r0[0] + '〜' + r0[1] + ' 時間目'; var wtx = U.textWidth(c, txt, 10.5, true); var xl = XT(r0[1]) + cw / 2 + 4; if (xl + wtx > X1 - 2) xl = XT(r0[0]) - cw / 2 - 4 - wtx; U.label(c, txt, Math.max(X0 + 2, xl), tTop + tH / 2, { size: 10.5, bold: true, color: ANS, align: 'left' }); }
          /* まちがいの印（受け取った時間だけ） */
          if (n) {
            var my = tTop + tH + 7;
            misses(G.z, G.filter, n).forEach(function (t) { U.marker(c, XT(t), my, 'triangle', 6, col.red, true, { halo: false }); });
            U.label(c, 'まちがい▲', 8, my, { size: 9.5, color: col.red, align: 'left', halo: false });
            if (S.review) {
              var my2 = my + 10;
              misses(G.z, guessSmooth(G, n), n).forEach(function (t) { U.marker(c, XT(t), my2, 'diamond', 6, ANS, false, { halo: false }); });
              U.label(c, '見直し◇', 8, my2, { size: 9.5, color: ANS, align: 'left', halo: false });
            }
          }
        } else {
          c.save(); c.fillStyle = '#e9edf2'; c.fillRect(X0, tTop, X1 - X0, tH); c.restore();
          U.label(c, '？　外からは見えません（「答え合わせ」で見えます）', (X0 + X1) / 2, tTop + tH / 2, { size: narrow ? 9.5 : 10.5, color: col.sub, halo: false });
        }
        c.save(); c.strokeStyle = 'rgba(31,35,40,.45)'; c.lineWidth = 1; c.strokeRect(X0 + 0.5, tTop + 0.5, X1 - X0 - 1, tH); c.restore();
        /* --- 時間の軸 --- */
        var ay = H - axH + 4;
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, ay); c.lineTo(X1, ay); c.stroke();
        for (var k = 0; k <= T; k += 20) { var xx = X0 + k / T * (X1 - X0); c.beginPath(); c.moveTo(xx, ay); c.lineTo(xx, ay + 4); c.stroke(); }
        c.restore();
        for (k = 0; k <= T; k += 20) U.label(c, String(k), X0 + k / T * (X1 - X0), ay + 12, { size: 10, color: col.sub, align: k === 0 ? 'left' : k === T ? 'right' : 'center', halo: false });
        U.label(c, '時間（1 時間ごとに目盛りが届く）', (X0 + X1) / 2, ay + 25, { size: fs, bold: true, color: col.sub, halo: false });
        if (n && n < T) { c.save(); c.strokeStyle = 'rgba(31,35,40,.35)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(XT(n), sTop); c.lineTo(XT(n), pBot); c.stroke(); c.restore(); }
        U.setCanvasLabel(cv, '炉 ' + (S.rec + 1) + '．温度計の目盛りが ' + n + ' 個届いています．' + (n ? 'いまの目盛りは ' + M.SYMBOLS[G.x[n - 1]] + '，いま劣化している確率は ' + f2(G.filter[n - 1]) + '（' + word(G.filter[n - 1]) + '）．' : '') +
          (S.review && n ? 'あとから見直した確率も点線で描いています．' : '') +
          (S.reveal ? '答え合わせ：本当に劣化していたのは ' + runs(G.z).map(function (r) { return r[0] + '〜' + r[1]; }).join('，') + ' 時間目．' + (n ? '当たった割合 ' + f2(hitRate(G.z, G.filter, n)) + '．' : '') : ''));
      }
      /* 温度計の絵．v：いまの目盛り（0 低，1 中，2 高），pv：1 つ前，g：0→1 で針が動く */
      function thermo(c, x, y, h, v, pv, g) {
        var tw = 13, bx = x + 8, br = 10, top = y, bot = y + h - br * 1.6;
        var lev = function (k) { return k === null ? 0 : (k + 1) / 3; };
        var L0 = lev(pv), L1 = lev(v), Lv = L0 + (L1 - L0) * (v === null ? 1 : g);
        c.save();
        rr(c, bx, top, tw, bot - top + 4, 6); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.stroke();
        c.beginPath(); c.arc(bx + tw / 2, bot + br * 0.6, br, 0, 2 * Math.PI); c.fillStyle = '#c0392b'; c.fill(); c.stroke();
        var yy = bot - Lv * (bot - top - 4);
        c.fillStyle = '#c0392b'; c.fillRect(bx + 3, yy, tw - 6, bot - yy + 4);
        c.strokeStyle = '#5c6670'; c.lineWidth = 1;
        for (var k = 0; k < 3; k++) { var ty = bot - (k + 1) / 3 * (bot - top - 4); c.beginPath(); c.moveTo(bx + tw, ty); c.lineTo(bx + tw + 4, ty); c.stroke(); }
        c.restore();
        for (k = 0; k < 3; k++) U.label(c, M.SYMBOLS[k], bx + tw + 7, bot - (k + 1) / 3 * (bot - top - 4), { size: 9.5, color: v === k ? INK : col.sub, bold: v === k, align: 'left', halo: false });
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; } S.grow = 1; S.playing = false; sync(); },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：ぶれる体重計で，本当の体重は分かる？
       --------------------------------------------------------------- */
    function TrackScene(panel) {
      var S = { who: 0, noise: 'normal', miss: false, n: 0, grow: 1, reveal: false, playing: false };
      var R = trackData(0, 'normal', false);
      var cv = q(panel, 'cv'), side = q(panel, 'side');
      var player = null;
      function stop() { if (player) { player.cancel(); player = null; } S.grow = 1; S.playing = false; }
      /* 図の縦の範囲（その人の 100 日全体から決める．再生の途中で軸が動かないように） */
      var yr = null;
      function yRange() {
        var lo = Infinity, hi = -Infinity;
        for (var t = 0; t < T; t++) {
          var h = halfKg(R.kf.P[t]), m = toKg(R.kf.mu[t]);
          lo = Math.min(lo, toKg(R.z[t]), m - h); hi = Math.max(hi, toKg(R.z[t]), m + h);
          if (R.x[t] !== null) { lo = Math.min(lo, toKg(R.x[t])); hi = Math.max(hi, toKg(R.x[t])); }
        }
        lo = Math.min(lo, KG0 - 1.2); hi = Math.max(hi, KG0 + 1.2);
        yr = [Math.floor(lo * 2) / 2 - 0.5, Math.ceil(hi * 2) / 2 + 0.5];
      }
      function remake() { R = trackData(S.who, S.noise, S.miss); yRange(); }
      yRange();

      var bMain = E.mainButton('▶ 毎朝量っていく', function () { tries.clear(); if (S.playing) { stop(); sync(); draw(); } else play(T, 110, null); });
      var bOne = E.button('1 日だけ進める', function () { stop(); tries.clear(); play(S.n + 1, 900, null); });
      var bAns = E.button('答え合わせ', function () { S.reveal = !S.reveal; sync(); draw(); });
      var bMiss = E.button('量れない日を入れる', function () { stop(); S.miss = !S.miss; remake(); tries.clear(); sync(); draw(); });
      var bNew = E.button('別の人に替える', function () { stop(); S.who = (S.who + 1) % NREC; remake(); S.n = 0; S.reveal = false; tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({
        label: '体重計のぶれ',
        options: [
          { value: 'small', label: 'ぶれ小', sub: '0.16 kg くらい', icon: noiseIcon(0.1) },
          { value: 'normal', label: 'ふつう', sub: '0.5 kg くらい', icon: noiseIcon(1) },
          { value: 'big', label: 'ぶれ大', sub: '1 kg くらい', icon: noiseIcon(4) }],
        value: S.noise,
        onChange: function (v) { stop(); S.noise = v; remake(); S.n = 0; tries.clear(); sync('体重計を替えたので，最初から量り直します．'); draw(); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bOne, bAns], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bMiss, bNew, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '体重計のぶれが大きいと？',
          look: '「ぶれ大」の体重計で 100 日ぶん量り，答え合わせを出します．見当の線が × の上下に振り回されるかを見ます．',
          run: function (done) { setup('big', false, 0, true); play(T, 0, done); },
          learned: function () {
            var e = trackErr(R, T), kn = M.kalmanSteady(Q, NOISES.normal).K;
            return 'ぶれ大では，新しい表示を ' + pct(R.steady.K) + ' % しか信じません（ふつうは ' + pct(kn) + ' %）．そのため見当の線は × の上下に振り回されず，なめらかに進みます．表示そのものは本当の体重から平均して ' + kg1(e.obs) + ' kg くらいずれていますが，見当のずれは ' + kg1(e.est) + ' kg くらいです．';
          } },
        { label: '量れない日が続くと？',
          look: '「量れない日を入れる」で 100 日ぶん量ります．斜線の日（量れなかった日）に，見当の線と帯がどうなるかを見ます．',
          run: function (done) { setup('normal', true, 0, true); play(T, 0, done); },
          learned: function () {
            var m = R.mask.indexOf(true) + 1, e1 = m; while (e1 < T && R.mask[e1]) e1++;
            return '量れなかった ' + m + '〜' + e1 + ' 日目は，見当の線は ' + (m - 1) + ' 日目の値のまま横ばいで，幅は毎日広がって ±' + kg1(halfKg(R.kf.P[e1 - 1])) + ' kg になりました（毎日量れているときは ±' + kg1(halfKg(R.steady.P)) + ' kg）．' + (e1 + 1) + ' 日目に量れると，その表示を ' + pct(R.kf.K[e1]) + ' % も信じて一気に寄せます．自分の見当が当てにならなくなっていたからです．';
          } },
        { label: '量りはじめは？',
          look: '最初の 6 日を 1 日ずつ量ります．「新しい表示を信じる割合」と見当の幅の変わり方を見ます．',
          run: function (done) { setup('normal', false, 0, false); play(6, 700, done); },
          learned: function () {
            var K = R.kf.K;
            return '1 日目は表示を ' + pct(K[0]) + ' % 信じ，2 日目 ' + pct(K[1]) + ' %，3 日目 ' + pct(K[2]) + ' % … と下がって，' + pct(R.steady.K) + ' % くらいに落ち着きます．量る前の見当は ±' + kg1(halfKg(P0)) + ' kg と広いので，はじめは表示を大きく信じます．見当が固まるほど（6 日目で ±' + kg1(halfKg(R.kf.P[5])) + ' kg），1 回の表示に振り回されなくなります．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);

      function setup(noise, miss, n, reveal) { stop(); S.who = 0; S.noise = noise; pick.set(noise, true); S.miss = miss; remake(); S.n = n; S.reveal = reveal; sync(); draw(); }
      function reset() { stop(); S.who = 0; S.noise = 'normal'; pick.set('normal', true); S.miss = false; remake(); S.n = 0; S.reveal = false; tries.clear(); sync(); draw(); }
      function play(target, per, done) {
        target = Math.min(T, target);
        if (S.n >= target) { finish(done); return; }
        if (U.reducedMotion()) { S.n = target; finish(done); return; }
        S.playing = true; sync();
        if (per > 0) {
          (function next() {
            if (S.n >= target) { finish(done); return; }
            S.n++; S.grow = 0; sync();   /* 読み出しを絵の時刻 n にそろえる */
            player = E.anim(per, function (t) { S.grow = t; draw(); }, function () { player = null; S.grow = 1; sync(); next(); });
          })();
        } else {
          var n0 = S.n;
          player = E.anim(1500, function (t) { S.n = Math.max(S.n, n0 + Math.round(t * (target - n0))); S.grow = 1; draw(); }, function () { player = null; S.n = target; finish(done); });
        }
      }
      function finish(done) { player = null; S.grow = 1; S.playing = false; sync(); draw(); if (done) done(); }

      function sync(msg) {
        var n = S.n, k = n - 1;
        var est = n ? toKg(R.kf.mu[k]) : toKg(MU0), half = n ? halfKg(R.kf.P[k]) : halfKg(P0);
        var miss = n && R.x[k] === null;
        E.readout(read, [
          { label: '本当の体重の見当', value: kg1(est) + ' kg <small>くらい</small>', note: (n ? '' : '量る前の見当：') + '±' + kg1(half) + ' kg のどこか（95 % くらい）' },
          { label: '新しい表示を信じる割合', value: n ? pct(R.kf.K[k]) + ' %' : '—', note: !n ? 'まだ量っていません' : miss ? '量れなかった日は，見当を動かさず幅を広げる' : '表示と見当の差の ' + pct(R.kf.K[k]) + ' % だけ線を動かす' },
          { label: '量った日', value: n + ' 日目', note: (n ? (miss ? 'この日は量れなかった' : 'この日の表示 ' + kg1(toKg(R.x[k])) + ' kg') : '人 ' + (S.who + 1) + ' の記録') + (msg ? '．' + msg : '') }]);
        bMain.textContent = S.playing ? '❚❚ 止める' : '▶ 毎朝量っていく';
        bMain.disabled = !S.playing && S.n >= T;
        bOne.disabled = S.n >= T;
        bAns.textContent = S.reveal ? '答えを隠す' : '答え合わせ';
        bAns.setAttribute('aria-pressed', S.reveal ? 'true' : 'false');
        bMiss.setAttribute('aria-pressed', S.miss ? 'true' : 'false'); bMiss.classList.toggle('on', S.miss);
      }

      function draw() {
        var F = E.fit(cv, { aspect: 0.62, narrow: 0.88, minHeight: 290, maxHeight: 480 }), c = F.c, W = F.W, H = F.H;
        var narrow = W < 520, n = S.n, fs = narrow ? 10.5 : 11.5;
        /* --- 上：体重計の表示と読み方 --- */
        var topH = narrow ? 60 : 64;
        var disp = n ? (R.x[n - 1] === null ? null : toKg(R.x[n - 1])) : null;
        scaleDrawing(c, 10, 6, narrow ? 96 : 112, topH - 10, disp, n && R.x[n - 1] === null, S.grow);
        var tx = 10 + (narrow ? 96 : 112) + 12;
        var note1 = !n ? 'まだ量っていません' : R.x[n - 1] === null ? n + ' 日目：量れなかった（見当はそのまま）' : n + ' 日目：見当を表示の方へ ' + pct(R.kf.K[n - 1]) + ' % 寄せた';
        U.label(c, note1, tx, 16, { size: narrow ? 11 : 13, bold: true, color: INK, align: 'left', halo: false });
        U.label(c, '× ＝ 表示（ぶれる），○ ＝ 前の日の見当', tx, 34, { size: fs, color: INK, align: 'left', halo: false });
        U.label(c, '線と帯 ＝ 本当の体重の見当と幅', tx, 50, { size: fs, color: INK, align: 'left', halo: false });
        /* --- 図 --- */
        var LW = narrow ? 40 : 48, X0 = LW, X1 = W - 12, axH = narrow ? 36 : 38;
        var Y0 = topH + 10, Y1 = H - axH - 4;
        /* 横軸は量った日に合わせて 10 日ずつ伸ばす（20 日より短くはしない） */
        var XM = Math.min(T, Math.max(20, Math.ceil(n / 10) * 10));
        var XT = function (t) { return X0 + (t - 0.5) / XM * (X1 - X0); };
        var PY = function (kg) { return Y1 - (kg - yr[0]) / (yr[1] - yr[0]) * (Y1 - Y0); };
        var cw = (X1 - X0) / XM;
        /* 目盛り（kg） */
        var stepKg = (yr[1] - yr[0]) > 8 ? 2 : 1;
        c.save(); c.strokeStyle = 'rgba(31,35,40,.08)'; c.lineWidth = 1;
        for (var g = Math.ceil(yr[0] / stepKg) * stepKg; g <= yr[1]; g += stepKg) { c.beginPath(); c.moveTo(X0, PY(g) + 0.5); c.lineTo(X1, PY(g) + 0.5); c.stroke(); }
        c.strokeStyle = '#5c6670'; c.strokeRect(X0 + 0.5, Y0 + 0.5, X1 - X0 - 1, Y1 - Y0);
        c.restore();
        for (g = Math.ceil(yr[0] / stepKg) * stepKg; g <= yr[1]; g += stepKg) if (PY(g) > Y0 + 16) U.label(c, String(g), X0 - 4, PY(g), { size: 10, color: col.sub, align: 'right', halo: false });
        U.label(c, 'kg', X0 - 4, Y0 + 7, { size: 10, color: col.sub, align: 'right', bold: true, halo: false });
        /* 量れなかった日（斜線） */
        var mr = [], s0 = -1;
        for (var t = 0; t <= XM; t++) { var on = t < XM && R.mask[t]; if (on && s0 < 0) s0 = t + 1; if (!on && s0 > 0) { mr.push([s0, t]); s0 = -1; } }
        mr.forEach(function (r) { var a = XT(r[0]) - cw / 2, b = XT(r[1]) + cw / 2; c.save(); c.fillStyle = 'rgba(107,116,128,.06)'; c.fillRect(a, Y0, b - a, Y1 - Y0); c.restore(); hatch(c, a, Y0, b, Y1, 'rgba(107,116,128,.35)', 7); });
        var L = U.labeler(c, [X0, Y0, X1, Y1]);
        mr.forEach(function (r, i) { if (i === 0) L.add('量れなかった日', (XT(r[0]) + XT(r[1])) / 2, Y0 + 9, { size: 10, color: col.sub, bold: true, dy: [0, 14] }); });
        var kf = R.kf;
        /* 見当の帯と線（n 日目まで．最後の日は grow で伸ばす） */
        if (n) {
          var m = [], lo = [], hi = [];
          for (t = 1; t <= n; t++) {
            var mu = kf.mu[t - 1], P = kf.P[t - 1];
            if (t === n && S.grow < 1) { var gg = Math.max(0, (S.grow - 0.35) / 0.65); mu = kf.muPred[t - 1] + (mu - kf.muPred[t - 1]) * gg; P = kf.PPred[t - 1] + (P - kf.PPred[t - 1]) * gg; }
            var mk = toKg(mu), hk = halfKg(P);
            m.push([XT(t), PY(mk)]); lo.push(PY(mk - hk)); hi.push(PY(mk + hk));
          }
          c.save(); c.beginPath();
          m.forEach(function (p, i) { if (i) c.lineTo(p[0], hi[i]); else c.moveTo(p[0], hi[i]); });
          for (var i = m.length - 1; i >= 0; i--) c.lineTo(m[i][0], lo[i]);
          c.closePath(); c.fillStyle = 'rgba(15,76,129,.16)'; c.fill(); c.restore();
          if (m.length === 1) { c.save(); c.strokeStyle = 'rgba(15,76,129,.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(m[0][0], lo[0]); c.lineTo(m[0][0], hi[0]); c.stroke(); c.restore(); }
          /* 本当の体重（答え合わせ．n 日目まで） */
          if (S.reveal) {
            c.save(); c.strokeStyle = ANS; c.lineWidth = 2; c.setLineDash([9, 3, 2, 3]); c.beginPath();
            for (t = 1; t <= n; t++) { var x = XT(t), y = PY(toKg(R.z[t - 1])); if (t > 1) c.lineTo(x, y); else c.moveTo(x, y); }
            c.stroke(); c.restore();
          }
          c.save(); c.strokeStyle = col.accent; c.lineWidth = 2.6; c.lineJoin = 'round'; c.beginPath(); m.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.restore();
          /* 表示（×） */
          var xs = Math.max(4, Math.min(7, cw * 1.1));
          for (t = 1; t <= n; t++) {
            if (R.x[t - 1] === null) continue;
            var yx = PY(toKg(R.x[t - 1])), xx = XT(t);
            if (t === n && S.grow < 1) { var fy = Y0 - 4, gq = Math.min(1, S.grow / 0.35); yx = fy + (yx - fy) * gq; }
            U.marker(c, xx, yx, 'cross', t === n ? xs + 3 : xs, HIC, true, { halo: false, width: t === n ? 2.2 : 1.5 });
          }
          /* いまの日：予想（○）→ 表示（×）の間で，見当（●）がどこへ動いたか */
          var k = n - 1, xp = XT(n), yp = PY(toKg(kf.muPred[k])), ym = m[m.length - 1][1];
          if (R.x[k] !== null) {
            var yo = PY(toKg(R.x[k]));
            c.save(); c.strokeStyle = 'rgba(213,94,0,.7)'; c.lineWidth = 1.4; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(xp, yp); c.lineTo(xp, yo); c.stroke(); c.restore();
            U.marker(c, xp, yp, 'circle', 9, col.accent, false);
            L.block(xp - 5, Math.min(yp, yo) - 4, xp + 5, Math.max(yp, yo) + 4);
          }
          U.marker(c, xp, ym, 'circle', 10, col.accent, true);
          L.block(xp - 6, ym - 6, xp + 6, ym + 6);
          var al = n > XM * 0.6 ? 'right' : 'left';
          if (S.reveal) { var zt = toKg(R.z[Math.min(n, T) - 1]); L.add('本当の体重 ' + kg1(zt) + ' kg', XT(n) + (al === 'right' ? -10 : 10), PY(zt), { color: ANS, size: 10.5, bold: true, align: al, dy: [18, -18, 32, -32, 46] }); }
        } else {
          /* 量る前の見当（60 kg くらい，±1.0 kg） */
          var y60 = PY(toKg(MU0)), hk0 = halfKg(P0);
          c.save(); c.strokeStyle = 'rgba(15,76,129,.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(XT(1), PY(toKg(MU0) - hk0)); c.lineTo(XT(1), PY(toKg(MU0) + hk0)); c.stroke(); c.restore();
          U.marker(c, XT(1), y60, 'circle', 10, col.accent, true);
          L.block(XT(1) - 6, PY(toKg(MU0) + hk0), XT(1) + 6, PY(toKg(MU0) - hk0));
          L.add('量る前の見当：60 kg くらい（±' + kg1(hk0) + ' kg）', XT(1) + 12, y60, { color: col.accent, size: fs, bold: true, align: 'left', dy: [0, -16, 16] });
        }
        /* --- 日の軸 --- */
        var ay = H - axH + 4;
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, ay); c.lineTo(X1, ay); c.stroke();
        var dstep = XM <= 20 ? 5 : XM <= 50 ? 10 : 20;
        for (var d = 0; d <= XM; d += dstep) { var dx = X0 + d / XM * (X1 - X0); c.beginPath(); c.moveTo(dx, ay); c.lineTo(dx, ay + 4); c.stroke(); }
        c.restore();
        for (d = 0; d <= XM; d += dstep) U.label(c, String(d), X0 + d / XM * (X1 - X0), ay + 12, { size: 10, color: col.sub, align: d === 0 ? 'left' : d === XM ? 'right' : 'center', halo: false });
        U.label(c, '日（毎朝 1 回量る）', (X0 + X1) / 2, ay + 25, { size: fs, bold: true, color: col.sub, halo: false });
        U.setCanvasLabel(cv, '人 ' + (S.who + 1) + '．' + n + ' 日目まで．' + (n ? '本当の体重の見当は ' + kg1(toKg(kf.mu[n - 1])) + ' kg，幅 ±' + kg1(halfKg(kf.P[n - 1])) + ' kg．' + (R.x[n - 1] === null ? 'この日は量れなかった．' : 'この日の表示 ' + kg1(toKg(R.x[n - 1])) + ' kg，新しい表示を信じる割合 ' + pct(kf.K[n - 1]) + ' %．') : '量る前の見当は 60 kg くらい．') +
          (S.reveal && n ? '本当の体重 ' + kg1(toKg(R.z[n - 1])) + ' kg．' : ''));
      }
      /* 体重計の絵．val：表示（kg．null なら —），none：量れなかった日，g：0→1 で表示がふらついてから止まる */
      function scaleDrawing(c, x, y, w, h, val, none, g) {
        c.save();
        c.fillStyle = '#e9edf2'; c.strokeStyle = '#5c6670'; c.lineWidth = 1.2;
        rr(c, x, y + h * 0.12, w, h * 0.88, 10); c.fill(); c.stroke();
        var dx = x + w * 0.16, dw = w * 0.68, dy0 = y + h * 0.26, dh = h * 0.42;
        c.fillStyle = '#1f2328'; rr(c, dx, dy0, dw, dh, 4); c.fill();
        c.restore();
        var txt = none ? '— kg' : val === null ? '— kg' : kg1(val + (g < 0.35 ? 0.4 * Math.sin(g * 60) * (1 - g / 0.35) : 0)) + ' kg';
        U.label(c, txt, dx + dw - 5, dy0 + dh / 2 + 1, { size: Math.round(dh * 0.6), bold: true, color: '#7fe0a8', align: 'right', base: 'middle', halo: false });
        U.label(c, none ? '量れなかった' : '体重計', x + w / 2, y + h * 0.86, { size: 9.5, color: col.sub, halo: false });
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; } S.grow = 1; S.playing = false; sync(); },
        state: S
      };
    }

    /* 場面の部品は，最初にその場面を開いたときに作る（boot の時に作ると，共通部品の id の通し番号（MLUI.uid）が進み，
       くわしい表示の部品の id が控えとずれるため） */
    function lazy(make, detail, sec) {
      return function (panel) {
        var inst = null;
        /* 「くわしい表示で数値を確かめる →」は boot の時に置く（boot がリンクのつなぎ方を決めるため．uid は使わない） */
        q(panel, 'links').appendChild(E.sceneLinks({ detail: detail, deriv: DERIV + '#' + sec }));
        function get() { if (!inst) inst = make(panel); return inst; }
        return {
          show: function () { var o = get(); if (o.show) o.show(); },
          update: function () { get().update(); },
          hide: function () { if (inst && inst.hide) inst.hide(); }
        };
      };
    }
    U.defineScenes({ guess: lazy(GuessScene, 'hmm', 's2-1'), track: lazy(TrackScene, 'kalman', 's2-2') });
  };

  return X;
});
