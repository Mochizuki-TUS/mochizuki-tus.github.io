/* musr.model.js — μSR の計算（DOM に触れない純粋な関数）
   単位：時間 µs，磁場 mT，周波数 MHz，長さ nm，エネルギー MeV．値は本文 16.4 節・12.2 節 */
(function (g) {
  'use strict';
  var TAU = 2.197;                         /* μ⁺ の平均寿命 [µs] */
  var EMAX = 52.83;                        /* 陽電子の最大エネルギー [MeV] */
  var G_MU = 2.0023318, E_CH = 1.602e-19, M_MU = 1.8835e-28, PHI0 = 2.068e-15;
  var GBAR = G_MU * E_CH / (4 * Math.PI * M_MU) * 1e-9;      /* γ_μ/2π [MHz/mT]．0.13553（＝135.53 MHz/T） */
  var A0 = 0.25;                           /* 装置で決まる非対称度の大きさ（本文 0.20〜0.30） */
  var TMAX = 2, NBIN = 80;                 /* 数える時間の幅 [µs]，区切りの数（25 ns ごと） */

  /* ---- 崩壊：μ⁺ の陽電子の角分布  x²[(3−2x) + (2x−1)cosθ]（θ はスピンの向きから） */
  function aOf(x) { return (2 * x - 1) / (3 - 2 * x); }
  function aAbove(x0) { return (1 / 6 - (x0 * x0 * x0 * x0 / 2 - x0 * x0 * x0 / 3)) / frac(x0); }   /* エネルギーが x0 より上の陽電子だけで平均した a */
  function frac(x0) { return 1 / 2 - (x0 * x0 * x0 - x0 * x0 * x0 * x0 / 2); }                          /* ∫x0^1 x²(3−2x)dx．全部で 1/2 */
  function kept(x0) { return 2 * frac(x0); }                                                             /* 数えられる割合 */
  /* n 個ぶんの崩壊．ミュオンのまわりを囲む同じ大きさのカウンタで数えるので，角 phi は 1 + a cos(phi)（−π〜π） */
  function decays(n, r, parity) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var x, p, a;
      do { x = r(); } while (r() > x * x * (3 - 2 * x));
      a = parity ? 0 : aOf(x);                                 /* parity＝true：左右が対称な（実在しない）世界 */
      do { p = (2 * r() - 1) * Math.PI; } while (2 * r() > 1 + a * Math.cos(p));
      out.push({ x: x, phi: p });
    }
    return out;
  }
  function biasOf(list) { var s = 0; list.forEach(function (d) { s += Math.cos(d.phi); }); return list.length ? 2 * s / list.length : 0; }   /* 測った a ＝ 2⟨cos φ⟩ */

  /* ---- 歳差：dS/dt = γ_μ S × B（γ_μ > 0） */
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function rate(S, B) { return cross(S, B).map(function (v) { return 2 * Math.PI * GBAR * v; }); }       /* [1/µs] */
  /* 時刻 t のスピン：角速度 ω = −γB の回転（Rodrigues の式） */
  function spin(S, B, t) {
    var b = Math.sqrt(dot(B, B)); if (b === 0) return S.slice();
    var n = B.map(function (v) { return -v / b; }), q = 2 * Math.PI * GBAR * b * t, c = Math.cos(q), s = Math.sin(q), w = cross(n, S), k = dot(n, S) * (1 - c);
    return S.map(function (v, i) { return v * c + w[i] * s + n[i] * k; });
  }
  /* B の矢印の先から見下ろしたときの回る向き．+1 反時計回り，−1 時計回り，0 回らない */
  function sense(S, B) { var h = dot(B, cross(S, rate(S, B))); return Math.abs(h) < 1e-12 ? 0 : h > 0 ? 1 : -1; }

  function freq(B) { return GBAR * B; }                                     /* 1 µs あたりの回転数 */
  function spread(lam) { return 0.0609 * PHI0 / (lam * lam * 1e-18) * 1e3; }  /* 渦格子の磁場のばらつき（標準偏差）[mT] */
  function sigma(lam) { return 2 * Math.PI * GBAR * spread(lam); }          /* 緩和率 [1/µs] */
  /* 試料 s = {B, lam}．lam が無ければ磁場はどこでも同じ */
  function P(s, t) { var k = s.lam ? sigma(s.lam) * t : 0; return Math.cos(2 * Math.PI * freq(s.B) * t) * Math.exp(-k * k / 2); }
  function asym(s, t) { return A0 * P(s, t); }

  /* ---- 数える */
  function poisson(m, r) { if (m > 40) return Math.max(0, Math.round(m + Math.sqrt(m) * r.normal())); var L = Math.exp(-m), k = 0, p = r(); while (p > L) { k++; p *= r(); } return k; }
  function binTime(i) { return (i + 0.5) * TMAX / NBIN; }
  /* n 個のミュオンのうち，区切り i で F と B に入る数の期待値 */
  function expect(s, n, i) {
    var d = TMAX / NBIN, f = 0, b = 0;
    for (var k = 0; k < 4; k++) { var t = (i + (k + 0.5) / 4) * d, w = n * Math.exp(-t / TAU) / TAU * d / 4, a = asym(s, t); f += w * (1 + a) / 2; b += w * (1 - a) / 2; }
    return [f, b];
  }
  /* たまっていく計数．steps[k] = {n, F[], B[]}：ミュオンを n 個打ち込んだところまで */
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
  function ratio(d) {            /* A = (F−B)/(F+B) と統計の誤差．数が少なすぎる区切りは null */
    return d.F.map(function (f, i) { var n = f + d.B[i]; if (n < 8) return null; var a = (f - d.B[i]) / n; return { t: binTime(i), a: a, e: Math.sqrt(Math.max(1 - a * a, 0.05) / n) }; });
  }
  function sum(a) { return a.reduce(function (p, q) { return p + q; }, 0); }
  function chi(pts, fn) { var sxy = 0, sxx = 0, syy = 0; pts.forEach(function (p) { if (!p) return; var w = 1 / (p.e * p.e), y = fn(p.t); sxy += w * y * p.a; sxx += w * y * y; syy += w * p.a * p.a; }); return syy - (sxy > 0 ? sxy * sxy / sxx : 0); }
  function scan(lo, hi, n, f) { var b = lo, m = Infinity; for (var i = 0; i <= n; i++) { var x = lo + (hi - lo) * i / n, y = f(x); if (y < m) { m = y; b = x; } } return b; }
  /* 数えたデータだけから，磁場 [mT]（減衰なしの波）を読み取る */
  function readField(d) { var p = ratio(d), f = function (B) { return chi(p, function (t) { return P({ B: B }, t); }); }, b = scan(0, 60, 300, f); return scan(Math.max(0, b - 0.3), b + 0.3, 60, f); }
  /* 平均の磁場 B が分かっているとき，波の消え方から侵入長 [nm] を読み取る */
  function readLambda(d, B) { var p = ratio(d); return scan(100, 600, 500, function (L) { return chi(p, function (t) { return P({ B: B, lam: L }, t); }); }); }

  /* 1 個ずつ見せるミュオン：磁場，崩壊の時刻（0.25〜1.1 µs のものを例に選ぶ），陽電子の行き先 */
  function examples(s, n, r) {
    var out = [];
    while (out.length < n) {
      var t = -TAU * Math.log(1 - r()), B = s.lam ? s.B + spread(s.lam) * r.normal() : s.B, u = r();
      if (t < 0.25 || t > 1.1) continue;
      out.push({ t: t, B: B, side: u < (1 + A0 * Math.cos(2 * Math.PI * freq(B) * t)) / 2 ? 'F' : 'B' });
    }
    return out;
  }
  var QUANT = [-1.593, -0.967, -0.589, -0.282, 0, 0.282, 0.589, 0.967, 1.593];   /* 正規分布を 9 等分した代表値 */
  function sites(s) { return s.lam ? QUANT.map(function (z) { return s.B + z * spread(s.lam); }) : [s.B]; }

  g.EPP_MUSR = { TAU: TAU, EMAX: EMAX, GBAR: GBAR, A0: A0, TMAX: TMAX, NBIN: NBIN, aOf: aOf, aAbove: aAbove, kept: kept, decays: decays, biasOf: biasOf,
    cross: cross, dot: dot, rate: rate, spin: spin, sense: sense, freq: freq, spread: spread, sigma: sigma, P: P, asym: asym, binTime: binTime, expect: expect,
    collect: collect, ratio: ratio, sum: sum, readField: readField, readLambda: readLambda, examples: examples, sites: sites };
})(typeof window !== 'undefined' ? window : globalThis);
