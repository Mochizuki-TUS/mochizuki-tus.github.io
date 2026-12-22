/* running.ui.js - screening, antiscreening, and string breaking: pictures, controls, and motion of the scenes */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_RUNNING, K = U.color;
  var GL = '#6c3483', RED = '#c0392b', NAVY = '#1a5276', TAU = 2 * Math.PI;   /* gluon: purple; + and red color charge: red; −: navy */

  /* ---------------- shared drawing ---------------- */
  function circ(c, x, y, r, fill, line, w) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w || 1.5; c.stroke(); } }
  function ball(c, x, y, r, txt, o) { circ(c, x, y, r, o.open ? '#fff' : o.color, o.color, o.w || 1.8); U.label(c, txt, x, y, { size: o.size || r * 1.25, bold: true, color: o.open ? o.color : '#fff', halo: false, box: false }); }
  function coil(c, x0, y0, x1, y1, r, w) {                    /* gluon: a coiled line */
    var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = Math.max(2, Math.round((L - 2 * r) / 6)), i, N = n * 14;
    c.save(); c.strokeStyle = GL; c.lineWidth = w || 2; c.lineJoin = 'round'; c.beginPath();
    for (i = 0; i <= N; i++) { var t = i / N, f = t * n * TAU, a = r + (L - 2 * r) * t - r * Math.cos(f), b = r * Math.sin(f), x = x0 + ux * a - uy * b, y = y0 + uy * a + ux * b; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke(); c.restore();
  }
  /* Draw the columns of pairs (result of EPP_RUNNING.columns). Marks whose center is inside pr are dark, the others pale. A gold ring marks the head. The drawn marks are kept in cv.eppMarks */
  function drawPairs(c, q, pairs, angle, pr, near, far, o) {
    var b = q.b, marks = [];
    function at(rho, k, side) { var a = angle(k) + side * Math.asin(Math.min(0.9, (b + 1) / rho)); return [rho * Math.cos(a), -rho * Math.sin(a)]; }
    pairs.forEach(function (p) {
      var n = at(p.near, p.col, p.side), f = at(p.far, p.col, p.side), mx = (n[0] + f[0]) / 2, my = (n[1] + f[1]) / 2, w = o.turn ? o.turn(p) : 0;
      function rot(v) { var x = v[0] - mx, y = v[1] - my; return [q.cx + mx + x * Math.cos(w) - y * Math.sin(w), q.cy + my + x * Math.sin(w) + y * Math.cos(w)]; }
      n = rot(n); f = rot(f); var In = Math.hypot(n[0] - q.cx, n[1] - q.cy) <= pr + 1e-6, Fi = Math.hypot(f[0] - q.cx, f[1] - q.cy) <= pr + 1e-6;
      c.save(); c.globalAlpha = In ? 1 : 0.35; c.lineCap = 'round'; c.strokeStyle = '#a9b4bb'; c.lineWidth = 2 * b + 4; c.beginPath(); c.moveTo(n[0], n[1]); c.lineTo(f[0], f[1]); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2 * b + 2; c.stroke(); c.restore();
      [[f, far, Fi, 0], [n, near, In, p.m === 0 && In && o.gold]].forEach(function (e) {
        c.save(); if (!e[2]) c.globalAlpha = 0.35; if (e[3]) circ(c, e[0][0], e[0][1], b + 3, 'rgba(255,196,40,1)');
        ball(c, e[0][0], e[0][1], b, e[1].t, { color: e[1].c, open: e[1].open, size: b * 1.6, w: 1.2 }); c.restore();
        marks.push({ x: e[0][0] - q.cx, y: e[0][1] - q.cy, t: e[1].t, on: e[2] });
      });
    });
    return marks;
  }
  /* Layout: for W >= 560 the round map is on the left, the count and graph on the right; on narrow screens they are stacked */
  function layout(W, H) {
    if (W >= 560) { var s = Math.min(H, W * 0.5); return { wide: true, cx: s / 2 + 4, cy: H / 2 + 8, R: s / 2 - 42, b: 7, step: 27, core: 17, tok: [s + 34, 58], tr: Math.min(11, (W - s - 90) / 30), box: [s + 62, 150, W - 18, H - 46] }; }
    var R = Math.min(W * 0.29, 108); return { wide: false, cx: W / 2, cy: R + 32, R: R, b: 5.3, step: 20, core: 14, tok: [14, 2 * R + 84], tr: 9, box: [46, 2 * R + 154, W - 14, H - 42] };
  }
  function scaleMap(q, r0, r1) { return function (r) { return q.core + 8 + (q.R - q.core - 8) * Math.log(r / r0) / Math.log(r1 / r0); }; }
  function tokens(c, q, title, n, col, sign, off, tail) {      /* Picture of the subtraction: off of the n marks are crossed out. n − off is the total counted from the marks inside the sphere */
    U.label(c, title, q.tok[0], q.tok[1] - (q.wide ? 26 : 20), { size: q.wide ? 13 : 12, align: 'left', bold: true });
    var r = q.tr, i, x;
    for (i = 0; i < n; i++) {
      x = q.tok[0] + r + i * (2 * r + 3); var gone = i >= n - off;
      ball(c, x, q.tok[1], r - 1, sign, { color: gone ? '#b8c0c6' : col, open: gone, size: r * 1.5 });
      if (gone) { c.strokeStyle = K.bad; c.lineWidth = 2; c.beginPath(); c.moveTo(x - r, q.tok[1] + r); c.lineTo(x + r, q.tok[1] - r); c.stroke(); }
    }
    U.label(c, tail, q.tok[0], q.tok[1] + (q.wide ? 24 : 20), { size: q.wide ? 12 : 11, align: 'left', color: K.sub });
  }
  function probe(c, q, rho, col, tint) { circ(c, q.cx, q.cy, rho, tint); c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, rho, null, col, 2.4); c.restore(); }
  function ray(c, q, rho, col) { if (rho > q.core + 16) U.arrow(c, q.cx + q.core, q.cy, q.cx + rho, q.cy, { color: col, width: 2, head: 9 }); }
  function fm(r) { return U.html(U.fmt(r, r >= 100 ? 3 : 2)) + ' fm'; }
  function energy(r) { var q = M.Q(r); return q >= 1000 ? U.fmt(q / 1000, 2) + ' TeV' : q >= 1 ? U.fmt(q, q >= 100 ? 3 : 2) + ' GeV' : q >= 1e-3 ? U.fmt(q * 1000, 2) + ' MeV' : U.fmt(q * 1e6, 2) + ' keV'; }

  /* =================================================================
     Scene 1: Does a charge look stronger up close?
     ================================================================= */
  function setupScreen(S) {
    var NEAR = M.dist(M.MZ), FAR = 1e4, N = 8, Z = 12, starts = M.screenStarts(N, NEAR), align = 1;   /* Z: number of marks for the central charge. N: number of canceling columns (Z − N remains even far away) */
    var order = [0, 4, 6, 2, 7, 5, 1, 3], rnd = U.rng(5), tilt = [];     /* order that spreads the column starts around, and random tilts before alignment */
    for (var i = 0; i < 80; i++) tilt.push((rnd() - 0.5) * 2 * Math.PI);
    var xs = [], ys = []; for (i = 0; i <= 120; i++) { var rr = NEAR * Math.pow(FAR / NEAR, i / 120); xs.push(rr); ys.push(M.alphaRatio(rr)); }
    var inner = null;                                     /* number of marks now drawn inside the sphere (counted from the picture) */
    function sum(g) { return Z - g.near + g.far; }         /* central charge Z minus the net marks inside the sphere (in units with the sign of the center) */
    function tail(g) { var s = S.get('sign'), p = s < 0 ? g.near : g.far, m = s < 0 ? g.far : g.near, h = s < 0 ? '−' : '+'; return 'center ' + h + Z + '; inside: ' + p + ' (+), ' + m + ' (−); total ' + h + sum(g); }

    S.canvas({
      aspect: 0.56, narrow: 1.48, maxHeight: 500, minHeight: 330,
      label: function () { var g = inner; return 'Schematic of electron–positron pairs lined up around a charge. Viewing distance ' + U.fmt(S.get('r'), 3) + ' fm. ' + (align === 1 && g ? tail(g) : 'The pairs are still turning into line'); },
      draw: function (c, W, H) {
        var q = layout(W, H), r = S.get('r'), rho = scaleMap(q, NEAR, FAR), pr = rho(r), sg = S.get('sign');
        var near = sg < 0 ? { t: '+', c: RED } : { t: '−', c: NAVY }, far = sg < 0 ? { t: '−', c: NAVY } : { t: '+', c: RED }, col = sg < 0 ? NAVY : RED;
        probe(c, q, pr, K.accent, 'rgba(14,107,123,.09)');
        /* columns of pairs: outward from the starting distance, with ends next to each other */
        var pairs = M.columns(starts.map(function (s) { return rho(s); }), q.R, q.step);
        var marks = drawPairs(c, q, pairs, function (k) { return (22.5 + 45 * order[k]) * Math.PI / 180; }, pr, near, far, { gold: align === 1, turn: function (p) { return (1 - align) * tilt[(p.col * 7 + p.m) % 80]; } });
        inner = { near: 0, far: 0 }; marks.forEach(function (m) { if (m.on) inner[m.t === near.t ? 'near' : 'far']++; });
        S.cv.eppMarks = { marks: marks, pr: pr };           /* list of the marks in the picture (to check that the counts agree with the label) */
        c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, pr, null, K.accent, 2.4); c.restore();
        ball(c, q.cx, q.cy, q.core, (sg < 0 ? '−' : '+') + Z, { color: col, size: q.core * 0.85 });
        ray(c, q, pr, K.accent);
        U.label(c, 'Viewing distance *r* = ' + U.fmt(r, r >= 100 ? 3 : 2) + ' fm', q.wide ? 8 : 6, 13, { size: q.wide ? 14 : 12.5, align: 'left', bold: true, color: K.accent });
        tokens(c, q, W < 330 ? 'Charge inside (real change ≤ 2%)' : 'Charge inside (exaggerated; real change ≤ 2%)', Z, col, sg < 0 ? '−' : '+', align === 1 ? Z - sum(inner) : 0, align === 1 ? tail(inner) : align < 0.5 ? 'Random directions: on average, no cancellation' : 'As the pairs line up, cancellation begins');
        var ax = U.axes(c, { box: q.box, x: [NEAR, FAR], y: [1, 1.02], xlog: true, xticks: [0.01, 1, 100, 1e4], yticks: [1, 1.01, 1.02], xlabel: '← near  distance *r* [fm]  far →', ylabel: 'Strength *α*(*r*)/*α*(∞)' });
        ax.vline(386, { color: K.faint });
        ax.line(xs, ys, { color: NAVY, width: 3 });
        U.label(c, '386 fm', ax.X(386), ax.box[1] + (q.wide ? 34 : 9), { size: 11, color: K.sub });
        if (align === 1) { ax.point(r, M.alphaRatio(r), { color: K.accent, r: 7 }); }
      }
    });
    S.caption('<b style="color:' + RED + '">+</b> positron; <b style="color:' + NAVY + '">−</b> electron; <b style="color:#e0a000">●</b> head of a column, with no partner next to it. Dark marks: inside the sphere. Circle: schematic (log scale), change exaggerated. Graph: calculated values.');
    S.main('▶ Move closer', function () { var r = S.get('r'); zoom(r < NEAR * 1.05 ? FAR : r, NEAR); });
    function zoom(a, b, done) { align = 1; S.anim(4200, function (t) { S.controls.r.set(t === 1 ? b : a * Math.pow(b / a, t)); }, done); }
    S.slider({ id: 'r', label: 'Viewing distance <i>r</i>', min: NEAR, max: FAR, value: 386, log: true, format: fm, onChange: function () { align = 1; } });
    S.choice({ id: 'sign', label: 'Charge at the center', value: -1, options: [{ value: -1, label: 'Electron (−)', icon: ico(NAVY, '−') }, { value: 1, label: 'Positron (+)', icon: ico(RED, '+') }], onChange: function () { align = 1; } });
    function ico(col, t) { return U.svg.html(28, 26, function (g) { U.svg.el(g, 'circle', { cx: 14, cy: 13, r: 11, fill: col }); U.svg.label(g, t, 14, 13, { color: '#fff', bold: true, size: 16, halo: false }); }); }
    S.readout(function () {
      var r = S.get('r'), up = 100 * (M.alphaRatio(r) - 1);
      return [{ label: 'Strength of the electric force <i>α</i> (electron pairs only)', value: 'about 1/' + U.fmt(M.alphaInv(r), 3), note: 'far away it is 1/137 (fine-structure constant); with pairs of all charged particles, 1/129 at 0.0022 fm' },
        { label: 'Compared with the value far away', value: up < 0.05 ? 'almost the same' : 'about ' + U.fmt(up, 2) + '% stronger', note: 'electron pairs only; with all pairs, about 6% stronger at 0.0022 fm' },
        { label: 'Energy needed to see this distance', value: 'about ' + energy(r), note: 'the closer you look, the higher the energy you need' }];
    });
    S.reset(function () { align = 1; });
    S.tries([
      { label: 'The moment a charge is placed', look: 'Watch how the randomly oriented pairs line up. Which charge is at the end nearer the center?',
        run: function (done) { S.controls.sign.set(-1); S.controls.r.set(386); align = 0; S.anim(2200, function (t) { align = t; }, done, { ease: true }); },
        learned: 'The electron (−) attracts the positron (+) side of each pair. Neighboring + and − cancel, and the + at the head of each column remains. The charge seen from outside is smaller than the central charge by that amount (screening).' },
      { label: 'Get very close with an accelerator', look: 'The sphere shrinks. Watch the numbers of + and − inside it, the total, and the point on the graph.',
        run: function (done) { S.controls.sign.set(-1); zoom(386, NEAR, done); },
        learned: function () { return 'As you get closer, you enter the cloud of pairs, less is canceled, and the electric force looks stronger. At ' + U.fmt(NEAR, 2) + ' fm (the distance that corresponds to the <i>Z</i> boson mass, 91 GeV), 1/137 became 1/' + U.fmt(M.alphaInv(NEAR), 3) + '. This calculation includes electron pairs only. With pairs of muons, quarks, and so on, it becomes 1/129.'; } },
      { label: 'Move far away', look: 'Move from 1 fm to 10000 fm. See where the graph becomes flat.',
        run: function (done) { S.controls.sign.set(-1); zoom(1, FAR, done); },
        learned: 'Beyond about 386 fm (the reduced Compton wavelength of the electron), the value stays at 1/137. The electric force does not vanish; it remains with a fixed strength.' }
    ]);
  }

  /* =================================================================
     Scene 2: Is the color force stronger near or far?
     ================================================================= */
  function setupAsym(S) {
    var NEAR = 0.0002, FAR = 0.197, EDGE = 1, NG = 11, Z = 4, glue = M.cloudStarts(NG, NEAR, FAR);
    function nf() { return S.get('world') === 'real' ? null : S.get('nf'); }
    function curve(f) { var xs = [], ys = []; for (var i = 0; i <= 100; i++) { var r = NEAR * Math.pow(FAR / NEAR, i / 100), a = M.alphas(M.Q(r), f); xs.push(r); ys.push(a > 0.8 ? null : a); } return [xs, ys]; }
    var real = curve(null);
    function terms(r) { var f = nf(), k = f == null ? M.flavors(M.Q(r)) : f; return { k: k, q: M.quarkTerm(k).toFixed(1), up: M.beta0(k) > 0 }; }     /* the label and the readout use the same numbers */
    function val(r) { return M.alphas(M.Q(r), nf()); }

    S.canvas({
      aspect: 0.56, narrow: 1.48, maxHeight: 500, minHeight: 330,
      label: function () { var r = S.get('r'), v = val(r); return 'Schematic of the cloud of gluons around a quark. Viewing distance ' + U.fmt(r, 2) + ' fm. Strength of the color force: ' + (v > 1 ? 'more than 1, so this formula cannot be used' : 'about ' + U.fmt(v, 2)); },
      draw: function (c, W, H) {
        var q = layout(W, H), r = S.get('r'), rho = scaleMap(q, NEAR, FAR), pr = rho(r), f = nf(), P = M.quarkStarts(f, NEAR, FAR), T = terms(r);
        circ(c, q.cx, q.cy, q.R + (q.wide ? 34 : 22), '#eef0f1'); circ(c, q.cx, q.cy, q.R, '#fff');
        probe(c, q, pr, GL, 'rgba(108,52,131,.09)');
        var used = []; for (var u = q.core; u <= q.R; u += 10) used.push([u, 0]);      /* things already placed (arrow, pairs); gluons are kept away from them */
        drawPairs(c, q, M.columns(P.map(function (s) { return rho(s); }), q.R, q.step), function (k) { return P.length > 1 ? ((k * (P.length % 5 ? 5 : 3)) % P.length + 0.5) / P.length * TAU : 2; }, pr, { t: 'q̄', c: '#a06f00', open: true }, { t: 'q', c: NAVY }, { gold: true })
          .forEach(function (m) { used.push([m.x, -m.y]); });
        glue.forEach(function (s0, k) {
          var d = rho(s0), best = -1, a = 0, len = q.wide ? 26 : 20;
          for (var j = 0; j < 48; j++) { var b = 0.62 + k * 2.39996 + j * TAU / 48, near = 1e9; used.forEach(function (p) { near = Math.min(near, Math.hypot(p[0] - d * Math.cos(b), p[1] - d * Math.sin(b))); }); near = Math.min(near, 34); if (near > best + 0.5) { best = near; a = b; } }
          used.push([d * Math.cos(a), d * Math.sin(a)]);
          var x = q.cx + d * Math.cos(a), y = q.cy - d * Math.sin(a), tx = -Math.sin(a) * len / 2, ty = -Math.cos(a) * len / 2;
          c.save(); if (s0 > r * 1.0001) c.globalAlpha = 0.3; else { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x, y, len * 0.5, 0, TAU); c.fill(); }
          coil(c, x - tx, y - ty, x + tx, y + ty, q.wide ? 5 : 4, q.wide ? 2.2 : 1.8); c.restore();
        });
        c.save(); c.setLineDash(U.dash.dashed); circ(c, q.cx, q.cy, pr, null, GL, 2.4); c.restore();
        U.label(c, 'confinement region', q.cx, q.cy + q.R + (q.wide ? 17 : 11), { size: q.wide ? 12 : 11, color: K.sub });
        ball(c, q.cx, q.cy, q.core, 'q', { color: NAVY });
        ray(c, q, pr, GL);
        U.label(c, 'Viewing distance *r* = ' + U.fmt(r, 2) + ' fm', q.wide ? 8 : 6, 13, { size: q.wide ? 14 : 12.5, align: 'left', bold: true, color: GL });
        gauge(c, q, r, T);
        var ax = U.axes(c, { box: q.box, x: [NEAR, EDGE], y: [0, 0.5], xlog: true, xticks: [0.001, 0.01, 0.1, 1], yticks: [0, 0.2, 0.4], xlabel: '← near  distance *r* [fm]  far →', ylabel: 'Strength *α*_{s}(*r*)' });
        c.fillStyle = '#eceff0'; c.fillRect(ax.X(FAR), q.box[1], q.box[2] - ax.X(FAR), q.box[3] - q.box[1]);
        if (q.wide || !(val(r) > 1)) U.label(c, 'confined', (ax.X(FAR) + q.box[2]) / 2, (q.box[1] + q.box[3]) / 2, { size: 11, color: K.sub, halo: false });
        ax.line(real[0], real[0].map(function (d) { return M.ALPHA0 * M.alphaRatio(d); }), { color: '#b9770e', width: 2.4, dash: U.dash.dashed });
        var low = !q.wide && f >= 17;      /* where the label would meet the curve at the right end, write it at the upper left as a legend */
        U.label(c, q.wide ? 'electric force *α* (almost flat)' : low ? '- - electric force *α*' : 'electric force *α*', low ? ax.X(NEAR) + 6 : ax.X(FAR) - 4, low ? ax.Y(0.24) : ax.Y(0) - (q.wide ? 13 : 10), { size: 11, align: low ? 'left' : 'right', color: '#8a5806' });
        if (f != null) { ax.line(real[0], real[1], { color: K.ghost, width: 3 }); }
        var me = curve(f); ax.line(me[0], me[1], { color: GL, width: 3 });
        var v = val(r); if (v <= 0.5) ax.point(r, v, { color: GL, r: 7 });
        else { var tx0 = ax.X(r), ty0 = q.box[1]; c.fillStyle = GL; c.beginPath(); c.moveTo(tx0, ty0 + 1); c.lineTo(tx0 - 7, ty0 + 13); c.lineTo(tx0 + 7, ty0 + 13); c.closePath(); c.fill(); U.label(c, v > 1 ? 'above 1' : 'about ' + U.fmt(v, 2), tx0 + (v > 1 ? 5 : -11), ty0 + (q.wide ? 30 : 25), { size: q.wide ? 12 : 11, align: v > 1 ? 'left' : 'right', bold: true, color: GL }); }
        if (f != null) U.label(c, (W < 330 ? 'If ' : 'If ') + f + (f === 1 ? ' flavor' : ' flavors') + ' (gray: real)', q.box[0] + 6, q.box[1] + 10, { size: 12, align: 'left', bold: true, color: GL });
      }
    });
    /* Bar of the subtraction: length = central color charge Z + added effect − subtracted effect. The tick line is the length at the nearest distance */
    function gauge(c, q, r, T) {
      var x = q.tok[0], y = q.tok[1], w = q.wide ? Math.min(300, q.box[2] - x) : q.box[2] - x - 4, u = w / (Z + NG), add = Z + NG * Math.log(r / NEAR) / Math.log(FAR / NEAR), sub = M.quarkSum(r, nf(), NEAR, FAR), left = Math.max(0, add - sub), h = q.wide ? 9 : 7;
      U.label(c, 'Color charge in the sphere (exaggerated)', x, y - (q.wide ? 26 : 20), { size: q.wide ? 13 : 12, align: 'left', bold: true });
      c.fillStyle = '#eef0f1'; c.fillRect(x, y - h, w, 2 * h); c.fillStyle = GL; c.fillRect(x, y - h, left * u, 2 * h);
      c.save(); c.beginPath(); c.rect(x + left * u, y - h, (add - left) * u, 2 * h); c.fillStyle = '#fff'; c.fill(); c.clip(); c.strokeStyle = K.bad; c.lineWidth = 1.5; c.beginPath(); for (var i = -h * 2; i < w; i += 6) { c.moveTo(x + i, y + h); c.lineTo(x + i + 2 * h, y - h); } c.stroke(); c.restore();
      c.strokeStyle = GL; c.lineWidth = 1.2; c.strokeRect(x, y - h, add * u, 2 * h);
      c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(x + Z * u, y - h - 4); c.lineTo(x + Z * u, y + h + 4); c.stroke();
      U.label(c, 'Effects at this distance: add 11, subtract ' + T.q, x, y + (q.wide ? 24 : 19), { size: q.wide ? 12 : 11, align: 'left' });
      U.label(c, 'Marks roughly show effects, not particle counts', x, y + (q.wide ? 42 : 34), { size: q.wide ? 12 : 11, align: 'left', color: K.sub });
    }
    S.caption('<b style="color:' + GL + '">Purple coils</b>: gluons (add); <b style="color:#e0a000">●</b> antiquarks <i>q̄</i> (subtract). Bar: purple = remaining color charge, hatched = subtracted, black line = length at the nearest distance. Circle: schematic (log scale). Graph: calculated values.');
    S.main('▶ Move away', function () { var r = S.get('r'); go(null, r > FAR * 0.95 ? NEAR : r); });
    function go(done, from) { var a = from || NEAR; S.anim(4200, function (t) { S.controls.r.set(t === 1 ? FAR : a * Math.pow(FAR / a, t)); }, done); }
    S.slider({ id: 'r', label: 'Viewing distance <i>r</i>', min: NEAR, max: FAR, value: 0.02, log: true, format: fm });
    S.choice({ id: 'world', label: 'Number of quark flavors', value: 'real', options: [{ value: 'real', label: 'Real world', sub: '3–5 flavors, more at short distance' }, { value: 'if', label: 'What-if world', sub: 'set with the slider' }] });
    S.slider({ id: 'nf', label: 'What if there were <i>n</i><sub>f</sub> quark flavors?', min: 0, max: 20, step: 1, value: 5, format: function (v) { return v + (v === 1 ? ' flavor' : ' flavors'); }, onChange: function () { S.controls.world.set('if'); } });
    S.readout(function () {
      var r = S.get('r'), v = val(r), T = terms(r);
      return [{ label: 'Strength of the color force (strong coupling constant <i>α</i><sub>s</sub>)', value: v > 1 ? 'above 1' : 'about ' + U.fmt(v, 2), note: v > 1 ? 'too strong for this formula to be used' : 'about ' + U.fmt(v / (M.ALPHA0 * M.alphaRatio(r)), 2) + ' times the electric force <i>α</i>' },
        { label: 'As you move away', value: T.up ? 'stronger (antiscreening)' : 'weaker (screening)', note: 'competing effects: gluons add 11, quarks (' + T.k + (T.k === 1 ? ' flavor' : ' flavors') + ') subtract ' + T.q },
        { label: 'Energy needed to see this distance', value: 'about ' + energy(r), note: 'the closer you look, the higher the energy you need' }];
    });
    S.reset(function () {});
    S.tries([
      { label: 'Move away from a quark', look: 'In the real world, move out to 0.2 fm, about one-fourth of the proton radius. Watch the purple marks and bar grow and the point move on the graph.',
        run: function (done) { S.controls.world.set('real'); go(done); },
        learned: function () { return 'The farther you are, the more gluon color charge is inside the sphere, and the stronger the color force. The strength goes from ' + U.fmt(M.alphas(M.MZ), 2) + ' at 0.0022 fm to ' + U.fmt(M.alphas(1), 2) + ' at 0.2 fm, a factor of about 3. Conversely, it is weaker at short distance, and quarks become nearly free (asymptotic freedom). This formula can be used only up to here.'; } },
      { label: 'What if there were 20 flavors?', look: 'A world with more quark flavors. Watch the hatched part of the bar (what is subtracted) and the slope of the curve.',
        run: function (done) { S.controls.world.set('if'); S.controls.nf.set(20); go(done); },
        learned: 'The subtracted effect, 13.3, exceeds the added effect, 11, and the force became weaker with distance, just like the electric force. The switch comes at 17 flavors. With the real 3–5 flavors (6 in all), the gluons win.' },
      { label: 'What if there were 0 flavors?', look: 'A world of gluons only. See how the curve differs from the gray one (real world).',
        run: function (done) { S.controls.world.set('if'); S.controls.nf.set(0); go(done); },
        learned: 'Nothing is subtracted, so as you move away the force grows faster than in the real world. On the way it exceeds 1, and this formula can no longer be used.' }
    ]);
  }

  /* =================================================================
     Scene 3: If you pull quarks apart, can you get just one?
     ================================================================= */
  function setupString(S) {
    var RMIN = 0.2, RMAX = 1.6, R0 = 0.4, RB = M.breakR(), geo = { s: 1, cx: 0, y: 0 }, mode = function () { return S.get('kind'); };
    var lines = [0.28, 0.62, 1.0, 1.42, 1.9, 2.45].map(function (th) { return M.fieldLine(1, th, 0.03, 9); });    /* shapes with half the distance = 1; scaled to the current distance */
    function broken(r) { return mode() === 'color' && r >= RB; }

    var f = S.canvas({
      aspect: 0.6, narrow: 1.12, maxHeight: 450, minHeight: 340,
      label: function () { var r = S.get('r'); return mode() === 'color' ? (broken(r) ? 'Picture of a broken string and 2 mesons' : 'Picture of a quark and an antiquark joined by one string') + '. Distance ' + U.fmt(r, 2) + ' fm' : 'Picture of electric field lines spreading around a positron and an electron. Distance ' + U.fmt(r, 2) + ' fm'; },
      draw: function (c, W, H) {
        var small = W < 560, r = S.get('r'), top = Math.round(H * (small ? 0.45 : 0.5)), y = top * 0.5, br = small ? 14 : 18;
        geo = { s: Math.min(430, (W - 2 * br - 24) / RMAX), cx: W / 2, y: y };
        var xl = W / 2 - r * geo.s / 2, xr = W / 2 + r * geo.s / 2;
        c.fillStyle = '#f7f9fa'; c.fillRect(0, 0, W, top);
        if (mode() === 'color') colorPart(c, W, top, y, br, xl, xr, r, small); else elPart(c, W, top, y, br, xl, xr, r, small);
        /* dimension line for the distance */
        var yd = top - 17; c.strokeStyle = K.faint; c.lineWidth = 1; c.beginPath(); [xl, xr].forEach(function (x) { c.moveTo(x, y + br + (broken(r) ? 40 : 3)); c.lineTo(x, yd + 5); }); c.stroke();
        var mid = '*r* = ' + r.toFixed(2) + ' fm', wd = U.textWidth(c, mid, 12.5, true) / 2 + 6;
        if (xr - xl > 2 * wd + 30) { U.arrow(c, W / 2 - wd, yd, xl, yd, { color: K.sub, width: 1.6, head: 8 }); U.arrow(c, W / 2 + wd, yd, xr, yd, { color: K.sub, width: 1.6, head: 8 }); }
        U.label(c, mid, W / 2, yd, { size: 12.5, bold: true });
        graph(c, [small ? 46 : 64, top + 32, W - 16, H - 44], r, small);
      }
    });
    function tube(c, a, b, y, br) {                      /* tube of gathered color field lines (string) */
      var x0 = a + br * 0.7, x1 = b - br * 0.7, L = x1 - x0, w = (br < 16 ? 10 : 13) * Math.min(1, L / 30); if (L < 4) return;
      function env(t) { return Math.pow(1 - Math.pow(Math.abs(2 * t - 1), 6), 0.5); }
      function path(k, rev) { for (var i = 0; i <= 40; i++) { var t = rev ? 1 - i / 40 : i / 40, x = x0 + L * t, yy = y + k * w * env(t); if (i || rev) c.lineTo(x, yy); else c.moveTo(x, yy); } }
      c.beginPath(); path(-1); path(1, true); c.closePath(); c.fillStyle = 'rgba(108,52,131,.16)'; c.fill();
      c.strokeStyle = GL; c.lineWidth = 1.6; [-0.9, -0.45, 0, 0.45, 0.9].forEach(function (k) { c.beginPath(); path(k); c.stroke(); });
      if (L > 34) for (var j = -1; j <= 1; j++) headAt(c, x0 + L * 0.5 + 5, y + j * w * 0.72, 0, GL);
    }
    function headAt(c, x, y, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(5, 0); c.lineTo(-5, -4); c.lineTo(-5, 4); c.closePath(); c.fill(); c.restore(); }
    function q2(c, x, y, br) { circ(c, x, y, br, '#fff', RED, 3); ['anti', 'red'].forEach(function (t, i) { U.label(c, t, x, y + (i ? 5 : -5) * br / 15, { size: Math.max(10, br * 0.62), bold: true, color: RED, halo: false, box: false }); }); }
    function colorPart(c, W, top, y, br, xl, xr, r, small) {
      if (!broken(r)) {
        tube(c, xl, xr, y, br); ball(c, xl, y, br, 'red', { color: RED, size: br * 0.95 }); q2(c, xr, y, br);
        U.label(c, 'quark *q*', xl - 4, y - br - 13, { size: 12, align: r < 0.55 ? 'right' : 'center' }); U.label(c, 'antiquark *q̄*', xr + 4, y - br - 13, { size: 12, align: r < 0.55 ? 'left' : 'center' });
        U.label(c, 'Color field lines form one tube (a string)', W / 2, 14, { size: small ? 12 : 14, bold: true, color: GL });
        return;
      }
      var l = Math.min(0.4 * geo.s, (xr - xl - 2 * br - 20) / 2), a = xl + l, b = xr - l;
      var k = 1 - (r - RB) / 0.16;
      if (k > 0) { c.save(); c.globalAlpha = k; c.strokeStyle = '#e0a000'; c.lineWidth = 3; c.beginPath(); for (var i = 0; i < 12; i++) { var t = i * TAU / 12, u = br * 1.6, v = br * (2.1 + 0.6 * (i % 2)); c.moveTo(W / 2 + u * Math.cos(t), y + u * Math.sin(t)); c.lineTo(W / 2 + v * Math.cos(t), y + v * Math.sin(t)); } c.stroke(); c.restore(); }
      [[xl, a], [b, xr]].forEach(function (p) {
        c.fillStyle = '#fff'; c.strokeStyle = K.good; c.lineWidth = 1.8; c.beginPath(); c.arc(p[0], y, br + 7, Math.PI / 2, 1.5 * Math.PI); c.arc(p[1], y, br + 7, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.stroke();
        tube(c, p[0], p[1], y, br); ball(c, p[0], y, br, 'red', { color: RED, size: br * 0.95 }); q2(c, p[1], y, br);
        U.label(c, xr - xl - l < 130 ? 'meson' : 'meson (white)', (p[0] + p[1]) / 2, y - br - 21, { size: small ? 11.5 : 13, bold: true, color: K.good });
      });
      [[xl, 'original', '*q*'], [a, 'new', '*q̄*'], [b, 'new', '*q*'], [xr, 'original', '*q̄*']].forEach(function (p, i) { var col = i % 3 ? K.bad : K.ink; U.label(c, p[1], p[0], y + br + 16, { size: small ? 11 : 12, bold: true, color: col }); U.label(c, p[2], p[0], y + br + 31, { size: small ? 12 : 14, bold: true, color: col }); });
      U.label(c, W < 330 ? 'String broken, new pair made (schematic)' : 'String broken: new pair in the middle (schematic)', W / 2, 13, { size: small ? 12 : 14, bold: true, color: K.bad });
    }
    function elPart(c, W, top, y, br, xl, xr, r, small) {
      var h = (xr - xl) / 2, cx = W / 2, col = '#b9770e';
      c.save(); c.beginPath(); c.rect(0, 24, W, top - 54); c.clip(); c.strokeStyle = col; c.lineWidth = 1.6;
      function draw(p, sg) { c.beginPath(); p.forEach(function (v, i) { var X = cx + v[0] * h, Y = y - sg * v[1] * h; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.stroke(); var m = Math.min(Math.floor(p.length / 2), Math.floor(1.15 / 0.03)), a = p[m], b = p[m + 1]; headAt(c, cx + a[0] * h, y - sg * a[1] * h, Math.atan2(-sg * (b[1] - a[1]), b[0] - a[0]), col); }
      lines.forEach(function (p) { draw(p, 1); draw(p, -1); }); draw(straight(), 1); c.restore();
      ball(c, xl, y, br, 'e^{+}', { color: RED, size: br * 0.95 }); ball(c, xr, y, br, 'e^{−}', { color: NAVY, size: br * 0.95 });
      U.label(c, 'Electric field lines spread out and thin out', W / 2, 14, { size: small ? 12 : 14, bold: true, color: '#8a5806' });
    }
    function straight() { var p = []; for (var i = 0; i <= 60; i++) p.push([-1 + i / 30, 0]); return p; }
    function graph(c, box, r, small) {
      var xs = [], i, col = mode() === 'color'; for (i = 0; i <= 90; i++) xs.push(0.1 + 1.6 * i / 90);
      var ax = U.axes(c, { box: box, x: [0, 1.7], y: col ? [-0.4, 1.4] : [-8, 2], xticks: [0, 0.5, 1, 1.5], yticks: col ? [0, 0.5, 1] : [-8, -4, 0], xlabel: (col ? 'Quark–antiquark' : 'Positron–electron') + ' distance *r* [fm]', ylabel: col ? 'Pair energy *V*(*r*) [GeV]' : 'Pair energy *V*(*r*) [MeV]' });
      if (!col) {
        ax.hline(0, { color: K.faint }); ax.line(xs, xs.map(function (x) { return 1000 * M.Ve(x); }), { color: '#b9770e', width: 3 }); ax.point(r, 1000 * M.Ve(r), { color: '#b9770e', r: 7 });
        U.label(c, 'rises more slowly as you pull', ax.X(1.15), ax.Y(1.1), { size: 12, color: '#8a5806' }); return;
      }
      ax.line(xs, xs.map(function (x) { return M.V(x) < M.E_PAIR ? null : M.V(x); }), { color: K.ghost, width: 2.4, dash: U.dash.dashed });
      ax.hline(M.E_PAIR, { color: K.good });
      ax.line(xs.filter(function (x) { return x < RB; }).concat([RB]), xs.filter(function (x) { return x < RB; }).concat([RB]).map(M.V), { color: GL, width: 3 });
      if (broken(r)) ax.line([RB, r], [M.E_PAIR, M.E_PAIR], { color: GL, width: 4 });
      U.label(c, box[2] < 320 ? 'energy for a pair' : 'energy for a new pair', ax.X(0.06), ax.Y(M.E_PAIR) - 10, { size: small ? 11 : 12, align: 'left', color: K.good });
      U.label(c, 'if it did not break', ax.X(1.12), ax.Y(1.18), { size: 11, align: 'right', color: K.sub });
      ax.point(r, broken(r) ? M.E_PAIR : M.V(r), { color: broken(r) ? K.bad : GL, r: 7 });
    }

    /* drag the balls left and right (same as the slider) */
    var cv = f.cv, grab = 0; cv.style.cursor = 'grab';
    function hit(e) { var r = S.get('r') * geo.s / 2; return Math.abs(e.offsetY - geo.y) > 46 ? 0 : Math.abs(e.offsetX - geo.cx + r) < 30 ? -1 : Math.abs(e.offsetX - geo.cx - r) < 30 ? 1 : 0; }
    cv.addEventListener('pointerdown', function (e) { if (e.button) return; grab = hit(e); if (grab) { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } cv.style.cursor = 'grabbing'; } });
    cv.addEventListener('pointermove', function (e) { if (!grab) { cv.style.cursor = hit(e) ? 'grab' : 'default'; return; } S.operate(function () { S.controls.r.set(Math.round(200 * grab * (e.offsetX - geo.cx) / geo.s) / 100); }); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function () { grab = 0; cv.style.cursor = 'default'; }); });

    var capOf = null;
    function setCap() { var m = mode(); if (m === capOf) return; capOf = m; S.caption(m === 'em' ? 'You can also drag the balls left and right. The field lines and the graph are calculated.' : CAP); }
    var CAP = ('You can also drag the balls left and right. The breaking distance is a rough guide (we assume that the string breaks when the energy reaches 0.66 GeV). The thickness of the string is schematic.');
    S.main('▶ Pull them apart', function () { pull(1.5); });
    function pull(to, done) { S.anim(4200, function (t) { S.controls.r.set(U.lerp(R0, to, t)); }, done); }
    S.slider({ id: 'r', label: 'Distance <i>r</i>', min: RMIN, max: RMAX, step: 0.01, value: R0, format: function (v) { return v.toFixed(2) + ' fm'; } });
    S.choice({ id: 'kind', label: 'What to pull apart', value: 'color', options: [{ value: 'color', label: 'Color force', sub: 'quark and antiquark', icon: ic(true) }, { value: 'em', label: 'Electric force', sub: 'positron and electron', icon: ic(false) }] });
    function ic(col) { return U.svg.html(64, 28, function (g) { (col ? [-3, 0, 3] : [-11, 0, 11]).forEach(function (d) { U.svg.el(g, 'path', { d: 'M10 14 Q 32 ' + (14 + (col ? d : 2 * d)) + ' 54 14', fill: 'none', stroke: col ? GL : '#b9770e', 'stroke-width': 1.6 }); }); U.svg.el(g, 'circle', { cx: 9, cy: 14, r: 6, fill: RED }); U.svg.el(g, 'circle', { cx: 55, cy: 14, r: 6, fill: col ? '#fff' : NAVY, stroke: col ? RED : NAVY, 'stroke-width': 2 }); }); }
    function kg(r) { return 1000 * M.ton(M.Fe(r)); }
    setCap();
    S.readout(function () {
      var r = S.get('r'); setCap();
      if (mode() === 'em') return [{ label: 'Pair energy', value: U.mn((1000 * M.Ve(r)).toFixed(1)) + ' MeV', note: 'the unit on the vertical axis (MeV) is 1/1000 of that for the quark pair' }, { label: 'Attractive force', value: 'about ' + U.fmt(kg(r), 2) + ' kg-force', note: 'one-fourth when the distance doubles' }, { label: 'Current state', value: 'can be pulled apart', note: 'far enough away, the force fades to nothing' }];
      if (broken(r)) return [{ label: 'Pair energy', value: 'about 0.66 GeV', note: 'the stored energy has turned into a new quark pair' }, { label: 'Attractive force', value: 'almost 0', note: 'no string joins the original 2 any longer' }, { label: 'Current state', value: '2 mesons', note: 'you cannot take out just 1 quark' }];
      return [{ label: 'Pair energy', value: 'about ' + U.mn(M.V(r).toFixed(2)) + ' GeV', note: 'at 0.66 GeV, a new pair can be made' }, { label: 'Attractive force', value: 'about ' + U.fmt(M.ton(M.F(r)), 2) + ' tonne-force', note: 'until the string breaks, never weaker than about 15 tonne-force' }, { label: 'Current state', value: 'joined by a string', note: 'the farther you pull, the more energy the string stores' }];
    });
    S.reset(function () {});
    S.tries([
      { label: 'Pull until it breaks', look: 'Watch the middle of the string and the moment the point on the graph reaches the green line. Does a single quark come out?',
        run: function (done) { S.controls.kind.set('color'); pull(1.5, done); },
        learned: function () { return 'At about ' + RB.toFixed(2) + ' fm there was enough energy; a new quark pair was made and the string broke. What remains is 2 mesons, and a single quark never comes out (confinement).'; } },
      { label: 'Compare with the electric force', look: 'Pull a positron and an electron apart in the same way. Watch how the field lines spread and how the attractive force changes.',
        run: function (done) { S.controls.kind.set('em'); pull(1.6, done); },
        learned: function () { return 'The electric field lines spread and thin out, and the force fell from about ' + U.fmt(kg(0.4), 2) + ' kg-force at 0.4 fm to about ' + U.fmt(kg(1.6), 2) + ' kg-force at 1.6 fm, 1/16 of the value. The energy needed to separate them has an upper limit, so a single electron can be taken out.'; } },
      { label: 'Stop just before it breaks', look: 'Watch the thickness of the string and the attractive force. Does the force weaken with distance?',
        run: function (done) { S.controls.kind.set('color'); pull(0.8, done); },
        learned: function () { return 'Even at 0.8 fm, the two attract each other with about ' + U.fmt(M.ton(M.F(0.8)), 2) + ' tonne-force. The field lines do not spread but stay in a string of constant thickness, so until the string breaks, the force never becomes weaker than about 15 tonne-force, however far you pull.'; } }
    ]);
  }

  EPPUI.boot({
    name: 'running', title: 'Screening and antiscreening: forces near and far', lead: 'Compare the electric force and the color force as you change the distance. In the same vacuum, they grow stronger in opposite directions.',
    links: [{ href: '../ch10_qed.html#sec10-6-4', label: 'Section 10.6.4' }, { href: '../ch11_qcd.html#sec11-6', label: 'Section 11.6' }, { href: '../ch03_forces.html#sec3-3-5', label: 'Section 3.3.5' }],
    scenes: [
      { key: 'screen', tab: 'Charge', title: 'Does a charge look stronger up close?', lead: 'In the vacuum, electron–positron pairs keep appearing and disappearing. The total charge inside the dashed sphere is the charge you see from that distance.', setup: setupScreen },
      { key: 'asymptotic', tab: 'Color force', title: 'Is the color force stronger near or far?', lead: 'Gluons around a quark also carry color charge. Widen the dashed sphere: how does the color charge in it change?', setup: setupAsym },
      { key: 'string', tab: 'Quark pair', title: 'If you pull quarks apart, can you get just one?', lead: 'Pull the quark and the antiquark in a meson apart, to the left and right.', setup: setupString }
    ]
  });
})();
