/* hadron.ui.js - building hadrons from quarks: pictures, controls, motion */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_HADRON, K = U.color, BAR = '\u0304';
  var FLAVOR = { u: '#1a5276', d: '#5b7f95', s: '#b9660e' };
  var RGB = { r: '#c0392b', g: '#1e8449', b: '#2471a3' }, GLUON = '#6c3483', LIT = '#c8471d';

  function circle(c, x, y, r, fill, line, w, dash) { c.save(); c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w || 2; c.stroke(); } c.restore(); }
  /* quark: filled ball with a white letter; antiquark: open ring with an overbar */
  function ball(c, x, y, r, ch, col, anti) {
    circle(c, x, y, anti ? r - 1.2 : r, anti ? '#fff' : col, anti ? col : null, 2.4);
    U.label(c, '*' + ch + (anti ? BAR : '') + '*', x, y - r * 0.1, { size: Math.max(11, r * 1.25), bold: true, color: anti ? col : '#fff', halo: false, box: false });
  }

  /* color charge: a word on large balls, R, G, B on small ones; anticolor: open ring with an overbar */
  var WORD = { r: 'red', g: 'green', b: 'blue' };
  function cball(c, x, y, r, ch, anti) {
    var col = RGB[ch], word = r >= 22, size = word ? 13 : Math.max(11, r * 1.15), yc = y + (anti ? (word ? 2 : r * 0.16) : 0), hw = size * (word ? WORD[ch].length * 0.28 : 0.34);
    circle(c, x, y, anti ? r - 1.2 : r, anti ? '#fff' : col, anti ? col : null, 2.4);
    U.label(c, word ? WORD[ch] : ch.toUpperCase(), x, yc, { size: size, bold: true, color: anti ? col : '#fff', halo: false, box: false });
    if (anti) { var yl = yc - size * (word ? 0.42 : 0.38) - 2; c.save(); c.strokeStyle = col; c.lineWidth = r > 14 ? 2 : 1.5; c.beginPath(); c.moveTo(x - hw, yl); c.lineTo(x + hw, yl); c.stroke(); c.restore(); }
  }

  /* === Scene 1: choose quarks and make a particle === */
  function setupBuild(S) {
    var k = 1, found = { oct: { p: 1 }, dec: {}, ps: {}, vec: {} };                /* k: progress of the assembly (0: apart, 1: done) */
    function kind() { return S.get('kind'); }
    function Kd() { return M.KIND[kind()]; }
    function seats() { var q = [S.get('q1'), S.get('q2')]; if (Kd().baryon) q.push(S.get('q3')); return q; }
    function now() { return M.assemble(kind(), seats()); }
    function mev(m) { return Math.round(m) + ' MeV'; }
    function names(r, sep) { return r.members.map(function (m) { return m.name; }).join(sep); }
    function mark() { now().members.forEach(function (m) { found[kind()][m.id] = 1; }); }
    function go(done) { k = 0; S.anim(Kd().baryon ? 2400 : 1900, function (t) { k = t; if (t === 1) mark(); }, done); }

    S.canvas({
      aspect: 0.62, get narrow() { return window.innerWidth < 350 ? 1.24 : 1.04; },   /* taller at 328 px (inside a chapter) so that the numbers do not overlap */
      maxHeight: 460,
      label: function () { var r = now(); return seats().map(function (q, i) { return (!Kd().baryon && i ? 'anti-' : '') + q; }).join(', ') + ' chosen. ' + (k < 1 ? 'Not assembled yet' : r.members.length ? 'Lit seat: ' + names(r, ' and ') : 'No seat fits this combination and spin'); },
      draw: function (c, W, H) {
        var small = W < 560, r = now(), qs = seats(), B = Kd().baryon, n = qs.length;

        var xs = W < 300, tiny = W < 340, cx = xs ? 66 : tiny ? 76 : small ? 92 : W * 0.175, cy = small ? 56 : H * 0.34, rx = xs ? 63 : tiny ? 72 : small ? 84 : Math.min(W * 0.155, 112), ry = small ? 42 : rx * 0.92, br = xs ? 13 : tiny ? 14 : small ? 16 : 21, fs = xs ? 11 : small ? 11.5 : 13.5;
        var join = U.ease(U.clamp(k / 0.25, 0, 1)), loose = U.lerp(small ? 1.06 : 1.22, 1, join), ok = k >= 1 && r.members.length > 0, bad = k >= 1 && !ok;
        c.save(); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fillStyle = ok ? '#eef4fa' : bad ? '#fbf0ea' : '#fafbfb'; c.fill(); c.lineWidth = 2; c.strokeStyle = ok ? K.hadron : bad ? K.bad : K.ghost; c.setLineDash(k < 1 ? [5, 5] : []); c.stroke(); c.restore();
        var pos = small ? (n === 3 ? (xs ? [[-38, 0], [0, 0], [38, 0]] : tiny ? [[-43, 0], [0, 0], [43, 0]] : [[-50, 0], [0, 0], [50, 0]]) : [[-28, 0], [28, 0]]) : n === 3 ? [[0, -38], [-42, 30], [42, 30]] : [[-38, 0], [38, 0]];
        var down = { '1/2': [0, 0, 1], '3/2': [0, 0, 0], '0': [0, 1], '1': [0, 0] }[Kd().spin];
        var two = B && r.members.length === 2;
        qs.forEach(function (q, i) {
          var x = cx + pos[i][0] * loose - 6, y = cy + pos[i][1] * loose; ball(c, x, y, br, q, FLAVOR[q], !B && i === 1);
          if (two) return; var ax = x + br + 7, h = br * 0.85, s = down[i] ? -1 : 1; U.arrow(c, ax, y + s * h, ax, y - s * h, { color: K.axial, width: 2.4, head: 8 });
        });

        var tx = xs ? 133 + (W - 137) / 2 : tiny ? 154 + (W - 158) / 2 : small ? 190 + (W - 196) / 2 : cx, ty = small ? 34 : cy + ry + 34, big = small ? 22 : 28;
        if (k < 1) { U.label(c, '?', tx, ty, { size: big, bold: true, color: K.faint }); U.label(c, S.running() ? 'assembling' : 'Press “Assemble”', tx, ty + 30, { size: small ? 11.5 : 13, color: K.sub }); }
        else if (bad) { U.label(c, 'No seat', tx, ty, { size: small ? 18 : 22, bold: true, color: K.bad }); U.label(c, 'not possible with spin 1/2', tx, ty + 30, { size: xs ? 11 : small ? 11.5 : 13, color: K.bad }); }
        else {
          var many = r.members.length; U.label(c, names(r, many > 2 ? ', ' : ' and '), tx, ty, { size: many > 1 ? big - 2 : big, bold: true, color: K.hadron });
          if (two) [['Λ: *u*↑ *d*↓ *s*↑', 'opposite'], ['Σ^{0}: *u*↑ *d*↑ *s*↓', 'parallel']].forEach(function (l, i) { U.label(c, l[0] + (small ? ' (' : ' (*u* and *d* ') + l[1] + ')', tx, ty + (small ? 26 + 18 * i : 34 + 22 * i), { size: fs, color: K.ink }); });
          else U.label(c, many > 1 ? 'mixtures of several pairs' : r.members[0].jp + ', ' + mev(r.members[0].mass), tx, ty + (small ? 28 : 34), { size: fs, color: K.ink });
        }

        var x0 = small ? 4 : W * 0.37, y0 = small ? 106 : 6, xr = B ? 1.5 : 1, yt = 1, yb = B ? -2 : -1, padT = 60, padB = 48, F = Math.sqrt(3) / 2;
        var ux = Math.min((W - x0 - (small ? 74 : 104)) / (2 * xr), (H - y0 - padT - padB) / ((yt - yb) * F), 150), uy = ux * F, ox = small ? (W + 18) / 2 : x0 + (W - x0 + 34) / 2, oy = y0 + padT + yt * uy + ((H - y0 - padT - padB) - (yt - yb) * uy) / 2;
        function X(v) { return ox + v * ux; } function Y(v) { return oy - v * uy; }
        c.save(); c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath();
        for (var yy = yb; yy <= yt; yy++) { c.moveTo(X(-xr) - 16, Y(yy)); c.lineTo(X(xr) + 16, Y(yy)); }
        for (var xx = -xr; xx <= xr; xx += 0.5) { c.moveTo(X(xx), Y(yt) - 14); c.lineTo(X(xx), Y(yb) + 18); } c.stroke(); c.restore();
        for (yy = yb; yy <= yt; yy++) U.label(c, String(yy).replace('-', '−'), X(-xr) - 24, Y(yy), { size: 11, color: K.sub, align: 'right' });
        for (xx = -xr; xx <= xr; xx += 0.5) if (!small || xx % 1 === 0 || !B) U.label(c, { '-1.5': '−3/2', '-1': '−1', '-0.5': '−1/2', '0': '0', '0.5': '1/2', '1': '1', '1.5': '3/2' }[xx], X(xx), Y(yb) + 42, { size: 11, color: K.sub });
        U.label(c, '*Y*', X(-xr) - 26, Y(yt) - 21, { size: 14, color: K.sub }); U.label(c, '*I*_{3}', X(xr) + (small ? 14 : 30), Y(yb) + (small ? 24 : 42), { size: 14, color: K.sub });
        var got = Object.keys(found[kind()]).length, all = Kd().list.length;
        U.label(c, 'Particles found: ' + got + ' / ' + all, X(xr) + 16, y0 + (small ? 6 : 12), { size: small ? 11.5 : 13, align: 'right', bold: true, color: got === all ? K.good : K.sub });

        var ord = qs.map(function (q, i) { return i; }).sort(function (a, b) { return (qs[a] === 's') - (qs[b] === 's') || a - b; }), first = qs[ord[0]], path = [[0, 0]];
        if (!B) { ord = [0, 1]; first = qs[0]; }
        ord.forEach(function (j) { var f = M.QUARK[qs[j]], sg = !B && j === 1 ? -1 : 1, z = path[path.length - 1]; path.push([z[0] + sg * f.I3, z[1] + sg * f.Y]); });

        Kd().list.forEach(function (p) {
          var seen = found[kind()][p.id], lit = k >= 1 && r.members.indexOf(p) >= 0, sp = B ? 17 : 32, x = X(p.I3) + p.x * sp, y = Y(p.Y), R = 7;
          if (lit) { circle(c, x, y, 13, 'rgba(200,71,29,.2)', LIT, 2); }
          circle(c, x, y, R, seen ? (lit ? LIT : K.hadron) : '#fff', seen ? null : K.ghost, 1.6, [3, 2]);
          if (!seen) return;
          var col = lit ? LIT : K.ink, o = { bold: true, size: small ? 12 : 14, color: col }, o2 = { size: 11, color: lit ? LIT : K.sub }, m = String(Math.round(p.mass)), pair = p.I3 === 0 && p.Y === 0 && kind() !== 'dec';
          if (p.I3 === 0 && p.Y === 0) { var hi = first === 's', lx = x + (pair && B ? p.x * 3 : 0); U.label(c, p.name, lx, hi ? y - 36 : y + 21, o); U.label(c, m, lx, hi ? y - 21 : y + 35, o2); }
          else if (p.Y === yb) { U.label(c, p.name, x - 1, y + 21, Object.assign({ align: 'right' }, o)); U.label(c, m, x + 3, y + 22, Object.assign({ align: 'left' }, o2)); }
          else if (p.Y > 0) { U.label(c, p.name, x, y - 35, o); U.label(c, m, x, y - 20, o2); }
          else { U.label(c, p.name, x, y + 21, o); U.label(c, m, x, y + 35, o2); }
        });

        var shift = B ? 0 : 5;
        for (var i = 0; i < n; i++) {
          var t = U.clamp((k - 0.25 - i * 0.7 / n) / (0.6 / n), 0, 1); if (t <= 0) continue;
          var j = ord[i], a = path[i], b = path[i + 1], ax0 = X(a[0]), ay0 = Y(a[1]), bx = X(b[0]), by = Y(b[1]), L = Math.hypot(bx - ax0, by - ay0), back = !B && qs[0] === qs[1], nx = back ? -(by - ay0) / L * shift : 0, ny = back ? (bx - ax0) / L * shift : 0;
          var ex = U.lerp(ax0, bx, t), ey = U.lerp(ay0, by, t); U.arrow(c, ax0 + nx, ay0 + ny, ex + nx, ey + ny, { color: FLAVOR[qs[j]], width: 3.5, head: 12, dash: !B && i ? [6, 4] : null });
          if (t > 0.6) { var f = back ? (i ? 0.5 : 0.75) : 0.46; ball(c, U.lerp(ax0, bx, f) + 2.2 * nx, U.lerp(ay0, by, f) + 2.2 * ny, small ? 9 : 10.5, qs[j], FLAVOR[qs[j]], !B && i === 1); }
        }
        if (k > 0) circle(c, X(0), Y(0), 3.2, K.ink);
        if (bad) { var ex2 = X(r.path[n][0]), ey2 = Y(r.path[n][1]); c.save(); c.strokeStyle = K.bad; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(ex2 - 8, ey2 - 8); c.lineTo(ex2 + 8, ey2 + 8); c.moveTo(ex2 + 8, ey2 - 8); c.lineTo(ex2 - 8, ey2 + 8); c.stroke(); c.restore(); U.label(c, 'No seat', ex2, ey2 - 22, { bold: true, color: K.bad, size: 12 }); }
      }
    });
    S.caption('Across: <i>I</i><sub>3</sub> (third component of isospin); adding <i>u</i> moves right, adding <i>d</i> moves left. Up: <i>Y</i> (hypercharge); adding <i>s</i> moves down. The arrows labeled <i>u</i>, <i>d</i>, <i>s</i> add up the (<i>I</i><sub>3</sub>, <i>Y</i>) of the quarks, starting from the origin. Open balls are antiquarks. The small up and down arrows beside the quarks mark how the spins combine (schematic). Dotted circles are seats of particles not found yet. Numbers are masses (MeV).');

    S.main('▶ Assemble', function () { go(); });
    S.choice({ id: 'kind', label: 'What to make', value: 'oct', onChange: function () { seatNames(); k = 0; }, options: [
      { value: 'oct', label: '3 quarks', sub: 'Spin 1/2 (baryon)' }, { value: 'dec', label: '3 quarks', sub: 'Spin 3/2 (baryon)' },
      { value: 'ps', label: 'Quark + antiquark', sub: 'Spin 0 (meson)' }, { value: 'vec', label: 'Quark + antiquark', sub: 'Spin 1 (meson)' }] });
    [['q1', 'u'], ['q2', 'u'], ['q3', 'd']].forEach(function (q, i) {
      S.choice({ id: q[0], label: 'Quark ' + (i + 1), value: q[1], onChange: function () { k = 0; }, options: ['u', 'd', 's'].map(function (f) { return { value: f, label: '<i style="color:' + FLAVOR[f] + '">' + f + '</i>' }; }) }).el.classList.add('seat');
    });
    function seatNames() {
      var B = Kd().baryon, c2 = S.controls.q2; S.controls.q3.el.hidden = !B; c2.el.querySelector('.ctlhead').textContent = B ? 'Quark 2' : 'Antiquark'; S.controls.q1.el.querySelector('.ctlhead').textContent = B ? 'Quark 1' : 'Quark';
      c2.buttons.forEach(function (b) { b.querySelector('i').classList.toggle('ovl', !B); });
    }
    S.readout(function () {
      var r = now(), done = k >= 1 && !S.running(), sg = function (v) { return (v > 0 ? '+' : '') + String(v).replace('-', '−'); }, frac = function (v, i) { var n = Math.round(3 * v); return (n < 0 ? '−' : i ? '+' : '') + Math.abs(n) + '/3'; };
      var ns = seats().filter(function (q) { return q === 's'; }).length;
      return [{ label: 'Particle made', value: done ? (r.members.length ? U.html(names(r, ', ')) : 'none') : '?', note: done ? (r.members.length ? 'mass ' + r.members.map(function (m) { return Math.round(m.mass); }).join(', ') + ' MeV' : 'three quarks of the same kind are allowed only with spin 3/2') : 'shown after you press “Assemble”' },
        { label: 'Charge (sum of the quark charges)', value: sg(r.Q), note: r.parts.map(frac).join(' ') + ' (proton charge = 1)' },
        { label: 'Strangeness (tag that counts s quarks)', value: sg(r.S), note: ns ? '−1 for each <i>s</i>, +1 for each antiquark <i class="ovl">s</i>' : 'no <i>s</i> inside' }];
    });
    S.button('Show all seats', function () { Kd().list.forEach(function (p) { found[kind()][p.id] = 1; }); });
    S.reset(function () { k = 1; found = { oct: { p: 1 }, dec: {}, ps: {}, vec: {} }; seatNames(); });
    function set(kd, q) { S.controls.kind.set(kd); q.split('').forEach(function (f, i) { S.controls['q' + (i + 1)].set(f); }); seatNames(); }
    S.tries([
      { label: 'Three <i>s</i> quarks', look: 'Combined with spin 3/2. Guess which seat will light up before you watch.', run: function (done) { set('dec', 'sss'); go(done); },
        learned: 'The Ω<sup>−</sup> (1672 MeV) took the lowest seat. In 1962 only this seat was vacant. Gell-Mann predicted the charge and mass, and the particle was found in 1964.' },
      { label: 'One each of <i>u</i>, <i>d</i>, <i>s</i>', look: 'Combined with spin 1/2. Watch how many particles are made.', run: function (done) { set('oct', 'uds'); go(done); },
        learned: 'Two particles were made in the central seats: Λ (1116 MeV) and Σ<sup>0</sup> (1193 MeV). The quark content is the same, but a different way of combining gives a different particle. The spins of <i>u</i> and <i>d</i> are opposite in Λ and parallel in Σ<sup>0</sup>.' },
      { label: 'Three <i>u</i> quarks with spin 1/2', look: 'See whether there is a seat where the arrows end.', run: function (done) { set('oct', 'uuu'); go(done); },
        learned: 'There is no seat. With three quarks of the same kind, only spin 3/2, with all three spins aligned, is possible (Δ<sup>++</sup>). Quark “color” was invented to explain this Δ<sup>++</sup>.' }
    ]);
    seatNames();
  }

  /* === Scene 2: mix the colors into white === */
  function setupColor(S) {
    var t = 0, played = false;                                                     /* t: progress of the exchanges, 0 to 1 */
    function key() { return S.get('set'); }
    function white() { return M.SETS[key()].white; }

    function state() {
      var H = M.history(key()), n = H.length, i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i, h = H[i];
      if (t === 0) { h = H[0]; f = 0; i = 0; }
      if (f < 0.18) return { q: h.before, g: null, h: h, at: M.word(h.before), n: i };
      if (f < 0.82) return { q: h.mid, g: h.gluon, p: U.ease((f - 0.18) / 0.64), h: h, at: null, n: i };
      return { q: h.after, g: null, h: h, at: M.word(h.after), n: i + 1 };
    }
    function visited() { var H = M.history(key()), o = {}, s = state(); o[M.SETS[key()].start] = 1; for (var i = 0; i < s.n; i++) o[M.word(H[i].after)] = 1; return o; }
    function go(done) { var n = M.SETS[key()].pairs.length; played = true; t = 0; S.anim(n > 4 ? 6600 : n > 2 ? 4400 : n * 1500, function (v) { t = v; }, done); }
    function coil(c, x0, y0, x1, y1, r) {
      var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), n = Math.max(3, Math.round(L / (r * 1.7))), N = n * 22; c.save(); c.translate(x0, y0); c.rotate(a); c.strokeStyle = GLUON; c.lineWidth = 2.4; c.lineJoin = 'round'; c.beginPath();
      for (var i = 0; i <= N; i++) { var u = i / N, ph = 2 * Math.PI * n * u, x = r + (L - 2 * r) * u - r * Math.cos(ph), y = -r * Math.sin(ph); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); c.restore();
    }

    /* choose the candidate position farthest from the path pts and its balls (hw, hh: half width and height of the label) */
    function roomy(cand, hw, hh, pts) {
      var best = null, bs = -1; cand.forEach(function (q) {
        var m = 14; for (var i = 0; i + 1 < pts.length; i++) for (var u = 0; u <= 1; u += 0.04) { var ball = Math.abs(u - 0.46) < 0.1 ? 8 : 0, dx = Math.abs(U.lerp(pts[i][0], pts[i + 1][0], u) - q[0]) - hw, dy = Math.abs(U.lerp(pts[i][1], pts[i + 1][1], u) - q[1]) - hh; m = Math.min(m, Math.max(dx, dy) - ball); }
        if (m > bs || !best) { bs = m; best = q; } }); return best;
    }
    S.canvas({
      aspect: 0.66, narrow: 1.04, maxHeight: 480,
      label: function () { var s = state(); return 'Quark colors: ' + s.q.map(function (q) { return (q.anti ? 'anti' : '') + WORD[q.c]; }).join(', ') + '. The sum of the color arrows is ' + (white() ? '0: this combination can be white' : 'not 0: this combination cannot be white'); },
      draw: function (c, W, H) {
        var small = W < 560, xs = W < 300; var s = state(), q = s.q, n = q.length, set = key(), topH = H * (small ? 0.60 : 0.64), wt = white();
        U.label(c, 'Quarks', W * 0.26, 14, { bold: true, size: small ? 12 : 14, color: K.sub }); U.label(c, 'Color arrows, added up', W * 0.75, 14, { bold: true, size: xs ? 11 : small ? 12 : 14, color: K.sub });

        var cx = W * 0.26, cy = 26 + (topH - 56) / 2, R = Math.min(W * 0.225, (topH - 58) / 2), br = small ? 17 : 24, d = R * 0.56;
        circle(c, cx, cy, R, wt ? '#fbfcfd' : '#fbf0ea', wt ? K.faint : K.bad, 2.2, wt ? null : [7, 5]);
        var pos = (n === 3 ? [[-0.95, -0.62], [0.95, -0.62], [0, 1.0]] : n === 2 ? [[-1, 0], [1, 0]] : [[0, 0.35]]).map(function (p) { return [cx + p[0] * d, cy + p[1] * d]; });
        if (s.g) {
          var A = pos[s.h.from], B = pos[s.h.to], gx, gy, pr = small ? 10 : 12.5;
          if (s.h.from === s.h.to) { var ph = -Math.PI / 2 + 2 * Math.PI * s.p, lr = d * 0.62; c.save(); c.strokeStyle = GLUON; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.arc(A[0], A[1] - lr - br * 0.4, lr, 0, 7); c.stroke(); c.restore(); gx = A[0] + lr * Math.sin(2 * Math.PI * s.p); gy = A[1] - lr - br * 0.4 + lr * Math.cos(2 * Math.PI * s.p); }
          else { var L = Math.hypot(B[0] - A[0], B[1] - A[1]), e = (br + 2) / L; coil(c, U.lerp(A[0], B[0], e), U.lerp(A[1], B[1], e), U.lerp(A[0], B[0], 1 - e), U.lerp(A[1], B[1], 1 - e), small ? 4.5 : 6); gx = U.lerp(A[0], B[0], U.lerp(e, 1 - e, s.p)); gy = U.lerp(A[1], B[1], U.lerp(e, 1 - e, s.p)); }
        }
        q.forEach(function (p, i) { cball(c, pos[i][0], pos[i][1], br, p.c, p.anti); });
        if (s.g) {
          if (s.g.length) { cball(c, gx - pr * 0.95, gy, pr, s.g[0].c, false); cball(c, gx + pr * 0.95, gy, pr, s.g[1].c, true); }
          else circle(c, gx, gy, pr * 0.8, GLUON, '#fff', 2);
        }
        U.label(c, s.g ? (s.g.length ? 'Gluon carries color' : small ? 'Colors unchanged' : 'Gluon that changes no color') : wt ? (t >= 1 || !played ? 'Can be white' : 'Colors exchanged') : 'Cannot be white', cx, cy + R + 16, { size: small ? 11.5 : 14, bold: true, color: s.g ? GLUON : wt ? K.good : K.bad });

        var px = W * 0.75, py = cy + (small ? 6 : 8), wide = set === 'rrg' || set === 'rG', one = Math.min(W * 0.22, (topH - 72) / 2) / (wide ? 0.86 : 0.64), O = [px - (set === 'rrg' ? 0.3 : set === 'rG' ? 0.5 : 0) * one, py + (wide || n === 1 ? 0.15 * one : 0)], x = O[0], y = O[1];
        var arr = q.map(function (p) { return { w: M.weight([p]), col: RGB[p.c], ch: p.c, anti: p.anti }; }); if (s.g && s.g.length) arr.splice(s.h.from + 1, 0, { w: M.weight(s.g), col: GLUON, gl: s.g });
        var pts = [[x, y]]; arr.forEach(function (a) { x += a.w[0] * one; y -= a.w[1] * one; pts.push([x, y]); });
        var off = set === 'rR' && !s.g ? 5 : 0, sumx = x - O[0], sumy = y - O[1], zero = Math.hypot(sumx, sumy) < 1;
        arr.forEach(function (a, i) {
          var p = pts[i], r = pts[i + 1], L = Math.hypot(r[0] - p[0], r[1] - p[1]); if (L < 1) return; var nx = -(r[1] - p[1]) / L * off, ny = (r[0] - p[0]) / L * off;
          U.arrow(c, p[0] + nx, p[1] + ny, r[0] + nx, r[1] + ny, { color: a.col, width: 4, head: 14, dash: a.anti || a.gl ? [7, 4] : null });
        });
        if (!zero) { c.save(); c.strokeStyle = K.bad; c.lineWidth = 2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(x, y); c.stroke(); c.restore(); }
        var taken = null, line = zero ? pts : pts.concat([O]);
        arr.forEach(function (a, i) {
          var p = pts[i], r = pts[i + 1], L = Math.hypot(r[0] - p[0], r[1] - p[1]); if (L < 1) return; var nx = -(r[1] - p[1]) / L, ny = (r[0] - p[0]) / L, k = off ? off * 3 : 0, sr = small ? 10 : 12.5, mx = U.lerp(p[0], r[0], 0.46) + nx * k, my = U.lerp(p[1], r[1], 0.46) + ny * k;
          if (a.gl) { var cand = []; [0.26, 0.5, 0.74].forEach(function (u) { [-1, 1].forEach(function (d) { cand.push([U.lerp(p[0], r[0], u) + d * nx * sr * 1.3, U.lerp(p[1], r[1], u) + d * ny * sr * 1.3]); }); }); var bst = roomy(cand, sr * 1.9, sr, line); mx = bst[0]; my = bst[1]; taken = bst; }
          if (a.gl) { cball(c, mx - sr * 0.95, my, sr, a.gl[0].c, false); cball(c, mx + sr * 0.95, my, sr, a.gl[1].c, true); } else cball(c, mx, my, sr, a.ch, a.anti);
        });
        circle(c, O[0], O[1], 5, K.ink);
        if (!zero) circle(c, x, y, 5, '#fff', K.bad, 2.4);
        var lh = small ? 17 : 19, os = roomy([[O[0], O[1] + 17], [O[0], O[1] - 17], [O[0] + lh + 9, O[1]], [O[0] - lh - 9, O[1]]].filter(function (q) { return !taken || Math.abs(q[0] - taken[0]) > lh + (small ? 21 : 26) || Math.abs(q[1] - taken[1]) > (small ? 19 : 22); }), lh, 7, line) || [O[0], O[1] + 17]; U.label(c, 'start', os[0], os[1], { size: small ? 11 : 12, color: K.ink });
        U.label(c, zero ? 'Back to start (sum is 0)' : small ? 'Not back to start' : 'Not back to start (some is left over)', px, cy + R + 16, { size: xs ? 11 : small ? 11.5 : 14, bold: true, color: zero ? K.good : K.bad });

        var T = M.TERMS[set], seen = visited(), yb = topH + 6, rb = xs ? 9 : small ? 10 : 12.5;
        c.save(); c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(12, topH - 4); c.lineTo(W - 12, topH - 4); c.stroke(); c.restore();
        var full = Object.keys(seen).length === T.length;
        U.label(c, wt ? (full ? 'True “white”' + (small ? '' : ' (color singlet)') + ': all ' + T.length + ' arrangements superposed' : 'Superposed arrangements (lit one at a time)') : T.length > 1 ? 'Any exchange leaves ' + (set === 'rrg' ? '2 reds' : 'red and green') : set === 'r' ? 'No partner: it just reabsorbs its own gluon' : 'Stays red and antigreen', W / 2, yb + 10, { size: small ? 11.5 : 14, bold: true, color: wt ? (full ? K.good : K.sub) : K.bad });
        var cols = T.length > 3 ? 3 : T.length, tw = Math.min((W - 20) / Math.max(3, cols), 190), rh = (H - yb - 22) / 2;
        T.forEach(function (tm, i) {
          var ps = M.st(tm[0]), mm = ps.length, colx = W / 2 + ((i % 3) - (cols - 1) / 2) * tw, yy = yb + 22 + rh * (T.length > 3 ? (i < 3 ? 0.45 : 1.4) : 0.9), on = !!seen[tm[0]], cur = s.at === tm[0], hw = mm * rb + 4;
          c.save(); c.globalAlpha = on ? 1 : 0.42;
          if (cur) { c.fillStyle = '#fff4dc'; c.strokeStyle = K.em; c.lineWidth = 1.8; c.beginPath(); c.roundRect(colx - hw - 2 + (tm[1] ? 6 : 0), yy - rb - 5, 2 * hw + 4, 2 * rb + 10, 9); c.fill(); c.stroke(); }
          ps.forEach(function (p, j) { cball(c, colx + (tm[1] ? 6 : 0) + (j - (mm - 1) / 2) * 2 * rb, yy, rb, p.c, p.anti); });
          if (tm[1]) U.label(c, tm[1] > 0 ? '+' : '−', colx - hw - 6, yy - 1, { size: 17, bold: true, color: tm[1] > 0 ? K.good : K.bad });
          c.restore();
        });
      }
    });
    S.caption('The arrangements light up in turn only to make them easy to count. In reality all 6 (3 for a meson) are superposed at the same time. R&nbsp;=&nbsp;red, G&nbsp;=&nbsp;green, B&nbsp;=&nbsp;blue. An open ball with a bar over the letter is an anticolor. The <b style="color:' + GLUON + '">purple coil</b> is a gluon (it carries a color and an anticolor). The order and speed of the exchanges are schematic.');

    S.main('▶ Exchange gluons', function () { go(); });
    function ico(txt) { var p = M.st(txt); return U.svg.html(80, 28, function (g) { p.forEach(function (q, i) { var x = 40 + (i - (p.length - 1) / 2) * 26, col = RGB[q.c]; U.svg.el(g, 'circle', { cx: x, cy: 14, r: q.anti ? 11.6 : 12.6, fill: q.anti ? '#fff' : col, stroke: col, 'stroke-width': q.anti ? 2 : 0 }); U.svg.el(g, 'text', { x: x, y: q.anti ? 20.2 : 18.8, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, 'font-family': '"Helvetica Neue",Arial,sans-serif', fill: q.anti ? col : '#fff' }, q.c.toUpperCase()); if (q.anti) U.svg.el(g, 'line', { x1: x - 4.6, x2: x + 4.6, y1: 8, y2: 8, stroke: col, 'stroke-width': 1.5 }); }); }); }
    S.choice({ id: 'set', label: 'Choose the colors', value: 'rgb', onChange: function () { t = 0; played = false; }, options: [
      { value: 'rgb', label: 'All different', icon: ico('r g b') }, { value: 'rrg', label: 'Two reds', icon: ico('r r g') }, { value: 'rR', label: 'Red + antired', icon: ico('r r-') },
      { value: 'rG', label: 'Red + antigreen', icon: ico('r g-') }, { value: 'rg', label: 'Two quarks', icon: ico('r g') }, { value: 'r', label: 'Just one', icon: ico('r') }] });
    S.readout(function () {
      return [{ label: 'Color check', value: white() ? 'can be white' : 'cannot be white', note: white() ? 'superposing the arrangements of this set can make “white” (a color singlet)' : 'no exchange can make “white” (a color singlet)' },
        { label: 'In nature', value: white() ? 'found' : 'not found alone', note: { rgb: 'baryons (proton, neutron, and others)', rR: 'mesons (π, <i>K</i>, and others)' }[key()] || 'joins other quarks to become white (confinement)' }];
    });
    S.reset(function () { t = 0; played = false; });
    S.tries([
      { label: 'All different colors?', look: 'While the colors are exchanged, see whether the arrows on the right return to the start. Below, the superposed arrangements light up one at a time.', run: function (done) { S.controls.set.set('rgb'); go(done); },
        learned: 'The colors keep changing places, but once the gluon is included, the arrows always return to the start. The sign changes with every exchange. The 6 arrangements superposed at the same time are the true “white” (color singlet).' },
      { label: 'Two reds?', look: 'Use the arrows on the right to check whether repeated exchanges can make white.', run: function (done) { S.controls.set.set('rrg'); go(done); },
        learned: 'However many exchanges there are, the leftover arrow keeps the same length and direction. Gluons only carry color; they do not change the total. So this set cannot be white.' },
      { label: 'Just one quark?', look: 'See whether the arrow of a single quark can return to the start.', run: function (done) { S.controls.set.set('r'); go(done); },
        learned: 'There is no partner, so the color remains. In fact, a single quark has never been found alone. This is called confinement.' }
    ]);
  }

  /* === Scene 3: add up quark masses and compare with particle masses === */
  function setupMass(S) {
    var lv = 1, ms = M.MS, a = M.A, up = 0, NAMES = ['', 'bare quarks', 'dressed quarks', 'dressed quarks with the spin effect'];     /* lv: 1 bare, 2 dressed, 3 with spin (continuous in between). up: 1 when the same 82 MeV is added to all */
    var MAX = 2000, COL = { u: FLAVOR.u, d: FLAVOR.d, s: FLAVOR.s };
    function calc(b) { return M.mass(b, ms, a); }
    function top(b) { var m = calc(b), z = M.bare(b); return lv <= 2 ? U.lerp(z, m.sum, lv - 1) : m.sum + (lv - 2) * m.spin; }
    function lift(v) { up = v; S.controls.lift.set(v); }
    function climb(from, to, msec, done) { lv = from; lift(0); S.anim(msec, function (t) {
      if (from === 1 && to === 3) lv = t < 0.42 ? 1 + U.ease(t / 0.42) : t < 0.6 ? 2 : 2 + U.ease((t - 0.6) / 0.4); else lv = U.lerp(from, to, U.ease(t)); if (t === 1) lv = to; S.controls.stage.set(Math.round(lv)); }, done); }
    function glide(ms1, a1, done) { var m0 = ms, a0 = a; lv = 3; lift(0); S.controls.stage.set(3); S.controls.ms.set(ms1); S.controls.a.set(a1); S.anim(1800, function (t) { var e = U.ease(t); ms = t === 1 ? ms1 : U.lerp(m0, ms1, e); a = t === 1 ? a1 : U.lerp(a0, a1, e); }, done); }

    function diff(p, q) { return Math.round(top(M.find(p)) - top(M.find(q))); }

    S.canvas({
      aspect: 0.64, narrow: 1.08, maxHeight: 470,
      label: function () { return 'Mass bars of 8 baryons, comparing the values calculated from ' + NAMES[Math.round(lv)] + ' with lines for the measured values. Nucleon: calculated ' + Math.round(top(M.find('N'))) + ' MeV, measured 939 MeV. Difference between Δ and the nucleon: calculated ' + diff('Del', 'N') + ' MeV, measured 293 MeV' + (up ? '. The same 82 MeV is added to all 8 to line up the heights' : ''); },
      draw: function (c, W, H) {
        var small = W < 560, xs = W < 300, x0 = small ? 34 : 56, y0 = small ? 52 : 56, y1 = H - (small ? 78 : 66), cw = (W - x0 - 8) / 8, bw = cw * (small ? 0.62 : 0.56);
        function Y(m) { return y1 - (y1 - y0) * m / MAX; }
        var title = lv < 1.5 ? (small ? 'Bare quarks alone fall far short' : 'Adding up bare quark masses falls far short of the measured values') : lv < 2.5 ? 'Add up the masses of the dressed quarks' : up ? (small ? 'Compare differences (gray: +82 MeV)' : 'Same 82 MeV (gray) added to all 8, to compare the differences') : small ? 'How spins combine sets the differences' : 'How the spins combine sets the differences between the bars';
        U.label(c, title, W / 2, 14, { bold: true, size: small ? 12.5 : 15, color: K.accent });
        c.save(); c.strokeStyle = K.grid; c.lineWidth = 1; for (var m = 0; m <= MAX; m += 500) { c.beginPath(); c.moveTo(x0, Y(m)); c.lineTo(W - 6, Y(m)); c.stroke(); U.label(c, String(m), x0 - 5, Y(m), { size: 11, align: 'right', color: K.sub }); } c.restore();
        U.label(c, small ? 'MeV' : 'Mass (MeV)', 4, y0 - 15, { size: 11, align: 'left', color: K.sub });

        var xm = x0 + 4 * cw; c.save(); c.strokeStyle = K.ghost; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xm, y0 - 6); c.lineTo(xm, y1 + (small ? 66 : 54)); c.stroke(); c.restore();
        U.label(c, 'Spin 1/2 (octet)', x0 + 2 * cw + (small ? 12 : 0), y0 - 15, { size: xs ? 10 : small ? 11 : 13, color: K.sub, bold: true }); U.label(c, 'Spin 3/2 (decuplet)', x0 + 6 * cw, y0 - 15, { size: xs ? 10 : small ? 11 : 13, color: K.sub, bold: true });
        M.BARYON.forEach(function (b, i) {
          var x = x0 + (i + 0.5) * cw, mm = calc(b), e = U.clamp(lv - 1, 0, 1), tp = top(b), qs = b.quarks.split(''), sum = 0, tops = [];

          qs.forEach(function (q) { var v = U.lerp(M.QUARK[q].bare, q === 's' ? ms : 336, e), ya = Y(sum), yb = Y(sum + v); c.fillStyle = COL[q]; c.globalAlpha = 0.86; c.fillRect(x - bw / 2, yb, bw, Math.max(1, ya - yb)); c.globalAlpha = 1; tops.push([q, ya, yb]); if (ya - yb > 3) { c.fillStyle = '#fff'; c.fillRect(x - bw / 2, yb, bw, 1); } sum += v; });

          if (lv > 2 && Math.abs(tp - sum) > 1) {
            var ys = Y(sum), yt = Y(tp), h = yt - ys;
            if (h > 0) { c.fillStyle = 'rgba(255,255,255,.86)'; c.fillRect(x - bw / 2 - 1, ys - 1, bw + 2, h + 1); c.save(); c.strokeStyle = K.sub; c.lineWidth = 1; c.setLineDash([3, 3]); c.strokeRect(x - bw / 2 + 0.5, ys, bw - 1, h); c.restore(); }
            else { c.fillStyle = '#8fc1ad'; c.fillRect(x - bw / 2, yt, bw, -h); }
            if (Math.abs(h) > 9) U.arrow(c, x, ys, x, yt, { color: K.rotation, width: 2.6, head: 8 });
          }
          tops.forEach(function (q) { var yu = Math.max(q[2], Y(tp)); if (q[1] - yu > 16) U.label(c, '*' + q[0] + '*', x, (q[1] + yu) / 2, { size: small ? 13 : 15, bold: true, color: '#fff', halo: false }); });
          if (up && lv > 2.99) { var yg = Y(tp + M.LIFT); c.save(); c.fillStyle = '#b9bfc4'; c.fillRect(x - bw / 2, yg, bw, Y(tp) - yg); c.strokeStyle = '#6b747b'; c.lineWidth = 1.2; c.strokeRect(x - bw / 2, yg, bw, Y(tp) - yg); c.restore(); }

          var ye = Y(b.exp); c.save(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - cw * 0.44, ye); c.lineTo(x + cw * 0.44, ye); c.stroke(); c.strokeStyle = LIT; c.lineWidth = 3; c.beginPath(); c.moveTo(x - cw * 0.44, ye); c.lineTo(x + cw * 0.44, ye); c.stroke(); c.restore();
          if (!small) U.label(c, String(Math.round(b.exp)), x, Math.min(ye, Y(Math.max(sum, tp + up * M.LIFT))) - 11, { size: 12, bold: true, color: LIT });
          else U.label(c, String(Math.round(b.exp)), x, y1 + 65, { size: xs ? 10 : 11, bold: true, color: LIT });
          U.label(c, b.name, x, y1 + 15, { bold: true, size: small ? 13 : 15 }); U.label(c, '*' + b.quarks + '*', x, y1 + 32, { size: small ? 11.5 : 13, color: K.sub });
          U.label(c, String(Math.round(tp + up * M.LIFT)), x, y1 + 49, { size: xs ? 10 : small ? 11 : 12.5, bold: true, color: K.accent });
        });
        U.label(c, up ? (small ? '+82' : 'calc.+82') : 'calc.', small ? 3 : x0 - 6, y1 + 49, { size: 11, align: small ? 'left' : 'right', color: K.accent });
        if (small) U.label(c, 'meas.', 3, y1 + 65, { size: 11, align: 'left', color: LIT });
        /* marks of the differences: N and delta, lambda and sigma */
        if (lv > 2.5) [[0, 4, small ? 1850 : 1790, 'Del', 'N', 293], [1, 2, 1530, 'Sig', 'Lam', 77]].forEach(function (g) {
          var xa = x0 + (g[0] + 0.5) * cw, xb = x0 + (g[1] + 0.5) * cw, yh = Y(g[2]), foot = function (i) { var b = M.BARYON[i], z = calc(b); return Math.min(Y(b.exp), Y(Math.max(z.sum, z.total + up * M.LIFT))) - (small ? 6 : 21); };
          c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xa, Math.max(yh, foot(g[0]))); c.lineTo(xa, yh); c.lineTo(xb, yh); c.lineTo(xb, Math.max(yh, foot(g[1]))); c.stroke(); c.restore();
          var o = { size: small ? 11.5 : 13.5, bold: true, color: K.ink }, xc = (xa + xb) / 2, c1 = 'calc. ' + diff(g[3], g[4]), c2 = 'meas. ' + g[5];
          if (small && g[0] === 1) { U.label(c, c1, xc, yh - 21, o); U.label(c, c2, xc, yh - 8, o); } else U.label(c, c1 + ' / ' + c2, xc, yh - (small ? 9 : 11), o);
        });
      }
    });
    S.caption('<b>Look at the differences between the bars, not their heights.</b> This model is meant to explain mass differences. Even with the spin effect, all 8 heights (absolute values) come out about 80 MeV too low, because the quark masses were fixed from magnetic moments.<br><b style="color:' + LIT + '">Red lines</b>: measured values. Blocks: masses of the 3 quarks. <b style="color:' + K.rotation + '">Teal arrows</b>: shift due to how the spins combine. Black brackets: mass difference between two particles (in MeV).');

    S.main('▶ Stack up step by step', function () { climb(1, 3, 4200); });
    S.choice({ id: 'stage', label: 'What to add', value: 1, onChange: function (v) { lv = v; if (v < 3) lift(0); }, options: [{ value: 1, label: 'Bare' }, { value: 2, label: 'Dressed' }, { value: 3, label: 'With spin' }] });
    function direct() { ms = S.get('ms'); a = S.get('a'); lv = 3; S.controls.stage.set(3); }
    S.slider({ id: 'a', label: 'Strength of the spin effect', min: 0, max: 300, step: 5, value: M.A, format: function (v) { return v + ' MeV'; }, onChange: direct });
    S.slider({ id: 'ms', label: 'Mass of the dressed <i>s</i> quark', min: 336, max: 600, step: 2, value: M.MS, format: function (v) { return v + ' MeV'; }, onChange: direct });
    S.choice({ id: 'lift', label: 'How to compare with measurement', value: 0, onChange: function (v) { up = v; if (v) { lv = 3; S.controls.stage.set(3); } }, options: [{ value: 0, label: 'As calculated' }, { value: 1, label: 'Line up to see differences', sub: 'Adds the same 82 MeV to all' }] });
    S.readout(function () {
      function v(id) { return top(M.find(id)); } function r(x) { return String(Math.round(x)); }
      return [{ label: 'Δ minus nucleon', value: diff('Del', 'N') + ' MeV', note: 'measured: 293 MeV' },
        { label: 'Σ minus Λ', value: diff('Sig', 'Lam') + ' MeV', note: 'measured: 77 MeV' },
        { label: 'Nucleon (proton, neutron), calculated', value: r(v('N')) + ' MeV', note: up ? r(v('N') + M.LIFT) + ' MeV after adding the same 82 MeV; measured: 939 MeV' : 'measured: 939 MeV; calculated is ' + (lv < 1.5 ? 'only 1%' : Math.round(100 * v('N') / M.find('N').exp) + '%') + ' of it' }];
    });
    S.reset(function () { lv = 1; ms = M.MS; a = M.A; up = 0; });
    S.tries([
      { label: 'Stack up from bare quarks', look: 'Compare the heights of the bars for bare quarks and for dressed quarks. At the end, watch the difference between N and Δ.', run: function (done) { ms = M.MS; a = M.A; S.controls.ms.set(ms); S.controls.a.set(a); climb(1, 3, 4200, done); },
        learned: 'For the proton, the bare quark masses add up to 9 MeV, only 1% of the measured value. The rest is the energy of the field that confines the quarks. When the quarks are dressed in this energy and the spin effect is added, the N–Δ and Λ–Σ differences come close to the measured ones. All the values are low because the quark masses were fixed from a different measurement (magnetic moments).' },
      { label: 'Turn off the spin effect?', look: 'Compare the heights of N and Δ, and of Λ and Σ, which are made of the same quarks.', run: function (done) { a = M.A; ms = M.MS; glide(M.MS, 0, done); },
        learned: 'N and Δ are now at the same height, and so are Λ and Σ. In this model, particles with the same quark content differ in mass only because of how the spins combine.' },
      { label: 'Make <i>s</i> as heavy as <i>u</i> and <i>d</i>?', look: 'Watch the heights of the 4 bars on the left and the 4 bars on the right.', run: function (done) { ms = M.MS; a = M.A; glide(336, M.A, done); },
        learned: 'The 4 bars on the left are now at one height, and the 4 on the right at another. In real particles, the heights vary mainly because the <i>s</i> quark is heavy. The symmetry is broken, and levels that would coincide are split.' }
    ]);
  }

  EPPUI.boot({
    name: 'hadron', title: 'Building hadrons from quarks', lead: 'See how protons and mesons are made from three kinds of quarks: first the seats in the weight diagram, then color, then mass.',
    links: [{ href: '../ch02_history.html#sec2-8', label: 'Section 2.8' }, { href: '../ch05_symmetry_groups.html#sec5-4-4', label: 'Section 5.4.4' }, { href: '../ch07_bound_states.html#sec7-6', label: 'Section 7.6' }],
    scenes: [
      { key: 'build', tab: 'Combine quarks', title: 'What do you get when you pick three quarks?', lead: 'Choose from the three kinds of quarks <i>u</i>, <i>d</i>, <i>s</i> to make a particle. Each particle takes its own seat in the weight diagram.', setup: setupBuild },
      { key: 'color', tab: 'Match colors', title: 'Which color combinations can form a particle?', lead: 'Each quark carries one of three kinds of charge called “color” (not a color you can see). Only combinations whose colors add up to 0 are found as particles.', setup: setupColor },
      { key: 'mass', tab: 'Add masses', title: 'Do quark masses add up to the particle mass?', lead: 'Stack the masses of three quarks like blocks and compare them with the measured masses (red lines). The point to watch is the mass differences between particles.', setup: setupMass }
    ]
  });
})();
