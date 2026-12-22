/* neutrino.ui.js — ニュートリノ振動と，二重ベータ崩壊の場面 */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_NEUTRINO, K = U.color, NU = 'ν', NB = 'ν̄';
  /* 3 つの種類の色．斜線・点の模様と名前を必ず添える */
  var CE = '#e39a2d', CM = '#1a5276', CT = '#00876c';

  function areaPath(c, xs, lo, hi) { c.beginPath(); xs.forEach(function (x, i) { if (i) c.lineTo(x, hi[i]); else c.moveTo(x, hi[i]); }); for (var i = xs.length - 1; i >= 0; i--) c.lineTo(xs[i], lo[i]); c.closePath(); }
  /* 色の領域．pat：'lines' 斜線，'dots' 点 */
  function area(c, xs, lo, hi, col, pat, box) {
    c.save(); areaPath(c, xs, lo, hi); c.fillStyle = col; c.fill(); c.clip(); pattern(c, pat, box); c.restore();
  }
  function pattern(c, pat, b) {
    var x, y; c.strokeStyle = c.fillStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 1.2;
    if (pat === 'lines') { c.beginPath(); for (x = b[0] - (b[3] - b[1]); x < b[2]; x += 9) { c.moveTo(x, b[3]); c.lineTo(x + b[3] - b[1], b[1]); } c.stroke(); }
    if (pat === 'dots') for (y = b[1] + 2; y < b[3]; y += 6) for (x = b[0] + 3; x < b[2]; x += 7) c.fillRect(x, y, 1.8, 1.8);
  }
  /* 種類の割合を円グラフで持つ玉．parts：[{p, col, pat}] */
  function pie(c, x, y, r, parts) {
    var a = -Math.PI / 2; c.save(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r + 2.5, 0, 7); c.fill();
    parts.forEach(function (q) { if (q.p < 1e-4) return; var b = a + 2 * Math.PI * q.p; c.save(); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, b); c.closePath(); c.fillStyle = q.col; c.fill(); c.clip(); pattern(c, q.pat, [x - r, y - r, x + r, y + r]); c.restore(); a = b; });
    c.strokeStyle = K.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore();
  }
  function clipX(c, x0, x1, H, fn, alpha) { if (x1 <= x0) return; c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, H); c.clip(); if (alpha != null) c.globalAlpha = alpha; fn(); c.restore(); }
  function pct(p) { var v = 100 * p; return (v < 0.05 ? '0' : v < 10 ? v.toFixed(1) : v > 99.95 ? '100' : v > 99 ? v.toFixed(1) : String(Math.round(v))) + ' %'; }
  function num(x) { return x >= 1000 ? String(Number(x.toPrecision(2))) : x >= 10 ? String(Math.round(x)) : U.fmt(x, 2); }

  /* =================================================================
     場面 1：2 種類の入れ替わり
     ================================================================= */
  var INFO = {
    t2k:  { from: '東海の加速器', det: '神岡，', nu: NU + '_{μ}', col: CM, pat: null, tick: [0, 100, 200, 300, 400, 500, 600], name: 'T2K', eu: 'GeV', ek: 1 },
    daya: { from: '原子炉', det: '', nu: NB + '_{e}', col: CE, pat: 'dots', tick: [0, 1, 2, 3], name: 'Daya Bay', eu: 'MeV', ek: 1000 },
    kam:  { from: '日本各地の原子炉', det: '神岡，', nu: NB + '_{e}', col: CE, pat: 'dots', tick: [0, 50, 100, 150, 200], name: 'KamLAND', eu: 'MeV', ek: 1000 }
  };
  function setupTwo(S) {
    var k = 0, arrived = false;                      /* k：線源から検出器までの進み．arrived：検出器に着いたか */
    function id() { return S.get('exp'); }
    function E() { return M.EXP[id()].E * S.get('energy'); }
    function dm() { return M.EXP[id()].dm2 * S.get('dm'); }
    function P(L) { return M.change(S.get('theta'), dm(), L, E()); }
    function first() { return M.depth(S.get('theta')) < 1e-6 ? Infinity : M.firstMax(dm(), E()); }      /* 混ざっていなければ入れ替わりは無い */
    function again() { k = 1; arrived = true; }
    function go(done) { k = 0; arrived = false; S.anim(4200, function (t) { k = t; arrived = t === 1; }, done); }

    S.canvas({
      aspect: 0.6, narrow: 1.0, maxHeight: 470,
      label: function () { var q = INFO[id()], L = M.EXP[id()].L; return q.from + 'で生まれたニュートリノが' + '検出器まで ' + L + ' km 飛ぶ絵．' + (arrived ? '着いたとき，もとの種類のまま残る割合は ' + pct(1 - P(L)) : '玉の色の割合が種類の割合を表す'); },
      draw: function (c, W, H) {
        var small = W < 480, X = M.EXP[id()], q = INFO[id()], Lm = X.L * X.span, x0 = small ? 42 : 58, x1 = W - (small ? 12 : 22), xd = x0 + (x1 - x0) / X.span;
        var yT = small ? 58 : 62, b0 = yT + 40, w1 = H - 46, w0 = w1 - (small ? 74 : 92), b1 = w0 - (small ? 38 : 40), fs = small ? 11 : 12.5;
        var xb = x0 + k * (xd - x0), n = 500, xs = [], ym = [], lo = [], hi = [], i;
        for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; xs.push(x); ym.push(b0 + (b1 - b0) * P(Lm * i / n)); lo.push(b1); hi.push(b0); }
        /* 飛ぶ道 */
        c.strokeStyle = K.faint; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(x0, yT); c.lineTo(x1, yT); c.stroke(); c.setLineDash([]);
        c.fillStyle = K.sub; c.fillRect(x0 - 7, yT - 13, 14, 26);
        c.fillStyle = '#e8eef4'; c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.rect(xd - 23, yT - 23, 46, 46); c.fill(); c.stroke();
        U.label(c, q.from, x0 - (small ? 30 : 8), 14, { size: fs, align: 'left', bold: true }); 
        var dl = '検出器（' + q.det + X.L + ' km）'; U.label(c, dl, small ? Math.max(xd, x0 - 22 + U.textWidth(c, q.from, fs, true) + U.textWidth(c, dl, fs, true) / 2) : xd, 14, { size: fs, bold: true });
        if (xb > x0 + 40 && xb < xd - 50) U.arrow(c, xb + 22, yT, xb + 46, yT, { color: K.ink, width: 2.4, head: 9 });
        pie(c, xb, yT, 16, [{ p: P(k * X.L), col: CT, pat: 'lines' }, { p: 1 - P(k * X.L), col: q.col, pat: q.pat }]);
        /* 種類の割合の帯 */
        function band() { area(c, xs, lo, ym, q.col, q.pat, [x0, b0, x1, b1]); area(c, xs, ym, hi, CT, 'lines', [x0, b0, x1, b1]); }
        clipX(c, x0, x1, H, function () { band(); }); 
        c.fillStyle = 'rgba(255,255,255,.74)'; if (xb < x1) c.fillRect(xb, b0 - 1, x1 - xb, b1 - b0 + 2);
        c.strokeStyle = K.sub; c.lineWidth = 1; c.strokeRect(x0, b0, x1 - x0, b1 - b0);
        U.label(c, '100 %', x0 - 5, b0 + 6, { size: 11, align: 'right', color: K.sub }); U.label(c, '0 %', x0 - 5, b1 - 6, { size: 11, align: 'right', color: K.sub });
        U.label(c, '種類の割合', x0 - (small ? 32 : 50), b0 - 11, { size: fs, align: 'left', color: K.ink });
        /* 2 つの波．本当の波長の差は小さすぎて描けないので，波の数を減らして描く．ずれ（位相差 2Φ）は計算どおり */
        var th = S.get('theta') * Math.PI / 180, mid = (w0 + w1) / 2, A = (w1 - w0) / 2 - 3, N = 18, pmax = 2 * M.phase(dm(), Lm, E());
        function wave(amp, slip, col, dash, wd) { c.strokeStyle = col; c.lineWidth = wd; c.setLineDash(dash); c.beginPath(); for (var i = 0; i <= 900; i++) { var u = i / 900, y = mid - A * amp * Math.cos(2 * Math.PI * N * u - slip * u); if (i) c.lineTo(x0 + (x1 - x0) * u, y); else c.moveTo(x0, y); } c.stroke(); c.setLineDash([]); }
        c.fillStyle = '#f6f8fa'; c.fillRect(x0, w0, x1 - x0, w1 - w0);
        function waves() { wave(Math.cos(th), 0, '#7d3c98', [], small ? 1.6 : 2); wave(Math.sin(th), pmax, '#b3261e', [4, 3], small ? 1.6 : 2); }
        clipX(c, x0, xb, H, waves); clipX(c, xb, x1, H, waves, 0.25);
        /* そろう所・逆になる所の縦線 */
        var Lh = first(), marks = [[0, 'そろう'], [Lh, '逆になる'], [2 * Lh, 'またそろう']];
        marks.forEach(function (m, j) {
          if (!(m[0] <= Lm)) return; var xx = x0 + (x1 - x0) * m[0] / Lm;
          if (j) { c.strokeStyle = K.ink; c.lineWidth = 1.2; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(xx, b0); c.lineTo(xx, w1); c.stroke(); c.setLineDash([]); }
          var xt = j ? xx : x0 + 20; if (j < 2 || x0 + (x1 - x0) * Lh / Lm + (small ? 124 : 134) < xx) if (j !== 1 || xx > x0 + 72) U.label(c, m[1], j ? xt + (j === 1 ? 7 : -7) : xt, w0 - 10, { align: j === 1 ? 'left' : j ? 'right' : 'center', size: fs, bold: true, color: j === 1 ? '#b3261e' : K.ink });
        });
        U.label(c, '2 つの波', x0 - (small ? 32 : 50), w0 - 25, { size: fs, align: 'left', color: K.ink });
        /* 検出器の線と距離の目盛 */
        c.strokeStyle = K.ink; c.lineWidth = 1.6; c.beginPath(); c.moveTo(xd, yT + 23); c.lineTo(xd, w1); c.stroke();
        c.strokeStyle = K.sub; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, w1); c.lineTo(x1, w1); c.stroke();
        q.tick.forEach(function (km) { if (km > Lm) return; var xx = x0 + (x1 - x0) * km / Lm; c.beginPath(); c.moveTo(xx, w1); c.lineTo(xx, w1 + 4); c.stroke(); U.label(c, String(km), xx, w1 + 13, { size: 11, color: K.sub }); });
        U.label(c, '線源からの距離（km）', (x0 + x1) / 2, H - 12, { size: 12 });
        /* 帯の中の名札 */
        U.label(c, q.nu + (small && b1 - b0 < 80 && id() === 'kam' ? '' : ' のまま'), x0 + 8, b1 - 14, { size: small ? 12 : 14, align: 'left', bold: true, color: q.col === CE ? '#3a2300' : k > 0.2 ? '#fff' : CM, halo: false });
        var dp = M.depth(S.get('theta')), xh = x0 + (x1 - x0) * Math.min(Lh / Lm, 1);
        if (Lh < Lm && dp > 0.02) { var yy = b0 + (b1 - b0) * dp; if (dp > 0.35 && xh < x0 + (small ? 45 : 70)) return;
          if (dp > 0.35 && b1 - b0 < 40 && (x1 - x0) * Lh / Lm < 84) { var on = k * X.L > Lh * 1.3, tw = U.textWidth(c, '別の種類', 10.5, true); c.fillStyle = on ? CT : '#c0e1dc'; c.fillRect(xh - tw / 2 - 1, b0 + 2, tw + 2, 13); U.label(c, '別の種類', xh, b0 + 9, { size: 10.5, bold: true, color: on ? '#fff' : CT, halo: false }); return; }      /* 帯が低いとき */
          if (dp > 0.35) U.label(c, '別の種類', xh + (xh + 80 < x1 ? 8 : -8), b0 + 16, { align: xh + 80 < x1 ? 'left' : 'right', size: small ? 12 : 14, bold: true, color: k * X.L > Lh * 1.3 ? '#fff' : CT, halo: false }); else U.label(c, small ? '↑ 別の種類' : '↑ 別の種類（最大 ' + pct(dp) + '）', xh + 7, yy + 14, { align: xh + (small ? 80 : 180) < x1 ? 'left' : 'right', size: small ? 11.5 : 13, bold: true, color: CT }); }
      }
    });
    S.caption('玉の円グラフと帯は，種類の割合です．<b style="color:#7d3c98">実線：軽い波</b>，<b style="color:#b3261e">破線：重い波</b>（質量が決まった 2 つの状態）．波の数は模式的に減らしてあり，2 つの波のずれは計算どおりです．<span class="kam-note" hidden><b>KamLAND の絵は，エネルギーを 1 つの値にそろえた計算です．</b>実際の原子炉からはいろいろなエネルギーのニュートリノが届き，山と谷がならされるので，測定では平均して約 60 % が残りました．</span>');
    function plain() { return S.get('theta') === M.EXP.kam.theta && S.get('dm') === 1 && S.get('energy') === 1; }      /* つまみが初めの値のまま */
    S.main('▶ ニュートリノを飛ばす', function () { go(); });
    S.choice({ id: 'exp', label: '実験を選ぶ', value: 't2k', options: [
      { value: 't2k', label: 'T2K', sub: '東海から<span class="nb">神岡へ</span> <span class="nb">295&nbsp;km</span>' }, { value: 'daya', label: 'Daya Bay', sub: '原子炉から <span class="nb">1.65&nbsp;km</span>' }, { value: 'kam', label: 'KamLAND', sub: '原子炉から<span class="nb">約 180&nbsp;km</span>' }],
      onChange: function (v) { load(v); again(); } });
    S.slider({ id: 'theta', label: '混ざり方（混合角 <i>θ</i>）', min: 0, max: 50, step: 0.1, value: M.EXP.t2k.theta, format: function (v) { return v.toFixed(1) + '°'; }, onChange: again });
    S.slider({ id: 'dm', label: '質量の 2 乗の差 Δ<i>m</i><sup>2</sup>', min: 0, max: 2, step: 0.05, value: 1, format: function () { return dm() === 0 ? '0（差がない）' : U.html(U.fmt(dm(), 2)) + ' eV<sup>2</sup>'; }, onChange: again });
    S.slider({ id: 'energy', label: 'エネルギー <i>E</i>', min: 0.5, max: 2, step: 0.05, value: 1, format: function () { var q = INFO[id()]; return U.fmt(E() * q.ek, 2) + ' ' + q.eu; }, onChange: again });
    function load(v) { S.controls.exp.set(v); S.controls.theta.set(M.EXP[v].theta); S.controls.dm.set(1); S.controls.energy.set(1); }
    S.readout(function () {
      var L = M.EXP[id()].L, Lh = first(), kam = id() === 'kam', nt = S.root.querySelector('.kam-note'); if (nt) nt.hidden = !kam;
      return [{ label: '検出器で，もとの種類のまま残る割合', value: arrived ? pct(1 - P(L)) : '—', note: arrived ? (P(L) < 5e-4 ? '種類は変わっていません' : kam && plain() ? 'エネルギーを 1 つにそろえた計算です．測定の平均は約 60 %' : '残りは別の種類に変わっています') : '飛ばすと出ます' },
        { label: '入れ替わりが最初に最大になる距離', value: isFinite(Lh) ? '約 ' + num(Lh) + ' km' : 'なし', note: isFinite(Lh) ? '質量の差とエネルギーで決まります' : dm() === 0 ? '質量に差がなければ入れ替わりません' : '混ざっていなければ入れ替わりません' },
        { label: '入れ替わりの深さ（最大の割合）', value: isFinite(Lh) ? pct(M.depth(S.get('theta'))) : '0 %', note: dm() === 0 ? '質量に差がないので 0 です' : '混ざり方で決まります' }];
    });
    S.reset(function () { k = 0; arrived = false; });
    S.tries([
      { label: 'なぜ 295 km なのか', look: '東海から神岡へ飛ばします．検出器の位置で，2 つの波がどう重なるかを見ます．',
        run: function (done) { load('t2k'); go(done); },
        learned: function () { return '神岡は，波の山と谷がちょうど逆になる距離（約 ' + num(M.firstMax(dm(), E())) + ' km）にあります．' + U.html(NU + '_{μ}') + ' のまま残るのは ' + pct(1 - P(295)) + ' だけです．'; } },
      { label: '質量に差がなかったら', look: '質量の 2 乗の差を 0 にして，同じ距離を飛ばします．2 つの波のずれに注目します．',
        run: function (done) { load('t2k'); S.controls.dm.set(0); go(done); },
        learned: '波はずっとそろったままで，種類は変わりません．入れ替わりが見つかったことは，ニュートリノの質量に差がある（質量が 0 でないものがある）証拠です．' },
      { label: '混ざり方が小さいと', look: '原子炉から 1.65 km の Daya Bay です．帯の深さを，T2K のときと比べます．',
        run: function (done) { load('daya'); go(done); },
        learned: function () { return '変わるのは最大でも ' + pct(M.depth(S.get('theta'))) + ' です．深さは混ざり方だけで決まり，距離を変えても増えません．Daya Bay は，この浅さから混合角を測りました．'; } }
    ]);
  }

  /* =================================================================
     場面 2：3 種類の入れ替わり
     ================================================================= */
  var T2K = 295 / 0.6;                               /* T2K の L/E [km/GeV] */
  function setupThree(S) {
    var k = 0, cache = {};
    function data(delta, anti, far) {                /* 曲線は条件ごとに 1 回だけ計算する */
      var key = delta + '/' + anti + '/' + far; if (cache[key]) return cache[key];
      var xm = far ? 36000 : 2000, n = far ? 2400 : 400, V = M.pmns(delta), o = { xm: xm, x: [], e: [], m: [], t: [] };
      for (var i = 0; i <= n; i++) { var x = xm * i / n, p = M.probs(1, x, delta, anti, V); o.x.push(x); o.e.push(p[0]); o.m.push(p[1]); o.t.push(p[2]); }
      return (cache = Object.keys(cache).length > 12 ? {} : cache)[key] = o;
    }
    function far() { return S.get('range') === 'far'; }
    function anti() { return S.get('kind') === 'nubar'; }
    function at(a) { return M.probs(1, T2K, S.get('delta'), a); }
    function again() { k = 1; }
    function go(done) { k = 0; S.anim(5000, function (t) { k = t; }, done); }

    S.canvas({
      aspect: 0.64, narrow: 1.08, maxHeight: 490,
      label: function () { var p = at(anti()); return (anti() ? '反ニュートリノ' : 'ニュートリノ') + 'の 3 種類の割合を積み上げた帯．T2K の位置で ν_e ' + pct(p[0]) + '，ν_μ ' + pct(p[1]) + '，ν_τ ' + pct(p[2]) + '．下は ν_e になる割合の拡大'; },
      draw: function (c, W, H) {
        var small = W < 480, d = data(S.get('delta'), anti(), far()), o = data(S.get('delta'), false, far()), a = data(S.get('delta'), true, far()), nm = anti() ? NB : NU, fs = small ? 11.5 : 13;
        var x0 = small ? 42 : 58, x1 = W - (small ? 14 : 22), yT = 48, b0 = yT + 24, l1 = H - 46, l0 = l1 - (small ? 88 : 110), b1 = l0 - (small ? 42 : 44);
        var X = function (v) { return x0 + (x1 - x0) * v / d.xm; }, Y = function (p) { return b1 - (b1 - b0) * p; }, xb = x0 + k * (x1 - x0), xs = d.x.map(X), box = [x0, b0, x1, b1];
        /* 凡例 */
        var lx = small ? 6 : x0; [[nm + '_{e}', CE, 'dots', '電子型'], [nm + '_{μ}', CM, null, 'ミュー型'], [nm + '_{τ}', CT, 'lines', 'タウ型']].forEach(function (q) { c.save(); c.beginPath(); c.rect(lx, 7, 22, 14); c.fillStyle = q[1]; c.fill(); c.clip(); pattern(c, q[2], [lx, 7, lx + 22, 21]); c.restore(); var tx = q[0] + ' ' + q[3], ts = small ? 12 : 14; U.label(c, tx, lx + 27, 14, { size: ts, align: 'left', bold: true }); lx += 27 + U.textWidth(c, tx, ts, true) + (small ? 9 : 20); });
        if (!small) U.label(c, nm + '_{μ} で出発', x1, 14, { size: fs, align: 'right', bold: true });
        /* 積み上げた帯：下から ν_μ，ν_τ，ν_e */
        var zero = xs.map(function () { return b1; }), top = xs.map(function () { return b0; }), y1 = d.m.map(Y), y2 = d.m.map(function (p, i) { return Y(p + d.t[i]); });
        area(c, xs, zero, y1, CM, null, box); area(c, xs, y1, y2, CT, 'lines', box); area(c, xs, y2, top, CE, 'dots', box);
        c.fillStyle = 'rgba(255,255,255,.74)'; if (k < 1) c.fillRect(xb, b0 - 1, x1 - xb + 1, b1 - b0 + 2);
        c.strokeStyle = K.sub; c.lineWidth = 1; c.strokeRect(x0, b0, x1 - x0, b1 - b0);
        U.label(c, '100 %', x0 - 5, b0 + 6, { size: 11, align: 'right', color: K.sub }); U.label(c, '0 %', x0 - 5, b1 - 6, { size: 11, align: 'right', color: K.sub });
        /* 玉 */
        c.strokeStyle = K.faint; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(x0, yT); c.lineTo(x1, yT); c.stroke(); c.setLineDash([]);
        var pb = M.probs(1, k * d.xm, S.get('delta'), anti()); pie(c, U.clamp(xb, x0, x1 - 6), yT, 14, [{ p: pb[0], col: CE, pat: 'dots' }, { p: pb[2], col: CT, pat: 'lines' }, { p: pb[1], col: CM }]);
        /* ν_e の拡大：ニュートリノと反ニュートリノ */
        var ax = U.axes(c, { box: [x0, l0, x1, l1], x: [0, d.xm], y: [0, far() ? 80 : 15], yticks: far() ? [0, 40, 80] : [0, 5, 10, 15], xticks: far() ? (small ? [0, 10000, 20000, 30000] : [0, 5000, 10000, 15000, 20000, 25000, 30000, 35000]) : (small ? [0, 500, 1000, 1500, 2000] : null), xlabel: '飛んだ距離 ÷ エネルギー　*L*/*E*（km/GeV）' });
        function lines() { ax.line(o.x, o.e.map(function (p) { return 100 * p; }), { color: K.ink, width: far() ? 1.4 : 2.4 }); ax.line(a.x, a.e.map(function (p) { return 100 * p; }), { color: '#c2257f', width: far() ? 1.4 : 2.4, dash: [6, 4] }); }
        clipX(c, 0, xb + 1, H, lines); clipX(c, xb + 1, W, H, lines, 0.22);
        U.label(c, '電子型になる割合（%，拡大）', small ? 4 : 8, l0 - 13, { size: fs, align: 'left', bold: true });
        var ly = small ? l0 + 9 : l0 - 13, seg = small ? 18 : 26, rx = x1;
        [['反ニュートリノ', '#c2257f', [6, 4], small ? 0 : 114], ['ニュートリノ', K.ink, [], small ? 0 : 102]].forEach(function (q) {      /* 右から順に．狭い画面では字の幅から位置を決める */
          var x2 = q[3] ? rx - q[3] : rx - U.textWidth(c, q[0], 11.5, true) - 6 - seg;
          U.label(c, q[0], rx, ly, { size: 11.5, align: 'right', color: q[1], bold: true });
          c.strokeStyle = q[1]; c.lineWidth = 2.4; c.setLineDash(q[2]); c.beginPath(); c.moveTo(x2, ly); c.lineTo(x2 + seg, ly); c.stroke(); c.setLineDash([]); rx = q[3] ? rx - 124 : x2 - 9;
        });
        /* T2K の位置 */
        var xt = X(T2K); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(xt, b0); c.lineTo(xt, b1); c.stroke(); c.strokeStyle = K.ink; c.lineWidth = 1.6; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(xt, b0); c.lineTo(xt, b1); c.moveTo(xt, small ? l0 + 20 : l0); c.lineTo(xt, l1); c.stroke(); c.setLineDash([]);
        U.label(c, 'T2K の位置', far() ? xt + 4 : xt, b1 + 9, { size: 11, bold: true, align: far() ? 'left' : 'center' });
      }
    });
    S.caption('上の帯は 3 種類の割合の積み上げで，いつも合計 100 % です．下は，電子型になる割合だけを縦に拡大しています．真空中の計算です（物質の影響は入れていません）．');
    S.main('▶ ニュートリノを飛ばす', function () { go(); });
    S.choice({ id: 'kind', label: '飛ばすもの', value: 'nu', options: [{ value: 'nu', label: 'ニュートリノ', sub: 'ミュー型で出発' }, { value: 'nubar', label: '反ニュートリノ', sub: '反粒子のミュー型' }], onChange: again });
    S.choice({ id: 'range', label: 'どこまで見るか', value: 'near', options: [{ value: 'near', label: '近く', sub: '加速器の実験' }, { value: 'far', label: 'ずっと遠く', sub: '遅い入れ替わりも' }], onChange: again });
    S.slider({ id: 'delta', label: '粒子と反粒子の差を決める角（CP 位相 <i>δ</i>）', min: 0, max: 360, step: 5, value: 245, format: function (v) { return Math.round(v) + '°'; }, onChange: again });
    S.readout(function () {
      var p = at(false), q = at(true), wait = k < 1;
      return [{ label: 'T2K の位置で，電子型になる割合（ニュートリノ）', value: wait ? '—' : pct(p[0]), note: wait ? '飛ばすと出ます' : '大部分（' + pct(p[2]) + '）はタウ型になります' },
        { label: '同じ割合（反ニュートリノ）', value: wait ? '—' : pct(q[0]), note: wait ? '飛ばすと出ます' : Math.abs(p[0] - q[0]) < 5e-4 ? '差はありません（CP は破れていません）' : '差があれば，CP の破れのしるしです' }];
    });
    S.reset(function () { k = 0; });
    function cond(kind, range, delta) { S.controls.kind.set(kind); S.controls.range.set(range); S.controls.delta.set(delta); }
    S.tries([
      { label: '消えたミュー型はどこへ？', look: '「T2K の位置」の線で，どの色が多いかを見ます．', run: function (done) { cond('nu', 'near', 245); go(done); },
        learned: function () { var p = at(false); return 'ほとんどがタウ型（' + pct(p[2]) + '）になり，電子型は ' + pct(p[0]) + ' だけです．「消えた」のではなく「変わった」のです．'; } },
      { label: 'CP が破れていなければ', look: '角 <i>δ</i> を 180° にします．下の 2 本の線（実線と破線）を見比べます．', run: function (done) { cond('nu', 'near', 180); go(done); },
        learned: '2 本がぴったり重なり，ニュートリノと反ニュートリノの差が消えます．T2K などの実験は，この差から <i>δ</i> を決めようとしています．いまの測定では，<i>δ</i> はまだほとんど決まっていません．' },
      { label: 'ずっと遠くまで', look: '横軸を 18 倍に広げます．速い入れ替わりのほかに，ゆっくりした変化が見えるかに注目します．', run: function (done) { cond('nu', 'far', 245); go(done); },
        learned: '細かい入れ替わりの上に，約 33 倍ゆっくりした入れ替わりが重なっています．質量の 2 乗の差が 2 つあり，大きさが約 33 倍ちがうためです．だから，<i>L</i>/<i>E</i>（距離 ÷ エネルギー）が小さい実験（T2K など）と大きい実験（KamLAND など）で，1 つずつ測れました．' }
    ]);
  }

  /* =================================================================
     場面 3：自分の反粒子か（二重ベータ崩壊）
     ================================================================= */
  var RED = '#b3261e', DK = '#333333', WC = '#117864', TEAL = '#2f8ea3';
  function setupMaj(S) {
    var sweep = 1, load = 1e-3, cache = {};          /* sweep：図の中の時間の進み．load：ためたデータの割合 */
    function data(res) { if (!cache[res]) cache[res] = M.sample(M.expected(res), U.rng(2611)); return cache[res]; }
    function res() { return Number(S.get('res')); }
    function maj() { return S.get('nature') === 'majorana'; }
    function again() { sweep = 1; load = 1; }
    function go(done) { sweep = 0; load = 1e-3; S.anim(5200, function (t) { sweep = U.clamp(t / 0.4, 0, 1); load = t < 0.3 ? 1e-3 : Math.pow(10, -3 + 3 * (t - 0.3) / 0.7); if (t === 1) load = 1; }, done); }

    function fline(c, a, b, col, at, wd) {           /* フェルミオン線．矢じりは a → b の向き */
      c.strokeStyle = c.fillStyle = col; c.lineWidth = wd || 2.2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, px = a[0] + (b[0] - a[0]) * at + ux * 5.5, py = a[1] + (b[1] - a[1]) * at + uy * 5.5;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px - 11 * ux - 5 * uy, py - 11 * uy + 5 * ux); c.lineTo(px - 11 * ux + 5 * uy, py - 11 * uy - 5 * ux); c.closePath(); c.fill();
    }
    function wline(c, a, b) {                        /* W：青緑の波打つ破線 */
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; c.strokeStyle = WC; c.lineWidth = 2.2; c.setLineDash([6, 3]); c.beginPath();
      for (var i = 0; i <= 60; i++) { var s = L * i / 60, h = 4 * Math.sin(2 * Math.PI * 3 * i / 60), x = a[0] + ux * s - uy * h, y = a[1] + uy * s + ux * h; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); c.setLineDash([]);
    }
    function dot(c, p) { c.fillStyle = RED; c.beginPath(); c.arc(p[0], p[1], 3.8, 0, 7); c.fill(); }
    /* 二重ベータ崩壊の Feynman 図．時間は左から右．どの頂点でも矢印は「ニュートリノの線から入り，電子の線へ出る」 */
    function diagram(c, b, zero, t, small) {
      var w = b[2] - b[0], h = b[3] - b[1], L = b[0] + 14, R = b[2] - (small ? 20 : 26), V = b[0] + w * 0.27, Q = b[0] + w * (zero ? 0.56 : 0.5), yT = b[1] + 8, yB = b[3] - 8, off = h * 0.25, mid = (yT + yB) / 2, fs = small ? 11.5 : 13;
      function all() {
        [[yT, 1], [yB, -1]].forEach(function (r) {
          var y = r[0], s = r[1], yq = y + s * off, v = [V, y], q = [Q, yq];
          fline(c, [L, y], v, K.ink, 0.5); fline(c, v, [R, y], K.ink, 0.5); wline(c, v, q);
          fline(c, q, [R, yq - s * h * 0.12], CM, 0.6);
          if (zero) fline(c, [Q, mid], q, CM, 0.62); else fline(c, [R, yq + s * h * 0.1], q, CM, 0.45);        /* 0νββ：× から離れる．2νββ：反粒子なので時間と逆向き */
          dot(c, v); dot(c, q);
          U.label(c, 'n', L - 8, y, { size: fs, color: K.ink }); U.label(c, 'p', R + 9, y, { size: fs });
          U.label(c, 'e^{−}', R + 11, yq - s * h * 0.12, { size: fs, color: CM, bold: true });
          U.label(c, 'W^{−}', (V + Q) / 2 - (small ? 13 : 18), (y + yq) / 2 + s * 9, { size: small ? 11 : 12, color: WC });
          if (!zero) U.label(c, NB + '_{e}', R + 11, yq + s * h * 0.1, { size: fs, color: CM, bold: true }); else U.label(c, NU, Q - 11, (mid + yq) / 2, { size: fs, color: CM, bold: true });
        });
        if (zero) { c.strokeStyle = DK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(Q - 6, mid - 6); c.lineTo(Q + 6, mid + 6); c.moveTo(Q - 6, mid + 6); c.lineTo(Q + 6, mid - 6); c.stroke(); U.label(c, small ? 'つながる' : 'ここでつながる', Q + 12, small ? mid : mid - 8, { size: small ? 11 : 12, align: 'left', color: DK, bold: true }); if (!small) U.label(c, '（Majorana 質量）', Q + 8, mid + 8, { size: 12, align: 'left', color: DK }); }
        else U.label(c, '外へ出る →', (Q + R) / 2 + (w < 134 ? -9 : w < 150 ? -5 : small ? 0 : 10), mid, { size: small ? 11 : 12, color: CM, bold: true });
      }
      var xs = b[0] - 6 + (w + 20) * t; c.save(); c.globalAlpha *= 0.2; if (t < 1) all(); c.restore(); clipX(c, b[0] - 20, t >= 1 ? b[2] + 20 : xs, 2000, all);
      if (t > 0 && t < 1) { c.strokeStyle = K.sub; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xs, b[1] - 4); c.lineTo(xs, b[3] + 4); c.stroke(); c.setLineDash([]); }
    }

    S.canvas({
      aspect: 0.62, narrow: 1.12, maxHeight: 490,
      label: function () { var w = M.window(res()); return '上は 2 つの二重ベータ崩壊の図，下は 2 個の電子のエネルギーの和の分布（縦軸は対数）．' + (maj() ? 'ニュートリノを出さない崩壊の山は，この検出器では' + (w.seen ? '見える' : '埋もれて見えない') : 'ニュートリノを出さない崩壊は起こらない'); },
      draw: function (c, W, H) {
        var small = W < 480, half = W / 2, top = small ? 36 : 40, bot = small ? H * 0.42 : H * 0.44, fs = small ? 11.5 : 14;
        U.label(c, small ? '反ニュートリノを出す' : '反ニュートリノを 2 個出す崩壊（2νββ）', half / 2, 11, { size: fs, bold: true });
        U.label(c, small ? 'ニュートリノを出さない' : 'ニュートリノを出さない崩壊（0νββ）', half * 1.5, 11, { size: fs, bold: true, color: maj() ? K.ink : K.sub });
        U.label(c, '起こる（観測ずみ）', half / 2, 27, { size: small ? 11 : 12, color: K.good });
        U.label(c, maj() ? 'もし同じ粒子なら，起こる' : '別の粒子なら，起こらない', half * 1.5, 27, { size: W < 300 ? 10 : small ? 11 : 12, color: maj() ? K.ink : K.bad, bold: true });
        diagram(c, [small ? 6 : 40, top, half - (small ? 8 : 50), bot], false, sweep, small);
        c.save(); if (!maj()) c.globalAlpha = 0.28; diagram(c, [half + (small ? 8 : 50), top, W - (small ? 4 : 40), bot], true, maj() ? sweep : 1, small); c.restore();
        c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(half, 4); c.lineTo(half, bot + 4); c.stroke();
        U.arrow(c, small ? half - 30 : half - 34, bot + 14, small ? half + 32 : half + 40, bot + 14, { color: K.sub, width: 1.5, head: 8 }); U.label(c, '時間', small ? half - 46 : half - 52, bot + 14, { size: 11, color: K.sub });
        /* 2 個の電子のエネルギーの和 */
        var y0 = bot + (small ? 44 : 48), ax = U.axes(c, { box: [small ? 40 : 56, y0, W - (small ? 14 : 22), H - 44], x: [0, 1.14], y: [1, 1e7], ylog: true, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [1, 1e2, 1e4, 1e6], xlabel: small ? '2 個の電子のエネルギーの和 ÷ 全エネルギー *Q*' : '2 個の電子のエネルギーの和 ÷ *Q*（崩壊で出る全エネルギー）', ylabel: '個数（対数）' });
        var s = data(res()), tot = [], z = [], e = s.edges;
        s.two.forEach(function (n, i) { var a = Math.floor(n * load + 1e-9), b = maj() ? Math.floor(s.zero[i] * load + 1e-9) : 0; tot.push(a + b); z.push(b); });
        /* 棒の下端は 1 個より少し下．0 個は描かない */
        function bars(n, col, wmin) { c.fillStyle = col; n.forEach(function (v, i) { if (v < 1 || e[i] < 0) return; var a = ax.X(e[i]), w = Math.max(wmin, ax.X(e[i + 1]) - a), y = v < 1.5 ? ax.box[3] - 5 : ax.Y(v); c.fillRect((ax.X(e[i]) + ax.X(e[i + 1])) / 2 - w / 2, y, w, ax.box[3] - y); }); }
        c.save(); c.beginPath(); c.rect(ax.box[0], ax.box[1], ax.box[2] - ax.box[0], ax.box[3] - ax.box[1]); c.clip(); bars(tot, TEAL, 1); bars(z, RED, res() < 0.01 ? 4 : 1); c.restore();
        c.strokeStyle = RED; c.lineWidth = 1.2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(ax.X(1), y0 - 2); c.lineTo(ax.X(1), ax.box[3]); c.stroke(); c.setLineDash([]);
        U.label(c, '*Q*', ax.X(1), y0 - 11, { size: 13, bold: true, color: RED });
        U.label(c, small ? 'なだらかな分布（2νββ）' : '反ニュートリノにもエネルギーを分ける → なだらかな分布', ax.X(0.42), ax.box[3] - (small ? 14 : 18), { size: small ? 11 : 13, bold: true, color: '#fff', halo: false });
        if (maj() && load === 1) { var w = M.window(res()); U.label(c, w.seen ? '電子が全部もらう → 山' : '赤い山は埋もれる', ax.X(1) - 8, y0 + (W < 300 ? 6 : small ? 10 : 14), { size: small ? 11 : 13, bold: true, color: RED, align: 'right' }); }
      }
    });
    S.caption('線の矢印は粒子の流れを表す約束で，反粒子は時間と逆向きに描きます（' + U.html(NB + '_{e}') + ' は 2 個とも右へ出ていきます）．ニュートリノが自分の反粒子かどうかは，<b>まだ実験で決まっていません</b>．0<i>νββ</i> も見つかっていません．<b style="color:' + RED + '">赤</b>の個数（青緑の 100 万分の 1）は仮の値で，教育用の合成データです．');
    S.main('▶ 崩壊をためる', function () { go(); });
    S.choice({ id: 'nature', label: 'もしニュートリノが……', value: 'majorana', options: [{ value: 'dirac', label: '反粒子とは別の粒子', sub: 'Dirac 粒子' }, { value: 'majorana', label: '自分の反粒子と同じ', sub: 'Majorana 粒子' }], onChange: again });
    S.choice({ id: 'res', label: '検出器の材料（エネルギーのぼけ）', value: '0.0015', options: [{ value: '0.0015', label: '高純度 Ge', sub: 'ぼけ 0.15 %' }, { value: '0.03', label: '液体 Xe', sub: 'ぼけ 3 %' }, { value: '0.11', label: 'シンチレータ', sub: '液体，<span class="nb">ぼけ 11 %</span>' }], onChange: again });
    S.readout(function () {
      var w = M.window(res()), done = load === 1;
      return [{ label: '<i>Q</i> のまわりの赤（0<i>νββ</i>）', value: done ? (maj() ? '約 ' + Math.round(w.S) : '0') + ' 個' : '—', note: 'ぼけの幅の中で数えた平均の数' },
        { label: '同じ幅に漏れこむ青緑（2<i>νββ</i>）', value: done ? (w.B < 0.5 ? 'ほぼ 0 個' : '約 ' + (w.B > 1000 ? U.fmt(w.B, 2) : Math.round(w.B)) + ' 個') : '—', note: 'ぼけが大きいほど増えます' },
        { label: '赤い山は', value: !done ? '—' : !maj() ? '現れない' : w.seen ? '見える' : '埋もれて見えない', note: '崩壊 1 億個をためたとき' }];
    });
    S.reset(function () { sweep = 1; load = 1e-3; });
    function cond(n, r) { S.controls.nature.set(n); S.controls.res.set(r); }
    S.tries([
      { label: '自分の反粒子なら', look: '右上の図で，ニュートリノの線が外へ出ずにつながる所を見ます．次に下の図の <i>Q</i> の位置を見ます．', run: function (done) { cond('majorana', '0.0015'); go(done); },
        learned: '一方で出た反ニュートリノが，もう一方でニュートリノとして吸収されるので，外へは出ません．電子 2 個が全部のエネルギーをもらい，<i>Q</i> に鋭い山が立ちます．電子だけが 2 個増えるので，レプトン数が 2 増えます．' },
      { label: '反粒子とは別の粒子なら', look: '同じ検出器で，同じ数だけためます．<i>Q</i> の位置に何か現れるかを見ます．', run: function (done) { cond('dirac', '0.0015'); go(done); },
        learned: '反ニュートリノは必ず 2 個とも外へ出るので，なだらかな分布だけになります．<i>Q</i> の山が見つかれば，ニュートリノは自分の反粒子だと言えます．見つからないだけでは，別の粒子だとは言えません．' },
      { label: 'ぼけの大きい検出器だと', look: '自分の反粒子の場合のまま，エネルギーのぼけを 11 % にします．赤い山がどうなるかを見ます．', run: function (done) { cond('majorana', '0.11'); go(done); },
        learned: '青緑の端が <i>Q</i> まで広がり，赤い山は埋もれます．ぼけの小さい検出器の材料（高純度 Ge の単結晶など）が，この探索の決め手の 1 つです．' }
    ]);
  }

  EPPUI.boot({
    name: 'neutrino', title: '飛びながら種類が変わる — ニュートリノ', lead: 'ニュートリノが飛んでいるうちに別の種類に変わるわけと，「自分の反粒子か」を調べる実験を，絵で確かめます．',
    links: [{ href: '../ch14_neutrino_majorana.html#sec14-2', label: '本文 14.2 節' }, { href: '../ch14_neutrino_majorana.html#sec14-5', label: '本文 14.5 節' }, { href: '../ch14_neutrino_majorana.html#sec14-7', label: '本文 14.7 節' }],
    scenes: [
      { key: 'two', tab: '種類が入れ替わる', title: '飛んでいるうちに，種類が変わる？', lead: 'ある種類で生まれたニュートリノを，遠くの検出器まで飛ばします．中身は 2 つの波の重ね合わせで，波のずれが種類を変えます．', setup: setupTwo },
      { key: 'three', tab: '3 種類で見る', title: '消えたニュートリノは，どの種類になった？', lead: 'ミュー型で出発したニュートリノが，電子型・ミュー型・タウ型の間でどう移り変わるかを見ます．', setup: setupThree },
      { key: 'majorana', tab: '自分の反粒子か', title: 'ニュートリノは，自分の反粒子と同じ？', lead: '原子核が電子を 2 個出す崩壊を 1 億個ためて，エネルギーの端に山が立つかを見ます．答えはまだ分かっていません．', setup: setupMaj }
    ]
  });
})();
