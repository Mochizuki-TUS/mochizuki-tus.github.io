/* parity.model.js — 空間反転・鏡映・荷電共役・時間反転の計算（DOM に触れない）
   座標は右手系 [x, y, z]．z が上．鏡は y = 0 の面（左が y < 0，右が y > 0），反転の中心は原点 O． */
(function (g) {
  'use strict';
  /* ---- 行列とベクトル ---- */
  function mul(A, v) { return [0, 1, 2].map(function (i) { return A[i][0] * v[0] + A[i][1] * v[1] + A[i][2] * v[2]; }); }
  function matmul(A, B) { return [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]; }); }); }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function det(A) { return dot(A[0], cross(A[1], A[2])); }
  /* 余因子行列．面積のベクトル u × v は，点が L で移ると cof(L)(u × v) になる */
  function cof(A) { return [cross(A[1], A[2]), cross(A[2], A[0]), cross(A[0], A[1])]; }
  var OPS = {
    I: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    M: [[1, 0, 0], [0, -1, 0], [0, 0, 1]],          /* 鏡映（鏡は y = 0 の面） */
    P: [[-1, 0, 0], [0, -1, 0], [0, 0, -1]],        /* 空間反転 */
    R: [[-1, 0, 0], [0, 1, 0], [0, 0, -1]]          /* 鏡の法線（y 軸）まわりの 180° 回転 */
  };
  /* 途中の写像 L(t) = (1−t)·1 + t·（操作）．どの点も，もとの場所から移った先へまっすぐ進む */
  function partial(op, t) { return OPS.I.map(function (r, i) { return r.map(function (v, j) { return (1 - t) * v + t * OPS[op][i][j]; }); }); }
  var polar = function (L, v) { return mul(L, v); };             /* 極性ベクトル（矢印の両端が点として移る） */
  var axial = function (L, v) { return mul(cof(L), v); };        /* 軸性ベクトル（回転の輪が移り，右手の法則で決め直す） */
  /* 軸 a のまわりの輪の座標系：e1 × e2 = a（右手の法則で反時計回り） */
  function frame(axis) { return axis === 'z' ? { a: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0] } : { a: [0, 1, 0], e1: [1, 0, 0], e2: [0, 0, -1] }; }
  function comb(f, x, y, z) { return [0, 1, 2].map(function (i) { return x * f.e1[i] + y * f.e2[i] + z * f.a[i]; }); }
  /* らせんの向き：+1 右ねじ，−1 左ねじ（ねじれ率の符号．t = 0 で測る） */
  function handedness(L, axis) {
    var f = frame(axis), k = 0.3;
    var d1 = mul(L, comb(f, 0, 1, k)), d2 = mul(L, comb(f, -1, 0, 0)), d3 = mul(L, comb(f, 0, -1, 0));
    return Math.sign(dot(cross(d1, d2), d3));
  }

  /* ---- Wu の実験 ----  dN/dΩ ∝ 1 + a cosθ，a = α P v/c（本文 6.2.3 項） */
  var WU = { alpha: -1, beta: 0.6, N: 400 };                      /* β = 0.6 と置く．P = 0.67 で a = −0.40（図6.2 と同じ） */
  function asym(P, broken) { return broken ? WU.alpha * P * WU.beta : 0; }
  function upFraction(a) { return 0.5 * (1 + a / 2); }            /* スピンの側の半球へ出る割合 */
  function cosTheta(u, a) { return Math.abs(a) < 1e-9 ? 2 * u - 1 : (-1 + Math.sqrt((1 - a) * (1 - a) + 4 * a * u)) / a; }   /* 累積分布の逆関数 */
  function electrons(n, a, rnd) {                                 /* 電子の向き．スピンは +z */
    var out = []; for (var i = 0; i < n; i++) { var c = cosTheta(rnd(), a), f = 2 * Math.PI * rnd(), s = Math.sqrt(Math.max(0, 1 - c * c)); out.push([s * Math.cos(f), s * Math.sin(f), c]); } return out;
  }
  /* 映した世界：スピンの向き（±z）と，電子の向き */
  function world(op, dirs) { var J = axial(OPS[op], [0, 0, 1]); return { J: J, dirs: dirs.map(function (d) { return polar(OPS[op], d); }) }; }

  /* ---- ニュートリノの 4 つの状態 ----  p，S は ±1（右向き・左向き），anti は反粒子か */
  function step(s, op) {
    if (op === 'P') return { anti: s.anti, p: -s.p, S: s.S };
    if (op === 'C') return { anti: !s.anti, p: s.p, S: s.S };
    if (op === 'T') return { anti: s.anti, p: -s.p, S: -s.S };
    throw new Error(op);
  }
  function helicity(s) { return s.p * s.S; }                      /* −1 左巻き，+1 右巻き */
  function seen(s) { return helicity(s) === (s.anti ? 1 : -1); }  /* 弱い相互作用に現れるのは，左巻きの ν と右巻きの ν̄ */

  g.EPP_PARITY = { mul: mul, matmul: matmul, cross: cross, dot: dot, det: det, cof: cof, OPS: OPS, partial: partial, polar: polar, axial: axial, frame: frame, comb: comb, handedness: handedness,
    WU: WU, asym: asym, upFraction: upFraction, cosTheta: cosTheta, electrons: electrons, world: world, step: step, helicity: helicity, seen: seen };
})(typeof window !== 'undefined' ? window : globalThis);
