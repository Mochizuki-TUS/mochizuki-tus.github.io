/* surf3d-figure.js — 曲面・矢印・輪の回せる図（固体物理学入門 第39・41・42・44章）．
 *
 * 依存なし（canvas 2D，正射影）．file:// でも動く．必要な CSS は自分で挿す．
 *
 * 使い方（章の HTML）：
 *   head に <script src="assets/surf3d-figure.js" defer></script>
 *   図の所  <figure id="fig42-3"><div class="s3d" data-s3d="ch42_cone_loop"><img src="figs/ch42_cone_loop.svg" alt="…"></div><figcaption>…</figcaption></figure>
 *   図ごとの設定 figs3d/<名前>.js（Surf3D.define('<名前>', {…})）は自分で読み込む．
 *   動くまで・JavaScript なし・印刷のときは <img> が見え，動いたら操作の欄と canvas に替わる．
 *
 * ドラッグの向き：つかんだ手前の面がドラッグの向きに動く（右へ → 方位角 az が減る，下へ → 仰角 el が増え，上から見下ろす）．
 * 投影：視点の向き t = cos el (cos az, sin az, 0) + sin el e_z，右 r = (−sin az, cos az, 0)，上 u = t × r．奥行きは p·t（手前が正）．
 *   crystal-viewer.js と同じ式で，透視は付けない．奥のものから順に描く．線は短く分けて並べる．
 *
 * 設定：
 *   { layout: 'side' | 'top' | 'none',       操作の欄の置き場所（760 px 以下ではいつも 操作 → 数字 → 図 の順に縦に並ぶ）
 *     cols: n,                                  複数のパネルを n 枚ずつの段に分ける（書かなければ 1 段に並べる）
 *     state: {…初期値…}, controls: [ {type:'range', key, label, min, max, step, fmt(v)}, {type:'choice', key, label, options:[[値, HTML],…]},
 *                                    値のかわりに {key:値,…} を書くと，まとめて入れるボタンになる ],
 *     readout(state) → HTML,   calc: {…検算に使う関数…},
 *     panels: [ { w, h（最大の大きさ，px）, half（横幅の半分が何単位か）, center, shift:[右, 上]（単位）, view:{az, el}（度）, fixed（回さない）, alt,
 *                 items(state, view) → [部品,…] } ] }
 * 部品（座標は図の単位，太さと文字は px）：
 *   {t:'poly', p:[点…], fill, a, line, la, lw, shade, bias}        面．shade：面の傾きで明るさを変える強さ
 *   {t:'line', p:[点…], color, w, a, dash, back（奥の半分の濃さ）, bias}
 *   {t:'arrow', a:点, b:点, color, w, head, back, bias}
 *   {t:'dot', p, r, color, ring, a, mark:'+'|'-', markColor, bias}      {t:'disc', p, R, fill, a, line, lw}  向きによらない円板（球の輪郭．いちばん奥に描く）
 *   {t:'text', p, s, size, color, ha, dx, dy}   s の書き方：/斜体/，*太字*，_{下付き}，^{上付き}，~上線~．いちばん手前に描く
 */
(function () {
  'use strict';
  if (window.Surf3D && window.Surf3D._loaded) return;
  var REG = {}, WAIT = {}, S3 = window.Surf3D = { _loaded: true, instances: [] };
  S3.define = function (name, d) { REG[name] = d; var w = WAIT[name] || []; delete WAIT[name]; w.forEach(function (f) { f(d); }); };
  S3.get = function (name) { return REG[name]; };

  var D2R = Math.PI / 180, DEG_PER_PX = 0.5, DEG_PER_KEY = 5;
  var EN = /^en/i.test(document.documentElement.lang || '');
  var T = EN ? { hint: 'Drag to rotate', reset: 'Reset view', keys: ' (drag to rotate; the arrow keys also rotate it)' }
             : { hint: 'ドラッグで回せます', reset: '向きを戻す', keys: '（ドラッグで回せます．矢印キーでも回せます）' };
  var FONT = '"DejaVu Sans", "Helvetica Neue", Helvetica, Arial, sans-serif';
  var CSS = '.s3d-on>.s3d-fallback{display:none}' +
    '.s3d{--s3d-sans:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif}' +
    '.s3d>img{max-width:100%;height:auto}' +
    '.s3d-grid{display:flex;flex-direction:column;align-items:center;gap:.5rem;color-scheme:light}' +
    '.s3d-side.s3d-grid{flex-direction:row;justify-content:center;align-items:flex-start;gap:1.4rem}' +
    '.s3d-ui{text-align:left;font-family:var(--s3d-sans);font-size:.88rem;line-height:1.6;width:100%;box-sizing:border-box}' +
    '.s3d-side>.s3d-ui{flex:0 1 330px;order:2;min-width:0;padding-top:.6rem}' +
    '.s3d-top>.s3d-ui{max-width:760px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.3rem 1.6rem}' +
    '.s3d-top>.s3d-ui>.s3d-read{grid-column:1/-1}' +
    '.s3d-ctl{margin:0 0 .5rem}.s3d-top .s3d-ctl{margin:0}' +
    '.s3d-ctl label,.s3d-lab{display:flex;justify-content:space-between;gap:.6em;color:var(--text-muted,#4a5568)}' +
    '.s3d-ctl output{font-weight:700;color:var(--accent,#7b2d3b);white-space:nowrap;padding-right:2px}' +
    '.s3d-ctl input[type=range]{display:block;width:100%;height:1.9rem;margin:0;accent-color:var(--accent,#7b2d3b);touch-action:pan-y}' +
    '.s3d-btns{display:flex;flex-wrap:wrap;gap:.35rem}' +
    '.s3d-ui button{font:inherit;color:var(--text,#1a202c);background:#fff;border:1px solid #a9b2b2;border-radius:5px;min-height:2.2rem;padding:.1rem .7rem;cursor:pointer}' +
    '.s3d-ui button:hover{background:var(--accent-light,#f8eef0)}' +
    '.s3d-ui button:focus-visible,.s3d-ui input:focus-visible,.s3d-canvas:focus-visible{outline:2px solid var(--accent,#7b2d3b);outline-offset:2px}' +
    '.s3d-ui button[aria-pressed=true]{background:var(--accent,#7b2d3b);color:#fff;border-color:var(--accent,#7b2d3b);font-weight:700}' +
    '.s3d-read{background:#fff;border:1px solid var(--rule,#d5dbdb);border-left:4px solid var(--accent,#7b2d3b);border-radius:4px;padding:.4rem .7rem;box-sizing:border-box}' +
    '.s3d-read p{margin:0;text-align:left}.s3d-read i{font-family:"Times New Roman","Hiragino Mincho ProN",serif;font-size:1.06em}' +
    '.s3d-read sub,.s3d-read sup,.s3d-ctl sub{font-size:.72em;line-height:0}.s3d-ctl i{font-family:"Times New Roman","Hiragino Mincho ProN",serif;font-size:1.06em}' +
    '.s3d-row{display:flex;justify-content:space-between;gap:.8em}.s3d-row b{white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.s3d-view{min-width:0;width:100%}.s3d-side>.s3d-view{flex:1 1 0}' +
    '.s3d-stage{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:4px 12px;-webkit-user-select:none;user-select:none}' +
    '.s3d-canvas{display:block;touch-action:pan-y;cursor:grab;border-radius:4px}.s3d-canvas.s3d-grab{cursor:grabbing}' +
    '.s3d-canvas.s3d-fixed{cursor:default;touch-action:auto}' +
    '.s3d-bar{display:flex;justify-content:center;align-items:center;gap:.8em;margin:.15rem auto .1rem;font-size:.8rem;color:var(--text-muted,#4a5568)}' +
    '.s3d-bar button{font:inherit;color:var(--accent,#7b2d3b);background:#fff;border:1px solid var(--rule,#d5dbdb);border-radius:4px;padding:.1em .7em;cursor:pointer}' +
    '@media screen and (max-width:760px){.s3d-side.s3d-grid{flex-direction:column;align-items:center;gap:.4rem}.s3d-side>.s3d-ui{flex:none;order:0;padding-top:0}.s3d-side>.s3d-view{flex:none}' +
    '.s3d-top>.s3d-ui{grid-template-columns:minmax(0,1fr) auto;gap:.2rem .8rem}.s3d-top .s3d-range{grid-column:1/-1}.s3d-ui{font-size:.84rem;line-height:1.5}.s3d-ctl{margin-bottom:.3rem}}' +
    '@media print{.s3d-grid{display:none!important}.s3d-on>.s3d-fallback{display:inline}}';

  /* ---------- 小道具（設定のファイルからも Surf3D.v3 で使う） ---------- */
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function unit(a) { var n = Math.sqrt(dot(a, a)); return n > 0 ? mul(a, 1 / n) : [0, 0, 0]; }
  function lerp(a, b, s) { return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  /* 大円の弧（単位球の上の a から b への短い道） */
  function arc(a, b, n) {
    var w = Math.acos(clamp(dot(a, b), -1, 1)), out = [], i, s;
    for (i = 0; i <= n; i++) { s = i / n; out.push(w < 1e-9 ? a : add(mul(a, Math.sin((1 - s) * w) / Math.sin(w)), mul(b, Math.sin(s * w) / Math.sin(w)))); }
    return out;
  }
  function circle(f, n) { var o = [], i; for (i = 0; i <= n; i++) o.push(f(2 * Math.PI * i / n)); return o; }
  /* 格子 P[i][j] の点から四角形の面を作る */
  function mesh(P, o) {
    var out = [], i, j, k, q;
    for (i = 0; i + 1 < P.length; i++) for (j = 0; j + 1 < P[i].length; j++) {
      q = { t: 'poly', p: [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]] };
      for (k in o) q[k] = o[k];
      out.push(q);
    }
    return out;
  }
  S3.v3 = { dot: dot, cross: cross, mul: mul, add: add, unit: unit, lerp: lerp, arc: arc, circle: circle, mesh: mesh };
  /* 2 準位 H = b·σ の固有状態（s = −1：下，+1：上）と，その状態のスピンの期待値．複素数は [実, 虚] */
  S3.state = function (b, s) {
    var B = Math.sqrt(dot(b, b)), n = mul(b, s / B), a;
    a = n[2] >= 0 ? [[1 + n[2], 0], [n[0], n[1]]] : [[n[0], -n[1]], [1 - n[2], 0]];
    var N = Math.sqrt(a[0][0] * a[0][0] + a[0][1] * a[0][1] + a[1][0] * a[1][0] + a[1][1] * a[1][1]);
    return [[a[0][0] / N, a[0][1] / N], [a[1][0] / N, a[1][1] / N]];
  };
  S3.inner = function (x, y) {         /* <x|y> */
    var r = 0, i = 0, k;
    for (k = 0; k < 2; k++) { r += x[k][0] * y[k][0] + x[k][1] * y[k][1]; i += x[k][0] * y[k][1] - x[k][1] * y[k][0]; }
    return [r, i];
  };
  S3.spin = function (x) {
    var c = [x[0][0] * x[1][0] + x[0][1] * x[1][1], x[0][0] * x[1][1] - x[0][1] * x[1][0]];
    return [2 * c[0], 2 * c[1], x[0][0] * x[0][0] + x[0][1] * x[0][1] - x[1][0] * x[1][0] - x[1][1] * x[1][1]];
  };
  S3.loopPhase = function (list) {     /* γ = −arg(内積の積)，−π〜π */
    var p = [1, 0], j, q;
    for (j = 0; j < list.length; j++) { q = S3.inner(list[j], list[(j + 1) % list.length]); p = [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]]; }
    return -Math.atan2(p[1], p[0]);
  };
  S3.num = function (v, d) { var s = Math.abs(v).toFixed(d); return (v < 0 && parseFloat(s) !== 0 ? '\u2212' : '') + s; };

  var cache = {};
  function rgb(c) { return cache[c] || (cache[c] = [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); })); }
  function rgba(c, a, m) {             /* m：明るさ（1 でそのまま，小さいほど暗く） */
    var v = rgb(c); m = m == null ? 1 : m;
    return 'rgba(' + v.map(function (x) { return Math.round(m <= 1 ? x * m : 255 - (255 - x) * (2 - m)); }).join(',') + ',' + (a == null ? 1 : +a.toFixed(3)) + ')';
  }

  /* ---------- 文字 ---------- */
  function runs(s) {
    var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|\/([^\/]+)\/|\*([^*]+)\*|~([^~]+)~|([^_^\/*~]+|[_^\/*~])/g, m;
    function sub(t, st) { runs(t).forEach(function (r) { out.push([r[0], r[1] + st]); }); }
    while ((m = re.exec(s))) {
      if (m[1] != null) sub(m[1], 's'); else if (m[2] != null) sub(m[2], 'p');
      else if (m[3] != null) sub(m[3], 'i'); else if (m[4] != null) sub(m[4], 'b'); else if (m[5] != null) sub(m[5], 'o'); else out.push([m[6], '']);
    }
    return out;
  }
  function font(st, px) { return (st.indexOf('i') >= 0 ? 'italic ' : '') + (st.indexOf('b') >= 0 ? 'bold ' : '') + (/[sp]/.test(st) ? px * 0.72 : px).toFixed(2) + 'px ' + FONT; }
  function rich(g, s, x, y, px, color, ha, W) {
    var R = runs(s), w = 0, ws = R.map(function (r) { g.font = font(r[1], px); var q = g.measureText(r[0]).width; w += q; return q; });
    var x0 = ha === 'left' ? x : ha === 'right' ? x - w : x - w / 2, base = y + px * 0.36;
    if (W) x0 = clamp(x0, 2, Math.max(2, W - w - 2));       /* 枠の外へ出る文字は中へ戻す */
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (var pass = 0; pass < 2; pass++) {
      var cx = x0;
      R.forEach(function (r, i) {
        g.font = font(r[1], px);
        var dy = r[1].indexOf('s') >= 0 ? px * 0.22 : r[1].indexOf('p') >= 0 ? -px * 0.38 : 0;
        if (pass) {
          g.fillStyle = color; g.fillText(r[0], cx, base + dy);
          if (r[1].indexOf('o') >= 0) { g.setLineDash([]); g.lineCap = 'butt'; g.strokeStyle = color; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx + ws[i] * 0.12, base - px * 0.88); g.lineTo(cx + ws[i] * 0.92, base - px * 0.88); g.stroke(); }
        }
        else { g.lineWidth = 3.2; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.strokeText(r[0], cx, base + dy); }
        cx += ws[i];
      });
    }
  }

  /* ---------- 描く ---------- */
  function basis(az, el) {
    var a = az * D2R, e = el * D2R, t = [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)], r = [-Math.sin(a), Math.cos(a), 0];
    return { t: t, r: r, u: cross(t, r) };
  }
  function draw(g, P, items, az, el, W, H) {
    var b = basis(az, el), k = W / (2 * P.half), C = P.center || [0, 0, 0], sh = P.shift || [0, 0];
    var X = function (p) { var d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]]; return [W / 2 + (dot(d, b.r) - sh[0]) * k, H / 2 - (dot(d, b.u) - sh[1]) * k, dot(d, b.t)]; };
    var L = [], texts = [];
    function put(z, f) { L.push({ z: z, i: L.length, f: f }); }
    function seg(q0, q1, it, z, a) {
      L.push({ z: z, i: L.length, q0: q0, q1: q1, c: rgba(it.color, a), w: it.w || 1.2, cap: it.dash ? 'butt' : 'round' });
    }
    function strip(pts, it) {          /* 折れ線．点線は画面の長さで自分で切る（分けて描いてもつながる） */
      var i, q = pts.map(X), s = 0, on = it.dash, bias = it.bias || 0;
      for (i = 0; i + 1 < q.length; i++) {
        var A = q[i], B = q[i + 1], len = Math.hypot(B[0] - A[0], B[1] - A[1]), z = (A[2] + B[2]) / 2;
        var al = (it.a == null ? 1 : it.a) * (it.back != null && z < -1e-9 ? it.back : 1);
        if (!on) { seg(A, B, it, z + bias, al); continue; }
        var per = on[0] + on[1], x = 0;
        while (x < len - 1e-6) {
          var ph = (s + x) % per, m = Math.min(len - x, (ph < on[0] ? on[0] : per) - ph + 1e-6);
          if (ph < on[0]) seg(lerp(A, B, x / len), lerp(A, B, (x + m) / len), it, z + bias, al);
          x += m;
        }
        s += len;
      }
    }
    items.forEach(function (it) {
      var q, z, a;
      if (it.t === 'poly') {
        q = it.p.map(X); z = 0; q.forEach(function (v) { z += v[2] / q.length; });
        var m = 1;
        if (it.shade) {
          var n = cross(add(it.p[2 % it.p.length], mul(it.p[0], -1)), add(it.p[it.p.length - 1], mul(it.p[1], -1)));
          m = 1 + it.shade * (Math.abs(dot(unit(n), b.t)) - 0.55);
        }
        put(z + (it.bias || 0), function () {
          g.setLineDash([]); g.beginPath();
          q.forEach(function (v, i) { if (i) g.lineTo(v[0], v[1]); else g.moveTo(v[0], v[1]); });
          g.closePath(); g.fillStyle = rgba(it.fill, it.a, m); g.fill();
          if (it.line) { g.lineCap = 'round'; g.strokeStyle = rgba(it.line, it.la); g.lineWidth = it.lw || 0.6; g.stroke(); }
        });
      } else if (it.t === 'line') strip(it.p, it);
      else if (it.t === 'arrow') {
        var A = X(it.a), B = X(it.b), len = Math.hypot(B[0] - A[0], B[1] - A[1]), hd = it.head || 10, w = it.w || 2;
        z = B[2] + (it.bias || 0); a = it.back != null && (A[2] + B[2]) / 2 < -1e-9 ? it.back : 1;
        if (len < 2.5) {               /* 視線と平行：手前向きは点，奥向きは × */
          var to = B[2] > A[2];
          put(z, function () {
            g.setLineDash([]); g.beginPath(); g.fillStyle = g.strokeStyle = rgba(it.color, a); g.lineWidth = w;
            if (to) { g.arc(B[0], B[1], w * 1.5, 0, 7); g.fill(); }
            else { var c = w * 1.6; g.moveTo(B[0] - c, B[1] - c); g.lineTo(B[0] + c, B[1] + c); g.moveTo(B[0] - c, B[1] + c); g.lineTo(B[0] + c, B[1] - c); g.stroke(); }
          });
          return;
        }
        var h = Math.min(hd, len * 0.75), ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len, s1 = 1 - h * 0.8 / len, nS = Math.max(1, Math.min(12, Math.round(len / 12)));
        for (var i = 0; i < nS; i++) { var q0 = lerp(A, B, s1 * i / nS), q1 = lerp(A, B, s1 * (i + 1) / nS); seg(q0, q1, { color: it.color, w: w }, (q0[2] + q1[2]) / 2 + (it.bias || 0), a); }
        put(z + 1e-6, function () {
          g.setLineDash([]); g.beginPath(); g.moveTo(B[0], B[1]);
          g.lineTo(B[0] - ux * h - uy * h * 0.42, B[1] - uy * h + ux * h * 0.42); g.lineTo(B[0] - ux * h + uy * h * 0.42, B[1] - uy * h - ux * h * 0.42);
          g.closePath(); g.fillStyle = rgba(it.color, a); g.fill();
        });
      } else if (it.t === 'dot') {
        q = X(it.p); a = (it.back != null && q[2] < -1e-9 ? it.back : 1) * (it.a == null ? 1 : it.a);
        put(q[2] + (it.bias || 0), function () {
          g.setLineDash([]); g.beginPath(); g.arc(q[0], q[1], it.r, 0, 2 * Math.PI); g.fillStyle = rgba(it.color, a); g.fill();
          if (it.ring) { g.strokeStyle = rgba(it.ring, it.a == null ? 1 : it.a); g.lineWidth = 1.6; g.stroke(); }
          if (it.mark) {               /* 丸の中の ＋・− */
            var h = it.r * 0.55; g.lineCap = 'butt'; g.strokeStyle = rgba(it.markColor, it.a == null ? 1 : it.a); g.lineWidth = 2; g.beginPath(); g.moveTo(q[0] - h, q[1]); g.lineTo(q[0] + h, q[1]);
            if (it.mark === '+') { g.moveTo(q[0], q[1] - h); g.lineTo(q[0], q[1] + h); }
            g.stroke();
          }
        });
      } else if (it.t === 'disc') {
        q = X(it.p);
        put(-1e9, function () {
          g.setLineDash([]); g.beginPath(); g.arc(q[0], q[1], it.R * k, 0, 2 * Math.PI); g.fillStyle = rgba(it.fill, it.a); g.fill();
          if (it.line) { g.strokeStyle = rgba(it.line, 1); g.lineWidth = it.lw || 1; g.stroke(); }
        });
      } else if (it.t === 'text') texts.push(it);
    });
    L.sort(function (x, y) { return x.z - y.z || x.i - y.i; });
    for (var n = 0; n < L.length; n++) {
      var o = L[n], v = o;
      if (o.f) { o.f(); continue; }
      /* 続けて描く同じ線の切れ端は 1 本の道にまとめる（継ぎ目が濃くならないように） */
      g.setLineDash([]); g.strokeStyle = o.c; g.lineWidth = o.w; g.lineCap = o.cap; g.beginPath();
      for (; v && !v.f && v.c === o.c && v.w === o.w && v.cap === o.cap; v = L[++n]) { g.moveTo(v.q0[0], v.q0[1]); g.lineTo(v.q1[0], v.q1[1]); }
      n--; g.stroke();
    }
    texts.forEach(function (it) { var q = X(it.p); rich(g, it.s, q[0] + (it.dx || 0), q[1] + (it.dy || 0), it.size || 14, it.color || '#1a202c', it.ha, W); });
    return X;
  }
  S3._draw = draw;

  /* ---------- 図 ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function Figure(host, name, D) {
    var self = this, k;
    this.name = name; this.D = D; this.host = host; this.state = {};
    for (k in D.state) this.state[k] = D.state[k];
    var alt = (host.querySelector('img') || { alt: '' }).alt;
    var grid = el('div', 's3d-grid s3d-' + (D.layout || 'none')), ui = el('div', 's3d-ui'), view = el('div', 's3d-view'), stage = el('div', 's3d-stage');
    this.stage = stage; this.sync = [];
    (D.controls || []).forEach(function (c, i) {
      var box = el('div', 's3d-ctl' + (c.type === 'range' ? ' s3d-range' : '')), id = 's3d-' + name + '-' + i;
      if (c.type === 'range') {
        var lab = el('label', '', '<span>' + c.label + '</span>'), out = el('output'), inp = el('input');
        lab.htmlFor = id; inp.id = id; inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step;
        lab.appendChild(out); box.appendChild(lab); box.appendChild(inp);
        inp.addEventListener('input', function () { self.set(c.key, parseFloat(inp.value)); });
        self.sync.push(function () { inp.value = self.state[c.key]; out.textContent = c.fmt(self.state[c.key]); inp.setAttribute('aria-valuetext', out.textContent); });
      } else {
        if (c.label) box.appendChild(el('div', 's3d-lab', c.label));
        var row = el('div', 's3d-btns');
        row.setAttribute('role', 'group'); if (c.label) row.setAttribute('aria-label', c.label.replace(/<[^>]*>/g, ''));
        c.options.forEach(function (o) {
          var b = el('button', '', o[1]); b.type = 'button';
          if (typeof o[0] === 'object') b.addEventListener('click', function () { for (var q in o[0]) self.state[q] = o[0][q]; self.update(); });
          else {
            b.addEventListener('click', function () { self.set(c.key, o[0]); });
            self.sync.push(function () { b.setAttribute('aria-pressed', String(self.state[c.key] === o[0])); });
          }
          row.appendChild(b);
        });
        box.appendChild(row);
      }
      ui.appendChild(box);
    });
    if (D.readout) { this.read = el('div', 's3d-read'); this.read.setAttribute('aria-live', 'polite'); ui.appendChild(this.read); }
    this.panels = D.panels.map(function (P) {
      var cv = el('canvas', 's3d-canvas' + (P.fixed ? ' s3d-fixed' : '')), p = { P: P, cv: cv, g: cv.getContext('2d'), az: P.view.az, el: P.view.el, W: 0, H: 0 };
      cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (P.alt || alt) + (P.fixed ? '' : T.keys));
      stage.appendChild(cv); if (!P.fixed) self.bind(p); return p;
    });
    if (D.cols) {                      /* n 枚ずつの段：舞台の幅を n 枚ぶんまでにして折り返す */
      var full = 0; D.panels.forEach(function (P) { full += P.w; });
      stage.style.maxWidth = (full * D.cols / D.panels.length + 12 * (D.cols - 1) + 2) + 'px'; stage.style.margin = '0 auto';
    }
    view.appendChild(stage);
    var bar = el('div', 's3d-bar', '<span>' + T.hint + '</span>'), rb = el('button', '', T.reset);
    rb.type = 'button'; rb.addEventListener('click', function () { self.reset(); });
    if (this.panels.some(function (p) { return !p.P.fixed; })) { bar.appendChild(rb); view.appendChild(bar); }
    if (ui.childNodes.length) grid.appendChild(ui);
    /* HTML の順は 操作 → 図．広い画面で横に並べるときだけ，CSS の order で図を左に見せる */
    grid.appendChild(view);
    Array.prototype.forEach.call(host.children, function (c) { c.classList.add('s3d-fallback'); });
    host.appendChild(grid); host.classList.add('s3d-on');
    this.visible = true;
    if (window.IntersectionObserver) {
      this.visible = false;
      new IntersectionObserver(function (e) {
        var v = e[e.length - 1].isIntersecting;
        if (v === self.visible) return;
        self.visible = v;
        if (v) self.layout(); else self.panels.forEach(function (p) { p.cv.width = p.cv.height = 1; });
      }, { rootMargin: '300px 0px' }).observe(stage);
    }
    this.layout(); this.update();
    var last = 0;
    if (window.ResizeObserver) new ResizeObserver(function () { if (view.clientWidth !== last) { last = view.clientWidth; self.layout(); } }).observe(view);
    window.addEventListener('resize', function () { self.layout(); });
    this.view = view;
  }
  Figure.prototype = {
    layout: function () {
      var W = this.stage.clientWidth, sum = 0, dpr = Math.min(3, window.devicePixelRatio || 1), self = this, cols = this.D.cols || this.panels.length, gap = 12 * (cols - 1);
      if (!W) return;
      this.panels.forEach(function (p) { sum += p.P.w; });
      if (this.D.cols) sum = sum * cols / this.panels.length;
      this.panels.forEach(function (p) {     /* 横に並べて入る幅（560 px 以上）なら縮めて並べ，狭ければ縦に積む */
        var row = self.panels.length > 1 && W >= 560, w = Math.floor(Math.min(p.P.w, row ? (W - gap - 1) * p.P.w / sum : W)), h = Math.round(p.P.h * (p.P.scaleH === false ? 1 : w / p.P.w));
        p.W = w; p.H = h; p.cv.style.width = w + 'px'; p.cv.style.height = h + 'px';
        p.cv.width = self.visible ? Math.round(w * dpr) : 1; p.cv.height = self.visible ? Math.round(h * dpr) : 1; p.dpr = dpr;
      });
      this.draw();
    },
    draw: function () {
      var self = this;
      if (!this.visible) return;
      this.panels.forEach(function (p) {
        if (!p.W) return;
        p.g.setTransform(p.cv.width / p.W, 0, 0, p.cv.height / p.H, 0, 0); p.g.clearRect(0, 0, p.W, p.H);
        p.X = draw(p.g, p.P, p.P.items(self.state, basis(p.az, p.el)), p.az, p.el, p.W, p.H);
      });
    },
    later: function () { var self = this; if (this.wait) return; this.wait = true; requestAnimationFrame(function () { self.wait = false; self.draw(); }); },
    set: function (k, v) { this.state[k] = v; this.update(); },
    update: function () { this.sync.forEach(function (f) { f(); }); if (this.read) this.read.innerHTML = this.D.readout(this.state); this.later(); },
    reset: function () { this.panels.forEach(function (p) { p.az = p.P.view.az; p.el = p.P.view.el; }); this.later(); },
    turn: function (p, dx, dy) { p.az -= dx * DEG_PER_PX; p.el = clamp(p.el + dy * DEG_PER_PX, -90, 90); this.later(); },
    bind: function (p) {
      var self = this, cv = p.cv, d = null;
      cv.tabIndex = 0;
      cv.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        d = { x: e.clientX, y: e.clientY, id: e.pointerId };
        try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 何もしない */ }
        if (e.pointerType === 'mouse') { e.preventDefault(); cv.focus({ preventScroll: true }); }
        cv.classList.add('s3d-grab');
      });
      cv.addEventListener('pointermove', function (e) {
        if (!d || d.id !== e.pointerId) return;
        var dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY;
        if (dx || dy) self.turn(p, dx, dy);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function (e) { if (d && d.id === e.pointerId) { d = null; cv.classList.remove('s3d-grab'); } }); });
      cv.addEventListener('dblclick', function (e) { e.preventDefault(); self.reset(); });
      cv.addEventListener('keydown', function (e) {
        var q = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], s = DEG_PER_KEY / DEG_PER_PX;
        if (q) { e.preventDefault(); self.turn(p, q[0] * s, q[1] * s); } else if (e.key === 'Home' || e.key === '0') { e.preventDefault(); self.reset(); }
      });
    }
  };

  /* ---------- 起動 ---------- */
  function build(host, name, D) {
    if (host._s3d) return;
    try { host._s3d = new Figure(host, name, D); S3.instances.push(host._s3d); }
    catch (e) {                        /* 失敗したら静止の図のまま */
      host.classList.remove('s3d-on'); var g = host.querySelector('.s3d-grid'); if (g) host.removeChild(g);
      if (window.console) console.error('surf3d-figure: ' + name + ': ' + e);
    }
  }
  var me = document.currentScript && document.currentScript.src;
  function start() {
    var hosts = document.querySelectorAll('[data-s3d]');
    if (!hosts.length) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var base = me ? new URL('../figs3d/', me).href : 'figs3d/';
    Array.prototype.forEach.call(hosts, function (host) {
      var name = host.getAttribute('data-s3d');
      if (REG[name]) { build(host, name, REG[name]); return; }
      if (WAIT[name]) { WAIT[name].push(function (d) { build(host, name, d); }); return; }
      WAIT[name] = [function (d) { build(host, name, d); }];
      var s = document.createElement('script');
      s.src = base + name + '.js';
      s.onerror = function () { if (window.console) console.warn('surf3d-figure: ' + name + ' の設定を読めない（静止の図のまま）'); };
      document.head.appendChild(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
