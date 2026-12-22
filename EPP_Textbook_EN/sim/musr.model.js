/* musr.model.js — μSR calculations (pure functions, no DOM)
   Units: time µs, field mT, frequency MHz, length nm, energy MeV. Values from Sections 16.4 and 12.2 */
(function (g) {
  'use strict';
  var TAU = 2.197;                         /* mean lifetime of μ⁺ [µs] */
  var EMAX = 52.83;                        /* maximum positron energy [MeV] */
  var G_MU = 2.0023318, E_CH = 1.602e-19, M_MU = 1.8835e-28, PHI0 = 2.068e-15;
  var GBAR = G_MU * E_CH / (4 * Math.PI * M_MU) * 1e-9;      /* γ_μ/2π [MHz/mT]: 0.13553 (= 135.53 MHz/T) */
  var A0 = 0.25;                           /* asymmetry amplitude set by the apparatus (0.20–0.30 in the text) */
  var TMAX = 2, NBIN = 80;                 /* counting window [µs], number of bins (25 ns each) */

  /* ---- decay: positron angular distribution of μ⁺, x²[(3−2x) + (2x−1)cosθ] (θ measured from the spin) */
  function aOf(x) { return (2 * x - 1) / (3 - 2 * x); }
  function aAbove(x0) { return (1 / 6 - (x0 * x0 * x0 * x0 / 2 - x0 * x0 * x0 / 3)) / frac(x0); }   /* a averaged over positrons with energy above x0 */
  function frac(x0) { return 1 / 2 - (x0 * x0 * x0 - x0 * x0 * x0 * x0 / 2); }                          /* ∫x0^1 x²(3−2x)dx; 1/2 in total */
  function kept(x0) { return 2 * frac(x0); }                                                             /* fraction counted */
  /* n decays. Counted by equal counters around the muon, so phi follows 1 + a cos(phi) (−π to π) */
  function decays(n, r, parity) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var x, p, a;
      do { x = r(); } while (r() > x * x * (3 - 2 * x));
      a = parity ? 0 : aOf(x);                                 /* parity = true: a world with left and right equivalent (not real) */
      do { p = (2 * r() - 1) * Math.PI; } while (2 * r() > 1 + a * Math.cos(p));
      out.push({ x: x, phi: p });
    }
    return out;
  }
  function biasOf(list) { var s = 0; list.forEach(function (d) { s += Math.cos(d.phi); }); return list.length ? 2 * s / list.length : 0; }   /* measured a = 2⟨cos φ⟩ */

  /* ---- precession: dS/dt = γ_μ S × B (γ_μ > 0) */
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function rate(S, B) { return cross(S, B).map(function (v) { return 2 * Math.PI * GBAR * v; }); }       /* [1/µs] */
  /* spin at time t: rotation with angular velocity ω = −γB (Rodrigues formula) */
  function spin(S, B, t) {
    var b = Math.sqrt(dot(B, B)); if (b === 0) return S.slice();
    var n = B.map(function (v) { return -v / b; }), q = 2 * Math.PI * GBAR * b * t, c = Math.cos(q), s = Math.sin(q), w = cross(n, S), k = dot(n, S) * (1 - c);
    return S.map(function (v, i) { return v * c + w[i] * s + n[i] * k; });
  }
  /* rotation sense viewed from the tip of B: +1 counterclockwise, −1 clockwise, 0 no rotation */
  function sense(S, B) { var h = dot(B, cross(S, rate(S, B))); return Math.abs(h) < 1e-12 ? 0 : h > 0 ? 1 : -1; }

  function freq(B) { return GBAR * B; }                                     /* turns per µs */
  function spread(lam) { return 0.0609 * PHI0 / (lam * lam * 1e-18) * 1e3; }  /* field spread of the vortex lattice (standard deviation) [mT] */
  function sigma(lam) { return 2 * Math.PI * GBAR * spread(lam); }          /* relaxation rate [1/µs] */
  /* sample s = {B, lam}; without lam the field is uniform */
  function P(s, t) { var k = s.lam ? sigma(s.lam) * t : 0; return Math.cos(2 * Math.PI * freq(s.B) * t) * Math.exp(-k * k / 2); }
  function asym(s, t) { return A0 * P(s, t); }

  /* ---- counting */
  function poisson(m, r) { if (m > 40) return Math.max(0, Math.round(m + Math.sqrt(m) * r.normal())); var L = Math.exp(-m), k = 0, p = r(); while (p > L) { k++; p *= r(); } return k; }
  function binTime(i) { return (i + 0.5) * TMAX / NBIN; }
  /* expected counts in F and B in bin i for n muons */
  function expect(s, n, i) {
    var d = TMAX / NBIN, f = 0, b = 0;
    for (var k = 0; k < 4; k++) { var t = (i + (k + 0.5) / 4) * d, w = n * Math.exp(-t / TAU) / TAU * d / 4, a = asym(s, t); f += w * (1 + a) / 2; b += w * (1 - a) / 2; }
    return [f, b];
  }
  /* accumulating counts. steps[k] = {n, F[], B[]}: after n muons */
  function collect(s, total, stages, r) {
    var F = [], B = [], out = [], prev = 0, i, k;
    for (i = 0; i < NBIN; i++) { F.push(0); B.push(0); }
    for (k = 1; k <= stages; k++) {
      var n = Math.round(300 * Math.pow(total / 300, (k - 1) / (stages - 1)));
      for (i = 0; i < NBIN; i++) { var e = expect(s, n - prev, i); F[i] += poisson(e[0], r); B[i] += poisson(e[1], r); }
      prev = n; out.push({ n: n, F: F.slice(), B: B.slice() });
    }
    return out;
  }
  function ratio(d) {            /* A = (F−B)/(F+B) with statistical error; null for bins with too few counts */
    return d.F.map(function (f, i) { var n = f + d.B[i]; if (n < 8) return null; var a = (f - d.B[i]) / n; return { t: binTime(i), a: a, e: Math.sqrt(Math.max(1 - a * a, 0.05) / n) }; });
  }
  function sum(a) { return a.reduce(function (p, q) { return p + q; }, 0); }
  function chi(pts, fn) { var sxy = 0, sxx = 0, syy = 0; pts.forEach(function (p) { if (!p) return; var w = 1 / (p.e * p.e), y = fn(p.t); sxy += w * y * p.a; sxx += w * y * y; syy += w * p.a * p.a; }); return syy - (sxy > 0 ? sxy * sxy / sxx : 0); }
  function scan(lo, hi, n, f) { var b = lo, m = Infinity; for (var i = 0; i <= n; i++) { var x = lo + (hi - lo) * i / n, y = f(x); if (y < m) { m = y; b = x; } } return b; }
  /* read the field [mT] (undamped wave) from the counted data alone */
  function readField(d) { var p = ratio(d), f = function (B) { return chi(p, function (t) { return P({ B: B }, t); }); }, b = scan(0, 60, 300, f); return scan(Math.max(0, b - 0.3), b + 0.3, 60, f); }
  /* with the mean field B known, read the penetration depth [nm] from the damping */
  function readLambda(d, B) { var p = ratio(d); return scan(100, 600, 500, function (L) { return chi(p, function (t) { return P({ B: B, lam: L }, t); }); }); }

  /* muons shown one at a time: field, decay time (examples between 0.25 and 1.1 µs), counter hit */
  function examples(s, n, r) {
    var out = [];
    while (out.length < n) {
      var t = -TAU * Math.log(1 - r()), B = s.lam ? s.B + spread(s.lam) * r.normal() : s.B, u = r();
      if (t < 0.25 || t > 1.1) continue;
      out.push({ t: t, B: B, side: u < (1 + A0 * Math.cos(2 * Math.PI * freq(B) * t)) / 2 ? 'F' : 'B' });
    }
    return out;
  }
  var QUANT = [-1.593, -0.967, -0.589, -0.282, 0, 0.282, 0.589, 0.967, 1.593];   /* representative values of nine equal parts of a normal distribution */
  function sites(s) { return s.lam ? QUANT.map(function (z) { return s.B + z * spread(s.lam); }) : [s.B]; }

  g.EPP_MUSR = { TAU: TAU, EMAX: EMAX, GBAR: GBAR, A0: A0, TMAX: TMAX, NBIN: NBIN, aOf: aOf, aAbove: aAbove, kept: kept, decays: decays, biasOf: biasOf,
    cross: cross, dot: dot, rate: rate, spin: spin, sense: sense, freq: freq, spread: spread, sigma: sigma, P: P, asym: asym, binTime: binTime, expect: expect,
    collect: collect, ratio: ratio, sum: sum, readField: readField, readLambda: readLambda, examples: examples, sites: sites };
})(typeof window !== 'undefined' ? window : globalThis);
