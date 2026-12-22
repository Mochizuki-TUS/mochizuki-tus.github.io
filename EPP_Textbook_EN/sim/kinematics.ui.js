/* kinematics.ui.js — pictures, controls and motion of the three scenes */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_KINEMATICS, K = U.color;
  var ZCOL = '#117864', HCOL = '#555555', GAMMA = '#b9770e';
  function gev(E, sig) { return E >= 1000 ? U.fmt(E / 1000, sig || 3) + ' TeV' : U.fmt(E, sig || 3) + ' GeV'; }
  function speed(b) { return b < 0.005 ? 'zero' : b > 0.995 ? 'almost the speed of light' : Math.round(100 * b) + '% of the speed of light'; }
  function brief(b) { return b > 0.995 ? 'almost light speed' : Math.round(100 * b) + '% of light speed'; }                 /* for narrow places */
  function fit(c, w, size, bold, list) { return list.find(function (t) { return U.textWidth(c, t, size, bold) <= w; }) || list[list.length - 1]; }
  function ball(c, x, y, r, col, txt, open) {
    c.save(); c.setLineDash([]); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = open ? '#fff' : col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = col; if (open) c.stroke(); c.restore();
    if (txt) U.label(c, txt, x, y, { size: Math.max(11, r * 1.25), bold: true, color: open ? col : '#fff', halo: false });
  }
  function line(c, x0, y0, x1, y1, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w || 1; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); }
  function circle(c, x, y, r, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w || 1; c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore(); }


  /* ---------------- Scene 1: collisions. k: progress (0 before, HIT collision, 1 end); full: fixed bar scale (0 = automatic); before: values to compare with */

  function setupCollide(S) {
    var k = 0, full = 0, before = null;
    var HIT = 0.42;
    var GOAL = { pbar: { name: 'an antiproton', col: K.antiparticle }, Z: { name: 'a Z boson', col: ZCOL }, H: { name: 'a Higgs boson', col: HCOL } };
    var LOOK = { p: { col: K.particle, t: 'p' }, pbar: { col: K.antiparticle, t: 'p̄', open: true }, Z: { col: ZCOL, t: 'Z', big: 1.3 }, H: { col: HCOL, t: 'H', big: 1.3 } };
    function E() { return S.get('E'); }
    function goal() { return S.get('goal'); }

    function lane(c, kind, x0, w, top, h, small) {
      var fixed = kind === 'fixed', f = M.final(E(), goal(), kind), cx = x0 + w / 2, cy = top + h / 2, r = small ? 8.5 : 11, R = Math.min(w / 2 - r * 2.6, h / 2 - 24 - r * 2.9), b = Math.sqrt(1 - Math.pow(M.MP / E(), 2));
      c.save(); c.fillStyle = '#f7f9fa'; c.fillRect(x0, top, w, h); c.restore();
      line(c, x0 + 4, cy, x0 + w - 4, cy, K.grid, 1.5);
      var start = (w / 2 - r - 3) * b, gone = U.clamp(k / HIT, 0, 1), d = start * (1 - gone);
      if (k < HIT) {
        var a = small ? 24 : 38;
        var show = d > a + 2 * r;
        ball(c, cx - Math.max(d, r), cy, r, K.particle, 'p');
        if (show) U.arrow(c, cx - d + r + 2, cy, cx - d + r + a, cy, { color: K.polar, width: 3 });
        ball(c, cx + (fixed ? r : Math.max(d, r)), cy, r, K.particle, 'p');
        if (!fixed && show) U.arrow(c, cx + d - r - 2, cy, cx + d - r - a, cy, { color: K.polar, width: 3 });
        if (k === 0) {
          U.label(c, gev(E()), cx - d, cy - r - 13, { size: small ? 11 : 13, color: K.polar, bold: true, box: [x0, top, x0 + w, top + h] });
          U.label(c, fixed ? 'at rest' : gev(E()), cx + (fixed ? r : d), cy + (fixed ? r + 14 : -r - 13), { size: small ? 11 : 13, color: fixed ? K.sub : K.polar, bold: !fixed, box: [x0, top, x0 + w, top + h] });
        }
        return;
      }

      circle(c, cx - start, cy, r, K.ghost, 1.6, [3, 3]); circle(c, cx + (fixed ? r : start), cy, r, K.ghost, 1.6, [3, 3]);
      var u = (k - HIT) / (1 - HIT), near = small ? 1.35 : 1.45;
      var pts = f.list.map(function (q) { var ox = Math.cos(q.dir) * r * near, oy = -Math.sin(q.dir) * r * near; return { q: q, sx: cx + ox, sy: cy + oy, x: cx + ox + q.vx * R * u, y: cy + oy - q.vy * R * u }; });
      if (u < 0.35) { c.save(); c.globalAlpha = 0.5 * (1 - u / 0.35); c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(cx, cy, r * (1.5 + 6 * u), 0, 7); c.fill(); c.restore(); }
      pts.forEach(function (p) { line(c, p.sx, p.sy, p.x, p.y, LOOK[p.q.id].col, 1.6, [2, 3]); });
      pts.forEach(function (p) { var L = LOOK[p.q.id]; ball(c, p.x, p.y, r * (L.big || 1), L.col, L.t, L.open); });
      if (u > 0.3) {
        var ok = f.ok, g = GOAL[goal()].name;
        var vs = small ? 11.5 : 14;
        U.label(c, fit(c, w - 4, vs, true, ok ? ['○ Can make ' + g, '○ Can be made'] : ['× Not enough for ' + g, '× Not enough']), cx, top + 13, { size: vs, bold: true, color: ok ? K.good : K.bad });
        var vmax = Math.max.apply(null, f.list.map(function (q) { return Math.hypot(q.vx, q.vy); }));
        var fs = small ? 11 : 12.5, one = 'The whole moves forward at ' + brief(f.beta), two = fixed && U.textWidth(c, one, fs) > w - 8;
        if (two) U.label(c, 'The whole moves forward', cx, top + h - 25, { size: fs, color: K.sub });
        U.label(c, two ? 'at ' + brief(f.beta) : fixed ? one : vmax < 0.1 ? 'Hardly moves' : fit(c, w - 8, small ? 11 : 12.5, false, ['The whole does not move', 'No net motion']), cx, top + h - 12, { size: small ? 11 : 12.5, color: K.sub });
      }
    }
    function hatch(c, x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#eceff1'; c.fillRect(x, y, w, h); c.strokeStyle = '#c3cbd0'; c.lineWidth = 1.2; c.beginPath(); for (var i = -h; i < w; i += 8) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.stroke(); c.restore(); }
    S.canvas({
      aspect: 0.64, narrow: 1.02, maxHeight: 480,
      label: function () {
        var a = M.rootsFixed(E()), b = M.rootsCollider(E()), n = M.GOAL[goal()].sum;
        return 'Left: a proton hits a proton at rest. Right: two proton beams meet head-on. Each beam has ' + gev(E()) + '. ' + (k < 1 ? 'No collision yet' : 'Usable energy: fixed target ' + gev(a) + ', collider ' + gev(b) + '. For ' + GOAL[goal()].name + ', ' + gev(n) + ' is needed: the fixed target is ' + (a >= n ? 'enough' : 'not enough') + ', the collider is ' + (b >= n ? 'enough' : 'not enough'));
      },
      draw: function (c, W, H) {
        var small = W < 480, pad = small ? 6 : 14, gap = small ? 8 : 16, w = (W - 2 * pad - gap) / 2, barH = small ? 18 : 24, head = small ? 17 : 21;
        var low = 2 * (barH + head) + (small ? 30 : 38), top = small ? 38 : 46, h = H - top - low - (small ? 4 : 8);
        [['fixed', 'Fixed target', 'hits a proton at rest'], ['collider', 'Collider', 'beams meet head-on']].forEach(function (q, i) {
          var x0 = pad + i * (w + gap);
          U.label(c, q[1], x0 + w / 2, small ? 11 : 14, { size: small ? 13 : 15, bold: true });
          U.label(c, q[2], x0 + w / 2, small ? 27 : 33, { size: small ? 11 : 12, color: K.sub });
          lane(c, q[0], x0, w, top, h, small);
        });

        var need = M.GOAL[goal()].sum, total = [E() + M.MP, 2 * E()], use = [M.rootsFixed(E()), M.rootsCollider(E())], span = full || Math.max(total[1], total[0], need) * 1.03, X0 = pad, X = function (v) { return X0 + (W - 2 * pad) * v / span; };
        var y = top + h + (small ? 4 : 8), g = U.ease(U.clamp((k - HIT) / 0.35, 0, 1)), sz = small ? 11 : 12.5, xn = X(need), yn = y + 2 * (barH + head);
        ['Fixed target', 'Collider'].forEach(function (nm, i) {
          var yb = y + head + i * (barH + head), known = g > 0.95;
          var ht = nm + ': ' + (known ? gev(use[i]) + ' usable of ' + gev(total[i]) : 'total energy ' + gev(total[i])), hs = small ? 11.5 : 13; hs = Math.min(hs, hs * (W - pad - 4) / U.textWidth(c, ht, hs + 0.2, known));
          U.label(c, ht, X0, yb - head / 2, { size: hs, align: 'left', bold: known, color: known ? K.accent : K.sub });
          if (k < HIT) { c.fillStyle = '#eceff1'; c.fillRect(X0, yb, X(total[i]) - X0, barH); U.label(c, 'How much of this is usable?', X0 + 8, yb + barH / 2, { size: sz, align: 'left', color: K.sub, halo: false }); }
          else {
            hatch(c, X0, yb, X(total[i]) - X0, barH);
            c.fillStyle = K.accent; c.fillRect(X0, yb, Math.max(1.5, (X(use[i]) - X0) * g), barH);
            if (before) { line(c, X(before[i]), yb - 2, X(before[i]), yb + barH + 2, '#fff', 6); line(c, X(before[i]), yb - 2, X(before[i]), yb + barH + 2, K.ink, 3); }
            var rest = 'stays in the forward motion', half = U.textWidth(c, rest, sz) / 2 + 7, lo = X(use[i]), hi = X(total[i]);
            if (xn > lo && xn < hi) { if (hi - xn > xn - lo) lo = xn; else hi = xn; }
            if (known && i === 0 && hi - lo > 2 * half) U.label(c, rest, (lo + hi) / 2, yb + barH / 2, { size: sz, color: K.sub });
          }
          [['#fff', 5, []], [K.bad, 2.4, [6, 3]]].forEach(function (q) { line(c, xn, yb, xn, yb + barH + (i ? 3 : 0), q[0], q[1], q[2]); });
        });

        c.save(); c.setLineDash([]); c.fillStyle = K.bad; c.beginPath(); c.moveTo(xn, yn + 5); c.lineTo(xn - 6, yn + (small ? 14 : 15)); c.lineTo(xn + 6, yn + (small ? 14 : 15)); c.closePath(); c.fill(); c.restore();
        U.label(c, 'Needed for ' + GOAL[goal()].name + ': ' + gev(need), xn, yn + (small ? 22 : 26), { size: sz, bold: true, color: K.bad });
      }
    });
    S.caption('<b>○ and × are decided only by the conservation of energy and momentum.</b> When protons collide, it is really the quarks and gluons inside them that hit each other. One reaction can use only part of the energy of the protons, so making enough particles takes a much higher energy.<br>Masses are also given in GeV (<i>E</i> = <i>mc</i><sup>2</sup>). The energy needed includes the masses of the protons that remain. The sizes of the balls are schematic.');
    function show() { k = 1; full = 0; before = null; }
    function go(done) { full = 0; before = null; S.anim(2600, function (t) { k = t; }, done); }
    S.main('▶ Let them collide', function () { go(); });
    S.slider({ id: 'E', label: 'Energy per beam (with mass)', min: 2, max: 7000, value: 50, log: true, format: function (v) { return U.html(gev(v)); }, onChange: show });
    function ico(col, t, open) { return U.svg.html(34, 26, function (g) { U.svg.el(g, 'circle', { cx: 17, cy: 13, r: 10.5, fill: open ? '#fff' : col, stroke: col, 'stroke-width': 2 }); U.svg.label(g, t, 17, 13, { size: 13, bold: true, color: open ? col : '#fff', halo: false }); }); }
    S.choice({ id: 'goal', label: 'Particle to make', value: 'Z', options: [
      { value: 'pbar', label: 'Antiproton', sub: 'mass 0.94 GeV', icon: ico(K.antiparticle, 'p̄', true) }, { value: 'Z', label: 'Z', sub: 'mass 91 GeV', icon: ico(ZCOL, 'Z') }, { value: 'H', label: 'Higgs', sub: 'mass 125 GeV', icon: ico(HCOL, 'H') }], onChange: show });
    S.readout(function () {
      var on = k > HIT + 0.3, a = M.rootsFixed(E()), b = M.rootsCollider(E());
      return [{ label: 'Usable energy, fixed target', value: on ? U.html(gev(a)) : '—', note: on ? pct(a / (E() + M.MP)) + ' of the total' : 'shown after the collision' },
        { label: 'Usable energy, collider', value: on ? U.html(gev(b)) : '—', note: on ? 'equal to the total energy' : 'shown after the collision' },
        { label: 'Fixed target to match the collider', value: on ? U.html(gev(M.equivalentFixed(b), 2)) : '—', note: 'beam energy needed' }];
    });
    function pct(p) { return (p < 0.095 ? U.fmt(100 * p, p < 0.0095 ? 1 : 2) : Math.round(100 * p)) + '%'; }
    S.reset(function () { k = 0; full = 0; before = null; });
    S.tries([
      { label: 'Raise the beam energy by a factor of 4', look: 'The beam goes from 100 GeV to 400 GeV. Compare the factors by which the teal parts of the two bars grow from the black marks (at 100 GeV).',
        run: function (done) { S.controls.goal.set('Z'); S.controls.E.set(100); k = 1; full = 830; before = [M.rootsFixed(100), M.rootsCollider(100)];
          S.anim(2600, function (t) { S.controls.E.set(100 * Math.pow(4, U.ease(t))); }, done); },
        learned: function () { return 'The collider went from 200 GeV to 800 GeV, 4 times as much. The fixed target went from ' + gev(M.rootsFixed(100)) + ' to ' + gev(M.rootsFixed(400)) + ', only twice as much. On a fixed target, the usable energy grows only as the square root of the beam energy.'; } },
      { label: 'The accelerator that first made antiprotons', look: 'A proton of 7.14 GeV (kinetic energy 6.2 GeV) hits a proton at rest. In the left picture, watch how the 4 particles move afterward.',
        run: function (done) { S.controls.goal.set('pbar'); S.controls.E.set(6.2 + M.MP); go(done); },
        learned: function () { var e = 6.2 + M.MP, f = M.final(e, 'pbar', 'fixed'), vs = f.list.map(function (q) { return Math.hypot(q.vx, q.vy); }).sort(function (a, b) { return b - a; }); return 'The usable energy is ' + gev(f.roots) + ', slightly above the 3.75 GeV needed. All 4 particles move forward: 2 of them at ' + speed(vs[0]) + ', and 2 at ' + speed(vs[3]) + '. The whole moves forward at ' + speed(f.beta) + '. The energy in this forward motion cannot become the mass of new particles.'; } },
      { label: 'Use the LHC beams', look: 'Aim for a Higgs boson with proton beams of 7 TeV. Compare the results on the left and the right.',
        run: function (done) { S.controls.goal.set('H'); S.controls.E.set(7000); go(done); },
        learned: function () { return 'On a fixed target, the center-of-mass energy is ' + gev(M.rootsFixed(7000)) + ', not enough for a Higgs boson. In the collider it is 14 TeV, far above the condition. A real reaction uses only the part of it carried by quarks and gluons inside the protons. To reach the same 14 TeV on a fixed target, you would need a beam of about ' + U.html(gev(M.equivalentFixed(14000), 2)) + '.'; } }
    ]);
  }


  /* ---------------- Scene 2: decays. k: progress; ev: 40 decays [cos(theta*), up/down], uniform in cos(theta*) = isotropic.
     tags(): puts the velocity names where they touch no dot, arrow, ring or other name; falls back to the particle name only */

  function setupDecay(S) {
    var k = 0, N = 40, HIT = 0.3, ev = [];
    var r = U.rng(4); for (var i = 0; i < N; i++) ev.push([-1 + 2 * (i + r()) / N, i % 2 ? 1 : -1]);
    var LOOK = {
      pimunu: { parent: 'π^{+}', pc: K.hadron, d: [{ t: 'μ^{+}', col: K.antiparticle, open: true }, { t: 'ν_{μ}', col: K.lepton }] },
      kpipi: { parent: 'K^{+}', pc: K.hadron, d: [{ t: 'π^{+}', col: K.hadron }, { t: 'π^{0}', col: K.strong, open: true }] },
      pigg: { parent: 'π^{0}', pc: K.hadron, d: [{ t: 'γ', col: GAMMA, wave: true }, { t: 'γ', col: GAMMA, wave: true }] },
      zmumu: { parent: 'Z', pc: ZCOL, d: [{ t: 'μ^{−}', col: K.particle }, { t: 'μ^{+}', col: K.antiparticle, open: true }] }
    };
    function key() { return S.get('kind'); }
    function b() { return S.get('beta'); }
    function dot(c, x, y, rr, L) { c.save(); c.setLineDash([]); c.beginPath(); c.arc(x, y, rr, 0, 7); if (L.open) { c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.7; c.strokeStyle = L.col; c.stroke(); } else { c.fillStyle = L.col; c.fill(); } c.restore(); }

    function ray(c, x0, y0, x1, y1, L) {
      if (!L.wave) { U.arrow(c, x0, y0, x1, y1, { color: L.col, width: 3.4 }); return; }
      var len = Math.hypot(x1 - x0, y1 - y0); if (len < 16) return; var ux = (x1 - x0) / len, uy = (y1 - y0) / len, m = len - 12, n = Math.max(2, Math.round(m / 11));
      c.save(); c.setLineDash([]); c.strokeStyle = L.col; c.lineWidth = 2.6; c.beginPath(); for (var i = 0; i <= 80; i++) { var s = i / 80, q = 3.6 * Math.sin(2 * Math.PI * n * s), X = x0 + ux * m * s - uy * q, Y = y0 + uy * m * s + ux * q; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); c.restore();
      U.arrow(c, x1 - ux * 13, y1 - uy * 13, x1, y1, { color: L.col, width: 2.6, head: 12 });
    }

    function gap(q, x, y) { return Math.hypot(Math.max(q[0] - x, 0, x - q[2]), Math.max(q[1] - y, 0, y - q[3])); }
    function tags(c, small, ts, area, cx, cy, R, rp, f, D, L) {
      var pts = [[cx + (f === 'l' ? b() : 0) * R, cy, rp * 0.75 + 2]], rr = small ? 2.5 : 3.7, seg, used = [], miss = false, found = [];
      ev.forEach(function (e) { M.decay(key(), e[0], e[1], b()).forEach(function (d) { pts.push([cx + d[f].vx * R, cy - d[f].vy * R, rr + 2.5]); }); });
      seg = D.map(function (d) { var X = d[f].vx * R, Y = -d[f].vy * R, a = []; for (var m = 0; m <= 24; m++) a.push([cx + X * m / 24, cy + Y * m / 24, m > 21 ? 9 : 6]); return a; });
      var hard = pts.concat(seg[0], seg[1]);
      function put(d, j, names) {
        var aim = seg[j][15], best = null;
        names.some(function (t) {
          var hw = U.textWidth(c, t, ts, true) / 2 + 1, up = ts * 0.85, dn = ts * 0.7; best = null;
          for (var y = area[1] + up; y <= area[3] - dn; y += 3) for (var x = area[0] + hw; x <= area[2] - hw; x += 3) {
            var q = [x - hw, y - up, x + hw, y + dn];
            if (hard.some(function (p) { return gap(q, p[0], p[1]) < p[2]; }) || used.some(function (o) { return q[0] < o[2] + 4 && q[2] > o[0] - 4 && q[1] < o[3] + 2 && q[3] > o[1] - 2; })) continue;
            var near = Math.min.apply(null, seg[j].map(function (p) { return gap(q, p[0], p[1]); })), other = Math.min.apply(null, seg[1 - j].map(function (p) { return gap(q, p[0], p[1]); }));
            var far = Math.max(Math.hypot(q[0] - cx, q[1] - cy), Math.hypot(q[2] - cx, q[1] - cy), Math.hypot(q[0] - cx, q[3] - cy), Math.hypot(q[2] - cx, q[3] - cy));
            var v = near + 0.12 * Math.hypot(x - aim[0], y - aim[1]) + (other < near ? 25 : 0) + (far > R - 1 && gap(q, cx, cy) < R + 1 ? 20 : 0) + (q[1] < cy && q[3] > cy ? 5 : 0);
            if (!best || v < best.v) best = { v: v, x: x, y: y, q: q, t: t };
          }
          return best && best.v < (t === L.d[j].t ? 1e9 : 32);
        });
        if (best) { used.push(best.q); best.col = L.d[j].col; found.push(best); } else miss = true;
      }
      D.forEach(function (d, j) { put(d, j, [L.d[j].t + ' velocity', L.d[j].t]); });
      if (miss) { used = []; found = []; D.forEach(function (d, j) { put(d, j, [L.d[j].t]); }); }
      found.forEach(function (o) { U.label(c, o.t, o.x, o.y, { size: ts, bold: true, color: o.col }); });
    }
    S.canvas({
      aspect: 0.6, narrow: 0.76, maxHeight: 450,
      label: function () { return U.plain(LOOK[key()].parent) + ' decay. Left: seen by an observer moving with the parent. Right: seen from the laboratory. Speed of the parent: ' + speed(b()) + '. ' + (k < 1 ? 'No decay yet' : 'On the left, the daughters of ' + N + ' decays fly out in all directions; on the right, they lean toward the right, the direction in which the parent moves'); },
      draw: function (c, W, H) {
        var small = W < 480, w = W / 2, top = small ? 40 : 50, bot = small ? 32 : 40, R = Math.min(w - (small ? 7 : 16), H - top - bot) / 2 - (small ? 2 : 6), cy = top + (H - top - bot) / 2, L = LOOK[key()], u = U.clamp((k - HIT) / (1 - HIT), 0, 1), D = M.decay(key(), Math.cos(65 * Math.PI / 180), 1, b());
        line(c, w, 8, w, H - 8, K.grid, 1.5);
        [['r', 'Moving with the parent', '(rest frame)'], ['l', 'Seen from the lab', '(laboratory frame)']].forEach(function (q, i) {
          var cx = w * (i + 0.5), f = q[0], v = f === 'l' ? b() : 0, rp = small ? 11 : 14, ts = small ? 12 : 14.5;
          U.label(c, q[1], cx, small ? 11 : 15, { size: small ? 12 : 15, bold: true }); U.label(c, q[2], cx, small ? 26 : 33, { size: small ? 11 : 12, color: K.sub });
          c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fillStyle = '#f7f9fa'; c.fill(); c.restore();
          circle(c, cx, cy, R, K.faint, 1.3, U.dash.dashed); line(c, cx - R, cy, cx + R, cy, K.grid, 1.5);
          if (k < HIT) {
            var x = cx - v * R * 0.55 * (1 - k / HIT); ball(c, x, cy, rp, L.pc, L.parent);
            if (v > 0.02) U.arrow(c, x + rp + 2, cy, x + rp + 6 + v * R * 0.42, cy, { color: K.polar, width: 3.4 });
            if (k === 0) U.label(c, v > 0.02 ? (small ? '' : 'parent at ') + brief(v) : 'parent at rest', cx, cy + rp + 18, { size: small ? 11 : 13, color: v > 0.02 ? K.polar : K.sub });
          } else {
            ev.forEach(function (e) { M.decay(key(), e[0], e[1], b()).forEach(function (d, j) { dot(c, cx + d[f].vx * R * u, cy - d[f].vy * R * u, small ? 2.5 : 3.7, L.d[j]); }); });
            circle(c, cx + v * R * u, cy, rp * 0.75, K.ghost, 1.8, [3, 3]);
            c.fillStyle = K.ink; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
            D.forEach(function (d, j) { var X = cx + d[f].vx * R * u, Y = cy - d[f].vy * R * u; ray(c, cx, cy, X, Y, L.d[j]); });
            if (u === 1) tags(c, small, ts, [w * i + 4, top - 8, w * (i + 1) - 4, H - bot + 8], cx, cy, R, rp, f, D, L);
          }
          if (i === 0) (small ? ['arrows: velocity', 'dashed circle: light speed'] : ['arrows: velocity;  dashed circle: light speed']).forEach(function (t, n) { U.label(c, t, cx, H - (small ? 21 - 14 * n : 17), { size: small ? 11 : 12, color: K.sub }); });
          else { var aw = small ? 44 : 60, yy = H - (small ? 13 : 17), tw = U.textWidth(c, 'parent moves', small ? 11 : 12); U.label(c, 'parent moves', cx - aw / 2, yy, { size: small ? 11 : 12, color: K.polar }); U.arrow(c, cx - aw / 2 + tw / 2 + 6, yy, cx - aw / 2 + tw / 2 + 6 + aw * 0.6, yy, { color: K.polar, width: 2.4, head: 9 }); }
        });
      }
    });
    function legend() { var L = LOOK[key()]; S.caption(L.d.filter(function (d, i) { return i === 0 || d.t !== L.d[0].t; }).map(function (d) { return '<b style="color:' + d.col + '">' + (d.open ? '○' : '●') + '</b> ' + U.html(d.t); }).join('&nbsp; ') + '&nbsp; Gray ring: where the parent would be if it had not decayed. The positions at the same time after the decay are overlaid for ' + N + ' decays (synthetic data for teaching purposes). <b>The arrows are velocities (distance covered in the same time)</b> for one example decay. The arrows in Figure 4.5 of the textbook are momenta.'); }
    function go(done) { legend(); S.anim(2600, function (t) { k = t; }, done); }
    function show() { k = 1; legend(); }
    S.main('▶ Let it decay', function () { go(); });
    S.slider({ id: 'beta', label: 'Speed of the parent', min: 0, max: 0.99, step: 0.01, value: 0.6, format: function (v) { return v < 0.005 ? 'at rest' : brief(v); }, onChange: show });
    S.choice({ id: 'kind', label: 'Type of decay', value: 'pimunu', options: ['pimunu', 'kpipi', 'pigg', 'zmumu'].map(function (q) { var L = LOOK[q]; return { value: q, label: U.html(L.parent + ' → ' + L.d[0].t + ' ' + L.d[1].t), sub: { pimunu: 'heavy and light daughters', kpipi: 'two heavy daughters', pigg: 'two photons', zmumu: 'heavy parent' }[q] }; }), onChange: show });
    legend();
    function pc(p) { return p > 0.99 && p < 1 ? U.fmt(100 * p, 3) : String(Math.round(100 * p)); }
    function en(x) { return key() === 'zmumu' ? x / 1000 : x; }
    S.readout(function () {
      var D = M.DECAY[key()], L = LOOK[key()], un = key() === 'zmumu' ? 'GeV' : 'MeV', p = M.pstar(D.M, D.m1, D.m2), a = M.range(key(), 1, b()), n1 = U.html(L.d[0].t), n2 = U.html(L.d[1].t), f1 = pc(M.forward(key(), 1, b())), f2 = pc(M.forward(key(), 2, b()));
      return [{ label: 'Momentum in the rest frame', value: U.html(U.fmt(en(p), 3)) + ' ' + un + '/<i>c</i>', note: 'not the length of the arrows (velocity): both have equal momentum, and the heavier one moves more slowly' },
        { label: 'Fraction going into the right half (lab frame)', value: k < HIT ? '—' : f1 === f2 ? f1 + '%' : n1 + ' ' + f1 + '%, ' + n2 + ' ' + f2 + '%', note: k < HIT ? 'shown after the decay' : '50% if the parent is at rest' },
        { label: 'Energy of ' + n1 + ' (lab frame)', value: b() < 0.005 ? U.html(U.fmt(en(a[0]), 3)) + ' ' + un : U.html(U.fmt(en(a[0]), 3)) + '–' + U.html(U.fmt(en(a[1]), 3)) + ' ' + un, note: b() < 0.005 ? 'a single fixed value' : 'depends on the direction of emission' }];
    });
    S.reset(function () { k = 0; legend(); });
    S.tries([
      { label: 'A π<sup>+</sup> at rest decays', look: 'Compare the directions of the two particles and the distances they cover in the same time.',
        run: function (done) { S.controls.kind.set('pimunu'); S.controls.beta.set(0); go(done); },
        learned: function () { return 'The two always fly back to back. The arrows (velocities) differ in length, but both particles have the same momentum, 29.8 MeV/<i>c</i>. For the same momentum, the heavier particle moves more slowly. The μ<sup>+</sup> moves at ' + speed(M.daughterBeta('pimunu', 1)) + ', and the ν<sub>μ</sub>, whose mass is almost 0, moves at almost the speed of light. The “surface muons” implanted into materials in μSR are μ<sup>+</sup> with exactly this fixed momentum.'; } },
      { label: 'A parent faster than its daughter', look: 'The same decay, but the π<sup>+</sup> flies at 50% of the speed of light. In the right picture, look for any μ<sup>+</sup> (○) that goes back to the left.',
        run: function (done) { S.controls.kind.set('pimunu'); S.controls.beta.set(0.5); go(done); },
        learned: 'Not a single μ<sup>+</sup> goes back to the left. Even one emitted backward in the rest frame has only 27% of the speed of light. The parent is faster than that, so in the laboratory all of them move forward.' },
      { label: 'A π<sup>0</sup> near the speed of light', look: 'Watch the photons from a π<sup>0</sup> flying at 99% of the speed of light. Compare how they spread in the left and right pictures.',
        run: function (done) { S.controls.kind.set('pigg'); S.controls.beta.set(0.99); go(done); },
        learned: function () { return 'Photons that go in all directions in the rest frame gather forward in the laboratory. Half of them lie within ' + Math.round(M.halfAngle(0.99)) + '° of the direction of motion. The decay of a fast particle looks like a narrow beam pointing forward.'; } }
    ]);
  }


  /* ---------------- Scene 3: invariant mass. n: events collected; pick: event shown (-1 = the last one) */

  function setupMass(S) {
    var MAXN = 4000, LO = 60, HI = 180, BW = 2, seed = 7, evs = [], n = 1, pick = -1, cache = { key: '' };
    function make() { var r = U.rng(seed); evs = []; for (var i = 0; i < MAXN; i++) evs.push(M.event(r)); cache.key = ''; }
    make();
    function b() { return S.get('obs'); }
    function esum() { return S.get('axis') === 'E'; }
    function vals() { var ky = seed + '/' + b() + '/' + esum(); if (cache.key !== ky) { cache.key = ky; cache.v = evs.map(function (e) { var q = M.seen(e, b()); return esum() ? q[0].E + q[1].E : M.invMass(q[0], q[1]); }); } return cache.v; }
    function counts(m) { return M.hist(vals().slice(0, m == null ? n : m), LO, HI, BW); }
    function now() { return pick >= 0 ? pick : n - 1; }
    function peak(h) { var i = h.indexOf(Math.max.apply(null, h)); return { lo: LO + BW * i, n: h[i], bg: M.background(n, LO + BW * i, LO + BW * i + BW) }; }
    S.canvas({
      aspect: 0.62, narrow: 1.12, maxHeight: 460,
      label: function () { var q = M.seen(evs[now()], b()); return 'Momentum arrows of the two muons in one event, and a histogram of the ' + (esum() ? 'sum of the energies' : 'invariant mass') + '. Events: ' + n + '. In this event the sum of the energies is ' + Math.round(q[0].E + q[1].E) + ' GeV and the invariant mass is ' + Math.round(M.invMass(q[0], q[1])) + ' GeV'; },
      draw: function (c, W, H) {
        var small = W < 560, eb = small ? [0, 0, W, H * 0.46] : [0, 0, W * 0.42, H], hb = small ? [46, H * 0.46 + 26, W - 12, H - 42] : [W * 0.42 + 52, 52, W - 16, H - 46];
        var e = evs[now()], q = M.seen(e, b()), rest = e.p, S1 = q[0].E + q[1].E, m = M.invMass(q[0], q[1]);

        var tx = small ? 8 : 14, cx = small ? W * 0.36 : W * 0.21, cy = small ? eb[3] * 0.58 : H * 0.46, rx = small ? W * 0.25 : W * 0.21 - 40, ry = small ? eb[3] * 0.42 - 26 : H * 0.3;
        U.label(c, 'One collision, two muons', tx, small ? 12 : 18, { size: small ? 12.5 : 14.5, bold: true, align: 'left' });
        var sc = rx / 70; q.concat(rest).forEach(function (p) { sc = Math.min(sc, rx / Math.max(1, Math.abs(p.px)), ry / Math.max(1, Math.abs(p.py))); });
        line(c, cx - rx, cy, cx + rx, cy, K.grid, 2); 
        if (b() > 0.005) rest.forEach(function (p) { U.arrow(c, cx, cy, cx + p.px * sc, cy - p.py * sc, { color: K.ghost, width: 2.4, dash: [4, 3] }); });
        var lab = U.labeler(c); lab.block(0, 0, W * 0.6, small ? 21 : 28); if (b() > 0.005) rest.forEach(function (p) { for (var i = 2; i <= 8; i++) { var X = cx + p.px * sc * i / 8, Y = cy - p.py * sc * i / 8; lab.block(X - 5, Y - 5, X + 5, Y + 5); } });
        var names = ['μ^{−}', 'μ^{+}'], col = [K.particle, K.antiparticle];
        q.forEach(function (p, i) { U.arrow(c, cx, cy, cx + p.px * sc, cy - p.py * sc, { color: col[i], width: 3.6 }); });
        c.fillStyle = K.ink; c.beginPath(); c.arc(cx, cy, 4, 0, 7); c.fill();

        var bt = fit(c, rx - 8, 11, false, ['beam direction', 'beam']), bw = U.textWidth(c, bt, 11), arr = b() > 0.005 ? q.concat(rest) : q, at = null;
        [[-1, 1], [-1, -1], [1, 1], [1, -1]].forEach(function (s) {
          var x0 = s[0] < 0 ? cx - rx : cx + rx - bw, y0 = cy + s[1] * 11, d = 99;
          arr.forEach(function (p) { for (var i = 0; i <= 20; i++) { var X = cx + p.px * sc * i / 20, Y = cy - p.py * sc * i / 20; d = Math.min(d, Math.hypot(Math.max(x0 - X, 0, X - x0 - bw), Math.max(y0 - 7 - Y, 0, Y - y0 - 7))); } });
          d = Math.min(d, 6); if (!at || d > at.d) at = { d: d, x: x0, y: y0 };
        });
        U.label(c, bt, at.x, at.y, { size: 11, color: K.faint, align: 'left' }); lab.block(at.x, at.y - 6, at.x + bw, at.y + 6);
        q.forEach(function (p, i) { var l = Math.hypot(p.px, p.py), ex = cx + p.px * sc, ey = cy - p.py * sc; lab.add(names[i] + ' ' + Math.round(p.E) + ' GeV', U.clamp(ex + (p.px / l) * 8, small ? 42 : 50, small ? W * 0.66 - 40 : eb[2] - 50), ey - (p.py / l) * 15 + (Math.abs(p.py / l) < 0.35 ? -14 : 0), { size: small ? 11.5 : 13, bold: true, color: col[i]}); });
        var bx = small ? W * 0.68 : 14, by = small ? 24 : H - 84, bs = small ? 11.5 : 13.5, st = Math.min(46, eb[3] - 106);
        var rows = [['Sum of energies', Math.round(S1) + ' GeV', esum(), K.sub], ['Invariant mass', Math.round(m) + ' GeV', !esum(), K.accent]];
        rows.forEach(function (R, i) {
          if (small) { U.label(c, R[0], bx, by + 16 + i * st, { size: bs, align: 'left', color: K.sub }); U.label(c, R[1], bx, by + 34 + i * st, { size: 16, align: 'left', bold: true, color: R[3] }); }
          else { U.label(c, R[0], bx, by + i * 27, { size: bs, align: 'left', color: K.sub }); U.label(c, R[1], eb[2] - 18, by + i * 27, { size: 17, align: 'right', bold: true, color: R[3] }); }
        });
        var len = 50 * sc, lx = small ? bx : 14, ly = small ? eb[3] - 14 : H - 24; line(c, lx, ly, lx + len, ly, K.sub, 2); line(c, lx, ly - 4, lx, ly + 4, K.sub, 2); line(c, lx + len, ly - 4, lx + len, ly + 4, K.sub, 2); U.label(c, '50 GeV/*c*', small ? lx : lx + len + 6, small ? ly - 12 : ly, { size: 11, align: 'left', color: K.sub });
        if (!small) line(c, W * 0.42, 12, W * 0.42, H - 12, K.grid, 1.5); else line(c, 8, eb[3], W - 8, eb[3], K.grid, 1.5);

        var h = counts(), top = Math.max(8, Math.max.apply(null, h) * 1.18), v = vals()[now()], edges = h.map(function (x, i) { return LO + BW * i; }).concat([HI]);
        var ax = U.axes(c, { box: hb, x: [LO, HI], y: [0, top], xticks: [60, 80, 100, 120, 140, 160, 180], xlabel: esum() ? 'Sum of the two energies [GeV]' : 'Invariant mass *m* [GeV]', ylabel: 'Events' });
        U.label(c, n + (n === 1 ? ' event' : ' events') + ' stacked', hb[2], hb[1] - 13, { size: small ? 12.5 : 14.5, bold: true, align: 'right' });
        ax.bars(edges, h, { color: esum() ? '#7d8b95' : K.accent });
        if (!esum() && n >= 100) { var xs = [], ys = []; for (var x = LO; x <= HI; x += 4) { xs.push(x); ys.push(M.background(n, x - BW / 2, x + BW / 2)); } ax.line(xs, ys, { color: K.bad, width: 2, dash: U.dash.dashed }); U.label(c, 'Without the Z: this line', ax.X(128), Math.min(ax.Y(M.background(n, 127, 129)) - 16, hb[3] - 14), { size: small ? 11 : 12.5, color: K.bad, align: 'left' }); }
        var pk = peak(h); if (!esum() && pk.n > 2.5 * pk.bg && pk.n > 15) U.label(c, 'Z peak', ax.X(pk.lo + BW) + 9, ax.Y(pk.n) + 10, { size: small ? 13 : 15, bold: true, color: K.accent, align: 'left' });

        if (v >= LO && v < HI) { var X = ax.X(v), Y = ax.Y(h[Math.floor((v - LO) / BW)]); c.save(); c.fillStyle = K.polar; c.beginPath(); c.moveTo(X, Y - 2); c.lineTo(X - 6, Y - 12); c.lineTo(X + 6, Y - 12); c.closePath(); c.fill(); c.restore(); }
        else U.label(c, 'this event: off the plot (' + Math.round(v) + ' GeV) →', hb[2] - 4, hb[1] + 14, { size: 11, color: K.polar, align: 'right' });
      }
    });
    S.caption('<b>Invariant mass</b>: the value, calculated from the energies and momenta of the two, that corresponds to the mass of the parent. <b style="color:' + K.polar + '">▼</b> Where the event in the picture falls. The arrows are momenta (length = magnitude). Synthetic data for teaching purposes, not measured values.');
    function fill(from, to, ms, done) { pick = -1; S.anim(ms, function (t) { n = Math.max(1, Math.round(from + (to - from) * (t === 1 ? 1 : Math.pow(t, 2.2)))); }, done); }
    S.main('▶ Collect events', function () { if (n >= MAXN) { seed++; make(); n = 1; } var f = n === 1 ? 0 : n; fill(f, Math.min(MAXN, f + 1000), 5200); });
    function ico(kind) { return U.svg.html(60, 26, function (g) { var v = kind === 'm' ? [5, 4, 4, 22, 6, 3, 3, 2] : [6, 9, 12, 13, 12, 10, 8, 6]; v.forEach(function (h, i) { U.svg.el(g, 'rect', { x: 4 + i * 6.6, y: 25 - h, width: 5.6, height: h, fill: kind === 'm' ? K.accent : '#7d8b95' }); }); }); }
    S.choice({ id: 'axis', label: 'What goes on the horizontal axis?', value: 'm', options: [{ value: 'm', label: 'Mass of the parent', sub: 'invariant mass' }, { value: 'E', label: 'Sum of energies', sub: 'the two simply added' }] });
    S.slider({ id: 'obs', label: 'Observer’s speed (right)', min: 0, max: 0.8, step: 0.05, value: 0, format: function (v) { return v < 0.005 ? 'at rest' : brief(v); } });
    S.readout(function () {
      var h = counts(), p = peak(h);
      return [{ label: 'Events collected', value: n + (n === 1 ? ' event' : ' events'), note: 'about 1 in 3 comes from a Z; the rest are unrelated pairs' },
        { label: 'Tallest bar', value: n < 100 ? '—' : p.lo + '–' + (p.lo + BW) + ' GeV', note: n < 100 ? 'too early to tell' : p.n + ' events' }];
    });
    S.reset(function () { seed = 7; make(); n = 1; pick = -1; });
    S.tries([
      { label: 'Collect only 50 events', look: 'Only the first 50 events are stacked. Can you say there is a peak?',
        run: function (done) { seed = 7; make(); S.controls.axis.set('m'); S.controls.obs.set(0); fill(0, 50, 3600, done); },
        learned: function () { var h = counts(), p = peak(h); return 'Even the tallest bar has only ' + p.n + ' events. Something seems to be there, but it may be just chance. Press “▶ Collect events” to add more events, and the peak becomes clear.'; } },
      { label: 'Stack by the sum of energies', look: 'The same 1000 events are stacked by the sum of the two energies. See what happens to the sharp peak at 91 GeV.',
        run: function (done) { seed = 7; make(); S.controls.axis.set('E'); S.controls.obs.set(0); fill(0, 1000, 4200, done); },
        learned: 'The sharp peak became lower and spread to the right. When the Z is moving, the sum of the two energies is larger by the energy of that motion. Subtracting the motion gives the invariant mass, which is directly the mass of the parent.' },
      { label: 'Watch while moving', look: 'The observer starts to move to the right. Compare the two arrows, the sum of the energies, and the invariant mass.',
        run: function (done) { seed = 7; make(); n = 1000; pick = good(); S.controls.axis.set('m'); S.controls.obs.set(0); S.anim(3000, function (t) { S.controls.obs.set(0.6 * U.ease(t)); }, done); },
        learned: function () { var e = evs[good()], a = M.seen(e, 0), q = M.seen(e, 0.6); return 'The arrows changed, and the sum of the energies went from ' + Math.round(a[0].E + a[1].E) + ' GeV to ' + Math.round(q[0].E + q[1].E) + ' GeV. The invariant mass stayed at ' + Math.round(M.invMass(q[0], q[1])) + ' GeV, and the histogram did not change either. It is called “invariant” because every observer gets the same value.'; } }
    ]);
    function good() { for (var i = 0; i < evs.length; i++) { var e = evs[i], p = e.p[0], q = e.p[1]; if (e.sig && Math.abs(e.m0 - M.MZ) < 0.4 && Math.abs(p.py) > 28 && Math.abs(p.px + q.px) < 25 && Math.abs(p.px) > 15) return i; } return 0; }
  }

  EPPUI.boot({
    name: 'kinematics', title: 'Kinematics of collisions and decays', lead: 'Particles collide, a particle decays, and we find the particle that decayed. Three scenes, using only the conservation of energy and momentum.',
    links: [{ href: '../ch04_relativistic_kinematics.html#sec4-4', label: 'Section 4.4' }, { href: '../ch04_relativistic_kinematics.html#sec4-5', label: 'Section 4.5' }, { href: '../ch04_relativistic_kinematics.html#sec4-3-2', label: 'Section 4.3.2' }],
    scenes: [
      { key: 'collide', tab: 'Collide particles', title: 'How does the way of colliding change the usable energy?', lead: 'The same proton beam either hits a proton at rest (left) or meets another beam head-on (right). Which one can make a new particle?', setup: setupCollide },
      { key: 'decay', tab: 'Decay in flight', title: 'When a flying particle decays, which way do the pieces go?', lead: 'The same decay is seen by an observer moving with the particle (left) and by one standing in the laboratory (right). The particle before the decay is called the parent, and the particles that come out are called the daughters.', setup: setupDecay },
      { key: 'mass', tab: 'Find a vanished particle', title: 'Can we find a vanished particle from the two that remain?', lead: 'A Z boson decays at once, sometimes into two muons. We collect only the collisions that gave two muons, and stack the value calculated from the two, one event at a time.', setup: setupMass }
    ]
  });
})();
