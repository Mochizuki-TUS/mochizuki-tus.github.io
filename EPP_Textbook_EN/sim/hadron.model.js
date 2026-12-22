/* hadron.model.js - building hadrons from quarks. Pure functions, no DOM. Units: masses in MeV, charges in e */
(function (g) {
  'use strict';
  /* Quarks (Tables 2.6 and 5.6): bare = MS-bar at 2 GeV, dressed = constituent quark mass (Section 7.6.3) */
  var QUARK = {
    u: { Q: 2 / 3, I3: 1 / 2, Y: 1 / 3, S: 0, bare: 2.16, dressed: 336 },
    d: { Q: -1 / 3, I3: -1 / 2, Y: 1 / 3, S: 0, bare: 4.67, dressed: 336 },
    s: { Q: -1 / 3, I3: 0, Y: -2 / 3, S: -1, bare: 93.4, dressed: 510 }
  };
  /* Table of particles. q: quark content (mesons: [quark, antiquark] pairs), x: sideways shift of states that share the center */
  function P(id, name, jp, I3, Y, mass, q, x) { return { id: id, name: name, jp: jp, I3: I3, Y: Y, mass: mass, q: q, x: x || 0 }; }
  var KIND = {
    oct: { baryon: true, spin: '1/2', list: [
      P('p', 'p', 'proton', 0.5, 1, 938.272, ['duu']), P('n', 'n', 'neutron', -0.5, 1, 939.565, ['ddu']),
      P('Lam', 'Λ', 'lambda hyperon', 0, 0, 1115.68, ['dsu'], -1),
      P('Sp', 'Σ^{+}', 'sigma hyperon', 1, 0, 1189.37, ['suu']), P('S0', 'Σ^{0}', 'sigma hyperon', 0, 0, 1192.64, ['dsu'], 1), P('Sm', 'Σ^{−}', 'sigma hyperon', -1, 0, 1197.45, ['dds']),
      P('X0', 'Ξ^{0}', 'xi hyperon', 0.5, -1, 1314.86, ['ssu']), P('Xm', 'Ξ^{−}', 'xi hyperon', -0.5, -1, 1321.71, ['dss'])] },
    dec: { baryon: true, spin: '3/2', list: [
      P('Dpp', 'Δ^{++}', 'delta baryon', 1.5, 1, 1232, ['uuu']), P('Dp', 'Δ^{+}', 'delta baryon', 0.5, 1, 1232, ['duu']), P('D0', 'Δ^{0}', 'delta baryon', -0.5, 1, 1232, ['ddu']), P('Dm', 'Δ^{−}', 'delta baryon', -1.5, 1, 1232, ['ddd']),
      P('Ssp', 'Σ^{*+}', 'Σ^{*} baryon', 1, 0, 1385, ['suu']), P('Ss0', 'Σ^{*0}', 'Σ^{*} baryon', 0, 0, 1385, ['dsu']), P('Ssm', 'Σ^{*−}', 'Σ^{*} baryon', -1, 0, 1385, ['dds']),
      P('Xs0', 'Ξ^{*0}', 'Ξ^{*} baryon', 0.5, -1, 1533, ['ssu']), P('Xsm', 'Ξ^{*−}', 'Ξ^{*} baryon', -0.5, -1, 1533, ['dss']),
      P('Om', 'Ω^{−}', 'omega baryon', 0, -2, 1672.45, ['sss'])] },
    ps: { baryon: false, spin: '0', list: [
      P('pip', 'π^{+}', 'π meson', 1, 0, 139.570, ['ud']), P('pi0', 'π^{0}', 'π meson', 0, 0, 134.977, ['uu', 'dd'], -1), P('pim', 'π^{−}', 'π meson', -1, 0, 139.570, ['du']),
      P('Kp', '*K*^{+}', '*K* meson', 0.5, 1, 493.677, ['us']), P('K0', '*K*^{0}', '*K* meson', -0.5, 1, 497.611, ['ds']),
      P('Km', '*K*^{−}', '*K* meson', -0.5, -1, 493.677, ['su']), P('K0b', '*K\u0304*^{0}', '*K* meson', 0.5, -1, 497.611, ['sd']),
      P('eta', 'η', 'η meson', 0, 0, 547.862, ['uu', 'dd', 'ss']), P('etap', 'η′', 'η′ meson', 0, 0, 957.78, ['uu', 'dd', 'ss'], 1)] },
    vec: { baryon: false, spin: '1', list: [
      P('rhop', 'ρ^{+}', 'ρ meson', 1, 0, 775.11, ['ud']), P('rho0', 'ρ^{0}', 'ρ meson', 0, 0, 775.26, ['uu', 'dd'], -1), P('rhom', 'ρ^{−}', 'ρ meson', -1, 0, 775.11, ['du']),
      P('Ksp', '*K*^{*+}', '*K*^{*} meson', 0.5, 1, 891.67, ['us']), P('Ks0', '*K*^{*0}', '*K*^{*} meson', -0.5, 1, 895.55, ['ds']),
      P('Ksm', '*K*^{*−}', '*K*^{*} meson', -0.5, -1, 891.67, ['su']), P('Ks0b', '*K\u0304*^{*0}', '*K*^{*} meson', 0.5, -1, 895.55, ['sd']),
      P('ome', 'ω', 'ω meson', 0, 0, 782.66, ['uu', 'dd']), P('phi', 'φ', 'φ meson', 0, 0, 1019.461, ['ss'], 1)] }
  };
  /* Add up the chosen quarks. For mesons the second one is an antiquark (all quantum numbers change sign) */
  function assemble(kind, qs) {
    var K = KIND[kind], n = K.baryon ? 3 : 2, Q = 0, S = 0, x = 0, y = 0, path = [[0, 0]], parts = [];
    for (var i = 0; i < n; i++) {
      var q = QUARK[qs[i]], sg = !K.baryon && i === 1 ? -1 : 1;
      Q += sg * q.Q; S += sg * q.S; x += sg * q.I3; y += sg * q.Y; path.push([x, y]); parts.push(sg * q.Q);
    }
    var key = K.baryon ? qs.slice(0, 3).sort().join('') : qs[0] + qs[1];
    return { Q: Math.round(Q), S: S === 0 ? 0 : S, I3: Math.round(2 * x) / 2, Y: Math.round(y), path: path, parts: parts, members: K.list.filter(function (p) { return p.q.indexOf(key) >= 0; }) };
  }

  /* Color arrows: the values (T3, T8) of SU(3). r, g, b have the same length, 120 degrees apart, and add up to 0. Anticolors are reversed */
  var CW = { r: [0.5, Math.sqrt(3) / 6], g: [-0.5, Math.sqrt(3) / 6], b: [0, -Math.sqrt(3) / 3] };
  /* A state is [{c:'r', anti:false}, ...] */
  function st(txt) { return txt.split(' ').map(function (t) { return { c: t[0], anti: t.length > 1 }; }); }
  function weight(parts) { var x = 0, y = 0; parts.forEach(function (p) { var w = CW[p.c], s = p.anti ? -1 : 1; x += s * w[0]; y += s * w[1]; }); return [x, y]; }
  var SETS = {
    rgb: { start: 'r g b', pairs: [[0, 1], [1, 2], [0, 1], [1, 2], [0, 1], [1, 2]], white: true },
    rrg: { start: 'r r g', pairs: [[1, 2], [0, 1], [0, 1], [1, 2]], white: false },
    rR: { start: 'r r-', pairs: [['g'], ['b'], ['r']], white: true },
    rG: { start: 'r g-', pairs: [[0, 1], [0, 1]], white: false },
    rg: { start: 'r g', pairs: [[0, 1], [0, 1]], white: false },
    r: { start: 'r', pairs: [[0, 0]], white: false }
  };
  /* The exchanges, one entry per step: before, mid (just after emission), after, gluon ([color, anticolor], empty if colors do not change), from, to */
  function history(key) {
    var s = st(SETS[key].start), out = [];
    SETS[key].pairs.forEach(function (p) {
      var b = s.map(function (q) { return q; }), mid = b.slice(), a = b.slice(), gl = [], i = 0, j = 1;
      if (key === 'rR') { mid[0] = { c: p[0], anti: false }; a[0] = mid[0]; a[1] = { c: p[0], anti: true }; gl = [{ c: b[0].c, anti: false }, { c: p[0], anti: true }]; }
      else if (key === 'r') { j = 0; mid[0] = { c: 'g', anti: false }; gl = [{ c: 'r', anti: false }, { c: 'g', anti: true }]; }
      else if (key !== 'rG') { i = p[0]; j = p[1]; mid[i] = b[j]; a[i] = b[j]; a[j] = b[i]; gl = [{ c: b[i].c, anti: false }, { c: b[j].c, anti: true }]; }
      out.push({ before: b, mid: mid, after: a, gluon: gl, from: i, to: j }); s = a;
    });
    return out;
  }
  function word(s) { return s.map(function (q) { return q.c + (q.anti ? '-' : ''); }).join(' '); }
  /* Color-singlet superpositions (Sections 3.3.6 and 7.6): 6 antisymmetric terms for baryons, 3 terms for mesons (overall factors 1/sqrt6 and 1/sqrt3 left out) */
  var TERMS = {
    rgb: [['r g b', 1], ['g b r', 1], ['b r g', 1], ['g r b', -1], ['b g r', -1], ['r b g', -1]],
    rR: [['r r-', 1], ['g g-', 1], ['b b-', 1]],
    rrg: [['r r g', 0], ['r g r', 0], ['g r r', 0]], rG: [['r g-', 0]], rg: [['r g', 0], ['g r', 0]], r: [['r', 0]]
  };

  /* M = sum m_i + A sum S_i.S_j/(m_i m_j) (Section 7.6.4). a = A/m_q^2 in MeV (m_q = 336 MeV). like: the pair of the same kind, odd: the remaining quark, pair: total spin of the pair (0 or 1) */
  var BARYON = [
    { id: 'N', name: 'N', quarks: 'uud', ns: 0, J: 0.5, pair: 1, like: 'u', odd: 'u', exp: (938.272 + 939.565) / 2 },
    { id: 'Lam', name: 'Λ', quarks: 'uds', ns: 1, J: 0.5, pair: 0, like: 'u', odd: 's', exp: 1115.68 },
    { id: 'Sig', name: 'Σ', quarks: 'uds', ns: 1, J: 0.5, pair: 1, like: 'u', odd: 's', exp: (1189.37 + 1192.64 + 1197.45) / 3 },
    { id: 'Xi', name: 'Ξ', quarks: 'uss', ns: 2, J: 0.5, pair: 1, like: 's', odd: 'u', exp: (1314.86 + 1321.71) / 2 },
    { id: 'Del', name: 'Δ', quarks: 'uud', ns: 0, J: 1.5, pair: 1, like: 'u', odd: 'u', exp: 1232 },
    { id: 'SigS', name: 'Σ^{*}', quarks: 'uds', ns: 1, J: 1.5, pair: 1, like: 'u', odd: 's', exp: 1385 },
    { id: 'XiS', name: 'Ξ^{*}', quarks: 'uss', ns: 2, J: 1.5, pair: 1, like: 's', odd: 'u', exp: 1533 },
    { id: 'Om', name: 'Ω', quarks: 'sss', ns: 3, J: 1.5, pair: 1, like: 's', odd: 's', exp: 1672.45 }
  ];
  /* Expectation values of the spin products: the like pair, and the two pairs with the remaining quark (cross) */
  function dots(b) { var p = b.pair * (b.pair + 1), like = (p - 1.5) / 2, all = (b.J * (b.J + 1) - 2.25) / 2; return { like: like, cross: all - like }; }
  function mass(b, ms, a) {
    var mu = QUARK.u.dressed, m = { u: mu, s: ms }, d = dots(b), L = m[b.like], O = m[b.odd], sum = 2 * L + O, spin = a * mu * mu * (d.like / (L * L) + d.cross / (L * O));
    return { sum: sum, spin: spin, total: sum + spin };
  }
  function bare(b) { return b.quarks.split('').reduce(function (t, q) { return t + QUARK[q].bare; }, 0); }
  /* LIFT: the same amount added to all 8 baryons for comparing differences (mean of measured - calculated) */
  function find(id) { return BARYON.filter(function (b) { return b.id === id; })[0]; }

  g.EPP_HADRON = { QUARK: QUARK, KIND: KIND, assemble: assemble, CW: CW, st: st, weight: weight, SETS: SETS, history: history, word: word, TERMS: TERMS, BARYON: BARYON, dots: dots, mass: mass, bare: bare, find: find, MS: 510, A: 195, LIFT: 82 };
})(typeof window !== 'undefined' ? window : globalThis);
