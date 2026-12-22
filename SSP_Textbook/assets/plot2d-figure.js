/* plot2d-figure.js — 平面の動かせる図（固体物理学入門 第42〜44章）．スライダーとボタンで中身が変わる．
 *
 * 依存なし（canvas 2D）．file:// でも動く．日英で同一のファイル（読者に見せる言葉は，図ごとのデータと HTML の側に書く）．
 *
 * 使い方（章の HTML）：
 *   head に <script src="assets/plot2d-figure.js" defer></script>
 *   <figure id="fig43-2" class="p2d" data-p2d="ch43_qwz_bulk">
 *     <div class="p2d-static"><img src="figs/ch43_qwz_bulk.svg" alt="…"></div>
 *     <figcaption>…</figcaption>
 *   </figure>
 *   図ごとのデータ figs3d/<名前>.js（Plot2D.define('<名前>', {…})）は，この部品が自分で読み込む．
 *   部品が動くまで・JavaScript なし・印刷のときは .p2d-static の静止画が見え，動いたら操作の欄と canvas に替わる．
 *   並びは，どの幅でも 操作の欄 → 状態の文 → 図．760 px 以下では図のパネルを縦に積み，1 本目のスライダーを画面の上に留める．
 *
 * 図ごとのデータ：
 *   maxWidth: 図の幅の上限（px）
 *   initial:  { u: -3, … }                                動かす量と初期値
 *   controls: [ { slider:'u', label:'<i>u</i>', min, max, step, digits, unit },
 *               { buttons:'u', label:'…', values:[…], digits, unit } ]
 *   compute:  function (s) → m                            状態から，図に要る量を計算する（描くたびに 1 回）
 *   status:   function (s, m) → HTML                      Plot2D.items([[名前, 値], …], 文) を使う
 *   probe:    [[s, m], …]                              status に渡して高さを測る例（文の長さが変わっても，下の図が上下に動かないように）
 *   key:      HTML                                        凡例（操作の欄の下）
 *   panels:   [ { title: HTML, flex: 横幅の比, height: 高さ px, alt: function (s, m) → 文字列, draw: function (p, s, m) } ]
 * 図の中の文字は，画面の拡大縮小によらず 15 px（軸の名前と注記）と 14 px（目盛り）．
 * 文字列の中の <i>…</i>，<sub>…</sub>，<sup>…</sup>，<b>…</b> は canvas でも効く．
 */
(function () {
  'use strict';
  if (window.Plot2D && window.Plot2D._loaded) return;

  var REG = {}, WAIT = {}, NARROW = 760;
  var SANS = '"Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans JP", sans-serif';
  var SERIF = '"Times New Roman", "Hiragino Mincho ProN", serif';
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/assets\/[^\/]*$/, 'figs3d/') : 'figs3d/';
  var P2 = window.Plot2D = { _loaded: true, instances: [] };

  P2.define = function (name, spec) {
    REG[name] = spec;
    (WAIT[name] || []).forEach(function (f) { f(spec); });
    delete WAIT[name];
  };

  /* ---------- 数と色 ---------- */
  /* 負号は U+2212．plus = true なら正の数に ＋ を付ける．丸めて 0 になる数は符号なし */
  P2.num = function (x, digits, plus) {
    var t = Math.abs(x).toFixed(digits || 0), zero = parseFloat(t) === 0;
    return (zero ? '' : x < 0 ? '\u2212' : plus ? '+' : '') + t;
  };
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  /* stops = ['#rrggbb', …] を等間隔に並べた色の，t（0〜1）の位置の色 */
  P2.ramp = function (stops) {
    var c = stops.map(rgb), n = c.length - 1;
    return function (t) {
      t = Math.max(0, Math.min(1, t)) * n;
      var i = Math.min(n - 1, Math.floor(t)), f = t - i;
      return [0, 1, 2].map(function (j) { return Math.round(c[i][j] + f * (c[i + 1][j] - c[i][j])); });
    };
  };
  P2.css = function (c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; };

  /* ---------- 実対称行列の固有値と固有ベクトル（Householder で三重対角にして，陰的 QL 法．float64） ----------
   * A は長さ n*n の配列（行の順）．返り値 { E: 小さい順の固有値, V: V[i*n + k] = k 番目の固有ベクトルの第 i 成分 } */
  P2.eigSym = function (A, n) {
    var V = Float64Array.from(A), d = new Float64Array(n), e = new Float64Array(n);
    var i, j, k, l, m, f, g, h, hh, scale;
    for (j = 0; j < n; j++) d[j] = V[(n - 1) * n + j];
    for (i = n - 1; i > 0; i--) {
      scale = 0; h = 0;
      for (k = 0; k < i; k++) scale += Math.abs(d[k]);
      if (scale === 0) {
        e[i] = d[i - 1];
        for (j = 0; j < i; j++) { d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0; V[j * n + i] = 0; }
      } else {
        for (k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; }
        f = d[i - 1]; g = Math.sqrt(h); if (f > 0) g = -g;
        e[i] = scale * g; h -= f * g; d[i - 1] = f - g;
        for (j = 0; j < i; j++) e[j] = 0;
        for (j = 0; j < i; j++) {
          f = d[j]; V[j * n + i] = f; g = e[j] + V[j * n + j] * f;
          for (k = j + 1; k < i; k++) { g += V[k * n + j] * d[k]; e[k] += V[k * n + j] * f; }
          e[j] = g;
        }
        f = 0;
        for (j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
        hh = f / (h + h);
        for (j = 0; j < i; j++) e[j] -= hh * d[j];
        for (j = 0; j < i; j++) {
          f = d[j]; g = e[j];
          for (k = j; k < i; k++) V[k * n + j] -= f * e[k] + g * d[k];
          d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0;
        }
      }
      d[i] = h;
    }
    for (i = 0; i < n - 1; i++) {
      V[(n - 1) * n + i] = V[i * n + i]; V[i * n + i] = 1; h = d[i + 1];
      if (h !== 0) {
        for (k = 0; k <= i; k++) d[k] = V[k * n + i + 1] / h;
        for (j = 0; j <= i; j++) {
          g = 0;
          for (k = 0; k <= i; k++) g += V[k * n + i + 1] * V[k * n + j];
          for (k = 0; k <= i; k++) V[k * n + j] -= g * d[k];
        }
      }
      for (k = 0; k <= i; k++) V[k * n + i + 1] = 0;
    }
    for (j = 0; j < n; j++) { d[j] = V[(n - 1) * n + j]; V[(n - 1) * n + j] = 0; }
    V[n * n - 1] = 1; e[0] = 0;
    for (i = 1; i < n; i++) e[i - 1] = e[i];
    e[n - 1] = 0;
    f = 0; var tst = 0, eps = Math.pow(2, -52), p, r, dl1, el1, c, c2, c3, s, s2, it;
    for (l = 0; l < n; l++) {
      tst = Math.max(tst, Math.abs(d[l]) + Math.abs(e[l]));
      m = l;
      while (m < n - 1 && Math.abs(e[m]) > eps * tst) m++;
      if (m > l) {
        it = 0;
        do {
          g = d[l]; p = (d[l + 1] - g) / (2 * e[l]); r = Math.hypot(p, 1); if (p < 0) r = -r;
          d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r);
          dl1 = d[l + 1]; h = g - d[l];
          for (i = l + 2; i < n; i++) d[i] -= h;
          f += h; p = d[m]; c = 1; c2 = c; c3 = c; el1 = e[l + 1]; s = 0; s2 = 0;
          for (i = m - 1; i >= l; i--) {
            c3 = c2; c2 = c; s2 = s;
            g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]);
            e[i + 1] = s * r; s = e[i] / r; c = p / r;
            p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]);
            for (k = 0; k < n; k++) {
              h = V[k * n + i + 1];
              V[k * n + i + 1] = s * V[k * n + i] + c * h;
              V[k * n + i] = c * V[k * n + i] - s * h;
            }
          }
          p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p;
        } while (Math.abs(e[l]) > eps * tst && ++it < 60);
      }
      d[l] += f; e[l] = 0;
    }
    var ord = Array.from(d.keys()).sort(function (a, b) { return d[a] - d[b]; });
    var E = new Float64Array(n), U = new Float64Array(n * n);
    ord.forEach(function (o, q) { E[q] = d[o]; for (i = 0; i < n; i++) U[i * n + q] = V[i * n + o]; });
    return { E: E, V: U };
  };

  /* ---------- Qi–Wu–Zhang 模型  H = sin kx τx + sin ky τy + (u + cos kx + cos ky) τz ---------- */
  P2.qwz = {
    d: function (kx, ky, u) { return [Math.sin(kx), Math.sin(ky), u + Math.cos(kx) + Math.cos(ky)]; },
    gap: function (u) { return 2 * Math.min(Math.abs(u + 2), Math.abs(u), Math.abs(u - 2)); },
    closed: function (u) { return P2.qwz.gap(u) < 1e-9; },
    /* 下のバンドの Berry 曲率  Ω_z = ½ d·(∂x d × ∂y d)/|d|³ */
    omega: function (kx, ky, u) {
      var a = Math.sin(kx), b = Math.sin(ky), cx = Math.cos(kx), cy = Math.cos(ky), m = u + cx + cy;
      return (m * cx * cy + a * a * cy + b * b * cx) / (2 * Math.pow(a * a + b * b + m * m, 1.5));
    },
    /* 下のバンドの状態 [re1, im1, re2, im2]（d の向きと逆のスピノル．分母が 0 にならない側の書き方を選ぶ） */
    lower: function (kx, ky, u) {
      var d = P2.qwz.d(kx, ky, u), r = Math.hypot(d[0], d[1], d[2]), v;
      if (d[2] > 0) v = [-d[0], d[1], r + d[2], 0]; else v = [d[2] - r, 0, d[0], d[1]];
      var q = Math.hypot(v[0], v[1], v[2], v[3]);
      return v.map(function (x) { return x / q; });
    },
    /* N×N に区切り，四角形ごとの  −arg(内積 4 つの積)  を全部足して 2π で割る（42.8節のプログラムと同じ） */
    chern: function (u, N) {
      var s = [], i, j, tot = 0, h = 2 * Math.PI / N, Q = P2.qwz;
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) s.push(Q.lower(i * h, j * h, u));
      function mul(p, a, b) {
        var re = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], im = a[0] * b[1] - a[1] * b[0] + a[2] * b[3] - a[3] * b[2];
        return [p[0] * re - p[1] * im, p[0] * im + p[1] * re];
      }
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        var a = s[i * N + j], b = s[(i + 1) % N * N + j], c = s[(i + 1) % N * N + (j + 1) % N], e = s[i * N + (j + 1) % N];
        var p = mul(mul(mul(mul([1, 0], a, b), b, c), c, e), e, a);
        tot -= Math.atan2(p[1], p[0]);
      }
      return tot / (2 * Math.PI);
    },
    /* 幅 W 列のリボン．基底は（列 1 の軌道 1，列 1 の軌道 2，列 2 の軌道 1，…）．実対称 */
    ribbon: function (kx, u, W) {
      var n = 2 * W, H = new Float64Array(n * n), m = u + Math.cos(kx), s = Math.sin(kx), j, a, b;
      var T = [0.5, 0.5, -0.5, -0.5];                      /* 列 j → j+1 の飛び移り ½(τz + iτy) */
      for (j = 0; j < W; j++) {
        a = 2 * j;
        H[a * n + a] = m; H[(a + 1) * n + a + 1] = -m; H[a * n + a + 1] = H[(a + 1) * n + a] = s;
        if (j < W - 1) for (b = 0; b < 4; b++) {
          var r = a + 2 + (b >> 1), c = a + (b & 1);
          H[r * n + c] = H[c * n + r] = T[b];
        }
      }
      return P2.eigSym(H, n);
    }
  };

  /* ---------- 文字（<i> <b> <sub> <sup> を解釈する） ---------- */
  function runs(str) {
    var out = [], st = { i: 0, b: 0, sub: 0, sup: 0 };
    String(str).split(/(<\/?(?:i|b|sub|sup)>)/).forEach(function (t) {
      var m = /^<(\/?)(i|b|sub|sup)>$/.exec(t);
      if (m) { st[m[2]] += m[1] ? -1 : 1; return; }
      if (t) out.push({ t: t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), i: st.i, b: st.b, sub: st.sub, sup: st.sup });
    });
    return out;
  }
  function fontOf(r, px) {
    var small = r.sub || r.sup;
    return (r.i ? 'italic ' : '') + (r.b ? 'bold ' : '') + (r.i ? px * 1.08 : px) * (small ? 0.78 : 1) + 'px ' + (r.i ? SERIF : SANS);
  }

  /* ---------- 1 枚のパネル（canvas） ---------- */
  function Pane(spec, box) {
    this.spec = spec;
    this.el = document.createElement('div');
    this.el.className = 'p2d-pane';
    this.el.style.flex = (spec.flex || 1) + ' 1 0';
    if (spec.title) {
      var h = document.createElement('div');
      h.className = 'p2d-h'; h.innerHTML = spec.title;
      this.el.appendChild(h);
    }
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('role', 'img');
    this.canvas.style.height = spec.height + 'px';
    this.el.appendChild(this.canvas);
    box.appendChild(this.el);
    this.g = this.canvas.getContext('2d');
  }
  Pane.prototype = {
    begin: function () {
      var dpr = Math.min(3, window.devicePixelRatio || 1), w = this.canvas.clientWidth, h = this.spec.height;
      if (!w) return false;
      var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (this.canvas.width !== pw || this.canvas.height !== ph) { this.canvas.width = pw; this.canvas.height = ph; }
      this.W = w; this.H = h; this.dpr = dpr;
      this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.g.clearRect(0, 0, w, h);
      return true;
    },
    /* o: { px: 大きさ, color, align: 'left'|'center'|'right', base: 'middle'|'top'|'bottom', halo: true, turn: 角度 } */
    text: function (str, x, y, o) {
      o = o || {};
      var g = this.g, px = o.px || 15, rs = runs(str), w = 0;
      rs.forEach(function (r) { g.font = fontOf(r, px); r.w = g.measureText(r.t).width; w += r.w; });
      g.save();
      g.translate(x, y);
      if (o.turn) g.rotate(o.turn * Math.PI / 180);
      var x0 = o.align === 'left' ? 0 : o.align === 'right' ? -w : -w / 2;
      var y0 = o.base === 'top' ? px * 0.88 : o.base === 'bottom' ? -px * 0.18 : px * 0.36;
      g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
      [0, 1].forEach(function (pass) {
        if (!pass && !o.halo) return;
        var cx = x0;
        rs.forEach(function (r) {
          var y1 = y0 + (r.sub ? px * 0.22 : r.sup ? -px * 0.36 : 0);
          g.font = fontOf(r, px);
          if (pass) { g.fillStyle = o.color || '#222'; g.fillText(r.t, cx, y1); }
          else { g.strokeStyle = 'rgba(253,253,252,0.92)'; g.lineWidth = 4; g.strokeText(r.t, cx, y1); }
          cx += r.w;
        });
      });
      g.restore();
      return w;
    },
    line: function (pts, o) {
      o = o || {};
      var g = this.g;
      g.save();
      g.beginPath();
      pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); });
      if (o.close) g.closePath();
      if (o.fill) { g.fillStyle = o.fill; g.fill(); }
      if (o.color) {
        g.strokeStyle = o.color; g.lineWidth = o.width || 1; g.lineJoin = 'round'; g.lineCap = o.cap || 'round';
        if (o.dash) { g.setLineDash(o.dash); g.lineCap = 'butt'; }
        g.stroke();
      }
      g.restore();
    },
    dot: function (x, y, r, o) {
      var g = this.g;
      g.save(); g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI);
      if (o.fill) { g.fillStyle = o.fill; g.fill(); }
      if (o.color) { g.strokeStyle = o.color; g.lineWidth = o.width || 1.5; g.stroke(); }
      g.restore();
    },
    arrow: function (x1, y1, x2, y2, o) {
      var L = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / L, s = (y2 - y1) / L, h = o.head || 13, w = h * 0.46;
      this.line([[x1, y1], [x2 - c * h * 0.8, y2 - s * h * 0.8]], { color: o.color, width: o.width || 3.5 });
      this.line([[x2, y2], [x2 - c * h - s * -w, y2 - s * h - c * w], [x2 - c * h + s * -w, y2 - s * h + c * w]], { fill: o.color, close: true });
    },
    /* 座標軸．o: { box:[左, 上, 右, 下] の余白 px, x:[最小, 最大], y:[…], xt:[[値, 文字], …], yt:[…], xl, yl, grid, equal }．
     * 返り値の X(x)，Y(y) は画面の座標．inside(f) は枠の中だけに描く */
    axes: function (o) {
      var b = o.box, L = b[0], T = b[1], R = this.W - b[2], D = this.H - b[3], me = this, g = this.g;
      if (o.equal) {
        var side = Math.min(R - L, D - T), cx = (L + R) / 2;
        L = cx - side / 2; R = cx + side / 2; D = T + side;
      }
      var a = {
        L: L, T: T, R: R, D: D,
        X: function (x) { return L + (x - o.x[0]) / (o.x[1] - o.x[0]) * (R - L); },
        Y: function (y) { return D - (y - o.y[0]) / (o.y[1] - o.y[0]) * (D - T); },
        inside: function (f) { g.save(); g.beginPath(); g.rect(L, T, R - L, D - T); g.clip(); f(); g.restore(); },
        curve: function (xs, ys, st) { me.line(xs.map(function (x, i) { return [a.X(x), a.Y(ys[i])]; }), st); },
        frame: function () { me.line([[L, T], [R, T], [R, D], [L, D]], { color: '#666', width: 1, close: true }); }
      };
      (o.xt || []).forEach(function (t) {
        var x = a.X(t[0]);
        if (o.grid) me.line([[x, T], [x, D]], { color: '#e3e6e6', width: 1 });
        me.line([[x, D], [x, D + 4]], { color: '#666' });
        me.text(t[1], x, D + 7, { px: 14, base: 'top', color: '#333' });
      });
      (o.yt || []).forEach(function (t) {
        var y = a.Y(t[0]);
        if (o.grid) me.line([[L, y], [R, y]], { color: '#e3e6e6', width: 1 });
        me.line([[L - 4, y], [L, y]], { color: '#666' });
        me.text(t[1], L - 7, y, { px: 14, align: 'right', color: '#333' });
      });
      if (o.xl) me.text(o.xl, (L + R) / 2, D + 27, { base: 'top' });
      if (o.yl) me.text(o.yl, (o.ylx == null ? 11 : o.ylx) + L - b[0], (T + D) / 2, { turn: -90 });
      a.frame();
      return a;
    },
    /* 色の面．val(i, j) → [r, g, b]．i は左から，j は下から */
    raster: function (a, nx, ny, val) {
      var c = document.createElement('canvas');
      c.width = nx; c.height = ny;
      var q = c.getContext('2d'), im = q.createImageData(nx, ny);
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var v = val(i, j), o = 4 * ((ny - 1 - j) * nx + i);
        im.data[o] = v[0]; im.data[o + 1] = v[1]; im.data[o + 2] = v[2]; im.data[o + 3] = 255;
      }
      q.putImageData(im, 0, 0);
      this.g.save();
      this.g.imageSmoothingEnabled = true;
      this.g.drawImage(c, a.L, a.T, a.R - a.L, a.D - a.T);
      this.g.restore();
    }
  };

  /* 状態の文：[名前, 値] の組を横に並べ，下に文を 1 つ */
  P2.items = function (list, note) {
    return '<dl class="p2d-items">' + list.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') +
      '</dl><p class="p2d-note">' + (note || '&nbsp;') + '</p>';
  };

  /* ---------- 図 ---------- */
  function Figure(root, spec) {
    var self = this;
    this.root = root; this.spec = spec; this.state = {};
    Object.keys(spec.initial).forEach(function (k) { self.state[k] = spec.initial[k]; });
    var ui = this.ui = document.createElement('div');
    ui.className = 'p2d-ui';
    if (spec.maxWidth) ui.style.maxWidth = spec.maxWidth + 'px';
    this.sync = [];
    (spec.controls || []).forEach(function (c, i) { ui.appendChild(c.slider ? self.slider(c, i) : self.buttons(c)); });
    this.box = document.createElement('div');
    this.box.className = 'p2d-status';
    this.box.setAttribute('aria-live', 'polite');
    ui.appendChild(this.box);
    var row = document.createElement('div');
    row.className = 'p2d-panes' + (spec.stack ? ' p2d-stack' : '');
    ui.appendChild(row);
    root.insertBefore(ui, root.querySelector('figcaption'));
    root.classList.add('p2d-on');
    this.panes = spec.panels.map(function (p) { return new Pane(p, row); });
    if (spec.key) {
      var k = document.createElement('div');
      k.className = 'p2d-key'; k.innerHTML = spec.key;
      ui.appendChild(k);
    }
    this.reserve();
    this.update();
    this.width = ui.clientWidth;
    function top() {                           /* 上に貼り付く見出しの帯の下に，スライダーを留める */
      var h = document.querySelector('header.site');
      ui.style.setProperty('--p2d-top', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px');
    }
    top();
    function again() { top(); if (ui.clientWidth !== self.width || self.dpr !== window.devicePixelRatio) { self.width = ui.clientWidth; self.reserve(); self.draw(); } }
    if (window.ResizeObserver) new ResizeObserver(again).observe(ui);
    window.addEventListener('resize', again);
  }
  Figure.prototype = {
    set: function (key, v) {
      this.state[key] = Object.is(v, -0) ? 0 : v;
      var self = this;
      if (this.pending) return;
      this.pending = true;                     /* 1 コマに 1 回だけ計算して描く */
      (window.requestAnimationFrame || setTimeout)(function () { self.pending = false; self.update(); });
    },
    slider: function (c, i) {
      var self = this, row = document.createElement('div'), lab = document.createElement('label'), inp = document.createElement('input'), out = document.createElement('output');
      row.className = 'p2d-row p2d-slide' + (i === 0 ? ' p2d-first' : '');
      lab.innerHTML = c.label;
      lab.htmlFor = inp.id = 'p2d-' + this.root.getAttribute('data-p2d') + '-' + c.slider;
      inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step;
      inp.value = this.state[c.slider];
      out.htmlFor = inp.id;
      inp.addEventListener('input', function () { self.set(c.slider, parseFloat(parseFloat(inp.value).toFixed(6))); });
      this.sync.push(function (s) {
        var t = P2.num(s[c.slider], c.digits) + (c.unit ? ' ' + c.unit : '');
        inp.value = s[c.slider]; out.textContent = t; inp.setAttribute('aria-valuetext', t);
      });
      row.appendChild(lab); row.appendChild(inp); row.appendChild(out);
      return row;
    },
    buttons: function (c) {
      var self = this, row = document.createElement('div');
      row.className = 'p2d-row p2d-btns';
      row.setAttribute('role', 'group');
      if (c.label) { var l = document.createElement('span'); l.className = 'p2d-lab'; l.innerHTML = c.label; row.appendChild(l); row.setAttribute('aria-label', l.textContent); }
      c.values.forEach(function (v) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = P2.num(v, c.digits) + (c.unit ? ' ' + c.unit : '');
        b.addEventListener('click', function () { self.set(c.buttons, v); });
        self.sync.push(function (s) { b.setAttribute('aria-pressed', Math.abs(s[c.buttons] - v) < 1e-9 ? 'true' : 'false'); });
        row.appendChild(b);
      });
      return row;
    },
    reserve: function () {                     /* 状態の欄の高さを，いちばん長い文に合わせる */
      var box = this.box, spec = this.spec, h = 0;
      if (!spec.probe) return;
      box.style.minHeight = '';
      spec.probe.forEach(function (q) { box.innerHTML = spec.status(q[0], q[1]); h = Math.max(h, box.offsetHeight); });
      box.style.minHeight = h + 'px';
      box.innerHTML = this.html || '';
    },
    update: function () {
      var s = this.state;
      this.model = this.spec.compute ? this.spec.compute(s) : null;
      this.sync.forEach(function (f) { f(s); });
      var html = this.spec.status ? this.spec.status(s, this.model) : '';
      if (html !== this.html) { this.box.innerHTML = html; this.html = html; }
      this.draw();
    },
    draw: function () {
      var s = this.state, m = this.model;
      this.dpr = window.devicePixelRatio;
      this.panes.forEach(function (p) {
        if (!p.begin()) return;
        p.spec.draw(p, s, m);
        if (p.spec.alt) p.canvas.setAttribute('aria-label', p.spec.alt(s, m));
      });
    }
  };

  var CSS = [
    '.p2d-ui{display:none;margin:0 auto;text-align:left;font-family:' + SANS + ';font-size:0.9rem;line-height:1.6;color:#1a202c;color-scheme:light}',
    '.p2d-on .p2d-ui{display:block}',
    '.p2d-on .p2d-static{display:none}',
    '.p2d-static{overflow-x:auto}',
    '.p2d-ui i{font-family:' + SERIF + ';font-size:1.08em}',
    '.p2d-ui sub,.p2d-ui sup{font-size:0.75em;line-height:0}',
    '.p2d-row{display:flex;align-items:center;gap:0.4rem 0.6rem;margin:0 0 0.45rem}',
    '.p2d-slide label{flex:none;min-width:2.2rem}',
    '.p2d-slide input{flex:1 1 auto;min-width:0;height:1.9rem;margin:0;accent-color:var(--accent,#7b2d3b);cursor:pointer}',
    '.p2d-slide output{flex:none;min-width:4.2em;text-align:right;font-weight:700;font-variant-numeric:tabular-nums}',
    '.p2d-btns{flex-wrap:wrap}',
    '.p2d-lab{color:#4a5568}',
    '.p2d-btns button{font:inherit;color:#1a202c;background:#fff;border:1px solid #a9b2b2;border-radius:5px;min-width:2.7rem;min-height:2.2rem;padding:0.1rem 0.6rem;cursor:pointer;font-variant-numeric:tabular-nums}',
    '.p2d-btns button:hover{background:var(--accent-light,#f8eef0)}',
    '.p2d-btns button:focus-visible,.p2d-slide input:focus-visible{outline:2px solid var(--accent,#7b2d3b);outline-offset:2px}',
    '.p2d-btns button[aria-pressed="true"]{background:var(--accent,#7b2d3b);color:#fff;border-color:var(--accent,#7b2d3b);font-weight:700}',
    '.p2d-status{background:#fff;border:1px solid var(--rule,#d5dbdb);border-left:4px solid var(--accent,#7b2d3b);border-radius:4px;padding:0.4rem 0.8rem;margin:0.2rem 0 0.7rem;box-sizing:border-box}',
    '.p2d-items{display:flex;flex-wrap:wrap;gap:0 1.6rem;margin:0}',
    '.p2d-items div{display:flex;gap:0.5rem}',
    '.p2d-items dt{color:#4a5568;font-weight:400;margin:0}',
    '.p2d-items dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums}',
    '.p2d-status .p2d-note{margin:0.1rem 0 0;text-align:left}',
    '.p2d-panes{display:flex;gap:0.6rem 1rem;align-items:flex-start}',
    '.p2d-panes.p2d-stack{flex-direction:column;align-items:stretch}',
    '.p2d-panes.p2d-stack>.p2d-pane{flex:none!important}',
    '.p2d-pane{min-width:0}',
    '.p2d-pane canvas{display:block;width:100%}',
    '.p2d-h{font-weight:700;color:var(--accent,#7b2d3b);font-size:0.9rem;text-align:center;margin:0 0 0.2rem;line-height:1.45}',
    '.p2d-key{display:flex;flex-wrap:wrap;justify-content:center;gap:0.1rem 1.2rem;margin:0.3rem 0 0;font-size:0.86rem;color:#4a5568}',
    '.p2d-key span{white-space:nowrap}',
    '.p2d-key b{display:inline-block;vertical-align:middle;width:26px;height:4px;border-radius:2px;margin-right:0.4rem}',
    '@media screen and (max-width:' + NARROW + 'px){',
    '.p2d-panes{flex-direction:column;align-items:stretch}',
    '.p2d-panes>.p2d-pane{flex:none!important}',
    '.p2d-first{position:sticky;top:var(--p2d-top,0);z-index:2;background:#fdfdfc;box-shadow:0 4px 5px -4px rgba(0,0,0,.25)}',
    '.p2d-btns{gap:0.3rem;flex-wrap:nowrap}',
    '.p2d-btns button{flex:1 1 0;min-width:0;padding:0.1rem 0.1rem}',
    '.p2d-lab{flex:none}',
    '.p2d-items{gap:0 1.1rem}',
    '}',
    '@media print{.p2d-on .p2d-ui{display:none!important}.p2d-on .p2d-static{display:block}}'
  ].join('\n');

  function start() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    Array.prototype.forEach.call(document.querySelectorAll('figure[data-p2d]'), function (root) {
      var name = root.getAttribute('data-p2d');
      function go(spec) {
        try { P2.instances.push(root._p2d = new Figure(root, spec)); }
        catch (err) {                          /* 失敗したら静止画に戻す */
          root.classList.remove('p2d-on');
          var ui = root.querySelector('.p2d-ui');
          if (ui) ui.parentNode.removeChild(ui);
          if (window.console) console.error('plot2d-figure: ' + name + ': ' + err);
        }
      }
      if (REG[name]) { go(REG[name]); return; }
      if (WAIT[name]) { WAIT[name].push(go); return; }
      WAIT[name] = [go];
      var s = document.createElement('script');
      s.src = root.getAttribute('data-p2d-src') || BASE + name + '.js';
      s.onerror = function () { if (window.console) console.warn('plot2d-figure: ' + name + ' のデータを読めない（静止画のまま）'); };
      document.head.appendChild(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
