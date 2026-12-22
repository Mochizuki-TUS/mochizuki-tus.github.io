/* musr.ui.js — drawing, controls, and motion of the scenes */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_MUSR, K = U.color;
  var SPIN = K.rotation, POS = K.antiparticle, MU = '#b03a2e', SIDE = '#b5a57a';      /* spin and its path green, field blue, μ⁺ red (as in Figure 16.3); positrons in the antiparticle color (amber) */

  function fit(c, W, size, bold, list) { for (var i = 0; i < list.length - 1; i++) if (U.textWidth(c, list[i], size, bold) <= W - 8) return list[i]; return list[list.length - 1]; }      /* the first wording that fits the canvas */
  function ball(c, x, y, r) { c.save(); c.fillStyle = '#fff'; c.strokeStyle = MU; c.lineWidth = 2.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.restore(); U.label(c, 'µ^{+}', x, y, { size: r > 11 ? 12 : 11, bold: true, halo: false }); }
  function line(c, a, col, w, dash, alpha) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); a.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.restore(); }

  /* =================================================================
     Scene 1: decay
     ================================================================= */
  function setupDecay(S) {
    var N = 2000, SEG = 24, SLOW = 6, seed = 25, list = [], shown = 0, fly = null;   /* fly: the decay being shown singly {i, u} */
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
      label: function () { var s = sides(counted()); return 'Ring of counters around a muon. The spin points ' + (dirS() ? 'left' : 'right') + '. Positrons on the spin side: ' + s[0] + '; on the opposite side: ' + s[1]; },
      draw: function (c, W, H) {
        var small = W < 480, cx = W / 2, cy = H / 2 + 4, R1 = Math.min(W / 2 - 8, H / 2 - 14), R0 = R1 * 0.56, A = dirS(), ref = N * M.kept(x0()) / SEG, unit = (R1 - R0) / (1.75 * N / SEG);
        function at(r, a) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
        /* counters and bars of counted positrons */
        var bins = [], i, q = counted(); for (i = 0; i < SEG; i++) bins.push(0);
        q.forEach(function (d) { bins[((Math.round(d.phi / (2 * Math.PI) * SEG) % SEG) + SEG) % SEG]++; });
        for (i = 0; i < SEG; i++) {
          var a = A + i * 2 * Math.PI / SEG, h = Math.PI / SEG * 0.86, r = Math.min(R1, R0 + 7 + bins[i] * unit);
          c.fillStyle = Math.cos(a - A) > 0.01 ? POS : Math.cos(a - A) < -0.01 ? '#7d8b98' : SIDE;
          c.beginPath(); c.arc(cx, cy, r, -a - h, -a + h); c.arc(cx, cy, R0 + 7, -a + h, -a - h, true); c.closePath(); if (bins[i]) c.fill();
          c.strokeStyle = K.particle; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R0 + 3, -a - h, -a + h); c.stroke();
        }
        /* equal counts in every direction (dotted) and calculation (dashed) */
        var circ = [], lim = [], aa = sym() ? 0 : M.aAbove(x0());
        for (i = 0; i <= 120; i++) { var p = i * Math.PI / 60; circ.push(at(R0 + 7 + ref * unit, p)); lim.push(at(R0 + 7 + ref * (1 + aa * Math.cos(p - A)) * unit, p)); }
        line(c, circ, K.sub, 1.6, U.dash.dotted);
        if (shown === N && !S.running()) line(c, lim, K.strong, 2, U.dash.dashed);
        /* the first few bars are too short to see, so mark the hits */
        if (fly) q.forEach(function (d) { var m = at(R0 + 12, A + d.phi); c.fillStyle = POS; c.beginPath(); c.arc(m[0], m[1], 4, 0, 7); c.fill(); });
        /* positron in flight */
        if (fly && list[fly.i]) {
          var d = list[fly.i], u = U.clamp((fly.u - 0.25) / 0.6, 0, 1), b = A + d.phi, hit = d.x >= x0(), end = hit ? R0 : R0 * 0.72, z = at(16 + (end - 16) * u, b), o = at(16, b);
          if (u > 0) { line(c, [o, z], POS, 2.4); c.save(); c.fillStyle = '#fff'; c.strokeStyle = POS; c.lineWidth = 2.4; c.beginPath(); c.arc(z[0], z[1], 5, 0, 7); c.fill(); c.stroke(); c.restore(); }
          U.label(c, 'Decay ' + (fly.i + 1) + (hit ? '' : ': positron energy too low, not counted'), 12, 16, { size: small ? 12 : 14, align: 'left', bold: true });
        } else if (S.running()) {
          list.slice(Math.max(0, shown - 14), shown).forEach(function (d) { if (d.x < x0()) return; line(c, [at(16, A + d.phi), at(R0, A + d.phi)], POS, 1.6, null, 0.45); });
          U.label(c, 'Decay ' + shown, 12, 16, { size: small ? 12 : 14, align: 'left', bold: true });
        } else if (!shown) { U.label(c, W < 310 ? 'Counters' : 'Ring of counters', cx, cy + R0 * 0.72, { size: small ? 11 : 12.5, color: K.particle }); U.label(c, small ? fit(c, W, 11, false, ['Dotted: bars if every direction got the same count', 'Dotted: same count in every direction']) : 'Dotted line: the bars would reach here if every direction got the same count', cx, cy + R0 + 7 + ref * unit + 14, { size: small ? 11 : 12.5, color: K.sub }); }
        /* muon and spin */
        var s0 = at(12, A), s1 = at(R0 * 0.8, A); U.arrow(c, s0[0], s0[1], s1[0], s1[1], { color: SPIN, width: 6, head: 18 });
        U.label(c, 'Spin **S**', (s0[0] + s1[0]) / 2, cy - (small ? 20 : 24), { size: small ? 12.5 : 15, bold: true, color: SPIN });
        ball(c, cx, cy, small ? 12 : 14);
      }
    });
    S.caption('<b style="color:' + POS + '">■</b> Spin side&nbsp; <b style="color:#7d8b98">■</b> Opposite side&nbsp; <b style="color:' + SIDE + '">■</b> Exactly sideways (bar length = number of positrons). Dotted line: the same count in every direction. Red dashed line: calculation (shown after counting ends). Synthetic data for teaching purposes.<br>If the counts are split into left and right halves, the difference (difference ÷ total) is <span style="white-space:nowrap">2<i>a</i>/π</span> for this flat ring, and <i>a</i>/2 for counters that cover the forward and backward hemispheres.');
    S.main('▶ Let the muons decay', function () { run(); });
    S.choice({ id: 'dir', label: 'Direction of the muon spin', value: 'left', options: [{ value: 'left', label: '← Left' }, { value: 'right', label: 'Right →' }], onChange: again });
    S.choice({ id: 'law', label: 'Law of nature', value: 'real', options: [{ value: 'real', label: 'Real nature', sub: 'parity is violated' }, { value: 'sym', label: 'If left and right were equivalent', sub: 'not a real world' }], onChange: again });
    S.slider({ id: 'emin', label: 'Energy of the positrons counted', min: 0, max: 50, step: 1, value: 0, format: function (v) { return v ? v + ' MeV or more' : 'all'; }, onChange: again });
    S.readout(function () {
      var q = counted(), s = sides(q), none = !q.length;
      return [{ label: 'Positrons on the spin side', value: none ? '—' : String(s[0]), note: none ? 'no counts yet' : 'from 2000 muons' },
        { label: 'Positrons on the opposite side', value: none ? '—' : String(s[1]), note: none ? '' : 'nearly the same number if left and right were equivalent' },
        { label: 'Strength of the bias <i>a</i> (fraction by which the count straight ahead is larger; maximum 1)', value: q.length < 50 ? '—' : U.mn(M.biasOf(q).toFixed(2)), note: q.length < 50 ? '' : 'calculated: ' + (sym() ? '0' : M.aAbove(x0()).toFixed(2)) }];
    });
    S.reset(function () { seed = 25; shown = 0; fly = null; list = []; });
    S.tries([
      { label: 'What if the spin points the other way?', look: 'The spin points right, and 2000 muons decay. See which way the side with long bars moves.',
        run: function (done) { seed = 29; S.controls.dir.set('right'); S.controls.law.set('real'); S.controls.emin.set(0); run(done); },
        learned: function () { var s = sides(counted()); return 'The long bars moved to the right too (spin side: ' + s[0] + ', opposite side: ' + s[1] + '). More positrons come out along the spin, so comparing the counts tells you the spin direction.'; } },
      { label: 'What if we count only the high-energy ones?', look: 'Only positrons of 40 MeV or more are counted. Look at both the left–right difference and the number counted.',
        run: function (done) { seed = 29; S.controls.dir.set('left'); S.controls.law.set('real'); S.controls.emin.set(40); run(done); },
        learned: function () { var q = counted(); return 'The bias grew to ' + M.biasOf(q).toFixed(2) + '. In exchange, only ' + q.length + ' of the 2000 positrons were counted. Making the difference clearer leaves fewer counts.'; } },
      { label: 'What if left and right were equivalent?', look: 'This is a world that does not exist, in which parity is conserved. Compare the counts on the left and right.',
        run: function (done) { seed = 29; S.controls.dir.set('left'); S.controls.law.set('sym'); S.controls.emin.set(0); run(done); },
        learned: function () { var s = sides(counted()); return 'Spin side: ' + s[0] + ', opposite side: ' + s[1] + '. The difference is within random scatter, so the spin direction cannot be read. μSR works as a tool because the weak force violates parity.'; } }
    ]);
  }

  /* =================================================================
     Scene 2: precession
     ================================================================= */
  function setupPrecess(S) {
    var S0 = [0, -1, 0], TOTAL = 200000, STAGES = 48, IN = 0.55, seed = 5, steps = [], step = -1, ex = [], show = null, view, got = null;
    /* step: how many stages of steps have been counted (−1 = none). show: the muon being shown singly {i, phase, u} */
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
      var dur = ex.map(function (e) { return IN + 0.25 + e.t * 1.6; }), sum = M.sum(dur), one = 0.66;       /* the first three one at a time, the rest together */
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

    S.canvas({
      aspect: 0.7, narrow: 1.06, maxHeight: 480, minHeight: 360,
      label: function () { var s = sample(), A = M.asym(s, S.get('t')); return 'Top: the spin of a muon in the sample. ' + (s.B ? 'The local magnetic field points up, and the spin rotates clockwise viewed from the tip of the field arrow. ' : 'There is no field, and the spin keeps pointing left. ') + 'Bottom: graph of the asymmetry. At the current time, ' + S.get('t').toFixed(2) + ' µs, the asymmetry is ' + U.mn(A.toFixed(2)); },
      draw: function (c, W, H) { var top = Math.round(H * (W < 480 ? 0.55 : 0.56)); solid(c, W, top); graph(c, W, top, H); }
    });
    view = S.view3({ yaw: -20, pitch: 26, presets: [{ label: 'Oblique', yaw: -20, pitch: 26 }, { label: 'Top', yaw: 0, pitch: 88 }, { label: 'Below', yaw: -20, pitch: -28 }] });

    function solid(c, W, H) {
      var small = W < 480, s = sample(), t = S.get('t'), P = function (p) { var q = view.project(p); return [q.x, q.y]; }, e = show && ex[show.i], run3 = !!show;
      var tip = null;
      view.place(W / 2, 22 + (H - 40) / 2, Math.min(W / (W < 310 ? 5.9 : 5.4), (H - 44) / 2.9));
      function poly(p, fill, edge, w, alpha) { c.save(); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); p.map(P).forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w || 1; c.stroke(); } c.restore(); }
      var A = M.asym(s, t), Y = 1.95, d = 0.72, Z0 = small ? 2.86 : 3.15, flash = show && show.ph === 'out' && show.u > 0.7 ? e.side : '';
      function plate(sg, name) { var y = sg * Y, F = name === 'F', hot = flash === name; poly([[-d, y, -d], [d, y, -d], [d, y, d], [-d, y, d]], hot ? '#ffd873' : '#dfe8ef', K.particle, 2, view.dir([0, y, 0])[2] > 1.1 ? 0.45 : 1); if (F) { var r = []; for (var i = 0; i < 24; i++) r.push([0.2 * Math.cos(i * Math.PI / 12), y, 0.2 * Math.sin(i * Math.PI / 12)]); poly(r, '#fff', K.particle, 1.2); } }
      function plateName(sg, name) {      /* at the outer top corner of the plate; on a narrow screen above the plate, kept inside the canvas */
        var o = P([0, 0, 0])[0], q = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], sg * Y, k[1]]); }), g = P([0, sg * Y, 0])[0] < o ? -1 : 1;
        q.sort(function (a, b) { return g * (b[0] - a[0]) || 0; }); var x = q[0][0], y = Math.min(q[0][1], q[1][1]);
        var lx = x + g * 4, ly = Math.max(30, y - 12);
        if (small) { var nw = U.textWidth(c, name, 11.5, true) + 4; lx = g < 0 ? Math.max(lx, nw) : Math.min(lx, W - nw); ly = Math.max(26, Math.min.apply(null, q.map(function (k) { return k[1]; })) - 10); }
        U.label(c, name, lx, ly, { align: g < 0 ? 'right' : 'left', size: small ? 11.5 : 13, bold: true, color: K.particle });
      }
      /* sample box */
      var bx = 0.98, bz = 0.62, cs = []; [-1, 1].forEach(function (i) { [-1, 1].forEach(function (j) { [-1, 1].forEach(function (k) { cs.push([i * bx, j * bx, k * bz]); }); }); });
      function box(front) { var v = view.dir([1, 0, 0])[2], w = view.dir([0, 1, 0])[2], z = view.dir([0, 0, 1])[2];
        [[v, 0], [w, 1], [z, 2]].forEach(function (a) { [-1, 1].forEach(function (g) { var f = a[0] * g > 0; if (f !== front) return; var L = a[1], h = [bx, bx, bz], m = (L + 1) % 3, n = (L + 2) % 3, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (x) { var p = [0, 0, 0]; p[L] = g * h[L]; p[m] = x[0] * h[m]; p[n] = x[1] * h[n]; return p; }); poly(q, front ? 'rgba(214,230,241,.16)' : 'rgba(214,230,241,.62)', front ? 'rgba(26,82,118,.38)' : 'rgba(26,82,118,.25)', 1); }); }); }
      /* from back to front */
      var items = [];
      items.push({ depth: view.dir([0, -Y, 0])[2], draw: function () { plate(-1, 'F'); } }, { depth: view.dir([0, Y, 0])[2], draw: function () { plate(1, 'B'); } });
      items.push({ depth: 0, draw: inner });
      items.push({ depth: view.dir([0, -Y, 0])[2] + (view.dir([0, -1, 0])[2] > 0 ? 0.01 : -0.01), draw: function () { var a = P([0, -Z0, 0]), b = P([0, -Y - 0.34, 0]); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 14) U.arrow(c, a[0], a[1], b[0], b[1], { color: MU, width: 3, head: 12 }); } });
      if (show && show.ph === 'in') { var yb = U.lerp(-Z0, 0, show.u); items.push({ depth: yb > -1 ? 0.01 : view.dir([0, yb, 0])[2], draw: function () {      /* incoming μ⁺; its spin is opposite to its motion */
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
        /* initial direction (thin dashed) */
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
        /* positrons: the number of arrows shows the likelier side (six in all) */
        if (!run3 && !S.running()) { var nF = Math.round(3 + 4 * A); [[-1, nF], [1, 6 - nF]].forEach(function (q) { for (var i = 0; i < q[1]; i++) { var z = ((q[1] - 1) / 2 - i) * 0.25 * view.scale, a = P([0, q[0] * (small ? 1.2 : 1.12), 0]), b = P([0, q[0] * (Y - 0.36), 0]); U.arrow(c, a[0], a[1] - z * 0.8, b[0], b[1] - z * 1.3, { color: POS, width: 2, head: 9 }); } }); }
        if (show && show.ph === 'out') { var w = e.side === 'F' ? -1 : 1, z0 = P([0, 0, 0]), z1 = P([0, w * Y * show.u, 0.3 * show.u]); line(c, [z0, z1], POS, 3); c.save(); c.fillStyle = '#fff'; c.strokeStyle = POS; c.lineWidth = 2.4; c.beginPath(); c.arc(z1[0], z1[1], 5, 0, 7); c.fill(); c.stroke(); c.restore(); }
        if (s.B) { if (flat) U.label(c, zs ? '**B** (toward you)' : '**B** (away from you)', o[0], o[1] + (P(spins[0])[1] <= o[1] ? 24 : -24), { size: small ? 11.5 : 13, bold: true, color: K.axial }); else U.label(c, small ? 'Local field **B**' : 'Local magnetic field **B**', up.x + (zs ? 14 : -12), up.y + (zs ? 4 : 0), { align: zs ? 'left' : 'right', size: small ? 12 : 14, bold: true, color: K.axial }); }
      }
      /* arrowheads of the arc 30° from the spin arrow, so that they do not overlap */
      function phaseFor(v, sn) { var a = view.dir([0, 0, 1]), u = [-a[2] * a[0], -a[2] * a[1], 1 - a[2] * a[2]], n = Math.hypot(u[0], u[1], u[2]); if (n < 1e-6) return 0; u = u.map(function (x) { return x / n; }); var w = M.cross(a, u), p = view.dir(v); return sn * (Math.atan2(M.dot(p, w), M.dot(p, u)) + Math.PI / 6); }

      if (!run3 && !S.running()) { var lp = P([0, 1.36, 0]); var lx = lp[0], up = 3;
        /* keep the label inside the inner edge of plate B; its height is fixed above the largest set of arrows (four) */
        var edges = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], Y, k[1]])[0]; }), hw = U.textWidth(c, 'Positron *e*^{+}', small ? 11 : 12.5, true) / 2 + (small ? (view.pitch > 55 ? 2 : 5) : 8), far = small ? 1e9 : 30;
        lx = lp[0] > P([0, 0, 0])[0] ? Math.max(lx - far, Math.min(lx, Math.min.apply(null, edges) - hw)) : Math.min(lx + far, Math.max(lx, Math.max.apply(null, edges) + hw));
        /* narrow canvas: when the spin tip (label S) is at the upper right, put this label below the arrows; viewed from above, always below unless S is at the lower right, to clear the plate names */
        var mid = P([0, 0, 0]), side = tip && (tip[0] - mid[0]) * (lp[0] - mid[0]) > 0, low = W < 340 && view.pitch >= 0 && (side ? tip[1] < mid[1] + (view.pitch > 55 ? 10 : 0) : view.pitch > 55);
        U.label(c, 'Positron *e*^{+}', lx, lp[1] - (small && view.pitch < 0 || low ? -1 : 1) * (up * 0.17 * view.scale + 12), { size: small ? 11 : 12.5, bold: true, color: '#8a5f00' }); }
      (function () {      /* beam label: outside plate F, below the arrow */
        var a = P([0, -Z0, 0]), xs = [[d, d], [d, -d], [-d, d], [-d, -d]].map(function (k) { return P([k[0], -Y, k[1]])[0]; }), g = a[0] < P([0, 0, 0])[0] ? -1 : 1, x = g < 0 ? Math.min.apply(null, xs) - 6 : Math.max.apply(null, xs) + 6, o = { align: g < 0 ? 'right' : 'left', size: small ? 11 : 12.5, bold: true, color: MU };
        var dy = view.pitch > 55 || view.pitch < -55 ? -1 : 1;      /* viewed from the top: above the arrow, away from the plate label */
        if (small) { U.label(c, 'µ^{+}', x, a[1] + (dy > 0 ? 15 : -28), o); U.label(c, 'beam', x, a[1] + (dy > 0 ? 29 : -14), o); } else U.label(c, 'µ^{+} beam', x, a[1] + 18 * dy, o);
      })();
      plateName(-1, 'Forward F'); plateName(1, 'Backward B');
      var head = '';
      if (show) head = 'Muon ' + (show.i + 1) + ': ' + (show.ph === 'in' ? 'through the hole in F, into the sample' : show.ph === 'turn' ? (s.B ? 'the spin rotates' : 'the spin does not move') : 'decay, positron to ' + (e.side === 'F' ? 'forward F' : 'backward B'));
      else if (S.running() && !full() && step >= 0) head = 'Counting many: ' + steps[step].n.toLocaleString('en-US') + ' muons';
      else head = A > 0.08 ? 'Spin toward F: more positrons in F' : A < -0.08 ? 'Spin toward B: more positrons in B' : s.lam && Math.abs(M.P(s, t)) < 0.35 && t > 0.3 ? 'Spins out of step: F and B nearly equal' : 'Spin toward neither F nor B: nearly equal';
      U.label(c, head, W / 2, 11, { size: small ? 12 : 14, bold: true });
      var foot = !s.B ? 'No field, so the spin keeps pointing left' : view.pitch >= 0 ? (s.lam ? (small ? 'Nine sites, clockwise viewed from the tip of **B**' : 'Nine sites overlaid, all clockwise viewed from the tip of **B** (above)') : 'Clockwise viewed from the tip of **B** (above)') : small ? '(clockwise viewed from the tip of **B**)' : 'Counterclockwise viewed from below (clockwise from the tip of **B**)';
      if (small && s.B && view.pitch < 0) U.label(c, 'Counterclockwise viewed from below', W / 2, H - 21, { size: 12, bold: true, color: SPIN });
      if (small) foot = fit(c, W, 12, true, [foot, foot.replace(' (above)', '').replace('viewed from the tip', 'from the tip')]);
      U.label(c, foot, W / 2, H - 6, { size: small ? 12 : 14, bold: true, color: SPIN });
    }

    function graph(c, W, top, H) {
      var small = W < 480, s = sample(), t = S.get('t'), raw = S.get('plot') === 'raw', d = data(), i, ts = [], ys = [], yF = [], yB = [];
      var box = [small ? 46 : 60, top + 32, W - 14, H - 40], hi = 0;
      if (raw) { hi = M.expect(s, d ? d.n : TOTAL, 0); hi = Math.max(20, 1.25 * Math.max(hi[0] + hi[1], 0) * 0.62); }
      var ax = U.axes(c, { box: box, x: [0, M.TMAX], y: raw ? [0, hi] : [-0.4, 0.4], xticks: [0, 0.5, 1, 1.5, 2], yticks: raw ? null : [-0.25, 0, 0.25], xlabel: 'Time since the muon stopped *t* (µs)', ylabel: raw ? 'Positrons per 25 ns' : small ? 'Asymmetry *A*' : 'Asymmetry *A* = (F − B)/(F + B)' });
      if (!raw) { ax.hline(0, { color: K.faint, width: 1 }); U.label(c, W < 310 ? 'Above 0: F; below 0: B' : 'Above 0: more in F; below: more in B', box[2], box[1] - 13, { size: small ? 11 : 12, align: 'right', color: K.sub }); }
      if (d && raw) {
        for (i = 0; i < M.NBIN; i++) { ts.push(M.binTime(i)); yF.push(d.F[i]); yB.push(d.B[i]); }
        ax.line(ts, yF, { color: K.particle, width: 2.4 }); ax.line(ts, yB, { color: K.polar, width: 2, dash: [5, 3] });
        U.label(c, small ? 'Solid: F; dashed: B' : 'Solid: forward F; dashed: backward B', box[2], box[1] - 13, { size: small ? 11 : 12.5, align: 'right', color: K.ink });
      } else if (d) {
        c.save(); c.beginPath(); c.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.clip();
        M.ratio(d).forEach(function (p) { if (!p) return; var x = ax.X(p.t); c.strokeStyle = 'rgba(85,60,139,.38)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, ax.Y(p.a - p.e)); c.lineTo(x, ax.Y(p.a + p.e)); c.stroke(); c.fillStyle = K.weak; c.beginPath(); c.arc(x, ax.Y(p.a), small ? 1.9 : 2.6, 0, 7); c.fill(); });
        c.restore();
        if (full() && !S.running()) { for (i = 0; i <= 400; i++) { ts.push(i * M.TMAX / 400); ys.push(M.asym(s, ts[i])); } ax.line(ts, ys, { color: K.strong, width: 1.6 }); }
      } else U.label(c, show ? 'One muon alone shows nothing yet' : 'Counts will collect here', (box[0] + box[2]) / 2, (box[1] + box[3]) / 2 - 12, { size: small ? 12 : 13.5, color: K.sub });
      /* current time */
      if (!show) { ax.vline(t, { color: SPIN, width: 1.8, dash: [4, 3] }); if (full() && !raw) ax.point(t, M.asym(s, t), { color: SPIN, r: 5.5 }); }
    }

    function caption() {
      S.caption('Green: spin <b><i>S</i></b> and its path (thick solid: near side; thin dashed: far side). Red: µ<sup>+</sup> beam, entering through the hole in forward F. Number of amber arrows: a rough guide to where positrons go. Vertical dashed line in the graph: time of the picture above. Schematic (sizes exaggerated, time stretched); synthetic data for teaching purposes. Initial asymmetry 0.25: assumed to match real apparatus (0.20–0.30).' +
        (S.get('kind') === 'sc' ? ' The field spread is assumed to be a normal distribution (symmetric); Figure 16.3(c) shows the real shape.' : ''));
    }
    S.main('▶ Shoot in the muons', function () { run(); });
    S.choice({ id: 'kind', label: 'Sample', value: 'mag', options: [
      { value: 'para', label: 'No field', sub: 'paramagnet', icon: ico('para') }, { value: 'mag', label: 'Magnetic material', sub: 'aligned internal field', icon: ico('mag') }, { value: 'sc', label: 'Super\u00adconductor', sub: 'field differs from place to place', icon: ico('sc') }],
      onChange: function () { S.controls.t.set(0); again(); } });
    function ico(k) { return U.svg.html(60, 28, function (g) { for (var i = 0; i < 4; i++) { var x = 9 + 14 * i, h = k === 'sc' ? [10, 5, 10, 5][i] : 9; if (k === 'para') U.svg.el(g, 'circle', { cx: x, cy: 14, r: 3, fill: K.ghost }); else U.svg.arrow(g, x, 14 + h, x, 14 - h, { color: K.axial, width: 2, head: 7 }); } }); }
    S.slider({ id: 'field', label: 'Magnetic field in the sample <i>B</i>', min: 5, max: 50, step: 1, value: 20, format: function (v) { return v + ' mT'; }, onChange: again });
    S.slider({ id: 'lam', label: 'Magnetic penetration depth <i>λ</i>', min: 150, max: 400, step: 10, value: 200, format: function (v) { return v + ' nm'; }, onChange: again });
    S.slider({ id: 't', label: 'Time since the muon stopped <i>t</i>', min: 0, max: M.TMAX, step: 0.01, value: 0, format: function (v) { return v.toFixed(2) + ' µs'; } });
    S.choice({ id: 'plot', label: 'Shown in the graph', value: 'asym', options: [{ value: 'asym', label: 'Forward–backward difference (asymmetry)' }, { value: 'raw', label: 'Forward and backward counts' }] });
    S.button('▶ Run time forward to rotate the spin', clock);
    S.readout(function () {
      var s = sample(), t = S.get('t'), f = M.freq(s.B), A = M.asym(s, t);
      return [{ label: 'Rotation rate of the spin', value: s.B ? f.toFixed(1) + ' turns in 1 µs' : 'no rotation', note: s.B ? (s.lam ? 'at the mean field of 50 mT; ' : '') + 'one turn takes ' + Math.round(1000 / f) + ' ns' : 'because there is no field' },
        { label: s.lam ? 'Penetration depth read from the data' : 'Magnetic field read from the data', value: got == null ? '—' : s.lam ? 'about ' + got + ' nm' : got < 1 ? 'nearly 0' : 'about ' + got.toFixed(1) + ' mT', note: got == null ? 'no counts yet' : s.lam ? 'from how fast the wave dies away' : s.B ? 'from the spacing of the wave' : 'no wave is visible' },
        { label: 'Asymmetry <i>A</i> at the current time', value: (A > 0.005 ? '+' : '') + U.mn(Math.abs(A) < 0.005 ? '0.00' : A.toFixed(2)), note: A > 0.08 ? 'more in forward F' : A < -0.08 ? 'more in backward B' : 'F and B nearly equal' }];
    });
    S.reset(function () { seed = 5; step = -1; show = null; got = null; sync(); });
    function cond(kind, o) { seed = 5; S.controls.kind.set(kind); S.controls.plot.set('asym'); view.home(); Object.keys(o || {}).forEach(function (k) { S.controls[k].set(o[k]); }); }
    S.tries([
      { label: 'What if the sample has no field?', look: 'There is nothing to rotate the spin. See whether a wave appears in the graph below.',
        run: function (done) { cond('para'); run(done); },
        learned: 'No wave appears, and <i>A</i> stays near +0.25, because the spin keeps pointing left. If you cool a sample and a wave appears with no applied field, that is a sign that magnetic order has formed.' },
      { label: 'What if the field is doubled?', look: 'The internal magnetic field goes from 20 mT to 40 mT. Watch the spacing of the wave.',
        run: function (done) { cond('mag', { field: 40 }); run(done); },
        learned: function () { return 'The spin rotates 2 times as fast, ' + M.freq(40).toFixed(1) + ' turns in 1 µs, and the spacing of the wave is halved. The field read from the spacing is about ' + got.toFixed(1) + ' mT.'; } },
      { label: 'What about a superconductor?', look: 'Vortices line up, and the field differs from place to place. Watch how the green arrows spread out and how the wave dies away.',
        run: function (done) { cond('sc', { lam: 200 }); run(done, 0.8); },
        learned: function () { return 'The rotation rate differs from one stopping site to another, so the spins fall out of step and the wave dies away. From how fast it dies away, the penetration depth is read as about ' + got + ' nm (the value set at the start is 200 nm).'; } }
    ]);
    sync();
  }

  EPPUI.boot({
    name: 'musr', title: 'Seeing magnetic fields with muons (μSR)', lead: 'Muons with aligned spins are shot into a sample, and the positrons from their decay are counted. See in pictures how this reveals the magnetic field inside.',
    links: [{ href: '../ch16_materials.html#sec16-4', label: 'Section 16.4' }, { href: '../ch12_weak.html#sec12-2', label: 'Section 12.2' }],
    scenes: [
      { key: 'decay', tab: 'Count positrons', title: 'Which way do more positrons come out?', lead: 'Muons (<i>μ</i><sup>+</sup>) with aligned spins decay, each emitting one positron. Counters all around record which way the positrons come out.', setup: setupDecay },
      { key: 'precess', tab: 'Read the field', title: 'As the spin rotates, how do the forward and backward counts change?', lead: 'Muons stop inside the sample. If there is a magnetic field inside, the spin rotates, and the side where more positrons come out switches between forward F and backward B.', setup: setupPrecess }
    ]
  });
})();
