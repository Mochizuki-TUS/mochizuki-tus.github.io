/* reaction.model.js - conservation-law checks and the geometry of Feynman diagrams (pure functions, no DOM).
   Rules: Section 3.5.2. Quantum numbers and masses: Table 3.7, Section 3.5.3, Appendix E. Mass in MeV/c^2, lifetime in s */
(function (g) {
  'use strict';
  /* ---------------- particles: q charge, b baryon number, le/lm/lt lepton numbers by generation, s strangeness, m mass, j2 twice the spin, c eigenvalue of charge conjugation (if any) */
  function P(name, say, kind, q, b, le, lm, lt, s, m, j2, c) { return { name: name, say: say, kind: kind, q: q, b: b, le: le, lm: lm, lt: lt, s: s, m: m, j2: j2, c: c || 0 }; }
  var PART = {
    gamma: P('γ', 'photon', 'photon', 0, 0, 0, 0, 0, 0, 0, 2, -1),
    'e-': P('*e*^{−}', 'electron', 'lepton', -1, 0, 1, 0, 0, 0, 0.511, 1),
    'e+': P('*e*^{+}', 'positron', 'lepton', 1, 0, -1, 0, 0, 0, 0.511, 1),
    nue: P('ν_{e}', 'electron neutrino', 'nu', 0, 0, 1, 0, 0, 0, 0, 1),
    anue: P('ν̄_{e}', 'electron antineutrino', 'nu', 0, 0, -1, 0, 0, 0, 0, 1),
    'mu-': P('μ^{−}', 'muon', 'lepton', -1, 0, 0, 1, 0, 0, 105.658, 1),
    'mu+': P('μ^{+}', 'antimuon', 'lepton', 1, 0, 0, -1, 0, 0, 105.658, 1),
    numu: P('ν_{μ}', 'muon neutrino', 'nu', 0, 0, 0, 1, 0, 0, 0, 1),
    anumu: P('ν̄_{μ}', 'muon antineutrino', 'nu', 0, 0, 0, -1, 0, 0, 0, 1),
    'tau-': P('τ^{−}', 'tau', 'lepton', -1, 0, 0, 0, 1, 0, 1776.86, 1),
    nutau: P('ν_{τ}', 'tau neutrino', 'nu', 0, 0, 0, 0, 1, 0, 0, 1),
    'pi+': P('π^{+}', 'π⁺ meson', 'meson', 1, 0, 0, 0, 0, 0, 139.570, 0),
    pi0: P('π^{0}', 'π⁰ meson', 'meson', 0, 0, 0, 0, 0, 0, 134.977, 0, 1),
    'pi-': P('π^{−}', 'π⁻ meson', 'meson', -1, 0, 0, 0, 0, 0, 139.570, 0),
    'K+': P('*K*^{+}', 'K⁺ meson', 'meson', 1, 0, 0, 0, 0, 1, 493.677, 0),
    K0: P('*K*^{0}', 'K⁰ meson', 'meson', 0, 0, 0, 0, 0, 1, 497.611, 0),
    'K-': P('*K*^{−}', 'K⁻ meson', 'meson', -1, 0, 0, 0, 0, -1, 493.677, 0),
    rho0: P('ρ^{0}', 'ρ⁰ meson', 'meson', 0, 0, 0, 0, 0, 0, 775.3, 2, -1),
    p: P('*p*', 'proton', 'baryon', 1, 1, 0, 0, 0, 0, 938.272, 1),
    pbar: P('*p̄*', 'antiproton', 'baryon', -1, -1, 0, 0, 0, 0, 938.272, 1),
    n: P('*n*', 'neutron', 'baryon', 0, 1, 0, 0, 0, 0, 939.565, 1),
    Lambda: P('Λ', 'Λ particle', 'baryon', 0, 1, 0, 0, 0, -1, 1115.68, 1),
    'Sigma+': P('Σ^{+}', 'Σ⁺ particle', 'baryon', 1, 1, 0, 0, 0, -1, 1189.37, 1),
    Sigma0: P('Σ^{0}', 'Σ⁰ particle', 'baryon', 0, 1, 0, 0, 0, -1, 1192.64, 1),
    'Sigma-': P('Σ^{−}', 'Σ⁻ particle', 'baryon', -1, 1, 0, 0, 0, -1, 1197.45, 1),
    Xi0: P('Ξ^{0}', 'Ξ⁰ particle', 'baryon', 0, 1, 0, 0, 0, -2, 1314.86, 1),
    'Xi-': P('Ξ^{−}', 'Ξ⁻ particle', 'baryon', -1, 1, 0, 0, 0, -2, 1321.71, 1),
    'Omega-': P('Ω^{−}', 'Ω⁻ particle', 'baryon', -1, 1, 0, 0, 0, -3, 1672.45, 3),
    'Delta++': P('Δ^{++}', 'Δ⁺⁺ particle', 'baryon', 2, 1, 0, 0, 0, 0, 1232, 3)
  };
  /* measured lifetimes [s] and limits: Table 3.2, Table 3.8, Section 3.4.2, Exercise 3.7 */
  var TAU = {
    'n>p,e-,anue': 878.4, 'mu->e-,anue,numu': 2.197e-6, 'pi+>mu+,numu': 2.603e-8, 'pi0>gamma,gamma': 8.43e-17, 'Sigma0>Lambda,gamma': 7.4e-20,
    'Delta++>p,pi+': 5.6e-24, 'rho0>pi+,pi-': 4.5e-24, 'Lambda>p,pi-': 2.62e-10, 'Sigma->n,pi-': 1.479e-10, 'Omega->Xi0,pi-': 8.21e-11, 'K+>pi+,pi0': 1.238e-8
  };
  var NOTFOUND = {
    'p>e+,pi0': 'searched for but never seen; the lifetime is longer than 2.4×10^{34} years', 'mu->e-,gamma': 'searched for but never seen; the fraction is less than 3.1×10^{−13}',
    'mu->e-,e+,e-': 'searched for but never seen; the fraction is less than 1.0×10^{−12}', 'pi0>gamma,gamma,gamma': 'searched for but never seen; the fraction is less than 3.1×10^{−8}',
    'Xi->n,pi-': 'searched for but never seen; the fraction is less than 1.9×10^{−5}', 'e->nue,gamma': 'searched for but never seen; the lifetime is longer than 6.6×10^{28} years'
  };
  var BAND = { strong: [-24, -22], em: [-20, -16], weak: [-13, 3] };   /* typical decay times of Table 3.1 (powers of ten) */
  function keyOf(a, b) { function norm(x) { return x.slice().sort().join(','); } return norm(a) + '>' + norm(b); }
  function lookup(table, a, b) { var k = keyOf(a, b), r = null; Object.keys(table).forEach(function (t) { var i = t.indexOf('>'), q = [t.slice(0, i), t.slice(i + 1)]; if (keyOf(q[0].split(','), q[1].split(',')) === k) r = table[t]; }); return r; }
  function sum(ids, f) { var s = 0; ids.forEach(function (i) { s += PART[i][f]; }); return s; }

  /* ---------------- check. a: ids before, b: ids after.
     Returns {state:'ok'|'empty'|'same', rows, broken, verdict:'yes'|'no'|'rare', force, why, decay, tau, notfound};
     rows: {key, label, before, after, mark:'ok'|'bad'|'warn'}; the energy row holds the sums of the masses */
  function check(a, b) {
    if (!a.length || !b.length) return { state: 'empty', rows: [], broken: [] };
    var all = a.concat(b), decay = a.length === 1, rows = [], K = function (i) { return PART[i].kind; };
    if (decay && b.length === 1 && a[0] === b[0]) return { state: 'same', rows: [], broken: [] };
    /* 1. energy: in a decay the parent must be heavier than the daughters together; in a collision the motion can supply the difference.
       Merging into one particle needs that particle to be heavier than the sum before (momentum must match too) */
    var m0 = sum(a, 'm'), m1 = sum(b, 'm'), okE = decay ? b.length > 1 && m0 > m1 : b.length > 1 || m1 > m0;
    rows.push({ key: 'energy', label: 'Energy', before: m0, after: m1, mark: okE ? 'ok' : 'bad', single: b.length === 1 });
    /* 2 to 4. sums that must be equal */
    [['q', 'Charge'], ['b', 'Baryon number'], ['le', 'Electron number'], ['lm', 'Muon number'], ['lt', 'Tau number']].forEach(function (r) {
      if (r[0] === 'lt' && !all.some(function (i) { return PART[i].lt; })) return;
      var x = sum(a, r[0]), y = sum(b, r[0]); rows.push({ key: r[0], label: r[1], before: x, after: y, mark: x === y ? 'ok' : 'bad' });
    });
    var S0 = sum(a, 's'), S1 = sum(b, 's'), dS = S1 - S0;
    rows.push({ key: 's', label: 'Strangeness', before: S0, after: S1, mark: dS === 0 ? 'ok' : 'warn' });
    /* only photons and neutral mesons: product of the C eigenvalues (Example 4 of Section 3.5.3) */
    if (all.every(function (i) { return PART[i].c; })) {
      var prod = function (x) { return x.reduce(function (p, i) { return p * PART[i].c; }, 1); }, c0 = prod(a), c1 = prod(b);
      if (a.indexOf('pi0') >= 0 || a.indexOf('rho0') >= 0 || c0 !== c1) rows.push({ key: 'c', label: 'Sign of C', before: c0, after: c1, mark: c0 === c1 ? 'ok' : 'bad' });
    }
    /* angular momentum: spin 0 cannot split into spin 0 + photon, nor into a neutrino and its antineutrino (the row appears only when violated) */
    if (decay && PART[a[0]].j2 === 0 && b.length === 2) {
      var ph = b.filter(function (i) { return i === 'gamma'; }).length, sp0 = b.filter(function (i) { return PART[i].j2 === 0; }).length, nn = b.every(function (i) { return K(i) === 'nu'; });
      if ((ph === 1 && sp0 === 1) || nn) rows.push({ key: 'j', label: 'Angular momentum', before: null, after: null, mark: 'bad' });
    }
    var broken = rows.filter(function (r) { return r.mark === 'bad'; });
    var res = { state: 'ok', rows: rows, broken: broken, decay: decay, dS: dS, verdict: 'no', force: null, why: '', tau: null, notfound: lookup(NOTFOUND, a, b) };
    if (broken.length) return res;
    /* 5. which force */
    var nu = all.some(function (i) { return K(i) === 'nu'; }), lep = all.some(function (i) { return K(i) === 'lepton'; }), pho = all.some(function (i) { return K(i) === 'photon'; });
    res.verdict = 'yes';
    if (dS !== 0) { res.force = 'weak'; res.why = 'ds'; }
    else if (nu) { res.force = 'weak'; res.why = 'nu'; }
    else if (pho) { res.force = 'em'; res.why = 'photon'; }
    else if (lep) { res.force = 'em'; res.why = 'lepton'; }
    else { res.force = 'strong'; res.why = 'strong'; }
    /* rare even for the weak force */
    if (dS !== 0) {
      var had = function (x) { return x.reduce(function (s, i) { return s + (K(i) === 'nu' || K(i) === 'lepton' ? 0 : PART[i].q); }, 0); }, dQ = had(b) - had(a);
      if (Math.abs(dS) >= 2) { res.verdict = 'rare'; res.why = 'ds2'; }
      else if ((nu || lep) && dQ === 0) { res.verdict = 'rare'; res.why = 'fcnc'; }        /* flavor-changing neutral current (Section 3.4.4) */
      else if ((nu || lep) && dQ !== dS) { res.verdict = 'rare'; res.why = 'dsdq'; }       /* s -> u + W-: charge and S change in the same direction */
      else if (!decay && !nu) { res.verdict = 'rare'; res.why = 'collide'; }               /* second reaction of Example 2, Section 3.5.3 */
    }
    if (res.verdict === 'yes') res.tau = lookup(TAU, a, b);
    return res;
  }

  /* =================================================================
     Feynman diagrams. x to the right = time, y up; external lines end on the edge of the square from -1 to 1.
     - from -> to of a line is the direction of the fermion arrowhead (no meaning for bosons).
     - Rotating keeps the connections and the arrowheads; a line whose arrowhead points left is read as an antiparticle.
     ================================================================= */
  var F = {   /* fields: n particle name, a antiparticle name, q three times the charge, line kind of line */
    e: { n: '*e*^{−}', a: '*e*^{+}', q: -3, id: ['e-', 'e+'], ord: 1 }, mu: { n: 'μ^{−}', a: 'μ^{+}', q: -3, id: ['mu-', 'mu+'], ord: 2 },
    nue: { n: 'ν_{e}', a: 'ν̄_{e}', q: 0, id: ['nue', 'anue'], ord: 3 }, numu: { n: 'ν_{μ}', a: 'ν̄_{μ}', q: 0, id: ['numu', 'anumu'], ord: 0 },
    u: { n: '*u*', a: '*ū*', q: 2, ord: 0 }, d: { n: '*d*', a: '*d̄*', q: -1, ord: 0.5 },
    gamma: { n: 'γ', q: 0, line: 'photon', say: 'photon', id: ['gamma'], ord: -1 }, g: { n: '*g*', q: 0, line: 'gluon', say: 'gluon' },
    W: { n: '*W*^{−}', a: '*W*^{+}', q: -3, line: 'weak', say: 'W boson' }, Z: { n: '*Z*^{0}', q: 0, line: 'weak', say: 'Z boson' }
  };
  var A = 0.95, V = 0.42;
  function rot(p, deg) { var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  function spin(base, step, n) { var out = []; for (var k = 0; k < n; k++) { var o = {}; Object.keys(base).forEach(function (q) { o[q] = rot(base[q], step * k); }); out.push(o); } return out; }
  function pair(f1, f2, bos) {   /* two fermion lines exchanging one boson */
    return { lines: [{ f: f1, from: '1', to: 'v1' }, { f: f1, from: 'v1', to: '3' }, { f: f2, from: '2', to: 'v2' }, { f: f2, from: 'v2', to: '4' }, { f: bos, from: 'v1', to: 'v2', inner: true }],
      vert: [['v1', f1, f1, bos, 'out'], ['v2', f2, f2, bos, 'in']],
      views: spin({ '1': [-A, A], '3': [A, A], '2': [-A, -A], '4': [A, -A], v1: [0, V], v2: [0, -V] }, 90, 4), step: 90, chan: ['t', 's', 't', 's'] };
  }
  var DIA = {
    photon: Object.assign(pair('e', 'mu', 'gamma'), { titles: ['electron–muon scattering', 'pair annihilation and pair production', 'scattering of two antiparticles', 'annihilation and production, in reverse'] }),
    vertex: { lines: [{ f: 'e', from: '1', to: 'v1' }, { f: 'e', from: 'v1', to: '3' }, { f: 'gamma', from: 'v1', to: '2' }], vert: [['v1', 'e', 'e', 'gamma', 'out']],
      views: spin({ '1': [-A, 0], '3': rot([A, 0], 60), '2': rot([A, 0], -60), v1: [0, 0] }, 60, 6), step: 60, chan: null, single: true,
      titles: ['an electron emits a photon (bremsstrahlung)', 'pair annihilation', 'a positron emits a photon', 'a positron absorbs a photon', 'pair production', 'an electron absorbs a photon'] },
    compton: { lines: [{ f: 'e', from: '1', to: 'v1' }, { f: 'e', from: 'v1', to: 'v2', inner: true }, { f: 'e', from: 'v2', to: '3' }, { f: 'gamma', from: '2', to: 'v1' }, { f: 'gamma', from: 'v2', to: '4' }],
      vert: [['v1', 'e', 'e', 'gamma', 'in'], ['v2', 'e', 'e', 'gamma', 'out']],
      views: spin({ '1': [-A, -A], '2': [-A, A], '3': [A, -A], '4': [A, A], v1: [-V, 0], v2: [V, 0] }, 90, 4), step: 90, chan: ['s', 't', 's', 't'],
      titles: ['Compton scattering', 'pair production from 2 photons', 'Compton scattering of a positron', 'pair annihilation into 2 photons'] },
    gluon: Object.assign(pair('u', 'd', 'g'), { titles: ['scattering of two quarks', 'annihilation and production of quark pairs', 'scattering of two antiquarks', 'annihilation and production, in reverse'] }),
    z: Object.assign(pair('numu', 'e', 'Z'), { titles: ['neutrino–electron scattering', 'a neutrino pair becomes an electron pair', 'scattering of two antiparticles', 'an electron pair becomes a neutrino pair'] }),
    beta: { lines: [{ f: 'd', from: '1', to: 'v1' }, { f: 'u', from: 'v1', to: '3' }, { f: 'W', from: 'v1', to: 'v2', inner: true }, { f: 'nue', from: '2', to: 'v2' }, { f: 'e', from: 'v2', to: '4' }],
      vert: [['v1', 'd', 'u', 'W', 'out'], ['v2', 'nue', 'e', 'W', 'in']], spect: true,
      views: [{ '1': [-1, 0.32], '3': [1, 0.32], v1: [-0.3, 0.32], v2: [0.25, -0.4], '4': [1, -0.25], '2': [1, -0.95] },
        { '1': [-1, 0.32], '3': [1, 0.32], v1: [0, 0.32], v2: [0, -0.45], '4': [1, -0.75], '2': [-1, -0.75] }], step: 0, chan: [null, 't'],
      titles: ['β decay of the neutron', 'a neutron captures a neutrino'] }
  };
  function box1(p) { var m = Math.max(Math.abs(p[0]), Math.abs(p[1])); return m > 1 ? [p[0] / m, p[1] / m] : p; }
  /* coordinates a fraction k of the way from orientation view to the next one (polar coordinates, the short way round) */
  function points(key, view, k) {
    var D = DIA[key], n = D.views.length, p = D.views[view], q = D.views[(view + 1) % n], out = {};
    Object.keys(p).forEach(function (id) {
      var a = p[id], b = q[id]; if (!k) { out[id] = a.slice(); return; }
      var r0 = Math.hypot(a[0], a[1]), r1 = Math.hypot(b[0], b[1]);
      if (r0 < 1e-9 || r1 < 1e-9 || id[0] === 'v' && D.step === 0) { out[id] = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; return; }
      var t0 = Math.atan2(a[1], a[0]), dt = Math.atan2(b[1], b[0]) - t0; if (dt > Math.PI) dt -= 2 * Math.PI; if (dt < -Math.PI) dt += 2 * Math.PI;
      if (D.step) dt = D.step * Math.PI / 180;
      var r = r0 + (r1 - r0) * k, t = t0 + dt * k; out[id] = [r * Math.cos(t), r * Math.sin(t)];
      if (id[0] !== 'v' && D.step !== 60) out[id] = box1(out[id]);
    });
    return out;
  }
  /* how to read a line. anti: arrowhead against time; side: external line on the left (in) or on the right (out) */
  function read(key, pt) {
    return DIA[key].lines.map(function (L) {
      var a = pt[L.from], b = pt[L.to], f = F[L.f], dx = b[0] - a[0], bos = !!f.line, flat = Math.abs(dx) < 1e-6, anti = !flat && dx < 0;
      var side = L.inner ? null : (L.from[0] === 'v' ? b[0] - a[0] : a[0] - b[0]) < 0 ? 'in' : 'out';
      return { f: L.f, a: a, b: b, from: L.from, to: L.to, inner: !!L.inner, boson: bos, line: f.line || 'fermion', anti: !bos && anti, upright: flat, side: side,
        name: bos ? (L.f === 'W' && anti ? f.a : f.n) : (L.inner ? (anti ? 'virtual *e*^{+}' : 'virtual *e*^{−}') : anti ? f.a : f.n), q: f.q * (anti ? -1 : 1), x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]) };
    });
  }
  /* sorting score. External incoming bosons come first, other bosons last */
  function rank(l) { var f = F[l.f], lep = f.q === -3; return f.ord * 10 + (lep ? (l.anti ? 0 : 1) : (l.anti ? 1 : 0)); }
  /* how to read a vertex: in time order, left to right, as drawn. A line whose far end is on the left goes to before, on the right to after.
     A vertical internal line has no time difference: a boson is passed from the upper to the lower vertex, a fermion along its arrowhead. Numbers follow time (for a vertical line the giver is 1) */
  function vertices(key, view) {
    var pt = points(key, view, 0), ls = read(key, pt), inner = ls.filter(function (l) { return l.inner; })[0], giver = null;
    if (inner && inner.upright) giver = !inner.boson || inner.a[1] > inner.b[1] ? inner.from : inner.to;
    return DIA[key].vert.map(function (v) {
      var id = v[0], sides = { before: [], after: [] };
      ls.forEach(function (l) {
        if (l.from !== id && l.to !== id) return;
        var far = l.from === id ? l.b : l.a, late = l.upright && l.inner ? id === giver : far[0] > pt[id][0];
        sides[late ? 'after' : 'before'].push(l);
      });
      function sorted(x, late) { function s(l) { return l.boson ? (!late && !l.inner ? -99 : 99) : rank(l) + (l.inner ? 50 : 0); } return x.sort(function (a, b) { return s(a) - s(b); }).map(function (l) { return { name: l.name, q: l.q, f: l.f, inner: l.inner, anti: l.anti }; }); }
      return { id: id, x: pt[id][0], y: pt[id][1], first: id === giver, before: sorted(sides.before, false), after: sorted(sides.after, true) };
    }).sort(function (a, b) { return Math.abs(a.x - b.x) > 1e-6 ? a.x - b.x : a.first ? -1 : 1; });
  }
  /* left and right ends of the picture (range of the now line) */
  function span(key, view) { var x = points(key, view, 0), v = Object.keys(x).map(function (i) { return x[i][0]; }); return [Math.min.apply(null, v), Math.max.apply(null, v)]; }
  /* initial and final states, in the order used in the text */
  function reaction(key, view) {
    var ls = read(key, points(key, view, 0)).filter(function (l) { return !l.inner; });
    function place(l) { return key === 'vertex' && l.boson && l.side === 'out' ? 99 : rank(l); }
    function pick(s) { return ls.filter(function (l) { return l.side === s; }).sort(function (a, b) { return place(a) - place(b); }); }
    function out(x) { return x.map(function (l) { return { name: l.name, q: F[l.f].q * (l.anti ? -1 : 1), id: F[l.f].id ? F[l.f].id[l.anti ? 1 : 0] : null, f: l.f, anti: l.anti }; }); }
    return { before: out(pick('in')), after: out(pick('out')) };
  }
  /* lines present at time x; a vertical internal line only close to its time */
  function alive(key, view, x) {
    return read(key, points(key, view, 0)).filter(function (l) {
      if (l.side === 'in') return x < l.x1 - 1e-9; if (l.side === 'out') return x >= l.x0 - 1e-9;
      return l.upright ? Math.abs(x - l.a[0]) < 0.05 : x >= l.x0 - 1e-9 && x < l.x1 - 1e-9;
    });
  }
  g.EPP_REACTION = { PART: PART, TAU: TAU, BAND: BAND, check: check, keyOf: keyOf, F: F, DIA: DIA, points: points, read: read, reaction: reaction, vertices: vertices, span: span, alive: alive };
})(typeof window !== 'undefined' ? window : globalThis);
