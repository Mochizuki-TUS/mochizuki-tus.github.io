/* musr.ui.js — 場面の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_MUSR, K = U.color;
  var SPIN = K.rotation, POS = K.antiparticle, MU = '#b03a2e', SIDE = '#b5a57a';      /* スピンとその通り道は緑，磁場は青，μ⁺ は赤（図 16.3 と同じ）．陽電子は反粒子の色（琥珀） */

  function ball(c, x, y, r) { c.save(); c.fillStyle = '#fff'; c.strokeStyle = MU; c.lineWidth = 2.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.restore(); U.label(c, 'µ^{+}', x, y, { size: r > 11 ? 12 : 11, bold: true, halo: false }); }
  function line(c, a, col, w, dash, alpha) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); a.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.restore(); }

  /* =================================================================
     場面 1：陽電子はどちらへ多く出る？
     ================================================================= */
  function setupDecay(S) {
    var N = 2000, SEG = 24, SLOW = 6, seed = 25, list = [], shown = 0, fly = null;   /* fly：1 個ずつ見せている崩壊 {i, u} */
    function x0() { return S.get('emin') / M.EMAX; }
    function dirS() { return S.get('dir') === 'left' ? Math.PI : 0; }
    function sym() { return S.get('law') === 'sym'; }
    function make() { list = M.decays(N, U.rng(seed), sym()); }
    function counted() { var e = x0(); return list.slice(0, shown).filter(function (d) { return d.x >= e; }); }
    function sides(q) { var n = 0; q.forEach(function (d) { if (Math.cos(d.phi) > 0) n++; }); return [n, q.length - n]; }
    function run(done) {
      seed += 1; make(); shown = 0; fly = null;
      S.anim(5200, function (t) {
        var cut = 0.5, k = t / cut * SLOW;
        if (t < cut) { shown = Math.floor(k); fly = { i: shown, u: k - shown }; }
        else { shown = Math.round(SLOW + (N - SLOW) * Math.pow((t - cut) / (1 - cut), 1.6)); fly = null; }
      }, done);
    }
    function again() { fly = null; if (shown) { make(); shown = N; } }

    S.canvas({
      aspect: 0.66, narrow: 0.95, maxHeight: 460,
      label: function () { var s = sides(counted()); return 'ミュオンを囲むカウンタの輪．スピンは' + (dirS() ? '左' : '右') + '向き．スピンの側に ' + s[0] + ' 個，逆の側に ' + s[1] + ' 個の陽電子'; },
      draw: function (c, W, H) {
        var small = W < 480, cx = W / 2, cy = H / 2 + 4, R1 = Math.min(W / 2 - 8, H / 2 - 14), R0 = R1 * 0.56, A = dirS(), ref = N * M.kept(x0()) / SEG, unit = (R1 - R0) / (1.75 * N / SEG);
        function at(r, a) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
        /* カウンタと，数えた陽電子の棒 */
        var bins = [], i, q = counted(); for (i = 0; i < SEG; i++) bins.push(0);
        q.forEach(function (d) { bins[((Math.round(d.phi / (2 * Math.PI) * SEG) % SEG) + SEG) % SEG]++; });
        for (i = 0; i < SEG; i++) {
          var a = A + i * 2 * Math.PI / SEG, h = Math.PI / SEG * 0.86, r = Math.min(R1, R0 + 7 + bins[i] * unit);
          c.fillStyle = Math.cos(a - A) > 0.01 ? POS : Math.cos(a - A) < -0.01 ? '#7d8b98' : SIDE;
          c.beginPath(); c.arc(cx, cy, r, -a - h, -a + h); c.arc(cx, cy, R0 + 7, -a + h, -a - h, true); c.closePath(); if (bins[i]) c.fill();
          c.strokeStyle = K.particle; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R0 + 3, -a - h, -a + h); c.stroke();
        }
        /* どの向きにも同じ数なら（点線）と，計算（破線） */
        var circ = [], lim = [], aa = sym() ? 0 : M.aAbove(x0());
        for (i = 0; i <= 120; i++) { var p = i * Math.PI / 60; circ.push(at(R0 + 7 + ref * unit, p)); lim.push(at(R0 + 7 + ref * (1 + aa * Math.cos(p - A)) * unit, p)); }
        line(c, circ, K.sub, 1.6, U.dash.dotted);
        if (shown === N && !S.running()) line(c, lim, K.strong, 2, U.dash.dashed);
        /* はじめの数個は棒が短くて見えないので，当たった所に印を残す */
        if (fly) q.forEach(function (d) { var m = at(R0 + 12, A + d.phi); c.fillStyle = POS; c.beginPath(); c.arc(m[0], m[1], 4, 0, 7); c.fill(); });
        /* 飛んでいる陽電子 */
        if (fly && list[fly.i]) {
          var d = list[fly.i], u = U.clamp((fly.u - 0.25) / 0.6, 0, 1), b = A + d.phi, hit = d.x >= x0(), end = hit ? R0 : R0 * 0.72, z = at(16 + (end - 16) * u, b), o = at(16, b);
          if (u > 0) { line(c, [o, z], POS, 2.4); c.save(); c.fillStyle = '#fff'; c.strokeStyle = POS; c.lineWidth = 2.4; c.beginPath(); c.arc(z[0], z[1], 5, 0, 7); c.fill(); c.stroke(); c.restore(); }
          U.label(c, (fly.i + 1) + ' 個目' + (hit ? '' : '：エネルギーが低いので数えない'), 12, 16, { size: small ? 12 : 14, align: 'left', bold: true });
        } else if (S.running()) {
          list.slice(Math.max(0, shown - 14), shown).forEach(function (d) { if (d.x < x0()) return; line(c, [at(16, A + d.phi), at(R0, A + d.phi)], POS, 1.6, null, 0.45); });
          U.label(c, shown + ' 個目', 12, 16, { size: small ? 12 : 14, align: 'left', bold: true });
        } else if (!shown) { U.label(c, 'カウンタの輪', cx, cy + R0 * 0.72, { size: small ? 11 : 12.5, color: K.particle }); U.label(c, '点線：どの向きにも同じ数なら，棒はここまで伸びる', cx, cy + R0 + 7 + ref * unit + 14, { size: small ? 11 : 12.5, color: K.sub }); }
        /* ミュオンとスピン */
        var s0 = at(12, A), s1 = at(R0 * 0.8, A); U.arrow(c, s0[0], s0[1], s1[0], s1[1], { color: SPIN, width: 6, head: 18 });
        U.label(c, 'スピン **S**', (s0[0] + s1[0]) / 2, cy - (small ? 20 : 24), { size: small ? 12.5 : 15, bold: true, color: SPIN });
        ball(c, cx, cy, small ? 12 : 14);
      }
    });
    S.caption('<b style="color:' + POS + '">■</b> スピンの向きの側　<b style="color:#7d8b98">■</b> 逆の側　<b style="color:' + SIDE + '">■</b> ちょうど横（棒の長さ＝陽電子の数）．点線：どの向きにも同じ数なら．赤い破線：計算（数え終わると出ます）．教育用の合成データ．<br>左右に分けて数えた差（差 ÷ 合計）は，この平面の輪では <span style="white-space:nowrap">2<i>a</i>/π</span>，前後の半球を覆うカウンタなら <i>a</i>/2 です．');
    S.main('▶ ミュオンを崩壊させる', function () { run(); });
    S.choice({ id: 'dir', label: 'ミュオンのスピンの向き', value: 'left', options: [{ value: 'left', label: '← 左向き' }, { value: 'right', label: '右向き →' }], onChange: again });
    S.choice({ id: 'law', label: '自然のきまり', value: 'real', options: [{ value: 'real', label: '実際の自然', sub: 'パリティが破れている' }, { value: 'sym', label: 'もし左右が対称なら', sub: '実在しない世界' }], onChange: again });
    S.slider({ id: 'emin', label: '数える陽電子のエネルギー', min: 0, max: 50, step: 1, value: 0, format: function (v) { return v ? v + ' MeV 以上' : '全部'; }, onChange: again });
    S.readout(function () {
      var q = counted(), s = sides(q), none = !q.length;
      return [{ label: 'スピンの向きの側に出た数', value: none ? '—' : s[0] + ' 個', note: none ? 'まだ数えていません' : '2000 個のミュオンから' },
        { label: '逆の側に出た数', value: none ? '—' : s[1] + ' 個', note: none ? '' : '左右が対称なら，ほぼ同じ数になります' },
        { label: 'かたよりの強さ <i>a</i>（真正面で何割多いか．最大 1）', value: q.length < 50 ? '—' : U.mn(M.biasOf(q).toFixed(2)), note: q.length < 50 ? '' : '計算では ' + (sym() ? '0' : M.aAbove(x0()).toFixed(2)) }];
    });
    S.reset(function () { seed = 25; shown = 0; fly = null; list = []; });
    S.tries([
      { label: 'スピンを逆に向けると？', look: 'スピンを右向きにして 2000 個を崩壊させます．棒の長い側がどちらへ動くかを見ます．',
        run: function (done) { seed = 29; S.controls.dir.set('right'); S.controls.law.set('real'); S.controls.emin.set(0); run(done); },
        learned: function () { var s = sides(counted()); return '長い棒も右側へ移りました（スピンの側 ' + s[0] + ' 個，逆の側 ' + s[1] + ' 個）．陽電子はスピンの向きへ多く出るので，数を比べればスピンの向きが分かります．'; } },
      { label: 'エネルギーの高いものだけ数えると？', look: '40 MeV 以上の陽電子だけを数えます．左右の差と，数えた数の両方を見ます．',
        run: function (done) { seed = 29; S.controls.dir.set('left'); S.controls.law.set('real'); S.controls.emin.set(40); run(done); },
        learned: function () { var q = counted(); return 'かたよりは ' + M.biasOf(q).toFixed(2) + ' に強まりました．その代わり，数えられたのは 2000 個のうち ' + q.length + ' 個です．差をはっきりさせようとすると，数えられる数が減ります．'; } },
      { label: '左右が対称な世界なら？', look: 'パリティが保たれている，実在しない世界です．左右の数を比べます．',
        run: function (done) { seed = 29; S.controls.dir.set('left'); S.controls.law.set('sym'); S.controls.emin.set(0); run(done); },
        learned: function () { var s = sides(counted()); return 'スピンの側 ' + s[0] + ' 個，逆の側 ' + s[1] + ' 個で，違いは偶然のばらつきの範囲です．これではスピンの向きが読めません．μSR は，弱い力がパリティを破るおかげで使える道具です．'; } }
    ]);
  }

  /* =================================================================
     場面 2：スピンが回ると，計数はどう変わる？
     ================================================================= */
  function setupPrecess(S) {
    var S0 = [0, -1, 0], TOTAL = 200000, STAGES = 48, IN = 0.55, seed = 5, steps = [], step = -1, ex = [], show = null, view, got = null;
    /* step：steps の何段目まで数えたか（−1＝まだ）．show：1 個ずつ見せているミュオン {i, phase, u} */
    function sample() { var k = S.get('kind'); return k === 'para' ? { B: 0 } : k === 'sc' ? { B: 50, lam: S.get('lam') } : { B: S.get('field') }; }
    function vec(b) { return [0, 0, b]; }
    function data() { return step >= 0 ? steps[step] : null; }
    function full() { return step === STAGES - 1; }
    function prepare() { var r = U.rng(seed), s = sample(); steps = M.collect(s, TOTAL, STAGES, r); ex = M.examples(s, 3, r); got = null; }
    function measure() { var s = sample(); got = s.lam ? M.readLambda(steps[STAGES - 1], s.B) : M.readField(steps[STAGES - 1]); }
    function again() { sync(); show = null; if (step >= 0) { prepare(); step = STAGES - 1; measure(); } }
    function sync() { var k = S.get('kind'); S.controls.field.el.style.display = k === 'mag' ? '' : 'none'; S.controls.lam.el.style.display = k === 'sc' ? '' : 'none'; caption(); }
    function run(done, tEnd) {
      sync(); seed += 1; prepare(); step = -1; show = null;
      var dur = ex.map(function (e) { return IN + 0.25 + e.t * 1.6; }), sum = M.sum(dur), one = 0.66;       /* はじめの 3 個は 1 個ずつ，あとはまとめて */
      S.anim(9000, function (t) {
        if (t < one) {
          var x = t / one * sum, i = 0; while (i < 2 && x > dur[i]) { x -= dur[i]; i++; }
          step = -1; got = null;
          var e = ex[i];
          show = x < IN ? { i: i, ph: 'in', u: x / IN } : x < IN + e.t * 1.6 ? { i: i, ph: 'turn', u: (x - IN) / 1.6 } : { i: i, ph: 'out', u: U.clamp((x - IN - e.t * 1.6) / 0.22, 0, 1) };
          S.controls.t.set(show.ph === 'in' ? 0 : show.ph === 'turn' ? show.u : e.t);
        } else { show = null; S.controls.t.set(t === 1 ? tEnd || 0 : 0); step = Math.min(STAGES - 1, Math.floor((t - one) / (1 - one) * STAGES)); }
        if (t === 1) { step = STAGES - 1; measure(); }
      }, done);
    }
    function clock() { S.anim(9000, function (t) { S.controls.t.set(M.TMAX * t); }); }
    function rotWord() { return view.pitch >= 0 ? '時計回り' : '反時計回り'; }

    S.canvas({
      aspect: 0.7, narrow: 1.06, maxHeight: 480, minHeight: 360,
      label: function () { var s = sample(), A = M.asym(s, S.get('t')); return '上：試料の中のミュオンのスピン．' + (s.B ? '局所磁場は上向きで，スピンは磁場の矢印の先から見て時計回りに回る．' : '磁場がなく，スピンは左向きのまま．') + '下：非対称度のグラフ．いまの時刻 ' + S.get('t').toFixed(2) + ' µs の非対称度は ' + U.mn(A.toFixed(2)); },
      draw: function (c, W, H) { var top = Math.round(H * (W < 480 ? 0.55 : 0.56)); solid(c, W, top); graph(c, W, top, H); }
    });
    view = S.view3({ yaw: -20, pitch: 26, presets: [{ label: '斜め上', yaw: -20, pitch: 26 }, { label: '真上', yaw: 0, pitch: 88 }, { label: '下から', yaw: -20, pitch: -28 }] });

    function solid(c, W, H) {
      var small = W < 480, s = sample(), t = S.get('t'), P = function (p) { var q = view.project(p); return [q.x, q.y]; }, e = show && ex[show.i], run3 = !!show;
      var tip = null;
      view.place(W / 2, 22 + (H - 40) / 2, Math.min(W / (W < 310 ? 5.9 : 5.4), (H - 44) / 2.9));
      function poly(p, fill, edge, w, alpha) { c.save(); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); p.map(P).forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w || 1; c.stroke(); } c.restore(); }
      var A = M.asym(s, t), Y = 1.95, d = 0.72, Z0 = small ? 2.86 : 3.15, flash = show && show.ph === 'out' && show.u > 0.7 ? e.side : '';
      function plate(sg, name) { var y = sg * Y, F = name === 'F', hot = flash === name; poly([[-d, y, -d], [d, y, -d], [d, y, d], [-d, y, d]], hot ? '#ffd873' : '#dfe8ef', K.particle, 2, view.dir([0, y, 0])[2] > 1.1 ? 0.45 : 1); if (F) { var r = []; for (var i = 0; i < 24; i++) r.push([0.2 * Math.cos(i * Math.PI / 12), y, 0.2 * Math.sin(i * Math.PI / 12)]); poly(r, '#fff', K.particle, 1.2); } }
      function plateName(sg, name) {      /* 板の外側の上の角の，外寄りに置く */
        var o = P([0, 0, 0])[0], q = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], sg * Y, k[1]]); }), g = P([0, sg * Y, 0])[0] < o ? -1 : 1;
        q.sort(function (a, b) { return g * (b[0] - a[0]) || 0; }); var x = q[0][0], y = Math.min(q[0][1], q[1][1]);
        U.label(c, name, x + g * 4, Math.max(30, y - 12), { align: g < 0 ? 'right' : 'left', size: small ? 11.5 : 13, bold: true, color: K.particle });
      }
      /* 試料の箱 */
      var bx = 0.98, bz = 0.62, cs = []; [-1, 1].forEach(function (i) { [-1, 1].forEach(function (j) { [-1, 1].forEach(function (k) { cs.push([i * bx, j * bx, k * bz]); }); }); });
      function box(front) { var v = view.dir([1, 0, 0])[2], w = view.dir([0, 1, 0])[2], z = view.dir([0, 0, 1])[2];
        [[v, 0], [w, 1], [z, 2]].forEach(function (a) { [-1, 1].forEach(function (g) { var f = a[0] * g > 0; if (f !== front) return; var L = a[1], h = [bx, bx, bz], m = (L + 1) % 3, n = (L + 2) % 3, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (x) { var p = [0, 0, 0]; p[L] = g * h[L]; p[m] = x[0] * h[m]; p[n] = x[1] * h[n]; return p; }); poly(q, front ? 'rgba(214,230,241,.16)' : 'rgba(214,230,241,.62)', front ? 'rgba(26,82,118,.38)' : 'rgba(26,82,118,.25)', 1); }); }); }
      /* 奥の物から順に */
      var items = [];
      items.push({ depth: view.dir([0, -Y, 0])[2], draw: function () { plate(-1, 'F'); } }, { depth: view.dir([0, Y, 0])[2], draw: function () { plate(1, 'B'); } });
      items.push({ depth: 0, draw: inner });
      items.push({ depth: view.dir([0, -Y, 0])[2] + (view.dir([0, -1, 0])[2] > 0 ? 0.01 : -0.01), draw: function () { var a = P([0, -Z0, 0]), b = P([0, -Y - 0.34, 0]); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 14) U.arrow(c, a[0], a[1], b[0], b[1], { color: MU, width: 3, head: 12 }); } });
      if (show && show.ph === 'in') { var yb = U.lerp(-Z0, 0, show.u); items.push({ depth: yb > -1 ? 0.01 : view.dir([0, yb, 0])[2], draw: function () {      /* 飛んでくる μ⁺．スピンは進む向きと逆 */
        var a = P([0, -Z0, 0]), b = P([0, yb, 0]), q = P([0, yb - 0.6, 0]); line(c, [a, b], MU, 2); U.arrow(c, b[0], b[1], q[0], q[1], { color: SPIN, width: 5, head: 14 }); ball(c, b[0], b[1], small ? 9 : 11); } }); }
      U.sortByDepth(items).forEach(function (q) { q.draw(); });

      function inner() {
        box(false);
        var B = vec(s.B || 1), sn = M.sense(S0, vec(s.B)), R = 0.86, loop = null, o = P([0, 0, 0]);
        var spins = (run3 ? [e.B] : M.sites(s)).map(function (b) { return M.spin(S0, vec(b), t); });
        if (sn) {
          var ph = phaseFor(spins[Math.floor(spins.length / 2)], sn);
          loop = { view: view, center: [0, 0, 0], axis: [0, 0, 1], r: R, sense: sn, phase: ph, width: small ? 3.4 : 4, head: small ? 14 : 17, color: SPIN };
          U.rotArrow(c, Object.assign({ part: 'far' }, loop));
        }
        function field(a, b, head) { var p = P([0, 0, a]), q = P([0, 0, b]); if (head) U.arrow(c, p[0], p[1], q[0], q[1], { color: K.axial, width: 5, head: 16 }); else line(c, [p, q], K.axial, 5); }
        var up = view.project([0, 0, 1.3]), flat = Math.hypot(up.x - o[0], up.y - o[1]) < 24, zs = view.dir([0, 0, 1])[2] >= 0;
        if (s.B && !flat) { if (zs) field(-0.95, 0, false); else field(0, 1.3, true); }
        /* はじめの向き（薄い破線） */
        if (sn && t > 0.004 && !run3) { var g = P(S0.map(function (v) { return v * R; })); U.arrow(c, o[0], o[1], g[0], g[1], { color: SPIN, width: 2, head: 11, dash: [5, 4], alpha: 0.5 }); }
        U.sortByDepth(spins.map(function (v) { return { depth: view.dir(v)[2], v: v }; })).forEach(function (q) {
          if (show && show.ph === 'in') return;
          var p = P(q.v.map(function (x) { return x * R; })), many = spins.length > 1, L = Math.hypot(p[0] - o[0], p[1] - o[1]);
          if (L < 12) U.dirMark(c, o[0], o[1], q.depth > 0 ? 'out' : 'in', { r: 9, color: SPIN }); else U.arrow(c, o[0], o[1], p[0], p[1], { color: SPIN, width: many ? 2.6 : 6, head: Math.min(L * 0.7, many ? 12 : 18), alpha: many ? 0.8 : 1 });
        });
        if (s.B) { if (flat) U.dirMark(c, o[0], o[1], zs ? 'out' : 'in', { r: 10, color: K.axial }); else if (zs) field(0, 1.3, true); else field(-0.95, 0, false); }
        if (!flat && !(show && show.ph === 'in')) ball(c, o[0], o[1], small ? 9 : 11);
        if (loop) U.rotArrow(c, Object.assign({ part: 'near' }, loop));
        box(true);
        if (spins.length === 1 && !(show && show.ph !== 'turn')) { var m = tip = P(spins[0].map(function (x) { return x * R; })), ml = Math.hypot(m[0] - o[0], m[1] - o[1]) || 1, mo = small ? 11 : 13; U.label(c, '**S**', m[0] + mo * (m[0] - o[0]) / ml, m[1] + mo * (m[1] - o[1]) / ml, { size: small ? 13 : 16, bold: true, color: SPIN }); }
        /* 陽電子：いまの向きで出やすい側を，矢印の本数で（合わせて 6 本） */
        if (!run3 && !S.running()) { var nF = Math.round(3 + 4 * A); [[-1, nF], [1, 6 - nF]].forEach(function (q) { for (var i = 0; i < q[1]; i++) { var z = ((q[1] - 1) / 2 - i) * 0.25 * view.scale, a = P([0, q[0] * (small ? 1.2 : 1.12), 0]), b = P([0, q[0] * (Y - 0.36), 0]); U.arrow(c, a[0], a[1] - z * 0.8, b[0], b[1] - z * 1.3, { color: POS, width: 2, head: 9 }); } }); }
        if (show && show.ph === 'out') { var w = e.side === 'F' ? -1 : 1, z0 = P([0, 0, 0]), z1 = P([0, w * Y * show.u, 0.3 * show.u]); line(c, [z0, z1], POS, 3); c.save(); c.fillStyle = '#fff'; c.strokeStyle = POS; c.lineWidth = 2.4; c.beginPath(); c.arc(z1[0], z1[1], 5, 0, 7); c.fill(); c.stroke(); c.restore(); }
        if (s.B) { if (flat) U.label(c, zs ? '**B**（こちら向き）' : '**B**（奥向き）', o[0], o[1] + (P(spins[0])[1] <= o[1] ? 24 : -24), { size: small ? 11.5 : 13, bold: true, color: K.axial }); else U.label(c, '局所磁場 **B**', up.x + 14, up.y + (zs ? 4 : 0), { align: 'left', size: small ? 12 : 14, bold: true, color: K.axial }); }
      }
      /* 弧の矢じりを，スピンの矢印の前後 30° に置く（矢印どうしが重ならない） */
      function phaseFor(v, sn) { var a = view.dir([0, 0, 1]), u = [-a[2] * a[0], -a[2] * a[1], 1 - a[2] * a[2]], n = Math.hypot(u[0], u[1], u[2]); if (n < 1e-6) return 0; u = u.map(function (x) { return x / n; }); var w = M.cross(a, u), p = view.dir(v); return sn * (Math.atan2(M.dot(p, w), M.dot(p, u)) + Math.PI / 6); }

      if (!run3 && !S.running()) { var lp = P([0, 1.36, 0]); var lx = lp[0], up = 3;
        /* 後方 B の板に触れないよう，板の内側の縁までに収める．高さは，矢印がいちばん多いとき（4 本）の上に固定 */
        var edges = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], Y, k[1]])[0]; }), hw = U.textWidth(c, '陽電子 *e*^{+}', small ? 11 : 12.5, true) / 2 + (small ? 5 : 8), far = small ? 1e9 : 30;
        lx = lp[0] > P([0, 0, 0])[0] ? Math.max(lx - far, Math.min(lx, Math.min.apply(null, edges) - hw)) : Math.min(lx + far, Math.max(lx, Math.max.apply(null, edges) + hw));
        /* 狭い画面：スピンの先（名札 S）が右上のとき，名札を矢印の下へ．真上からの視点では，板の名札をよけるため，S が右下のとき以外は下へ */
        var mid = P([0, 0, 0]), side = tip && (tip[0] - mid[0]) * (lp[0] - mid[0]) > 0, low = W < 340 && view.pitch >= 0 && (side ? tip[1] < mid[1] + (view.pitch > 55 ? 10 : 0) : view.pitch > 55);
        U.label(c, '陽電子 *e*^{+}', lx, lp[1] - (small && view.pitch < 0 || low ? -1 : 1) * (up * 0.17 * view.scale + 12), { size: small ? 11 : 12.5, bold: true, color: '#8a5f00' }); }
      (function () {      /* ビームの名札：F の板の外側，矢印の下 */
        var a = P([0, -Z0, 0]), xs = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], -Y, k[1]])[0]; }), g = a[0] < P([0, 0, 0])[0] ? -1 : 1, x = g < 0 ? Math.min.apply(null, xs) - 6 : Math.max.apply(null, xs) + 6, o = { align: g < 0 ? 'right' : 'left', size: small ? 11 : 12.5, bold: true, color: MU };
        var dy = view.pitch > 55 || view.pitch < -55 ? -1 : 1;      /* 真上から見るときは，板の名札と重ならないよう矢印の上に */
        if (small) { U.label(c, 'µ^{+} の', x, a[1] + (dy > 0 ? 15 : -28), o); U.label(c, 'ビーム', x, a[1] + (dy > 0 ? 29 : -14), o); } else U.label(c, 'µ^{+} のビーム', x, a[1] + 18 * dy, o);
      })();
      plateName(-1, '前方 F'); plateName(1, '後方 B');
      var head = '';
      if (show) head = (show.i + 1) + ' 個目：' + (show.ph === 'in' ? 'F の穴を通って，試料に止まる' : show.ph === 'turn' ? (s.B ? 'スピンが回る' : 'スピンは動かない') : '崩壊．陽電子は' + (e.side === 'F' ? '前方 F' : '後方 B') + ' へ');
      else if (S.running() && !full() && step >= 0) head = 'どんどん数える：ミュオン ' + steps[step].n.toLocaleString('en-US') + ' 個';
      else head = A > 0.08 ? 'スピンは前方の側：陽電子は F に多い' : A < -0.08 ? 'スピンは後方の側：陽電子は B に多い' : s.lam && Math.abs(M.P(s, t)) < 0.35 && t > 0.3 ? 'スピンの足並みが乱れた：F と B はほぼ同じ数' : 'スピンは F にも B にも寄らない：ほぼ同じ数';
      U.label(c, head, W / 2, 11, { size: small ? 12 : 14, bold: true });
      var foot = !s.B ? '磁場がないので，スピンは左を向いたまま' : view.pitch >= 0 ? (s.lam ? (small ? '9 か所の重ね描き：**B** の先（上）から見て時計回り' : '場所の違う 9 個を重ねた絵．どれも磁場 **B** の先（上）から見て時計回り') : '磁場 **B** の先（上）から見て時計回り') : small ? '下から見ると反時計回り（**B** の先からは時計回り）' : '下から見ているので反時計回りに見える（**B** の先から見れば時計回り）';
      U.label(c, foot, W / 2, H - 6, { size: small ? 12 : 14, bold: true, color: SPIN });
    }

    function graph(c, W, top, H) {
      var small = W < 480, s = sample(), t = S.get('t'), raw = S.get('plot') === 'raw', d = data(), i, ts = [], ys = [], yF = [], yB = [];
      var box = [small ? 46 : 60, top + 32, W - 14, H - 40], hi = 0;
      if (raw) { hi = M.expect(s, d ? d.n : TOTAL, 0); hi = Math.max(20, 1.25 * Math.max(hi[0] + hi[1], 0) * 0.62); }
      var ax = U.axes(c, { box: box, x: [0, M.TMAX], y: raw ? [0, hi] : [-0.4, 0.4], xticks: [0, 0.5, 1, 1.5, 2], yticks: raw ? null : [-0.25, 0, 0.25], xlabel: 'ミュオンが止まってからの時間 *t*（µs）', ylabel: raw ? '25 ns ごとの陽電子の数' : small ? '非対称度 *A*' : '非対称度 *A* ＝（F − B）/（F + B）' });
      if (!raw) { ax.hline(0, { color: K.faint, width: 1 }); U.label(c, '0 より上：F に多い　下：B に多い', box[2], box[1] - 13, { size: small ? 11 : 12, align: 'right', color: K.sub }); }
      if (d && raw) {
        for (i = 0; i < M.NBIN; i++) { ts.push(M.binTime(i)); yF.push(d.F[i]); yB.push(d.B[i]); }
        ax.line(ts, yF, { color: K.particle, width: 2.4 }); ax.line(ts, yB, { color: K.polar, width: 2, dash: [5, 3] });
        U.label(c, W < 310 ? '実線：F　破線：B' : '実線：前方 F　破線：後方 B', box[2], box[1] - 13, { size: small ? 11 : 12.5, align: 'right', color: K.ink });
      } else if (d) {
        c.save(); c.beginPath(); c.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.clip();
        M.ratio(d).forEach(function (p) { if (!p) return; var x = ax.X(p.t); c.strokeStyle = 'rgba(85,60,139,.38)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, ax.Y(p.a - p.e)); c.lineTo(x, ax.Y(p.a + p.e)); c.stroke(); c.fillStyle = K.weak; c.beginPath(); c.arc(x, ax.Y(p.a), small ? 1.9 : 2.6, 0, 7); c.fill(); });
        c.restore();
        if (full() && !S.running()) { for (i = 0; i <= 400; i++) { ts.push(i * M.TMAX / 400); ys.push(M.asym(s, ts[i])); } ax.line(ts, ys, { color: K.strong, width: 1.6 }); }
      } else U.label(c, show ? '1 個だけでは，まだ何も見えない' : '数えた結果が，ここにたまります', (box[0] + box[2]) / 2, (box[1] + box[3]) / 2 - 12, { size: small ? 12 : 13.5, color: K.sub });
      /* いまの時刻 */
      if (!show) { ax.vline(t, { color: SPIN, width: 1.8, dash: [4, 3] }); if (full() && !raw) ax.point(t, M.asym(s, t), { color: SPIN, r: 5.5 }); }
    }

    function caption() {
      S.caption('緑：スピン <b><i>S</i></b> とその回る道（太い実線が手前，細い破線が奥）．赤：µ<sup>+</sup> のビーム．前方 F の穴を通って試料に入ります．琥珀色の矢印の本数：陽電子の出やすさの目安．下の縦の破線：上の絵の時刻．模式図（大きさは誇張，時間は引きのばし）．教育用の合成データ．<br>非対称度のはじめの値 0.25 は，実際の装置（0.20〜0.30）に合わせた仮定です．' +
        (S.get('kind') === 'sc' ? '磁場のばらつきは正規分布（左右対称）と仮定しています（実際の形は図16.3(c)）．' : ''));
    }
    S.main('▶ ミュオンを打ち込む', function () { run(); });
    S.choice({ id: 'kind', label: '試料', value: 'mag', options: [
      { value: 'para', label: '磁場なし', sub: '常磁性体', icon: ico('para') }, { value: 'mag', label: '磁性体', sub: '内部磁場がそろう', icon: ico('mag') }, { value: 'sc', label: '超伝導体', sub: '磁場が場所ごとに違う', icon: ico('sc') }],
      onChange: function () { S.controls.t.set(0); again(); } });
    function ico(k) { return U.svg.html(60, 28, function (g) { for (var i = 0; i < 4; i++) { var x = 9 + 14 * i, h = k === 'sc' ? [10, 5, 10, 5][i] : 9; if (k === 'para') U.svg.el(g, 'circle', { cx: x, cy: 14, r: 3, fill: K.ghost }); else U.svg.arrow(g, x, 14 + h, x, 14 - h, { color: K.axial, width: 2, head: 7 }); } }); }
    S.slider({ id: 'field', label: '試料の中の磁場 <i>B</i>', min: 5, max: 50, step: 1, value: 20, format: function (v) { return v + ' mT'; }, onChange: again });
    S.slider({ id: 'lam', label: '磁場の侵入長 <i>λ</i>', min: 150, max: 400, step: 10, value: 200, format: function (v) { return v + ' nm'; }, onChange: again });
    S.slider({ id: 't', label: '止まってからの時間 <i>t</i>', min: 0, max: M.TMAX, step: 0.01, value: 0, format: function (v) { return v.toFixed(2) + ' µs'; } });
    S.choice({ id: 'plot', label: 'グラフに出すもの', value: 'asym', options: [{ value: 'asym', label: '前後の差（非対称度）' }, { value: 'raw', label: '前後の数そのまま' }] });
    S.button('▶ 時間を進めてスピンを回す', clock);
    S.readout(function () {
      var s = sample(), t = S.get('t'), f = M.freq(s.B), A = M.asym(s, t);
      return [{ label: 'スピンの回る速さ', value: s.B ? '1 µs に ' + f.toFixed(1) + ' 回' : '回らない', note: s.B ? (s.lam ? '平均の磁場 50 mT のとき．' : '') + '1 周 ' + Math.round(1000 / f) + ' ns' : '磁場がないため' },
        { label: s.lam ? 'データから読み取った侵入長' : 'データから読み取った磁場', value: got == null ? '—' : s.lam ? '約 ' + got + ' nm' : got < 1 ? 'ほぼ 0' : '約 ' + got.toFixed(1) + ' mT', note: got == null ? 'まだ数えていません' : s.lam ? '波の消える速さから' : s.B ? '波の間隔から' : '波が見えない' },
        { label: 'いまの時刻の非対称度 <i>A</i>', value: (A > 0.005 ? '+' : '') + U.mn(Math.abs(A) < 0.005 ? '0.00' : A.toFixed(2)), note: A > 0.08 ? '前方 F に多い' : A < -0.08 ? '後方 B に多い' : 'F と B がほぼ同じ' }];
    });
    S.reset(function () { seed = 5; step = -1; show = null; got = null; sync(); });
    function cond(kind, o) { seed = 5; S.controls.kind.set(kind); S.controls.plot.set('asym'); view.home(); Object.keys(o || {}).forEach(function (k) { S.controls[k].set(o[k]); }); }
    S.tries([
      { label: '磁場のない試料なら？', look: 'スピンを回すものがありません．下のグラフに波が出るかを見ます．',
        run: function (done) { cond('para'); run(done); },
        learned: '波は出ず，<i>A</i> は +0.25 のあたりに並びました．スピンが左を向いたままだからです．試料を冷やして，磁場をかけないのに波が現れたら，磁気秩序ができたしるしです．' },
      { label: '磁場を 2 倍にすると？', look: '内部磁場を 20 mT から 40 mT にします．波の間隔に注目します．',
        run: function (done) { cond('mag', { field: 40 }); run(done); },
        learned: function () { return 'スピンは 1 µs に ' + M.freq(40).toFixed(1) + ' 回と 2 倍の速さで回り，波の間隔は半分になりました．波の間隔から読み取った磁場は約 ' + got.toFixed(1) + ' mT です．'; } },
      { label: '超伝導体では？', look: '磁束の渦が並び，場所ごとに磁場が違います．緑の矢印のばらけ方と，波の消え方を見ます．',
        run: function (done) { cond('sc', { lam: 200 }); run(done, 0.8); },
        learned: function () { return '止まった場所ごとに回る速さが違うので，足並みが乱れて波が消えていきます．消える速さから，侵入長は約 ' + got + ' nm と読み取れました（はじめに決めた値は 200 nm）．'; } }
    ]);
    sync();
  }

  EPPUI.boot({
    name: 'musr', title: 'ミュオンで材料の中の磁場を見る（μSR）', lead: 'スピンをそろえたミュオンを試料に打ち込み，崩壊で出る陽電子を数えて，中の磁場を知る方法を絵で確かめます．',
    links: [{ href: '../ch16_materials.html#sec16-4', label: '本文 16.4 節' }, { href: '../ch12_weak.html#sec12-2', label: '本文 12.2 節' }],
    scenes: [
      { key: 'decay', tab: '陽電子を数える', title: '陽電子は，どちらへ多く出る？', lead: 'スピンの向きをそろえたミュオン（<i>μ</i><sup>+</sup>）が崩壊して，陽電子を 1 個出します．まわりを囲むカウンタで，出た向きを数えます．', setup: setupDecay },
      { key: 'precess', tab: '磁場を読み取る', title: 'スピンが回ると，前と後ろの数はどう変わる？', lead: 'ミュオンを試料の中に止めます．中に磁場があるとスピンが回り，陽電子の多く出る側が，前方 F と後方 B の間で入れ替わります．', setup: setupPrecess }
    ]
  });
})();
