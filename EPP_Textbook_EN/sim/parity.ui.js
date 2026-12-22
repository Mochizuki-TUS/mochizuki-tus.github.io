/* parity.ui.js — pictures, controls and motion of “The mirror world and P, C, T” */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_PARITY, K = Object.assign({}, U.color, { axial: '#14684a', rotation: '#14684a', polar: '#b03a2e' }), SCREW = '#44546a';
  /* colors follow Figures 6.1 and 6.2, which stand next to this page: axial vectors and rotations green, polar vectors red */
  function scr(s) { return '<span class="scr">' + s + '</span>'; }
  function scale(v, k) { return [v[0] * k, v[1] * k, v[2] * k]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function path(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); }
  function fillPts(c, pts, col, line) { path(c, pts); c.closePath(); c.fillStyle = col; c.fill(); if (line) { c.lineWidth = 1.4; c.strokeStyle = line; c.stroke(); } }
  function seg(c, a, b, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.restore(); }
  function dot(c, p, r, col, open) { c.save(); c.beginPath(); c.arc(p.x, p.y, r, 0, 2 * Math.PI); c.fillStyle = open ? '#fff' : col; c.fill(); c.lineWidth = open ? 2.4 : 1.5; c.strokeStyle = open ? col : '#fff'; c.stroke(); c.restore(); }
  /* the suggested next step after the main button. Hidden when text() is empty */
  function nextHint(S, text) { var p = U.el('p', 'next'); p.setAttribute('aria-live', 'polite'); p.hidden = true; S.root.querySelector('.slot-main').appendChild(p); return function () { var t = S.running() ? '' : text(); if (p.innerHTML !== t) p.innerHTML = t; p.hidden = !t; }; }
  function withAlpha(c, a, fn) { c.save(); c.globalAlpha = a; fn(); c.restore(); }

  /* =================================================================
     Scene 1: What happens to arrows in a mirror?
     ================================================================= */
  function setupMirror(S) {
    var k = 0, phase = 0, view, main, more, hint = false, tell;                 /* k: progress of the operation (0 = original only, 1 = done) */
    var QA = 75 * Math.PI / 180;                       /* place of the marker point A on the ring */
    var NAME = { p: 'momentum **p**', B: 'magnetic field **B**', S: 'spin **S**' };
    function obj() { return S.get('obj'); }
    function op() { return S.get('op'); }
    function ax() { return S.get('axis'); }
    function isAxial() { return obj() === 'B' || obj() === 'S'; }
    function right() { return view.dir([0, 1, 0])[0] >= 0 ? 1 : -1; }        /* is the far side of the mirror (y > 0) on the right or left of the screen? */
    function result() { var a = M.frame(ax()).a; return isAxial() ? M.axial(M.OPS[op()], a) : M.polar(M.OPS[op()], a); }
    function same() { return M.dot(result(), M.frame(ax()).a) > 0; }
    function dirWord(v) { return ax() === 'z' ? (v[2] > 0 ? 'upward' : 'downward') : (v[1] * right() > 0 ? 'to the right' : 'to the left'); }
    function rotWord(v) { return ax() === 'z' ? (v[2] > 0 ? 'counterclockwise' : 'clockwise') + ' viewed from above' : (v[1] * right() > 0 ? 'counterclockwise' : 'clockwise') + ' viewed from the right'; }
    function open() { return Math.abs(view.dir(M.frame(ax()).a)[2]); }           /* how open the ring looks (0 = edge-on, a line; 1 = face-on) */
    function hand(o) { return M.handedness(M.OPS[o], ax()) > 0 ? 'right-handed screw' : 'left-handed screw'; }
    function word(v, o) { return obj() === 'screw' ? hand(o) : obj() === 'p' ? dirWord(v) : rotWord(v); }

    S.canvas({
      aspect: 0.64, narrow: 0.99, minHeight: 305, maxHeight: 450,
      label: function () {
        var t = { p: 'the momentum arrow', B: 'a circular current and its magnetic field', S: 'a spinning top and its spin', screw: 'a screw' }[obj()], a = M.frame(ax()).a;
        return 'Picture of ' + t + (op() === 'M' ? ' reflected in a mirror' : ' inverted through point O') + '. Original: ' + word(a, 'I') + (k === 1 ? '. After the operation: ' + word(result(), op()) : '. The operation has not been applied yet');
      },
      draw: function (c, W, H) {
        var small = W < 480, fs = small ? 12 : 14, d = S.get('dist'), f = M.frame(ax()), O = op(), ts = Math.min(1, W / 6.3 / 48);   /* at narrow widths, scale the length below which an arrow counts as a dot */
        view.place(W / 2, H / 2 - (small ? 2 : 4), Math.min(W / 6.3, (H - 128) / 3.3));
        var c0 = [0, -d, 0], L = M.partial(O, k), near = d < 1.15, orgFaint = near && k > 0;
        var P0 = view.project(c0), P1 = view.project([0, d, 0]), o = view.project([0, 0, 0]);
        /* mirror plate / center of inversion */
        function plate() {
          var q = [[-1.15, 0, -1.4], [1.15, 0, -1.4], [1.15, 0, 1.4], [-1.15, 0, 1.4]].map(view.project);
          c.save(); path(c, q); c.closePath(); c.fillStyle = 'rgba(120,175,205,.24)'; c.fill(); c.strokeStyle = '#5b8fa8'; c.lineWidth = 1.6; c.stroke(); c.restore();
          var low = q.reduce(function (a, b) { return a.y > b.y ? a : b; }), mx = (q[0].x + q[1].x) / 2; U.label(c, 'Mirror', mx, low.y + 13, { size: fs, bold: true, color: '#3c7088' });
        }
        /* draw from the far side */
        var list = [{ depth: view.dir(c0)[2], draw: function () { body(c, M.OPS.I, c0, { alpha: orgFaint ? 0.3 : 1, org: true, small: small, ts: ts, mk: W < 350, fs: fs, quiet: orgFaint }); } }];
        if (O === 'M') list.push({ depth: near ? -9 : 0, draw: plate });
        if (k > 0) list.push({ depth: view.dir(M.mul(L, c0))[2] + 1e-6 + (near ? 9 : 0), draw: function () { body(c, L, M.mul(L, c0), { alpha: 1, small: small, ts: ts, mk: W < 350, fs: fs, k: k }); } });
        /* where a point moves to (dotted line) */
        var from = mark(f), a0 = view.project(add(c0, from)), a1 = view.project(M.mul(M.OPS[O], add(c0, from)));
        if (k > 0) seg(c, a0, a1, K.sub, 1.3, U.dash.dotted);
        U.sortByDepth(list).forEach(function (it) { it.draw(); });
        if (O === 'P') { dot(c, o, small ? 4.5 : 5.5, K.ink); U.label(c, small ? 'O' : 'Point O', o.x + (small || (obj() === 'p' && ax() === 'y') ? 0 : 7), o.y - (obj() === 'p' && ax() === 'y' ? 18 : 14), { size: fs, bold: true, align: S.get('dist') < 0.3 || (!small && !(obj() === 'p' && ax() === 'y')) ? 'left' : 'center' }); }
        /* name tags: original / after the operation */
        var s = right(), off = Math.max(Math.abs(P1.x - W / 2), W * 0.26), xo = W / 2 - s * off, xi = W / 2 + s * off, a = f.a, R = result();
        U.label(c, orgFaint ? 'Original (faint)' : 'Original', xo, 16, { size: fs + 1, bold: true, color: K.sub });
        var col = obj() === 'p' ? K.polar : obj() === 'screw' ? SCREW : K.rotation;
        if (isAxial() && open() < 0.22) { small2(xo, a, s < 0); if (k === 1) small2(xi, R, s > 0); }
        turn(word(a, 'I'), xo);
        /* when the ring looks like a line, show a small picture of the sense of rotation in the corner */
        function small2(x, v, atRight) {
          var ref = ax() === 'z' ? v[2] : v[1] * right(), sx = atRight ? W - 40 : 40;
          U.rotArrow(c, { x: sx, y: 54, r: 17, tilt: 90, sense: ref > 0 ? 'ccw' : 'cw', color: K.rotation, width: 2.4, head: 11 });
          U.label(c, ax() === 'z' ? 'From above' : 'From the right', sx, 84, { size: 11, bold: true, color: K.rotation });
        }
        /* at narrow widths the sense of rotation takes two lines */
        function turn(t, x) {
          var i = W < 640 ? t.indexOf(' viewed') : -1, st = { size: fs, bold: true, color: col };
          if (i < 0) U.label(c, t, x, H - 34, st); else { U.label(c, t.slice(0, i), x, H - (small ? 46 : 50), st); U.label(c, t.slice(i + 1), x, H - (small ? 31 : 33), st); }
        }
        if (k === 1) {
          U.label(c, O === 'M' ? 'In the mirror' : 'After inversion', xi, 16, { size: fs + 1, bold: true, color: K.accent });
          turn(word(R, O), xi);
          var sm = obj() === 'screw' ? 'handedness swapped' : isAxial() ? (same() ? 'same' : 'reversed') + ', ' + (obj() === 'B' ? '**B**' : '**S**') + ' too' : same() ? 'same direction' : 'opposite direction';
          U.label(c, '→ ' + sm, xi, H - 14, { size: W < 306 ? fs - 1 : fs, bold: true, color: K.ink });
        } else if (k === 0) {
          U.label(c, '?', near ? xi : P1.x, near ? 16 : P1.y, { size: small ? 22 : 26, bold: true, color: K.faint });
        }
      }
    });
    /* view buttons: angles chosen for each orientation so that the ring never looks like a line */
    var PRE = [{ label: 'Oblique', yaw: -30, pitch: 22 }, { label: 'Front', yaw: 0, pitch: 16 }, { label: 'Top', yaw: 0, pitch: 88 }], ANG = { z: [[-30, 22], [0, 16], [0, 88]], screw: [[-30, 22], [0, 16], [-30, 52]], y: [[-30, 22], [-22, 12], [-32, 50]] };
    view = S.view3({ yaw: -30, pitch: 22, presets: PRE });
    /* marker point: A on the ring, the position of the particle, or the screw */
    function mark(f) { return isAxial() && obj() === 'B' ? M.comb(f, Math.cos(QA), Math.sin(QA), 0) : [0, 0, 0]; }

    /* draw one object, moved by the map L, at the center ctr */
    function body(c, L, ctr, o) {
      var f = M.frame(ax()), w = obj(), end = o.org || o.k === 1;
      function at(x, y, z) { return view.project(add(ctr, M.mul(L, M.comb(f, x, y, z)))); }
      if (w === 'p') momentum(); else if (w === 'B') loop(); else if (w === 'S') top(); else screw();
      function tag(t) { return o.quiet ? null : t; }
      /* name of an arrow: at the tip when upright, a little above the tip when sideways */
      function tipName(b, t, col) { if (end && !o.quiet && ax() === 'y') U.label(c, t, b.x, b.y - (o.small ? 15 : 18), { size: o.fs + 3, bold: true, color: col }); return end && ax() === 'z' ? tag(t) : null; }
      function vname(b, keep) { return o.org || keep ? b : '−' + b; }

      /* an arrow along the line of sight is drawn as a dot (toward you) or a cross (away from you) */
      function endOn(a, b, v) { return Math.hypot(b.x - a.x, b.y - a.y) < 22 * o.ts && Math.hypot(v[0], v[1], v[2]) > 0.9; }
      function sightMark(q, v, name, col) {
        var out = view.dir(v)[2] > 0; withAlpha(c, o.alpha, function () { U.dirMark(c, q.x, q.y, out ? 'out' : 'in', { r: 12, color: col }); });
        if (!o.quiet) U.label(c, name + (o.small ? (out ? ' (toward)' : ' (away)') : out ? ' (toward you)' : ' (away from you)'), q.x, q.y + (o.mk ? 21 : 26), { size: o.mk ? 10 : o.fs, bold: true, color: col });
      }
      function momentum() {
        var v = M.polar(L, f.a), a = view.project(ctr), b = view.project(add(ctr, scale(v, 1.25)));
        var low = ax() === 'y' ? 14 : 0;                          /* when sideways, r is drawn a little lower so that it does not overlap p */
        if (op() === 'P' && S.get('dist') > 0.5) { var z0 = view.project([0, 0, 0]), e = Math.max(0, 1 - 13 / (Math.hypot(a.x - z0.x, a.y - z0.y) || 1)); U.arrow(c, z0.x, z0.y + low, U.lerp(z0.x, a.x, e), U.lerp(z0.y, a.y, e) + low, { color: K.sub, width: 1.5, head: 9, alpha: o.alpha }); if (end && !o.quiet) { var m = view.project(scale(ctr, 0.5)); U.label(c, o.org ? '**r**' : '−**r**', m.x, m.y + low + (low ? 13 : -13), { size: o.fs, color: K.sub }); } }
        if (endOn(a, b, v)) { sightMark(a, v, vname('**p**', M.dot(v, f.a) > 0), K.polar); return; }
        U.arrow(c, a.x, a.y, b.x, b.y, { color: K.polar, width: o.small ? 4 : 5, alpha: o.alpha, label: tipName(b, vname('**p**', M.dot(v, f.a) > 0), K.polar), labelOpt: { size: o.fs + 3 } });
        withAlpha(c, o.alpha, function () { dot(c, a, o.small ? 7 : 9, K.particle); });
      }
      function vector(v, from, to, name) {                       /* arrow of an axial vector; dot or cross when it shrinks to a point */
        var a = view.project(add(ctr, scale(v, from))), b = view.project(add(ctr, scale(v, to))), L2 = Math.hypot(b.x - a.x, b.y - a.y);
        if (endOn(a, b, v)) { sightMark(b, v, name, K.axial); return; }
        if (L2 > 4) U.arrow(c, a.x, a.y, b.x, b.y, { color: K.axial, width: o.small ? 4 : 5, alpha: o.alpha, label: tipName(b, name, K.axial), labelOpt: { size: o.fs + 3 } });
      }
      function ring(part, r) {                                   /* ring of rotation: the library part when finished, point by point on the way */
        var v = M.axial(L, f.a);
        if (end) { U.rotArrow(c, { view: view, center: ctr, axis: v, r: r, sense: '+', color: K.rotation, phase: phase + 0.35, width: o.small ? 3.4 : 4.4, part: part, alpha: o.alpha }); return; }
        var N = 64, i, pts = [], mid = view.project(ctr).depth; for (i = 0; i <= N; i++) { var t = 2 * Math.PI * i / N; pts.push(at(r * Math.cos(t), r * Math.sin(t), 0)); }
        c.save(); c.strokeStyle = c.fillStyle = K.rotation; c.lineWidth = part === 'near' ? 3.4 : 1.6; if (part === 'far') c.setLineDash([5, 5]);
        c.beginPath(); for (i = 0; i < N; i++) if ((pts[i].depth + pts[i + 1].depth) / 2 >= mid === (part === 'near')) { c.moveTo(pts[i].x, pts[i].y); c.lineTo(pts[i + 1].x, pts[i + 1].y); } c.stroke(); c.restore();
        for (i = 0; i < 6; i++) { var q = phase + 0.35 + i * Math.PI / 3, p0 = at(r * Math.cos(q), r * Math.sin(q), 0), p1 = at(r * Math.cos(q + 0.16), r * Math.sin(q + 0.16), 0); if ((p0.depth >= mid) !== (part === 'near') || Math.hypot(p1.x - p0.x, p1.y - p0.y) < 3) continue; var g = Math.atan2(p1.y - p0.y, p1.x - p0.x); U.arrow(c, p0.x - 7 * Math.cos(g), p0.y - 7 * Math.sin(g), p0.x + 7 * Math.cos(g), p0.y + 7 * Math.sin(g), { color: K.rotation, width: 1, head: 14 }); }
      }
      function loop() {
        var v = M.axial(L, f.a);
        var A = at(Math.cos(QA), Math.sin(QA), 0), T = at(Math.cos(QA) - 0.72 * Math.sin(QA), Math.sin(QA) + 0.72 * Math.cos(QA), 0), C = view.project(ctr), back = A.depth < C.depth - 1e-6;
        ring('far', 1); if (back) spot(); vector(v, -0.35, 1.25, vname('**B**', M.dot(v, f.a) > 0)); ring('near', 1); if (!back) spot();
        /* marker point A and the current j there. On the far side they are pale and dashed, behind the ring */
        function spot() {
          var u = Math.hypot(A.x - C.x, A.y - C.y) || 1, ex = (A.x - C.x) / u, ey = (A.y - C.y) / u, al = o.alpha * (back ? 0.6 : 1), len = Math.hypot(T.x - A.x, T.y - A.y), jn = o.org ? '**j**' : op() === 'P' ? '−**j**' : '**j**′';
          var flat = len < 13 * o.ts;
          if (end && flat) { var out = T.depth > A.depth; withAlpha(c, al, function () { U.dirMark(c, A.x, A.y, out ? 'out' : 'in', { r: 7, color: K.polar }); }); if (!o.quiet) U.label(c, jn + (o.small ? (out ? ' (toward)' : ' (away)') : out ? ' (toward you)' : ' (away from you)'), A.x + ex * (o.mk ? 1 : 10) - (o.small && ey < 0 ? 52 : 0), A.y + (ey >= 0 ? (o.mk ? 29 : 34) : -34), { size: o.mk ? 10.5 : o.fs, bold: true, color: K.polar }); }
          else {
            U.arrow(c, A.x, A.y, T.x, T.y, { color: K.polar, width: o.small ? 2.6 : 3.2, dash: back ? [4, 3] : null, alpha: al, label: end ? tag(jn) : null, labelOpt: { size: o.fs } });
            withAlpha(c, al, function () { dot(c, A, o.small ? 4.5 : 5.5, K.polar, back); });
          }
          if (end) U.label(c, o.org ? 'A' : 'A′', A.x + ex * 8 - (o.small && ey < 0 && flat ? 22 : 6), A.y + (ey >= 0 ? 15 : o.small && flat ? -4 : -15), { size: o.fs, bold: true, color: K.polar });
        }
      }
      function top() {
        var v = M.axial(L, f.a), b = 0.62, i;
        function circ(z) { var p = []; for (var j = 0; j < 48; j++) { var t = j * Math.PI / 24; p.push(at(b * Math.cos(t), b * Math.sin(t), z)); } return p; }
        ring('far', 1);
        withAlpha(c, o.alpha, function () {
          U.sortByDepth([
            { depth: view.dir(M.mul(L, f.a))[2] * -0.4, draw: function () { fillPts(c, hull(circ(0).concat([at(0, 0, -0.74)])), '#c9b48f', '#8c7750'); } },
            { depth: 0, draw: function () { fillPts(c, circ(0), '#e8dcc2', '#8c7750'); for (i = 0; i < 6; i += 2) { var p = [at(0, 0, 0)], q0 = phase + i * Math.PI / 3; for (var j = 0; j <= 8; j++) p.push(at(b * Math.cos(q0 + j * Math.PI / 24), b * Math.sin(q0 + j * Math.PI / 24), 0)); fillPts(c, p, 'rgba(140,119,80,.38)'); } } },
            { depth: view.dir(M.mul(L, f.a))[2] * 0.4, draw: function () { c.lineCap = 'round'; seg(c, at(0, 0, 0), at(0, 0, 0.45), '#8c7750', o.small ? 5 : 7); } }
          ]).forEach(function (q) { q.draw(); });
        });
        vector(v, 0.8, 1.32, vname('**S**', M.dot(v, f.a) > 0));
        ring('near', 1);
      }
      function screw() {
        var N = 132, turns = 2.5, r = 0.6, h = 1.15, i, pts = [];
        for (i = 0; i <= N; i++) { var t = 2 * Math.PI * turns * (i / N - 0.5), p = at(r * Math.cos(t), r * Math.sin(t), h * (2 * i / N - 1)); p.near = view.dir(M.mul(L, M.comb(f, Math.cos(t), Math.sin(t), 0)))[2] >= 0; pts.push(p); }
        function strands(near) { c.lineCap = 'round'; for (var a = 0; a < N;) { if (pts[a].near !== near) { a++; continue; } var e = a; while (e < N && pts[e].near === near) e++; path(c, pts.slice(a, e + 1)); if (near) { c.setLineDash([]); c.strokeStyle = '#fff'; c.lineWidth = o.small ? 9 : 11; c.stroke(); c.strokeStyle = SCREW; c.lineWidth = o.small ? 5.5 : 7; } else { c.setLineDash([5, 6]); c.strokeStyle = SCREW; c.lineWidth = 1.8; } c.stroke(); a = e; } c.setLineDash([]); }
        withAlpha(c, o.alpha, function () { strands(false); c.lineCap = 'round'; seg(c, at(0, 0, -1.35), at(0, 0, 1.35), '#a9b4ba', o.small ? 9 : 12); strands(true); });
      }
    }
    function hull(P) {                                            /* convex hull */
      function cr(o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
      function half(Q) { var h = []; Q.forEach(function (p) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); }); h.pop(); return h; }
      var q = P.slice().sort(function (a, b) { return a.x - b.x || a.y - b.y; }); return half(q).concat(half(q.reverse()));
    }

    S.caption('Green: rotations, and arrows set by the sense of a rotation. Red: arrows that show a direction of motion. Thick solid line: near side. Thin dashed line: far side. Dotted line: where a point moves to.');
    S.loop(function (dt) { if (obj() === 'B' || obj() === 'S') phase += 1.1 * dt; }, { stopLabel: 'Stop the rotation', startLabel: 'Start the rotation' });

    main = S.main('▶ Reflect in the mirror', function () { hint = true; go(); });
    tell = nextHint(S, function () {
      if (!hint || k !== 1) return '';
      if (obj() === 'screw') return ax() === 'z' ? 'Next, open “More settings” and change “Orientation” to “Sideways.”' : 'Next, try the buttons under “Try it” below.';
      if (op() === 'M') return obj() === 'B' ? 'Next, change “Object” to “Momentum.”' : 'Next, change “Operation” to “Invert through O.”';
      return obj() === 'p' ? 'Next, change “Object” to “Magnetic field.”' : 'Next, change “Object” to “Screw.”';
    });
    function go(done) { k = 0; S.anim(1900, function (t) { k = t; }, done, { ease: true }); }
    function sync() { main.label(op() === 'M' ? '▶ Reflect in the mirror' : '▶ Invert through point O'); ANG[obj() === 'screw' && ax() === 'z' ? 'screw' : ax()].forEach(function (q, i) { PRE[i].yaw = q[0]; PRE[i].pitch = q[1]; }); }
    function changed() { k = 0; hint = false; sync(); }
    function turned() { changed(); view.home(); }
    function icon(fn) { return U.svg.html(58, 40, fn); }
    S.choice({ id: 'obj', label: 'Object', value: 'B', options: [
      { value: 'p', label: 'Momentum', sub: 'flying particle', icon: icon(function (g) { U.svg.arrow(g, 12, 20, 50, 20, { color: K.polar, width: 4 }); U.svg.el(g, 'circle', { cx: 12, cy: 20, r: 5.5, fill: K.particle }); }) },
      { value: 'B', label: 'Magnetic field', sub: 'circular current', icon: icon(function (g) { var q = { x: 29, y: 25, r: 21, tilt: 28, width: 2.4, head: 11, color: K.rotation }; U.svg.rotArrow(g, Object.assign({ part: 'far' }, q)); U.svg.arrow(g, 29, 33, 29, 3, { color: K.axial, width: 3, head: 9 }); U.svg.rotArrow(g, Object.assign({ part: 'near' }, q)); }) },
      { value: 'S', label: 'Spin', sub: 'spinning top', icon: icon(function (g) { U.svg.el(g, 'polygon', { points: '17,17 41,17 29,37', fill: '#c9b48f', stroke: '#8c7750' }); U.svg.el(g, 'ellipse', { cx: 29, cy: 17, rx: 12, ry: 4, fill: '#e8dcc2', stroke: '#8c7750' }); U.svg.arrow(g, 29, 14, 29, 1, { color: K.axial, width: 3, head: 8 }); }) },
      { value: 'screw', label: 'Screw', sub: 'right or left', icon: icon(function (g) { U.svg.el(g, 'rect', { x: 25.5, y: 2, width: 7, height: 36, rx: 3, fill: '#a9b4ba' }); [9, 19, 29].forEach(function (y) { U.svg.el(g, 'line', { x1: 18, y1: y + 5, x2: 40, y2: y - 3, stroke: SCREW, 'stroke-width': 4, 'stroke-linecap': 'round' }); }); }) }], onChange: turned });
    S.choice({ id: 'op', label: 'Operation', value: 'M', options: [
      { value: 'M', label: 'Reflect in a mirror', sub: 'reflection' }, { value: 'P', label: 'Invert through O', sub: 'space inversion ' + scr('𝒫') }], onChange: changed });
    S.choice({ id: 'axis', label: 'Orientation', value: 'z', options: [
      { value: 'z', label: 'Upright', sub: 'parallel to the mirror' }, { value: 'y', label: 'Sideways', sub: 'perpendicular to the mirror' }], onChange: turned });
    S.slider({ id: 'dist', label: 'Distance from the mirror (point O)', min: 0, max: 1.8, step: 0.1, value: 1.8, format: function (v) { return v < 0.05 ? 'at the center' : v < 1.15 ? 'near' : 'far'; } });
    more = U.el('details', 'more', '<summary>More settings</summary>'); S.controls.axis.el.parentNode.appendChild(more); more.appendChild(S.controls.axis.el); more.appendChild(S.controls.dist.el);
    S.readout(function () {
      tell(); var w = obj(), done = k === 1, q = '?', R = result(), a = M.frame(ax()).a;
      if (w === 'screw') return [{ label: 'Handedness', value: done ? 'right → ' + hand(op()).split('-')[0] : 'right → ?', note: done ? 'right and left are swapped by reflection and by space inversion' : '' }];
      var kind = isAxial() ? 'axial vector' : 'polar vector';
      return [{ label: 'Arrow of the ' + U.html(NAME[w]), value: done ? (same() ? 'same direction' : 'opposite direction') : q, note: dirWord(a) + ' → ' + (done ? dirWord(R) : q) },
        { label: 'Kind of arrow', value: done ? kind : q, note: !done ? '' : isAxial() ? 'set by the sense of a rotation; unchanged by space inversion' : 'shows a direction of motion; reversed by space inversion' }];
    });
    S.button('Undo', function () { k = 0; hint = false; });
    S.reset(function () { k = 0; phase = 0; hint = false; more.open = false; sync(); });
    function prepare(o, p, axis, dist) { S.controls.obj.set(o); S.controls.op.set(p); S.controls.axis.set(axis); S.controls.dist.set(dist); hint = false; more.open = axis !== 'z' || dist < 1.8; view.home(); sync(); }
    S.tries([
      { label: 'Reflect a flying particle in a parallel mirror', look: 'The arrow is parallel to the mirror. Does it change in the same way as the magnetic field?', run: function (done) { prepare('p', 'M', 'z', 1.8); go(done); },
        learned: 'The momentum arrow still points upward in the mirror. In the same mirror, the arrows of a magnetic field and of a spin are reversed, because the sense of rotation is reversed. There are two kinds of arrows, and they change differently on reflection.' },
      { label: 'Center the loop on point O and invert it', look: 'See where point A goes, and which way the current flows there.', run: function (done) { prepare('B', 'P', 'z', 0); go(done); },
        learned: 'Point A moves to A′ on the opposite side, and the current there becomes −<b><i>j</i></b>, in the opposite direction. The current of the original loop also flowed that way at A′. So the loop falls on itself, and neither the sense of rotation nor the magnetic field <b><i>B</i></b> changes.' },
      { label: 'Reflect a right-handed screw', look: 'Compare the slope of the thick lines on the near side, left and right.', run: function (done) { prepare('screw', 'M', 'z', 1.8); go(done); },
        learned: 'A right-handed screw becomes a left-handed screw. However you turn it, a left-handed screw cannot be made to coincide with a right-handed one. The distinction between right and left is a property that is swapped by reflection in a mirror.' }
    ]);
  }

  /* =================================================================
     Scene 2: Does nature tell right from left? (Wu experiment)
     ================================================================= */
  function setupWu(S) {
    var seed = 20, el = [], T = 1, phase = 0, hint = false, tell, N = M.WU.N, cam = U.view3({ yaw: 0, pitch: 20 });
    function broken() { return S.get('law') === 'real'; }
    function pol() { return S.get('pol') / 100; }
    function start(i) { return 0.9 * Math.sqrt(i / N); }                         /* slowly at first, then faster */
    function landed() { var n = 0; while (n < el.length && T >= start(n) + 0.1 - 1e-9) n++; return T >= 1 ? el.length : n; }
    function counts() { var n = landed(), up = 0; for (var i = 0; i < n; i++) if (el[i][2] > 0) up++; return { along: up, against: n - up, n: n }; }   /* J points up (+z) */
    function fire(done, sd) { seed = sd || seed + 1; el = M.electrons(N, M.asym(pol(), broken()), U.rng(seed)); T = 0; S.anim(5200, function (t) { T = t; }, done); }
    function clear() { el = []; T = 1; hint = false; }
    function verdict(q) { var d = q.against - q.along; var none = !broken() || pol() <= 0.02; return Math.abs(d) < 2 * Math.sqrt(q.n) ? (none ? 'no asymmetry seen' : 'asymmetry hidden by random scatter') : none ? 'the difference is random scatter' : d > 0 ? 'more electrons opposite to **J**' : 'more electrons along **J**'; }

    S.canvas({
      aspect: 0.66, narrow: 0.97, minHeight: 299, maxHeight: 460,
      label: function () { var q = counts(); return 'Picture of electrons emitted from cobalt-60 with its spin aligned upward. Along the spin: ' + q.along + ' electrons. Opposite to the spin: ' + q.against + ' electrons.' + (S.get('side') === 'none' ? '' : ' The transformed world is placed beside it.'); },
      draw: function (c, W, H) {
        var side = S.get('side');
        if (side === 'none') panel(c, W / 2 - Math.min(W, 420) / 2, W / 2 + Math.min(W, 420) / 2, H, 'I', W);
        else {
          panel(c, 0, W / 2, H, 'I', W); panel(c, W / 2, W, H, side, W);
          if (side === 'M') { c.fillStyle = 'rgba(120,175,205,.35)'; c.fillRect(W / 2 - 4, 40, 8, H - 80); c.strokeStyle = '#5b8fa8'; c.strokeRect(W / 2 - 4, 40, 8, H - 80); U.label(c, 'Mirror', W / 2, W < 480 ? 17 : 32, { size: 12, bold: true, color: '#3c7088' }); }
          else { U.arrow(c, W / 2 - 15, H / 2, W / 2 + 15, H / 2, { color: K.sub, width: 2.4 }); U.label(c, '𝒫', W / 2, H / 2 - 15, { size: 16, color: K.sub }); }
        }
      }
    });
    function panel(c, x0, x1, H, op, W) {
      var small = W < 480, fs = small ? 11.5 : 14, cx = (x0 + x1) / 2, cy = H / 2 + 2, R = Math.min((x1 - x0) / 2 - (small ? 12 : 26), H / 2 - 88);
      var w = M.world(op, el), up = w.J[2] > 0, q = counts(), P = pol(), rn = Math.max(small ? 13 : 17, R * 0.15), i;
      cam.place(cx, cy, R);
      var unreal = op !== 'I' && broken() && P > 0.02;
      U.label(c, op === 'I' ? (broken() ? 'Real nature' : x1 - x0 < 240 ? 'If parity held' : 'If parity were conserved') : op === 'M' ? 'Mirror world' : 'Inverted world', cx, 15, { size: fs + 1, bold: true, color: op === 'I' ? K.accent : K.ink });
      if (op !== 'I') U.label(c, unreal ? 'not found in nature' : 'happens just the same', cx, 33, { size: fs - 0.5, bold: true, color: unreal ? K.bad : K.good });
      /* the sphere (where electrons are counted) and the circle dividing top and bottom */
      var eq = [], j; for (j = 0; j <= 72; j++) { var t = j * Math.PI / 36; eq.push(cam.project([Math.cos(t), Math.sin(t), 0])); }
      c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.fillStyle = '#f7fafb'; c.fill(); c.strokeStyle = '#b4c0c6'; c.lineWidth = 1.4; c.stroke();
      c.lineWidth = 1.2; eq.slice(0, 72).forEach(function (p, n) { if (p.depth < 0 && n % 2) return; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(eq[n + 1].x, eq[n + 1].y); c.stroke(); }); c.restore();
      /* hits: far side, then near side */
      var n = q.n, r = small ? 1.7 : 2.5, pts = w.dirs.slice(0, n).map(cam.project);
      c.save(); c.fillStyle = K.polar; c.globalAlpha = 0.28; pts.forEach(function (p) { if (p.depth < 0) { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); } }); c.restore();
      c.save(); c.fillStyle = K.polar; c.globalAlpha = 0.8; pts.forEach(function (p) { if (p.depth >= 0) { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); } }); c.restore();
      /* nucleus and spin */
      var lo = { x: cx, y: cy, r: R * (small ? 0.42 : 0.36), tilt: 20, sense: up ? 'ccw' : 'cw', phase: phase, width: small ? 2.6 : 3.6, head: small ? 10 : 14, color: K.rotation, alpha: 0.25 + 0.75 * Math.min(1, P * 1.5) }, len = R * 0.92 * P, s = up ? -1 : 1;
      if (P > 0.02) U.rotArrow(c, Object.assign({ part: 'far' }, lo));
      c.save(); c.beginPath(); c.arc(cx, cy, rn, 0, 2 * Math.PI); c.fillStyle = '#e4edf5'; c.fill(); c.strokeStyle = K.particle; c.lineWidth = 2; c.stroke(); c.restore();
      if (len > rn + 8) U.arrow(c, cx, cy + s * rn, cx, cy + s * len, { color: K.axial, width: small ? 4 : 5.5 });
      U.label(c, '^{60}Co', cx, cy, { size: small ? 9.5 : 11.5, bold: true, color: K.particle, halo: false });
      if (P > 0.02) U.rotArrow(c, Object.assign({ part: 'near' }, lo));
      /* electrons in flight */
      for (i = n; i < el.length && T > start(i); i++) { var u = U.clamp((T - start(i)) / 0.1, 0, 1), a = cam.project(scale(w.dirs[i], 0.16 + 0.84 * Math.max(0, u - 0.22))), b = cam.project(scale(w.dirs[i], 0.16 + 0.84 * u)); seg(c, a, b, 'rgba(176,58,46,.55)', small ? 1.3 : 2); c.fillStyle = K.polar; c.beginPath(); c.arc(b.x, b.y, r + 0.8, 0, 7); c.fill(); }
      if (len > rn + 8) U.label(c, '**J**', cx + (small ? 9 : 12), cy + s * (len - 6), { size: fs + 3, align: 'left', color: K.axial });
      /* bars of the counts, top and bottom */
      var bw = (x1 - x0) - (small ? 24 : 60), max = N * 0.72;
      [[true, cy - R - 24, cy - R - 12], [false, cy + R + 24, cy + R + 5]].forEach(function (z) {
        var same = z[0] === up, v = z[0] ? q.along : q.against, len2 = bw * Math.min(1, v / max);     
        if (op === 'P') v = z[0] ? q.against : q.along, len2 = bw * Math.min(1, v / max);
        c.fillStyle = '#eceff0'; c.fillRect(cx - bw / 2, z[2], bw, 7); c.fillStyle = K.polar; c.fillRect(cx - bw / 2, z[2], len2, 7);
        U.label(c, P > 0.02 ? (same ? 'along **J**: ' : 'opposite to **J**: ') + v : (z[0] ? 'up: ' : 'down: ') + v, cx, z[1], { size: fs, bold: true, color: K.polar });
      });
      var rs = { size: x1 - x0 < 153 ? 10.5 : fs, bold: true, color: K.rotation }, rw = up ? 'counterclockwise' : 'clockwise', rn2 = op === 'I' ? '' : up ? ' (same)' : ' (reversed)';
      if (P <= 0.02) U.label(c, small ? 'random spins' : 'spins in random directions', cx, H - 32, rs);
      else if (small) { U.label(c, rw + rn2, cx, H - 45, rs); U.label(c, 'viewed from above', cx, H - 30, rs); }
      else if (x1 - x0 < 330) { U.label(c, rw + rn2, cx, H - 49, rs); U.label(c, 'viewed from above', cx, H - 32, rs); }
      else U.label(c, rw + ' viewed from above' + rn2, cx, H - 32, rs);
      if (q.n === N) { var vd = verdict(q), m = op === 'I' ? vd : /opposite/.test(vd) ? 'more electrons along **J**' : /along/.test(vd) ? 'more electrons opposite to **J**' : vd; if (small) m = m.replace('more electrons', 'more go').replace('asymmetry hidden by random scatter', x1 - x0 < 165 ? 'lost in random noise' : 'hidden by random scatter').replace('the difference is random', 'just random'); U.label(c, m, cx, H - 13, { size: fs, bold: true, color: K.ink }); }
    }
    S.caption('Green arrow ' + U.html('**J**') + ': nuclear spin (shorter when less aligned). Red dots: where electrons land (pale dots: far side). Schematic, with synthetic data for teaching purposes.<br>The alignment of 67% and the electron speed (60% of the speed of light) are values assumed for this explanation. The upper and lower halves then differ by about 20% of the total. The “about 40%” in the text compares the directions exactly along ' + U.html('**J**') + ' and exactly opposite to it.');
    S.loop(function (dt) { phase += 1.1 * dt; }, { stopLabel: 'Stop the rotation', startLabel: 'Start the rotation' });

    S.main('▶ Let them decay', function () { hint = true; fire(); });
    tell = nextHint(S, function () {
      if (!hint || !el.length) return ''; var side = S.get('side');
      if (!broken()) return 'Next, set “Which nature to test” back to “Real nature.”';
      return side === 'none' ? 'Next, choose “Mirror world” under “Place beside it.”' : side === 'M' ? 'Next, choose “Inverted world” under “Place beside it.”' : 'Next, choose “If parity were conserved” under “Which nature to test.”';
    });
    S.choice({ id: 'law', label: 'Which nature to test', value: 'real', options: [
      { value: 'real', label: 'Real nature' }, { value: 'even', label: 'If parity were conserved', sub: 'an imaginary world' }], onChange: clear });
    S.choice({ id: 'side', label: 'Place beside it', value: 'none', options: [
      { value: 'none', label: 'None' }, { value: 'M', label: 'Mirror world', sub: 'mirror at the side' }, { value: 'P', label: 'Inverted world', sub: 'space inversion ' + scr('𝒫') }] });
    S.slider({ id: 'pol', label: 'Alignment of the spins (polarization <i>P</i>)', min: 0, max: 100, step: 1, value: 67, format: function (v) { return v + '%'; }, onChange: clear });
    S.readout(function () {
      tell(); var q = counts(), side = S.get('side'), P = pol(), on = P > 0.02, rows = [{ label: on ? 'Emitted along <b><i>J</i></b>' : 'Emitted upward', value: q.along + ' electrons' }, { label: on ? 'Emitted opposite to <b><i>J</i></b>' : 'Emitted downward', value: q.against + ' electrons', note: q.n ? q.n + ' in total' : 'no decays yet' }];
      if (side !== 'none') rows.push({ label: side === 'M' ? 'Mirror world' : 'Inverted world', value: broken() && on ? 'not found in nature' : 'happens just the same', note: broken() && on ? 'a world where more electrons are emitted along <b><i>J</i></b>' : 'cannot be told apart from the original experiment' });
      return rows;
    });
    S.reset(function () { seed = 20; clear(); phase = 0; });
    function prepare(law, side, p) { S.controls.law.set(law); S.controls.side.set(side); S.controls.pol.set(p); hint = false; }
    S.tries([
      { label: 'Compare the numbers above and below', look: 'Are equal numbers of electrons emitted on the side of the spin arrow <b><i>J</i></b> and on the opposite side?', run: function (done) { prepare('real', 'none', 67); fire(done, 31); },
        learned: function () { var q = counts(); return q.against + ' electrons were emitted opposite to the spin and ' + q.along + ' along it. More electrons are emitted opposite to the spin. If parity were conserved, the difference would be only random scatter. The difference is ' + (q.against - q.along) + ' electrons, about ' + Math.round(100 * (q.against - q.along) / q.n) + '% of the total. The “about 40%” in the text compares the directions exactly along and exactly opposite to the spin. Counting whole upper and lower halves dilutes the asymmetry to about half.'; } },
      { label: 'Reflect the same experiment in a mirror', look: 'See what happens in the mirror to the sense of rotation of the spin and to the side with more electrons.', run: function (done) { prepare('real', 'M', 67); fire(done, 31); },
        learned: 'In the mirror the spin rotates the other way, and <b><i>J</i></b> points down. There are still more electrons below. So more electrons are emitted along <b><i>J</i></b>, but no such <sup>60</sup>Co exists in nature. Nature does tell right from left.' },
      { label: 'Let the spins point in random directions', look: 'The sample has warmed up, and the alignment of the spins is 0%. Does the asymmetry remain?', run: function (done) { prepare('real', 'none', 0); fire(done, 34); },
        learned: function () { var q = counts(); return q.along + ' electrons went up and ' + q.against + ' went down, so no clear asymmetry is seen. In the real experiment, too, the asymmetry disappeared when the sample warmed up. This is evidence that the asymmetry comes from the direction of the spins.'; } }
    ]);
  }

  /* =================================================================
     Scene 3: particles and antiparticles, time reversed
     ================================================================= */
  function setupCpt(S) {
    var S0 = { anti: false, p: 1, S: -1 }, path0 = [S0], ops = [], T = 1, phase = 0, visited = {}, main, hint = false, tell;
    var LEGS = { P: ['P'], C: ['C'], CP: ['P', 'C'], T: ['T'], CPT: ['P', 'C', 'T'] };
    var SCR = { P: '𝒫', C: '𝒞', T: '𝒯', CP: '𝒞𝒫', CPT: '𝒞𝒫𝒯' }, WHAT = { P: 'only **p** is reversed; **S** stays', C: 'particle → antiparticle; **p**, **S** stay', T: 'both **p** and **S** are reversed' };
    function key(s) { return (s.anti ? 'a' : 'n') + (M.helicity(s) > 0 ? 'R' : 'L'); }
    function name(s) { return (M.helicity(s) > 0 ? 'right-handed' : 'left-handed') + ' ' + (s.anti ? 'ν̄' : 'ν'); }
    function cur() { return path0[path0.length - 1]; }
    function visit(s) { visited[key(s)] = s; }
    visit(S0);
    function leg() { var n = ops.length; if (!n || T >= 1) return null; var i = Math.min(n - 1, Math.floor(T * n)); return { i: i, u: U.ease(U.clamp((T * n - i) * 1.25, 0, 1)) }; }
    function go(done) {
      var s = cur(); ops = LEGS[S.get('op')]; path0 = [s]; ops.forEach(function (o) { path0.push(M.step(path0[path0.length - 1], o)); }); T = 0;
      S.anim(1700 * ops.length, function (t) { T = t; path0.forEach(function (q, i) { if (t >= i / ops.length) visit(q); }); }, done);
    }
    S.canvas({
      aspect: 0.66, narrow: 1.1, minHeight: 339, maxHeight: 460,
      label: function () { var s = cur(); return 'Four cells for left-handed and right-handed neutrinos and antineutrinos. Current state: ' + name(s) + ', ' + (M.seen(s) ? 'exists in nature' : 'not found in nature') + '.'; },
      draw: function (c, W, H) {
        var small = W < 480, fs = small ? 11.5 : 14, top = small ? 40 : 46, bot = 28, gx = small ? 6 : 12, w = (W - 3 * gx) / 2, h = (H - top - bot - gx) / 2, l = leg();
        function cell(s) { var col = M.helicity(s) > 0 ? 1 : 0, row = s.anti ? 1 : 0; return { x: gx + col * (w + gx), y: top + row * (h + gx) }; }
        function mid(s) { var q = cell(s); return { x: q.x + w / 2, y: q.y + (small ? Math.min(h * 0.43, h - 69 - ringR(h)) : h * 0.43) }; }        /* at the narrow width inside a chapter, move up so as not to touch the lines of text */
        U.label(c, 'Left-handed', gx + w / 2, 13, { size: fs + 1, bold: true }); U.label(c, 'Right-handed', gx * 2 + w * 1.5, 13, { size: fs + 1, bold: true });
        U.label(c, small ? '**S** opposite to **p**' : 'spin **S** opposite to the motion **p**', gx + w / 2, top - 13, { size: fs - 0.5, color: K.sub }); U.label(c, small ? '**S** along **p**' : 'spin **S** along the motion **p**', gx * 2 + w * 1.5, top - 13, { size: fs - 0.5, color: K.sub });
        [[false, -1], [false, 1], [true, -1], [true, 1]].forEach(function (q) {
          var s = { anti: q[0], p: 1, S: q[1] }, b = cell(s), kk = key(s), v = visited[kk], ok = M.seen(s), here = !l && key(cur()) === kk, m = mid(s);
          c.save(); c.fillStyle = v ? (ok ? '#f0f8f4' : '#f7f3ef') : '#fafbfb'; c.fillRect(b.x, b.y, w, h); c.lineWidth = here ? 3 : 1.4; c.strokeStyle = here ? K.accent : '#b9c4c9'; if (v && !ok) c.setLineDash([7, 5]); c.strokeRect(b.x, b.y, w, h); c.restore();
          U.label(c, q[0] ? 'Antineutrino ν̄' : 'Neutrino ν', b.x + 8, b.y + 13, { size: fs, bold: true, align: 'left', color: q[0] ? '#8a6000' : K.particle });
          if (v) {
            U.label(c, ok ? '✓ exists' : '✕ not found', m.x, b.y + h - 13, { size: fs, bold: true, color: ok ? K.good : K.bad });
            if (!here && !(l && (key(path0[l.i]) === kk && ops[l.i] === 'T'))) token(c, m.x, m.y, v.p, v.S, v.anti, 0.3, small, h, w);
          } else U.label(c, '?', m.x, m.y + 6, { size: 26, bold: true, color: K.faint });
          if (here) { var tw = q[1] > 0 ? 'clockwise' : 'counterclockwise', ts = { size: !small && W < 640 ? 11.5 : fs - 0.5, bold: true, color: K.rotation }; if (small) { U.label(c, tw, m.x, b.y + h - 42, ts); U.label(c, 'viewed from behind', m.x, b.y + h - 28, ts); } else U.label(c, tw + ' viewed from behind', m.x, b.y + h - 33, ts); }
        });
        var s = cur();
        if (!l) { var m1 = mid(s); token(c, m1.x, m1.y, s.p, s.S, s.anti, 1, small, h, w); }
        else { var a = path0[l.i], b2 = path0[l.i + 1], ma = mid(a), mb = mid(b2); token(c, U.lerp(ma.x, mb.x, l.u), U.lerp(ma.y, mb.y, l.u), U.lerp(a.p, b2.p, l.u), U.lerp(a.S, b2.S, l.u), l.u < 0.5 ? a.anti : b2.anti, 1, small, h, w); }
        var o = l ? ops[l.i] : null;
        U.label(c, l ? SCR[o] + ': ' + WHAT[o] : ops.length ? 'After ' + SCR[S.get('op')] + ': ' + name(s) + (S.get('op') === 'CPT' ? (small ? ' (**p** same, **S** reversed)' : ' (**p** as before, **S** reversed)') : '') : 'Now: ' + name(s) + '. Choose an operation.', W / 2, H - 13, { size: fs, bold: true, color: K.ink });
      }
    });
    function ringR(h) { return Math.min(27, (h - 90) / 2); }                      /* radius of the ring at narrow widths */
    /* a ball that spins while moving. p and Sz are −1 to 1 (values on the way are drawn too) */
    function token(c, x, y, p, Sz, anti, al, small, h, w) {
      var R = small ? ringR(h) : 40, r = small ? Math.min(13, R * 0.55) : 18, len = small ? Math.min(56, w / 2 - 24) : 88, sy = y + R + (small ? 10 : 13), sg = p >= 0 ? 1 : -1, i;
      /* streaks behind = direction of motion */
      if (Math.abs(p) > 0.5) { c.save(); c.strokeStyle = K.polar; c.globalAlpha = 0.35 * al; c.lineWidth = 2; for (i = -1; i <= 1; i++) { var off = ((phase * 14 + (i + 1) * 9) % 26); c.beginPath(); c.moveTo(x - sg * (R * 0.5 + 10 + off), y + i * 8); c.lineTo(x - sg * (R * 0.5 + 22 + off), y + i * 8); c.stroke(); } c.restore(); }
      var lo = { x: x, y: y, r: R, axisAngle: 0, tilt: 28, sense: Sz >= 0 ? 'ccw' : 'cw', phase: phase, width: small ? 2.6 : 3.6, head: small ? 10 : 14, color: K.rotation, alpha: al * Math.max(0.15, Math.abs(Sz)) };
      U.rotArrow(c, Object.assign({ part: 'far' }, lo));
      withAlpha(c, al, function () { dot(c, { x: x, y: y }, r, anti ? K.antiparticle : K.particle, anti); });
      U.label(c, anti ? 'ν̄' : 'ν', x, y, { size: small ? 15 : 19, bold: true, color: anti ? '#8a6000' : '#fff', halo: false });
      if (Math.abs(p) > 0.08) U.arrow(c, x + sg * r, y, x + p * len, y, { color: K.polar, width: small ? 3.4 : 4.4, alpha: al, label: al === 1 ? '**p**' : null, labelOpt: { size: small ? 14 : 17 } });
      U.rotArrow(c, Object.assign({ part: 'near' }, lo));
      if (Math.abs(Sz) > 0.08) U.arrow(c, x - Sz * R, sy, x + Sz * R, sy, { color: K.axial, width: small ? 3.4 : 4.4, alpha: al, label: al === 1 ? '**S**' : null, labelOpt: { size: small ? 14 : 17 } });
    }
    S.caption('Red arrow ' + U.html('**p**') + ': direction of motion. Green arrow ' + U.html('**S**') + ': spin. “Viewed from behind” means looking from behind the ball in its direction of motion. Schematic.');
    S.loop(function (dt) { phase += 1.3 * dt; }, { stopLabel: 'Stop the motion', startLabel: 'Start the motion' });
    var DO = { P: '▶ Apply space inversion', C: '▶ Swap with the antiparticle', CP: '▶ Invert and swap with the antiparticle', T: '▶ Reverse the motion', CPT: '▶ Apply all three' };
    main = S.main(DO.P, function () { hint = true; go(); });
    function sync() { main.label(DO[S.get('op')]); }
    tell = nextHint(S, function () {
      if (!hint || !ops.length) return '';
      return { P: 'Next, choose “Particle ↔ antiparticle” and apply it as well.', C: 'Next, press “Start over” and choose “Both.”', CP: 'Next, press “Start over” and choose “Reverse the motion.”', T: 'Next, choose “All three.”', CPT: 'Next, try the buttons under “Try it” below.' }[S.get('op')];
    });
    S.choice({ id: 'op', label: 'Operation on the current state', value: 'P', options: [
      { value: 'P', label: 'Space inversion', sub: scr('𝒫') }, { value: 'C', label: 'Particle ↔ antiparticle', sub: 'charge conjugation ' + scr('𝒞') }, { value: 'CP', label: 'Both', sub: scr('𝒞𝒫') }, { value: 'T', label: 'Reverse the motion', sub: 'time reversal ' + scr('𝒯') }, { value: 'CPT', label: 'All three', sub: scr('𝒞𝒫𝒯') }], onChange: function () { ops = []; path0 = [cur()]; hint = false; sync(); } });
    S.readout(function () {
      tell(); var l = leg(), s = l ? path0[l.i] : cur();
      return [{ label: 'Current state', value: U.html(name(s)) }, { label: 'In nature', value: M.seen(s) ? 'exists' : 'not found' }, { label: 'Motion and spin', value: M.helicity(s) > 0 ? 'same direction' : 'opposite directions', note: 'helicity <i>h</i> = ' + (M.helicity(s) > 0 ? '+1' : '−1') }];
    });
    function init() { path0 = [S0]; ops = []; T = 1; visited = {}; hint = false; visit(S0); sync(); }
    S.reset(function () { init(); phase = 0; });
    function run(op) { return function (done) { S.controls.op.set(op); init(); go(done); }; }
    S.tries([
      { label: 'Apply space inversion to a left-handed ν', look: 'Only the direction of motion is reversed. Is there such a particle in the cell it moves to?', run: run('P'),
        learned: 'It becomes a right-handed <i>ν</i>, but no such neutrino has been found. Only the left-handed <i>ν</i> appears in the weak interaction.' },
      { label: 'Invert, then swap with the antiparticle', look: 'Space inversion and then charge conjugation are applied to a left-handed ν. Look at the last cell.', run: run('CP'),
        learned: 'It becomes a right-handed antineutrino, which does exist. Either operation alone leads to a particle that is not there, but the two together lead back to one that is.' },
      { label: 'Reverse the motion of a left-handed ν', look: 'The motion of a left-handed ν is reversed. Look at the two arrows and at the cell.', run: run('T'),
        learned: 'The direction of motion and the spin are both reversed, so the relation between the two arrows does not change. Left-handed stays left-handed.' }
    ]);
  }

  EPPUI.boot({
    name: 'parity', title: 'The mirror world and P, C, T', lead: 'Reflect arrows and rotations in a mirror, and find out whether nature tells right from left.',
    links: [{ href: '../ch06_discrete_symmetry.html#sec6-1', label: 'Section 6.1' }, { href: '../ch06_discrete_symmetry.html#sec6-2', label: 'Section 6.2' }, { href: '../ch06_discrete_symmetry.html#sec6-4', label: 'Section 6.4' }],
    scenes: [
      { key: 'mirror', tab: 'Reflect arrows', title: 'What happens to arrows in a mirror?', lead: 'When the object on the left is reflected in the mirror, what do we see on the right? We start with a circular current and the magnetic field <b><i>B</i></b> it produces.', setup: setupMirror },
      { key: 'wu', tab: 'Count electrons', title: 'Does nature tell right from left?', lead: 'Electrons are emitted from cobalt-60 (<sup>60</sup>Co) nuclei whose spins are aligned. We compare the numbers emitted along the spin and opposite to it.', setup: setupWu },
      { key: 'cpt', tab: 'Swap particles', title: 'Where is the neutrino that spins the other way?', lead: 'We apply three operations to a neutrino <i>ν</i> that spins as it moves. Does the resulting particle exist in nature?', setup: setupCpt }
    ]
  });
})();
