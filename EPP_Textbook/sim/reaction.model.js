/* reaction.model.js — 保存則の点検と Feynman 図の幾何（DOM に触れない純粋な関数）
   判定の規則は本文 3.5.2 項，量子数と質量は表3.7・3.5.3 項・付録E の E.3 節の値．質量 MeV/c²，寿命 s */
(function (g) {
  'use strict';
  /* ---------------- 粒子の表
     q 電荷，b バリオン数，le/lm/lt 世代ごとのレプトン数，s ストレンジネス，m 質量，j2 スピンの 2 倍，c 荷電共役の固有値（もつものだけ） */
  function P(name, say, kind, q, b, le, lm, lt, s, m, j2, c) { return { name: name, say: say, kind: kind, q: q, b: b, le: le, lm: lm, lt: lt, s: s, m: m, j2: j2, c: c || 0 }; }
  var PART = {
    gamma: P('γ', '光子', 'photon', 0, 0, 0, 0, 0, 0, 0, 2, -1),
    'e-': P('*e*^{−}', '電子', 'lepton', -1, 0, 1, 0, 0, 0, 0.511, 1),
    'e+': P('*e*^{+}', '陽電子', 'lepton', 1, 0, -1, 0, 0, 0, 0.511, 1),
    nue: P('ν_{e}', '電子ニュートリノ', 'nu', 0, 0, 1, 0, 0, 0, 0, 1),
    anue: P('ν̄_{e}', '反電子ニュートリノ', 'nu', 0, 0, -1, 0, 0, 0, 0, 1),
    'mu-': P('μ^{−}', 'ミュオン', 'lepton', -1, 0, 0, 1, 0, 0, 105.658, 1),
    'mu+': P('μ^{+}', '反ミュオン', 'lepton', 1, 0, 0, -1, 0, 0, 105.658, 1),
    numu: P('ν_{μ}', 'ミュオンニュートリノ', 'nu', 0, 0, 0, 1, 0, 0, 0, 1),
    anumu: P('ν̄_{μ}', '反ミュオンニュートリノ', 'nu', 0, 0, 0, -1, 0, 0, 0, 1),
    'tau-': P('τ^{−}', 'タウ', 'lepton', -1, 0, 0, 0, 1, 0, 1776.86, 1),
    nutau: P('ν_{τ}', 'タウニュートリノ', 'nu', 0, 0, 0, 0, 1, 0, 0, 1),
    'pi+': P('π^{+}', 'π⁺ 中間子', 'meson', 1, 0, 0, 0, 0, 0, 139.570, 0),
    pi0: P('π^{0}', 'π⁰ 中間子', 'meson', 0, 0, 0, 0, 0, 0, 134.977, 0, 1),
    'pi-': P('π^{−}', 'π⁻ 中間子', 'meson', -1, 0, 0, 0, 0, 0, 139.570, 0),
    'K+': P('*K*^{+}', 'K⁺ 中間子', 'meson', 1, 0, 0, 0, 0, 1, 493.677, 0),
    K0: P('*K*^{0}', 'K⁰ 中間子', 'meson', 0, 0, 0, 0, 0, 1, 497.611, 0),
    'K-': P('*K*^{−}', 'K⁻ 中間子', 'meson', -1, 0, 0, 0, 0, -1, 493.677, 0),
    rho0: P('ρ^{0}', 'ρ⁰ 中間子', 'meson', 0, 0, 0, 0, 0, 0, 775.3, 2, -1),
    p: P('*p*', '陽子', 'baryon', 1, 1, 0, 0, 0, 0, 938.272, 1),
    pbar: P('*p̄*', '反陽子', 'baryon', -1, -1, 0, 0, 0, 0, 938.272, 1),
    n: P('*n*', '中性子', 'baryon', 0, 1, 0, 0, 0, 0, 939.565, 1),
    Lambda: P('Λ', 'Λ 粒子', 'baryon', 0, 1, 0, 0, 0, -1, 1115.68, 1),
    'Sigma+': P('Σ^{+}', 'Σ⁺ 粒子', 'baryon', 1, 1, 0, 0, 0, -1, 1189.37, 1),
    Sigma0: P('Σ^{0}', 'Σ⁰ 粒子', 'baryon', 0, 1, 0, 0, 0, -1, 1192.64, 1),
    'Sigma-': P('Σ^{−}', 'Σ⁻ 粒子', 'baryon', -1, 1, 0, 0, 0, -1, 1197.45, 1),
    Xi0: P('Ξ^{0}', 'Ξ⁰ 粒子', 'baryon', 0, 1, 0, 0, 0, -2, 1314.86, 1),
    'Xi-': P('Ξ^{−}', 'Ξ⁻ 粒子', 'baryon', -1, 1, 0, 0, 0, -2, 1321.71, 1),
    'Omega-': P('Ω^{−}', 'Ω⁻ 粒子', 'baryon', -1, 1, 0, 0, 0, -3, 1672.45, 3),
    'Delta++': P('Δ^{++}', 'Δ⁺⁺ 粒子', 'baryon', 2, 1, 0, 0, 0, 0, 1232, 3)
  };
  /* 測定された寿命 [s] や上限．本文 表3.2・表3.8・3.4.2 項・付録E の演習3.7 の値 */
  var TAU = {
    'n>p,e-,anue': 878.4, 'mu->e-,anue,numu': 2.197e-6, 'pi+>mu+,numu': 2.603e-8, 'pi0>gamma,gamma': 8.43e-17, 'Sigma0>Lambda,gamma': 7.4e-20,
    'Delta++>p,pi+': 5.6e-24, 'rho0>pi+,pi-': 4.5e-24, 'Lambda>p,pi-': 2.62e-10, 'Sigma->n,pi-': 1.479e-10, 'Omega->Xi0,pi-': 8.21e-11, 'K+>pi+,pi0': 1.238e-8
  };
  var NOTFOUND = {
    'p>e+,pi0': '探しても見つからず，寿命は 2.4×10^{34} 年より長いと分かっています', 'mu->e-,gamma': '探しても見つからず，割合は 3.1×10^{−13} より小さいと分かっています',
    'mu->e-,e+,e-': '探しても見つからず，割合は 1.0×10^{−12} より小さいと分かっています', 'pi0>gamma,gamma,gamma': '探しても見つからず，割合は 3.1×10^{−8} より小さいと分かっています',
    'Xi->n,pi-': '探しても見つからず，割合は 1.9×10^{−5} より小さいと分かっています', 'e->nue,gamma': '探しても見つからず，寿命は 6.6×10^{28} 年より長いと分かっています'
  };
  var BAND = { strong: [-24, -22], em: [-20, -16], weak: [-13, 3] };   /* 表3.1 の「典型的な崩壊時間」（10 の指数） */
  function keyOf(a, b) { function norm(x) { return x.slice().sort().join(','); } return norm(a) + '>' + norm(b); }
  function lookup(table, a, b) { var k = keyOf(a, b), r = null; Object.keys(table).forEach(function (t) { var i = t.indexOf('>'), q = [t.slice(0, i), t.slice(i + 1)]; if (keyOf(q[0].split(','), q[1].split(',')) === k) r = table[t]; }); return r; }
  function sum(ids, f) { var s = 0; ids.forEach(function (i) { s += PART[i][f]; }); return s; }

  /* ---------------- 点検．a：前の粒子の id，b：後の粒子の id
     戻り値 {state:'ok'|'empty'|'same', rows, broken, verdict:'yes'|'no'|'rare', force, why, decay, tau, notfound}
     rows：{key, label, before, after, mark:'ok'|'bad'|'warn', part:[粒子ごとの値]}．energy の行は 前後の質量の和 */
  function check(a, b) {
    if (!a.length || !b.length) return { state: 'empty', rows: [], broken: [] };
    var all = a.concat(b), decay = a.length === 1, rows = [], K = function (i) { return PART[i].kind; };
    if (decay && b.length === 1 && a[0] === b[0]) return { state: 'same', rows: [], broken: [] };
    /* 1. エネルギー：崩壊では親の質量が娘の和より大きいこと．衝突では，足りない分をぶつける勢いで補える．
       ただし 1 個にまとまる反応は，その 1 個が前の和より重いときだけ（運動量も合わせるため） */
    var m0 = sum(a, 'm'), m1 = sum(b, 'm'), okE = decay ? b.length > 1 && m0 > m1 : b.length > 1 || m1 > m0;
    rows.push({ key: 'energy', label: 'エネルギー', before: m0, after: m1, mark: okE ? 'ok' : 'bad', single: b.length === 1 });
    /* 2〜4. 足し算が合うこと */
    [['q', '電荷'], ['b', 'バリオン数'], ['le', '電子数'], ['lm', 'ミュオン数'], ['lt', 'タウ数']].forEach(function (r) {
      if (r[0] === 'lt' && !all.some(function (i) { return PART[i].lt; })) return;
      var x = sum(a, r[0]), y = sum(b, r[0]); rows.push({ key: r[0], label: r[1], before: x, after: y, mark: x === y ? 'ok' : 'bad' });
    });
    var S0 = sum(a, 's'), S1 = sum(b, 's'), dS = S1 - S0;
    rows.push({ key: 's', label: 'ストレンジネス', before: S0, after: S1, mark: dS === 0 ? 'ok' : 'warn' });
    /* 光子や中性の中間子だけの反応：荷電共役 C の値の掛け算（3.5.3 項の例 4） */
    if (all.every(function (i) { return PART[i].c; })) {
      var prod = function (x) { return x.reduce(function (p, i) { return p * PART[i].c; }, 1); }, c0 = prod(a), c1 = prod(b);
      if (a.indexOf('pi0') >= 0 || a.indexOf('rho0') >= 0 || c0 !== c1) rows.push({ key: 'c', label: 'C の符号', before: c0, after: c1, mark: c0 === c1 ? 'ok' : 'bad' });
    }
    /* 角運動量：スピン 0 の親は「スピン 0 ＋光子」にも「ν ＋ ν̄」にも分かれられない（破れるときだけ行を出す） */
    if (decay && PART[a[0]].j2 === 0 && b.length === 2) {
      var ph = b.filter(function (i) { return i === 'gamma'; }).length, sp0 = b.filter(function (i) { return PART[i].j2 === 0; }).length, nn = b.every(function (i) { return K(i) === 'nu'; });
      if ((ph === 1 && sp0 === 1) || nn) rows.push({ key: 'j', label: '角運動量', before: null, after: null, mark: 'bad' });
    }
    var broken = rows.filter(function (r) { return r.mark === 'bad'; });
    var res = { state: 'ok', rows: rows, broken: broken, decay: decay, dS: dS, verdict: 'no', force: null, why: '', tau: null, notfound: lookup(NOTFOUND, a, b) };
    if (broken.length) return res;
    /* 5. どの力か */
    var nu = all.some(function (i) { return K(i) === 'nu'; }), lep = all.some(function (i) { return K(i) === 'lepton'; }), pho = all.some(function (i) { return K(i) === 'photon'; });
    res.verdict = 'yes';
    if (dS !== 0) { res.force = 'weak'; res.why = 'ds'; }
    else if (nu) { res.force = 'weak'; res.why = 'nu'; }
    else if (pho) { res.force = 'em'; res.why = 'photon'; }
    else if (lep) { res.force = 'em'; res.why = 'lepton'; }
    else { res.force = 'strong'; res.why = 'strong'; }
    /* 弱い力でも起こりにくいもの */
    if (dS !== 0) {
      var had = function (x) { return x.reduce(function (s, i) { return s + (K(i) === 'nu' || K(i) === 'lepton' ? 0 : PART[i].q); }, 0); }, dQ = had(b) - had(a);
      if (Math.abs(dS) >= 2) { res.verdict = 'rare'; res.why = 'ds2'; }
      else if ((nu || lep) && dQ === 0) { res.verdict = 'rare'; res.why = 'fcnc'; }        /* 種類を変える中性カレント（3.4.4 項） */
      else if ((nu || lep) && dQ !== dS) { res.verdict = 'rare'; res.why = 'dsdq'; }       /* s → u ＋ W⁻ では電荷と S が同じ向きに変わる */
      else if (!decay && !nu) { res.verdict = 'rare'; res.why = 'collide'; }               /* 3.5.3 項の例 2 の後者 */
    }
    if (res.verdict === 'yes') res.tau = lookup(TAU, a, b);
    return res;
  }

  /* =================================================================
     Feynman 図．座標は x 右＝時間，y 上．外線の端は −1〜1 の正方形の縁に置く
     ・線の from→to はフェルミオンの矢じりの向き（ボソンは意味をもたない）．
     ・図を回しても線のつなぎ方と矢じりは変わらない．左を向いた矢じりの線を「反粒子」と読む
     ================================================================= */
  var F = {   /* 場：n 粒子の名前，a 反粒子の名前，q 電荷（クォークは 3 倍して整数），line 線の種類 */
    e: { n: '*e*^{−}', a: '*e*^{+}', q: -3, id: ['e-', 'e+'], ord: 1 }, mu: { n: 'μ^{−}', a: 'μ^{+}', q: -3, id: ['mu-', 'mu+'], ord: 2 },
    nue: { n: 'ν_{e}', a: 'ν̄_{e}', q: 0, id: ['nue', 'anue'], ord: 3 }, numu: { n: 'ν_{μ}', a: 'ν̄_{μ}', q: 0, id: ['numu', 'anumu'], ord: 0 },
    u: { n: '*u*', a: '*ū*', q: 2, ord: 0 }, d: { n: '*d*', a: '*d̄*', q: -1, ord: 0.5 },
    gamma: { n: 'γ', q: 0, line: 'photon', say: '光子', id: ['gamma'], ord: -1 }, g: { n: '*g*', q: 0, line: 'gluon', say: 'グルーオン' },
    W: { n: '*W*^{−}', a: '*W*^{+}', q: -3, line: 'weak', say: 'W ボソン' }, Z: { n: '*Z*^{0}', q: 0, line: 'weak', say: 'Z ボソン' }
  };
  var A = 0.95, V = 0.42;
  function rot(p, deg) { var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  function spin(base, step, n) { var out = []; for (var k = 0; k < n; k++) { var o = {}; Object.keys(base).forEach(function (q) { o[q] = rot(base[q], step * k); }); out.push(o); } return out; }
  function pair(f1, f2, bos) {   /* 2 本のフェルミオン線がボソンを 1 個やりとりする図 */
    return { lines: [{ f: f1, from: '1', to: 'v1' }, { f: f1, from: 'v1', to: '3' }, { f: f2, from: '2', to: 'v2' }, { f: f2, from: 'v2', to: '4' }, { f: bos, from: 'v1', to: 'v2', inner: true }],
      vert: [['v1', f1, f1, bos, 'out'], ['v2', f2, f2, bos, 'in']],
      views: spin({ '1': [-A, A], '3': [A, A], '2': [-A, -A], '4': [A, -A], v1: [0, V], v2: [0, -V] }, 90, 4), step: 90, chan: ['t', 's', 't', 's'] };
  }
  var DIA = {
    photon: Object.assign(pair('e', 'mu', 'gamma'), { titles: ['電子とミュオンの散乱', '対消滅と対生成', '反粒子どうしの散乱', '対消滅と対生成（逆の順）'] }),
    vertex: { lines: [{ f: 'e', from: '1', to: 'v1' }, { f: 'e', from: 'v1', to: '3' }, { f: 'gamma', from: 'v1', to: '2' }], vert: [['v1', 'e', 'e', 'gamma', 'out']],
      views: spin({ '1': [-A, 0], '3': rot([A, 0], 60), '2': rot([A, 0], -60), v1: [0, 0] }, 60, 6), step: 60, chan: null, single: true,
      titles: ['電子が光子を出す（制動放射）', '対消滅', '陽電子が光子を出す', '陽電子が光子を吸う', '対生成', '電子が光子を吸う'] },
    compton: { lines: [{ f: 'e', from: '1', to: 'v1' }, { f: 'e', from: 'v1', to: 'v2', inner: true }, { f: 'e', from: 'v2', to: '3' }, { f: 'gamma', from: '2', to: 'v1' }, { f: 'gamma', from: 'v2', to: '4' }],
      vert: [['v1', 'e', 'e', 'gamma', 'in'], ['v2', 'e', 'e', 'gamma', 'out']],
      views: spin({ '1': [-A, -A], '2': [-A, A], '3': [A, -A], '4': [A, A], v1: [-V, 0], v2: [V, 0] }, 90, 4), step: 90, chan: ['s', 't', 's', 't'],
      titles: ['Compton 散乱', '光子 2 個からの対生成', '陽電子の Compton 散乱', '対消滅（光子 2 個に）'] },
    gluon: Object.assign(pair('u', 'd', 'g'), { titles: ['クォークどうしの散乱', 'クォーク対の消滅と生成', '反クォークどうしの散乱', 'クォーク対の消滅と生成（逆の順）'] }),
    z: Object.assign(pair('numu', 'e', 'Z'), { titles: ['ニュートリノと電子の散乱', 'ニュートリノ対の消滅と電子対の生成', '反粒子どうしの散乱', '電子対の消滅とニュートリノ対の生成'] }),
    beta: { lines: [{ f: 'd', from: '1', to: 'v1' }, { f: 'u', from: 'v1', to: '3' }, { f: 'W', from: 'v1', to: 'v2', inner: true }, { f: 'nue', from: '2', to: 'v2' }, { f: 'e', from: 'v2', to: '4' }],
      vert: [['v1', 'd', 'u', 'W', 'out'], ['v2', 'nue', 'e', 'W', 'in']], spect: true,
      views: [{ '1': [-1, 0.32], '3': [1, 0.32], v1: [-0.3, 0.32], v2: [0.25, -0.4], '4': [1, -0.25], '2': [1, -0.95] },
        { '1': [-1, 0.32], '3': [1, 0.32], v1: [0, 0.32], v2: [0, -0.45], '4': [1, -0.75], '2': [-1, -0.75] }], step: 0, chan: [null, 't'],
      titles: ['中性子の β 崩壊', '中性子がニュートリノをつかまえる'] }
  };
  function box1(p) { var m = Math.max(Math.abs(p[0]), Math.abs(p[1])); return m > 1 ? [p[0] / m, p[1] / m] : p; }
  /* 向き view から次の向きへ割合 k だけ進めた点の座標（極座標で，近い方へ回す．β 崩壊の脚は下を通す） */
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
  /* 線の読み方．anti：矢じりが時間と逆向き，side：外線が左（入る）か右（出る）か */
  function read(key, pt) {
    return DIA[key].lines.map(function (L) {
      var a = pt[L.from], b = pt[L.to], f = F[L.f], dx = b[0] - a[0], bos = !!f.line, flat = Math.abs(dx) < 1e-6, anti = !flat && dx < 0;
      var side = L.inner ? null : (L.from[0] === 'v' ? b[0] - a[0] : a[0] - b[0]) < 0 ? 'in' : 'out';
      return { f: L.f, a: a, b: b, from: L.from, to: L.to, inner: !!L.inner, boson: bos, line: f.line || 'fermion', anti: !bos && anti, upright: flat, side: side,
        name: bos ? (L.f === 'W' && anti ? f.a : f.n) : (L.inner ? (anti ? '仮想陽電子' : '仮想電子') : anti ? f.a : f.n), q: f.q * (anti ? -1 : 1), x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]) };
    });
  }
  /* 並べる順の点数．光子などのボソンは，外から入るものだけ先に，ほかは後に書く */
  function rank(l) { var f = F[l.f], lep = f.q === -3; return f.ord * 10 + (lep ? (l.anti ? 0 : 1) : (l.anti ? 1 : 0)); }
  /* 頂点の読み方：描いてある絵を時間の順（左から右）に読む．頂点につながる 3 本を，反対の端が左なら before，右なら after に置く．
     縦の内線は時刻の差がないので，ボソンは上の頂点から下の頂点へ，フェルミオンは矢じりの向きに渡したと読む．番号は時間の順（縦の内線の図では，渡す側が 1） */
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
  /* 絵の左端と右端（「いま」の線が動く範囲） */
  function span(key, view) { var x = points(key, view, 0), v = Object.keys(x).map(function (i) { return x[i][0]; }); return [Math.min.apply(null, v), Math.max.apply(null, v)]; }
  /* 始状態と終状態．並びは本文の書き方（光子が先．頂点 1 つの図で出ていく光子は後，e⁺e⁻ の順，クォーク・ニュートリノは粒子が先） */
  function reaction(key, view) {
    var ls = read(key, points(key, view, 0)).filter(function (l) { return !l.inner; });
    function place(l) { return key === 'vertex' && l.boson && l.side === 'out' ? 99 : rank(l); }
    function pick(s) { return ls.filter(function (l) { return l.side === s; }).sort(function (a, b) { return place(a) - place(b); }); }
    function out(x) { return x.map(function (l) { return { name: l.name, q: F[l.f].q * (l.anti ? -1 : 1), id: F[l.f].id ? F[l.f].id[l.anti ? 1 : 0] : null, f: l.f, anti: l.anti }; }); }
    return { before: out(pick('in')), after: out(pick('out')) };
  }
  /* 時刻 x に存在する線．入る外線は頂点まで，出る外線は頂点から先ずっと．縦の内線は，その時刻のすぐ近くだけ */
  function alive(key, view, x) {
    return read(key, points(key, view, 0)).filter(function (l) {
      if (l.side === 'in') return x < l.x1 - 1e-9; if (l.side === 'out') return x >= l.x0 - 1e-9;
      return l.upright ? Math.abs(x - l.a[0]) < 0.05 : x >= l.x0 - 1e-9 && x < l.x1 - 1e-9;
    });
  }
  g.EPP_REACTION = { PART: PART, TAU: TAU, BAND: BAND, check: check, keyOf: keyOf, F: F, DIA: DIA, points: points, read: read, reaction: reaction, vertices: vertices, span: span, alive: alive };
})(typeof window !== 'undefined' ? window : globalThis);
