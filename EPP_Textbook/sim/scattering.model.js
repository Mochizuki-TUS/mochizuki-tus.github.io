/* scattering.model.js — Rutherford 散乱と形状因子の計算（DOM に触れない純粋な関数）
   単位：長さ fm，エネルギー MeV，角度 rad（名前に Deg があれば度） */
(function (g) {
  'use strict';
  var KE2 = 1.44;               /* e²/(4πε₀) [MeV fm]．本文 2.1.2 項 */
  var HBARC = 197.327;          /* ħc [MeV fm]．本文 1.7.2 項 */
  var Z1 = 2, Z2 = 79, A_AU = 197;
  var R_AU = 1.2 * Math.pow(A_AU, 1 / 3);   /* 金の原子核の半径 7.0 fm．本文 2.1.2 項 */
  var R_ATOM = 1e5;             /* Thomson 模型の正電荷の球の半径 10⁻¹⁰ m．本文 2.1.2 項 */
  var BMAX = 100;               /* ねらう範囲（中心からのずれの最大）[fm] */
  var MP = 938.272, LAM2 = 0.71e6, RP = 0.84;   /* 陽子の質量，双極子形の Λ_D² [MeV²]，電荷半径 [fm] */
  var DEG = 180 / Math.PI;

  /* ---- Rutherford 散乱 ---- */
  function dist(E) { return Z1 * Z2 * KE2 / E; }                         /* 正面衝突の最近接距離 d [fm] */
  function theta(b, E) { return 2 * Math.atan2(dist(E) / 2, b); }        /* b = (d/2) cot(θ/2) */
  function impact(th, E) { return dist(E) / 2 / Math.tan(th / 2); }
  function closest(b, E) { var a = dist(E) / 2; return a + Math.sqrt(a * a + b * b); }
  function dsdo(th, E) { return Math.pow(dist(E) / 4, 2) / Math.pow(Math.sin(th / 2), 4); }   /* [fm²/sr] */
  /* 正電荷が半径 R の球に一様に広がっているとき（b ≤ R）．力積から求めた小さい角 */
  function thetaThomson(b, E, R) {
    R = R || R_ATOM; if (b === 0) return 0;
    var s = Math.sqrt(Math.max(0, 1 - b * b / (R * R)));
    return dist(E) * (b * s / (R * R) + (b / (R * R)) / (1 + s));        /* (1−s)/b を桁落ちしない形で */
  }
  /* 双曲線の軌道．左から +x の向きに入射し，中心は原点，y の側に b だけずれる（b の符号＝側）．
     離心率 e，助変数 F：t = a(e sinh F + F)（遠くでの速さを 1 とした時間） */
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
  function track(b, E, T, n) {                                           /* −T から T まで，等しい時間ごとの n+1 点 */
    var a = dist(E) / 2, e = Math.sqrt(1 + b * b / (a * a)), out = [];
    for (var i = 0; i <= n; i++) out.push(orbit(b, E, solveF(-T + 2 * T * i / n, a, e)));
    return out;
  }
  function aim(u) { return BMAX * Math.sqrt(u); }                        /* 半径 BMAX の円の中へ一様に撃つ */
  /* 円の中へ N 個撃ったとき，角度が t0〜t1 に入る数の期待値 */
  function expected(N, t0, t1, E) {
    var b0 = t0 <= 0 ? BMAX : Math.min(BMAX, impact(t0, E)), b1 = t1 >= Math.PI ? 0 : Math.min(BMAX, impact(t1, E));
    return N * (b0 * b0 - b1 * b1) / (BMAX * BMAX);
  }

  /* 同じ条件で，式の値を「幅 w（rad）あたりの数」に直したもの．ねらいを絞らないときの続きも描けるように，小さい角でも切らない */
  function perWidth(N, th, w, E) { var a = dist(E) / 2, s = Math.sin(th / 2); return N * a * a / (BMAX * BMAX) * Math.cos(th / 2) / (s * s * s) * w; }
  function thetaMin(E) { return theta(BMAX, E); }                        /* ねらった範囲の縁で曲がる角＝出てくる角の下限 */
  function passing(n) { return n * (Math.pow(R_ATOM / BMAX, 2) - 1); }    /* 原子の断面に一様に撃つとき，n 個がねらいの中へ入るまでに外を通る数 */

  /* ---- 形状因子 ---- */
  var TARGET = {
    point: { M: MP, R: 0, F: function () { return 1; } },
    proton: { M: MP, R: RP, F: function (q) { var Q = q * HBARC; return Math.pow(1 + Q * Q / LAM2, -2); } },
    gold: { M: A_AU * MP, R: R_AU, F: function (q) { return ball(q * R_AU); } }
  };
  function ball(x) { return Math.abs(x) < 0.02 ? 1 - x * x / 10 : 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x); }
  function lambdabar(E) { return HBARC / E; }                            /* ƛ = ħc/(pc)．電子の質量は無視（E ≫ 0.511 MeV） */
  function momentum(E, th, M) { var s = Math.sin(th / 2), Ep = E / (1 + 2 * E * s * s / M); return 2 * s * Math.sqrt(E * Ep) / HBARC; }   /* 運動量移行 q [1/fm]．標的のはね返りを含む */
  function strength(name, E, th) { var t = TARGET[name], f = t.F(momentum(E, th, t.M)); return f * f; }      /* 点の標的を 1 とした強さ F² */
  function j0(x) {
    x = Math.abs(x); var y, z, p, q;
    if (x < 8) { y = x * x; p = 57568490574 + y * (-13362590354 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * -184.9052456)))); q = 57568490411 + y * (1029532985 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y)))); return p / q; }
    z = 8 / x; y = z * z; p = 1 + y * (-0.1098628627e-2 + y * (0.2734510407e-4 + y * (-0.2073370639e-5 + y * 0.2093887211e-6))); q = -0.1562499995e-1 + y * (0.1430488765e-3 + y * (-0.6911147651e-5 + y * (0.7621095161e-6 - y * 0.934935152e-7)));
    return Math.sqrt(0.636619772 / x) * (Math.cos(x - 0.785398164) * p - z * Math.sin(x - 0.785398164) * q);
  }
  /* 奥行きの方向に足した電荷の分布を，幅 s のガウス関数でぼかしたもの（半径 r での値） */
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
