/* running.model.js — 走る結合定数（QED・QCD，1 ループ）とクォーク対のポテンシャル（DOM に触れない純粋な関数）
   単位：エネルギー GeV，長さ fm．距離とエネルギーは Q = ħc/r で対応させる */
(function (g) {
  'use strict';
  var HBARC = 0.197327;                    /* ħc [GeV fm] */
  var ALPHA0 = 1 / 137.036, ME = 0.51099895e-3, MZ = 91.188;
  var ALPHAS_Z = 0.118, MB = 4.18, MC = 1.27;
  var INV_MZ_ALL = 128.95;                 /* すべての荷電フェルミオンを入れた 1/α(m_Z)．本文 10.6.4 項の値（ここでは計算しない） */
  var A = 0.103, SIGMA = 0.925, E_PAIR = 0.66;   /* (4/3)α_s ħc [GeV fm]，ひも張力 [GeV/fm]，新しい対のエネルギー [GeV]．本文 図3.6 */
  var N_PER_GEVFM = 1.602177e5, G0 = 9.80665;    /* 1 GeV/fm = 1.602×10⁵ N */

  function Q(r) { return HBARC / r; }
  function dist(q) { return HBARC / q; }

  /* ---- QED：電子・陽電子の対だけの真空偏極（1 ループ）．本文の x の積分を実行した形．0 以上で，Q が大きいほど大きい */
  function piHat(q) {
    var a = 4 * ME * ME / (q * q);
    if (a > 4e3) return ALPHA0 / (15 * Math.PI) * 4 / a;          /* Q ≪ m_e：桁落ちを避けて展開の第 1 項 */
    var s = Math.sqrt(1 + a);
    return ALPHA0 / (3 * Math.PI) * (a - 5 / 3 + (1 - a / 2) * s * Math.log((s + 1) * (s + 1) / a));
  }
  function alphaRatio(r) { return 1 / (1 - piHat(Q(r))); }         /* α(r)/α(∞) */
  function alphaInv(r) { return 1 / (ALPHA0 * alphaRatio(r)); }    /* 1/α */

  /* ---- QCD */
  function beta0(nf) { return 11 - 2 * nf / 3; }
  function step(inv, q0, q1, nf) { return inv + beta0(nf) / (4 * Math.PI) * 2 * Math.log(q1 / q0); }
  /* 1/α_s(Q)．nf を省くと現実の世界（m_b，m_c でクォークの種類を 5 → 4 → 3 に替える．m_Z より上は 5 のまま） */
  function alphasInv(q, nf) {
    var inv = 1 / ALPHAS_Z;
    if (nf != null) return step(inv, MZ, q, nf);
    if (q >= MB) return step(inv, MZ, q, 5);
    inv = step(inv, MZ, MB, 5); if (q >= MC) return step(inv, MB, q, 4);
    inv = step(inv, MB, MC, 4); return step(inv, MC, q, 3);
  }
  function alphas(q, nf) { var v = alphasInv(q, nf); return v > 0 ? 1 / v : Infinity; }
  function flavors(q) { return q >= MB ? 5 : q >= MC ? 4 : 3; }

  /* ---- 絵の中の「対の列の始まり」：k = 0…n−1 番目の列は，そこまでに起きた遮蔽がちょうど (k+½)/n になる距離から始まる */
  function screenStarts(n, r0) {
    var tot = piHat(Q(r0)), out = [];
    for (var k = 0; k < n; k++) {
      var want = tot * (1 - (k + 0.5) / n), lo = Math.log(r0), hi = Math.log(1e6);
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (piHat(Q(Math.exp(m))) > want) lo = m; else hi = m; }
      out.push(Math.exp((lo + hi) / 2));
    }
    return out;
  }
  /* 絵の中の対の列．列ごとの先頭の位置 heads（中心からの長さ）から外へ，対を step ずつずらして並べる．
     対 m の近い端は heads+m·step，遠い端は heads+(m+1)·step．となりの対の近い端と遠い端は同じ距離に並ぶ（side で左右に分ける）
     → 先頭より外のどの球で切っても，1 列の合計は「近い端 1 個分」になる */
  function columns(heads, R, step) {
    var out = [];
    heads.forEach(function (h, k) { for (var m = 0; h + m * step <= R || m === 0; m++) out.push({ col: k, m: m, side: m % 2 ? -1 : 1, near: h + m * step, far: h + (m + 1) * step }); });
    return out;
  }
  function countInside(pairs, rho) { var a = 0, b = 0; pairs.forEach(function (p) { if (p.near <= rho) a++; if (p.far <= rho) b++; }); return { near: a, far: b, net: a - b }; }
  /* 絵の中の QCD の雲：r0 から r1 まで（対数の目盛で等間隔）に，足す効き目 11 の印（グルーオン）を並べる */
  function cloudStarts(n, r0, r1) { var out = []; for (var k = 0; k < n; k++) out.push(r0 * Math.pow(r1 / r0, (k + 0.5) / n)); return out; }
  function quarkTerm(nf) { return 2 * nf / 3; }                    /* 引く効き目（β₀ = 11 − 2n_f/3 の第 2 項） */
  /* 引く効き目を r0 から r まで積み上げた量．r0〜r1 の全体で，n_f が一定なら 2n_f/3 になる．nf が null なら現実の世界（5 → 4 → 3） */
  function quarkSum(r, nf, r0, r1) {
    var L = Math.log(r1 / r0); if (nf != null) return quarkTerm(nf) * Math.log(r / r0) / L;
    var c = dist(MC), b = dist(MB), part = function (x, y) { return Math.max(0, Math.log(Math.min(r, y) / x)); };
    return (quarkTerm(5) * part(r0, b) + (r > b ? quarkTerm(4) * part(b, c) : 0) + (r > c ? quarkTerm(3) * part(c, 1e9) : 0)) / L;
  }
  /* 引く印の先頭の距離：積み上げた量が ½，1½，2½ … になる所 */
  function quarkStarts(nf, r0, r1) {
    var out = [], tot = quarkSum(r1, nf, r0, r1);
    for (var k = 0; k + 0.5 < tot; k++) { var lo = Math.log(r0), hi = Math.log(r1); for (var i = 0; i < 50; i++) { var m = (lo + hi) / 2; if (quarkSum(Math.exp(m), nf, r0, r1) < k + 0.5) lo = m; else hi = m; } out.push(Math.exp(hi)); }
    return out;
  }

  /* ---- クォーク対のポテンシャル */
  function V(r) { return -A / r + SIGMA * r; }                     /* [GeV] */
  function F(r) { return A / (r * r) + SIGMA; }                    /* 引き合う力 dV/dr [GeV/fm] */
  function breakR() { return (E_PAIR + Math.sqrt(E_PAIR * E_PAIR + 4 * SIGMA * A)) / (2 * SIGMA); }
  function ton(f) { return f * N_PER_GEVFM / G0 / 1000; }          /* GeV/fm → トン重 */
  /* 電気の力（電子と陽電子） */
  function Ve(r) { return -ALPHA0 * HBARC / r; }
  function Fe(r) { return ALPHA0 * HBARC / (r * r); }
  /* 点電荷 +（−h, 0）と −（+h, 0）の電気力線（軸を含む面）．出る角度 th から −の電荷まで，または枠の外までたどる */
  function fieldLine(h, th, stepLen, lim) {
    var x = -h + stepLen * Math.cos(th), y = stepLen * Math.sin(th), p = [[x, y]];
    function dir(x, y) {
      var a = x + h, b = x - h, ra = Math.pow(a * a + y * y, 1.5), rb = Math.pow(b * b + y * y, 1.5), ex = a / ra - b / rb, ey = y / ra - y / rb, n = Math.hypot(ex, ey) || 1;
      return [ex / n, ey / n];
    }
    for (var i = 0; i < 900; i++) {
      var d = dir(x, y), e = dir(x + d[0] * stepLen / 2, y + d[1] * stepLen / 2);
      x += e[0] * stepLen; y += e[1] * stepLen; p.push([x, y]);
      if (Math.hypot(x - h, y) < 1.2 * stepLen || Math.abs(x) > lim || Math.abs(y) > lim) break;
    }
    return p;
  }

  g.EPP_RUNNING = { HBARC: HBARC, ALPHA0: ALPHA0, ME: ME, MZ: MZ, ALPHAS_Z: ALPHAS_Z, MB: MB, MC: MC, INV_MZ_ALL: INV_MZ_ALL, A: A, SIGMA: SIGMA, E_PAIR: E_PAIR,
    Q: Q, dist: dist, piHat: piHat, alphaRatio: alphaRatio, alphaInv: alphaInv, beta0: beta0, alphasInv: alphasInv, alphas: alphas, flavors: flavors,
    screenStarts: screenStarts, cloudStarts: cloudStarts, columns: columns, countInside: countInside, quarkTerm: quarkTerm, quarkSum: quarkSum, quarkStarts: quarkStarts, V: V, F: F, breakR: breakR, ton: ton, Ve: Ve, Fe: Fe, fieldLine: fieldLine };
})(typeof window !== 'undefined' ? window : globalThis);
