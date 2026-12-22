/* running.model.js - running coupling constants (QED and QCD, one loop) and the quark-pair potential (pure functions, no DOM)
   Units: energy GeV, length fm. Distance and energy are related by Q = ħc/r */
(function (g) {
  'use strict';
  var HBARC = 0.197327;                    /* ħc [GeV fm] */
  var ALPHA0 = 1 / 137.036, ME = 0.51099895e-3, MZ = 91.188;
  var ALPHAS_Z = 0.118, MB = 4.18, MC = 1.27;
  var INV_MZ_ALL = 128.95;                 /* 1/α(m_Z) with all charged fermions: value quoted from Section 10.6.4 (not computed here) */
  var A = 0.103, SIGMA = 0.925, E_PAIR = 0.66;   /* (4/3)α_s ħc [GeV fm], string tension [GeV/fm], energy of a new pair [GeV]; Figure 3.6 of the textbook */
  var N_PER_GEVFM = 1.602177e5, G0 = 9.80665;    /* 1 GeV/fm = 1.602×10⁵ N */

  function Q(r) { return HBARC / r; }
  function dist(q) { return HBARC / q; }

  /* ---- QED: vacuum polarization by electron-positron pairs only (one loop), with the x integral of the text done analytically. >= 0, larger for larger Q */
  function piHat(q) {
    var a = 4 * ME * ME / (q * q);
    if (a > 4e3) return ALPHA0 / (15 * Math.PI) * 4 / a;          /* Q << m_e: first term of the expansion, to avoid cancellation */
    var s = Math.sqrt(1 + a);
    return ALPHA0 / (3 * Math.PI) * (a - 5 / 3 + (1 - a / 2) * s * Math.log((s + 1) * (s + 1) / a));
  }
  function alphaRatio(r) { return 1 / (1 - piHat(Q(r))); }         /* α(r)/α(∞) */
  function alphaInv(r) { return 1 / (ALPHA0 * alphaRatio(r)); }    /* 1/α */

  /* ---- QCD */
  function beta0(nf) { return 11 - 2 * nf / 3; }
  function step(inv, q0, q1, nf) { return inv + beta0(nf) / (4 * Math.PI) * 2 * Math.log(q1 / q0); }
  /* 1/α_s(Q). Without nf: the real world (quark flavors 5 → 4 → 3 at m_b and m_c; stays 5 above m_Z) */
  function alphasInv(q, nf) {
    var inv = 1 / ALPHAS_Z;
    if (nf != null) return step(inv, MZ, q, nf);
    if (q >= MB) return step(inv, MZ, q, 5);
    inv = step(inv, MZ, MB, 5); if (q >= MC) return step(inv, MB, q, 4);
    inv = step(inv, MB, MC, 4); return step(inv, MC, q, 3);
  }
  function alphas(q, nf) { var v = alphasInv(q, nf); return v > 0 ? 1 / v : Infinity; }
  function flavors(q) { return q >= MB ? 5 : q >= MC ? 4 : 3; }

  /* ---- starts of the columns of pairs in the picture: column k = 0…n−1 starts at the distance where the screening so far is exactly (k+½)/n */
  function screenStarts(n, r0) {
    var tot = piHat(Q(r0)), out = [];
    for (var k = 0; k < n; k++) {
      var want = tot * (1 - (k + 0.5) / n), lo = Math.log(r0), hi = Math.log(1e6);
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (piHat(Q(Math.exp(m))) > want) lo = m; else hi = m; }
      out.push(Math.exp((lo + hi) / 2));
    }
    return out;
  }
  /* Columns of pairs in the picture. From the head position of each column (length from the center) outward, pairs are placed at intervals of step.
     Pair m has its near end at heads+m·step and its far end at heads+(m+1)·step. The near and far ends of neighboring pairs are at the same distance (side puts them left and right)
     → for any sphere beyond the head, the total of one column is one near end */
  function columns(heads, R, step) {
    var out = [];
    heads.forEach(function (h, k) { for (var m = 0; h + m * step <= R || m === 0; m++) out.push({ col: k, m: m, side: m % 2 ? -1 : 1, near: h + m * step, far: h + (m + 1) * step }); });
    return out;
  }
  function countInside(pairs, rho) { var a = 0, b = 0; pairs.forEach(function (p) { if (p.near <= rho) a++; if (p.far <= rho) b++; }); return { near: a, far: b, net: a - b }; }
  /* The QCD cloud in the picture: marks (gluons) for the added effect 11, from r0 to r1 at equal steps on a log scale */
  function cloudStarts(n, r0, r1) { var out = []; for (var k = 0; k < n; k++) out.push(r0 * Math.pow(r1 / r0, (k + 0.5) / n)); return out; }
  function quarkTerm(nf) { return 2 * nf / 3; }                    /* subtracted effect (second term of β₀ = 11 − 2n_f/3) */
  /* Subtracted effect accumulated from r0 to r. Over the whole range r0-r1 it is 2n_f/3 for constant n_f. nf = null: the real world (5 → 4 → 3) */
  function quarkSum(r, nf, r0, r1) {
    var L = Math.log(r1 / r0); if (nf != null) return quarkTerm(nf) * Math.log(r / r0) / L;
    var c = dist(MC), b = dist(MB), part = function (x, y) { return Math.max(0, Math.log(Math.min(r, y) / x)); };
    return (quarkTerm(5) * part(r0, b) + (r > b ? quarkTerm(4) * part(b, c) : 0) + (r > c ? quarkTerm(3) * part(c, 1e9) : 0)) / L;
  }
  /* Head distances of the subtracting marks: where the accumulated amount reaches ½, 1½, 2½ … */
  function quarkStarts(nf, r0, r1) {
    var out = [], tot = quarkSum(r1, nf, r0, r1);
    for (var k = 0; k + 0.5 < tot; k++) { var lo = Math.log(r0), hi = Math.log(r1); for (var i = 0; i < 50; i++) { var m = (lo + hi) / 2; if (quarkSum(Math.exp(m), nf, r0, r1) < k + 0.5) lo = m; else hi = m; } out.push(Math.exp(hi)); }
    return out;
  }

  /* ---- quark-pair potential */
  function V(r) { return -A / r + SIGMA * r; }                     /* [GeV] */
  function F(r) { return A / (r * r) + SIGMA; }                    /* attractive force dV/dr [GeV/fm] */
  function breakR() { return (E_PAIR + Math.sqrt(E_PAIR * E_PAIR + 4 * SIGMA * A)) / (2 * SIGMA); }
  function ton(f) { return f * N_PER_GEVFM / G0 / 1000; }          /* GeV/fm → tonne-force */
  /* electric force (electron and positron) */
  function Ve(r) { return -ALPHA0 * HBARC / r; }
  function Fe(r) { return ALPHA0 * HBARC / (r * r); }
  /* Field lines of the point charges + (−h, 0) and − (+h, 0) in a plane containing the axis. Traced from the starting angle th to the − charge or out of the frame */
  function fieldLine(h, th, stepLen, lim) {
    var x = -h + stepLen * Math.cos(th), y = stepLen * Math.sin(th), p = [[x, y]];
    function dir(x, y) {
      var a = x + h, b = x - h, ra = Math.pow(a * a + y * y, 1.5), rb = Math.pow(b * b + y * y, 1.5), ex = a / ra - b / rb, ey = y / ra - y / rb, n = Math.hypot(ex, ey) || 1;
      return [ex / n, ey / n];
    }
    for (var i = 0; i < 900; i++) {
      var d = dir(x, y), e = dir(x + d[0] * stepLen / 2, y + d[1] * stepLen / 2);
      x += e[0] * stepLen; y += e[1] * stepLen; p.push([x, y]);
      if (Math.hypot(x - h, y) < 1.2 * stepLen || Math.abs(x) > lim || Math.abs(y) > lim) break;
    }
    return p;
  }

  g.EPP_RUNNING = { HBARC: HBARC, ALPHA0: ALPHA0, ME: ME, MZ: MZ, ALPHAS_Z: ALPHAS_Z, MB: MB, MC: MC, INV_MZ_ALL: INV_MZ_ALL, A: A, SIGMA: SIGMA, E_PAIR: E_PAIR,
    Q: Q, dist: dist, piHat: piHat, alphaRatio: alphaRatio, alphaInv: alphaInv, beta0: beta0, alphasInv: alphasInv, alphas: alphas, flavors: flavors,
    screenStarts: screenStarts, cloudStarts: cloudStarts, columns: columns, countInside: countInside, quarkTerm: quarkTerm, quarkSum: quarkSum, quarkStarts: quarkStarts, V: V, F: F, breakR: breakR, ton: ton, Ve: Ve, Fe: Fe, fieldLine: fieldLine };
})(typeof window !== 'undefined' ? window : globalThis);
