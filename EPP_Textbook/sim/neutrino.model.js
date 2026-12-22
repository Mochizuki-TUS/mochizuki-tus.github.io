/* neutrino.model.js — ニュートリノ振動（真空中）と二重ベータ崩壊のスペクトル（DOM に触れない純粋な関数）
   単位：長さ km，エネルギー GeV，質量二乗差 eV²，角度は度（内部でラジアンに直す） */
(function (g) {
  'use strict';
  var K = 1.267, D = Math.PI / 180;      /* 1.267：本文 14.2.3 項の換算係数 */
  /* 本文の表14.5（順階層の中心値） */
  var PMNS = { s12: 0.307, s23: 0.546, s13: 0.0220, dm21: 7.53e-5, dm32: 2.453e-3 };
  PMNS.dm31 = PMNS.dm32 + PMNS.dm21;
  /* 本文 14.2.3 項の例と表14.3．theta は表14.5 の sin²θ から（47.6°，33.6°，8.53°） */
  var EXP = {
    t2k:  { L: 295,  E: 0.6,    dm2: 2.5e-3, theta: 47.6, span: 2.1 },
    kam:  { L: 180,  E: 3.6e-3, dm2: 7.5e-5, theta: 33.6, span: 1.12 },
    daya: { L: 1.65, E: 4e-3,   dm2: 2.5e-3, theta: 8.5,  span: 2.4 }
  };

  /* ---- 2 世代 ---- */
  function phase(dm2, L, E) { return K * dm2 * L / E; }                       /* Φ [rad] */
  function depth(theta) { var s = Math.sin(2 * theta * D); return s * s; }    /* sin²2θ */
  function change(theta, dm2, L, E) { var s = Math.sin(phase(dm2, L, E)); return depth(theta) * s * s; }   /* 別の種類になる割合 */
  function firstMax(dm2, E) { return dm2 > 0 ? Math.PI / 2 * E / (K * dm2) : Infinity; }                   /* 最初に最大になる距離 L_osc/2 [km] */

  /* ---- 3 世代 ---- 複素数は [実部, 虚部] */
  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function conj(a) { return [a[0], -a[1]]; }
  function matmul(A, B) { return A.map(function (r) { return [0, 1, 2].map(function (j) { var s = [0, 0]; for (var k = 0; k < 3; k++) { var m = mul(r[k], B[k][j]); s[0] += m[0]; s[1] += m[1]; } return s; }); }); }
  /* U = R23 · U13(δ) · R12（標準表示）．行は e, μ, τ，列は 1, 2, 3 */
  function pmns(delta) {
    var s = [PMNS.s12, PMNS.s23, PMNS.s13].map(Math.sqrt), c = [PMNS.s12, PMNS.s23, PMNS.s13].map(function (x) { return Math.sqrt(1 - x); }), d = delta * D;
    function r(x) { return [x, 0]; }
    var A = [[r(1), r(0), r(0)], [r(0), r(c[1]), r(s[1])], [r(0), r(-s[1]), r(c[1])]];
    var B = [[r(c[2]), r(0), [s[2] * Math.cos(d), -s[2] * Math.sin(d)]], [r(0), r(1), r(0)], [[-s[2] * Math.cos(d), -s[2] * Math.sin(d)], r(0), r(c[2])]];
    var C = [[r(c[0]), r(s[0]), r(0)], [r(-s[0]), r(c[0]), r(0)], [r(0), r(0), r(1)]];
    return matmul(matmul(A, B), C);
  }
  /* 種類 a（0:e，1:μ，2:τ）で生まれ，L/E [km/GeV] だけ飛んだあとの割合 [Pe, Pμ, Pτ]．反ニュートリノは U → U* */
  function probs(a, loe, delta, anti, U0) {
    var U = U0 || pmns(delta), m = [0, PMNS.dm21, PMNS.dm31];
    return [0, 1, 2].map(function (b) {
      var A = [0, 0];
      for (var i = 0; i < 3; i++) {
        var ua = anti ? U[a][i] : conj(U[a][i]), ub = anti ? conj(U[b][i]) : U[b][i], ph = -2 * K * m[i] * loe;
        var q = mul(mul(ua, ub), [Math.cos(ph), Math.sin(ph)]); A[0] += q[0]; A[1] += q[1];
      }
      return A[0] * A[0] + A[1] * A[1];
    });
  }

  /* ---- 二重ベータ崩壊 ---- 横軸は x = (E1+E2)/Q */
  var QGE = 2039 / 510.999;              /* ⁷⁶Ge の Q 値（表14.9）を電子の質量で割ったもの */
  function shape(x) { var k = x * QGE; return x <= 0 || x >= 1 ? 0 : k * Math.pow(QGE - k, 5) * (1 + 2 * k + 4 * k * k / 3 + k * k * k / 3 + Math.pow(k, 4) / 30); }   /* Primakoff–Rosen 近似 */
  /* 相補誤差関数．相対誤差 1.2e-7 以下（端の小さい裾を正しく出すため） */
  function erfc(x) {
    var z = Math.abs(x), t = 1 / (1 + 0.5 * z), p = [-1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398, 1.48851587, -0.82215223, 0.17087277], s = 0;
    for (var i = 9; i >= 0; i--) s = s * t + p[i];
    var r = t * Math.exp(-z * z + s); return x >= 0 ? r : 2 - r;
  }
  function gaussIn(a, b, mu, s) {        /* 平均 mu，標準偏差 s の Gauss 分布が [a, b] に入る割合 */
    var p = (a - mu) / s / Math.SQRT2, q = (b - mu) / s / Math.SQRT2;
    return p >= 0 ? (erfc(p) - erfc(q)) / 2 : q <= 0 ? (erfc(-q) - erfc(-p)) / 2 : 1 - (erfc(q) + erfc(-p)) / 2;
  }
  var NF = 2000, FINE = (function () { var a = [], s = 0; for (var i = 0; i < NF; i++) { var v = shape((i + 0.5) / NF); a.push(v); s += v; } return a.map(function (v) { return v / s; }); })();
  function within(a, b, fwhm) {          /* 区間 [a, b] に入る割合 {two: 2νββ, zero: 0νββ}．fwhm は Q に対する比 */
    var s = fwhm / 2.35482, t = 0;
    for (var i = 0; i < NF; i++) { var x = (i + 0.5) / NF; if (x > a - 9 * s && x < b + 9 * s) t += FINE[i] * gaussIn(a, b, x, s); }
    return { two: t, zero: gaussIn(a, b, 1, s) };
  }
  var N2 = 1e8, RATIO = 1e-6, BIN = 0.005, NB = 230;       /* 2νββ を 1 億個．0νββ はその 100 万分の 1 と仮定（図14.6 と同じ） */
  function edges() { var e = []; for (var i = 0; i <= NB; i++) e.push((i - 0.5) * BIN); return e; }     /* Q がちょうど棒の中央に来る */
  function expected(fwhm) { var e = edges(), two = [], zero = []; for (var i = 0; i < NB; i++) { var w = within(e[i], e[i + 1], fwhm); two.push(N2 * w.two); zero.push(N2 * RATIO * w.zero); } return { edges: e, two: two, zero: zero }; }
  function poisson(mu, r) {              /* r は 0〜1 の乱数．多いときは正規分布で近似 */
    if (mu <= 0) return 0;
    if (mu > 60) return Math.max(0, Math.round(mu + Math.sqrt(mu) * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())));
    var L = Math.exp(-mu), k = 0, p = 1; do { k++; p *= r(); } while (p > L); return k - 1;
  }
  function sample(ex, r) { return { edges: ex.edges, two: ex.two.map(function (m) { return poisson(m, r); }), zero: ex.zero.map(function (m) { return poisson(m, r); }) }; }
  /* 山が見えるか：Q を中心に，分解能（FWHM）の幅の中で比べる */
  function window_(fwhm) { var w = within(1 - fwhm / 2, 1 + fwhm / 2, fwhm), S = N2 * RATIO * w.zero, B = N2 * w.two; return { S: S, B: B, seen: S > 5 * Math.sqrt(B) }; }

  g.EPP_NEUTRINO = { K: K, PMNS: PMNS, EXP: EXP, phase: phase, depth: depth, change: change, firstMax: firstMax, pmns: pmns, probs: probs,
    QGE: QGE, shape: shape, erfc: erfc, within: within, edges: edges, expected: expected, sample: sample, poisson: poisson, window: window_, N2: N2, RATIO: RATIO };
})(typeof window !== 'undefined' ? window : globalThis);
