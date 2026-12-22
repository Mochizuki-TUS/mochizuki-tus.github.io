/* kinematics.model.js — kinematics of collisions and decays (pure functions, no DOM).
   Natural units, c = 1. Energy, momentum and mass are in GeV for scenes 1 and 3, in MeV for scene 2 */
(function (g) {
  'use strict';
  var MP = 0.938272;            /* proton mass [GeV], Section 4.6.1 */
  var MZ = 91.188, GZ = 2.495;  /* mass and total width of the Z [GeV], Table 4.5 and Appendix A */
  var MH = 125.25;              /* Higgs boson mass [GeV], Table 4.5 */
  var MMU = 0.105658;           /* muon mass [GeV] */

  /* ---------------- collisions */
  function sFixed(E, m1, m2) { return m1 * m1 + m2 * m2 + 2 * m2 * E; }          /* fixed target, Eq. (s-lab) */
  function rootsFixed(E) { return Math.sqrt(sFixed(E, MP, MP)); }               /* proton on a proton at rest */
  function rootsCollider(E) { return 2 * E; }                                    /* head-on collision of two protons of equal energy */
  function threshold(sum, ma, mb) { return (sum * sum - ma * ma - mb * mb) / (2 * mb); }   /* fixed-target threshold (total energy) */
  function equivalentFixed(roots) { return threshold(roots, MP, MP); }           /* total beam energy that gives the same sqrt(s) on a fixed target */
  /* p p → p p + the wanted particle. Baryon number conservation: an antiproton needs one more proton */
  var GOAL = {
    pbar: { extra: [{ id: 'p', m: MP }, { id: 'pbar', m: MP }], sum: 4 * MP },
    Z: { extra: [{ id: 'Z', m: MZ }], sum: 2 * MP + MZ },
    H: { extra: [{ id: 'H', m: MH }], sum: 2 * MP + MH }
  };
  /* p* of a final state with equal momenta at equal angles in the CM frame (bisection: sum sqrt(p^2 + m^2) = sqrt(s)) */
  function commonP(roots, ms) {
    var sum = ms.reduce(function (a, m) { return a + m; }, 0); if (roots <= sum) return 0;
    var lo = 0, hi = roots; for (var i = 0; i < 80; i++) { var p = (lo + hi) / 2, e = 0; ms.forEach(function (m) { e += Math.sqrt(p * p + m * m); }); if (e > roots) hi = p; else lo = p; }
    return (lo + hi) / 2;
  }
  /* particles after the collision. kind 'fixed' | 'collider'. Returns {ok, beta (speed of the whole), list:[{id, m, E, px, py, vx, vy, dir}]}. x is the beam direction */
  function final(E, goal, kind) {
    var roots = kind === 'fixed' ? rootsFixed(E) : rootsCollider(E), G = GOAL[goal], ok = roots >= G.sum * (1 - 1e-12);
    var parts = [{ id: 'p', m: MP }, { id: 'p', m: MP }].concat(ok ? G.extra : []), n = parts.length;
    var p = commonP(roots, parts.map(function (q) { return q.m; }));
    var beta = kind === 'fixed' ? Math.sqrt(E * E - MP * MP) / (E + MP) : 0;
    /* directions: n at equal angles (sum 0); the first angle is chosen only for the picture */
    var a0 = n === 2 ? 60 : n === 3 ? 210 : 45, order = n === 3 ? [0, 120, 240] : n === 4 ? [0, 180, 270, 90] : [0, 180];
    return { ok: ok, roots: roots, beta: beta, list: parts.map(function (q, i) {
      var a = (a0 + order[i]) * Math.PI / 180, f = boost({ E: Math.sqrt(p * p + q.m * q.m), px: p * Math.cos(a), py: p * Math.sin(a) }, beta);
      return { id: q.id, m: q.m, E: f.E, px: f.px, py: f.py, vx: f.px / f.E, vy: f.py / f.E, dir: a };
    }) };
  }
  /* Lorentz transformation that adds a velocity beta along +x */
  function boost(p, beta) { var ga = 1 / Math.sqrt(1 - beta * beta); return { E: ga * (p.E + beta * p.px), px: ga * (p.px + beta * p.E), py: p.py }; }

  /* ---------------- two-body decays (MeV) */
  function kallen(x, y, z) { return x * x + y * y + z * z - 2 * x * y - 2 * y * z - 2 * z * x; }
  function pstar(M, m1, m2) { return Math.sqrt(kallen(M * M, m1 * m1, m2 * m2)) / (2 * M); }
  var DECAY = {
    pimunu: { M: 139.570, m1: 105.658, m2: 0 },
    kpipi: { M: 493.677, m1: 139.570, m2: 134.977 },
    pigg: { M: 134.977, m1: 0, m2: 0 },
    zmumu: { M: 91188, m1: 105.658, m2: 105.658 }
  };
  /* one decay: daughter 1 at cos(theta*) = c in the rest frame (side = ±1: up or down). b: speed of the parent. Velocity and momentum in the rest frame r and the lab frame l */
  function decay(key, c, side, b) {
    var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), s = side * Math.sqrt(1 - c * c);
    return [[D.m1, 1], [D.m2, -1]].map(function (q) {
      var r = { E: Math.sqrt(p * p + q[0] * q[0]), px: q[1] * p * c, py: q[1] * p * s }, l = boost(r, b);
      return { r: { E: r.E, px: r.px, py: r.py, vx: r.px / r.E, vy: r.py / r.E }, l: { E: l.E, px: l.px, py: l.py, vx: l.px / l.E, vy: l.py / l.E } };
    });
  }
  function daughterBeta(key, which) { var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), m = which === 1 ? D.m1 : D.m2; return p / Math.sqrt(p * p + m * m); }
  /* fraction of an isotropic daughter that goes into the forward half in the lab frame */
  function forward(key, which, b) { return (1 + Math.min(1, b / daughterBeta(key, which))) / 2; }
  /* range [min, max] of the lab energy of daughter 1, Eq. (decay-range) */
  function range(key, which, b) { var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), m = which === 1 ? D.m1 : D.m2, e = Math.sqrt(p * p + m * m), ga = 1 / Math.sqrt(1 - b * b); return [ga * (e - b * p), ga * (e + b * p)]; }
  /* angle (degrees) that contains half of the massless daughters: where theta* = 90° goes; cos(theta) = beta */
  function halfAngle(b) { return Math.acos(b) * 180 / Math.PI; }

  /* ---------------- invariant mass (GeV) */
  function invMass(a, b) { var E = a.E + b.E, x = a.px + b.px, y = a.py + b.py; return Math.sqrt(Math.max(0, E * E - x * x - y * y)); }
  /* one event of the synthetic data. r: random numbers. Signal: Breit–Wigner (in s); background: smooth exponential.
     Motion of the pair: transverse momentum (exponential, mean 8 GeV) and rapidity along the beam (uniform within ±1.2). Everything lies in one plane for the picture */
  var MIN = 60, MAX = 180, SIGNAL = 0.35, SLOPE = 30;
  function massOf(r) {
    if (r() < SIGNAL) {
      var u0 = Math.atan((MIN * MIN - MZ * MZ) / (MZ * GZ)), u1 = Math.atan((MAX * MAX - MZ * MZ) / (MZ * GZ));
      return { sig: true, m: Math.sqrt(MZ * MZ + MZ * GZ * Math.tan(u0 + (u1 - u0) * r())) };
    }
    var top = 1 - Math.exp(-(MAX - MIN) / SLOPE); return { sig: false, m: MIN - SLOPE * Math.log(1 - top * r()) };
  }
  function event(r) {
    var q = massOf(r), a = 2 * Math.PI * r(), pt = -8 * Math.log(1 - r()), up = r() < 0.5 ? -1 : 1, y = 2.4 * r() - 1.2;
    var p = Math.sqrt(q.m * q.m / 4 - MMU * MMU), e = q.m / 2, bt = up * pt / Math.sqrt(pt * pt + q.m * q.m), pair = [1, -1].map(function (s) {
      var d = { E: e, px: s * p * Math.cos(a), py: s * p * Math.sin(a) };
      var t = boost({ E: d.E, px: d.py, py: d.px }, bt);           /* first sideways (y) */
      return boost({ E: t.E, px: t.py, py: t.px }, Math.tanh(y));  /* then along the beam (x) */
    });
    return { sig: q.sig, m0: q.m, p: pair };
  }
  /* the two muons seen by an observer moving along +x with speed b */
  function seen(ev, b) { return ev.p.map(function (q) { return boost(q, -b); }); }
  function hist(vals, lo, hi, w) { var n = Math.round((hi - lo) / w), c = []; for (var i = 0; i < n; i++) c.push(0); vals.forEach(function (v) { var k = Math.floor((v - lo) / w); if (k >= 0 && k < n) c[k]++; }); return c; }
  /* expected count in one bin for background only (N events) */
  function background(N, a, b) { var top = 1 - Math.exp(-(MAX - MIN) / SLOPE); return N * (1 - SIGNAL) * (Math.exp(-(a - MIN) / SLOPE) - Math.exp(-(b - MIN) / SLOPE)) / top; }

  g.EPP_KINEMATICS = { MP: MP, MZ: MZ, GZ: GZ, MH: MH, MMU: MMU, GOAL: GOAL, DECAY: DECAY, MIN: MIN, MAX: MAX, SIGNAL: SIGNAL,
    sFixed: sFixed, rootsFixed: rootsFixed, rootsCollider: rootsCollider, threshold: threshold, equivalentFixed: equivalentFixed, commonP: commonP, final: final, boost: boost,
    kallen: kallen, pstar: pstar, decay: decay, daughterBeta: daughterBeta, forward: forward, range: range, halfAngle: halfAngle,
    invMass: invMass, event: event, seen: seen, hist: hist, background: background };
})(typeof window !== 'undefined' ? window : globalThis);
