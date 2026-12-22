/* detector.ui.js - pictures and controls for tracks, detector layers, and electromagnetic showers */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_DETECTOR, K = U.color, PHOTON = '#b9770e', DROP = '#5d7f95';
  function path(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function wave(c, x0, y0, x1, y1, amp, lam) {                       /* wavy line of a photon */
    var L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = Math.max(1, Math.round(L / lam)), p = [], i;
    for (i = 0; i <= n * 10; i++) { var s = i / (n * 10), a = amp * Math.sin(2 * Math.PI * n * s); p.push([x0 + s * L * ux - a * uy, y0 + s * L * uy + a * ux]); }
    path(c, p);
  }
  function ball(c, x, y, r, anti) { c.save(); c.lineWidth = 2.5; c.strokeStyle = anti ? K.antiparticle : K.particle; c.fillStyle = anti ? '#fff' : K.particle; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.restore(); }
  function cm(x) { return x < 100 ? U.html(U.fmt(x, 2)) + ' cm' : U.html(U.fmt(x / 100, 2)) + ' m'; }

  /* =================================================================
     Scene 1: tracks that bend in a magnetic field
     ================================================================= */
  function setupTrack(S) {
    var t = 1, last = null, ghost = null, rival = false, H_CM = 24;       /* t: progress. ghost: previous settings. rival: overlay an e⁻ from above */
    function now() { return { who: S.get('who'), Bz: Number(S.get('dir')) * S.get('B'), p: S.get('p') / 1000, plate: S.get('plate') === 'on' }; }
    function same(a, b) { return a && b && a.who === b.who && a.Bz === b.Bz && a.p === b.p && a.plate === b.plate; }
    function geo(o, w, extra) { return M.track(Object.assign({ p: o.p, q: M.PARTICLES[o.who].q, Bz: o.Bz, w: w, h: H_CM, plate: o.plate }, extra)); }
    function go(done) { ghost = same(last, now()) ? ghost : last; last = now(); S.anim(2000, function (u) { t = u; }, done); }
    function changed() { rival = false; t = 1; ghost = last; }
    function turn(o) { return M.side(M.PARTICLES[o.who].q, o.Bz) > 0 ? 'left' : 'right'; }
    function far(o) { return o.plate && M.reaches(o.p, o.Bz, H_CM); }                  /* does it reach the lead plate? */
    function pick(p, s) { var i = 0; while (i < p.length - 1 && p[i].s < s) i++; return p[i]; }

    S.canvas({
      aspect: 0.64, narrow: 0.92, maxHeight: 470,
      label: function () { var o = now(); return 'Front view of a cloud chamber. The magnetic field points ' + (o.Bz < 0 ? 'into the page' : 'out of the page') + '. A particle (' + M.PARTICLES[o.who].full + ') moves from bottom to top and bends to the ' + turn(o) + ' of its direction of travel. The radius of curvature is about ' + U.plain(U.fmt(M.radius(o.p, o.Bz), 2)) + ' cm' + (far(o) ? '. After it passes the lead plate in the middle, the track bends more tightly' : o.plate ? '. It curves back before reaching the lead plate' : ''); },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11.5 : 13, top = 30, bot = 24, k = (H - top - bot) / H_CM, w = (W - 16) / k, o = now(), P = M.PARTICLES[o.who];
        var X = function (x) { return W / 2 + x * k; }, Y = function (y) { return H - bot - y * k; }, L = 8, R = W - 8, i, j;
        c.fillStyle = '#eef3f6'; c.fillRect(L, top, R - L, H - top - bot); c.strokeStyle = '#8fa3ad'; c.lineWidth = 2; c.strokeRect(L, top, R - L, H - top - bot);
        /* field marks */
        var st = small ? 62 : 84, nx = Math.floor((R - L) / st), ny = Math.floor((H - top - bot) / st);
        c.save(); c.globalAlpha = 0.3; for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) U.dirMark(c, L + (R - L) * (i + 0.5) / nx, top + (H - top - bot) * (j + 0.5) / ny, o.Bz > 0 ? 'out' : 'in', { r: small ? 6 : 7.5, color: K.axial }); c.restore();
        U.dirMark(c, 20, 15, o.Bz > 0 ? 'out' : 'in', { r: 8, color: K.axial });
        U.label(c, (W < 350 ? 'Field **B**: ' : 'Magnetic field **B**: ') + (o.Bz > 0 ? 'out of the page (toward you)' : 'into the page (away from you)').replace(W < 300 ? / \(.*/ : /$^/, ''), 34, 15, { align: 'left', size: fs, bold: true, color: K.axial });
        /* lead plate */
        if (o.plate) { var ph = M.ANDERSON.plate * k; c.fillStyle = '#6b7780'; c.fillRect(L + 1, Y(H_CM / 2) - ph / 2, R - L - 2, ph); U.label(c, 'Lead plate, 6 mm', R - 8, Y(H_CM / 2) - ph / 2 - 11, { align: 'right', size: fs, bold: true, color: '#4b555c' }); }
        c.save(); c.beginPath(); c.rect(L, top, R - L, H - top - bot); c.clip();
        /* previous settings */
        if (ghost && !same(ghost, o) && !rival) {
          var gp = geo(ghost, w), GP = M.PARTICLES[ghost.who], over = GP.q === P.q && ghost.Bz === o.Bz && ghost.p === o.p && ghost.plate === o.plate, off = over ? 3 * M.side(P.q, o.Bz) : 0;
          /* if the paths coincide, shift by 3 cm sideways to compare the droplet density */
          if (over) drops(c, gp, ghost, 1e9, '#8a95a0', off); else { c.strokeStyle = '#8a95a0'; c.lineWidth = 2; c.setLineDash(U.dash.dashed); path(c, gp.map(function (q) { return [X(q.x), Y(q.y)]; })); c.setLineDash([]); }
          var ge = pick(gp, (over ? 0.35 : 0.86) * gp[gp.length - 1].s), gR = over ? off > 0 : X(ge.x) > W / 2;
          U.label(c, (W < 300 ? 'Previous (' : over ? 'Previous track, shifted (' : 'Previous track (') + GP.name + ')', X(ge.x + off) + (gR ? 12 : -12), Y(ge.y) + (over ? 0 : 16), { size: small ? 11 : 12, color: K.sub, align: gR ? 'left' : 'right', box: [L, top, R, H - bot] });
        }
        /* electron from above (bends more tightly below the plate) */
        if (rival && t === 1) {
          var rp = geo({ who: 'e-', Bz: o.Bz, p: o.p, plate: true }, w, { dir: -1 }); c.strokeStyle = K.bad; c.lineWidth = 2.5; c.setLineDash(U.dash.dashed); path(c, rp.map(function (q) { return [X(q.x), Y(q.y)]; })); c.setLineDash([]);
          var r1 = pick(rp, 0.12 * rp[rp.length - 1].s), r2 = pick(rp, 0.12 * rp[rp.length - 1].s + 1.6); U.arrow(c, X(r1.x), Y(r1.y), X(r2.x), Y(r2.y), { color: K.bad, width: 2.5, head: 12 });
        }
        /* droplets: spacing proportional to β² (density 1/β², capped at a factor of 10) */
        function drops(c, tr, o, f, col, off) {
          var end = tr[tr.length - 1].s, b = M.beta(o.p, M.PARTICLES[o.who].m), r = U.rng(5), gap = 0.42 / Math.min(10, M.ionize(b)), s = 0, j = 0;
          c.fillStyle = col;
          while (s < end && s <= f) {
            var dr = r.normal(), dx = r.normal(); while (j < tr.length - 1 && tr[j].s < s) j++;
            if (tr[j].part !== 1) { c.beginPath(); c.arc(X(tr[j].x + off + 0.05 * dr), Y(tr[j].y + 0.05 * dx), small ? 1.5 : 2, 0, 7); c.fill(); }
            s += gap * (0.6 + 0.8 * r());
          }
        }
        var tr = geo(o, w), S1 = tr[tr.length - 1].s, f = t * S1; drops(c, tr, o, f, DROP, 0);
        /* the flying particle, with arrows for velocity and force */
        var stopS = (far(o) ? 0.32 * tr.filter(function (q) { return q.part === 0; }).pop().s : Math.min(0.42 * S1, M.radius(o.p, o.Bz) < 5 ? 0.25 * M.radius(o.p, o.Bz) : S1)), probe = pick(tr, Math.min(f, stopS)), v = [Math.cos(probe.phi), Math.sin(probe.phi)], F = M.force(P.q, [v[0], v[1], 0], Math.sign(o.Bz)), px = X(probe.x), py = Y(probe.y), al = small ? 44 : 58;
        c.restore();
        U.arrow(c, px, py, px + al * F[0], py - al * F[1], { color: K.good, width: 4, label: 'Force **F**', labelOpt: { size: fs, bold: true, box: [0, 0, W, H - bot + 1] } });
        U.arrow(c, px, py, px + al * v[0], py - al * v[1], { color: K.polar, width: 4, label: 'Velocity **v**', labelOpt: { size: fs, bold: true } });
        ball(c, px, py, t < 1 && f > stopS ? 2.5 : small ? 5 : 6, o.who === 'e+');
        if (t < 1 && f > stopS) { var h = pick(tr, f); ball(c, X(h.x), Y(h.y), small ? 5 : 6, o.who === 'e+'); }
        U.label(c, P.name, px + (F[0] > 0 ? -16 : 16), py > H - bot - 22 ? py - 10 : py + 12, { size: small ? 14 : 16, bold: true, color: o.who === 'e+' ? '#8a5a00' : K.particle });
        if (o.plate && !far(o)) (small ? ['At this momentum, the track curves', 'back before reaching the plate'] : ['At this momentum, the track curves back before reaching the plate']).forEach(function (s, i) { U.label(c, s, small ? 16 : W / 2, small ? top + 14 + 17 * i : Y(H_CM * 0.75), { align: small ? 'left' : 'center', size: small ? 12 : 14, bold: true, color: K.bad }); });
        if (far(o)) {
          var R0 = M.radius(o.p, o.Bz), R1 = R0 * M.ANDERSON.after / M.ANDERSON.before, right = turn(o) === 'left', lx = right ? W / 2 + 16 : W / 2 - 16, la = right ? 'left' : 'right';
          U.label(c, (small ? 'After: ρ = ' : 'After the plate: radius ') + U.plain(U.fmt(R1, 2)) + ' cm', small && !right ? W / 2 - 34 : lx, Y(H_CM * (small ? 0.65 : 0.62)), { align: la, size: fs, bold: true });
          U.label(c, (small ? 'Before: ρ = ' : 'Before the plate: radius ') + U.plain(U.fmt(R0, 2)) + ' cm', small && !right ? W / 2 - 34 : lx, Y(H_CM * (tiny ? 0.44 : 0.40)), { align: la, size: fs, bold: true });
          if (rival && t === 1) U.label(c, 'Dashed: e^{−} from above', right !== small ? 16 : W - 12, top + 14, { align: right !== small ? 'left' : 'right', size: fs, color: K.bad, bold: true });
        }
        /* ruler */
        c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(R - 5 * k, H - 11); c.lineTo(R, H - 11); c.moveTo(R - 5 * k, H - 15); c.lineTo(R - 5 * k, H - 7); c.moveTo(R, H - 15); c.lineTo(R, H - 7); c.stroke();
        U.label(c, '5 cm', R - 5 * k - 8, H - 11, { align: 'right', size: small ? 11 : 12 });
        U.label(c, '↑ Particles enter from below', 10, H - 11, { align: 'left', size: small ? 11 : 12, color: K.sub });
      }
    });
    function caption() { S.caption('The dots are droplets of mist (the track). The arrows show direction only. The shape and radius of the track are drawn to the same scale as the 5 cm ruler.' + (S.get('plate') === 'on' ? ' <b>This is a simplified model for teaching, not a reproduction of Anderson’s photograph.</b>' : '')); }
    S.main('▶ Launch a particle', function () { rival = false; go(); });
    S.choice({ id: 'who', label: 'Particle to launch', value: 'e-', options: ['e-', 'e+', 'mu-', 'pi+', 'p'].map(function (k) { var P = M.PARTICLES[k]; return { value: k, label: U.html(P.name), sub: P.full }; }), onChange: changed });
    S.slider({ id: 'p', label: 'Momentum <i>p</i>', min: 20, max: 1000, value: 100, log: true, format: function (v) { return U.html(U.fmt(v, 3)) + ' MeV/<i>c</i>'; }, onChange: changed });
    S.slider({ id: 'B', label: 'Magnetic field strength <i>B</i>', min: 0.5, max: 4, step: 0.1, value: 1.5, format: function (v) { return v.toFixed(1) + ' T'; }, onChange: changed });
    S.choice({ id: 'dir', label: 'Direction of the magnetic field', value: '-1', options: [{ value: '-1', label: '⊗ Into the page' }, { value: '1', label: '⊙ Out of the page' }], onChange: changed });
    S.choice({ id: 'plate', label: 'Inside the cloud chamber', value: 'off', options: [{ value: 'off', label: 'Empty' }, { value: 'on', label: 'Lead plate' }], onChange: changed });
    S.readout(function () {
      caption();
      var o = now(), P = M.PARTICLES[o.who], R = M.radius(o.p, o.Bz), b = M.beta(o.p, P.m);
      return [{ label: 'Direction of bending (relative to the direction of travel)', value: 'to the ' + turn(o), note: P.q > 0 ? 'the charge is positive' : 'the charge is negative' },
        { label: 'Radius of the circle (radius of curvature <i>ρ</i>)', value: far(o) ? cm(R) + ' → ' + cm(R * M.ANDERSON.after / M.ANDERSON.before) : 'about ' + cm(R), note: far(o) ? 'before → after the lead plate (the model reduces the momentum of every particle in the ratio 63 → 23)' : o.plate ? 'too small to reach the lead plate' : 'the larger the radius, the straighter the track' },
        { label: 'Speed', value: b > 0.995 ? 'almost the speed of light' : 'about ' + U.html(U.fmt(100 * b, 2)) + '% of the speed of light', note: 'the slower the particle, the denser the droplets' }];
    });
    S.reset(function () { t = 1; rival = false; ghost = null; last = now(); });
    function set(who, p, B, dir, plate) { S.controls.who.set(who); S.controls.p.set(p); S.controls.B.set(B); S.controls.dir.set(dir); S.controls.plate.set(plate); }
    function versus(a, b, done) { rival = false; set.apply(null, a); last = now(); ghost = null; set.apply(null, b); go(done); }
    S.tries([
      { label: 'What if the sign of the charge is reversed?', look: 'Compare the track of the electron (gray dashed line) with that of the positron. The momentum and the magnetic field are the same.',
        run: function (done) { versus(['e-', 100, 1.5, '-1', 'off'], ['e+', 100, 1.5, '-1', 'off'], done); },
        learned: 'The tracks bend by the same amount, but to opposite sides. The direction of bending gives the sign of the charge, and the radius gives the momentum.' },
      { label: 'Can you tell a positron from a proton?', look: 'A positron (gray) and a proton with the same momentum. Look at how they bend and how dense the droplets are. The gray track is shifted sideways.',
        run: function (done) { versus(['e+', 100, 1.5, '-1', 'off'], ['p', 100, 1.5, '-1', 'off'], done); },
        learned: function () { return 'They bend in the same way. What differs is the density of the droplets: the proton moves at only about ' + U.html(U.fmt(100 * M.beta(0.1, M.PARTICLES.p.m), 2)) + '% of the speed of light, so its track is much denser than that of the positron, which moves at almost the speed of light. Bending and density together give an idea of the mass.'; } },
      { label: 'Reveal the particle with a single lead plate', look: 'These are the values from Anderson’s discovery of the positron. See whether the track bends more tightly below or above the plate.',
        run: function (done) { set('e+', 63, 1.5, '-1', 'on'); last = null; ghost = null; rival = true; go(done); },
        learned: 'The track bends more tightly above the plate, so the particle lost energy in the plate and traveled from bottom to top. A particle that bends to the left while traveling this way has a positive charge. If an electron had come from above, the track would bend more tightly below the plate, as the dashed line shows.' }
    ]);
    last = now();
  }

  /* =================================================================
     Scene 2: identify particles with layers
     ================================================================= */
  function setupLayers(S) {
    var NAMES = { 'e-': 'e^{−}', gamma: 'γ', 'mu-': 'μ^{−}', 'pi+': 'π^{+}', n: 'n', nu: 'ν' }, FULL = { 'e-': 'electron', gamma: 'photon', 'mu-': 'muon', 'pi+': 'π meson', n: 'neutron', nu: 'neutrino' };
    var LN = { track: 'tracking detector', ecal: 'electromagnetic calorimeter', hcal: 'hadronic calorimeter', muon: 'muon detector' };
    /* inner and outer edge of each layer (detector radius = 1, schematic) */
    var BAND = { track: [0.07, 0.31], ecal: [0.34, 0.48], hcal: [0.51, 0.74], muon: [0.77, 0.99] }, FILL = { track: '#eaf2f7', ecal: '#fbf0dc', hcal: '#ece4ee', muon: '#e4f0ec' };
    var t = 1, shots = [{ k: 'e-', a: 0.06 }], quiz = null, seed = 3, answer = null, round = 0, bag = [];         /* quiz: hidden particle. answer: null, 'ok', 'ng' */
    var hiddenNow = function () { return quiz !== null && answer !== 'ok'; };

    /* path: bends only inside the tracking detector (schematic radius). r: distance from the center */
    function route(shot) {
      var q = M.KINDS[shot.k].q, k = M.side(q || 1, -1) * (q ? 0.75 : 0), x = 0, y = 0, f = shot.a, out = [], ds = 0.004, r = 0;
      while (r < 1.06 && out.length < 400) { out.push({ x: x, y: y, r: r }); if (r < BAND.track[1]) f += k * ds; x += ds * Math.cos(f); y += ds * Math.sin(f); r = Math.hypot(x, y); }
      return out;
    }
    function atR(p, r) { for (var i = 0; i < p.length - 1; i++) if (p[i].r >= r) return Object.assign({ f: Math.atan2(p[i + 1].y - p[i].y, p[i + 1].x - p[i].x) }, p[i]); return p[p.length - 1]; }
    function fire(list, done) { shots = list; t = 0; S.anim(1900, function (u) { t = u; }, done); }

    S.canvas({
      aspect: 0.6, narrow: 0.98, maxHeight: 460,
      label: function () { return 'Cross section of a detector. From the collision point on the left toward the right, the layers are the tracking detector, the electromagnetic calorimeter, the hadronic calorimeter, and the muon detector. ' + shots.map(function (s) { return (hiddenNow() ? 'Hidden particle' : FULL[s.k]) + ': ' + ends(s.k) + ', ' + trail(s.k); }).join('. '); },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11 : 13, x0 = small ? 16 : 30, R = W - x0 - 8, y0 = 42, y1 = H - 10 - 21 * shots.length, rows = shots.length, yc = (y0 + y1) / 2, hid = hiddenNow();
        var X = function (p) { return x0 + p.x * R; }, Y = function (p) { return yc - p.y * R; }, front = t * 1.06;
        c.save(); c.beginPath(); c.rect(2, y0, W - 4, y1 - y0); c.clip(); c.fillStyle = '#f7f8f8'; c.fillRect(0, y0, W, y1 - y0);
        M.LAYERS.forEach(function (l) { var b = BAND[l]; c.beginPath(); c.arc(x0, yc, b[1] * R, -1.57, 1.57); c.arc(x0, yc, b[0] * R, 1.57, -1.57, true); c.closePath(); c.fillStyle = FILL[l]; c.fill(); c.strokeStyle = '#a9b6bc'; c.lineWidth = 1.2; c.stroke(); });
        /* structure of the layers: thin silicon sensors, crystal boundaries, absorber plates, muon planes */
        function arcs(rs, col, lw) { c.strokeStyle = col; c.lineWidth = lw; rs.forEach(function (r) { c.beginPath(); c.arc(x0, yc, r * R, -1.57, 1.57); c.stroke(); }); }
        var SI = [0.09, 0.13, 0.17, 0.21, 0.25, 0.29], MU = [0.80, 0.86, 0.92, 0.97]; arcs(SI, '#b7ccd8', 1.5); arcs([0.55, 0.59, 0.63, 0.67, 0.71], '#d3c6d8', 2); arcs(MU, '#a9cdc0', 2.5);
        c.strokeStyle = '#ead9b6'; c.lineWidth = 1; for (var q = -30; q <= 30; q++) { var an = q * 0.05; c.beginPath(); c.moveTo(x0 + 0.34 * R * Math.cos(an), yc + 0.34 * R * Math.sin(an)); c.lineTo(x0 + 0.48 * R * Math.cos(an), yc + 0.48 * R * Math.sin(an)); c.stroke(); }
        U.dirMark(c, x0 + 0.19 * R, y1 - (small && !tiny ? 40 : 34), 'in', { r: small ? 7 : 9, color: K.axial }); U.label(c, '**B** into the page', x0 + 0.19 * R, y1 - (tiny ? 12 : 14), { size: small ? 11 : 12, color: K.axial });

        shots.forEach(function (s, si) {
          var k = M.KINDS[s.k], p = route(s), end = k.ecal === 'shower' ? 0.355 : k.hcal === 'shower' ? 0.53 : 1.06, vis = p.filter(function (z) { return z.r <= Math.min(front, end); }), pts = vis.map(function (z) { return [X(z), Y(z)]; });
          /* path: solid if charged, wavy for a photon, dashed for other invisible particles; hidden during the quiz */
          if (!hid && pts.length > 1) {
            if (s.k === 'gamma') { c.strokeStyle = PHOTON; c.lineWidth = 1.8; wave(c, pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1], 3.5, 13); }
            else { c.strokeStyle = k.q ? K.particle : '#7d8890'; c.lineWidth = k.q ? 2.2 : 1.8; c.setLineDash(k.q ? [] : U.dash.dashed); path(c, pts); c.setLineDash([]); }
          }
          var dot = function (r, rad, col) { if (r > front) return; var z = atR(p, r); c.fillStyle = col; c.beginPath(); c.arc(X(z), Y(z), rad, 0, 7); c.fill(); };
          if (k.ecal) shower(c, 'ecal', k.ecal, p, si); if (k.hcal) shower(c, 'hcal', k.hcal, p, si);
          if (k.track) SI.forEach(function (r) { dot(r, small ? 3.2 : 4.2, '#c0392b'); });
          if (k.muon) MU.forEach(function (r) { dot(r, small ? 4 : 5.5, '#c0392b'); });
          /* name */
          if (!hid && t > 0.25) { var z = atR(p, 0.20), up = s.a > -0.1 ? -1 : 1; U.label(c, NAMES[s.k], X(z), Y(z) + up * (small ? 17 : 22), { size: small ? 15 : 18, bold: true, color: s.k === 'gamma' ? '#8a5a00' : K.particle }); }
        });
        /* overlapping bundle of particles: short lines spreading inward */
        function shower(c, l, mode, p, si) {
          var b = BAND[l], em = l === 'ecal';
          if (mode === 'trace') { [0.25, 0.5, 0.75].forEach(function (u) { var r = b[0] + u * (b[1] - b[0]); if (r > front) return; var z = atR(p, r); c.fillStyle = '#c0392b'; c.beginPath(); c.arc(X(z), Y(z), small ? 1.8 : 2.4, 0, 7); c.fill(); }); return; }
          var r0 = em ? 0.355 : 0.53, z0 = atR(p, r0), rn = U.rng(100 * seed + si * 7 + (em ? 1 : 2)), dep = b[1] - r0 - 0.01, wid = em ? 0.018 : 0.05, n = em ? 90 : 80, i;
          c.save(); c.beginPath(); c.arc(x0, yc, b[1] * R, -1.57, 1.57); c.arc(x0, yc, b[0] * R, 1.57, -1.57, true); c.clip(); c.strokeStyle = em ? '#c96a00' : '#6d4c7d'; c.lineWidth = small ? 1.1 : 1.5; c.globalAlpha = 0.75;
          for (i = 0; i < n; i++) {
            var u = Math.pow(rn(), 1.1) * 0.86, a = rn.normal(), d = 0.035 + 0.05 * rn(), g = 0.35 * rn.normal(), sx = u * dep, sy = U.clamp(a, -2.2, 2.2) * wid * (0.25 + 1.5 * u) * (u > 0.8 ? 0.7 : 1), ex = Math.min(dep, sx + d * Math.cos(g)), ey = sy + d * Math.sin(g) + 0.2 * sy;
            if (r0 + sx > front) continue;
            var cf = Math.cos(z0.f), sf = Math.sin(z0.f), A = { x: z0.x + sx * cf - sy * sf, y: z0.y + sx * sf + sy * cf }, B = { x: z0.x + ex * cf - ey * sf, y: z0.y + ex * sf + ey * cf };
            c.beginPath(); c.moveTo(X(A), Y(A)); c.lineTo(X(B), Y(B)); c.stroke();
          }
          c.restore();
        }
        c.fillStyle = K.bad; c.beginPath(); for (q = 0; q < 16; q++) { var rr = q % 2 ? 4 : 9; c.lineTo(x0 + rr * Math.cos(q * Math.PI / 8), yc + rr * Math.sin(q * Math.PI / 8)); } c.closePath(); c.fill();
        (small ? ['Collision', 'point'] : ['Collision point']).forEach(function (s, i) { U.label(c, s, 5, yc + (small ? 20 : 28) + 13 * i, { align: 'left', size: small ? 11 : 12, color: K.bad, bold: true }); });
        /* neutrino: missing momentum (balance in the plane perpendicular to the beam) */
        if (t === 1 && !hid) shots.forEach(function (s) {
          if (s.k !== 'nu') return; var z = atR(route(s), 0.60); U.label(c, small ? 'No trace' : 'No trace in any layer', X(z), Y(z) + (s.a > -0.02 ? 20 : 26), { size: fs, bold: true, color: K.sub });
          var bw = W < 300 ? 166 : small ? 188 : 268, bh = tiny ? 68 : small ? 88 : 116, bx = W - bw - 5, by = y0 + (tiny ? 3 : 5), ox = bx + bw / 2, oy = by + bh * (tiny ? 0.62 : 0.58), len = bw * (tiny ? 0.22 : 0.35), dx = len * Math.cos(z.f), dy = len * Math.sin(z.f);
          c.fillStyle = 'rgba(255,255,255,.96)'; c.strokeStyle = '#8fa3ad'; c.lineWidth = 1.2; c.beginPath(); c.rect(bx, by, bw, bh); c.fill(); c.stroke();
          ['Momenta perpendicular to the', 'beam should add up to 0'].forEach(function (s, i) { U.label(c, s, ox, by + (small ? 11 : 14) + (tiny ? 12 : small ? 13 : 16) * i, { size: W < 300 ? 10 : small ? 11 : 13, bold: true, halo: false }); });
          U.arrow(c, ox, oy, ox - dx, oy + dy, { color: K.polar, width: small ? 3 : 4 }); U.arrow(c, ox, oy, ox + dx, oy - dy, { color: K.polar, width: small ? 2.5 : 3, dash: U.dash.dashed });
          c.fillStyle = K.bad; c.beginPath(); c.arc(ox, oy, 3.5, 0, 7); c.fill();
          U.label(c, 'Visible sum', bx + bw * 0.26, by + bh - (small ? 10 : 13), { size: small ? 11 : 13, bold: true, color: K.polar, halo: false }); U.label(c, 'Missing = ν', bx + bw * 0.75, by + bh - (small ? 10 : 13), { size: small ? 11 : 13, bold: true, color: K.polar, halo: false });
        });
        c.restore();
        /* layer names and response lamps */
        [['track', 'Tracking', 'detector'], ['ecal', small ? 'EM' : 'Electromagnetic', 'calorimeter'], ['hcal', 'Hadronic', 'calorimeter'], ['muon', 'Muon', 'detector']].forEach(function (m) {
          var b = BAND[m[0]], x = x0 + R * (b[0] + b[1]) / 2 + (m[0] === 'ecal' && small && !tiny ? -4 : 0);
          U.label(c, m[1], x, 12, { size: fs, bold: true }); if (W >= 350 || m[2] !== 'calorimeter') U.label(c, m[2], x, 28, { size: fs, bold: true }); else if (m[0] === 'ecal') U.label(c, '— calorimeters —', x0 + R * 0.53, 28, { size: fs, bold: true });   /* on a narrow screen, two layers share one name */
          /* one row per particle. filled: stops here, ring with dot: only passes, empty ring: no trace */
          shots.forEach(function (s, j) {
            var st = front > b[0] + 0.03 ? M.state(s.k, m[0]) : 'none', y = y1 + 15 + 21 * j, tx = st === 'stop' ? 'Stops' : st === 'pass' ? 'Passes' : 'None', w = U.textWidth(c, tx, W < 300 ? 10 : small ? 11 : 13, st !== 'none'), xi = x - (w + (tiny ? 11 : 14)) / 2 + (tiny ? 4 : 5), on = st !== 'none';
            c.beginPath(); c.arc(xi, y, tiny ? 4 : small ? 5 : 6, 0, 7); c.fillStyle = st === 'stop' ? '#c0392b' : '#fff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = on ? '#c0392b' : '#a9b6bc'; c.stroke();
            if (st === 'pass') { c.beginPath(); c.arc(xi, y, tiny ? 1.8 : 2.2, 0, 7); c.fillStyle = '#c0392b'; c.fill(); }
            U.label(c, tx, xi + (tiny ? 7 : 9), y, { align: 'left', size: W < 300 ? 10 : small ? 11 : 13, bold: on, color: on ? '#a02a1e' : K.sub });
          });
        });
        if (rows > 1 || !hid) shots.forEach(function (s, j) { U.label(c, NAMES[s.k], small ? 4 : 16, y1 + 15 + 21 * j, { align: 'left', size: small ? 13 : 16, bold: true, color: s.k === 'gamma' ? '#8a5a00' : K.particle }); });
        else U.label(c, '?', small ? 4 : 16, y1 + 15, { align: 'left', size: small ? 13 : 16, bold: true });
      }
    });
    S.caption('Schematic. Only the right half of a cross section perpendicular to the beam is drawn (thicknesses and bending are exaggerated). The rows below the picture show the traces of each particle (None: no trace). <b style="color:#c0392b">●</b> trace of a passing particle; <b style="color:#c96a00">orange lines</b> electromagnetic (EM) shower; <b style="color:#6d4c7d">purple lines</b> hadronic shower; dashed line: path that the detector cannot see.');
    function ends(k) { var l = M.stopAt(k); return l ? 'stops in the ' + LN[l] : 'does not stop'; }
    function trail(k) { var p = M.passed(k); return 'traces of passing: ' + (p.length === 4 ? 'all 4 layers' : p.length ? p.map(function (l) { return LN[l]; }).join(' and ') : 'none') + (k === 'nu' ? '; only the momentum balance is broken' : ''); }
    var HINT = { 'e-': 'leaves a track and stops in the electromagnetic calorimeter', gamma: 'leaves no track and stops in the electromagnetic calorimeter', 'mu-': 'passes through to the outermost layer', 'pi+': 'leaves a track and stops in the hadronic calorimeter', n: 'leaves no track and stops in the hadronic calorimeter', nu: 'leaves no trace; only the momentum balance is broken' };

    var main = S.main('▶ Fire a particle', function () { if (hiddenNow()) { fire(shots); return; } quiz = null; answer = null; var k = S.get('who') || 'e-'; S.controls.who.set(k); seed += 1; fire([{ k: k, a: 0.06 }]); });
    function icon(k) { return U.svg.html(54, 16, function (g) {
      if (k === 'gamma') { for (var d = 'M4 8', i = 1; i <= 46; i++) d += 'L' + (4 + i) + ' ' + (8 - 4 * Math.sin(i * 0.55)).toFixed(1); U.svg.el(g, 'path', { d: d, fill: 'none', stroke: PHOTON, 'stroke-width': 2 }); }
      else U.svg.el(g, 'line', Object.assign({ x1: 4, y1: 8, x2: 50, y2: 8, stroke: M.KINDS[k].q ? K.particle : '#7d8890', 'stroke-width': 2.4 }, M.KINDS[k].q ? {} : { 'stroke-dasharray': '6 4' })); }); }
    S.choice({ id: 'who', label: 'Particle (your answer in the quiz)', value: 'e-', options: Object.keys(M.KINDS).map(function (k) { return { value: k, label: U.html(NAMES[k]), sub: FULL[k], icon: icon(k) }; }),
      onChange: function (v) { if (hiddenNow()) { answer = v === quiz ? 'ok' : 'ng'; t = 1; return; } quiz = null; answer = null; shots = [{ k: v, a: 0.06 }]; t = 1; } });
    S.button('? Particle quiz', function () { if (!bag.length) { bag = M.deal(U.rng(40 + round), quiz); round += 1; } var k = bag.shift(); quiz = k; answer = null; seed += 1; S.controls.who.set(null); fire([{ k: k, a: 0.06 }]); });
    S.readout(function () {
      if (hiddenNow()) return [{ label: 'Which particle left these traces?', value: answer === 'ng' ? 'not this one' : 'choose a particle card', note: answer === 'ng' ? 'look again at which layers have traces' : t < 1 ? '1 particle is passing through' : '1 particle has passed through; the absence of a trace is also a clue' }];
      var out = quiz !== null ? [{ label: 'Answer to the quiz', value: 'correct! ' + FULL[quiz], note: HINT[quiz] }] : [];
      if (quiz === null) shots.slice(0, 2).forEach(function (s) { out.push({ label: FULL[s.k].replace(/^[a-z]/, function (x) { return x.toUpperCase(); }) + ' (' + U.html(NAMES[s.k]) + ')', value: ends(s.k), note: trail(s.k) }); });
      return out;
    });
    S.reset(function () { t = 1; seed = 3; quiz = null; answer = null; round = 0; bag = []; shots = [{ k: 'e-', a: 0.06 }]; });
    function pair(a, b, done) { quiz = null; answer = null; seed = 3; S.controls.who.set(null); fire([{ k: a, a: M.KINDS[a].q > 0 ? -0.03 : 0.13 }, { k: b, a: -0.22 }], done); }
    S.tries([
      { label: 'Tell an electron from a photon', look: 'The electron is above and the photon is below. See in which layer they differ.', run: function (done) { pair('e-', 'gamma', done); },
        learned: 'They stop in the electromagnetic calorimeter in the same way. The difference is the track: the photon has no charge, so it passes through the tracking detector without a trace.' },
      { label: 'Tell a π meson from a neutron', look: 'The π meson is above and the neutron is below. See which layer stops them and whether there is a track.', run: function (done) { pair('pi+', 'n', done); },
        learned: 'Both are particles made of quarks (hadrons), and both went on to the hadronic calorimeter and stopped there. Only the charged π meson leaves a track and a small trace in the electromagnetic calorimeter.' },
      { label: 'Which one reaches the outermost layer?', look: 'The muon is above and the neutrino is below. Compare the traces in the outer layers.', run: function (done) { pair('mu-', 'nu', done); },
        learned: 'Both pass all the way through, but the muon leaves traces in every layer and the neutrino leaves none. We know that a neutrino flew away because the momenta of the visible particles, added up perpendicular to the beam, do not come to 0.' }
    ]);
  }

  /* =================================================================
     Scene 3: the material sets the depth of the shower
     ================================================================= */
  function setupShower(S) {
    function len(x) { return x >= 100 ? String(Math.round(x)) : U.fmt(x, 2); }
    var t = 1, KIND = M.kinds(13), SHOW = 256, AX = 125;                   /* SHOW: maximum number of lines per generation. AX: right end of the bars [cm] */
    function cur() { return M.shower(S.get('E'), S.get('mat')); }
    function go(done) { S.anim(2600, function (u) { t = u; }, done); }
    S.canvas({
      aspect: 0.68, narrow: 1.015, minHeight: 312, maxHeight: 480,
      label: function () { var s = cur(), m = M.MATERIALS[S.get('mat')]; return 'An electron enters ' + U.plain(m.name) + ' from the left, and a shower grows by branching. It doubles ' + s.n + ' times to about ' + U.plain(U.fmt(s.N, 2)) + ' particles at a depth of about ' + len(s.depth) + ' cm. The bars below compare the depths in the 4 materials'; },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11 : 13, m = M.MATERIALS[S.get('mat')], s = cur(), xa = small ? 52 : 70, xb = W - 10, dx = (xb - xa) / 13, top = 46, by = Math.round(H * (W < 350 ? 0.585 : small ? 0.60 : 0.62)), yc = (top + by) / 2, hh = (by - top) / 2 - 6, f = t * (s.n + 0.7), g, i;
        c.fillStyle = '#eef3f6'; c.fillRect(xa, top, xb - xa, by - top); c.strokeStyle = '#8fa3ad'; c.lineWidth = 1.5; c.strokeRect(xa, top, xb - xa, by - top);
        U.label(c, 'Inside ' + m.name, xb, 12, { align: 'right', size: fs, bold: true, color: K.sub });
        /* grid at every X0, and the number of particles */
        for (g = 0; g <= 12; g++) { c.strokeStyle = '#d3dde2'; c.lineWidth = 1; c.beginPath(); c.moveTo(xa + g * dx, top); c.lineTo(xa + g * dx, by); c.stroke(); }
        U.label(c, 'Particles', small ? 3 : 8, 32, { align: 'left', size: small ? 11 : 12, color: K.sub, halo: false });
        for (g = 1; g <= s.n; g++) if (f >= g && (!(small || dx < 40 && s.n > 9) || g % 2 === s.n % 2)) U.label(c, String(Math.pow(2, g)), xa + g * dx, 32, { size: tiny ? 10 : fs, bold: g === s.n, color: g === s.n ? K.polar : K.ink });
        /* branches: the sideways spread is schematic */
        function spread(g) { return hh * (1 - Math.pow(0.72, g)); }
        function yy(g, i) { var N = Math.pow(2, g); return yc + (g ? spread(g) * (2 * (i + 0.5) / N - 1) : 0); }
        c.save(); c.beginPath(); c.rect(0, top - 1, xb, by - top + 2); c.clip();
        ray(xa - (small ? 32 : 56), yc, xa, yc, 0, 0, 1); U.arrow(c, xa - (small ? 32 : 56), yc, xa - 4, yc, { color: K.particle, width: 3, head: 11 });
        for (g = s.n; g >= 0; g--) {
          var N = Math.pow(2, g), st = Math.max(1, N / SHOW), u = Math.min(1, f - g);
          if (u <= 0) continue;
          for (var i0 = 0; i0 < N; i0 += st) {
            i = i0 + Math.floor(st * ((i0 / st * 0.618) % 1));                              /* when thinning out, choose without bias between electrons and photons */
            var x1 = xa + g * dx, y1 = yy(g, i), kd = KIND[g][i];
            if (g < s.n) { for (var ch = 0; ch < 2; ch++) if (2 * N <= SHOW || ch === (i0 / st) % 2) { var kk = KIND[g + 1][2 * i + ch], ye = yy(g + 1, 2 * i + ch); ray(x1, y1, x1 + dx * u, y1 + (ye - y1) * u, kk, g, 1); } }
            else [0, 1, 2].forEach(function (v) { if (3 * u > v) ray(x1 + dx * 0.28 * v, y1, x1 + dx * 0.28 * Math.min(v + 1, 3 * u), y1, kd, g, [0.55, 0.3, 0.12][v]); });                            /* stops without further growth */
          }
        }
        function ray(x0, y0, x1, y1, kd, g, al) {
          c.globalAlpha = al * (g < 5 ? 1 : g < 7 ? 0.75 : 0.5); c.strokeStyle = kd ? PHOTON : K.particle; c.lineWidth = Math.max(0.7, 2.6 - 0.36 * g);
          if (kd && g < (small ? 3 : 4)) wave(c, x0, y0, x1, y1, small ? 2.2 : 3.2, small ? 8 : 11); else { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
        }
        c.restore();
        U.label(c, 'e^{−}', small ? 16 : 32, yc - 18, { size: small ? 14 : 17, bold: true, color: K.particle });
        if (f >= s.n) { var xe = xa + s.n * dx; c.save(); c.strokeStyle = K.polar; c.lineWidth = 2; c.setLineDash(U.dash.dashed); c.beginPath(); c.moveTo(xe, top); c.lineTo(xe, by); c.stroke(); c.restore(); }
        /* depth scale (cm) at every radiation length */
        for (g = 0; g <= 12; g += small ? 4 : 2) U.label(c, len(g * m.X0), xa + g * dx, by + 12, { size: small ? 11 : 12 });
        U.label(c, (small ? 'Depth [cm]. Grid: radiation length ' : 'Depth [cm]. One grid spacing = radiation length ') + U.fmt(m.X0, 2) + ' cm' + (m.from === 'calc' ? (W < 300 ? ' (est.)' : small ? ' (estimate)' : ' (calculated rough estimate)') : ''), small ? W / 2 : (xa + xb) / 2, by + 29, { size: W < 300 ? 10 : small ? 11 : 12, color: K.sub });
        /* comparison of the 4 materials (same scale) */
        var y0 = by + (small ? 58 : 62), row = (H - 20 - y0) / 4, ks = Object.keys(M.MATERIALS), Xc = function (v) { return xa + (xb - xa) * v / AX; };
        U.label(c, 'Depth where the growth ends, on one scale', small ? 6 : 8, y0 - 10, { align: 'left', size: W < 300 ? 10.5 : small ? 11.5 : 13, bold: true });
        [0, 50, 100].forEach(function (v) { c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(Xc(v), y0); c.lineTo(Xc(v), H - 18); c.stroke(); U.label(c, v + ' cm', Xc(v), H - 9, { size: 11, color: K.sub }); });
        ks.forEach(function (k, j) {
          var q = M.shower(S.get('E'), k), on = k === S.get('mat'), y = y0 + (j + 0.5) * row, h = Math.min(12, row * 0.62), w = Xc(q.depth) - xa; if (on) w *= Math.min(1, f / Math.max(s.n, 1));
          U.label(c, M.MATERIALS[k].name, xa - 6, y, { align: 'right', size: small ? 11 : 13, bold: on, color: on ? K.polar : K.ink });
          c.fillStyle = on ? K.polar : '#9fb4be'; c.fillRect(xa, y - h / 2, Math.max(1, w), h);
          var end = Xc(q.depth);
          if (k === 'pwo') { c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.strokeRect(xa, y - h / 2 - 1.5, Xc(23) - xa, h + 3); c.restore(); end = Xc(23); }
          U.label(c, len(q.depth) + ' cm' + (k === 'pwo' ? (small ? ' (dashed: CMS, 23 cm)' : ' (dashed: CMS crystal, 23 cm)') : ''), end + 7, y, { align: 'left', size: small ? 11 : 12, bold: on, color: on ? K.polar : K.ink });
        });
      }
    });
    S.caption('<b style="color:' + K.particle + '">Dark blue</b> electrons and positrons; <b style="color:' + PHOTON + '">orange</b> photons. <b>Growth ends at the red dashed line, but the shower continues. Real crystals are longer (CMS: 23 cm of PbWO<sub>4</sub>).</b> A simplified model for teaching with regular branching (spread schematic, dense lines thinned out). BGO and Si: radiation lengths are calculated rough estimates.');
    S.main('▶ Fire an electron', function () { go(); });
    S.choice({ id: 'mat', label: 'Material', value: 'pwo', options: [['pwo', 'heavy elements Pb, W'], ['bgo', 'heavy element Bi'], ['nai', 'medium-weight element I'], ['si', 'light element']].map(function (q) { return { value: q[0], label: U.html(M.MATERIALS[q[0]].name), sub: q[1] }; }), onChange: function () { t = 1; } });
    S.slider({ id: 'E', label: 'Electron energy <i>E</i><sub>0</sub>', min: 1, max: 100, value: 10, log: true, format: function (v) { return U.html(U.fmt(v, 2)) + ' GeV'; }, onChange: function () { t = 1; } });
    S.readout(function () {
      var s = cur();
      return [{ label: 'Depth where the growth ends', value: 'about ' + len(s.depth) + ' cm', note: 'the radiation length, ' + U.html(U.fmt(s.X0, 2)) + ' cm, times ' + s.n + '; catching everything takes a thicker block' },
        { label: 'Number of particles there', value: s.N + ' particles', note: 'doubled ' + s.n + ' times' },
        { label: 'Energy per particle', value: 'about ' + U.html(U.fmt(1000 * s.each, 2)) + ' MeV', note: 'the growth stops just before this falls below about ' + U.html(U.fmt(1000 * s.Ec, 2)) + ' MeV (rough estimate of the critical energy)' }];
    });
    S.reset(function () { t = 1; });
    S.tries([
      { label: 'Fire into a light material (Si)', look: 'In the bars below, see how many times deeper than in PbWO<sub>4</sub> the growth ends.', run: function (done) { S.controls.mat.set('si'); S.controls.E.set(10); go(done); },
        learned: function () { var a = M.shower(10, 'si'), b = M.shower(10, 'pwo'); return 'The depth is about ' + U.html(U.fmt(a.depth, 2)) + ' cm in Si and about ' + U.html(U.fmt(b.depth, 2)) + ' cm in PbWO<sub>4</sub>. Thin Si hardly stops particles, so it suits the layers that record tracks. The layers that stop particles use materials made of heavy elements.'; } },
      { label: 'Fire into a heavy material (PbWO₄)', look: 'Press this after Si, and compare how many centimeters each branching takes.', run: function (done) { S.controls.mat.set('pwo'); S.controls.E.set(10); go(done); },
        learned: function () { var b = M.shower(10, 'pwo'); return 'The number doubled every 0.89 cm and reached ' + b.N + ' particles at about ' + U.html(U.fmt(b.depth, 2)) + ' cm. The higher the atomic number and the density of a material, the shorter the distance between branchings.'; } },
      { label: 'What if the energy is 10 times higher?', look: 'Compare with the depth at 10 GeV (about 8.0 cm).', run: function (done) { S.controls.mat.set('pwo'); S.controls.E.set(100); go(done); },
        learned: function () { var a = M.shower(100, 'pwo'), b = M.shower(10, 'pwo'); return 'Even at 100 GeV the depth is about ' + U.html(U.fmt(a.depth, 2)) + ' cm, only ' + (a.n - b.n) + ' branchings deeper. The number doubles again and again, so a 10 times higher energy increases the depth only a little.'; } }
    ]);
  }

  EPPUI.boot({
    name: 'detector', title: 'Seeing particles: tracks and detectors', lead: 'Work out what an invisible particle is from how it bends, where it stops, and the choice of material.',
    links: [{ href: '../ch02_history.html#sec2-4-3', label: 'Section 2.4.3' }, { href: '../ch15_beyond_sm.html#sec15-6', label: 'Section 15.6' }, { href: '../ch16_materials.html#sec16-8', label: 'Section 16.8' }],
    scenes: [
      { key: 'track', tab: 'Bend in a magnetic field', title: 'What can a curved track tell us?', lead: 'A particle passes from bottom to top through a cloud chamber in a magnetic field. See how its track bends.', setup: setupTrack },
      { key: 'layers', tab: 'Identify by layer', title: 'Can the layer where a particle stops tell us what it is?', lead: 'A particle leaves the collision point on the left and passes through 4 layers with different roles. Watch which layers keep a trace.', setup: setupLayers },
      { key: 'shower', tab: 'Follow the branching', title: 'At what depth (in cm) does the shower of a high-energy electron stop growing?', lead: 'In a material, an electron branches into many electrons and photons (an electromagnetic shower). Compare how deep the growth goes.', setup: setupShower }
    ]
  });
})();
