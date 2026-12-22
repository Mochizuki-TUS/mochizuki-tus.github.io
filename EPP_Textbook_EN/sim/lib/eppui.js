/* ===================================================================
   eppui.js - screen parts (window.EPPUI) of the simulators for "Introduction to Elementary Particle Physics" (English edition)
   - No external dependencies. Used together with eppsim.css. Styles stay under #qsim.
   - Screen coordinates: x right, y down (as in canvas). 3D coordinates in the "screen frame": X right, Y up, Z toward the viewer.
   - The parts that do not touch the DOM (random numbers, formats, 3D, arrow geometry) also load in Node (for tests).
   ===================================================================  */
(function (root) {
  'use strict';
  var U = {};
  var FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,"Hiragino Kaku Gothic ProN",sans-serif';
  var MFONT = '"STIX Two Text","STIXGeneral","Cambria","Times New Roman",serif';
  var DEG = Math.PI / 180;
  var hasDOM = typeof document !== 'undefined';
  U.font = FONT;

  /* ---------------- colors (shared by the 10 simulators; always pair them with a label, line style, or shape) */
  U.color = {
    ink: '#1a202c', sub: '#4a5568', faint: '#8a95a0', grid: '#dfe5e6', paper: '#ffffff', accent: '#0e6b7b', accentSoft: '#e8f3f5',
    polar: '#c8471d',        /* polar vectors (momentum p, velocity, electric field): vermilion */
    axial: '#1a4f8a',        /* axial vectors (spin S, angular momentum L, magnetic field B): blue */
    rotation: '#00876c',     /* arcs of rotation and loop currents: teal */
    particle: '#1a5276',     /* particle: dark blue (filled) */
    antiparticle: '#c98a00', /* antiparticle: amber (open ring + overbar on the name) */
    strong: '#b2182b', em: '#c98a00', weak: '#553c8b', gravity: '#566573',   /* kinds of force */
    lepton: '#00876c', quark: '#b2182b', boson: '#c98a00', hadron: '#1a5276',/* kinds of particle */
    red: '#d1352b', green: '#2e8b3d', blue: '#2b62c4',                       /* QCD color charges; always add the letter R, G, or B */
    good: '#14684a', bad: '#a04000', ghost: '#b8c0c6'                        /* occurs / does not occur / faint picture of the previous state */
  };
  U.dash = { solid: [], dashed: [7, 4], dotted: [2, 3], dashdot: [9, 3, 2, 3] };

  /* ---------------- small tools */
  U.clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  U.lerp = function (a, b, t) { return a + (b - a) * t; };
  U.ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  U.reduced = function () { try { return !!root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  U.mn = function (s) { return String(s).replace(/-/g, '−'); };
  /* sig significant digits (default 3). Below 1e-3 or from 1e5: 1.23x10^{-8} notation (U.label / U.html set the superscript) */
  U.fmt = function (x, sig) {
    if (!isFinite(x)) throw new Error('A value could not be computed (' + x + ')');
    sig = sig || 3;
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(Number(x.toPrecision(sig)))));
    if (e < -3 || e >= 5) { var m = (x / Math.pow(10, e)).toFixed(sig - 1); return U.mn(m + '×10^{' + e + '}'); }
    return U.mn(Number(x.toPrecision(sig)).toFixed(Math.max(0, sig - 1 - e)));
  };
  /* random numbers (mulberry32). r() is in [0, 1). r.normal(), r.sign() */
  U.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    var r = function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.normal = function () { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); };
    r.sign = function () { return r() < 0.5 ? -1 : 1; };
    return r;
  };
  function finite() { for (var i = 0; i < arguments.length; i++) if (!isFinite(arguments[i]) || arguments[i] === null) throw new Error('A coordinate of the picture is not a number (' + arguments[i] + ')'); }

  /* =================================================================
     Text notation: _{sub} ^{sup} (one character: _x ^x)  *p* italic  **p** bold italic  letter + U+0304: overbar
     Put a backslash before a literal "*", "_", or "^". Lowercase Greek is set in italics (use the micro sign U+00B5 for an upright mu)
     =================================================================  */
  function parse(txt) {
    var out = [], s = String(txt), i = 0, it = false, bd = false, buf = '';
    function flush(lv) { if (buf) out.push({ t: buf, lv: lv || 0, it: it, bd: bd }); buf = ''; }
    while (i < s.length) {
      var ch = s[i];
      if (ch === '\\' && i + 1 < s.length) { buf += s[i + 1]; i += 2; continue; }
      if (ch === '*') { flush(); if (s[i + 1] === '*') { it = !it; bd = it; i += 2; } else { if (!it) bd = false; it = !it; if (!it) bd = false; i++; } continue; }
      if ((ch === '_' || ch === '^') && i + 1 < s.length) {
        flush(); var lv = ch === '_' ? -1 : 1, body;
        if (s[i + 1] === '{') { var j = s.indexOf('}', i); if (j < 0) j = s.length; body = s.slice(i + 2, j); i = j + 1; } else { body = s[i + 1]; i += 2; }
        buf = body; flush(lv); continue;
      }
      buf += ch; i++;
    }
    flush();
    /* Greek letters use the serif face (lowercase italic, uppercase upright) */
    var gr = []; out.forEach(function (g) { if (g.it) { gr.push(g); return; } g.t.split(/((?:[\u03b1-\u03c9][\u0304\u0305]?)+|(?:[\u0391-\u03a9][\u0304\u0305]?)+)/).forEach(function (t, i) { if (t) gr.push(Object.assign({}, g, i % 2 ? { t: t, it: /[\u03b1-\u03c9]/.test(t), ser: true } : { t: t })); }); });
    /* split off letters with an overbar */
    var res = [];
    gr.forEach(function (g) {
      var re = /([\s\S])[\u0304\u0305]/g, m, last = 0;
      while ((m = re.exec(g.t))) {
        if (m.index > last) res.push(Object.assign({}, g, { t: g.t.slice(last, m.index) }));
        res.push(Object.assign({}, g, { t: m[1], bar: true })); last = m.index + m[0].length;
      }
      if (last < g.t.length) res.push(Object.assign({}, g, { t: g.t.slice(last) }));
    });
    return res;
  }
  U.parse = parse;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* the same notation as HTML (labels, readouts, captions) */
  U.html = function (txt) {
    return parse(txt).map(function (g) {
      var h = esc(g.t); if (g.bar) h = '<span class="ovl">' + h + '</span>'; if (g.it) h = '<i>' + h + '</i>'; if (g.bd) h = '<b>' + h + '</b>';
      return g.lv ? (g.lv > 0 ? '<sup>' + h + '</sup>' : '<sub>' + h + '</sub>') : h;
    }).join('');
  };
  /* text without the notation (for aria-label) */
  U.plain = function (txt) { return parse(txt).map(function (g) { return g.bar ? 'anti-' + g.t : g.t; }).join(''); };

  function segFont(g, size, bold) { return (g.it ? 'italic ' : '') + (bold || g.bd ? 'bold ' : '') + (g.lv ? size * 0.72 : 1) * (g.it || g.ser ? 1.08 : 1) * (g.lv ? 1 : size) + 'px ' + (g.it || g.ser ? MFONT : FONT); }
  function measure(c, seg, size, bold) {
    var w = 0, prev = null;
    seg.forEach(function (g) {
      c.font = segFont(g, size, bold); g.w = c.measureText(g.t).width;
      /* a superscript and a subscript in a row are stacked */
      if (prev && prev.lv && g.lv && prev.lv !== g.lv) { g.x = prev.x; w = Math.max(w, g.x + g.w + 0.5); } else { g.x = w; w += g.w + (g.lv ? 0.5 : 0); }
      prev = g;
    });
    return w;
  }
  U.textWidth = function (c, txt, size, bold) { c.save(); var w = measure(c, parse(txt), size || 13, bold); c.restore(); return w; };
  /* canvas text. opt: size 13, color, align 'center'|'left'|'right', bold, halo (white outline, default true),
     box [x0,y0,x1,y1] (keep the text inside; default: the whole canvas; false: do not move). y is the middle of the text. Returns [x0,y0,x1,y1] */
  U.label = function (c, txt, x, y, opt) {
    opt = opt || {}; finite(x, y);
    var size = opt.size || 13, seg = parse(txt), al = opt.align || 'center';
    c.save(); c.setLineDash([]);
    var w = measure(c, seg, size, opt.bold), L = al === 'left' ? x : al === 'right' ? x - w : x - w / 2;
    var up = 0.62, dn = 0.62; seg.forEach(function (g) { if (g.lv > 0) up = 0.95; if (g.lv < 0) dn = 0.85; if (g.bar) up = Math.max(up, 0.8); });
    var box = opt.box === false ? null : opt.box || (c._epp ? [0, 0, c._epp.W, c._epp.H] : null);
    if (box) {
      if (L + w > box[2] - 3) L = box[2] - 3 - w; if (L < box[0] + 3) L = box[0] + 3;
      y = Math.max(box[1] + size * up + 1, Math.min(box[3] - size * dn - 1, y));
    }
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
    var base = y + size * 0.36, col = opt.color || U.color.ink;
    function each(fn) { seg.forEach(function (g) { c.font = segFont(g, size, opt.bold); fn(g, L + g.x, base + (g.lv > 0 ? -size * 0.42 : g.lv < 0 ? size * 0.24 : 0), g.lv ? size * 0.72 : size); }); }
    if (opt.halo !== false) { c.lineWidth = opt.haloWidth || 4; c.strokeStyle = 'rgba(255,255,255,.92)'; each(function (g, gx, gy) { c.strokeText(g.t, gx, gy); }); }
    c.fillStyle = col; c.strokeStyle = col;
    each(function (g, gx, gy, fs) {
      c.fillText(g.t, gx, gy);
      if (g.bar) { var tall = /[A-Zbdfhklt]/.test(g.t) ? 0.86 : 0.66; c.lineWidth = Math.max(1, fs * 0.075); c.beginPath(); c.moveTo(gx + g.w * 0.08, gy - fs * tall); c.lineTo(gx + g.w * 0.95, gy - fs * tall); c.stroke(); }
    });
    c.restore();
    return [L, y - size * up, L + w, y + size * dn];
  };
  /* labels that avoid each other. var lab = U.labeler(c); lab.block(x0,y0,x1,y1) registers an area to avoid; lab.add(txt,x,y,opt) places a label */
  U.labeler = function (c, box) {
    var placed = []; box = box || (c._epp ? [0, 0, c._epp.W, c._epp.H] : [0, 0, 1e4, 1e4]);
    function hit(r) { return placed.some(function (q) { return r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]; }); }
    return {
      rects: placed,
      block: function (x0, y0, x1, y1) { placed.push([Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)]); },
      add: function (txt, x, y, opt) {
        opt = Object.assign({ size: 13 }, opt || {});
        var w = U.textWidth(c, txt, opt.size, opt.bold), h = opt.size * 1.5, al = opt.align || 'center', best = null, i, j, st = opt.size + 4;
        var L0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2;
        var dys = [0, -st, st, -2 * st, 2 * st, -3 * st, 3 * st], dxs = [0, w / 2 + 8, -w / 2 - 8, w + 12, -w - 12];
        for (i = 0; i < dxs.length && !(best && best.ok); i++) for (j = 0; j < dys.length; j++) {
          var L = U.clamp(L0 + dxs[i], box[0] + 3, Math.max(box[0] + 3, box[2] - 3 - w)), yy = U.clamp(y + dys[j], box[1] + h / 2, box[3] - h / 2);
          var r = [L - 2, yy - h / 2, L + w + 2, yy + h / 2], ok = !hit(r);
          if (ok || !best) best = { L: L, y: yy, r: r, ok: ok };
          if (ok) break;
        }
        placed.push(best.r);
        U.label(c, txt, best.L, best.y, Object.assign({}, opt, { align: 'left', box: false }));
        return best;
      }
    };
  };

  /* =================================================================
     Arrows
     =================================================================  */
  function headPts(x, y, ang, len, half) {   /* triangle with its tip at (x,y) */
    var c = Math.cos(ang), s = Math.sin(ang);
    return [[x, y], [x - len * c + half * s, y - len * s - half * c], [x - len * 0.78 * c, y - len * 0.78 * s], [x - len * c - half * s, y - len * s + half * c]];
  }
  function arrowGeom(x0, y0, x1, y1, w, head) {
    finite(x0, y0, x1, y1);
    var L = Math.hypot(x1 - x0, y1 - y0); if (L < 0.5) return null;
    var a = Math.atan2(y1 - y0, x1 - x0), h = Math.min(head || Math.max(9, w * 3.6), L * 0.7);
    return { sx: x1 - h * 0.8 * Math.cos(a), sy: y1 - h * 0.8 * Math.sin(a), tri: headPts(x1, y1, a, h, h * 0.42), ang: a, L: L };
  }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); }
  /* straight arrow. opt: color, width 3, head (length of the head), dash, label, labelAt 'tip' (default)|'mid', labelOpt, alpha */
  U.arrow = function (c, x0, y0, x1, y1, opt) {
    opt = opt || {}; var w = opt.width || 3, g = arrowGeom(x0, y0, x1, y1, w, opt.head); if (!g) return;
    c.save(); c.strokeStyle = c.fillStyle = opt.color || U.color.ink; c.lineWidth = w; c.lineCap = 'butt'; if (opt.alpha != null) c.globalAlpha = opt.alpha;
    c.setLineDash(opt.dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(g.sx, g.sy); c.stroke(); c.setLineDash([]); poly(c, g.tri); c.restore();
    if (opt.label) placeArrowLabel(function (tx, ty, al) { U.label(c, opt.label, tx, ty, Object.assign({ color: opt.color, bold: true, align: al }, opt.labelOpt)); }, x0, y0, x1, y1, g, opt);
  };
  function placeArrowLabel(put, x0, y0, x1, y1, g, opt) {
    var ca = Math.cos(g.ang), sa = Math.sin(g.ang), sz = (opt.labelOpt && opt.labelOpt.size) || 13;
    if (opt.labelAt === 'mid') { var nx = sa, ny = -ca; if (ny > 0.01 || (Math.abs(ny) <= 0.01 && nx < 0)) { nx = -nx; ny = -ny; } put((x0 + x1) / 2 + nx * (sz * 0.95), (y0 + y1) / 2 + ny * (sz * 0.95), nx > 0.35 ? 'left' : nx < -0.35 ? 'right' : 'center'); }
    else put(x1 + ca * 8, y1 + sa * (sz * 0.95), ca > 0.35 ? 'left' : ca < -0.35 ? 'right' : 'center');
  }

  /* ---- arrow of rotation (arc or ring) ----
     Direction: take the axis a as the right thumb; sense '+' (or 'ccw') is the direction of the other four fingers
     = "counterclockwise as seen looking down from the tip of the axis". sense '-' (or 'cw') is the opposite.
     Near half = thick solid line, far half = thin dashed line. Two heads in front, one behind (with phase, six heads flow along the ring).
     Two ways to specify:
       flat picture  {x, y, r (px), tilt (angle looking down, default 22 deg; negative = looking up), axisAngle (screen direction of the axis, default 90 deg = up), sense}
       3D picture    {view, center:[x,y,z], axis:[x,y,z], r (3D length), sense} */
  function senseOf(s) { if (s == null || s === '+' || s === 'ccw' || s === 1) return 1; if (s === '-' || s === 'cw' || s === -1) return -1; throw new Error('sense must be "ccw" or "cw" (or "+" or "-")'); }
  function resolveLoop(o) {
    if (o.view) {
      var q = o.view.project(o.center || [0, 0, 0]), a = o.view.dir(o.axis || [0, 0, 1]), n = Math.hypot(a[0], a[1], a[2]);
      return { x: q.x, y: q.y, r: o.r * o.view.scale, a: [a[0] / n, a[1] / n, a[2] / n], s: senseOf(o.sense) };
    }
    var T = (o.tilt == null ? 22 : o.tilt) * DEG, A = (o.axisAngle == null ? 90 : o.axisAngle) * DEG;
    return { x: o.x, y: o.y, r: o.r, a: [Math.cos(A) * Math.cos(T), Math.sin(A) * Math.cos(T), Math.sin(T)], s: senseOf(o.sense) };
  }
  /* geometry of the ring (shared by canvas, SVG, and tests). {far:[[x,y]...], near:[...], heads:[{x,y,ang,near,k}], front:[x,y], faceOn} */
  U.loopGeom = function (o) {
    var g = resolveLoop(o); finite(g.x, g.y, g.r);
    var a = g.a, u = [-a[2] * a[0], -a[2] * a[1], 1 - a[2] * a[2]], n = Math.hypot(u[0], u[1], u[2]);
    if (n < 1e-6) { u = [0, -1, 0]; n = 1; }
    u = [u[0] / n, u[1] / n, u[2] / n];
    var v = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];   /* v = a x u */
    var faceOn = u[2] < 0.12, edgeOn = Math.abs(a[2]) < 0.06;
    function P(t) { return [g.x + g.r * (u[0] * Math.cos(t) + v[0] * Math.sin(t)), g.y - g.r * (u[1] * Math.cos(t) + v[1] * Math.sin(t))]; }
    function T(t) { return [g.s * (-u[0] * Math.sin(t) + v[0] * Math.cos(t)), -g.s * (-u[1] * Math.sin(t) + v[1] * Math.cos(t))]; }   /* direction of travel (screen) */
    function run(t0, t1) { var p = [], N = 72; for (var i = 0; i <= N; i++) p.push(P(t0 + (t1 - t0) * i / N)); return p; }
    var H = Math.PI / 2, list, heads;
    if (o.phase != null) { list = []; for (var k = 0; k < 6; k++) list.push(g.s * o.phase + k * Math.PI / 3); }
    else list = faceOn ? [0, H, 2 * H, 3 * H] : [-40 * DEG, 40 * DEG, Math.PI];
    heads = list.map(function (t) { var p = P(t), d = T(t), near = faceOn || Math.cos(t) > 0.02; return { x: p[0], y: p[1], ang: Math.atan2(d[1], d[0]), k: Math.max(0.62, Math.min(1, Math.hypot(d[0], d[1]))), near: near }; });
    if (edgeOn) heads = heads.filter(function (h) { return h.near && h.k > 0.7; });
    return { near: faceOn ? run(-Math.PI, Math.PI) : run(-H, H), far: faceOn || edgeOn ? [] : run(H, 3 * H), heads: heads, front: P(0), faceOn: faceOn, edgeOn: edgeOn, r: g.r, x: g.x, y: g.y, a: a, s: g.s };
  };
  function loopStyle(o) { var w = o.width || 4; return { w: w, far: Math.max(1.4, w * 0.45), h: o.head || Math.max(15, w * 4.4), col: o.color || U.color.rotation }; }
  /* place of the label: outside the near arc (below the ring when the near side faces left or right) */
  function loopLabelAt(g, o, st) {
    var gap = o.labelGap || st.h * 0.5 + 12, dx = g.front[0] - g.x, dy = g.front[1] - g.y;
    if (Math.abs(dx) > Math.abs(dy)) { var low = -1e9; g.near.concat(g.far).forEach(function (p) { low = Math.max(low, p[1]); }); return [g.x, low + gap]; }
    return [g.front[0], g.front[1] + (dy >= -1 ? 1 : -1) * gap];
  }
  function headAt(h, st) { var L = h.near ? st.h * h.k : st.h * 0.66 * h.k, d = L * 0.45; return headPts(h.x + d * Math.cos(h.ang), h.y + d * Math.sin(h.ang), h.ang, L, L * (h.near ? 0.54 : 0.5)); }
  /* more of opt: color, width 4, head, label (on the near side), labelGap (px from arc to label), labelOpt, part 'all' (default)|'far'|'near', phase (radians; increases along the sense).
     To wrap the ring around an object, draw part:'far', then the object, then part:'near'  */
  U.rotArrow = function (c, o) {
    var g = U.loopGeom(o), st = loopStyle(o), part = o.part || 'all';
    c.save(); c.strokeStyle = c.fillStyle = st.col; c.lineCap = 'round'; c.lineJoin = 'round'; if (o.alpha != null) c.globalAlpha = o.alpha;
    function line(p) { if (!p.length) return; c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); }
    if (part !== 'near') { c.lineWidth = st.far; c.setLineDash([5, 5]); line(g.far); c.setLineDash([]); g.heads.forEach(function (h) { if (!h.near) poly(c, headAt(h, st)); }); }
    if (part !== 'far') {
      c.lineWidth = st.w; line(g.near);
      g.heads.forEach(function (h) { if (!h.near) return; var t = headAt(h, st); c.save(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2.5; c.beginPath(); t.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); c.restore(); poly(c, t); });
    }
    c.restore();
    if (o.label && part !== 'far') { var lp = loopLabelAt(g, o, st); U.label(c, o.label, lp[0], lp[1], Object.assign({ color: st.col, bold: true }, o.labelOpt)); }
    return g;
  };
  /* axial vector (spin, magnetic field, angular momentum) together with the rotation that defines it (right-hand rule).
     flat {x,y,len (px),r,tilt,angle (screen direction of the vector, default 90 deg = up)} / 3D {view,center,vec:[x,y,z],r}.
     color (vector), loopColor, label (name of the vector), loopLabel, phase, part, width; along the line of sight it becomes a dot or a cross. loopAt (place of the ring: 0 = foot, 1 = tip; default 0.42) */
  U.axial = function (c, o) {
    var base, tip, k = o.loopAt == null ? 0.42 : o.loopAt, lo;
    if (o.view) {
      var C = o.center || [0, 0, 0], V = o.vec; base = o.view.project(C); tip = o.view.project([C[0] + V[0], C[1] + V[1], C[2] + V[2]]);
      lo = { view: o.view, center: [C[0] + k * V[0], C[1] + k * V[1], C[2] + k * V[2]], axis: V, r: o.r };
    } else {
      var A = (o.angle == null ? 90 : o.angle) * DEG, ct = Math.cos((o.tilt == null ? 22 : o.tilt) * DEG);
      base = { x: o.x, y: o.y }; tip = { x: o.x + o.len * ct * Math.cos(A), y: o.y - o.len * ct * Math.sin(A) };
      lo = { x: U.lerp(base.x, tip.x, k), y: U.lerp(base.y, tip.y, k), r: o.r, tilt: o.tilt, axisAngle: o.angle == null ? 90 : o.angle };
    }
    lo.color = o.loopColor; lo.phase = o.phase; lo.width = o.loopWidth || 3.5; lo.alpha = o.alpha; lo.sense = '+';
    var p = o.part || 'all';
    if (p !== 'near') U.rotArrow(c, Object.assign({}, lo, { part: 'far' }));
    if (p !== 'far') {
      /* when the arrow points along the line of sight and shrinks to a point: dot (toward you) or cross (away from you) */
      var toward = o.view ? tip.depth > base.depth : (o.tilt == null ? 22 : o.tilt) > 0;
      if (Math.hypot(tip.x - base.x, tip.y - base.y) < 22) { U.dirMark(c, tip.x, tip.y, toward ? 'out' : 'in', { r: 11, color: o.color }); if (o.label) U.label(c, o.label + (toward ? ' (toward you)' : ' (away from you)'), tip.x, tip.y + 26, Object.assign({ bold: true, color: o.color || U.color.axial }, o.labelOpt)); }
      else U.arrow(c, base.x, base.y, tip.x, tip.y, { color: o.color || U.color.axial, width: o.width || 5, label: o.label, alpha: o.alpha, labelOpt: o.labelOpt }); var g = U.rotArrow(c, Object.assign({}, lo, { part: 'near' })); if (o.loopLabel) loopSide(g); }
    function loopSide(g) {   /* the label of the ring goes on the side away from the vector (right of the ring for a vertical vector, below for a horizontal one) */
      var vert = Math.abs(tip.y - base.y) >= Math.abs(tip.x - base.x), R = -1e9, L = -1e9; g.near.concat(g.far).forEach(function (p) { R = Math.max(R, p[0]); L = Math.max(L, p[1]); });
      U.label(c, o.loopLabel, vert ? R + 12 : g.x, vert ? g.y : L + 16, Object.assign({ align: vert ? 'left' : 'center', bold: true, color: lo.color || U.color.rotation }, o.labelOpt));
    }
  };

  /* mark for an arrow perpendicular to the page: 'out' = toward you (dot: tip of the arrow), 'in' = away from you (cross: feathers). For magnetic fields or spins seen from above */
  U.dirMark = function (c, x, y, way, opt) {
    opt = opt || {}; finite(x, y); var r = opt.r || 9, col = opt.color || U.color.axial, k = r * 0.68;
    c.save(); c.setLineDash([]); c.lineWidth = opt.width || Math.max(1.6, r * 0.22); c.strokeStyle = c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.save(); c.fillStyle = '#fff'; c.fill(); c.restore(); c.stroke();
    if (way === 'out') { c.beginPath(); c.arc(x, y, r * 0.32, 0, 2 * Math.PI); c.fill(); } else { c.beginPath(); c.moveTo(x - k, y - k); c.lineTo(x + k, y + k); c.moveTo(x + k, y - k); c.lineTo(x - k, y + k); c.stroke(); }
    c.restore(); if (opt.label) U.label(c, opt.label, x + r + 6, y, Object.assign({ align: 'left', bold: true, color: col }, opt.labelOpt));
  };

  /* =================================================================
     3D (orthographic). Right-handed coordinates [x, y, z]. At yaw = pitch = 0, x points to the viewer, y right, z up.
     Positive pitch looks down from above. Drag right -> yaw increases -> near points move right. Drag down -> pitch increases -> near points move down.
     =================================================================  */
  U.view3 = function (o) {
    o = o || {};
    var home = { yaw: o.yaw == null ? -30 : o.yaw, pitch: o.pitch == null ? 20 : o.pitch };
    var v = {
      yaw: home.yaw, pitch: home.pitch, scale: o.scale || 100, cx: o.cx || 0, cy: o.cy || 0, limit: o.limit || 89, gain: 0.5,
      /* vector -> screen frame [X right, Y up, Z toward the viewer] */
      dir: function (p) {
        var cy = Math.cos(v.yaw * DEG), sy = Math.sin(v.yaw * DEG), cp = Math.cos(v.pitch * DEG), sp = Math.sin(v.pitch * DEG);
        var X = cy * p[1] + sy * p[0], Z = -sy * p[1] + cy * p[0], Y = p[2];
        return [X, cp * Y - sp * Z, sp * Y + cp * Z];
      },
      project: function (p) { var d = v.dir(p); return { x: v.cx + v.scale * d[0], y: v.cy - v.scale * d[1], depth: d[2] }; },
      place: function (cx, cy, scale) { v.cx = cx; v.cy = cy; v.scale = scale; return v; },
      drag: function (dx, dy) { v.set(v.yaw + v.gain * dx, v.pitch + v.gain * dy); },
      set: function (yaw, pitch) { v.yaw = ((yaw + 180) % 360 + 360) % 360 - 180; v.pitch = U.clamp(pitch, -v.limit, v.limit); return v; },
      home: function () { return v.set(home.yaw, home.pitch); },
      fromAbove: function () { return v.pitch >= 0; }
    };
    return v;
  };
  /* new array sorted from far to near. key(item) returns the depth (larger = nearer); default: item.depth */
  U.sortByDepth = function (items, key) { key = key || function (q) { return q.depth; }; return items.map(function (q, i) { return [key(q), i, q]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (q) { return q[2]; }); };

  root.EPPUI = U;
  if (typeof module === 'object' && module.exports) module.exports = U;
  if (!hasDOM) return;

  /* =================================================================
     canvas
     ================================================================= */
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  U.el = el;
  /* redraw a canvas to match its own displayed width and devicePixelRatio. draw(c, W, H) uses CSS px.
     opt: aspect 0.6 (height/width), narrow 0.95 (below 560 px), minHeight 220, maxHeight 460. Returns {redraw(), W, H, cv}
     Nothing is drawn while hidden (width 0). It redraws when the width changes (without rAF) */
  U.fit = function (cv, draw, opt) {
    opt = opt || {};
    var api = { cv: cv, W: 0, H: 0, redraw: redraw }, lastW = -1;
    function redraw() {
      var w = Math.floor(cv.getBoundingClientRect().width); if (w < 40) return false;
      var a = w < 560 ? (opt.narrow || 0.95) : (opt.aspect || 0.6);
      var h = Math.round(Math.max(opt.minHeight || 220, Math.min(opt.maxHeight || 460, w * a)));
      var d = Math.min(3, window.devicePixelRatio || 1), pw = Math.round(w * d), ph = Math.round(h * d);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
      if (cv.style.height !== h + 'px') cv.style.height = h + 'px';
      var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.globalAlpha = 1; c.setLineDash([]);
      c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c._epp = { W: w, H: h }; api.W = w; api.H = h; lastW = w;
      draw(c, w, h); return true;
    }
    if (window.ResizeObserver) new ResizeObserver(function () { var w = Math.floor(cv.getBoundingClientRect().width); if (w >= 40 && w !== lastW) redraw(); }).observe(cv);
    return api;
  };
  /* ---- graph with axes. var ax = U.axes(c, {box:[x0,y0,x1,y1], x:[lo,hi], y:[lo,hi], xlabel, ylabel, xlog, ylog, xticks, yticks, grid})
     ax.X(v), ax.Y(v), ax.line(xs, ys, {color,width,dash}), ax.bars(edges, counts, {color}), ax.point(x,y,{color,r,open}), ax.vline(x,{...}), ax.hline(y,{...}) */
  function ticksOf(lo, hi, log, n) {
    var t = [], i;
    if (log) { for (i = Math.ceil(Math.log10(lo) - 1e-9); i <= Math.log10(hi) + 1e-9; i++) t.push(Math.pow(10, i)); var step = Math.ceil(t.length / n); return t.filter(function (v, k) { return k % step === 0; }); }
    var raw = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / p, s = (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p;
    for (i = Math.ceil(lo / s - 1e-9); i * s <= hi + 1e-9 * s; i++) t.push(i * s); return t;
  }
  function tickText(v, log, all) { if (log) { var e = Math.round(Math.log10(v)); return e >= -2 && e <= 3 ? U.mn(String(Number(v.toPrecision(3)))) : '10^{' + U.mn(e) + '}'; } var d = 0; all.forEach(function (u) { var s = String(Number(u.toPrecision(6))), k = s.indexOf('.'); if (k >= 0) d = Math.max(d, s.length - k - 1); }); return U.mn(v.toFixed(Math.min(6, d))); }
  U.axes = function (c, o) {
    var b = o.box, xl = o.x, yl = o.y, fx = function (v) { return o.xlog ? Math.log10(v) : v; }, fy = function (v) { return o.ylog ? Math.log10(v) : v; };
    finite(b[0], b[1], b[2], b[3], fx(xl[0]), fx(xl[1]), fy(yl[0]), fy(yl[1]));
    var ax = { box: b, X: function (v) { return b[0] + (fx(v) - fx(xl[0])) / (fx(xl[1]) - fx(xl[0])) * (b[2] - b[0]); }, Y: function (v) { return b[3] - (fy(v) - fy(yl[0])) / (fy(yl[1]) - fy(yl[0])) * (b[3] - b[1]); } };
    var xt = o.xticks || ticksOf(xl[0], xl[1], o.xlog, (b[2] - b[0]) < 300 ? 4 : 6), yt = o.yticks || ticksOf(yl[0], yl[1], o.ylog, (b[3] - b[1]) < 160 ? 3 : 5);
    c.save(); c.setLineDash([]); c.lineWidth = 1;
    if (o.grid !== false) { c.strokeStyle = U.color.grid; c.beginPath(); xt.forEach(function (v) { c.moveTo(ax.X(v), b[1]); c.lineTo(ax.X(v), b[3]); }); yt.forEach(function (v) { c.moveTo(b[0], ax.Y(v)); c.lineTo(b[2], ax.Y(v)); }); c.stroke(); }
    c.strokeStyle = U.color.sub; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0], b[3]); c.lineTo(b[2], b[3]); c.stroke(); c.restore();
    xt.forEach(function (v) { U.label(c, tickText(v, o.xlog, xt), ax.X(v), b[3] + 11, { size: 11, color: U.color.sub }); });
    var lw = 0; yt.forEach(function (v) { var s = tickText(v, o.ylog, yt); lw = Math.max(lw, U.textWidth(c, s, 11)); U.label(c, s, b[0] - 6, ax.Y(v), { size: 11, align: 'right', color: U.color.sub }); });
    if (o.xlabel) U.label(c, o.xlabel, (b[0] + b[2]) / 2, b[3] + 28, { size: 12, color: U.color.ink });
    if (o.ylabel) U.label(c, o.ylabel, Math.max(3, b[0] - lw - 6), b[1] - 13, { size: 12, align: 'left', color: U.color.ink });   /* the name of the vertical axis is written horizontally at the upper left */
    function clip(fn) { c.save(); c.beginPath(); c.rect(b[0], b[1] - 1, b[2] - b[0] + 1, b[3] - b[1] + 2); c.clip(); fn(); c.restore(); }
    ax.line = function (xs, ys, s) { s = s || {}; clip(function () { c.strokeStyle = s.color || U.color.accent; c.lineWidth = s.width || 2.4; c.setLineDash(s.dash || []); c.lineJoin = 'round'; c.beginPath(); var pen = false; xs.forEach(function (x, i) { if (ys[i] === null) { pen = false; return; } var px = ax.X(x), py = ax.Y(ys[i]); finite(px, py); if (pen) c.lineTo(px, py); else c.moveTo(px, py); pen = true; }); c.stroke(); }); };
    ax.bars = function (e, n, s) { s = s || {}; clip(function () { c.fillStyle = s.color || U.color.accent; if (s.alpha != null) c.globalAlpha = s.alpha; n.forEach(function (v, i) { finite(v); var x0 = ax.X(e[i]), x1 = ax.X(e[i + 1]), y = ax.Y(v); c.fillRect(x0 + 0.5, y, Math.max(1, x1 - x0 - 1), b[3] - y); }); }); };
    ax.point = function (x, y, s) { s = s || {}; var px = ax.X(x), py = ax.Y(y); finite(px, py); c.save(); c.beginPath(); c.arc(px, py, s.r || 5, 0, 7); c.fillStyle = s.open ? '#fff' : (s.color || U.color.accent); c.fill(); c.lineWidth = 2; c.strokeStyle = s.open ? (s.color || U.color.accent) : '#fff'; c.stroke(); c.restore(); };
    ax.vline = function (x, s) { s = s || {}; var px = ax.X(x); c.save(); c.strokeStyle = s.color || U.color.sub; c.lineWidth = s.width || 1.5; c.setLineDash(s.dash || U.dash.dashed); c.beginPath(); c.moveTo(px, b[1]); c.lineTo(px, b[3]); c.stroke(); c.restore(); if (s.label) U.label(c, s.label, px + 5, b[1] + 8, { size: 12, align: 'left', color: s.color }); };
    ax.hline = function (y, s) { s = s || {}; var py = ax.Y(y); c.save(); c.strokeStyle = s.color || U.color.sub; c.lineWidth = s.width || 1.5; c.setLineDash(s.dash || U.dash.dashed); c.beginPath(); c.moveTo(b[0], py); c.lineTo(b[2], py); c.stroke(); c.restore(); if (s.label) U.label(c, s.label, b[2] - 4, py - 9, { size: 12, align: 'right', color: s.color }); };
    return ax;
  };

  /* =================================================================
     SVG versions (same geometry). parent is an svg or g element
     =================================================================  */
  var NS = 'http://www.w3.org/2000/svg', V = U.svg = {};
  V.el = function (parent, tag, attrs, text) { var e = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  function ptsStr(p) { return p.map(function (q) { return q[0].toFixed(2) + ',' + q[1].toFixed(2); }).join(' '); }
  V.label = function (parent, txt, x, y, opt) {
    opt = opt || {}; var size = opt.size || 13, al = { left: 'start', right: 'end' }[opt.align] || 'middle';
    var t = V.el(parent, 'text', { x: x, y: y + size * 0.36, 'font-size': size, 'font-family': FONT, 'text-anchor': al, fill: opt.color || U.color.ink, 'font-weight': opt.bold ? 700 : 400 });
    if (opt.halo !== false) { t.setAttribute('stroke', '#fff'); t.setAttribute('stroke-width', 3.5); t.setAttribute('stroke-linejoin', 'round'); t.setAttribute('paint-order', 'stroke'); }
    var shift = 0; parse(txt).forEach(function (g) { var want = g.lv > 0 ? -size * 0.42 : g.lv < 0 ? size * 0.24 : 0, a = { dy: (want - shift).toFixed(2) }; shift = want; if (g.lv) a['font-size'] = size * 0.72; if (g.it) a['font-style'] = 'italic'; if (g.it || g.ser) a['font-family'] = MFONT; if (g.bd) a['font-weight'] = 700; if (g.bar) a['text-decoration'] = 'overline'; V.el(t, 'tspan', a, g.t); });
    return t;
  };
  V.arrow = function (parent, x0, y0, x1, y1, opt) {
    opt = opt || {}; var w = opt.width || 3, g = arrowGeom(x0, y0, x1, y1, w, opt.head); if (!g) return null; var col = opt.color || U.color.ink, G = V.el(parent, 'g', opt.alpha != null ? { opacity: opt.alpha } : {});
    V.el(G, 'line', { x1: x0, y1: y0, x2: g.sx, y2: g.sy, stroke: col, 'stroke-width': w, 'stroke-dasharray': (opt.dash || []).join(' ') || 'none' }); V.el(G, 'polygon', { points: ptsStr(g.tri), fill: col });
    if (opt.label) placeArrowLabel(function (tx, ty, al) { V.label(G, opt.label, tx, ty, Object.assign({ color: col, bold: true, align: al }, opt.labelOpt)); }, x0, y0, x1, y1, g, opt);
    return G;
  };
  V.rotArrow = function (parent, o) {
    var g = U.loopGeom(o), st = loopStyle(o), part = o.part || 'all', G = V.el(parent, 'g', {});
    if (part !== 'near') { if (g.far.length) V.el(G, 'polyline', { points: ptsStr(g.far), fill: 'none', stroke: st.col, 'stroke-width': st.far, 'stroke-dasharray': '5 5' }); g.heads.forEach(function (h) { if (!h.near) V.el(G, 'polygon', { points: ptsStr(headAt(h, st)), fill: st.col }); }); }
    if (part !== 'far') { V.el(G, 'polyline', { points: ptsStr(g.near), fill: 'none', stroke: st.col, 'stroke-width': st.w, 'stroke-linecap': 'round' }); g.heads.forEach(function (h) { if (h.near) V.el(G, 'polygon', { points: ptsStr(headAt(h, st)), fill: st.col, stroke: '#fff', 'stroke-width': 1.2 }); }); if (o.label) { var lp = loopLabelAt(g, o, st); V.label(G, o.label, lp[0], lp[1], Object.assign({ color: st.col, bold: true }, o.labelOpt)); } }
    return G;
  };
  /* small SVG strings, for example for button icons: U.svg.html(64, 34, function (g) { U.svg.arrow(g, ...); }) */
  V.html = function (w, h, fn) { var s = V.el(null, 'svg', { viewBox: '0 0 ' + w + ' ' + h, width: w, height: h, focusable: 'false', 'aria-hidden': 'true' }); fn(s); return s.outerHTML; };

  /* =================================================================
     Starting the page
     =================================================================  */
  var lastPosted = 0, uidN = 0;
  function uid(p) { uidN++; return 'epp-' + p + '-' + uidN; }
  function postHeight(force) {
    if (window.parent === window) return;
    var h = Math.ceil(document.documentElement.getBoundingClientRect().height) + 2;
    if (force !== true && h === lastPosted) return;
    lastPosted = h; try { window.parent.postMessage({ qsim: 'height', height: h }, '*'); } catch (e) { /* the parent may ignore this */ }
  }
  U.postHeight = postHeight;
  function later() { setTimeout(postHeight, 0); setTimeout(postHeight, 120); }

  function makeScene(def, sec, app) {
    var ctl = {}, inits = [], drawFns = [], readFn = null, resetFn = null, tries = null, player = null, loops = [], mains = null, nSlider = 0, failed = false, shown = false, ratio = 1, view = null, quiet = false;
    var S = { key: def.key, root: sec, controls: ctl };
    var body = el('div', 'scene-body'), stage = el('div', 'scene-stage'), side = el('div', 'scene-side'), foot = el('div', 'stage-foot'), box = el('div', 'scene-ctl');
    var slotMain = el('div', 'slot-main'), slotCtl = el('div', 'slot-ctl'), slotRead = el('div', 'slot-read'), slotSub = el('div', 'btnrow slot-sub'), slotTry = el('div'), msg = el('p', 'msg warn'), live = el('div', 'sr-only');
    live.setAttribute('aria-live', 'polite'); msg.hidden = true; msg.setAttribute('role', 'alert'); slotRead.classList.add('easy-read'); slotRead.setAttribute('aria-hidden', 'true');
    [slotMain, slotCtl, msg, slotRead, live, slotSub].forEach(function (x) { box.appendChild(x); });
    side.appendChild(box); stage.appendChild(foot); body.appendChild(stage); body.appendChild(side);
    /* add the frames around the "materials" and "calculation" parts written in the HTML */
    var h = el('h2', 'scene-title', def.title), first = sec.firstChild; sec.insertBefore(h, first);
    if (def.lead) sec.insertBefore(el('p', 'scene-lead', def.lead), first);
    sec.insertBefore(body, first); sec.insertBefore(slotTry, first);
    var mt = sec.querySelector('[data-part="matter"]'), ca = sec.querySelector('[data-part="calc"]');
    if (mt) { mt.classList.add('matter'); mt.insertBefore(el('h3', '', 'In materials terms'), mt.firstChild); }
    if (ca) { var de = el('details', 'calc'), su = el('summary', '', 'Calculation behind this picture (equations and sources of values)'); ca.parentNode.insertBefore(de, ca); de.appendChild(su); de.appendChild(ca); de.addEventListener('toggle', later); }
    if (!mt || !ca) console.warn('EPPUI: scene ' + def.key + ' has no data-part="matter" or "calc"');

    function fail(e) {
      failed = true; if (player) { player.kill(); player = null; } syncMain(); loops.forEach(function (l) { l.sync(); });
      msg.innerHTML = 'The simulator stopped because a value could not be computed. Press “Start over” or move the slider back.'; msg.hidden = false; console.error('EPPUI ' + def.key + ': ' + (e && e.stack || e)); later();
    }
    function guard(fn) { try { return fn(); } catch (e) { fail(e); } }
    function syncMain() { if (mains) { var b = !!player && !player.keep; mains.setAttribute('aria-disabled', b ? 'true' : 'false'); mains.classList.toggle('is-busy', b); } }
    S.draw = function () { if (shown && !failed) guard(function () { drawFns.forEach(function (f) { f(); }); }); };
    S.refresh = function () {
      if (failed) return;
      if (readFn) guard(function () {
        var rows = readFn() || []; if (rows.length > 3) console.warn('EPPUI: up to 3 readouts (' + def.key + ')');
        slotRead.innerHTML = rows.slice(0, 3).map(function (r) { return '<div class="er"><span class="er-l">' + r.label + '</span><span class="er-v">' + r.value + '</span>' + (r.note ? '<span class="er-n">' + r.note + '</span>' : '') + '</div>'; }).join('');
        if (!player && shown) { var t = rows.slice(0, 3).map(function (r) { return r.label + ' ' + r.value + (r.note ? ' (' + r.note + ')' : ''); }).join('. '); if (live.innerHTML !== t) live.innerHTML = t; }   /* not read aloud during playback; once at the end */
      });
      S.draw();
      if (shown) later();
    };
    /* user action: finish any playback -> hide "What you found" -> fn -> redraw */
    function operate(fn) { S.stop(); if (tries) tries.clear(); failed = false; msg.hidden = true; guard(fn); S.refresh(); }
    S.operate = operate;

    /* ---- picture ---- */
    S.canvas = function (o) {
      var cv = el('canvas'); cv.setAttribute('role', 'img'); stage.insertBefore(cv, foot);
      var f = U.fit(cv, function (c, W, H) { if (failed) return; guard(function () { o.draw(c, W, H); cv.setAttribute('aria-label', U.plain((typeof o.label === 'function' ? o.label() : o.label || U.plain(def.title)) + (view ? '. Use the arrow keys to turn it' : ''))); }); }, o);
      drawFns.push(f.redraw); S.cv = cv; return f;
    };
    /* SVG picture. o: {viewBox:[W,H], narrow:[W,H] (below 560 px), draw(svg, W, H), label} */
    S.svg = function (o) {
      var sv = V.el(null, 'svg', { role: 'img' }), lastN = null; stage.insertBefore(sv, foot);
      function redraw() { var w = stage.clientWidth; if (w < 40) return; lastN = w < 560; var b = lastN && o.narrow ? o.narrow : o.viewBox; sv.setAttribute('viewBox', '0 0 ' + b[0] + ' ' + b[1]); while (sv.firstChild) sv.removeChild(sv.firstChild); o.draw(sv, b[0], b[1]); sv.setAttribute('aria-label', U.plain(typeof o.label === 'function' ? o.label() : o.label || U.plain(def.title))); }
      new ResizeObserver(function () { if (shown && (stage.clientWidth < 560) !== lastN) S.draw(); }).observe(stage);
      drawFns.push(redraw); return { el: sv, redraw: redraw };
    };
    S.caption = function (t) { var p = foot.querySelector('.cap') || foot.insertBefore(el('p', 'cap'), foot.firstChild); p.innerHTML = t; };
    /* 3D view. Call after S.canvas. Adds dragging, arrow keys, and view buttons. Start over restores the first view */
    S.view3 = function (o) {
      o = o || {}; view = U.view3(o); S.view = view; var cv = S.cv, d = null; if (!cv) throw new Error('Call S.view3 after S.canvas');
      cv.tabIndex = 0; cv.classList.add('can-turn');
      cv.addEventListener('pointerdown', function (e) { if (e.button) return; d = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } cv.classList.add('turning'); });
      cv.addEventListener('pointermove', function (e) { if (!d) return; view.drag(e.clientX - d.x, e.clientY - d.y); d = { x: e.clientX, y: e.clientY }; if (o.onTurn) o.onTurn(view); S.refresh(); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function () { d = null; cv.classList.remove('turning'); }); });
      cv.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (!k) return; e.preventDefault(); view.drag(k[0], k[1]); if (o.onTurn) o.onTurn(view); S.refresh(); });
      var row = el('div', 'viewrow', '<span class="hint">Drag to rotate. View:</span>');
      (o.presets || [{ label: 'Oblique', yaw: view.yaw, pitch: view.pitch }, { label: 'Side', yaw: view.yaw, pitch: 6 }, { label: 'Top', yaw: view.yaw, pitch: 88 }]).forEach(function (q) { var b = el('button', 'btn btn-view', q.label); b.type = 'button'; b.addEventListener('click', function () { view.set(q.yaw == null ? view.yaw : q.yaw, q.pitch); if (o.onTurn) o.onTurn(view); S.refresh(); }); row.appendChild(b); });
      foot.appendChild(row); inits.push(function () { view.home(); });
      return view;
    };

    /* ---- controls ---- */
    function reg(id, api) { if (!id) return; if (ctl[id]) throw new Error('Duplicate id: ' + id); ctl[id] = api; }
    S.get = function (id) { return ctl[id].get(); };
    S.main = function (label, fn) {
      if (mains) console.warn('EPPUI: only one main button (' + def.key + ')');
      var b = el('button', 'btn-main', label); b.type = 'button'; mains = b; slotMain.appendChild(b);
      b.addEventListener('click', function () { if (player && !player.keep) return; operate(fn); });
      return { el: b, label: function (t) { b.innerHTML = t; } };
    };
    S.button = function (label, fn) { var b = el('button', 'btn btn-sub', label); b.type = 'button'; b.addEventListener('click', function () { operate(fn); }); slotSub.appendChild(b); return { el: b, label: function (t) { b.innerHTML = t; } }; };
    /* slider. o: {id, label, min, max, step, value, log (log scale), format(v) -> text, onChange(v)} */
    S.slider = function (o) {
      if (++nSlider > 3) console.warn('EPPUI: up to 3 sliders (' + def.key + ')');
      var id = uid('r'), w = el('div', 'ctl'), row = el('div', 'ctlhead'), lb = el('label', '', o.label), out = el('output', 'val'), inp = el('input'), v = o.value, fmt = o.format || function (x) { return U.html(U.fmt(x)); };
      lb.htmlFor = id; out.htmlFor = id; inp.type = 'range'; inp.id = id; w.dataset.ctl = o.id || '';
      if (o.log) { inp.min = 0; inp.max = 1000; inp.step = 1; } else { inp.min = o.min; inp.max = o.max; inp.step = o.step || 'any'; }
      function toPos(x) { return o.log ? Math.round(1000 * Math.log(x / o.min) / Math.log(o.max / o.min)) : x; }
      function toVal(p) { p = Number(p); return o.log ? Number((o.min * Math.pow(o.max / o.min, p / 1000)).toPrecision(3)) : p; }
      function sync() { inp.value = toPos(v); out.innerHTML = fmt(v); inp.setAttribute('aria-valuetext', out.textContent); }
      var api = { el: w, input: inp, get: function () { return v; }, set: function (x) { v = U.clamp(Number(x), o.min, o.max); sync(); } };
      inp.addEventListener('input', function () { operate(function () { v = toVal(inp.value); out.innerHTML = fmt(v); inp.setAttribute('aria-valuetext', out.textContent); if (o.onChange) o.onChange(v); }); });
      row.appendChild(lb); row.appendChild(out); w.appendChild(row); w.appendChild(inp); slotCtl.appendChild(w);
      inits.push(function () { api.set(o.value); }); reg(o.id, api); sync(); return api;
    };
    /* cards (choose one). o: {id, label, options:[{value,label,sub,icon}], value, onChange(v)} */
    S.choice = function (o) {
      var w = el('div', 'picks-wrap'), hid = uid('p'), bx = el('div', 'picks'), cur = o.value, bs = []; w.dataset.ctl = o.id || '';
      if (o.label) { var hd = el('div', 'ctlhead', o.label); hd.id = hid; w.appendChild(hd); bx.setAttribute('aria-labelledby', hid); }
      bx.setAttribute('role', 'group');
      function sync() { bs.forEach(function (b) { var on = b.dataset.value === String(cur); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
      o.options.forEach(function (q) { var b = el('button', 'pick', (q.icon ? '<span class="pick-ico" aria-hidden="true">' + q.icon + '</span>' : '') + '<span class="pick-l">' + q.label + '</span>' + (q.sub ? '<span class="pick-s">' + q.sub + '</span>' : '')); b.type = 'button'; b.dataset.value = String(q.value); b.addEventListener('click', function () { if (cur === q.value) return; operate(function () { cur = q.value; sync(); if (o.onChange) o.onChange(cur); }); }); bs.push(b); bx.appendChild(b); });
      w.appendChild(bx); slotCtl.appendChild(w); sync();
      var api = { el: w, buttons: bs, get: function () { return cur; }, set: function (x) { cur = x; sync(); } };
      inits.push(function () { api.set(o.value); }); reg(o.id, api); return api;
    };
    /* readouts. fn() -> [{label, value, note}] (up to 3). Called at every S.refresh() */
    S.readout = function (fn) { readFn = fn; };
    /* "Start over". Sliders, cards, and the view return to their first values automatically; fn restores only your own state */
    S.reset = function (fn) { resetFn = fn; var b = S.button('Start over', function () { doReset(); }); b.el.dataset.role = 'reset'; };
    function doReset() { inits.forEach(function (f) { f(); }); if (resetFn) resetFn(); }
    /* Try it. items: [{label, look, run(done), learned (text or function)}]. Inside run, set the conditions with set() of the controls (set does not hide "What you found") */
    S.tries = function (items) {
      var wrap = el('div', 'tryit'), ol = el('ol'), token = 0, lis = [], learned = el('div', 'learned'), lp = el('p'); wrap.appendChild(el('h3', '', 'Try it'));
      learned.hidden = true; learned.setAttribute('aria-live', 'polite'); learned.appendChild(el('h3', '', 'What you found')); learned.appendChild(lp);
      tries = { clear: function () { token++; trying(false); learned.hidden = true; lis.forEach(function (li) { li.classList.remove('done', 'doing'); }); } };
      items.forEach(function (it, i) {
        var li = el('li'), b = el('button', 'btn btn-try', it.label); b.type = 'button'; b.dataset.try = i + 1; lis.push(li); li.appendChild(b); li.appendChild(el('p', 'look', it.look)); ol.appendChild(li);
        b.addEventListener('click', function () {
          S.stop(); tries.clear(); failed = false; msg.hidden = true; var my = token; li.classList.add('doing'); trying(true); if (sec.classList.contains('stick')) near(b);
          setTimeout(function () { if (my !== token) return; guard(function () { it.run(function () { if (my !== token) return; li.classList.remove('doing'); li.classList.add('done'); lp.innerHTML = typeof it.learned === 'function' ? it.learned() : it.learned; learned.hidden = false; later(); if (sec.classList.contains('stick')) near(learned); }); }); S.refresh(); }, bringStage());
        });
      });
      wrap.appendChild(ol); wrap.appendChild(learned); slotTry.appendChild(wrap);
    };
    /* narrow screens with a sticky picture: during playback and while "What you found" is read, the picture also sticks in the "Try it" part; it is released once that part has been passed */
    function trying(on) { sec.classList.toggle('trying', on); window.removeEventListener('scroll', passed); if (on) window.addEventListener('scroll', passed, { passive: true }); }
    function passed() { if (!sec.classList.contains('stick') || slotTry.getBoundingClientRect().bottom < stage.getBoundingClientRect().height + 8) trying(false); }
    function near(e) { try { e.scrollIntoView({ block: 'nearest', behavior: U.reduced() ? 'auto' : 'smooth' }); } catch (x) { /* ignore */ } }
    /* if the picture is off the screen, scroll to its top before playing. Returns the wait in ms */
    function bringStage() { if (sec.classList.contains('stick') || ratio > 0.8) return 0; var rm = U.reduced(); try { stage.scrollIntoView({ block: 'start', behavior: rm ? 'auto' : 'smooth' }); } catch (e) { stage.scrollIntoView(true); } return rm ? 0 : 480; }
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { ratio = en[en.length - 1].intersectionRatio; loops.forEach(function (l) { l.sync(); }); }, { threshold: [0, 0.05, 0.5, 0.8, 0.95] }).observe(stage);

    /* ---- motion ----
       S.anim(ms, frame, done, opt): calls frame(t) for t = 0 -> 1 and refreshes at every step. One per scene (an earlier one is finished first).
       - With reduced motion only frame(1) runs. done is always called after S.anim has returned
       - If the user acts or leaves the scene on the way, frame(1) sets the final state and done is not called
       - The main button rests during playback (opt.keepMain keeps it active). opt.ease smooths the motion */
    S.anim = function (ms, frame, done, opt) {
      opt = opt || {}; S.stop();
      var raf = 0, t0 = null, on = true, me;
      function end(call) { if (!on) return; on = false; cancelAnimationFrame(raf); guard(function () { frame(1); }); if (player === me) player = null; syncMain(); S.refresh(); if (call && done && !failed) guard(done); }
      me = player = { keep: !!opt.keepMain, finish: function () { end(false); }, kill: function () { on = false; cancelAnimationFrame(raf); } };
      syncMain();
      if (U.reduced() || !(ms > 0)) { Promise.resolve().then(function () { end(true); }); }
      else { S.refresh(); raf = requestAnimationFrame(function step(now) { if (!on) return; if (t0 === null) t0 = now; var t = Math.min(1, Math.max(0, (now - t0) / ms)); if (t >= 1) { end(true); return; } guard(function () { frame(opt.ease ? U.ease(t) : t); }); if (!on) return; S.refresh(); raf = requestAnimationFrame(step); }); }
      return { cancel: function () { if (on) end(false); }, running: function () { return on; } };
    };
    S.stop = function () { if (player) player.finish(); };
    S.running = function () { return !!player; };
    /* repetition for pictures whose state itself is a motion (such as a spinning top). After step(dt in s) only the picture is redrawn. A stop button is added.
       With reduced motion it starts at rest. It pauses when the scene is left or off the screen */
    S.loop = function (step, o) {
      o = o || {}; var want = !U.reduced(), raf = 0, last = 0, b = el('button', 'btn btn-view'); b.type = 'button';
      function run(now) { raf = 0; if (!active()) return; var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; guard(function () { step(dt); }); S.draw(); raf = requestAnimationFrame(run); }
      function active() { return want && shown && !failed && ratio > 0; }
      var me = { sync: function () { b.innerHTML = want ? '❚❚ ' + (o.stopLabel || 'Stop the motion') : '▶ ' + (o.startLabel || 'Start the motion'); if (active() && !raf) { last = 0; raf = requestAnimationFrame(run); } }, set: function (v) { want = v; me.sync(); }, on: function () { return want; } };
      b.addEventListener('click', function () { me.set(!want); }); foot.appendChild(b); b.dataset.role = 'loop'; loops.push(me); me.sync(); return me;
    };
    S.check = function () { for (var i = 0; i < arguments.length; i++) if (!isFinite(arguments[i])) throw new Error('A value could not be computed (' + arguments[i] + ')'); };
    S._show = function (v) { if (!v) S.stop(); shown = v; if (v) { S.refresh(); loops.forEach(function (l) { l.sync(); }); stick(); } };
    /* narrow screens: keep the picture at the top (when it takes up to 55 % of the screen; not when embedded) */
    function stick() { var hh = stage.getBoundingClientRect().height, on = !app.classList.contains('is-embed') && window.innerWidth <= 820 && window.innerHeight >= 600 && hh <= 0.55 * window.innerHeight; sec.classList.toggle('stick', on); sec.style.setProperty('--stage-h', on ? Math.ceil(hh) + 'px' : '0px'); }
    S._resize = function () { if (shown) { S.draw(); stick(); later(); } };
    S._state = function () { return { running: !!player, failed: failed, main: mains, tries: slotTry.querySelectorAll('.btn-try').length, loops: loops.length, visible: ratio }; };
    return S;
  }

  /* opt: {name, title (h1), lead, scenes:[{key, tab (short name), title (question), lead, setup(S)}], links:[{href,label}] (sections of the book)}
     The HTML holds <div id="qsim"> and one <section data-scene="KEY"> per scene (with data-part="matter" and "calc" inside) */
  U.boot = function (opt) {
    var app = document.getElementById('qsim'), q = location.search, scenes = opt.scenes, keys = scenes.map(function (s) { return s.key; });
    var m = /[?&]only=([\w-]+)/.exec(q), only = m && keys.indexOf(m[1]) >= 0 ? m[1] : null, embed = !!only || /[?&]embed=1/.test(q), S = {}, tabs = {}, active = null;
    if (embed) app.classList.add('is-embed'); if (only) app.classList.add('is-single');
    var h1 = el('h1', '', opt.title), bar = el('div', 'tabs'), top = app.firstChild; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', 'Scenes');
    app.insertBefore(h1, top); if (opt.lead) app.insertBefore(el('p', 'lead', opt.lead), top); app.insertBefore(bar, top);
    var hash = location.hash.slice(1), start = only || (keys.indexOf(hash) >= 0 ? hash : keys[0]);
    scenes.forEach(function (d, i) {
      var sec = app.querySelector('[data-scene="' + d.key + '"]');
      if (only && d.key !== only) { if (sec) sec.remove(); return; }
      if (!sec) { sec = el('section'); sec.dataset.scene = d.key; app.appendChild(sec); }
      sec.classList.add('panel', 'scene'); sec.id = 'panel-' + d.key; sec.setAttribute('role', 'tabpanel'); sec.hidden = true;
      var t = el('button', 'tab', (scenes.length > 1 ? '<span class="tab-n">' + (i + 1) + '</span>' : '') + d.tab); t.type = 'button'; t.id = 'tab-' + d.key; t.dataset.tab = d.key; t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', sec.id); sec.setAttribute('aria-labelledby', t.id); tabs[d.key] = t; bar.appendChild(t);
      S[d.key] = makeScene(d, sec, app);
      try { d.setup(S[d.key]); } catch (e) { sec.insertBefore(el('p', 'msg warn', 'This scene could not be set up.'), sec.firstChild); console.error('EPPUI scene ' + d.key + ': ' + (e && e.stack || e)); }
      t.addEventListener('click', function () { select(d.key, true); });
      t.addEventListener('keydown', function (e) { var ks = Object.keys(S), j = ks.indexOf(d.key), n = ks.length, to = { ArrowRight: (j + 1) % n, ArrowLeft: (j - 1 + n) % n, Home: 0, End: n - 1 }[e.key]; if (to == null) return; e.preventDefault(); select(ks[to], true); tabs[ks[to]].focus(); });
    });
    var ft = el('p', 'foot', 'Simulator for the textbook “Introduction to Elementary Particle Physics”' + (opt.links || []).map(function (l) { return ' &nbsp;|&nbsp; <a href="' + l.href + '">' + l.label + '</a>'; }).join('')); app.appendChild(ft);
    /* the overbar <mo>U+00AF</mo> is short and looks like a dot in small type; replace it with U+203E, which stretches over the letter */
    app.querySelectorAll('math mover > mo:last-child').forEach(function (o) { if (o.textContent.trim() === '¯') { o.textContent = '‾'; o.classList.add('ovbar'); } });
    if (embed) app.querySelectorAll('a[href^="../"]').forEach(function (a) { a.target = '_top'; });
    function select(k, push) {
      if (!S[k] || k === active) return; if (active) { S[active]._show(false); S[active].root.hidden = true; }
      active = k; Object.keys(tabs).forEach(function (j) { var on = j === k; tabs[j].classList.toggle('is-active', on); tabs[j].setAttribute('aria-selected', on ? 'true' : 'false'); tabs[j].tabIndex = on ? 0 : -1; });
      S[k].root.hidden = false; S[k]._show(true);
      if (push && !only) { try { history.replaceState(null, '', location.pathname + q + '#' + k); } catch (e) { /* not writable under file:// */ } }
      later();
    }
    U.current = function () { return S[active]; }; U.scenes = S; U.select = select;
    select(start);
    if (!only) window.addEventListener('hashchange', function () { select(location.hash.slice(1)); });
    var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { S[active]._resize(); }, 60); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) S[active].draw(); });
    if (window.ResizeObserver) new ResizeObserver(function () { postHeight(); }).observe(document.body);
    window.addEventListener('load', function () { S[active].draw(); postHeight(true); setTimeout(function () { postHeight(true); }, 400); });
    window.addEventListener('pageshow', function () { postHeight(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { S[active].draw(); postHeight(); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
