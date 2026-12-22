/* scattering.model.js — Rutherford scattering and form factors (pure functions, no DOM).
   Units: length fm, energy MeV, angle rad (degrees if the name contains Deg) */
(function (g) {
  'use strict';
  var KE2 = 1.44;               /* e²/(4πε₀) [MeV fm]. Section 2.1.2 */
  var HBARC = 197.327;          /* ħc [MeV fm]. Section 1.7.2 */
  var Z1 = 2, Z2 = 79, A_AU = 197;
  var R_AU = 1.2 * Math.pow(A_AU, 1 / 3);   /* radius of the gold nucleus, 7.0 fm. Section 2.1.2 */
  var R_ATOM = 1e5;             /* radius of the positive sphere in the Thomson model, 10⁻¹⁰ m. Section 2.1.2 */
  var BMAX = 100;               /* region aimed at (largest offset from the center) [fm] */
  var MP = 938.272, LAM2 = 0.71e6, RP = 0.84;   /* proton mass, Λ_D² of the dipole form [MeV²], charge radius [fm] */
  var DEG = 180 / Math.PI;

  /* ---- Rutherford scattering ---- */
  function dist(E) { return Z1 * Z2 * KE2 / E; }                         /* head-on distance of closest approach d [fm] */
  function theta(b, E) { return 2 * Math.atan2(dist(E) / 2, b); }        /* b = (d/2) cot(θ/2) */
  function impact(th, E) { return dist(E) / 2 / Math.tan(th / 2); }
  function closest(b, E) { var a = dist(E) / 2; return a + Math.sqrt(a * a + b * b); }
  function dsdo(th, E) { return Math.pow(dist(E) / 4, 2) / Math.pow(Math.sin(th / 2), 4); }   /* [fm²/sr] */
  /* Positive charge spread uniformly over a sphere of radius R (b ≤ R). Small angle from the impulse */
  function thetaThomson(b, E, R) {
    R = R || R_ATOM; if (b === 0) return 0;
    var s = Math.sqrt(Math.max(0, 1 - b * b / (R * R)));
    return dist(E) * (b * s / (R * R) + (b / (R * R)) / (1 + s));        /* (1−s)/b without loss of significance */
  }
  /* Hyperbolic orbit. Comes in from the left along +x; center at the origin; offset b in y (sign of b = side).
     Eccentricity e, parameter F: t = a(e sinh F + F) (time in units where the speed far away is 1) */
  function orbit(b, E, F) {
    var a = dist(E) / 2, B = Math.abs(b), e = Math.sqrt(1 + B * B / (a * a)), X = a * (e + Math.cosh(F)), Y = B * Math.sinh(F);
    var y = (X * B + Y * a) / (a * e);
    return [(-X * a + Y * B) / (a * e), b < 0 ? -y : y];
  }
  function solveF(t, a, e) {
    var F = Math.asinh(t / (a * (e + 1)));
    for (var i = 0; i < 40; i++) { var h = (a * (e * Math.sinh(F) + F) - t) / (a * (e * Math.cosh(F) + 1)); F -= h; if (Math.abs(h) < 1e-12) break; }
    return F;
  }
  function track(b, E, T, n) {                                           /* n+1 points at equal time steps from −T to T */
    var a = dist(E) / 2, e = Math.sqrt(1 + b * b / (a * a)), out = [];
    for (var i = 0; i <= n; i++) out.push(orbit(b, E, solveF(-T + 2 * T * i / n, a, e)));
    return out;
  }
  function aim(u) { return BMAX * Math.sqrt(u); }                        /* shoot uniformly into a disk of radius BMAX */
  /* expected number between angles t0 and t1 when N are shot into the disk */
  function expected(N, t0, t1, E) {
    var b0 = t0 <= 0 ? BMAX : Math.min(BMAX, impact(t0, E)), b1 = t1 >= Math.PI ? 0 : Math.min(BMAX, impact(t1, E));
    return N * (b0 * b0 - b1 * b1) / (BMAX * BMAX);
  }

  /* The formula as a number per width w (rad) under the same conditions. Not cut off at small angles, so the curve can continue beyond the region aimed at */
  function perWidth(N, th, w, E) { var a = dist(E) / 2, s = Math.sin(th / 2); return N * a * a / (BMAX * BMAX) * Math.cos(th / 2) / (s * s * s) * w; }
  function thetaMin(E) { return theta(BMAX, E); }                        /* angle at the edge of the region aimed at = smallest angle that appears */
  function passing(n) { return n * (Math.pow(R_ATOM / BMAX, 2) - 1); }    /* number passing outside while n enter the region, for uniform shooting over the cross section of the atom */

  /* ---- form factors ---- */
  var TARGET = {
    point: { M: MP, R: 0, F: function () { return 1; } },
    proton: { M: MP, R: RP, F: function (q) { var Q = q * HBARC; return Math.pow(1 + Q * Q / LAM2, -2); } },
    gold: { M: A_AU * MP, R: R_AU, F: function (q) { return ball(q * R_AU); } }
  };
  function ball(x) { return Math.abs(x) < 0.02 ? 1 - x * x / 10 : 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x); }
  function lambdabar(E) { return HBARC / E; }                            /* ƛ = ħc/(pc). Electron mass neglected (E ≫ 0.511 MeV) */
  function momentum(E, th, M) { var s = Math.sin(th / 2), Ep = E / (1 + 2 * E * s * s / M); return 2 * s * Math.sqrt(E * Ep) / HBARC; }   /* momentum transfer q [1/fm], including target recoil */
  function strength(name, E, th) { var t = TARGET[name], f = t.F(momentum(E, th, t.M)); return f * f; }      /* intensity F² with a point target = 1 */
  function j0(x) {
    x = Math.abs(x); var y, z, p, q;
    if (x < 8) { y = x * x; p = 57568490574 + y * (-13362590354 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * -184.9052456)))); q = 57568490411 + y * (1029532985 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y)))); return p / q; }
    z = 8 / x; y = z * z; p = 1 + y * (-0.1098628627e-2 + y * (0.2734510407e-4 + y * (-0.2073370639e-5 + y * 0.2093887211e-6))); q = -0.1562499995e-1 + y * (0.1430488765e-3 + y * (-0.6911147651e-5 + y * (0.7621095161e-6 - y * 0.934935152e-7)));
    return Math.sqrt(0.636619772 / x) * (Math.cos(x - 0.785398164) * p - z * Math.sin(x - 0.785398164) * q);
  }
  /* charge distribution summed along the depth and blurred with a Gaussian of width s (value at radius r) */
  function blurred(name, s, r) {
    if (name === 'point') return Math.exp(-r * r / (2 * s * s)) / (2 * Math.PI * s * s);
    var F = TARGET[name].F, qm = 5 / s, n = Math.min(2400, Math.max(500, Math.ceil(qm * (r + 2 * TARGET[name].R) * 1.6))), h = qm / n, sum = 0;
    for (var i = 1; i <= n; i++) { var q = (i - 0.5) * h; sum += F(q) * Math.exp(-q * q * s * s / 2) * j0(q * r) * q; }
    return sum * h / (2 * Math.PI);
  }

  g.EPP_SCATTERING = { KE2: KE2, HBARC: HBARC, R_AU: R_AU, R_ATOM: R_ATOM, BMAX: BMAX, RP: RP, DEG: DEG, TARGET: TARGET,
    dist: dist, theta: theta, impact: impact, closest: closest, dsdo: dsdo, thetaThomson: thetaThomson, orbit: orbit, track: track, aim: aim, expected: expected, perWidth: perWidth, thetaMin: thetaMin, passing: passing,
    ball: ball, lambdabar: lambdabar, momentum: momentum, strength: strength, j0: j0, blurred: blurred };
})(typeof window !== 'undefined' ? window : globalThis);
