/* higgs.ui.js — pictures, controls and motion of the scenes */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_HIGGS, K = U.color;
  var CX = '#b03a2e', CE = '#2f7d4f';                 /* along the valley, ξ (red); up the valley wall, η (green). Same as Figure 13.3 */
  var TAU = 2 * Math.PI;

  /* =================================================================
     Scene 1: Where does the ball settle?
     ================================================================= */
  function setupBottle(S) {
    var TOP = 0.15, ZS = 2.4, N = 600;                    /* height of the cut, vertical scale, points per motion */
    var seed = 3, rest = null, marks = [], run = null, k = 1, view, btnA, btnB;
    /* rest: settled angle (null = center). marks: earlier settled angles. run: [{path, kind:'free'|'along'|'climb'}], k: progress 0→1 */
    function mu2() { return Math.round(10 * S.get('mu2')) / 10 || 0; }
    function broken() { return mu2() > 0; }
    function deg(a) { return Math.round(((a / TAU * 360) % 360 + 360) % 360) % 360; }

    function drop(angle) {                             /* from release to rest (time scaled by 1/μ) */
      var m = mu2(), s = Math.sqrt(Math.max(Math.abs(m), 0.15)), r0 = m > 0 ? 0.03 * M.vev(m) : 0.75 * M.rim(m, TOP);
      return { kind: 'free', angle: angle, path: M.roll([r0 * Math.cos(angle), r0 * Math.sin(angle), 0, 0], m, 0.4 * s, 26 / s, N) };
    }
    function push(kind) {                              /* push with equal strength (equal initial speed) in one of the 2 directions */
      var m = mu2(), v = M.vev(m), a = rest || 0, u = 0.4 * Math.max(Math.abs(m), 0.1), d = kind === 'climb' ? a : a + TAU / 4;
      return { kind: kind, angle: a, path: M.roll([v * Math.cos(a), v * Math.sin(a), u * Math.cos(d), u * Math.sin(d)], m, 0.15, 45, N) };
    }
    function release(done) {
      seed += 1; if (rest !== null && marks.indexOf(rest) < 0) marks.push(rest);
      var a = U.rng(seed)() * TAU; run = [drop(a)]; rest = broken() ? a : null; if (!broken()) marks = [];
      S.anim(3200, function (t) { k = t; }, done);
    }
    function shake(kinds, done) {
      var top = broken() && rest === null; if (top) rest = 5.6;
      if (!broken()) rest = null;
      marks = []; run = kinds.map(push); k = 0;
      var al = run.filter(function (b) { return b.kind === 'along'; })[0], from = rest;
      if (al && broken() && run.length === 1) { var e = al.path[N]; rest = Math.atan2(e[1], e[0]); }
      run.from = from;
      if (!top) { S.anim(6500, function (t) { k = t; }, done); return; }
      var fall = [drop(from)], pushed = run, p = 0.3; run = fall;                /* if on the hilltop, roll down to the valley first, then push */
      S.anim(9300, function (t) { if (t < p) { run = fall; k = t / p; } else { run = pushed; k = (t - p) / (1 - p); } }, done);
    }
    function at(b) { var x = k * N, i = Math.min(N - 1, Math.floor(x)), f = x - i, p = b.path[i], q = b.path[i + 1]; return [U.lerp(p[0], q[0], f), U.lerp(p[1], q[1], f)]; }
    function colOf(b) { return b.kind === 'along' ? CX : b.kind === 'climb' ? CE : K.particle; }
    function balls() {
      if (run) return run.map(function (b) { var p = at(b); return { x: p[0], y: p[1], kind: b.kind, col: colOf(b), b: b }; });
      var v = rest === null ? 0 : M.vev(mu2()), a = rest || 0;
      return [{ x: v * Math.cos(a), y: v * Math.sin(a), kind: 'rest', col: K.particle }];
    }

    function describe() {
      if (!broken()) return 'Surface with a single valley at the center. The ball settles at the center.';
      if (rest === null) return 'Surface shaped like the bottom of a wine bottle. The ball is on top of the central hill.';
      return 'Surface shaped like the bottom of a wine bottle. The ball is at the bottom of the valley at an angle of ' + deg(rest) + ' degrees.';
    }
    S.canvas({
      aspect: 0.6, narrow: 1.0, maxHeight: 450,
      label: describe,
      draw: function (c, W, H) {
        var small = W < 600, m = mu2(), bs = balls();
        var aw = small ? W : W * 0.63, ah = small ? H - 128 : H;
        view.place(aw / 2, ah * 0.5 + (small ? 0 : 4), Math.min(aw / 3.9, ah / (small ? 3.85 : 3.5)));
        area = [aw, ah]; taken = []; surface(c, m, bs, small);
        if (small) { var w = (W - 30) / 2; panel(c, [10, H - 122, 10 + w, H - 4], 0, m, bs, small); panel(c, [20 + w, H - 122, 20 + 2 * w, H - 4], 1, m, bs, small); }
        else { var x0 = aw + 6, h = (H - 34) / 2; panel(c, [x0, 12, W - 10, 12 + h], 0, m, bs, small); panel(c, [x0, 22 + h, W - 10, 22 + 2 * h], 1, m, bs, small); }
      }
    });
    view = S.view3({ yaw: -30, pitch: 40, presets: [{ label: 'Oblique', yaw: -30, pitch: 40 }, { label: 'Side', pitch: 14 }, { label: 'Top', pitch: 88 }] });
    S.caption('The position of the ball is not a place in space; it is the “value of the field.” The angle is 0° at the <i>φ</i><sub>1</sub> arrow and increases counterclockwise viewed from above. The scale is for <i>λ</i> = 1 (the height is exaggerated 2.4 times).');

    /* ---- 3D picture ---- */
    function P(r, a, lift) { return view.project([r * Math.cos(a), r * Math.sin(a), (M.V(r, mu2()) + 0.1) * ZS + (lift || 0)]); }
    function mix(a, b, t) { return a.map(function (x, i) { return Math.round(U.lerp(x, b[i], t)); }); }
    function heat(z) { var t = U.clamp((z + 0.25) / (TOP + 0.25), 0, 1); return t < 0.5 ? mix([92, 158, 184], [214, 232, 226], t * 2) : mix([214, 232, 226], [240, 203, 140], t * 2 - 1); }
    var area = [0, 0], taken = [];
    function surface(c, m, bs, small) {
      var R = M.rim(m, TOP), nr = 16, na = 48, items = [], i, j, v = M.vev(m);
      var g = []; for (i = 0; i <= nr; i++) { g.push([]); for (j = 0; j <= na; j++) g[i].push(P(R * i / nr, TAU * j / na)); }
      for (i = 0; i < nr; i++) for (j = 0; j < na; j++) (function (i, j) {
        var q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], r = R * (i + 0.5) / nr, a = TAU * (j + 0.5) / na;
        var ar = 0; for (var n = 0; n < 4; n++) { var s = q[n], e = q[(n + 1) % 4]; ar += s.x * e.y - e.x * s.y; }       /* orientation on screen: is the upper face visible? */
        var up = ar < 0, sl = M.dV(r, m) * ZS, lit = (1 - 0.45 * sl * Math.cos(a + 1.1)) / Math.sqrt(1 + sl * sl);     /* light from obliquely above */
        items.push({ depth: view.dir([r * Math.cos(a), r * Math.sin(a), (M.V(r, m) + 0.1) * ZS])[2], draw: function () {
          var col = heat(M.V(r, m)), f = U.clamp(0.8 + 0.22 * lit, 0.8, 1.04); col = col.map(function (x) { return Math.min(255, Math.round(x * f)); });
          c.beginPath(); q.forEach(function (p, n) { if (n) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.closePath();
          c.fillStyle = 'rgba(' + col.join(',') + ',' + (up ? 1 : 0.14) + ')'; c.fill();
          c.lineWidth = 0.7; c.strokeStyle = up ? 'rgba(60,90,105,.28)' : 'rgba(60,90,105,.13)'; c.stroke();
        } });
      })(i, j);
      bs.forEach(function (b) { var r = Math.hypot(b.x, b.y), a = Math.atan2(b.y, b.x); items.push({ depth: view.dir([b.x, b.y, (M.V(r, m) + 0.1) * ZS])[2] + 0.22, draw: function () { ball(c, P(r, a, 0.09), b.col, small ? 8 : 11); } }); });
      U.sortByDepth(items).forEach(function (q) { q.draw(); });
      bs.forEach(function (b) { trail(c, b); if (!v) ball(c, P(Math.hypot(b.x, b.y), Math.atan2(b.y, b.x), 0.09), b.col, small ? 8 : 11); });
      /* ring at the valley bottom, and earlier resting places */
      if (v) {
        c.save(); c.strokeStyle = CX; c.lineWidth = 1.6; c.setLineDash(U.dash.dashed); c.globalAlpha = 0.75; c.beginPath();
        for (j = 0; j <= 96; j++) { var p = P(v, TAU * j / 96, 0.01); if (j) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); } c.stroke(); c.restore();
        marks.forEach(function (a) { ring(c, P(v, a, 0.03), K.particle, small ? 6 : 8); });
        if (run && run[0].kind !== 'free') ring(c, P(v, run.from, 0.03), K.sub, small ? 6 : 8);
        bs.forEach(function (b) { ball(c, P(Math.hypot(b.x, b.y), Math.atan2(b.y, b.x), 0.09), b.col, small ? 8 : 11); });       /* draw on top of the ring */
      }
      axis(c, 0, R, v ? '*φ*_{1} (0°)' : '*φ*_{1}', small); axis(c, TAU / 4, R, '*φ*_{2}', small);
      if (v) sense(c, R, small);
      if (v && rest !== null && (!run || (run.length === 1 && k === 1))) hints(c, rest, v, R, small);
    }
    /* axis directions: short arrows outside the surface, at the height of the valley bottom */
    function axis(c, a, R, name, small) {
      var z = (M.V(M.vev(mu2()), mu2()) + 0.1) * ZS, w = function (r) { return view.project([r * Math.cos(a), r * Math.sin(a), z]); };
      var p = w(R + 0.06), q = w(R + 0.42), dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), sz = small ? 12 : 14;
      if (d < 8) return;
      var ux = dx / d, uy = dy / d, hw = U.textWidth(c, name, sz) / 2 + 2, hh = sz * 0.75, aw = area[0], ah = area[1];
      /* label on the extension of the arrow, 7 px beyond the tip; near the edge of the picture shorten the arrow, and if that fails put the label beside it */
      var arc = [], i; if (broken()) for (i = 0; i <= 30; i++) { var t0 = U.lerp(0.14, 1.02, i / 30), r0 = R + 0.24; arc.push(view.project([r0 * Math.cos(t0), r0 * Math.sin(t0), z])); }
      for (i = 0; i <= 8; i++) { var o = TAU / 4 - a, r1 = R + 0.06 + 0.045 * i; arc.push(view.project([r1 * Math.cos(o), r1 * Math.sin(o), z])); }
      var reach = Math.min((hw + 5) / Math.max(Math.abs(ux), 1e-6), (hh + 7) / Math.max(Math.abs(uy), 1e-6)), side = hw * Math.abs(uy) + hh * Math.abs(ux) + 6;
      var fits = function (x, y) { return x - hw >= 2 && x + hw <= aw - 2 && y - hh >= 2 && y + hh <= ah - 2 && !arc.some(function (t) { return Math.abs(t.x - x) < hw + 6 && Math.abs(t.y - y) < hh + 6; }); }, len = d, lx, ly, ok = false, n;
      for (n = 0; n < 8 && !ok; n++) { len = Math.max(d * (1 - 0.1 * n), Math.min(d, 14)); lx = p.x + ux * (len + reach); ly = p.y + uy * (len + reach); ok = fits(lx, ly); }
      for (n = 0; n < 96 && !ok; n++) { var sg = n % 2 ? -1 : 1, b = len + 6 - 6 * ((n >> 1) % 12); if (n && n % 24 === 0) side += 9; lx = p.x + ux * b - uy * side * sg; ly = p.y + uy * b + ux * side * sg; ok = fits(lx, ly); }
      U.arrow(c, p.x, p.y, p.x + ux * len, p.y + uy * len, { color: K.sub, width: 1.8, head: 9 });
      U.label(c, name, lx, ly, { size: sz, color: K.sub });
      taken.push([lx - hw, ly - hh, lx + hw, ly + hh]);
      for (n = 0; n <= 6; n++) taken.push([p.x + ux * len * n / 6, p.y + uy * len * n / 6, p.x + ux * len * n / 6, p.y + uy * len * n / 6]);
    }
    function sense(c, R, small) {
      var z = (M.V(M.vev(mu2()), mu2()) + 0.1) * ZS, w = function (a, r) { return view.project([r * Math.cos(a), r * Math.sin(a), z]); }, i, n = 24, a0 = 0.14, a1 = 1.02, p = [], r = R + 0.24;
      for (i = 0; i <= n; i++) p.push(w(U.lerp(a0, a1, i / n), r));
      c.save(); c.strokeStyle = K.rotation; c.lineWidth = small ? 2 : 2.6; c.beginPath(); p.slice(0, n - 1).forEach(function (q, j) { if (j) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }); c.stroke(); c.restore();
      [n / 2, n].forEach(function (j) { U.arrow(c, p[j - 2].x, p[j - 2].y, p[j].x, p[j].y, { color: K.rotation, width: small ? 2 : 2.6, head: small ? 9 : 12 }); });
      /* “angle” label: beyond the end of the arc; if too close to the axis labels or arrows, move it to free space nearby */
      var sz = small ? 11 : 13, hw = U.textWidth(c, 'angle', sz, true) / 2 + 1, hh = sz * 0.75, t = w(1.24, r + 0.04), best = -1e9, at = t, k;
      p.forEach(function (q) { taken.push([q.x, q.y, q.x, q.y]); });
      for (k = 0; k < 61 && best < 4; k++) {
        var ring0 = Math.ceil(k / 12), th = k * TAU / 12, x = t.x + ring0 * 9 * Math.cos(th), y = t.y + ring0 * 7 * Math.sin(th), gap = Math.min(x - hw, area[0] - x - hw, y - hh, area[1] - y - hh) + 2;
        taken.forEach(function (b) { gap = Math.min(gap, Math.max(b[0] - x - hw, x - hw - b[2], b[1] - y - hh, y - hh - b[3])); });
        if (gap > best + 0.5) { best = gap; at = { x: x, y: y }; }
      }
      U.label(c, 'angle', at.x, at.y, { size: sz, bold: true, color: K.rotation });
    }
    function ball(c, p, col, r) { var g = c.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.1, p.x, p.y, r); g.addColorStop(0, '#fff'); g.addColorStop(0.35, col); g.addColorStop(1, col); c.save(); c.setLineDash([]); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    function ring(c, p, col, r) { c.save(); c.lineWidth = 2; c.strokeStyle = col; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); c.stroke(); c.restore(); }
    function trail(c, b) {
      if (!b.b) return; var n = Math.floor(k * N); if (n < 2) return;
      c.save(); c.strokeStyle = b.col; c.lineWidth = 2.4; c.globalAlpha = 0.6; c.lineJoin = 'round'; c.beginPath();
      for (var i = 0; i <= n; i += 2) { var p = b.b.path[i], q = P(Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]), 0.02); if (i) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.stroke(); c.restore();
    }
    /* the 2 directions around the settled ball */
    function curve(c, pts, col) { var n = pts.length, e = pts[n - 1], d = pts[n - 3]; c.save(); c.strokeStyle = col; c.lineWidth = 3.5; c.beginPath(); pts.slice(0, n - 2).forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.stroke(); c.restore(); U.arrow(c, d.x, d.y, e.x, e.y, { color: col, width: 3.5, head: 11 }); }
    function hints(c, a, v, R, small) {
      [1, -1].forEach(function (s) {
        var A = [], B = [], i; for (i = 0; i <= 10; i++) { A.push(P(v, a + s * (0.24 + 0.05 * i), 0.03)); B.push(P(s > 0 ? U.lerp(v + 0.2 * v, v + 0.85 * (R - v), i / 10) : U.lerp(0.8 * v, 0.42 * v, i / 10), a, 0.03)); }
        curve(c, A, CX); curve(c, B, CE);
      });
      var t = P(v, a + 0.95, 0.03), e = P(v + 0.85 * (R - v), a, 0.03), o = { size: small ? 13 : 16, bold: true }; U.label(c, '*ξ*', t.x, t.y, Object.assign({ color: CX }, o)); U.label(c, '*η*', e.x + 12, e.y - 6, Object.assign({ color: CE }, o));
    }

    /* ---- cross sections ---- */
    function panel(c, b, which, m, bs, small) {
      var v = M.vev(m), R = 1.62, col = which ? CE : CX, top = b[1] + (small ? 36 : 44), bot = b[3] - (small ? 24 : 30), xm = (b[0] + b[2]) / 2, hw = (b[2] - b[0]) / 2 - 12;
      function X(x) { return xm + hw * x; } function Y(z) { return bot - (bot - top) * (z + 0.27) / (TOP + 0.27); }
      c.save(); c.fillStyle = '#fbfcfc'; c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); c.fill(); c.stroke(); c.restore();
      var t1 = m > 0 ? (which ? 'Up the wall *η*' : 'Along the valley *ξ*') : (which ? 'Along *φ*_{1}' : 'Along *φ*_{2}'), full = t1 + ' (cross section)';
      U.label(c, !small && U.textWidth(c, full, 14, true) < b[2] - b[0] - 14 ? full : t1, b[0] + 8, b[1] + 13, { size: small ? 12 : 14, align: 'left', bold: true, color: col, halo: false });
      var bl = bs.filter(function (q) { return q.kind === 'free' || q.kind === (which ? 'climb' : 'along'); })[0], flat = m > 0 && !which, x, z, ghost = null;
      var r = bl ? Math.hypot(bl.x, bl.y) : 0;
      if (flat) {
        z = bl && bl.kind === 'free' ? M.V(r, m) : M.V(rest === null ? 0 : v, m); x = 0;
        if (bl && bl.kind === 'along') { x = wound(bl.b) / Math.PI; ghost = [0, M.V(v, m)]; }
      } else if (m > 0) {
        x = bl ? r : (rest === null ? 0 : v); z = M.V(x, m); x /= R; if (bl && bl.kind === 'climb') ghost = [v / R, M.V(v, m)];
      } else { x = bl ? (bl.kind === 'free' ? (which ? bl.x : bl.y) : which ? bl.x : bl.y) : 0; z = M.V(x, m); x /= R; if (bl && bl.kind !== 'free') ghost = [0, 0]; }
      c.save(); c.strokeStyle = col; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath();
      if (flat) { c.moveTo(X(-1), Y(z)); c.lineTo(X(1), Y(z)); }
      else { var rm = M.rim(m, TOP); for (var i = 0; i <= 80; i++) { var q = -rm + 2 * rm * i / 80; if (i) c.lineTo(X(q / R), Y(M.V(q, m))); else c.moveTo(X(q / R), Y(M.V(q, m))); } }
      c.stroke(); c.restore();
      var hill = rest === null || (bl && bl.kind === 'free' && r < v / Math.sqrt(3));      /* where the surface curves downward (hill side) */
      var br = small ? 6 : 8, off = br + 2;
      if (ghost) ring(c, { x: X(ghost[0]), y: Y(ghost[1]) - off }, K.sub, br - 1);
      ball(c, { x: X(U.clamp(x, -1, 1)), y: Y(z) - off }, bl ? bl.col : K.particle, br);
      U.label(c, flat ? (hill ? small ? 'Same height all around' : 'Same height at every angle' : 'Flat: no restoring force') : m > 0 ? (hill ? 'Hilltop: cannot stay' : 'Slope: pushed back') : m === 0 ? small ? 'Flat: weak push back' : 'Flat bottom: weak restoring force' : 'Slope: pushed back', xm, b[3] - (small ? 11 : 14), { size: small ? 11 : 12.5, color: K.ink, halo: false });
    }
    function wound(b) { var n = Math.floor(k * N), a = b.angle, i, t; for (i = 0; i <= n; i += 4) { t = Math.atan2(b.path[i][1], b.path[i][0]); while (t - a > Math.PI) t -= TAU; while (t - a < -Math.PI) t += TAU; a = t; } return a - b.angle; }

    /* ---- controls ---- */
    S.main('▶ Release the ball', function () { release(); });
    function relabel() { btnA.label(broken() ? 'Push along the valley' : 'Push along <i>φ</i><sub>2</sub>'); btnB.label(broken() ? 'Push up the wall' : 'Push along <i>φ</i><sub>1</sub>'); }
    S.slider({ id: 'mu2', label: 'Shape of the surface, <i>μ</i><sup>2</sup>', min: -0.5, max: 1, step: 0.1, value: 1,
      format: function (v) { v = Math.round(10 * v) / 10 || 0; return U.mn(v.toFixed(1)) + (v > 0 ? ' (wine bottle)' : ' (1 central valley)'); },
      onChange: function () { run = null; marks = []; if (!broken()) rest = null; relabel(); } });
    btnA = S.button('Push along the valley', function () { shake(['along']); });
    btnB = S.button('Push up the wall', function () { shake(['climb']); });
    function endAngle(b) { return Math.atan2(b.path[N][1], b.path[N][0]); }
    S.readout(function () {
      var m = M.masses(mu2()), b = broken(), f = function (x) { return U.fmt(x, 2); };
      var place = !b ? 'center (1 place only)' : rest === null ? 'still on the hilltop' : S.running() ? '…' : run && run.length === 2 ? 'green ' + deg(rest) + '°, red ' + deg(endAngle(run[0])) + '°' : 'valley at ' + deg(rest) + '°';
      return [{ label: 'Where the ball is', value: place, note: !b ? 'vacuum value <i>v</i> = 0' : (run && run[0].kind === 'free' && !S.running() ? 'the surface is still symmetric, but the ball chose one direction; ' : '') + 'radius of the valley bottom (vacuum value) <i>v</i> = ' + f(M.vev(mu2())) },
        { label: b ? 'Mass of the oscillation along the valley, <i>m<sub>ξ</sub></i>' : 'Mass of the oscillation along <i>φ</i><sub>2</sub>', value: f(m.along), note: b ? 'no restoring force (Nambu–Goldstone mode)' : 'the 2 directions are equivalent' },
        { label: b ? 'Mass of the oscillation up the wall, <i>m<sub>η</sub></i>' : 'Mass of the oscillation along <i>φ</i><sub>1</sub>', value: f(m.climb), note: b ? 'the slope pushes it back (Higgs mode)' : 'the 2 directions are equivalent' }];
    });
    S.reset(function () { seed = 3; rest = null; marks = []; run = null; k = 1; relabel(); });
    function setup(m) { S.controls.mu2.set(m); relabel(); marks = []; run = null; rest = null; }
    S.tries([
      { label: 'What if you release it 3 times?', look: 'Each time the ball is released from almost the same point at the top of the hill. Compare where it settles.',
        run: function (done) {
          setup(1); var as = [6, 9, 48].map(function (s) { return U.rng(s)() * TAU; }), ds = as.map(drop); rest = as[2]; release.last = as;
          S.anim(8400, function (t) { var i = Math.min(2, Math.floor(3 * t)); run = [ds[i]]; k = t === 1 ? 1 : Math.min(1, (3 * t - i) * 1.12); marks = as.slice(0, i); }, done);
        },
        learned: function () { return 'The ball settled at ' + release.last.map(function (a) { return deg(a) + '°'; }).join(', ') + '—a different angle each time. The surface has the same shape in every direction (the law stays symmetric), but the ball chooses one direction (the state is not symmetric). This is spontaneous symmetry breaking.'; } },
      { label: 'What if you push equally hard in 2 directions?', look: 'Red is pushed along the valley, green up the valley wall. Which one returns to the gray ring (the starting place)?',
        run: function (done) { setup(1); view.home(); rest = 5.6; shake(['along', 'climb'], done); },
        learned: 'Green was pushed back by the slope, oscillated many times, and returned to its starting place. This is the Higgs mode, which has mass. Red has no restoring force, so it moved as far as the push carried it and did not return. This is the massless Nambu–Goldstone mode (it finally stops only because weak friction was added to make the motion easier to see).' },
      { label: 'What if there is only 1 valley?', look: '<i>μ</i><sup>2</sup>  is made negative, and the ball is pushed in 2 directions as before. Look for a difference in the oscillations.',
        run: function (done) { setup(-0.5); view.home(); shake(['along', 'climb'], done); },
        learned: 'The oscillations in the 2 directions had the same frequency, and both balls returned to the center. Only when the surface takes the shape of the bottom of a wine bottle do the oscillations split into 2 kinds, “massless” and “massive.”' }
    ]);
  }

  /* =================================================================
     Scene 2: What sets the mass of a particle?
     ================================================================= */
  function setupMass(S) {
    var CT = K.weak, CW = '#0e6b7b', CL = '#b9770e';
    function v() { return S.get('v'); }
    function log() { return S.get('scale') === 'log'; }

    S.canvas({
      aspect: 0.56, narrow: 1.08, maxHeight: 460,
      label: function () { return 'Graph of mass (vertical) against coupling strength to the Higgs field (horizontal). The vacuum value is ' + Math.round(v()) + ' GeV and the W mass is ' + Math.round(M.mass(M.get('W').k, v())) + ' GeV. The other 2 pictures show the range of the weak force and the penetration depth of the magnetic field in lead.'; },
      draw: function (c, W, H) {
        var small = W < 600, gw = small ? W : W * 0.6, gh = small ? H - 118 : H;
        graph(c, [small ? 38 : 50, 26, gw - 12, gh - 40], small);
        var x0 = small ? 8 : gw + 14, x1 = W - 8;
        if (small) { var w = (W - 26) / 2; strip(c, [8, H - 112, 8 + w, H - 4], 0, true); strip(c, [18 + w, H - 112, 18 + 2 * w, H - 4], 1, true); }
        else { var h = (H - 26) / 2; strip(c, [x0, 8, x1, 8 + h], 0, false); strip(c, [x0, 18 + h, x1, 18 + 2 * h], 1, false); }
      }
    });
    function graph(c, box, small) {
      var L = log(), V = v(), ax = U.axes(c, L ? { box: box, xlog: true, ylog: true, x: [1e-6, 1], y: [1e-4, 1e3], xlabel: 'Coupling to the Higgs field (mass ÷ *v*)', ylabel: 'Mass (GeV)', yticks: [1e-4, 1e-3, 1e-2, 1e-1, 1, 10, 100, 1e3], xticks: [1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1] }
        : { box: box, x: [0, 0.8], y: [0, 220], xlabel: 'Coupling to the Higgs field (mass ÷ *v*)', ylabel: 'Mass (GeV)', yticks: [0, 50, 100, 150, 200], xticks: [0, 0.2, 0.4, 0.6, 0.8] });
      var lo = 1e-4, xs = [], i; for (i = 0; i <= 60; i++) xs.push(L ? Math.pow(10, -6 + i / 10) : 0.8 * i / 60);
      function curve(q) { return xs.map(function (x) { var m = M.mass(x, q); return L && m < lo ? null : m; }); }
      if (Math.round(V) !== 246) ax.line(xs, curve(M.V0), { color: K.ghost, width: 1.8, dash: U.dash.dashed });
      ax.line(xs, curve(V), { color: K.accent, width: 2.2 });
      var bw = small ? 9 : 14;
      function stem(kk, col, open) {
        var m = M.mass(kk, V), x = ax.X(kk), base = box[3];
        if (Math.round(V) !== 246) { var yg = ax.Y(M.mass(kk, M.V0)); c.save(); c.strokeStyle = K.ghost; c.lineWidth = 2; c.beginPath(); c.moveTo(x - bw / 2, yg); c.lineTo(x + bw / 2, yg); c.stroke(); c.restore(); }
        if (L && m <= lo) return null; var y = ax.Y(m);
        c.save(); c.globalAlpha = 0.85; c.fillStyle = open ? '#fff' : col; c.fillRect(x - bw / 2, y, bw, base - y); c.lineWidth = 1.8; c.strokeStyle = col; if (open) { c.setLineDash([4, 3]); c.strokeRect(x - bw / 2, y, bw, base - y); } c.restore();
        ax.point(kk, m, { color: col, open: open, r: small ? 4 : 5 }); return [x, y];
      }
      var fs = small ? 11 : 13, tiny = box[2] - box[0] < 245;
      var tops = {}; M.LIST.forEach(function (p) { if (L || p.k > 0.05) tops[p.id] = stem(p.k, p.kind === 'g' ? K.boson : p.kind === 'h' ? CW : K.quark); });
      var kt = S.get('k'), near = kt < 0.17, t = L && kt === 0 ? null : stem(kt, CT, true), o = { size: fs, bold: true, color: CT };
      if (t && L) { if (small) { /* no label on narrow screens (the dashed outline marks it) */ } else if (kt < 0.25) U.label(c, 'Trial', t[0] - 8, t[1] - 5, Object.assign({ align: 'right' }, o)); else U.label(c, 'Trial →', ax.X(0.27) - 4, (t[1] + box[3]) / 2, Object.assign({ align: 'right' }, o)); }
      else if (t && near && V >= (small ? 180 : 130)) { var yy = box[3] - (small ? 14 : 17); U.label(c, 'Trial', t[0] + bw / 2 + 5, yy - (small ? 6 : 8), Object.assign({ align: 'left' }, o)); U.label(c, String(Math.round(M.mass(kt, V))), t[0] + bw / 2 + 5, yy + (small ? 7 : 8), Object.assign({ align: 'left' }, o)); }
      else if (t && near) { var yl = Math.max(t[1] - (small ? 48 : 62), box[1] + 52); if (t[1] - yl > 20) { c.save(); c.strokeStyle = CT; c.lineWidth = 1.2; c.beginPath(); c.moveTo(t[0], yl + 8); c.lineTo(t[0], t[1] - 7); c.stroke(); c.restore(); } var tx = 'Trial ' + Math.round(M.mass(kt, V)); U.label(c, tx, Math.max(box[0] + 24, t[0] + 6 - U.textWidth(c, tx, fs, true)), yl, Object.assign({ align: 'left' }, o)); }
      var names = []; M.LIST.forEach(function (p) {
        var q = tops[p.id], dx = -7, dy = -8; if (!q) return;
        if (p.id === 'Z') dy = small ? -17 : -20; if (p.id === 'W') dy = small ? -4 : -5; if (V < 30 && p.kind === 'g') dy = p.id === 'W' ? -12 : -27;
        if (p.id === 'H') { dx = 10; dy = small ? -12 : -16; }
        if (small && !L && p.id === 't' && V < 150) { dx = -2; dy = tiny ? -23 : -18; } else if (tiny && !L && p.id === 't') dx = -5;      /* narrow screens, small v: above the Higgs label */
        var name = p.id === 'H' ? 'Higgs' : p.name, al = 'right';
        if (L) { if (p.id === 'W' || p.id === 'H') return; if (p.id === 'Z') { name = 'W, Z, Higgs'; dx = small ? -14 : 4; dy = small ? -5 : -20; } if (p.id === 't') { dx = 8; dy = small ? -16 : -30; } if (p.id === 'tau') dy = -3; if (p.id === 'b') { dx = 4; dy = -15; } if (p.id === 'e') { al = 'left'; dx = -8; dy = small ? -33 : -42; } }
        var tn = L ? name : name + ' ' + Math.round(M.mass(p.k, V)); names.push({ id: p.id, q: q, txt: tn, x: q[0] + dx, y: Math.max(q[1] + dy, box[1] + 6), al: al, w: U.textWidth(c, tn, fs, true), color: p.kind === 'g' ? '#8a5a00' : p.kind === 'h' ? CW : K.quark });
      });
      var r1 = tiny ? ['Electron, muon,', 'tau, bottom'] : ['Electron, muon, tau, bottom'], r2 = small ? 'Photon, gluon: 0' : 'Photon, gluon (mass 0)', rs = tiny ? 10.5 : small ? 11 : 12.5, rx = box[0] + (tiny ? 3 : 10), ry = tiny ? [6, 17, 29] : small ? [8, 20] : [16, 35];
      if (!L && t && !near) {
        var tt = 'Trial ' + Math.round(M.mass(kt, V)), at = arrange(names, t, U.textWidth(c, tt, fs, true), fs, box, (tiny ? [r2].concat(r1) : r1.concat(r2)).map(function (a, n) { return [rx, box[1] + ry[n] - 7, rx + U.textWidth(c, a, rs, true), box[1] + ry[n] + 7]; }), small);
        if (at) { c.save(); c.strokeStyle = CT; c.lineWidth = 1.2; c.beginPath(); c.moveTo(at.a[0], at.a[1]); c.lineTo(at.b[0], at.b[1]); c.stroke(); c.restore(); U.label(c, tt, at.x, at.y, Object.assign({ align: 'left' }, o)); }
        else {                                       /* if there is no room above, put it at the foot of its own dashed bar, between the neighboring bars */
          var xs2 = [box[0]].concat(names.map(function (n) { return n.q[0]; })), lo2 = Math.max.apply(null, xs2.filter(function (q) { return q < t[0]; })), hi2 = Math.min.apply(null, xs2.filter(function (q) { return q > t[0]; }).concat(box[2])), hw = U.textWidth(c, 'Trial', fs, true) / 2 + bw / 2 + 1, cx = hi2 - lo2 < 2 * hw ? (lo2 + hi2) / 2 : U.clamp(t[0], lo2 + hw, hi2 - hw);
          U.label(c, 'Trial', cx, box[3] - 21, o); U.label(c, String(Math.round(M.mass(kt, V))), cx, box[3] - 8, o);
        }
      }
      names.forEach(function (n) { U.label(c, n.txt, n.x, n.y, { size: fs, align: n.al, bold: true, color: n.color }); });
      if (!L) {                                        /* the light particles crowd near the origin */
        var px = ax.X(0.008), py = ax.Y(0); ax.point(0, 0, { color: K.sub, open: true, r: 4 }); 
        r1.forEach(function (a, n) { U.label(c, a, rx, box[1] + ry[tiny ? n + 1 : n], { size: rs, align: 'left', color: K.quark, bold: true }); });
        U.label(c, r2, rx, box[1] + ry[tiny ? 0 : 1], { size: rs, align: 'left', color: K.sub });
        U.arrow(c, box[0] + 16, box[1] + (small ? 38 : 48), px + 5, py - 14, { color: K.sub, width: 1.3, head: 8, dash: U.dash.dotted });
        /* slope triangle: 0.1 across gives 0.1 v up */
        var g = M.reading(false, V), x0 = ax.X(0.55), x1 = ax.X(0.55 + g.run), y0 = ax.Y(M.mass(0.55, V)), y1 = ax.Y(M.mass(0.55 + g.run, V));
        if (kt < 0.5 && box[3] - y0 > 36) {
          c.save(); c.strokeStyle = K.accent; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1, y1); c.stroke(); c.restore();
          U.label(c, 'run 0.1', (x0 + x1) / 2, y0 + 11, { size: 11, color: K.accent }); U.label(c, 'rise ' + Math.round(g.rise), (x0 + x1) / 2, y0 + 25, { size: 11, color: K.accent });
        }
      } else {
        if (tiny) ['Photon, gluon:', 'mass 0 (cannot', 'be drawn here)'].forEach(function (a, n) { U.label(c, a, box[0] + 4, box[1] + 8 + 12 * n, { size: 10.5, align: 'left', color: K.sub }); });
        else {
        U.label(c, 'Photon, gluon: mass 0', box[0] + 8, box[1] + (small ? 11 : 9), { size: small ? 11 : 12, align: 'left', color: K.sub });
        U.label(c, small ? '(cannot be drawn here)' : '(cannot be drawn on this scale)', box[0] + 8, box[1] + (small ? 25 : 26), { size: small ? 11 : 12, align: 'left', color: K.sub });
        }
        var hv = M.reading(true, V).value; if (hv > lo) U.arrow(c, box[2] + 5, box[3], box[2] + 5, ax.Y(hv), { color: K.accent, width: 2, head: 9 });      /* height at coupling 1 */
      }
      if (L && V < 1) U.label(c, 'All particles: mass 0 (below this scale)', (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, { size: small ? 12 : 14, bold: true, color: K.accent });
      var rd = M.reading(L, V); U.label(c, (L ? (small ? 'Height at right edge = ' : 'Height at coupling 1 = vacuum value ') : small ? 'Slope = vacuum value ' : 'Slope of the line = vacuum value ') + '*v* = ' + Math.round(rd.value) + ' GeV', box[2] + (small ? 6 : 0), box[1] - 13, { size: small ? 11 : 12.5, align: 'right', color: K.accent, bold: true });
    }
    /* where to put the label of the trial particle: above the line, clear of the other labels, the points and the arrow to the origin, with room for a leader to its point; the other labels move a little only if it does not fit */
    function arrange(names, t, w, fs, box, rows, small) {
      var h = fs * 0.6, sl = (box[3] - t[1]) / (t[0] - box[0]), e = small ? 7 : 9, best = null, pos = [], x, y;
      function by(id) { return names.filter(function (n) { return n.id === id; })[0]; }
      function line(q) { return box[3] - (q - box[0]) * sl; }
      function gap(q, b) { return Math.hypot(Math.max(b[0] - q[0], 0, q[0] - b[2]), Math.max(b[1] - q[1], 0, q[1] - b[3])); }
      function left(id) { return Math.min(0, t[0] - 7 - by(id).x); }
      function hit(a, b, m) { return a[0] < b[2] + m && b[0] < a[2] + m && a[1] < b[3] + 1 && b[1] < a[3] + 1; }
      function clear(p, b, m) { return !hit(p.r, b, 5) && p.s.every(function (q) { return gap(q, b) >= m; }); }
      for (x = box[0] + (w < 50 && box[2] - box[0] < 260 ? 46 : small ? 54 : 62); x < t[0] + 24; x += 4) for (y = box[1] + h + 1; y < t[1] - h - 8; y += 3) {
        if (y + h + 4 > line(x + w) || x + w > box[2]) continue;
        var a = [U.clamp(t[0], x - 3, x + w + 3), y + h + 1], d; if (a[0] !== t[0]) a[1] = U.clamp(t[1], y, y + h + 1); d = Math.hypot(t[0] - a[0], t[1] - a[1]); if (d < e + 7) continue;
        var b = [t[0] + (a[0] - t[0]) * e / d, t[1] + (a[1] - t[1]) * e / d], p = { x: x, y: y, a: a, b: b, d: d, r: [x, y - h, x + w, y + h], s: [] }, i; for (i = 0; i <= 16; i++) p.s.push([a[0] + (b[0] - a[0]) * i / 16, a[1] + (b[1] - a[1]) * i / 16]);
        if (rows.every(function (r) { return clear(p, r, 3); }) && names.every(function (n) { return Math.abs(n.q[0] - t[0]) < 9 || clear(p, [n.q[0] - 4, n.q[1] - 4, n.q[0] + 4, n.q[1] + 4], 3); })) pos.push(p);
      }
      pos.sort(function (m, n) { return m.d - n.d; });
      var zr = 12 + by('Z').w, hr = Math.max(0, t[0] + 8 - by('H').x + by('H').w), ch = { W: [[0, 0], [left('W'), 0]], Z: [[0, 0], [0, -6], [left('Z'), 0], [left('Z'), -6], [zr, 0], [zr, -6]], H: [[0, 0], [0, -6], [0, -12], [8, 0], [12, -6], [18, -10], [-17, 6], [left('H'), 0], [left('H'), 6], [hr, -4], [hr, -10], [0, -24]], t: [[0, 0], [0, -6], [0, -12], [4, -20]] };
      ch.W.forEach(function (sw, iw) { ch.Z.forEach(function (sz, iz) { ch.H.forEach(function (sh, ih) { ch.t.forEach(function (st, it) {
        var cost = 12 * (iw + iz + ih + it) + 2 * (Math.max(0, -16 - sw[0]) + Math.max(0, -16 - sz[0])); if (best && cost >= best.cost) return;
        var sf = { W: sw, Z: sz, H: sh, t: st }, rc = names.map(function (n) { var q = n.x + sf[n.id][0], yy = Math.max(n.y + sf[n.id][1], box[1] + 6); return [q - n.w, yy - h, q, yy + h]; }), k, m;
        for (k = 0; k < rc.length; k++) { if (gap(t, rc[k]) < 7 || (sf[names[k].id][0] > 0 && rc[k][3] + 2 > line(rc[k][2]))) return; for (m = 0; m < k; m++) if (hit(rc[k], rc[m], 3)) return; if (cost) for (m = 0; m < rows.length; m++) if (hit(rc[k], rows[m], 6)) return; }
        for (k = 0; k < pos.length && (!best || cost + pos[k].d < best.cost); k++) if (rc.every(function (r) { return clear(pos[k], r, 2.5); })) { best = { cost: cost + pos[k].d, p: pos[k], sf: sf }; return; }
      }); }); }); });
      if (!best) return null;
      names.forEach(function (n) { n.x += best.sf[n.id][0]; n.y = Math.max(n.y + best.sf[n.id][1], box[1] + 6); });
      return best.p;
    }
    /* strength falling as e^{−x/R}. which 0: weak force, 1: magnetic field in lead. Width = 5 times the length at v = 246 GeV */
    function strip(c, b, which, small) {
      var narrow = b[2] - b[0] < 135, V = v(), R0 = which ? M.LL_PB : M.reachW(M.V0), R = which ? M.reachPb(V) : M.reachW(V), full = 5 * R0, col = which ? K.axial : K.weak;
      var L = b[0] + (small ? 16 : 22), top = b[1] + (small ? 34 : 48), bot = b[3] - (small ? 20 : 30), w = b[2] - 8 - L, x, px;
      c.save(); c.fillStyle = '#fbfcfc'; c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); c.fill(); c.stroke(); c.restore();
      U.label(c, which ? (small || U.textWidth(c, 'Magnetic field in superconducting lead', 13, true) > b[2] - b[0] - 12 ? 'Magnetic field in lead' : 'Magnetic field in superconducting lead') : small ? 'Weak-force range' : 'Range of the weak force', b[0] + (narrow ? 5 : 8), b[1] + 13, { size: narrow ? 11 : small ? 12 : 13, align: 'left', bold: true, color: col, halo: false });
      c.save(); var gr = c.createLinearGradient(L, 0, L + w, 0); for (px = 0; px <= 20; px++) gr.addColorStop(px / 20, 'rgba(' + (which ? '26,79,138' : '85,60,139') + ',' + (0.5 * (R === Infinity ? 1 : M.decay(px / 20 * full / R))).toFixed(4) + ')'); c.fillStyle = gr; c.fillRect(L, top, w, bot - top);
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (px = 0; px <= w; px += 2) { x = px / w * full; var y = bot - (bot - top) * (R === Infinity ? 1 : M.decay(x / R)); if (px) c.lineTo(L + px, y); else c.moveTo(L + px, y); } c.stroke();
      c.strokeStyle = K.sub; c.lineWidth = 1.2; c.beginPath(); c.moveTo(L, bot); c.lineTo(L + w, bot); c.stroke();
      if (which) { c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(b[0] + 4, top, L - b[0] - 4, bot - top); c.globalAlpha = 1; } else { c.fillStyle = col; c.beginPath(); c.arc(L - 7, (top + bot) / 2, small ? 5 : 7, 0, 7); c.fill(); }
      c.restore();
      var rx = R === Infinity ? 9e9 : L + w * R / full, u = which ? ' nm' : ' fm', s = R === Infinity ? 'Unlimited range' : U.fmt(R, 2) + u;
      if (rx < L + w) { c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.6; c.setLineDash(U.dash.dashed); c.beginPath(); c.moveTo(rx, top - 4); c.lineTo(rx, bot); c.stroke(); c.restore(); U.arrow(c, L, top - 5, rx, top - 5, { color: K.ink, width: 1.6, head: 7 }); }
      var ls = { size: small ? 11.5 : 13, bold: true, color: K.ink, box: b }, need = small ? 62 : 74;
      if (rx < L + w && rx + need < b[2]) U.label(c, s, rx + 6, top - 6, Object.assign({ align: 'left' }, ls));
      else if (rx < L + w) U.label(c, s, (L + rx) / 2, top - 6, ls);
      else U.label(c, R === Infinity ? s : s + ' (off scale)', L + w / 2 + (narrow ? 5 : 0), (top + bot) / 2 + (small ? 4 : 8), ls);
      U.label(c, which ? (small ? 'Outside → depth' : 'Left band: outside; deeper to the right') : (small ? narrow ? 'Distance →' : 'Distance from particle →' : 'Left dot emits a W; farther to the right'), (L + b[2]) / 2 - (small ? 6 : 10), b[3] - (small ? 9 : 14), { size: small ? 11 : 12, color: K.sub, halo: false });
    }
    S.caption('<i>v</i>  is varied here as a thought experiment (the real line then stays as a gray dashed line). For fermions, the horizontal value is 1/√2 times the Yukawa coupling <i>y<sub>f</sub></i> in Table 13.3. The dashed outline is the “trial particle.” The 2 small pictures are schematic, and the amplitude of the Cooper-pair wave in lead is changed by the same ratio as <i>v</i>.');

    S.main('▶ Raise the vacuum value from\u00a00', function () { sweep(0, 246); });
    function sweep(a, b, done) { S.anim(3000, function (t) { S.controls.v.set(t === 1 ? b : U.lerp(a, b, t)); }, done, { ease: true }); }
    S.slider({ id: 'v', label: 'Vacuum value (expectation value) <i>v</i>', min: 0, max: 300, step: 1, value: 246, format: function (x) { return Math.round(x) + ' GeV' + (Math.round(x) === 246 ? ' (real value)' : ' (hypothetical)'); } });
    S.slider({ id: 'k', label: 'Coupling of the trial particle', min: 0, max: 0.6, step: 0.01, value: 0.15, format: function (x) { return x.toFixed(2); } });
    S.choice({ id: 'scale', label: 'Scale', value: 'lin', options: [{ value: 'lin', label: 'Ordinary scale', sub: 'compare masses by bar length' }, { value: 'log', label: 'Powers-of-10 scale', sub: 'light particles are visible too' }] });
    S.readout(function () {
      var w = M.mass(M.get('W').k, v()), t = M.mass(S.get('k'), v()), r = M.reachW(v());
      return [{ label: 'Mass of the W', value: gev(w), note: 'coupling 0.33 × vacuum value' }, { label: 'Mass of the trial particle', value: gev(t), note: 'coupling ' + S.get('k').toFixed(2) + ' × vacuum value' },
        { label: 'Range of the weak force', value: r === Infinity ? 'unlimited' : 'about ' + U.html(U.fmt(r, 2)) + ' fm', note: 'shorter for a heavier W' }];
    });
    function gev(x) { return x === 0 ? '0' : 'about ' + U.html(U.fmt(x, 2)) + ' GeV'; }
    S.reset(function () {});
    function cond(v0, k0, s) { S.controls.v.set(v0); S.controls.k.set(k0); S.controls.scale.set(s); }
    S.tries([
      { label: 'What if the vacuum value halves?', look: 'See by what factor the bars change in length, and by what factor the 2 arrows in the small pictures change.',
        run: function (done) { cond(246, 0.15, 'lin'); sweep(246, 123, done); },
        learned: function () { return 'Every bar became half as long, and the W mass fell to about ' + U.fmt(M.mass(M.get('W').k, 123), 2) + ' GeV. In contrast, the range of the weak force and the penetration depth of the magnetic field became twice as long.'; } },
      { label: 'What if the coupling doubles?', look: 'The vacuum value stays at 246 GeV, and only the coupling of the trial particle goes from 0.15 to 0.30.',
        run: function (done) { cond(246, 0.15, 'lin'); S.anim(2200, function (t) { S.controls.k.set(t === 1 ? 0.3 : U.lerp(0.15, 0.3, t)); }, done, { ease: true }); },
        learned: function () { return 'The mass also doubled (about ' + U.fmt(M.mass(0.15, 246), 2) + ' → ' + U.fmt(M.mass(0.3, 246), 2) + ' GeV). Mass is resistance to being accelerated (inertia). The Higgs field does not put a brake on a flying particle.'; } },
      { label: 'Why is the electron so light?', look: 'The scale changes to powers of 10, and the vacuum value rises from 0. The line moves up without changing its slope. Compare the horizontal positions of the electron and the top.',
        run: function (done) { cond(0, 0.15, 'log'); sweep(1, 246, done); },
        learned: function () { return 'The vacuum value is common to all particles. The electron is light because its coupling is only about 1/' + (1e4 * Math.round(M.get('t').k / M.get('e').k / 1e4)).toLocaleString('en-US') + ' of that of the top. Why the couplings have these values is not yet known.'; } }
    ]);
  }

  EPPUI.boot({
    name: 'higgs', title: 'Spontaneous symmetry breaking and mass', lead: 'See in pictures how a ball settling at one point of a valley is connected to particles having mass.',
    links: [{ href: '../ch13_gauge_higgs.html#sec13-7', label: 'Section 13.7' }, { href: '../ch13_gauge_higgs.html#sec13-8', label: 'Section 13.8' }, { href: '../ch13_gauge_higgs.html#sec13-9', label: 'Section 13.9' }],
    scenes: [
      { key: 'bottle', tab: 'Release the ball', title: 'Where does the ball settle?', lead: 'The height of the surface is the energy of the Higgs field. At first the ball (the value of the field) sits on top of the central hill. What happens when you release it?', setup: setupBottle },
      { key: 'mass', tab: 'Set the mass', title: 'What sets the mass of a particle?', lead: 'The length of each bar is the mass of a particle. How do the masses change when you change the value of the Higgs field in the vacuum?', setup: setupMass }
    ]
  });
})();
