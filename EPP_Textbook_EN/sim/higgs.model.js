/* higgs.model.js — spontaneous symmetry breaking and mass (pure functions, no DOM)
   Scene 1: V = −μ²|φ|² + λ|φ|⁴, φ = (φ1 + iφ2)/√2 (Section 13.7.2). Scaled so that λ = 1 (no units)
   Scene 2: mass and energy in GeV, length in fm (weak force) and nm (superconductor) */
(function (g) {
  'use strict';
  var LAMBDA = 1;
  /* r = √(φ1² + φ2²), i.e. |φ|² = r²/2 */
  function V(r, mu2) { var s = r * r / 2; return -mu2 * s + LAMBDA * s * s; }
  function dV(r, mu2) { return -mu2 * r + LAMBDA * r * r * r; }
  function vev(mu2) { return mu2 > 0 ? Math.sqrt(mu2 / LAMBDA) : 0; }                 /* radius of the valley bottom, v = μ/√λ */
  /* curvature at the minimum = mass squared. Broken: 0 along the valley, 2μ² up the wall. Symmetric: −μ² for both */
  function masses(mu2) { return mu2 > 0 ? { along: 0, climb: Math.sqrt(2 * mu2) } : { along: Math.sqrt(-mu2), climb: Math.sqrt(-mu2) }; }
  /* outer radius where V(r) = top (where the surface is cut) */
  function rim(mu2, top) { return Math.sqrt((mu2 + Math.sqrt(mu2 * mu2 + 4 * LAMBDA * top)) / LAMBDA); }

  /* Equation of motion of a uniform field, φ_i'' = −∂V/∂φ_i − Γ φ_i', solved by fourth-order Runge–Kutta.
     p0 = [φ1, φ2, φ1', φ2']. Returns [φ1, φ2, φ1', φ2'] at n+1 equally spaced times */
  function deriv(p, mu2, G) {
    var k = mu2 - LAMBDA * (p[0] * p[0] + p[1] * p[1]);
    return [p[2], p[3], k * p[0] - G * p[2], k * p[1] - G * p[3]];
  }
  function roll(p0, mu2, G, T, n) {
    var out = [p0.slice()], p = p0.slice(), sub = Math.max(1, Math.ceil(T / n / 0.05)), h = T / n / sub;
    function add(a, b, c) { return a.map(function (x, i) { return x + c * b[i]; }); }
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < sub; j++) {
        var a = deriv(p, mu2, G), b = deriv(add(p, a, h / 2), mu2, G), c = deriv(add(p, b, h / 2), mu2, G), d = deriv(add(p, c, h), mu2, G);
        p = p.map(function (x, k) { return x + h / 6 * (a[k] + 2 * b[k] + 2 * c[k] + d[k]); });
      }
      out.push(p.slice());
    }
    return out;
  }
  function energy(p, mu2) { return 0.5 * (p[2] * p[2] + p[3] * p[3]) + V(Math.hypot(p[0], p[1]), mu2); }

  /* ---- masses ---- */
  var V0 = 246.2;                  /* vacuum expectation value [GeV] (Section 13.8.3) */
  var HBARC = 197.327;             /* ħc [MeV fm] = [eV nm] */
  var LL_PB = 39;                  /* penetration depth of Pb [nm] (Table 13.5) */
  /* Masses of Table 13.3 [GeV]. k = mass ÷ v: y_f/√2 for fermions, g/2 for W, √(g²+g′²)/2 for Z, √(2λ) for Higgs */
  var LIST = [
    { id: 'e', name: 'Electron', sym: '*e*', m: 0.000511, kind: 'f' },
    { id: 'mu', name: 'Muon', sym: '*μ*', m: 0.10566, kind: 'f' },
    { id: 'tau', name: 'Tau', sym: '*τ*', m: 1.77686, kind: 'f' },
    { id: 'b', name: 'Bottom', sym: '*b*', m: 4.18, kind: 'f' },
    { id: 'W', name: 'W', sym: '*W*', m: 80.377, kind: 'g' },
    { id: 'Z', name: 'Z', sym: '*Z*', m: 91.188, kind: 'g' },
    { id: 'H', name: 'Higgs boson', sym: '*H*', m: 125.25, kind: 'h' },
    { id: 't', name: 'Top', sym: '*t*', m: 172.7, kind: 'f' }
  ];
  LIST.forEach(function (p) { p.k = p.m / V0; });
  function get(id) { return LIST.filter(function (p) { return p.id === id; })[0]; }
  function mass(k, v) { return k * v; }
  /* How to read the line m = k v. Ordinary scale: the slope is v. Log-log scale: the slope is 1 for any v, and the height at coupling 1 is v (changing v shifts the line up or down) */
  function reading(log, v) { return log ? { by: 'height', word: 'height', at: 1, value: mass(1, v) } : { by: 'slope', word: 'slope', run: 0.1, rise: mass(0.1, v), value: v }; }
  function yukawa(k) { return Math.SQRT2 * k; }                     /* y_f = √2 m_f/v */
  function gauge() { return 2 * get('W').k; }                       /* g = 2 m_W/v */
  function quartic() { var k = get('H').k; return k * k / 2; }      /* λ = m_H²/2v² */
  function reachW(v) { return v > 0 ? HBARC / 1000 / mass(get('W').k, v) : Infinity; }        /* ħ/(m_W c) [fm] */
  function reachPb(v) { return v > 0 ? LL_PB * V0 / v : Infinity; }                           /* penetration depth ∝ 1/|Ψ|, scaled by the same ratio [nm] */
  function photonPb() { return HBARC / LL_PB; }                                               /* photon mass inside Pb [eV] */
  function decay(x) { return Math.exp(-x); }
  g.EPP_HIGGS = { LAMBDA: LAMBDA, V: V, dV: dV, vev: vev, masses: masses, rim: rim, roll: roll, energy: energy,
    V0: V0, HBARC: HBARC, LL_PB: LL_PB, LIST: LIST, get: get, mass: mass, reading: reading, yukawa: yukawa, gauge: gauge, quartic: quartic, reachW: reachW, reachPb: reachPb, photonPb: photonPb, decay: decay };
})(typeof window !== 'undefined' ? window : globalThis);
