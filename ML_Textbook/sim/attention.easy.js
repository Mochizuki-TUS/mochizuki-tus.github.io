/* =====================================================================
   attention.easy.js — Attention と次トークン生成シミュレーターの「やさしい表示」
   ・前半：絵のための計算（DOM に触れない純粋な関数）．Node：require('./attention.easy.js')
           計算の本体は attention.model.js（prepareModel，forward，nextDist，step，sentences，judge）と
           学習済みの重み data/tinygpt.js をそのまま使う（くわしい表示の ② と同じモデル・同じ関数）．
   ・後半：場面の画面（ブラウザーのときだけ MLUI.defineScenes で登録する）
     A look ：この語は，前のどの語を見ている？（第 2 層・ヘッド 2 などの Attention の重み．くわしい表示の ② model の重みの図に対応）
     B write：次の 1 語は，どうやって選ばれる？（temperature つきのサンプリング．くわしい表示の ② model に対応）
   読む順：lib/mlcore.js → lib/mlui.js → data/tinygpt.js → attention.model.js → この file → ページの UI の script（MLUI.boot）
   乱数は MLCore.rng（seed つき）だけ．Math.random は使わない．
   ===================================================================== */
(function (root, factory) {
  'use strict';
  var node = (typeof module === 'object' && module.exports);
  var C = node ? require('./lib/mlcore.js') : root.MLCore;
  var M = node ? require('./attention.model.js') : root.MLModels.Attention;
  var J = node ? require('./data/tinygpt.js') : (root.MLData && root.MLData.tinygpt);
  var X = factory(C, M, J);
  if (node) module.exports = X;
  if (root) { root.MLModels = root.MLModels || {}; root.MLModels.AttentionEasy = X; }
  if (!node && root && root.MLUI && root.document) X.install(root.MLUI);
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C, M, J) {
  'use strict';

  /* =================================================================
     絵のための計算（DOM に触れない）
     ================================================================= */
  var SEED = 20261112;                       /* くわしい表示 ② の既定の seed と同じ */
  var P = null, JG = null;
  function model() { if (!P) { if (!J) throw new Error('学習済みの重み data/tinygpt.js を読み込めませんでした．'); P = M.prepareModel(J); JG = M.buildJudge(J.judge); } return P; }
  function judgeTable() { model(); return JG; }
  /* 空白で区切った語の列 → トークン ID の列（先頭に <bos>） */
  function toIds(text) {
    var p = model();
    return [p.bos].concat(text ? text.split(' ').map(function (w) { if (!(w in p.stoi)) throw new Error('語彙に無い語「' + w + '」'); return p.stoi[w]; }) : []);
  }
  /* 画面に出す語（<bos>・<eos> は言葉に置き換える） */
  function word(id) { var p = model(); return id === p.bos ? '［文頭］' : id === p.eos ? '［おわり］' : p.vocab[id]; }

  /* ---------------- A：どの語を見ているか ---------------- */
  /* 読む文（学習データの文の型どおりの正しい文）と，最初に選んでおく語の位置（ID の列での添字．0 は <bos>） */
  var SENTS = [
    { text: 'ニッケル は 磁石 に つく ．', sel: 4 },
    { text: '銅 の 結晶構造 は 面心立方構造 である ．', sel: 4 },
    { text: '金属 の 例 に は 鉄 が ある ．', sel: 5 }
  ];
  /* 見方（層とヘッド．1 始まり．くわしい表示の「第 L 層・ヘッド H」と同じ番号）．既定は 4（第 2 層・ヘッド 2．くわしい表示の既定と同じ） */
  var VIEWS = [{ layer: 1, head: 1 }, { layer: 1, head: 2 }, { layer: 2, head: 1 }, { layer: 2, head: 2 }];
  var VIEW0 = 3;
  /* 文 k の Attention の重み（見方 v）と，各位置での次の語の予想（τ = 1 の第 1 位） */
  function lookState(k, v) {
    var p = model(), ids = toIds(SENTS[k].text), F = M.forward(p, ids), vw = VIEWS[v];
    var A = F.attn[vw.layer - 1][vw.head - 1];
    var next = F.logits.map(function (lo) { var d = M.nextDist(lo, 1, 0, 1), id = d.order[0]; return { id: id, word: word(id), p: d.pTau[id] }; });
    return { ids: ids, words: ids.map(word), A: A, next: next, layer: vw.layer, head: vw.head };
  }
  /* 行 row（位置 i の重み）の大きい順に {j, w}．j ≤ i だけ（後ろの位置は 0） */
  function ranked(row, i) {
    var out = []; for (var j = 0; j <= i; j++) out.push({ j: j, w: row[j] });
    return out.sort(function (a, b) { return b.w - a.w || a.j - b.j; });
  }

  /* ---------------- B：次の語を選んで書く ---------------- */
  /* 書き出し（くわしい表示の文脈のプリセットと同じ文）．blank は <bos> だけ */
  var STARTS = { metal: '金属 の 例 に は', mercury: '水銀 は 常温 で', nickel: 'ニッケル は 磁石 に', blank: '' };
  /* 選び方（temperature τ）．top-k・top-p は使わない（くわしい表示の既定「なし」と同じ） */
  var TEMPS = { firm: 0.5, normal: 1, whim: 2 };
  var NBAR = 6;
  /* いまの文脈 ids から，選び方 tau での次の語の分布．上位 n 語と「そのほか」 */
  function writeDist(ids, tau, n) {
    var p = model(), F = M.forward(p, ids), lo = F.logits[ids.length - 1];
    var d = M.nextDist(lo, tau, 0, 1);
    n = n || NBAR;
    var cands = d.order.slice(0, n).map(function (id, r) { return { id: id, word: word(id), p: d.p[id], rank: r + 1 }; });
    var top = 0; cands.forEach(function (c) { top += c.p; });
    return { cands: cands, other: Math.max(0, 1 - top), nOther: d.order.length - n, order: d.order, p: d.p, dist: d };
  }
  /* 1 語進める（くわしい表示の「サンプリングで 1 トークン」と同じ関数・同じ乱数の使い方） */
  function writeStep(ids, rng, tau) { return M.step(model(), ids, 'sample', rng, tau, 0, 1); }
  /* 書き出し key・選び方 key・seed の番号 s（seed = SEED + s）で，文の終わり（<eos>）か文脈長まで書く */
  function writeAll(start, temp, s) {
    var p = model(), ids = toIds(STARTS[start]), rng = C.rng(SEED + (s || 0)), steps = [];
    while (ids.length < p.cfg.t_max) {
      var r = writeStep(ids, rng, TEMPS[temp]);
      ids.push(r.id); steps.push(r);
      if (r.id === p.eos) break;
    }
    return { ids: ids, base: toIds(STARTS[start]).length, steps: steps, verdict: verdict(ids) };
  }
  /* 書いた列の最後の文の判定（くわしい表示の「生成した列と判定」と同じ規則）．
     status：correct | wrong | not_in_table | ungrammatical | incomplete（「．」で終わっていない）| none（まだ文が無い） */
  function verdict(ids) {
    var p = model(), ss = M.sentences(p.vocab, ids, p.bos, p.eos);
    if (!ss.length) return { status: 'none' };
    var s = ss[ss.length - 1], ended = ids[ids.length - 1] === p.eos || ids.length >= p.cfg.t_max;
    if (!s.complete) return { status: ended ? 'incomplete' : 'writing', toks: s.toks };
    var j = M.judge(judgeTable(), s.toks);
    j.toks = s.toks;
    return j;
  }
  /* 割合の表示（2〜3 桁）：0.94 → "94 %"，0.9975 → "99.8 %"，0.031 → "3 %"，0.0044 → "0.4 %"，0.0003 → "0.03 %"，0.000095 未満 → "ほぼ 0 %"，0.9995 以上 → "ほぼ 100 %" */
  function pct(p) {
    var v = 100 * p;
    if (v >= 99.95) return 'ほぼ 100 %';
    if (v >= 99.5) return (Math.round(v * 10) / 10).toFixed(1) + ' %';
    if (v >= 0.95) return Math.round(v) + ' %';
    if (v >= 0.095) return (Math.round(v * 10) / 10).toFixed(1) + ' %';
    if (v >= 0.0095) return (Math.round(v * 100) / 100).toFixed(2) + ' %';
    return 'ほぼ 0 %';
  }

  var X = {
    SEED: SEED, SENTS: SENTS, VIEWS: VIEWS, VIEW0: VIEW0, STARTS: STARTS, TEMPS: TEMPS, NBAR: NBAR,
    model: model, toIds: toIds, word: word, lookState: lookState, ranked: ranked,
    writeDist: writeDist, writeStep: writeStep, writeAll: writeAll, verdict: verdict, pct: pct
  };

  /* =================================================================
     場面の画面（ブラウザーだけ）
     ================================================================= */
  X.install = function (U) {
    var E = U.easy, col = U.colors;
    var DERIV = 'attention-derivation.html';
    var INK = '#15202b', FAINT = '#9aa3ad', GEN = col.orange;
    function q(panel, r) { return panel.querySelector('[data-role="' + r + '"]'); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function failBox(panel, e) { panel.insertBefore(U.el('p', 'msg warn', '計算を止めました：' + esc(e.message)), panel.firstChild); }

    /* ---------------------------------------------------------------
       A：この語は，前のどの語を見ている？
       --------------------------------------------------------------- */
    function LookScene(panel) {
      var S = { sent: 0, view: VIEW0, sel: SENTS[0].sel, prevSel: -1, prevView: -1, t: 1, ghost: null, boxes: [] };
      var st = null;
      try { st = lookState(S.sent, S.view); } catch (e) { failBox(panel, e); return { update: function () {} }; }
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      /* 動きを減らす設定では E.anim が done() を先に呼んでから戻るので，player に終わった再生が残る．running() で判定する */
      function busy() { return !!(player && player.running()); }
      function stop() { if (player) { player.cancel(); player = null; } S.t = 1; setBusy(false); }

      var bMain = E.mainButton('▶ 1 語ずつ順に見る', function () { tries.clear(); playAll(null); });
      var bPrev = E.button('◀ 前の語', function () { stop(); tries.clear(); if (S.sel > 0) select(S.sel - 1, null); });
      var bNext = E.button('次の語 ▶', function () { stop(); tries.clear(); if (S.sel < st.ids.length - 1) select(S.sel + 1, null); });
      var bSent = E.button('別の文に替える', function () { stop(); setSent((S.sent + 1) % SENTS.length); S.ghost = null; tries.clear(); sync(); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pick = E.choice({
        label: '見方（モデルの中に 4 つある Attention）',
        options: VIEWS.map(function (v, i) { return { value: i, label: '見方 ' + (i + 1), sub: '第 ' + v.layer + ' 層・ヘッド ' + v.head }; }),
        value: S.view,
        onChange: function (v) { stop(); tries.clear(); changeView(+v, null); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bPrev, bNext], 'btnrow'));
      ctl.appendChild(pick.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bSent, bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '「に」はどの語を見ている？',
          look: '「ニッケル は 磁石 に つく ．」の「に」を選びます．いちばん太い線がどの語へ伸びるか，その位置での次の語の予想は何かを見ます．',
          run: function (done) { setup(0, VIEW0); select(-1, null, true); select(4, done); },
          learned: function () {
            var r = ranked(st.A[4], 4), n = st.next[4];
            return '「に」の位置は，「' + st.words[r[0].j] + '」に ' + pct(r[0].w) + ' の重みを置き，情報を集める割合のほとんどを材料の名前に向けていました．この位置でのモデルの次の語の予想は「' + n.word + '」（' + pct(n.p) + '）です．ただし，線の太さは「どの語から情報を集めたか」の割合で，「' + n.word + '」と決めた理由そのものとは限りません．';
          } },
        { label: '見方を替えると？',
          look: '同じ「に」のまま，見方 4 から見方 1 に替えます．前の線（灰色の点線）と比べて，線の太さの配り方を見ます．',
          run: function (done) { setup(0, VIEW0); select(4, null, true); changeView(0, done); },
          learned: function () {
            var r = ranked(st.A[4], 4), g = ranked(lookState(0, VIEW0).A[4], 4);
            return '同じ「に」でも，見方 1 ではいちばん太い線は「' + st.words[r[0].j] + '」（' + pct(r[0].w) + '）で，次が「' + st.words[r[1].j] + '」（' + pct(r[1].w) + '）と，重みが散らばりました（見方 4 では「' + st.words[g[0].j] + '」に ' + pct(g[0].w) + '）．このモデルの中には見方が 4 つ（2 層 × 2 ヘッド）あり，どれを見るかで絵が変わります．1 枚の絵だけで「この語を見て決めた」とは言えません．';
          } },
        { label: '後ろの語は見られる？',
          look: '「銅 の 結晶構造 は …」で，1 語ずつ順に見ていきます．線が後ろ（右側）の語へ伸びることがあるかを見ます．',
          run: function (done) { setup(1, VIEW0); playAll(done); },
          learned: function () {
            var z = 0; st.A.forEach(function (row, i) { row.forEach(function (w, j) { if (j > i && w !== 0) z++; }); });
            return 'どの語の位置も，自分より前の語と自分自身にしか線が出ませんでした．後ろの語への重みは，' + (z === 0 ? 'すべてちょうど 0 ' : '0 でないものが ' + z + ' 個') + 'です．文を前から 1 語ずつ書くモデルなので，まだ書いていない語を見ないように作ってあります（causal mask）．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'model', deriv: DERIV + '#s2-1' }));

      function setSent(k) { S.sent = k; st = lookState(S.sent, S.view); S.sel = SENTS[k].sel; S.prevSel = -1; S.prevView = -1; }
      function setup(k, v) { stop(); S.view = v; pick.set(v, true); setSent(k); S.ghost = null; sync(); draw(); }
      function reset() { stop(); S.view = VIEW0; pick.set(VIEW0, true); setSent(0); S.ghost = null; tries.clear(); sync(); draw(); }
      /* 選ぶ語を i に替える（i = −1 は「まだ選んでいない」として線を消す．quiet：動かさずに描く） */
      function select(i, done, quiet) {
        S.prevSel = S.sel; S.sel = i; S.ghost = null;
        if (quiet || i < 0) { S.t = 1; sync(); draw(); if (done) done(); return; }
        grow(500, done);
      }
      function changeView(v, done) {
        S.ghost = S.sel >= 0 ? { view: S.view, row: st.A[S.sel].slice(), sel: S.sel } : null;
        S.view = v; pick.set(v, true); st = lookState(S.sent, S.view); S.prevSel = -1;
        grow(700, done);
      }
      function grow(ms, done) {
        setBusy(true);
        player = E.anim(ms, function (t) { S.t = t; draw(); }, function () { player = null; S.t = 1; S.prevSel = -1; setBusy(false); sync(); draw(); if (done) done(); });
      }
      /* 1 語目（［文頭］の次）から最後の語まで，順に選んでいく */
      function playAll(done) {
        stop(); S.ghost = null;
        var i = 1, n = st.ids.length;
        setBusy(true);
        (function next() {
          if (i >= n) { setBusy(false); sync(); draw(); if (done) done(); return; }
          S.prevSel = S.sel; S.sel = i; i++;
          player = E.anim(1000, function (t) { S.t = Math.min(1, t / 0.55); draw(); sync(); }, function () { player = null; S.t = 1; next(); });
        })();
      }
      function setBusy(b) { bMain.disabled = b; bPrev.disabled = b || S.sel <= 0; bNext.disabled = b || S.sel >= st.ids.length - 1; }

      function sync() {
        var i = S.sel;
        if (i < 0) { E.readout(read, [{ label: '選んだ語', value: '—', note: '「▶ 1 語ずつ順に見る」か「次の語 ▶」で選びます' }]); setBusy(busy()); return; }
        var r = ranked(st.A[i], i), n = st.next[i];
        E.readout(read, [
          { label: '選んだ語', value: '「' + esc(st.words[i]) + '」', note: (i === 0 ? '文の始まりの印' : i + ' 語目') + '．見方 ' + (S.view + 1) + '（第 ' + st.layer + ' 層・ヘッド ' + st.head + '）' },
          { label: 'いちばん太い線の先', value: '「' + esc(st.words[r[0].j]) + '」 ' + pct(r[0].w), note: r.length > 1 ? '2 番目は「' + esc(st.words[r[1].j]) + '」 ' + pct(r[1].w) : '前に語が無いので，自分だけを見ます' },
          { label: 'この位置での次の語の予想', value: '「' + esc(n.word) + '」 ' + pct(n.p), note: 'いちばん確率が高い語（選び方はタブ B で）' }]);
        setBusy(busy());
      }

      /* 語の箱の並べ方：横 1 行に入れば横（row），入らなければ縦（col） */
      function layout(c, W) {
        var n = st.words.length, fs = W < 520 ? 13 : 16, h = W < 520 ? 30 : 34, gap = W < 520 ? 8 : 12;
        var ws = st.words.map(function (w) { return Math.max(30, U.textWidth(c, w, fs, true) + 16); });
        var tot = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (n - 1);
        if (tot <= W - 28) {
          var x = (W - tot) / 2, boxes = [];
          ws.forEach(function (w) { boxes.push({ x: x, w: w, h: h, cx: x + w / 2 }); x += w + gap; });
          return { mode: 'row', boxes: boxes, fs: fs };
        }
        var mw = Math.max.apply(null, ws), xr = Math.min(Math.max(24 + mw, W * 0.42), W - 150), rh = 31, b2 = [];
        ws.forEach(function (w, i) { b2.push({ x: xr - w, w: w, h: 25, cx: xr - w / 2, rowH: rh }); });
        return { mode: 'col', boxes: b2, fs: fs - 0.5, xr: xr, rh: rh };
      }
      function draw() {
        var narrow = (cv.getBoundingClientRect().width || 600) < 520;
        var F0 = U.fitCanvas(cv, { height: 200 }), L0 = layout(F0.c, F0.W), n = st.words.length;
        /* 灰色の点線の説明（3 行目）を出すときは，縦並びの語の箱をその分だけ下げる（[文頭] の箱に重ならないように） */
        var gh = (S.ghost && S.ghost.sel === S.sel) ? 16 : 0;
        var H = L0.mode === 'row' ? (narrow ? 330 : 380) : 54 + gh + n * L0.rh + 56;
        var F = U.fitCanvas(cv, { height: H }), c = F.c, W = F.W, Lay = layout(c, W), B = Lay.boxes, row = Lay.mode === 'row';
        var top = row ? H - 128 : 50 + gh;
        B.forEach(function (b, i) { b.y = row ? top : top + i * Lay.rh; b.cy = b.y + b.h / 2; });
        S.boxes = B;
        var sel = S.sel, t = S.t;
        var L = U.labeler(c, [0, 0, W, H]);
        /* 読み方（2 行．左上） */
        var gs = narrow ? 11 : 12;
        U.label(c, '線が太いほど ＝ その語から情報を集める割合が大きい', 12, 14, { size: gs, color: INK, align: 'left', halo: false });
        U.label(c, '（見ている割合です．判断の理由そのものとは限りません）', 12, 31, { size: narrow ? 10 : 11, color: col.sub, align: 'left', halo: false });
        L.block(0, 0, 12 + U.textWidth(c, '線が太いほど ＝ その語から情報を集める割合が大きい', gs) + 6, 40);
        if (S.ghost && S.ghost.sel === sel) { U.label(c, '灰色の点線 ＝ 替える前の見方 ' + (S.ghost.view + 1) + ' の線', 12, 48, { size: narrow ? 10 : 11, color: '#6b7480', align: 'left', halo: false }); L.block(0, 40, 260, 56); }
        /* 1 つ前の線（見方を替えたとき．灰色の点線） */
        if (S.ghost && S.ghost.sel === sel) S.ghost.row.forEach(function (w, j) { if (j <= sel && w >= 0.01) arc(c, Lay, B[sel], B[j], j === sel, 1 + 10 * w, 'rgba(107,116,128,.55)', [5, 4]); });
        /* 前に選んでいた語の線（薄れていく） */
        if (S.prevSel >= 0 && S.prevSel !== sel && t < 1) {
          var pr = st.A[S.prevSel];
          c.save(); c.globalAlpha = 1 - t;
          pr.forEach(function (w, j) { if (j <= S.prevSel && w >= 0.01) arc(c, Lay, B[S.prevSel], B[j], j === S.prevSel, 1.2 + 14 * w, 'rgba(15,76,129,.55)', []); });
          c.restore();
        }
        /* いまの線（太さ ＝ 重み．細いものから描く） */
        var lab = [];
        if (sel >= 0) {
          var rk = ranked(st.A[sel], sel).slice().reverse();
          rk.forEach(function (o) {
            if (o.w < 0.01) return;
            var a = 0.25 + 0.75 * Math.sqrt(o.w);
            var mid = arc(c, Lay, B[sel], B[o.j], o.j === sel, (1.2 + 14 * o.w) * t, 'rgba(15,76,129,' + (a * Math.min(1, t * 1.4)).toFixed(3) + ')', []);
            if (o.w >= 0.04) lab.push({ txt: pct(o.w), x: mid[0], y: mid[1], w: o.w });
          });
        }
        /* 語の箱 */
        B.forEach(function (b, i) {
          var fut = sel >= 0 && i > sel, me = i === sel, w = sel >= 0 && !fut ? st.A[sel][i] : 0;
          c.save();
          rr(c, b.x, b.y, b.w, b.h, 8);
          c.fillStyle = me ? '#fff1e6' : fut ? '#f4f5f7' : 'rgba(15,76,129,' + (0.04 + 0.45 * w * t).toFixed(3) + ')';
          c.fill();
          c.lineWidth = me ? 2.6 : 1.2; c.strokeStyle = me ? GEN : fut ? FAINT : '#5c6670'; c.setLineDash(fut ? [4, 3] : []); c.stroke();
          c.restore();
          var sp = i === 0;
          U.label(c, st.words[i], b.cx, b.cy + 1, { size: Lay.fs, bold: !fut && !sp, color: fut ? FAINT : sp ? col.sub : INK, halo: false });
          L.block(b.x - 2, b.y - 2, b.x + b.w + 2, b.y + b.h + 2);
        });
        lab.sort(function (a, b) { return b.w - a.w; }).forEach(function (o) { L.add(o.txt, o.x, o.y, { size: 12, bold: true, color: col.accent, dy: [0, -12, 12, -24, 24] }); });
        /* 後ろの語（まだ見えない） */
        if (sel >= 0 && sel < n - 1) {
          var f0 = B[sel + 1], f1 = B[n - 1];
          if (row) L.add('後ろの語は見えない（重み 0）', Math.max(f0.x, B[sel].cx + 30), f0.y - 12, { size: 11, color: col.sub, align: 'left', dy: [0, -12, -24] });
          else L.add('後ろの語は見えない（重み 0）', f0.x + f0.w + 10, f0.cy, { size: 11, color: col.sub, align: 'left', dy: [0, 12, -12] });
        }
        /* 選んだ語の印と，その位置での次の語の予想 */
        if (sel >= 0) {
          var b = B[sel], nx = st.next[sel];
          var ptxt = '「' + st.words[sel] + '」の位置での次の語の予想 → 「' + nx.word + '」 ' + pct(nx.p);
          if (row) {
            U.marker(c, b.cx, b.y + b.h + 9, 'triangle', 11, GEN, true);
            U.label(c, '選んだ語', b.cx, b.y + b.h + 24, { size: 11, bold: true, color: GEN, halo: false, box: [4, 0, W - 4, H] });
            U.label(c, ptxt, W / 2, H - 22, { size: narrow ? 11.5 : 12.5, bold: true, color: INK, halo: false, box: [4, 0, W - 4, H] });
          } else {
            U.label(c, '▶', b.x - 5, b.cy, { size: 12, bold: true, color: GEN, align: 'right', halo: false });
            var yb = B[n - 1].y + B[n - 1].h + 20;
            U.label(c, '「' + st.words[sel] + '」の位置での次の語の予想', W / 2, yb, { size: 11.5, color: INK, halo: false, box: [4, 0, W - 4, H] });
            U.label(c, '→ 「' + nx.word + '」 ' + pct(nx.p), W / 2, yb + 18, { size: 12.5, bold: true, color: INK, halo: false, box: [4, 0, W - 4, H] });
          }
        } else {
          U.label(c, '語を選ぶと，その語から前の語へ線が出ます', W / 2, row ? H - 22 : H - 30, { size: 12, color: col.sub, halo: false });
        }
        if (row) U.label(c, '（語をクリックしても選べます）', W - 8, H - 6, { size: 10, color: FAINT, align: 'right', base: 'bottom', halo: false });
        /* 読み上げ用の説明 */
        var desc = '文「' + st.words.slice(1).join(' ') + '」．見方 ' + (S.view + 1) + '（第 ' + st.layer + ' 層・ヘッド ' + st.head + '）．';
        if (sel >= 0) desc += '選んだ語「' + st.words[sel] + '」から前の語への重み：' + ranked(st.A[sel], sel).filter(function (o) { return o.w >= 0.01; }).map(function (o) { return st.words[o.j] + ' ' + pct(o.w); }).join('，') + '．後ろの語への重みは 0．次の語の予想は「' + st.next[sel].word + '」' + pct(st.next[sel].p) + '．';
        U.setCanvasLabel(cv, desc);
      }
      /* 弧：選んだ語の箱 a から語の箱 b へ（横並びなら上に，縦並びなら右に膨らむ）．頂点の座標を返す */
      function arc(c, Lay, a, b, self, lw, color, dash) {
        c.save(); c.strokeStyle = color; c.lineWidth = Math.max(0.6, lw); c.setLineDash(dash); c.lineCap = 'round'; c.beginPath();
        var mid;
        if (Lay.mode === 'row') {
          var y = a.y - 2;
          if (self) { c.moveTo(a.cx - 7, y); c.bezierCurveTo(a.cx - 24, y - 40, a.cx + 24, y - 40, a.cx + 7, y); mid = [a.cx, y - 32]; }
          else {
            var x1 = a.cx + (b.cx < a.cx ? -6 : 6), x2 = b.cx, d = Math.abs(x1 - x2), hh = Math.min(a.y - 52, 26 + d * 0.42);
            c.moveTo(x1, y); c.bezierCurveTo(x1, y - hh * 1.33, x2, y - hh * 1.33, x2, y); mid = [(x1 + x2) / 2, y - hh];
          }
        } else {
          var x = Lay.xr + 3;
          if (self) { c.moveTo(x, a.cy - 6); c.bezierCurveTo(x + 34, a.cy - 20, x + 34, a.cy + 20, x, a.cy + 6); mid = [x + 28, a.cy]; }
          else {
            var y1 = a.cy + (b.cy < a.cy ? -5 : 5), y2 = b.cy, dy = Math.abs(y1 - y2), ww = Math.min(c.canvas.width / U.DPR() - x - 46, 30 + dy * 0.55);
            c.moveTo(x, y1); c.bezierCurveTo(x + ww * 1.33, y1, x + ww * 1.33, y2, x, y2); mid = [x + ww, (y1 + y2) / 2];
          }
        }
        c.stroke(); c.restore();
        return mid;
      }
      cv.addEventListener('click', function (ev) {
        if (busy()) return;
        var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
        for (var i = 0; i < S.boxes.length; i++) { var b = S.boxes[i]; if (x >= b.x - 3 && x <= b.x + b.w + 3 && y >= b.y - 3 && y <= b.y + b.h + 3) { if (i !== S.sel) { tries.clear(); select(i, null); } return; } }
      });
      cv.style.cursor = 'pointer';
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; S.t = 1; S.prevSel = -1; setBusy(false); sync(); } },
        state: S
      };
    }

    /* ---------------------------------------------------------------
       B：次の 1 語は，どうやって選ばれる？
       --------------------------------------------------------------- */
    function WriteScene(panel) {
      var p;
      try { p = model(); } catch (e) { failBox(panel, e); return { update: function () {} }; }
      var S = { start: 'metal', temp: 'normal', seedK: 0, rng: C.rng(SEED), ids: toIds(STARTS.metal), base: 0, last: null, dist: null, prevDist: null, morph: 1,
                anim: null };
      S.base = S.ids.length; S.dist = writeDist(S.ids, TEMPS.normal);
      var cv = q(panel, 'cv'), side = q(panel, 'side'), player = null;
      function busy() { return !!(player && player.running()); }
      function stop() { if (S.timer) { clearTimeout(S.timer); S.timer = null; } if (player) { player.cancel(); player = null; } if (S.anim) finishPick(); S.morph = 1; setBusy(false); }

      var bMain = E.mainButton('▶ 次の 1 語を選ぶ', function () { stop(); tries.clear(); one(1800, null); });
      var bAll = E.button('文の終わりまで書く', function () { stop(); tries.clear(); toEnd(800, null); });
      var bRedo = E.button('消して書き直す（別のくじ）', function () { stop(); S.seedK++; restart(); tries.clear(); sync('書いた語を消し，別のくじ（乱数）で書き直します．'); draw(); });
      var bReset = E.button('最初から', function () { reset(); });
      var pickS = E.choice({
        label: '書き出し',
        options: [
          { value: 'metal', label: '金属の例は', sub: '金属 の 例 に は' },
          { value: 'mercury', label: '水銀は常温で', sub: '水銀 は 常温 で' },
          { value: 'nickel', label: 'ニッケルは', sub: 'ニッケル は 磁石 に' },
          { value: 'blank', label: '白紙から', sub: '文の始めから書く' }],
        value: S.start,
        onChange: function (v) { stop(); S.start = v; S.seedK = 0; restart(); tries.clear(); sync(); draw(); }
      });
      var pickT = E.choice({
        label: '選び方（temperature）',
        options: [
          { value: 'firm', label: '手堅い', sub: '上位の語ばかり', icon: tempIcon(0.5) },
          { value: 'normal', label: 'ふつう', sub: '確率どおり', icon: tempIcon(1) },
          { value: 'whim', label: '気まぐれ', sub: '下位の語も出る', icon: tempIcon(2) }],
        value: S.temp,
        onChange: function (v) { stop(); tries.clear(); setTemp(v, null); }
      });
      var read = U.el('div');
      var ctl = U.el('div', 'scene-ctl');
      ctl.appendChild(bMain);
      ctl.appendChild(U.buttonRow([bAll, bRedo], 'btnrow'));
      ctl.appendChild(pickT.el);
      ctl.appendChild(pickS.el);
      ctl.appendChild(read);
      ctl.appendChild(U.buttonRow([bReset], 'btnrow'));
      side.appendChild(ctl);

      var tries = E.tryList([
        { label: '手堅く・気まぐれにすると？',
          look: '「金属の例は」の書き出しで，選び方を「手堅い」→「気まぐれ」と替えます．棒の長さがどう変わるか（前の棒は点線で残ります）を見ます．',
          run: function (done) { setup('metal', 'normal'); setTemp('firm', function () { S.timer = setTimeout(function () { S.timer = null; setTemp('whim', done); }, U.reducedMotion() ? 0 : 900); }); },
          learned: function () {
            var ids = toIds(STARTS.metal), a = writeDist(ids, TEMPS.firm), b = writeDist(ids, TEMPS.normal), w = writeDist(ids, TEMPS.whim);
            return '「ふつう」では 1 位の「' + b.cands[0].word + '」は ' + pct(b.cands[0].p) + 'です．「手堅い」にすると ' + pct(a.cands[0].p) + ' に増え，4 位の「' + a.cands[3].word + '」は ' + pct(a.cands[3].p) + ' まで下がりました．「気まぐれ」では 1 位が ' + pct(w.cands[0].p) + ' に減り，4 位の「' + w.cands[3].word + '」も ' + pct(w.cands[3].p) + ' になります．順位は変わらず，確率の差が広がったり縮んだりします．';
          } },
        { label: '水銀は常温で何？',
          look: '「水銀は常温で」から，ふつうの選び方で文の終わりまで書きます．書いた文の判定を見ます．',
          run: function (done) { setup('mercury', 'normal'); toEnd(900, done); },
          learned: function () {
            var d = writeDist(toIds(STARTS.mercury), TEMPS.normal), v = verdict(S.ids), liq = d.p[p.stoi['液体']];
            return 'モデルは「' + d.cands[0].word + '」を ' + pct(d.cands[0].p) + ' の確率で選び，「' + v.toks.join(' ') + '」と書きました．水銀は常温で液体なので，判定は「' + VERD[v.status].v + '」です（「液体」の確率は ' + pct(liq) + '）．学習に使った文では，「常温 で」の後は 591 文のうち 590 文が「固体」で，「液体」は水銀の 1 文だけでした．確率が高いことは，正しいことを意味しません．';
          } },
        { label: '気まぐれに白紙から書くと？',
          look: '「白紙から」，選び方を「気まぐれ」にして文の終わりまで書きます．同じくじで「ふつう」に書いた文と比べます．',
          run: function (done) { setup('blank', 'whim'); toEnd(700, done); },
          learned: function () {
            var says = function (ids) { return ids.slice(1).filter(function (id) { return id !== p.eos; }).map(word).join(' '); };
            var mine = says(S.ids), nrm = writeAll('blank', 'normal', 0);
            return '気まぐれにすると確率の低い語も選ばれやすくなり，「' + mine + '」のように，意味の通らない語の並びになりました（判定：' + VERD[verdict(S.ids).status].v + '）．同じくじ（乱数の列）でも，「ふつう」なら「' + says(nrm.ids) + '」と書きます．このモデルは，学習した文の並び方をまねているだけで，賢い文章を書くわけではありません．';
          } }
      ]);
      q(panel, 'try').appendChild(tries.el);
      q(panel, 'links').appendChild(E.sceneLinks({ detail: 'model', deriv: DERIV + '#s2-2' }));

      /* 判定の言い方（やさしい表示用．くわしい表示の「正しい」「誤り（表と矛盾）」…に対応） */
      var VERD = {
        correct: { v: '✓ もとの表と合う', n: '学習用の文を作った表の値と一致しました' },
        wrong: { v: '✗ 表と食い違う', n: '文の形は正しいのに，内容が表と食い違います' },
        not_in_table: { v: '？ 表に無い組み合わせ', n: '表にその値が無い（学習データに根拠のない）文です' },
        ungrammatical: { v: '— 文の型に合わない', n: '学習に使った 8 つの文の型のどれにも合いません' },
        incomplete: { v: '… 文になっていない', n: '「．」で終わる前に［おわり］が出たか，長さの上限に達したので，判定しません' },
        writing: { v: '書いている途中', n: '「．」まで書くと判定します' },
        none: { v: '書いている途中', n: '「．」まで書くと判定します' }
      };
      function tempIcon(tau) {
        var lo = [2, 1.5, 1, 0, -1], e = lo.map(function (o) { return Math.exp(o / tau); }), s = e.reduce(function (a, b) { return a + b; }, 0);
        return '<svg viewBox="0 0 64 30" focusable="false"><line x1="2" y1="28.5" x2="62" y2="28.5" stroke="#9aa3ad" stroke-width="1"/>' + e.map(function (v, i) { var h = 26 * v / s; return '<rect x="' + (5 + i * 11.5) + '" y="' + (28 - h).toFixed(1) + '" width="8" height="' + h.toFixed(1) + '" fill="#0f4c81"/>'; }).join('') + '</svg>';
      }
      function tau() { return TEMPS[S.temp]; }
      function finished() { return S.ids[S.ids.length - 1] === p.eos || S.ids.length >= p.cfg.t_max; }
      function restart() { S.ids = toIds(STARTS[S.start]); S.base = S.ids.length; S.rng = C.rng(SEED + S.seedK); S.last = null; S.final = null; S.prevDist = null; S.morph = 1; S.dist = writeDist(S.ids, tau()); }
      function setup(start, temp) { stop(); S.start = start; pickS.set(start, true); S.temp = temp; pickT.set(temp, true); S.seedK = 0; restart(); sync(); draw(); }
      function reset() { stop(); setup('metal', 'normal'); tries.clear(); sync(); draw(); }
      function setTemp(v, done) {
        if (finished()) { S.temp = v; pickT.set(v, true); sync('文が終わっているので，選び方は次に書くときに使います．'); draw(); if (done) done(); return; }
        S.prevDist = S.dist; S.temp = v; pickT.set(v, true); S.dist = writeDist(S.ids, tau()); S.morph = 0; setBusy(true);
        player = E.anim(650, function (t) { S.morph = t; draw(); }, function () { player = null; S.morph = 1; setBusy(false); sync(); draw(); if (done) done(); });
      }
      /* くじを 1 回引いて 1 語書き足す．ms：1 語にかける時間 */
      function one(ms, done) {
        if (finished()) { sync(S.ids.length >= p.cfg.t_max ? '文脈の長さの上限（' + p.cfg.t_max + ' 語）に達しました．' : '文が終わりました．「消して書き直す」か「最初から」で書き直せます．'); if (done) done(); return; }
        var r;
        try { r = writeStep(S.ids, S.rng, tau()); } catch (e) { sync('計算を止めました：' + e.message); return; }
        if (r.stop || !isFinite(r.pUsed)) { sync('確率に NaN が出たので止めました．'); return; }
        S.prevDist = null;
        S.anim = { r: r, t: 0 };
        setBusy(true);
        player = E.anim(ms, function (t) { S.anim.t = t; draw(); }, function () { player = null; finishPick(); setBusy(false); sync(); draw(); if (done) done(); });
      }
      function finishPick() {
        if (!S.anim) return;
        var r = S.anim.r; S.anim = null;
        S.ids.push(r.id); S.last = { id: r.id, p: r.pUsed, u: r.u };
        if (finished()) S.final = { id: r.id, u: r.u };      /* S.dist は［おわり］を選んだときの分布のまま残す */
        else S.dist = writeDist(S.ids, tau());
      }
      function toEnd(ms, done) {
        (function next() { if (finished()) { sync(); draw(); if (done) done(); return; } one(ms, next); })();
      }
      function setBusy(b) { var f = finished(); bMain.disabled = b || f; bAll.disabled = b || f; }

      function sync(msg) {
        var v = verdict(S.ids), f = finished(), d = S.dist, vv = VERD[v.status] || VERD.none;
        E.readout(read, [
          f ? { label: '次の語の 1 位', value: '—', note: '文が終わりました' }
            : { label: '次の語の 1 位（いまの選び方）', value: '「' + esc(d.cands[0].word) + '」 ' + pct(d.cands[0].p), note: '棒のいちばん上．くじでいちばん出やすい語' },
          S.last ? { label: 'いま選ばれた語', value: '「' + esc(word(S.last.id)) + '」 <small>' + pct(S.last.p) + ' の語</small>', note: 'くじの針は，帯の左から ' + Math.round(100 * S.last.u) + ' % の所に止まりました' }
                 : { label: 'いま選ばれた語', value: '—', note: '「▶ 次の 1 語を選ぶ」で，くじを 1 回引きます' },
          { label: '書いた文の判定', value: vv.v, note: (msg ? msg : vv.n) }]);
        setBusy(busy());
      }

      /* 語の札を並べる（折り返す）．items：[{txt, kind}]．戻り値：各札の位置と全体の高さ */
      function chipLayout(c, items, x0, y0, W, fs) {
        var x = x0, y = y0, h = fs + 12, out = [];
        items.forEach(function (it) {
          var w = Math.max(24, U.textWidth(c, it.txt, fs, it.kind === 'gen') + 14);
          if (x + w > W - x0 && x > x0) { x = x0; y += h + 6; }
          out.push({ x: x, y: y, w: w, h: h }); x += w + 6;
        });
        return { boxes: out, bottom: y + h };
      }
      function draw() {
        var narrow = (cv.getBoundingClientRect().width || 600) < 520;
        var nb = narrow ? NBAR - 1 : NBAR, rowH = narrow ? 21 : 25, fs = narrow ? 13 : 14;
        var F0 = U.fitCanvas(cv, { height: 100 });
        var items = S.ids.map(function (id, i) { return { txt: word(id), kind: id === p.bos || id === p.eos ? 'sp' : i >= S.base ? 'gen' : 'ctx' }; });
        var ghostItem = S.anim ? { txt: word(S.anim.r.id), kind: 'gen' } : null;
        var CL0 = chipLayout(F0.c, ghostItem ? items.concat([ghostItem]) : items, 12, 30, F0.W, fs);
        var chipsBottom = CL0.bottom, judgeY = chipsBottom + 16;
        var barsTop = judgeY + 42, stripY = barsTop + (nb + 1) * rowH + (narrow ? 62 : 54);
        var H = stripY + 50;
        var F = U.fitCanvas(cv, { height: H }), c = F.c, W = F.W;
        var CL = chipLayout(c, ghostItem ? items.concat([ghostItem]) : items, 12, 30, W, fs);
        /* --- 書いている文 --- */
        U.label(c, '書いている文（オレンジの枠 ＝ モデルが書き足した語）', 12, 12, { size: narrow ? 11 : 12, bold: true, color: INK, align: 'left', halo: false });
        var at = S.anim ? S.anim.t : 1;
        items.forEach(function (it, i) { chip(c, CL.boxes[i], it, fs, 1); });
        var d = fold(S.dist, nb), rank = -1, segs = segments(d, nb);
        var chosen = S.anim ? S.anim.r.id : S.final ? S.final.id : null, lit = S.anim ? at > 0.4 : !!S.final;
        if (chosen !== null) for (var k = 0; k < segs.length; k++) if (segs[k].ids.indexOf(chosen) >= 0) { rank = k; break; }
        /* --- 判定 --- */
        var v = verdict(S.ids), vv = VERD[v.status] || VERD.none;
        if (!S.anim && v.status !== 'none' && v.status !== 'writing') {
          var jc = v.status === 'correct' ? col.green : v.status === 'wrong' ? col.red : col.sub;
          U.label(c, '判定：' + vv.v + (v.status === 'wrong' ? wrongNote(v) : ''), 12, judgeY, { size: narrow ? 12 : 13, bold: true, color: jc, align: 'left', halo: false, box: [4, 0, W - 4, H] });
        } else if (finished()) U.label(c, '文が終わりました', 12, judgeY, { size: 12, color: col.sub, align: 'left', halo: false });
        /* --- 候補の棒 --- */
        var lw = 0; d.cands.forEach(function (o) { lw = Math.max(lw, U.textWidth(c, o.rank + ' ' + o.word, narrow ? 11.5 : 12.5, true)); });
        lw = Math.min(lw + 14, W * 0.42);
        var X0 = 12 + lw, X1 = W - (U.textWidth(c, 'ほぼ 100 %', narrow ? 11 : 12, true) + 16), PX = function (v) { return X0 + (X1 - X0) * v; };
        U.label(c, S.final ? '最後のくじ（「' + word(S.final.id) + '」を選んだとき）の確率' : '次に来そうな語（上位 ' + nb + ' 語）と確率', 12, barsTop - 14, { size: narrow ? 11 : 12, bold: true, color: INK, align: 'left', halo: false });
        c.save(); c.strokeStyle = 'rgba(31,35,40,.12)'; c.lineWidth = 1;
        [0, 0.5, 1].forEach(function (u) { var xx = Math.round(PX(u)) + 0.5; c.beginPath(); c.moveTo(xx, barsTop - 2); c.lineTo(xx, barsTop + (nb + 1) * rowH); c.stroke(); });
        c.restore();
        [0, 0.5, 1].forEach(function (u) { U.label(c, Math.round(100 * u) + ' %', PX(u), barsTop + (nb + 1) * rowH + 9, { size: 10, color: col.sub, halo: false, align: u === 1 ? 'right' : u === 0 ? 'left' : 'center' }); });
        var pv = S.prevDist ? fold(S.prevDist, nb) : null, m = S.morph;
        d.cands.forEach(function (o, k) {
          var y = barsTop + k * rowH, pp = o.p;
          if (pv && m < 1) pp = pv.p[o.id] + (o.p - pv.p[o.id]) * m;
          var hl = lit && k === rank;
          U.label(c, o.rank + ' ' + o.word, X0 - 6, y + rowH / 2, { size: narrow ? 11.5 : 12.5, bold: hl || k === 0, color: hl ? GEN : INK, align: 'right', halo: false });
          c.fillStyle = hl ? GEN : 'rgba(15,76,129,.82)'; c.fillRect(X0, y + 4, Math.max(1, PX(pp) - X0), rowH - 8);
          if (pv) { c.save(); c.strokeStyle = '#6b7480'; c.setLineDash([4, 3]); c.lineWidth = 1.3; c.strokeRect(X0 + 0.5, y + 3.5, Math.max(1, PX(pv.p[o.id]) - X0), rowH - 7); c.restore(); }
          U.label(c, pct(pp), Math.max(PX(pp), pv ? PX(pv.p[o.id]) : 0) + 5, y + rowH / 2, { size: narrow ? 11 : 12, bold: true, color: hl ? GEN : col.accent, align: 'left', halo: false });
        });
        var yo = barsTop + nb * rowH, po = d.other;
        if (pv && m < 1) po = pv.other + (d.other - pv.other) * m;
        U.label(c, 'そのほか ' + d.nOther + ' 語', X0 - 6, yo + rowH / 2, { size: narrow ? 11 : 12, color: col.sub, align: 'right', halo: false });
        hatch(c, X0, yo + 4, Math.max(1, PX(po) - X0), rowH - 8);
        U.label(c, pct(po), PX(po) + 5, yo + rowH / 2, { size: narrow ? 11 : 12, color: col.sub, align: 'left', halo: false });
        if (pv) U.label(c, '点線の枠：選び方を替える前の確率', W - 8, barsTop - 14, { size: 10.5, color: '#6b7480', align: 'right', halo: false, box: [4, 0, W - 4, H] });
        /* --- くじの帯 --- */
        var sy = stripY, sh = 26, SX0 = 12, SX1 = W - 12, SX = function (u) { return SX0 + (SX1 - SX0) * u; };
        if (narrow) {
          U.label(c, 'くじの帯：棒が長い語ほど広い場所をもらう', 12, sy - 34, { size: 10.5, color: INK, align: 'left', halo: false });
          U.label(c, '針が止まった所の語を書き足す', 12, sy - 20, { size: 10.5, color: INK, align: 'left', halo: false });
        } else U.label(c, 'くじの帯：棒が長い語ほど広い場所をもらう．針が止まった所の語を書き足す', 12, sy - 22, { size: 11.5, color: INK, align: 'left', halo: false });
        var acc = 0;
        segs.forEach(function (sg, k) {
          var pp = sg.p; if (pv && m < 1) pp = sg.pPrev + (sg.p - sg.pPrev) * m;
          var x0 = SX(acc), x1 = SX(acc + pp); acc += pp;
          if (sg.other) hatch(c, x0, sy, x1 - x0, sh);
          else { c.fillStyle = k % 2 ? 'rgba(15,76,129,.55)' : 'rgba(15,76,129,.85)'; c.fillRect(x0, sy, x1 - x0, sh); }
          if (lit && k === rank) { c.save(); c.strokeStyle = GEN; c.lineWidth = 3; c.strokeRect(x0 + 1, sy - 1, Math.max(2, x1 - x0 - 2), sh + 2); c.restore(); }
          if (!sg.other && x1 - x0 >= 14) U.label(c, String(k + 1), (x0 + x1) / 2, sy + sh / 2 + 1, { size: 11, bold: true, color: '#fff', halo: false });
        });
        c.save(); c.strokeStyle = '#5c6670'; c.lineWidth = 1; c.strokeRect(SX0 + 0.5, sy + 0.5, SX1 - SX0 - 1, sh - 1); c.restore();
        U.label(c, '0 %', SX0, sy + sh + 10, { size: 10, color: col.sub, align: 'left', halo: false });
        U.label(c, '100 %', SX1, sy + sh + 10, { size: 10, color: col.sub, align: 'right', halo: false });
        U.label(c, '数字は棒の順位．斜線はそのほかの語', (SX0 + SX1) / 2, sy + sh + 10, { size: 10, color: col.sub, halo: false });
        /* 針 */
        var needleU = null;
        if (S.anim) needleU = S.anim.r.u * E.ease(Math.min(1, at / 0.4));
        else if (S.final) needleU = S.final.u;
        if (needleU !== null) {
          var nxp = SX(needleU);
          c.save(); c.strokeStyle = GEN; c.lineWidth = 2.2; c.beginPath(); c.moveTo(nxp, sy - 9); c.lineTo(nxp, sy + sh + 2); c.stroke(); c.restore();
          U.marker(c, nxp, sy - 12, 'triangleDown', 12, GEN, true);
        }
        /* 選ばれた語が文へ飛んでいく */
        if (S.anim && at > 0.72) {
          var tt = Math.min(1, (at - 0.72) / 0.28), tb = CL.boxes[items.length];
          var fx0 = needleU !== null ? SX(needleU) : W / 2, fy0 = sy - 14;
          var bx = { x: fx0 + (tb.x - fx0) * tt - tb.w / 2 * (1 - tt), y: fy0 + (tb.y - fy0) * tt, w: tb.w, h: tb.h };
          chip(c, bx, ghostItem, fs, Math.min(1, tt * 2));
        }
        U.setCanvasLabel(cv, '書いている文：' + items.map(function (it) { return it.txt; }).join(' ') + '．次に来そうな語：' + d.cands.map(function (o) { return o.word + ' ' + pct(o.p); }).join('，') + '，そのほか ' + pct(d.other) + '．選び方：' + ({ firm: '手堅い', normal: 'ふつう', whim: '気まぐれ' })[S.temp] + '．' + (S.last ? '直前に選ばれた語は「' + word(S.last.id) + '」．' : '') + (v.status !== 'none' && v.status !== 'writing' ? '判定：' + vv.v + '．' : ''));
      }
      function wrongNote(v) { var k = v.wrongFields[0], tr = (v.truth[k] || '').replace(/ /g, ''); return '（表では「' + tr + '」）'; }
      /* くじの帯の区切り：上位 NBAR 語と「そのほか」．pPrev は選び方を替える前の確率 */
      function segments(d, nb) {
        var pv = S.prevDist ? fold(S.prevDist, nb) : null, out = d.cands.map(function (o) { return { ids: [o.id], p: o.p, pPrev: pv ? pv.p[o.id] : o.p }; });
        out.push({ ids: d.order.slice(nb), p: d.other, pPrev: pv ? pv.other : d.other, other: true });
        return out;
      }
      /* 上位 nb 語だけを棒にし，残りを「そのほか」にまとめる（狭い幅では 5 語） */
      function fold(d, nb) {
        if (d.cands.length <= nb) return d;
        var c2 = d.cands.slice(0, nb), rest = 0; d.cands.slice(nb).forEach(function (o) { rest += o.p; });
        return { cands: c2, other: d.other + rest, nOther: d.nOther + d.cands.length - nb, order: d.order, p: d.p, dist: d.dist };
      }
      function chip(c, b, it, fs, alpha) {
        c.save(); c.globalAlpha = alpha;
        rr(c, b.x, b.y, b.w, b.h, 7);
        c.fillStyle = it.kind === 'gen' ? '#fff3e8' : '#fff'; c.fill();
        c.lineWidth = it.kind === 'gen' ? 2.4 : 1.1; c.strokeStyle = it.kind === 'gen' ? GEN : it.kind === 'sp' ? FAINT : '#5c6670'; c.stroke();
        c.restore();
        c.save(); c.globalAlpha = alpha;
        U.label(c, it.txt, b.x + b.w / 2, b.y + b.h / 2 + 1, { size: fs, bold: it.kind === 'gen', color: it.kind === 'sp' ? col.sub : INK, halo: false });
        c.restore();
      }
      function hatch(c, x, y, w, h) {
        c.save(); c.fillStyle = '#eef0f3'; c.fillRect(x, y, w, h); c.beginPath(); c.rect(x, y, w, h); c.clip();
        c.strokeStyle = 'rgba(92,102,112,.55)'; c.lineWidth = 1;
        for (var s = -h; s < w + h; s += 5) { c.beginPath(); c.moveTo(x + s, y + h); c.lineTo(x + s + h, y); c.stroke(); }
        c.restore();
      }
      sync();
      return {
        update: function () { draw(); },
        hide: function () { if (player) { player.cancel(); player = null; } if (S.anim) finishPick(); S.morph = 1; setBusy(false); sync(); },
        state: S
      };
    }

    U.defineScenes({ look: LookScene, write: WriteScene });
  };

  return X;
});
