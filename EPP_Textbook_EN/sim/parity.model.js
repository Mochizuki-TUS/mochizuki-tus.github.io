/* parity.model.js — space inversion, reflection, charge conjugation, time reversal (no DOM)
   Right-handed coordinates [x, y, z], z up. The mirror is the plane y = 0 (left y < 0, right y > 0); the center of inversion is the origin O. */
(function (g) {
  'use strict';
  /* ---- matrices and vectors ---- */
  function mul(A, v) { return [0, 1, 2].map(function (i) { return A[i][0] * v[0] + A[i][1] * v[1] + A[i][2] * v[2]; }); }
  function matmul(A, B) { return [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]; }); }); }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function det(A) { return dot(A[0], cross(A[1], A[2])); }
  /* cofactor matrix. The area vector u × v becomes cof(L)(u × v) when the points move by L */
  function cof(A) { return [cross(A[1], A[2]), cross(A[2], A[0]), cross(A[0], A[1])]; }
  var OPS = {
    I: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    M: [[1, 0, 0], [0, -1, 0], [0, 0, 1]],          /* reflection (the mirror is the plane y = 0) */
    P: [[-1, 0, 0], [0, -1, 0], [0, 0, -1]],        /* space inversion */
    R: [[-1, 0, 0], [0, 1, 0], [0, 0, -1]]          /* 180° rotation about the normal of the mirror (y axis) */
  };
  /* intermediate map L(t) = (1−t)·1 + t·(operation). Every point goes straight from its old place to its new one */
  function partial(op, t) { return OPS.I.map(function (r, i) { return r.map(function (v, j) { return (1 - t) * v + t * OPS[op][i][j]; }); }); }
  var polar = function (L, v) { return mul(L, v); };             /* polar vector (both ends of the arrow move as points) */
  var axial = function (L, v) { return mul(cof(L), v); };        /* axial vector (the ring moves, and the right-hand rule sets the arrow again) */
  /* frame of the ring about axis a: e1 × e2 = a (counterclockwise by the right-hand rule, viewed from the tip of a) */
  function frame(axis) { return axis === 'z' ? { a: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0] } : { a: [0, 1, 0], e1: [1, 0, 0], e2: [0, 0, -1] }; }
  function comb(f, x, y, z) { return [0, 1, 2].map(function (i) { return x * f.e1[i] + y * f.e2[i] + z * f.a[i]; }); }
  /* sense of a helix: +1 right-handed, −1 left-handed (sign of the torsion, taken at t = 0) */
  function handedness(L, axis) {
    var f = frame(axis), k = 0.3;
    var d1 = mul(L, comb(f, 0, 1, k)), d2 = mul(L, comb(f, -1, 0, 0)), d3 = mul(L, comb(f, 0, -1, 0));
    return Math.sign(dot(cross(d1, d2), d3));
  }

  /* ---- Wu experiment ----  dN/dΩ ∝ 1 + a cosθ, a = α P v/c (Section 6.2.3) */
  var WU = { alpha: -1, beta: 0.6, N: 400 };                      /* β = 0.6 is assumed. With P = 0.67, a = −0.40 (same as Figure 6.2) */
  function asym(P, broken) { return broken ? WU.alpha * P * WU.beta : 0; }
  function upFraction(a) { return 0.5 * (1 + a / 2); }            /* fraction emitted into the hemisphere on the side of the spin */
  function cosTheta(u, a) { return Math.abs(a) < 1e-9 ? 2 * u - 1 : (-1 + Math.sqrt((1 - a) * (1 - a) + 4 * a * u)) / a; }   /* inverse of the cumulative distribution */
  function electrons(n, a, rnd) {                                 /* directions of the electrons. The spin is along +z */
    var out = []; for (var i = 0; i < n; i++) { var c = cosTheta(rnd(), a), f = 2 * Math.PI * rnd(), s = Math.sqrt(Math.max(0, 1 - c * c)); out.push([s * Math.cos(f), s * Math.sin(f), c]); } return out;
  }
  /* the transformed world: direction of the spin (±z) and directions of the electrons */
  function world(op, dirs) { var J = axial(OPS[op], [0, 0, 1]); return { J: J, dirs: dirs.map(function (d) { return polar(OPS[op], d); }) }; }

  /* ---- the four states of the neutrino ----  p and S are ±1 (to the right, to the left); anti: antiparticle or not */
  function step(s, op) {
    if (op === 'P') return { anti: s.anti, p: -s.p, S: s.S };
    if (op === 'C') return { anti: !s.anti, p: s.p, S: s.S };
    if (op === 'T') return { anti: s.anti, p: -s.p, S: -s.S };
    throw new Error(op);
  }
  function helicity(s) { return s.p * s.S; }                      /* −1 left-handed, +1 right-handed */
  function seen(s) { return helicity(s) === (s.anti ? 1 : -1); }  /* only the left-handed ν and the right-handed ν̄ appear in the weak interaction */

  g.EPP_PARITY = { mul: mul, matmul: matmul, cross: cross, dot: dot, det: det, cof: cof, OPS: OPS, partial: partial, polar: polar, axial: axial, frame: frame, comb: comb, handedness: handedness,
    WU: WU, asym: asym, upFraction: upFraction, cosTheta: cosTheta, electrons: electrons, world: world, step: step, helicity: helicity, seen: seen };
})(typeof window !== 'undefined' ? window : globalThis);
