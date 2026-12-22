/* neutrino.ui.js — scenes on neutrino oscillation and double-beta decay */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_NEUTRINO, K = U.color, NU = 'ν', NB = 'ν̄';
  /* colors of the three flavors, always with a pattern (stripes, dots) and a name */
  var CE = '#e39a2d', CM = '#1a5276', CT = '#00876c';

  function areaPath(c, xs, lo, hi) { c.beginPath(); xs.forEach(function (x, i) { if (i) c.lineTo(x, hi[i]); else c.moveTo(x, hi[i]); }); for (var i = xs.length - 1; i >= 0; i--) c.lineTo(xs[i], lo[i]); c.closePath(); }
  /* colored area. pat: 'lines' stripes, 'dots' dots */
  function area(c, xs, lo, hi, col, pat, box) {
    c.save(); areaPath(c, xs, lo, hi); c.fillStyle = col; c.fill(); c.clip(); pattern(c, pat, box); c.restore();
  }
  function pattern(c, pat, b) {
    var x, y; c.strokeStyle = c.fillStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 1.2;
    if (pat === 'lines') { c.beginPath(); for (x = b[0] - (b[3] - b[1]); x < b[2]; x += 9) { c.moveTo(x, b[3]); c.lineTo(x + b[3] - b[1], b[1]); } c.stroke(); }
    if (pat === 'dots') for (y = b[1] + 2; y < b[3]; y += 6) for (x = b[0] + 3; x < b[2]; x += 7) c.fillRect(x, y, 1.8, 1.8);
  }
  /* ball with a pie chart of the flavor fractions. parts: [{p, col, pat}] */
  function pie(c, x, y, r, parts) {
    var a = -Math.PI / 2; c.save(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r + 2.5, 0, 7); c.fill();
    parts.forEach(function (q) { if (q.p < 1e-4) return; var b = a + 2 * Math.PI * q.p; c.save(); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, b); c.closePath(); c.fillStyle = q.col; c.fill(); c.clip(); pattern(c, q.pat, [x - r, y - r, x + r, y + r]); c.restore(); a = b; });
    c.strokeStyle = K.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore();
  }
  function clipX(c, x0, x1, H, fn, alpha) { if (x1 <= x0) return; c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, H); c.clip(); if (alpha != null) c.globalAlpha = alpha; fn(); c.restore(); }
  function pct(p) { var v = 100 * p; return (v < 0.05 ? '0' : v < 10 ? v.toFixed(1) : v > 99.95 ? '100' : v > 99 ? v.toFixed(1) : String(Math.round(v))) + '%'; }
  function num(x) { return x >= 1000 ? String(Number(x.toPrecision(2))) : x >= 10 ? String(Math.round(x)) : U.fmt(x, 2); }

  /* =================================================================
     Scene 1: two flavors
     ================================================================= */
  var INFO = {
    t2k:  { from: 'Accelerator in Tokai', det: 'Kamioka, ', nu: NU + '_{μ}', col: CM, pat: null, tick: [0, 100, 200, 300, 400, 500, 600], name: 'T2K', eu: 'GeV', ek: 1 },
    daya: { from: 'Reactor', det: '', nu: NB + '_{e}', col: CE, pat: 'dots', tick: [0, 1, 2, 3], name: 'Daya Bay', eu: 'MeV', ek: 1000 },
    kam:  { from: 'Reactors across Japan', det: 'Kamioka, ', nu: NB + '_{e}', col: CE, pat: 'dots', tick: [0, 50, 100, 150, 200], name: 'KamLAND', eu: 'MeV', ek: 1000 }
  };
  function setupTwo(S) {
    var k = 0, arrived = false;                      /* k: progress from source to detector. arrived: has it reached the detector? */
    function id() { return S.get('exp'); }
    function E() { return M.EXP[id()].E * S.get('energy'); }
    function dm() { return M.EXP[id()].dm2 * S.get('dm'); }
    function P(L) { return M.change(S.get('theta'), dm(), L, E()); }
    function first() { return M.depth(S.get('theta')) < 1e-6 ? Infinity : M.firstMax(dm(), E()); }      /* no change without mixing */
    function again() { k = 1; arrived = true; }
    function go(done) { k = 0; arrived = false; S.anim(4200, function (t) { k = t; arrived = t === 1; }, done); }

    S.canvas({
      aspect: 0.6, narrow: 1.0, maxHeight: 470,
      label: function () { var q = INFO[id()], L = M.EXP[id()].L; return 'Neutrinos fly ' + L + ' km to the detector. Source: ' + q.from + '. ' + (arrived ? 'On arrival, the fraction still in the original flavor is ' + pct(1 - P(L)) : 'The colors of the ball show the fraction of each flavor'); },
      draw: function (c, W, H) {
        var small = W < 480, X = M.EXP[id()], q = INFO[id()], Lm = X.L * X.span, x0 = small ? 42 : 58, x1 = W - (small ? 12 : 22), xd = x0 + (x1 - x0) / X.span;
        var yT = small ? 58 : 62, b0 = yT + 40, w1 = H - 46, w0 = w1 - (small ? 74 : 92), b1 = w0 - (small ? 38 : 40), fs = small ? 11 : 12.5;
        var xb = x0 + k * (xd - x0), n = 500, xs = [], ym = [], lo = [], hi = [], i;
        for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; xs.push(x); ym.push(b0 + (b1 - b0) * P(Lm * i / n)); lo.push(b1); hi.push(b0); }
        /* flight path */
        c.strokeStyle = K.faint; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(x0, yT); c.lineTo(x1, yT); c.stroke(); c.setLineDash([]);
        c.fillStyle = K.sub; c.fillRect(x0 - 7, yT - 13, 14, 26);
        c.fillStyle = '#e8eef4'; c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.rect(xd - 23, yT - 23, 46, 46); c.fill(); c.stroke();
        (W < 640 ? q.from.replace(' ', '|').split('|') : [q.from]).forEach(function (s, i, a) { U.label(c, s, x0 - (small ? 30 : 8), a.length > 1 ? 8 + 14 * i : 14, { size: fs, align: 'left', bold: true }); });      /* two lines when narrow */
        var dl = 'Detector (' + q.det + X.L + ' km)'; U.label(c, dl, small ? Math.max(xd, x0 - 22 + Math.max.apply(null, q.from.replace(' ', '|').split('|').map(function (s) { return U.textWidth(c, s, fs, true); })) + U.textWidth(c, dl, fs, true) / 2) : xd, 14, { size: fs, bold: true });
        if (xb > x0 + 40 && xb < xd - 50) U.arrow(c, xb + 22, yT, xb + 46, yT, { color: K.ink, width: 2.4, head: 9 });
        pie(c, xb, yT, 16, [{ p: P(k * X.L), col: CT, pat: 'lines' }, { p: 1 - P(k * X.L), col: q.col, pat: q.pat }]);
        /* band of the flavor fractions */
        function band() { area(c, xs, lo, ym, q.col, q.pat, [x0, b0, x1, b1]); area(c, xs, ym, hi, CT, 'lines', [x0, b0, x1, b1]); }
        clipX(c, x0, x1, H, function () { band(); }); 
        c.fillStyle = 'rgba(255,255,255,.74)'; if (xb < x1) c.fillRect(xb, b0 - 1, x1 - xb, b1 - b0 + 2);
        c.strokeStyle = K.sub; c.lineWidth = 1; c.strokeRect(x0, b0, x1 - x0, b1 - b0);
        U.label(c, '100%', x0 - 5, b0 + 6, { size: 11, align: 'right', color: K.sub }); U.label(c, '0%', x0 - 5, b1 - 6, { size: 11, align: 'right', color: K.sub });
        U.label(c, 'Fraction of each flavor', x0 - (small ? 32 : 50), b0 - 11, { size: fs, align: 'left', color: K.ink });
        /* The two waves. The real difference in wavelength is too small to draw, so fewer waves are drawn. The shift (phase difference 2Φ) is as calculated */
        var th = S.get('theta') * Math.PI / 180, mid = (w0 + w1) / 2, A = (w1 - w0) / 2 - 3, N = 18, pmax = 2 * M.phase(dm(), Lm, E());
        function wave(amp, slip, col, dash, wd) { c.strokeStyle = col; c.lineWidth = wd; c.setLineDash(dash); c.beginPath(); for (var i = 0; i <= 900; i++) { var u = i / 900, y = mid - A * amp * Math.cos(2 * Math.PI * N * u - slip * u); if (i) c.lineTo(x0 + (x1 - x0) * u, y); else c.moveTo(x0, y); } c.stroke(); c.setLineDash([]); }
        c.fillStyle = '#f6f8fa'; c.fillRect(x0, w0, x1 - x0, w1 - w0);
        function waves() { wave(Math.cos(th), 0, '#7d3c98', [], small ? 1.6 : 2); wave(Math.sin(th), pmax, '#b3261e', [4, 3], small ? 1.6 : 2); }
        clipX(c, x0, xb, H, waves); clipX(c, xb, x1, H, waves, 0.25);
        /* vertical lines where the waves are in step or opposite */
        var Lh = first(), marks = [[0, 'In step'], [Lh, 'Opposite'], [2 * Lh, (x1 - x0) * Lh / Lm > 170 ? 'In step again' : 'In step']];
        marks.forEach(function (m, j) {
          if (!(m[0] <= Lm)) return; var xx = x0 + (x1 - x0) * m[0] / Lm;
          if (j) { c.strokeStyle = K.ink; c.lineWidth = 1.2; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(xx, b0); c.lineTo(xx, w1); c.stroke(); c.setLineDash([]); }
          var xt = j ? xx : x0 + 20; if (j < 2 || x0 + (x1 - x0) * Lh / Lm + (small ? 110 : 134) < xx) if (j !== 1 || xx > x0 + 72) U.label(c, m[1], j ? xt + (j === 1 ? 7 : -7) : xt, w0 - 10, { align: j === 1 ? 'left' : j ? 'right' : 'center', size: fs, bold: true, color: j === 1 ? '#b3261e' : K.ink });
        });
        U.label(c, 'Two waves', x0 - (small ? 32 : 50), w0 - 25, { size: fs, align: 'left', color: K.ink });
        /* line of the detector and distance scale */
        c.strokeStyle = K.ink; c.lineWidth = 1.6; c.beginPath(); c.moveTo(xd, yT + 23); c.lineTo(xd, w1); c.stroke();
        c.strokeStyle = K.sub; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, w1); c.lineTo(x1, w1); c.stroke();
        q.tick.forEach(function (km) { if (km > Lm) return; var xx = x0 + (x1 - x0) * km / Lm; c.beginPath(); c.moveTo(xx, w1); c.lineTo(xx, w1 + 4); c.stroke(); U.label(c, String(km), xx, w1 + 13, { size: 11, color: K.sub }); });
        U.label(c, 'Distance from the source (km)', (x0 + x1) / 2, H - 12, { size: 12 });
        /* labels inside the band */
        U.label(c, (small && b1 - b0 < 80 && id() === 'kam' ? '' : 'Still ') + q.nu, x0 + 8, b1 - 14, { size: small ? 12 : 14, align: 'left', bold: true, color: q.col === CE ? '#3a2300' : k > 0.2 ? '#fff' : CM, halo: false });
        var dp = M.depth(S.get('theta')), xh = x0 + (x1 - x0) * Math.min(Lh / Lm, 1);
        if (Lh < Lm && dp > 0.02) { var yy = b0 + (b1 - b0) * dp; if (dp > 0.35 && xh < x0 + (small ? 45 : 70)) return;
          if (dp > 0.35 && b1 - b0 < 40 && (x1 - x0) * Lh / Lm < 84) { var on = k * X.L > Lh * 1.3, tw = U.textWidth(c, 'Other', 10.5, true); c.fillStyle = on ? CT : '#c0e1dc'; c.fillRect(xh - tw / 2 - 1, b0 + 2, tw + 2, 13); U.label(c, 'Other', xh, b0 + 9, { size: 10.5, bold: true, color: on ? '#fff' : CT, halo: false }); return; }      /* low band */
          if (dp > 0.35) U.label(c, (x1 - x0) * Lh / Lm < 84 ? 'Other' : 'Other flavor', xh + (xh + 100 < x1 ? 8 : -8), b0 + 16, { align: xh + 100 < x1 ? 'left' : 'right', size: small ? 12 : 14, bold: true, color: k * X.L > Lh * 1.3 ? '#fff' : CT, halo: false }); else U.label(c, small ? '↑ Other flavor' : '↑ Other flavor (up to ' + pct(dp) + ')', xh + 7, yy + 14, { align: xh + (small ? 96 : 190) < x1 ? 'left' : 'right', size: small ? 11.5 : 13, bold: true, color: CT }); }
      }
    });
    S.caption('The pie chart on the ball and the band show the fraction of each flavor. <b style="color:#7d3c98">Solid line: lighter wave</b>; <b style="color:#b3261e">dashed line: heavier wave</b> (the two states of definite mass). The number of waves is reduced (schematic), but the shift between the two waves is as calculated.<span class="kam-note" hidden> <b>The KamLAND picture is calculated for one single energy.</b> Real reactors send neutrinos of many energies, and the peaks and valleys are averaged out. In the measurement, about 60% remained on average.</span>');
    function plain() { return S.get('theta') === M.EXP.kam.theta && S.get('dm') === 1 && S.get('energy') === 1; }      /* the sliders still have their starting values */
    S.main('▶ Launch neutrinos', function () { go(); });
    S.choice({ id: 'exp', label: 'Choose an experiment', value: 't2k', options: [
      { value: 't2k', label: 'T2K', sub: 'Tokai to Kamioka, <span class="nb">295&nbsp;km</span>' }, { value: 'daya', label: 'Daya Bay', sub: 'from reactors, <span class="nb">1.65&nbsp;km</span>' }, { value: 'kam', label: 'KamLAND', sub: 'from reactors, <span class="nb">about 180&nbsp;km</span>' }],
      onChange: function (v) { load(v); again(); } });
    S.slider({ id: 'theta', label: 'Mixing (mixing angle <i>θ</i>)', min: 0, max: 50, step: 0.1, value: M.EXP.t2k.theta, format: function (v) { return v.toFixed(1) + '°'; }, onChange: again });
    S.slider({ id: 'dm', label: 'Mass-squared difference Δ<i>m</i><sup>2</sup>', min: 0, max: 2, step: 0.05, value: 1, format: function () { return dm() === 0 ? '0 (equal)' : U.html(U.fmt(dm(), 2)) + ' eV<sup>2</sup>'; }, onChange: again });
    S.slider({ id: 'energy', label: 'Energy <i>E</i>', min: 0.5, max: 2, step: 0.05, value: 1, format: function () { var q = INFO[id()]; return U.fmt(E() * q.ek, 2) + ' ' + q.eu; }, onChange: again });
    function load(v) { S.controls.exp.set(v); S.controls.theta.set(M.EXP[v].theta); S.controls.dm.set(1); S.controls.energy.set(1); }
    S.readout(function () {
      var L = M.EXP[id()].L, Lh = first(), kam = id() === 'kam', nt = S.root.querySelector('.kam-note'); if (nt) nt.hidden = !kam;
      return [{ label: 'Fraction still in the original flavor at the detector', value: arrived ? pct(1 - P(L)) : '—', note: arrived ? (P(L) < 5e-4 ? 'no change of flavor' : kam && plain() ? 'calculated for one single energy; the measured average is about 60%' : 'the rest has changed to another flavor') : 'shown after launch' },
        { label: 'Distance at which the change first reaches its maximum', value: isFinite(Lh) ? 'about ' + num(Lh) + ' km' : 'none', note: isFinite(Lh) ? 'set by the mass-squared difference and the energy' : dm() === 0 ? 'no change without a mass difference' : 'no change without mixing' },
        { label: 'Depth of the change (maximum)', value: isFinite(Lh) ? pct(M.depth(S.get('theta'))) : '0%', note: dm() === 0 ? '0 because there is no mass difference' : 'set by the mixing' }];
    });
    S.reset(function () { k = 0; arrived = false; });
    S.tries([
      { label: 'Why 295 km?', look: 'Launch from Tokai to Kamioka. Look at how the two waves overlap at the detector.',
        run: function (done) { load('t2k'); go(done); },
        learned: function () { return 'Kamioka lies at the distance (about ' + num(M.firstMax(dm(), E())) + ' km) where the crests of one wave meet the troughs of the other. Only ' + pct(1 - P(295)) + ' are still ' + U.html(NU + '_{μ}') + '.'; } },
      { label: 'With no mass difference', look: 'Set the mass-squared difference to 0 and launch over the same distance. Watch the shift between the two waves.',
        run: function (done) { load('t2k'); S.controls.dm.set(0); go(done); },
        learned: 'The waves stay in step all the way, and the flavor does not change. The discovery that flavors do change is evidence that the neutrino masses differ (so at least one mass is not 0).' },
      { label: 'With small mixing', look: 'This is Daya Bay, 1.65 km from the reactors. Compare the depth of the band with that for T2K.',
        run: function (done) { load('daya'); go(done); },
        learned: function () { return 'At most ' + pct(M.depth(S.get('theta'))) + ' of the neutrinos change flavor. The mixing alone sets the depth, and a different distance does not increase it. Daya Bay measured the mixing angle from this small depth.'; } }
    ]);
  }

  /* =================================================================
     Scene 2: three flavors
     ================================================================= */
  var T2K = 295 / 0.6;                               /* L/E of T2K [km/GeV] */
  function setupThree(S) {
    var k = 0, cache = {};
    function data(delta, anti, far) {                /* each curve is computed only once */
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
      label: function () { var p = at(anti()); return 'Stacked band of the fractions of the 3 flavors for ' + (anti() ? 'antineutrinos' : 'neutrinos') + '. At the T2K position: electron ' + pct(p[0]) + ', muon ' + pct(p[1]) + ', tau ' + pct(p[2]) + '. Below: enlarged electron fraction'; },
      draw: function (c, W, H) {
        var small = W < 480, d = data(S.get('delta'), anti(), far()), o = data(S.get('delta'), false, far()), a = data(S.get('delta'), true, far()), nm = anti() ? NB : NU, fs = small ? 11.5 : 13;
        var x0 = small ? 42 : 58, x1 = W - (small ? 14 : 22), yT = 48, b0 = yT + 24, l1 = H - 46, l0 = l1 - (small ? 88 : 110), b1 = l0 - (small ? 42 : 44);
        var X = function (v) { return x0 + (x1 - x0) * v / d.xm; }, Y = function (p) { return b1 - (b1 - b0) * p; }, xb = x0 + k * (x1 - x0), xs = d.x.map(X), box = [x0, b0, x1, b1];
        /* legend */
        var lx = small ? 6 : x0; [[nm + '_{e}', CE, 'dots', 'electron'], [nm + '_{μ}', CM, null, 'muon'], [nm + '_{τ}', CT, 'lines', 'tau']].forEach(function (q) { c.save(); c.beginPath(); c.rect(lx, 7, 22, 14); c.fillStyle = q[1]; c.fill(); c.clip(); pattern(c, q[2], [lx, 7, lx + 22, 21]); c.restore(); var tx = q[0] + ' ' + q[3], ts = small ? 12 : 14; U.label(c, tx, lx + 27, 14, { size: ts, align: 'left', bold: true }); lx += 27 + U.textWidth(c, tx, ts, true) + (small ? 9 : 20); });
        if (!small) U.label(c, 'Starts as ' + nm + '_{μ}', x1, 14, { size: fs, align: 'right', bold: true });
        /* stacked band, from the bottom: ν_μ, ν_τ, ν_e */
        var zero = xs.map(function () { return b1; }), top = xs.map(function () { return b0; }), y1 = d.m.map(Y), y2 = d.m.map(function (p, i) { return Y(p + d.t[i]); });
        area(c, xs, zero, y1, CM, null, box); area(c, xs, y1, y2, CT, 'lines', box); area(c, xs, y2, top, CE, 'dots', box);
        c.fillStyle = 'rgba(255,255,255,.74)'; if (k < 1) c.fillRect(xb, b0 - 1, x1 - xb + 1, b1 - b0 + 2);
        c.strokeStyle = K.sub; c.lineWidth = 1; c.strokeRect(x0, b0, x1 - x0, b1 - b0);
        U.label(c, '100%', x0 - 5, b0 + 6, { size: 11, align: 'right', color: K.sub }); U.label(c, '0%', x0 - 5, b1 - 6, { size: 11, align: 'right', color: K.sub });
        /* ball */
        c.strokeStyle = K.faint; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(x0, yT); c.lineTo(x1, yT); c.stroke(); c.setLineDash([]);
        var pb = M.probs(1, k * d.xm, S.get('delta'), anti()); pie(c, U.clamp(xb, x0, x1 - 6), yT, 14, [{ p: pb[0], col: CE, pat: 'dots' }, { p: pb[2], col: CT, pat: 'lines' }, { p: pb[1], col: CM }]);
        /* enlarged ν_e fraction for neutrinos and antineutrinos */
        var ax = U.axes(c, { box: [x0, l0, x1, l1], x: [0, d.xm], y: [0, far() ? 80 : 15], yticks: far() ? [0, 40, 80] : [0, 5, 10, 15], xticks: far() ? (small ? [0, 10000, 20000, 30000] : [0, 5000, 10000, 15000, 20000, 25000, 30000, 35000]) : (small ? [0, 500, 1000, 1500, 2000] : null), xlabel: 'Distance ÷ energy, *L*/*E* (km/GeV)' });
        function lines() { ax.line(o.x, o.e.map(function (p) { return 100 * p; }), { color: K.ink, width: far() ? 1.4 : 2.4 }); ax.line(a.x, a.e.map(function (p) { return 100 * p; }), { color: '#c2257f', width: far() ? 1.4 : 2.4, dash: [6, 4] }); }
        clipX(c, 0, xb + 1, H, lines); clipX(c, xb + 1, W, H, lines, 0.22);
        U.label(c, 'Electron flavor (%, enlarged)', small ? 4 : 8, l0 - 13, { size: fs, align: 'left', bold: true });
        var ly = small ? l0 + 9 : l0 - 13, seg = small ? 18 : 26, rx = x1;
        [['Antineutrino', '#c2257f', [6, 4]], ['Neutrino', K.ink, []]].forEach(function (q) {      /* from the right; positions follow the width of the text */
          var x2 = rx - U.textWidth(c, q[0], 11.5, true) - 6 - seg;
          U.label(c, q[0], rx, ly, { size: 11.5, align: 'right', color: q[1], bold: true });
          c.strokeStyle = q[1]; c.lineWidth = 2.4; c.setLineDash(q[2]); c.beginPath(); c.moveTo(x2, ly); c.lineTo(x2 + seg, ly); c.stroke(); c.setLineDash([]); rx = x2 - (small ? 9 : 18);
        });
        /* T2K position */
        var xt = X(T2K); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(xt, b0); c.lineTo(xt, b1); c.stroke(); c.strokeStyle = K.ink; c.lineWidth = 1.6; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(xt, b0); c.lineTo(xt, b1); c.moveTo(xt, small ? l0 + 20 : l0); c.lineTo(xt, l1); c.stroke(); c.setLineDash([]);
        U.label(c, 'T2K position', far() ? xt + 4 : xt, b1 + 9, { size: 11, bold: true, align: far() ? 'left' : 'center' });
      }
    });
    S.caption('The upper band stacks the fractions of the three flavors, so the total is always 100%. The lower graph enlarges only the fraction that becomes electron flavor. The calculation is for vacuum (matter effects are not included).');
    S.main('▶ Launch neutrinos', function () { go(); });
    S.choice({ id: 'kind', label: 'What to launch', value: 'nu', options: [{ value: 'nu', label: 'Neutrino', sub: 'starts as muon flavor' }, { value: 'nubar', label: 'Antineutrino', sub: 'muon antineutrino' }], onChange: again });
    S.choice({ id: 'range', label: 'How far to look', value: 'near', options: [{ value: 'near', label: 'Near', sub: 'accelerator experiments' }, { value: 'far', label: 'Far away', sub: 'the slow change too' }], onChange: again });
    S.slider({ id: 'delta', label: 'Angle that sets the particle–antiparticle difference (CP phase <i>δ</i>)', min: 0, max: 360, step: 5, value: 245, format: function (v) { return Math.round(v) + '°'; }, onChange: again });
    S.readout(function () {
      var p = at(false), q = at(true), wait = k < 1;
      return [{ label: 'Fraction that becomes electron flavor at the T2K position (neutrinos)', value: wait ? '—' : pct(p[0]), note: wait ? 'shown after launch' : 'most (' + pct(p[2]) + ') become tau flavor' },
        { label: 'Same fraction (antineutrinos)', value: wait ? '—' : pct(q[0]), note: wait ? 'shown after launch' : Math.abs(p[0] - q[0]) < 5e-4 ? 'no difference (CP is not violated)' : 'a difference is a sign of CP violation' }];
    });
    S.reset(function () { k = 0; });
    function cond(kind, range, delta) { S.controls.kind.set(kind); S.controls.range.set(range); S.controls.delta.set(delta); }
    S.tries([
      { label: 'Where did the muon flavor go?', look: 'Look at the “T2K position” line and see which color takes up the most.', run: function (done) { cond('nu', 'near', 245); go(done); },
        learned: function () { var p = at(false); return 'Almost all have become tau flavor (' + pct(p[2]) + '), and only ' + pct(p[0]) + ' electron flavor. They did not “disappear”; they “changed.”'; } },
      { label: 'If CP were not violated', look: 'Set the angle <i>δ</i> to 180°. Compare the two lines below (solid and dashed).', run: function (done) { cond('nu', 'near', 180); go(done); },
        learned: 'The two lines coincide exactly, and the difference between neutrinos and antineutrinos disappears. Experiments such as T2K are trying to determine <i>δ</i> from this difference. Present measurements still leave <i>δ</i> almost undetermined.' },
      { label: 'Much farther away', look: 'Extend the horizontal axis by a factor of 18. Besides the fast change, can you see a slow one?', run: function (done) { cond('nu', 'far', 245); go(done); },
        learned: 'The fine, fast change rides on a change that is about 33 times slower. This is because there are two mass-squared differences, and their sizes differ by a factor of about 33. That is why they could be measured one at a time, in experiments with small <i>L</i>/<i>E</i> (distance ÷ energy), such as T2K, and with large <i>L</i>/<i>E</i>, such as KamLAND.' }
    ]);
  }

  /* =================================================================
     Scene 3: its own antiparticle? (double-beta decay)
     ================================================================= */
  var RED = '#b3261e', DK = '#333333', WC = '#117864', TEAL = '#2f8ea3';
  function setupMaj(S) {
    var sweep = 1, load = 1e-3, cache = {};          /* sweep: progress of time in the diagrams. load: part of the data collected so far */
    function data(res) { if (!cache[res]) cache[res] = M.sample(M.expected(res), U.rng(2611)); return cache[res]; }
    function res() { return Number(S.get('res')); }
    function maj() { return S.get('nature') === 'majorana'; }
    function again() { sweep = 1; load = 1; }
    function go(done) { sweep = 0; load = 1e-3; S.anim(5200, function (t) { sweep = U.clamp(t / 0.4, 0, 1); load = t < 0.3 ? 1e-3 : Math.pow(10, -3 + 3 * (t - 0.3) / 0.7); if (t === 1) load = 1; }, done); }

    function fline(c, a, b, col, at, wd) {           /* fermion line, arrowhead from a to b */
      c.strokeStyle = c.fillStyle = col; c.lineWidth = wd || 2.2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, px = a[0] + (b[0] - a[0]) * at + ux * 5.5, py = a[1] + (b[1] - a[1]) * at + uy * 5.5;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px - 11 * ux - 5 * uy, py - 11 * uy + 5 * ux); c.lineTo(px - 11 * ux + 5 * uy, py - 11 * uy - 5 * ux); c.closePath(); c.fill();
    }
    function wline(c, a, b) {                        /* W: teal wavy dashed line */
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; c.strokeStyle = WC; c.lineWidth = 2.2; c.setLineDash([6, 3]); c.beginPath();
      for (var i = 0; i <= 60; i++) { var s = L * i / 60, h = 4 * Math.sin(2 * Math.PI * 3 * i / 60), x = a[0] + ux * s - uy * h, y = a[1] + uy * s + ux * h; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); c.setLineDash([]);
    }
    function dot(c, p) { c.fillStyle = RED; c.beginPath(); c.arc(p[0], p[1], 3.8, 0, 7); c.fill(); }
    /* Feynman diagram of double-beta decay. Time runs from left to right. At every vertex the arrow comes in along the neutrino line and goes out along the electron line */
    function diagram(c, b, zero, t, small) {
      var w = b[2] - b[0], h = b[3] - b[1], L = b[0] + 14, R = b[2] - (small ? 20 : 26), V = b[0] + w * 0.27, Q = b[0] + w * (zero ? 0.56 : 0.5), yT = b[1] + 8, yB = b[3] - 8, off = h * 0.25, mid = (yT + yB) / 2, fs = small ? 11.5 : 13;
      function all() {
        [[yT, 1], [yB, -1]].forEach(function (r) {
          var y = r[0], s = r[1], yq = y + s * off, v = [V, y], q = [Q, yq];
          fline(c, [L, y], v, K.ink, 0.5); fline(c, v, [R, y], K.ink, 0.5); wline(c, v, q);
          fline(c, q, [R, yq - s * h * 0.12], CM, 0.6);
          if (zero) fline(c, [Q, mid], q, CM, 0.62); else fline(c, [R, yq + s * h * 0.1], q, CM, 0.45);        /* 0νββ: away from the ×. 2νββ: antiparticle, so against time */
          dot(c, v); dot(c, q);
          U.label(c, 'n', L - 8, y, { size: fs, color: K.ink }); U.label(c, 'p', R + 9, y, { size: fs });
          U.label(c, 'e^{−}', R + 11, yq - s * h * 0.12, { size: fs, color: CM, bold: true });
          U.label(c, 'W^{−}', (V + Q) / 2 - (small ? 13 : 18), (y + yq) / 2 + s * 9, { size: small ? 11 : 12, color: WC });
          if (!zero) U.label(c, NB + '_{e}', R + 11, yq + s * h * 0.1, { size: fs, color: CM, bold: true }); else U.label(c, NU, Q - 11, (mid + yq) / 2, { size: fs, color: CM, bold: true });
        });
        if (zero) { c.strokeStyle = DK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(Q - 6, mid - 6); c.lineTo(Q + 6, mid + 6); c.moveTo(Q - 6, mid + 6); c.lineTo(Q + 6, mid - 6); c.stroke(); U.label(c, small ? 'Joined' : 'Joined here', Q + 12, small ? mid : mid - 8, { size: small ? 11 : 12, align: 'left', color: DK, bold: true }); if (!small) U.label(c, '(Majorana mass)', Q + 8, mid + 8, { size: 12, align: 'left', color: DK }); }
        else U.label(c, 'Leave →', (Q + R) / 2 + (w < 134 ? -9 : w < 150 ? -5 : small ? 0 : 10), mid, { size: small ? 11 : 12, color: CM, bold: true });
      }
      var xs = b[0] - 6 + (w + 20) * t; c.save(); c.globalAlpha *= 0.2; if (t < 1) all(); c.restore(); clipX(c, b[0] - 20, t >= 1 ? b[2] + 40 : xs, 2000, all);
      if (t > 0 && t < 1) { c.strokeStyle = K.sub; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xs, b[1] - 4); c.lineTo(xs, b[3] + 4); c.stroke(); c.setLineDash([]); }
    }

    S.canvas({
      aspect: 0.62, narrow: 1.12, maxHeight: 490,
      label: function () { var w = M.window(res()); return 'Top: diagrams of the two kinds of double-beta decay. Bottom: distribution of the energy sum of the 2 electrons (logarithmic vertical axis). ' + (maj() ? 'With this detector, the peak of the decay without neutrinos is ' + (w.seen ? 'visible' : 'buried and not visible') : 'The decay without neutrinos does not occur'); },
      draw: function (c, W, H) {
        var small = W < 480, half = W / 2, top = small ? 36 : 40, bot = small ? H * 0.42 : H * 0.44, fs = small ? 11.5 : 14;
        U.label(c, small ? 'Emits antineutrinos' : 'Emits 2 antineutrinos (2νββ)', half / 2, 11, { size: fs, bold: true });
        U.label(c, small ? 'Emits no neutrinos' : 'Emits no neutrinos (0νββ)', half * 1.5, 11, { size: fs, bold: true, color: maj() ? K.ink : K.sub });
        U.label(c, 'Occurs (observed)', half / 2, 27, { size: small ? 11 : 12, color: K.good });
        U.label(c, maj() ? 'If the same: occurs' : 'If different: cannot occur', half * 1.5, 27, { size: W < 300 ? 10 : small ? 11 : 12, color: maj() ? K.ink : K.bad, bold: true });
        diagram(c, [small ? 6 : 40, top, half - (small ? 8 : 50), bot], false, sweep, small);
        c.save(); if (!maj()) c.globalAlpha = 0.28; diagram(c, [half + (small ? 8 : 50), top, W - (small ? 4 : 40), bot], true, maj() ? sweep : 1, small); c.restore();
        c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(half, 4); c.lineTo(half, bot + 4); c.stroke();
        U.arrow(c, small ? half - 30 : half - 34, bot + 14, small ? half + 32 : half + 40, bot + 14, { color: K.sub, width: 1.5, head: 8 }); U.label(c, 'Time', small ? half - 46 : half - 52, bot + 14, { size: 11, color: K.sub });
        /* energy sum of the 2 electrons */
        var y0 = bot + (small ? 44 : 48), ax = U.axes(c, { box: [small ? 40 : 56, y0, W - (small ? 14 : 22), H - 44], x: [0, 1.14], y: [1, 1e7], ylog: true, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [1, 1e2, 1e4, 1e6], xlabel: small ? 'Energy sum of 2 electrons ÷ total energy *Q*' : 'Energy sum of the 2 electrons ÷ *Q* (total energy released)', ylabel: 'Counts (log scale)' });
        var s = data(res()), tot = [], z = [], e = s.edges;
        s.two.forEach(function (n, i) { var a = Math.floor(n * load + 1e-9), b = maj() ? Math.floor(s.zero[i] * load + 1e-9) : 0; tot.push(a + b); z.push(b); });
        /* bars start slightly below 1 count; empty bins are not drawn */
        function bars(n, col, wmin) { c.fillStyle = col; n.forEach(function (v, i) { if (v < 1 || e[i] < 0) return; var a = ax.X(e[i]), w = Math.max(wmin, ax.X(e[i + 1]) - a), y = v < 1.5 ? ax.box[3] - 5 : ax.Y(v); c.fillRect((ax.X(e[i]) + ax.X(e[i + 1])) / 2 - w / 2, y, w, ax.box[3] - y); }); }
        c.save(); c.beginPath(); c.rect(ax.box[0], ax.box[1], ax.box[2] - ax.box[0], ax.box[3] - ax.box[1]); c.clip(); bars(tot, TEAL, 1); bars(z, RED, res() < 0.01 ? 4 : 1); c.restore();
        c.strokeStyle = RED; c.lineWidth = 1.2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(ax.X(1), y0 - 2); c.lineTo(ax.X(1), ax.box[3]); c.stroke(); c.setLineDash([]);
        U.label(c, '*Q*', ax.X(1), y0 - 11, { size: 13, bold: true, color: RED });
        U.label(c, small ? 'Smooth distribution (2νββ)' : W < 620 ? 'Shared energy → smooth distribution' : 'Energy shared with antineutrinos → smooth distribution', ax.X(0.42), ax.box[3] - (small ? 14 : 18), { size: small ? 11 : 13, bold: true, color: '#fff', halo: false });
        if (maj() && load === 1) { var w = M.window(res()); U.label(c, w.seen ? (W < 620 ? 'Full energy → peak' : 'Electrons take all the energy → peak') : 'Red peak is buried', ax.X(1) - 8, y0 + (W < 300 ? 6 : small ? 10 : 14), { size: small ? 11 : 13, bold: true, color: RED, align: 'right' }); }
      }
    });
    S.caption('By convention, the arrows on the lines show the flow of particles, and antiparticles are drawn against time (both ' + U.html(NB + '_{e}') + ' leave to the right). Whether the neutrino is its own antiparticle <b>has not yet been settled by experiment</b>. 0<i>νββ</i> has not been found either. The number of <b style="color:' + RED + '">red</b> counts (one millionth of the teal) is an assumed value, and the data are synthetic data for teaching purposes.');
    S.main('▶ Collect decays', function () { go(); });
    S.choice({ id: 'nature', label: 'If the neutrino and antineutrino are…', value: 'majorana', options: [{ value: 'dirac', label: 'Different', sub: 'Dirac particle' }, { value: 'majorana', label: 'The same', sub: 'Majorana particle' }], onChange: again });
    S.choice({ id: 'res', label: 'Detector material (energy blur)', value: '0.0015', options: [{ value: '0.0015', label: 'Ge', sub: 'high-purity, <span class="nb">blur 0.15%</span>' }, { value: '0.03', label: 'Liquid Xe', sub: 'blur 3%' }, { value: '0.11', label: 'Scintillator', sub: 'liquid, <span class="nb">blur 11%</span>' }], onChange: again });
    S.readout(function () {
      var w = M.window(res()), done = load === 1;
      return [{ label: 'Red around <i>Q</i> (0<i>νββ</i>)', value: done ? (maj() ? 'about ' + Math.round(w.S) : '0') + ' counts' : '—', note: 'average number within the width of the blur' },
        { label: 'Teal leaking into the same width (2<i>νββ</i>)', value: done ? (w.B < 0.5 ? 'almost 0 counts' : 'about ' + (w.B > 1000 ? U.fmt(w.B, 2) : Math.round(w.B)) + ' counts') : '—', note: 'increases with the blur' },
        { label: 'Red peak', value: !done ? '—' : !maj() ? 'does not appear' : w.seen ? 'visible' : 'buried, not visible', note: 'after collecting 100 million decays' }];
    });
    S.reset(function () { sweep = 1; load = 1e-3; });
    function cond(n, r) { S.controls.nature.set(n); S.controls.res.set(r); }
    S.tries([
      { label: 'If it is its own antiparticle', look: 'In the upper right diagram, look at where the neutrino line is joined inside and does not go out. Then look at the position of <i>Q</i> in the graph below.', run: function (done) { cond('majorana', '0.0015'); go(done); },
        learned: 'The antineutrino emitted at one vertex is absorbed at the other as a neutrino, so none go out. The 2 electrons take all the energy, and a sharp peak rises at <i>Q</i>. Only 2 electrons are added, so the lepton number increases by 2.' },
      { label: 'If it is a different particle', look: 'Collect the same number with the same detector. See whether anything appears at <i>Q</i>.', run: function (done) { cond('dirac', '0.0015'); go(done); },
        learned: 'Both antineutrinos always go out, so only the smooth distribution remains. If a peak at <i>Q</i> is found, we can say that the neutrino is its own antiparticle. Not finding one does not prove that they are different particles.' },
      { label: 'With a blurry detector', look: 'Keep the neutrino as its own antiparticle and set the energy blur to 11%. See what happens to the red peak.', run: function (done) { cond('majorana', '0.11'); go(done); },
        learned: 'The end of the teal distribution spreads out to <i>Q</i>, and the red peak is buried. Detector materials with a small blur (such as single crystals of high-purity Ge) are one of the keys to this search.' }
    ]);
  }

  EPPUI.boot({
    name: 'neutrino', title: 'Neutrinos that change flavor in flight', lead: 'See in pictures why a neutrino changes to another flavor (type) in flight, and how experiments test whether it is its own antiparticle.',
    links: [{ href: '../ch14_neutrino_majorana.html#sec14-2', label: 'Section 14.2' }, { href: '../ch14_neutrino_majorana.html#sec14-5', label: 'Section 14.5' }, { href: '../ch14_neutrino_majorana.html#sec14-7', label: 'Section 14.7' }],
    scenes: [
      { key: 'two', tab: 'Changing flavor', title: 'Does a neutrino change flavor in flight?', lead: 'Launch neutrinos born in one flavor (type) toward a distant detector. Each one is a superposition of two waves, and the shift between the waves changes the flavor.', setup: setupTwo },
      { key: 'three', tab: 'Three flavors', title: 'Which flavor did the missing neutrinos become?', lead: 'See how neutrinos that start as muon flavor move among the electron, muon, and tau flavors.', setup: setupThree },
      { key: 'majorana', tab: 'Its own antiparticle?', title: 'Is the neutrino its own antiparticle?', lead: 'Collect 100 million decays in which a nucleus emits 2 electrons, and see whether a peak rises at the end of the energy range. The answer is not yet known.', setup: setupMaj }
    ]
  });
})();
