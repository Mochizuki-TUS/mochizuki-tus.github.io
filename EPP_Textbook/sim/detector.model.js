/* detector.model.js — 磁場の中の飛跡，検出器の層，電磁シャワーの計算（DOM に触れない純粋な関数）
   単位：長さ cm，運動量 GeV/c，エネルギー GeV（シャワーの臨界エネルギーも GeV），磁場 T，密度 g/cm³ */
(function (g) {
  'use strict';
  var KAPPA = 0.299792458;                 /* p[GeV/c] = 0.2998 · B[T] · ρ[m]（|q| = e） */

  /* ---------------- 1. 飛跡 ---------------- */
  var PARTICLES = {                        /* 質量 [GeV/c²] は本文の値 */
    'e-': { q: -1, m: 0.000510999, name: 'e^{−}', ja: '電子' },
    'e+': { q: 1, m: 0.000510999, name: 'e^{+}', ja: '陽電子' },
    'mu-': { q: -1, m: 0.105658, name: 'μ^{−}', ja: 'ミュオン' },
    'pi+': { q: 1, m: 0.139570, name: 'π^{+}', ja: 'π 中間子' },
    'p': { q: 1, m: 0.938272, name: 'p', ja: '陽子' }
  };
  var ANDERSON = { B: 1.5, before: 0.063, after: 0.023, plate: 0.6 };   /* 本文 2.4.3 項：1.5 T，63 → 23 MeV，鉛板 6 mm */
  function radius(p, B) { return 100 * p / (KAPPA * Math.abs(B)); }      /* 曲率半径 [cm] */
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  /* 力の向き F = q v × B．x 右，y 上，z は紙面から手前．Bz > 0 が手前向き（⊙） */
  function force(q, v, Bz) { return cross(v, [0, 0, Bz]).map(function (x) { return q * x; }); }
  /* 進む向きに対して左へ曲がるなら +1，右なら −1，曲がらなければ 0（力と，進む向きの左側との内積の符号） */
  function side(q, Bz) { var f = force(q, [0, 1, 0], Bz), left = [-1, 0, 0]; return Math.sign(f[0] * left[0]); }
  /* 出発点 (x, y)，向き phi から道のり s だけ進んだ所．s < 0 はさかのぼる．{x, y, phi} */
  function at(o, s) {
    var k = side(o.q, o.Bz) / radius(o.p, o.Bz || 1);
    if (!k) return { x: o.x + s * Math.cos(o.phi), y: o.y + s * Math.sin(o.phi), phi: o.phi };
    var f = o.phi + k * s;
    return { x: o.x + (Math.sin(f) - Math.sin(o.phi)) / k, y: o.y - (Math.cos(f) - Math.cos(o.phi)) / k, phi: f };
  }
  function beta(p, m) { return p / Math.sqrt(p * p + m * m); }
  function ionize(b, z) { return (z || 1) * (z || 1) / (b * b); }        /* 電離の濃さの目安 z²/β²（本文 2.3 節） */

  /* 高さ h の箱の下から入って，中央の板に届くか．届かないと，板の手前で曲がって戻る */
  function reaches(p, B, h) { return radius(p, B) >= h / 2 - ANDERSON.plate / 2; }
  /* 霧箱の中の飛跡．窓は −w/2 < x < w/2，0 < y < h．戻り値は点の列 {x, y, phi, s, part}（part 0：板の前，1：板の中，2：板の後） */
  function track(o) {
    var R = radius(o.p, o.Bz), ds = Math.min(0.15, R / 40), out = [], i, q, s;
    function inside(a) { return Math.abs(a.x) < o.w / 2 && a.y >= -1e-9 && a.y < o.h; }
    if (!o.plate || !reaches(o.p, o.Bz, o.h)) {
      var o1 = { p: o.p, q: o.q, Bz: o.Bz, x: 0, y: 0, phi: Math.PI / 2 };
      for (i = 0; i * ds <= 2 * Math.PI * R; i++) { q = at(o1, i * ds); if (!inside(q)) break; q.s = i * ds; q.part = 0; out.push(q); }
      return out;
    }
    /* 板の所で板に垂直に進む．dir = 1 は下から上へ，−1 は上から下へ */
    var d = o.dir || 1, yc = o.h / 2, t = ANDERSON.plate, p2 = o.p * ANDERSON.after / ANDERSON.before, phi = d * Math.PI / 2;
    var a = { p: o.p, q: o.q, Bz: o.Bz, x: 0, y: yc - d * t / 2, phi: phi }, b = { p: p2, q: o.q, Bz: o.Bz, x: 0, y: yc + d * t / 2, phi: phi }, pre = [];
    for (i = 0; i * ds <= Math.PI / 2 * R; i++) { q = at(a, -i * ds); if (!inside(q)) break; q.part = 0; pre.push(q); }
    pre.reverse(); s = (pre.length - 1) * ds; pre.forEach(function (r, j) { r.s = j * ds; out.push(r); });
    out.push({ x: 0, y: yc, phi: phi, s: s + t / 2, part: 1 }); s += t;
    var R2 = radius(p2, o.Bz), e2 = Math.min(0.15, R2 / 40);
    for (i = 0; i * e2 <= Math.PI * R2; i++) { q = at(b, i * e2); if (!inside(q) || d * (q.y - b.y) < -1e-9) break; q.s = s + i * e2; q.part = 2; out.push(q); }
    return out;
  }

  /* ---------------- 2. 検出器の層 ----------------
     each: track（飛跡），ecal／hcal（'shower' シャワーで止まる，'trace' 通った痕だけ，null），muon（ミュオン検出器まで届く） */
  var LAYERS = ['track', 'ecal', 'hcal', 'muon'];
  var KINDS = {
    'e-': { q: -1, track: true, ecal: 'shower', hcal: null, muon: null },
    'gamma': { q: 0, track: false, ecal: 'shower', hcal: null, muon: null },
    'mu-': { q: -1, track: true, ecal: 'trace', hcal: 'trace', muon: true },
    'pi+': { q: 1, track: true, ecal: 'trace', hcal: 'shower', muon: null },
    'n': { q: 0, track: false, ecal: null, hcal: 'shower', muon: null },
    'nu': { q: 0, track: false, ecal: null, hcal: null, muon: null }
  };
  function hits(k) { return LAYERS.filter(function (l) { return !!KINDS[k][l]; }); }
  /* 層ごとの状態：'stop'（ここで止まる），'pass'（通った痕だけ），'none'（痕なし） */
  function state(k, l) { var v = KINDS[k][l]; return v === 'shower' ? 'stop' : v ? 'pass' : 'none'; }
  function stopAt(k) { return LAYERS.filter(function (l) { return state(k, l) === 'stop'; })[0] || null; }
  function passed(k) { return LAYERS.filter(function (l) { return state(k, l) === 'pass'; }); }
  /* クイズの 1 巡：全種類を 1 回ずつ混ぜて配る．前の巡の最後（prev）と同じ粒子から始めない */
  function deal(rnd, prev) { var a = Object.keys(KINDS), i, j, x; for (i = a.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); x = a[i]; a[i] = a[j]; a[j] = x; } if (a[0] === prev) a.push(a.shift()); return a; }
  /* 痕だけから粒子を当てる（クイズの答え合わせと，見分けられることの確かめ） */
  function identify(sig) {
    return Object.keys(KINDS).filter(function (k) { return LAYERS.every(function (l) { return (KINDS[k][l] || null) === (sig[l] || null); }); });
  }

  /* ---------------- 3. 電磁シャワー（Heitler の模型） ---------------- */
  /* 本文 16.8.2 項の式 X0 ∝ A/(Z(Z+1) ln(287/√Z))．戻り値は質量厚さの相対値．化合物は重さの割合で 1/X0 を足す */
  var ATOM = { O: [8, 15.999], Na: [11, 22.990], Si: [14, 28.085], Ge: [32, 72.630], I: [53, 126.904], W: [74, 183.84], Pb: [82, 207.2], Bi: [83, 208.980] };
  function relEl(s) { var Z = ATOM[s][0]; return ATOM[s][1] / (Z * (Z + 1) * Math.log(287 / Math.sqrt(Z))); }
  function relX0(f) { var M = 0, inv = 0; Object.keys(f).forEach(function (s) { M += f[s] * ATOM[s][1]; }); Object.keys(f).forEach(function (s) { inv += f[s] * ATOM[s][1] / M / relEl(s); }); return 1 / inv; }
  var SCALE = 0.89 * 8.30 / relX0({ Pb: 1, W: 1, O: 4 });              /* 比例の定数は PbWO4 の本文の値 0.89 cm に合わせる */
  function x0calc(f, rho) { return SCALE * relX0(f) / rho; }            /* 放射長 [cm] */
  var MIP = 0.002;                                                      /* 電離で失うエネルギーの目安 2 MeV cm²/g（本文 16.9.3 項） */
  var MATERIALS = {
    pwo: { name: 'PbWO_{4}', rho: 8.30, f: { Pb: 1, W: 1, O: 4 }, X0: 0.89, from: 'text' },
    bgo: { name: 'BGO', rho: 7.13, f: { Bi: 4, Ge: 3, O: 12 }, from: 'calc' },
    nai: { name: 'NaI', rho: 3.67, f: { Na: 1, I: 1 }, X0: 2.59, from: 'text' },
    si: { name: 'Si', rho: 2.33, f: { Si: 1 }, from: 'calc' }
  };
  Object.keys(MATERIALS).forEach(function (k) { var m = MATERIALS[k]; if (!m.X0) m.X0 = x0calc(m.f, m.rho); m.Ec = MIP * m.rho * m.X0; });
  /* 1 個あたりのエネルギーが臨界エネルギー Ec を下回らない間，X0 ごとに 2 倍．n 回，N = 2^n 個，深さ n X0 */
  function shower(E, k) {
    var m = MATERIALS[k], n = Math.max(0, Math.floor(Math.log(E / m.Ec) / Math.LN2 + 1e-9)), N = Math.pow(2, n);
    return { n: n, N: N, depth: n * m.X0, each: E / N, X0: m.X0, Ec: m.Ec };
  }
  /* 世代ごとの粒子の種類（0：電子か陽電子，1：光子）．電子 → 電子＋光子，光子 → 電子＋陽電子 */
  function kinds(n) { var out = [[0]], i, j; for (i = 0; i < n; i++) { var a = []; for (j = 0; j < out[i].length; j++) { a.push(0, out[i][j] ? 0 : 1); } out.push(a); } return out; }

  g.EPP_DETECTOR = { KAPPA: KAPPA, PARTICLES: PARTICLES, ANDERSON: ANDERSON, radius: radius, force: force, side: side, at: at, beta: beta, ionize: ionize, track: track, reaches: reaches,
    LAYERS: LAYERS, KINDS: KINDS, hits: hits, state: state, stopAt: stopAt, passed: passed, deal: deal, identify: identify, MATERIALS: MATERIALS, x0calc: x0calc, MIP: MIP, shower: shower, kinds: kinds };
})(typeof window !== 'undefined' ? window : globalThis);
