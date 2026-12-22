/* higgs.model.js — 自発的対称性の破れと質量の計算（DOM に触れない純粋な関数）
   場面 1：V = −μ²|φ|² + λ|φ|⁴，φ = (φ1 + iφ2)/√2（本文 13.7.2 項）．λ = 1 とした目盛り（単位なし）
   場面 2：質量・エネルギー GeV，長さ fm（弱い力）と nm（超伝導体） */
(function (g) {
  'use strict';
  var LAMBDA = 1;
  /* r = √(φ1² + φ2²)，つまり |φ|² = r²/2 */
  function V(r, mu2) { var s = r * r / 2; return -mu2 * s + LAMBDA * s * s; }
  function dV(r, mu2) { return -mu2 * r + LAMBDA * r * r * r; }
  function vev(mu2) { return mu2 > 0 ? Math.sqrt(mu2 / LAMBDA) : 0; }                 /* 谷底の半径 v = μ/√λ */
  /* 最小点のまわりの曲率 = 質量の 2 乗．破れているとき：谷に沿う 0，谷を登る 2μ²．対称なとき：どちらも −μ² */
  function masses(mu2) { return mu2 > 0 ? { along: 0, climb: Math.sqrt(2 * mu2) } : { along: Math.sqrt(-mu2), climb: Math.sqrt(-mu2) }; }
  /* V(r) = top となる外側の半径（曲面を切る所） */
  function rim(mu2, top) { return Math.sqrt((mu2 + Math.sqrt(mu2 * mu2 + 4 * LAMBDA * top)) / LAMBDA); }

  /* 一様な場の運動方程式 φ_i'' = −∂V/∂φ_i − Γ φ_i' を 4 次の Runge–Kutta 法で解く．
     p0 = [φ1, φ2, φ1', φ2']．戻り値：等間隔 n+1 点の [φ1, φ2, φ1', φ2'] */
  function deriv(p, mu2, G) {
    var k = mu2 - LAMBDA * (p[0] * p[0] + p[1] * p[1]);
    return [p[2], p[3], k * p[0] - G * p[2], k * p[1] - G * p[3]];
  }
  function roll(p0, mu2, G, T, n) {
    var out = [p0.slice()], p = p0.slice(), sub = Math.max(1, Math.ceil(T / n / 0.05)), h = T / n / sub;
    function add(a, b, c) { return a.map(function (x, i) { return x + c * b[i]; }); }
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < sub; j++) {
        var a = deriv(p, mu2, G), b = deriv(add(p, a, h / 2), mu2, G), c = deriv(add(p, b, h / 2), mu2, G), d = deriv(add(p, c, h), mu2, G);
        p = p.map(function (x, k) { return x + h / 6 * (a[k] + 2 * b[k] + 2 * c[k] + d[k]); });
      }
      out.push(p.slice());
    }
    return out;
  }
  function energy(p, mu2) { return 0.5 * (p[2] * p[2] + p[3] * p[3]) + V(Math.hypot(p[0], p[1]), mu2); }

  /* ---- 質量 ---- */
  var V0 = 246.2;                  /* 真空期待値 [GeV]（本文 13.8.3 項） */
  var HBARC = 197.327;             /* ħc [MeV fm] = [eV nm] */
  var LL_PB = 39;                  /* Pb の侵入長 [nm]（本文 表13.5） */
  /* 本文 表13.3 の質量 [GeV]．k = 質量 ÷ v：フェルミオン y_f/√2，W は g/2，Z は √(g²+g′²)/2，Higgs は √(2λ) */
  var LIST = [
    { id: 'e', name: '電子', sym: '*e*', m: 0.000511, kind: 'f' },
    { id: 'mu', name: 'ミュー粒子', sym: '*μ*', m: 0.10566, kind: 'f' },
    { id: 'tau', name: 'タウ粒子', sym: '*τ*', m: 1.77686, kind: 'f' },
    { id: 'b', name: 'ボトム', sym: '*b*', m: 4.18, kind: 'f' },
    { id: 'W', name: 'W', sym: '*W*', m: 80.377, kind: 'g' },
    { id: 'Z', name: 'Z', sym: '*Z*', m: 91.188, kind: 'g' },
    { id: 'H', name: 'Higgs 粒子', sym: '*H*', m: 125.25, kind: 'h' },
    { id: 't', name: 'トップ', sym: '*t*', m: 172.7, kind: 'f' }
  ];
  LIST.forEach(function (p) { p.k = p.m / V0; });
  function get(id) { return LIST.filter(function (p) { return p.id === id; })[0]; }
  function mass(k, v) { return k * v; }
  /* 直線 m = k v の読み方．ふつうの目盛り：傾きが v．両対数の目盛り：傾きは v によらず 1 で，結合 1 での高さが v（v を変えると平行に上下する） */
  function reading(log, v) { return log ? { by: 'height', word: '高さ', at: 1, value: mass(1, v) } : { by: 'slope', word: '傾き', run: 0.1, rise: mass(0.1, v), value: v }; }
  function yukawa(k) { return Math.SQRT2 * k; }                     /* y_f = √2 m_f/v */
  function gauge() { return 2 * get('W').k; }                       /* g = 2 m_W/v */
  function quartic() { var k = get('H').k; return k * k / 2; }      /* λ = m_H²/2v² */
  function reachW(v) { return v > 0 ? HBARC / 1000 / mass(get('W').k, v) : Infinity; }        /* ħ/(m_W c) [fm] */
  function reachPb(v) { return v > 0 ? LL_PB * V0 / v : Infinity; }                           /* 侵入長 ∝ 1/|Ψ| を同じ割合で [nm] */
  function photonPb() { return HBARC / LL_PB; }                                               /* Pb の中の光子の質量 [eV] */
  function decay(x) { return Math.exp(-x); }
  g.EPP_HIGGS = { LAMBDA: LAMBDA, V: V, dV: dV, vev: vev, masses: masses, rim: rim, roll: roll, energy: energy,
    V0: V0, HBARC: HBARC, LL_PB: LL_PB, LIST: LIST, get: get, mass: mass, reading: reading, yukawa: yukawa, gauge: gauge, quartic: quartic, reachW: reachW, reachPb: reachPb, photonPb: photonPb, decay: decay };
})(typeof window !== 'undefined' ? window : globalThis);
