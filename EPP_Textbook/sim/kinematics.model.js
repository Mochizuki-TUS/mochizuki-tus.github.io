/* kinematics.model.js — 衝突と崩壊の運動学（DOM に触れない純粋な関数）
   自然単位 c = 1．エネルギー・運動量・質量は，場面 1 と 3 が GeV，場面 2 が MeV */
(function (g) {
  'use strict';
  var MP = 0.938272;            /* 陽子の質量 [GeV]．本文 4.6.1 項 */
  var MZ = 91.188, GZ = 2.495;  /* Z の質量と全幅 [GeV]．本文 表4.5・付録A */
  var MH = 125.25;              /* Higgs 粒子の質量 [GeV]．本文 表4.5 */
  var MMU = 0.105658;           /* ミュオンの質量 [GeV] */

  /* ---------------- 衝突 */
  function sFixed(E, m1, m2) { return m1 * m1 + m2 * m2 + 2 * m2 * E; }          /* 固定標的．式 (s-lab) */
  function rootsFixed(E) { return Math.sqrt(sFixed(E, MP, MP)); }               /* 陽子を止まった陽子に */
  function rootsCollider(E) { return 2 * E; }                                    /* 同じエネルギーの陽子どうしの正面衝突 */
  function threshold(sum, ma, mb) { return (sum * sum - ma * ma - mb * mb) / (2 * mb); }   /* 固定標的のしきい値（全エネルギー） */
  function equivalentFixed(roots) { return threshold(roots, MP, MP); }           /* 同じ √s を固定標的で出すビームの全エネルギー */
  /* p p → p p ＋ 作りたいもの．バリオン数の保存のため，反陽子には陽子がもう 1 個要る */
  var GOAL = {
    pbar: { extra: [{ id: 'p', m: MP }, { id: 'pbar', m: MP }], sum: 4 * MP },
    Z: { extra: [{ id: 'Z', m: MZ }], sum: 2 * MP + MZ },
    H: { extra: [{ id: 'H', m: MH }], sum: 2 * MP + MH }
  };
  /* 重心系で，向きを等間隔に・運動量の大きさを同じにした終状態の p*（二分法で Σ√(p²+m²) = √s を解く） */
  function commonP(roots, ms) {
    var sum = ms.reduce(function (a, m) { return a + m; }, 0); if (roots <= sum) return 0;
    var lo = 0, hi = roots; for (var i = 0; i < 80; i++) { var p = (lo + hi) / 2, e = 0; ms.forEach(function (m) { e += Math.sqrt(p * p + m * m); }); if (e > roots) hi = p; else lo = p; }
    return (lo + hi) / 2;
  }
  /* 衝突の後の粒子．kind 'fixed'｜'collider'．戻り値 {ok, beta（全体の速さ）, list:[{id, m, E, px, py, vx, vy, dir}]}．x がビームの向き */
  function final(E, goal, kind) {
    var roots = kind === 'fixed' ? rootsFixed(E) : rootsCollider(E), G = GOAL[goal], ok = roots >= G.sum * (1 - 1e-12);
    var parts = [{ id: 'p', m: MP }, { id: 'p', m: MP }].concat(ok ? G.extra : []), n = parts.length;
    var p = commonP(roots, parts.map(function (q) { return q.m; }));
    var beta = kind === 'fixed' ? Math.sqrt(E * E - MP * MP) / (E + MP) : 0;
    /* 向き：n 個を等間隔に（和が 0）．最初の角度は見やすさだけで決めた */
    var a0 = n === 2 ? 60 : n === 3 ? 210 : 45, order = n === 3 ? [0, 120, 240] : n === 4 ? [0, 180, 270, 90] : [0, 180];
    return { ok: ok, roots: roots, beta: beta, list: parts.map(function (q, i) {
      var a = (a0 + order[i]) * Math.PI / 180, f = boost({ E: Math.sqrt(p * p + q.m * q.m), px: p * Math.cos(a), py: p * Math.sin(a) }, beta);
      return { id: q.id, m: q.m, E: f.E, px: f.px, py: f.py, vx: f.px / f.E, vy: f.py / f.E, dir: a };
    }) };
  }
  /* 速さ beta で x の正の向きへ動いて見えるようにする Lorentz 変換（粒子に x 向きの速さを足す） */
  function boost(p, beta) { var ga = 1 / Math.sqrt(1 - beta * beta); return { E: ga * (p.E + beta * p.px), px: ga * (p.px + beta * p.E), py: p.py }; }

  /* ---------------- 二体崩壊（MeV） */
  function kallen(x, y, z) { return x * x + y * y + z * z - 2 * x * y - 2 * y * z - 2 * z * x; }
  function pstar(M, m1, m2) { return Math.sqrt(kallen(M * M, m1 * m1, m2 * m2)) / (2 * M); }
  var DECAY = {
    pimunu: { M: 139.570, m1: 105.658, m2: 0 },
    kpipi: { M: 493.677, m1: 139.570, m2: 134.977 },
    pigg: { M: 134.977, m1: 0, m2: 0 },
    zmumu: { M: 91188, m1: 105.658, m2: 105.658 }
  };
  /* 崩壊 1 回：娘 1 を静止系で cosθ*＝c の向き（side=±1 で上下）に．b は親の速さ．速度と運動量を，静止系 r と実験室系 l で返す */
  function decay(key, c, side, b) {
    var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), s = side * Math.sqrt(1 - c * c);
    return [[D.m1, 1], [D.m2, -1]].map(function (q) {
      var r = { E: Math.sqrt(p * p + q[0] * q[0]), px: q[1] * p * c, py: q[1] * p * s }, l = boost(r, b);
      return { r: { E: r.E, px: r.px, py: r.py, vx: r.px / r.E, vy: r.py / r.E }, l: { E: l.E, px: l.px, py: l.py, vx: l.px / l.E, vy: l.py / l.E } };
    });
  }
  function daughterBeta(key, which) { var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), m = which === 1 ? D.m1 : D.m2; return p / Math.sqrt(p * p + m * m); }
  /* 等方的に出る娘のうち，実験室系で前（親の進む向き）の半分へ出る割合 */
  function forward(key, which, b) { return (1 + Math.min(1, b / daughterBeta(key, which))) / 2; }
  /* 娘 1 の実験室系のエネルギーの範囲 [最小, 最大]．式 (decay-range) */
  function range(key, which, b) { var D = DECAY[key], p = pstar(D.M, D.m1, D.m2), m = which === 1 ? D.m1 : D.m2, e = Math.sqrt(p * p + m * m), ga = 1 / Math.sqrt(1 - b * b); return [ga * (e - b * p), ga * (e + b * p)]; }
  /* 質量ゼロの娘の半分が入る角度（度）：静止系の θ*＝90° が移る先．cosθ＝β */
  function halfAngle(b) { return Math.acos(b) * 180 / Math.PI; }

  /* ---------------- 不変質量（GeV） */
  function invMass(a, b) { var E = a.E + b.E, x = a.px + b.px, y = a.py + b.py; return Math.sqrt(Math.max(0, E * E - x * x - y * y)); }
  /* 合成データ 1 事象．r は乱数．信号：Breit–Wigner（s の分布），背景：指数関数で減るなだらかな分布．
     組の運動は，横向きの運動量（指数分布，平均 8 GeV）とビームの向きの rapidity（±1.2 で一様）．絵のため全部を 1 つの面の中で作る */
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
      var t = boost({ E: d.E, px: d.py, py: d.px }, bt);           /* まず横（y）へ */
      return boost({ E: t.E, px: t.py, py: t.px }, Math.tanh(y));  /* つぎにビーム（x）の向きへ */
    });
    return { sig: q.sig, m0: q.m, p: pair };
  }
  /* 動きながら見る人（x の正の向きに速さ b）から見た 2 個のミュオン */
  function seen(ev, b) { return ev.p.map(function (q) { return boost(q, -b); }); }
  function hist(vals, lo, hi, w) { var n = Math.round((hi - lo) / w), c = []; for (var i = 0; i < n; i++) c.push(0); vals.forEach(function (v) { var k = Math.floor((v - lo) / w); if (k >= 0 && k < n) c[k]++; }); return c; }
  /* 背景だけのときに 1 つの棒に入る数の期待値（N 事象） */
  function background(N, a, b) { var top = 1 - Math.exp(-(MAX - MIN) / SLOPE); return N * (1 - SIGNAL) * (Math.exp(-(a - MIN) / SLOPE) - Math.exp(-(b - MIN) / SLOPE)) / top; }

  g.EPP_KINEMATICS = { MP: MP, MZ: MZ, GZ: GZ, MH: MH, MMU: MMU, GOAL: GOAL, DECAY: DECAY, MIN: MIN, MAX: MAX, SIGNAL: SIGNAL,
    sFixed: sFixed, rootsFixed: rootsFixed, rootsCollider: rootsCollider, threshold: threshold, equivalentFixed: equivalentFixed, commonP: commonP, final: final, boost: boost,
    kallen: kallen, pstar: pstar, decay: decay, daughterBeta: daughterBeta, forward: forward, range: range, halfAngle: halfAngle,
    invMass: invMass, event: event, seen: seen, hist: hist, background: background };
})(typeof window !== 'undefined' ? window : globalThis);
