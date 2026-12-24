/* crystal-viewer.js — 回せる立体図（固体物理学入門の結晶構造・単位胞・Brillouin 域・分子の図）．
 *
 * 依存なし（canvas 2D）．file:// でも動く．日英で同一のファイル（操作の説明の文字だけ <html lang> で切り替える）．
 *
 * 使い方（章の HTML）：
 *   head に <script src="assets/crystal-viewer.js" defer></script>
 *   図の所は今の <img>（SVG）を data-c3d を持つ要素で包む：
 *     <div class="c3d" data-c3d="ch01_cells_fcc_bcc" style="overflow-x:auto"><img src="figs/ch01_cells_fcc_bcc.svg" …></div>
 *   図ごとのデータ figs3d/<名前>.js（CrystalViewer.define('<名前>', {…})）は，この表示係が自分で読み込む．
 *   表示係が動くまで・JavaScript なし・印刷のときは <img> が見え，動いたら canvas に替わる．
 *
 * ドラッグの向き（2026-12-18 の約束）：つかんだ手前の面がドラッグの向きに動く．
 *   右へドラッグ → 手前の点が右へ（方位角 az が減る），下へドラッグ → 手前の点が下へ（仰角 el が増え，上から見下ろす）．
 *   縦の軸（data の frame[2]）のまわりの回転と，画面の横軸のまわりの回転（SIM/xrd-simulator.html の view3Matrix と同じ方式）．
 *
 * 投影：視点の向き t = cos el (cos az e1 + sin az e2) + sin el e3，右 r = e3 × t / |…| = −sin az e1 + cos az e2，上 u = t × r．
 *   （静止の図を描いた台本と同じ式．roll は画面内の回転）．点 p の画面座標 x = (p−C)·r，y = (p−C)·u，奥行き z = (p−C)·t（手前が正）．
 *   弱い透視（奥の物を少し小さく）と，奥ほど白に寄せる淡さで奥行きを示す．奥から順に描く（painter）．長い線・面は短く分けて並べる．
 *
 * データの形式は figs3d/ の各ファイルを参照．
 *
 * 図ごとに有効にできるボタン（書かなければ何も変わらない）．データの一番外側（panels と同じ段）に書く：
 *   polyToggle: true                       … 「八面体を隠す」⇄「八面体を表示する」のボタン（全パネルに同時に効く）．
 *     文字を変えるとき { noun: '四面体', nounEn: 'tetrahedra' }，または { hide: '…', show: '…', hideEn: '…', showEn: '…' }．
 *     隠れるのは t:'hull' の部品と，when:'shown' を書いた部品．when:'hidden' の部品は，隠したときだけ描く（頂点の原子など）．
 *     when:'always' の hull は隠さない．
 *   ligandToggle: true                     … 「酸素（配位子）を隠す」⇄「酸素（配位子）を表示する」のボタン（polyToggle とは独立）．
 *     元素と文字を変えるとき { elements: ['F'], noun: 'フッ素（配位子）', nounEn: 'fluorine (ligands)' }．既定は elements: ['O']．
 *     隠れるのは，その元素の atom と，端がその元素の原子にある bond．操作の矢印（arrow，poly）の始点・終点と，輪（ring）の中心にある原子は残す．
 *     ほかに残したい原子には keep: true を書く．
 *   zoom: true                             … 「拡大」「縮小」と「ドラッグ：回す／ずらす」のボタン．{ steps: [1, 1.5, 2, 3, 4] } で倍率の段を変えられる．
 *     倍率は全パネル共通，ずらす量はパネルごと．文字の大きさと線の太さは変えない．ホイールは使わない（ページのスクロールのまま）．
 */
(function () {
  'use strict';
  if (window.CrystalViewer && window.CrystalViewer._loaded) return;

  var REG = {}, WAIT = {};
  var CV = window.CrystalViewer = window.CrystalViewer || {};
  CV._loaded = true;
  CV.define = function (name, data) {
    REG[name] = data;
    var w = WAIT[name];
    delete WAIT[name];
    if (w) for (var i = 0; i < w.length; i++) w[i](data);
  };
  CV.instances = [];

  var D2R = Math.PI / 180;
  /* 平行六面体の 6 面（頂点の番号 c = u_a + 2 u_b + 4 u_c） */
  var CELL_FACES = [[0, 2, 6, 4], [1, 3, 7, 5], [0, 1, 5, 4], [2, 3, 7, 6], [0, 1, 3, 2], [4, 5, 7, 6]];
  var EN = /^en/i.test((document.documentElement && document.documentElement.lang) || '');
  var T = EN ? { hint: 'Drag to rotate', reset: 'Reset view', keys: 'the arrow keys also rotate it' }
             : { hint: 'ドラッグで回せます', reset: '向きを戻す', keys: '矢印キーでも回せます' };
  var TZ = EN ? { zin: 'Zoom in', zout: 'Zoom out', drag: 'Drag:', rot: 'rotate', pan: 'move', panHint: 'Drag to move', resetAll: 'Reset view and zoom', times: '\u00d7',
                  hide: 'Hide ', show: 'Show ', noun: 'octahedra', lig: 'oxygen (ligands)' }
              : { zin: '拡大', zout: '縮小', drag: 'ドラッグ：', rot: '回す', pan: 'ずらす', panHint: 'ドラッグでずらせます', resetAll: '向きと大きさを戻す', times: '倍',
                  hide: 'を隠す', show: 'を表示する', noun: '八面体', lig: '酸素（配位子）' };
  var FONT = '"DejaVu Sans", "Helvetica Neue", Helvetica, Arial, sans-serif';
  var DEG_PER_PX = 0.5, DEG_PER_KEY = 5;

  /* ---------------- 小道具 ---------------- */
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var n = norm(a); return n > 0 ? mul(a, 1 / n) : [0, 0, 0]; }
  function lerp(a, b, s) { return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]; }
  var rgbCache = {};
  function rgb(c) {
    if (rgbCache[c]) return rgbCache[c];
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c || ''), v;
    if (m) {
      var h = m[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      v = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    } else v = [0, 0, 0];
    rgbCache[c] = v;
    return v;
  }
  /* 奥ほど白に寄せる（crystfig.DepthScale.color と同じ式：k = fade (1 − t)） */
  function fadeCol(c, k, alpha) {
    var v = rgb(c);
    k = clamp(k, 0, 1);
    var r = Math.round(v[0] + (255 - v[0]) * k), g = Math.round(v[1] + (255 - v[1]) * k), b = Math.round(v[2] + (255 - v[2]) * k);
    return alpha == null ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  /* ---------------- 文字（runs：[[文字列, 様式], …]．様式 i 斜体，b 太字，s 下付き，p 上付き，o 上線） ---------------- */
  function runFont(st, px) {
    var sz = (st.indexOf('s') >= 0 || st.indexOf('p') >= 0) ? px * 0.7 : px;
    return (st.indexOf('i') >= 0 ? 'italic ' : '') + (st.indexOf('b') >= 0 ? 'bold ' : '') + sz.toFixed(2) + 'px ' + FONT;
  }
  function lineWidth(g, runs, px) {
    var w = 0;
    for (var i = 0; i < runs.length; i++) { g.font = runFont(runs[i][1] || '', px); w += g.measureText(runs[i][0]).width; }
    return w;
  }
  /* lines：runs の配列（行の並び）．ha：left/center/right，va：top/center/bottom/baseline */
  function drawRich(g, lines, x, y, px, color, ha, va, halo) {
    if (!lines || !lines.length) return;
    var lh = px * 1.18, nL = lines.length, asc = px * 0.76, desc = px * 0.24;
    var top;
    if (va === 'top') top = y;
    else if (va === 'bottom') top = y - nL * lh + (lh - px);
    else if (va === 'baseline') top = y - asc;
    else top = y - (nL * lh - (lh - px)) / 2;          /* center */
    g.textBaseline = 'alphabetic';
    g.textAlign = 'left';
    for (var L = 0; L < nL; L++) {
      var runs = lines[L], w = lineWidth(g, runs, px);
      var x0 = ha === 'left' ? x : (ha === 'right' ? x - w : x - w / 2);
      var base = top + L * lh + asc, cx = x0;
      for (var pass = halo ? 0 : 1; pass < 2; pass++) {
        cx = x0;
        for (var i = 0; i < runs.length; i++) {
          var s = runs[i][0], st = runs[i][1] || '';
          g.font = runFont(st, px);
          var dy = st.indexOf('s') >= 0 ? px * 0.22 : (st.indexOf('p') >= 0 ? -px * 0.38 : 0);
          var rw = g.measureText(s).width;
          if (pass === 0) {
            g.lineJoin = 'round'; g.lineWidth = Math.max(2, px * 0.22); g.strokeStyle = 'rgba(255,255,255,0.85)';
            g.strokeText(s, cx, base + dy);
          } else {
            g.fillStyle = color; g.fillText(s, cx, base + dy);
            if (st.indexOf('o') >= 0) {
              var oy = base + dy - (st.indexOf('s') >= 0 || st.indexOf('p') >= 0 ? 0.7 : 1) * px * 0.86;
              g.strokeStyle = color; g.lineWidth = Math.max(0.8, px * 0.06);
              g.beginPath(); g.moveTo(cx + rw * 0.08, oy); g.lineTo(cx + rw * 0.92, oy); g.stroke();
            }
          }
          cx += rw;
        }
      }
    }
  }

  /* ---------------- 1 枚のパネル ---------------- */
  function Panel(fig, P, idx) {
    this.fig = fig; this.P = P; this.idx = idx;
    var v = P.view || {};
    var F = v.frame || [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    this.e1 = unit(F[0]); this.e2 = unit(F[1]); this.e3 = unit(F[2]);
    this.home = { az: v.az == null ? -60 : v.az, el: v.el == null ? 20 : v.el, roll: v.roll || 0 };
    this.C = P.center || [0, 0, 0];
    this.box = P.box.slice();               /* [x0, x1, y0, y1]（最初の向きの画面の座標．図の単位）．fitBox で広げる */
    this.rad = P.radius || 1;
    this.persp = P.persp == null ? 12 : P.persp;   /* 視点までの距離（radius の何倍か）．0 で正射影 */
    this.ptUnit = P.ptUnit || 0.01;         /* 1 pt が図の単位でいくつか */
    this.segLen = this.rad * (P.segFrac || 0.18);
    this.items = P.items || [];
    this.depthPts = P.depthPts || [];
    /* 最初の向きでの回転の中心の画面座標（図の単位）＝ C·r0，C·u0 */
    var b = this.basis(this.home.az, this.home.el, this.home.roll);
    this.c2 = [dot(this.C, b.r), dot(this.C, b.u)];
    this.prepare();
    if (fig.data.ligandToggle) this.markLigands(fig.data.ligandToggle.elements || ['O']);
    this.box0 = P.box.slice();
    if (P.fit !== false && !P.image) this.box = this.fitBox();     /* 回さない image パネルは元の枠のまま */
  }
  /* 枠を広げた後に，枠に固定の部品（overlay，disc，path2d，triad）の位置を広げた枠に合わせて移す．
     回転の中心から元の枠の辺までの割合を保つ（四隅の (a) や凡例は四隅に，中央の見出しは中央に）．Figure が行をそろえた後に呼ぶ． */
  Panel.prototype.placeFixed = function () {
    var b0 = this.box0, b = this.box, c = this.c2, pu = this.ptUnit;
    function mx(x) { var o = x < c[0] ? c[0] - b0[0] : b0[1] - c[0], n = x < c[0] ? c[0] - b[0] : b[1] - c[0]; return o > 1e-12 ? c[0] + (x - c[0]) * n / o : x; }
    function my(y) { var o = y < c[1] ? c[1] - b0[2] : b0[3] - c[1], n = y < c[1] ? c[1] - b[2] : b[3] - c[1]; return o > 1e-12 ? c[1] + (y - c[1]) * n / o : y; }
    this.items.forEach(function (it) {
      if (it.t === 'overlay' || it.t === 'disc') it._at = [mx(it.at[0]), my(it.at[1])];
      else if (it.t === 'path2d') {        /* 折れ線は形を変えずに，最初の点の移り先へ平行移動 */
        var d0 = [mx(it.pts[0][0]) - it.pts[0][0], my(it.pts[0][1]) - it.pts[0][1]];
        it._pts = it.pts.map(function (q) { return [q[0] + d0[0], q[1] + d0[1]]; });
      } else if (it.t === 'triad') {
        /* 根元は元の枠の中の割合を保って移す（fitBox が len＋3 pt の円が入るよう枠を広げてある）．念のため縁から len＋3 pt 内側に留める */
        var Lt = it.len + 3 * pu, an = [mx(it.anchor[0]), my(it.anchor[1])];
        if (b[1] - b[0] > 2 * Lt) an[0] = clamp(an[0], b[0] + Lt, b[1] - Lt);
        if (b[3] - b[2] > 2 * Lt) an[1] = clamp(an[1], b[2] + Lt, b[3] - Lt);
        it._anchor = an;
      }
    });
  };
  /* どの向きに回しても 3 次元の部品が枠に収まる枠（2026-12-19）．回転の中心から各部品までの距離 R（透視の拡大を含む）に，
     画面で大きさが決まる分（文字・記号・矢じりの pt）を足した最大の距離＋余白（fitMargin pt，既定 3）の円が入るまで，
     最初の向きの回転の中心のまわりに枠を広げる．もともと入っていれば元の枠のまま（見た目は変わらない）．
     文字も図の単位で同じ割合で縮むので，構図は今の SVG と同じ．data の P.fit === false で切る． */
  Panel.prototype.fitBox = function () {
    var C = this.C, box = this.box0, pu = this.ptUnit, c2 = this.c2;
    var D = this.persp > 0 ? this.persp * this.rad : 0, Rmax = 0;
    function reff(R) {                               /* 透視で画面に出る中心からの距離の最大（|z| ≤ R の範囲で数値で） */
      if (!(D > 0)) return R;
      var m = R;
      for (var j = 0; j <= 40; j++) { var z = R * (j / 20 - 1), f = D / (D - Math.min(z, 0.95 * D)); m = Math.max(m, Math.sqrt(Math.max(0, R * R - z * z)) * f); }
      return m;
    }
    function take(p, extra3, extPt) {
      Rmax = Math.max(Rmax, reff(norm(sub(p, C)) + (extra3 || 0)) + (extPt || 0) * pu);
    }
    function nch(lines) { var n = 1; (lines || []).forEach(function (ln) { var m = 0; (ln || []).forEach(function (r) { m += (r[0] || '').length; }); n = Math.max(n, m); }); return n; }
    this.items.forEach(function (it) {
      var i;
      if (it.when === 'hidden') return;              /* ボタンで隠したときだけ描く部品は，枠の大きさに数えない */
      switch (it.t) {
        case 'atom': case 'ring': take(it.p, it.r, (it.lw || 1)); break;
        case 'bond': case 'line': take(it.a, 0, it.lw || 1); take(it.b, 0, it.lw || 1); break;
        case 'arrow': take(it.a, 0, 2); take(it.b, 0, (it.head || 8) * 0.5); break;
        case 'poly': case 'face': for (i = 0; i < it.pts.length; i++) take(it.pts[i], 0, (it.arrow || 2) * 0.5); break;
        case 'cell': for (i = 0; i < 8; i++) take(add(it.o, add(add(mul(it.v[0], i & 1), mul(it.v[1], (i >> 1) & 1)), mul(it.v[2], (i >> 2) & 1))), 0, 1); break;
        case 'hull': for (i = 0; i < it.verts.length; i++) take(it.verts[i], 0, 1); break;
        case 'arc': for (i = 0; i < it._arc.length; i++) take(it._arc[i], 0, 1); break;
        case 'marker': take(it.p, 0, (it.size || 8) * 1.1); break;
        case 'text': {
          var sz = it.size || 11, nl = (it.lines || [[]]).length;
          var ext = Math.sqrt(Math.pow(0.31 * sz * nch(it.lines), 2) + Math.pow(0.6 * sz * nl, 2)) + Math.sqrt((it.dx || 0) * (it.dx || 0) + (it.dy || 0) * (it.dy || 0)) + 2;
          take(it.p, it.off3 ? norm(it.off3) : 0, ext); break;
        }
      }
    });
    var Rt = Rmax + (this.P.fitMargin == null ? 3 : this.P.fitMargin) * pu;
    var nb = [Math.min(box[0], c2[0] - Rt), Math.max(box[1], c2[0] + Rt), Math.min(box[2], c2[1] - Rt), Math.max(box[3], c2[1] + Rt)];
    /* 軸の矢印（triad）：根元から len＋3 pt の円が入るまで枠を広げる（根元は動かさず，広げた枠に合わせて外へ移るだけなので，縁との間は狭くならない） */
    this.items.forEach(function (it) {
      if (it.t !== 'triad') return;
      var Lt = it.len + 3 * pu, a0 = it.anchor;
      nb = [Math.min(nb[0], a0[0] - Lt), Math.max(nb[1], a0[0] + Lt), Math.min(nb[2], a0[1] - Lt), Math.max(nb[3], a0[1] + Lt)];
    });
    return nb;
  };
  /* 回さないパネル（投影図など）：今の SVG の一部（crop：SVG の幅・高さに対する割合 [x0, y0, x1, y1]）をそのまま貼る */
  Panel.prototype.drawImage = function (W, H) {
    var self = this, im = this._img, c = this.P.image.crop || [0, 0, 1, 1];
    if (!im) {
      im = this._img = new Image();
      im.onload = function () { self.draw(); };
      im.src = this.P.image.src;
    }
    if (!im.complete || !im.naturalWidth) return null;
    var nw = im.naturalWidth, nh = im.naturalHeight;
    this.g.drawImage(im, c[0] * nw, c[1] * nh, (c[2] - c[0]) * nw, (c[3] - c[1]) * nh, 0, 0, W, H);
    this.lastInfo = { atoms: [], image: true, W: W, H: H };
    return this.lastInfo;
  };
  Panel.prototype.basis = function (az, el, roll) {
    var ca = Math.cos(az * D2R), sa = Math.sin(az * D2R), ce = Math.cos(el * D2R), se = Math.sin(el * D2R);
    var e1 = this.e1, e2 = this.e2, e3 = this.e3;
    var t = add(add(mul(e1, ce * ca), mul(e2, ce * sa)), mul(e3, se));
    var r = add(mul(e1, -sa), mul(e2, ca));
    var u = cross(t, r);
    if (roll) {
      var cr = Math.cos(roll * D2R), sr = Math.sin(roll * D2R);
      var r2 = add(mul(r, cr), mul(u, sr)), u2 = add(mul(r, -sr), mul(u, cr));
      r = r2; u = u2;
    }
    return { r: r, u: u, t: t };
  };
  Panel.prototype.view = function () {
    var st = this.fig.stateOf(this);
    var el = clamp(this.home.el + st.del, -90, 90);
    return this.basis(this.home.az + st.daz, el, this.home.roll);
  };
  /* 線を短く分けるなどの下ごしらえ（向きによらないもの） */
  Panel.prototype.prepare = function () {
    var self = this;
    this.items.forEach(function (it) {
      if (it.t === 'face') {
        it._tris = [];
        var pts = it.pts, n = pts.length, c0 = pts[0];
        for (var i = 1; i + 1 < n; i++) self.subdivTri(c0, pts[i], pts[i + 1], it._tris);
      } else if (it.t === 'hull' && it.fill) {
        it._tris = [];
        it.faces.forEach(function (f) {
          for (var i = 1; i + 1 < f.length; i++) self.subdivTri(it.verts[f[0]], it.verts[f[i]], it.verts[f[i + 1]], it._tris);
        });
      } else if (it.t === 'arc') {
        var e1 = unit(it.u), e2 = sub(it.v, mul(e1, dot(it.v, e1)));
        e2 = unit(e2);
        var ang = it.angle, N = Math.max(4, Math.ceil(Math.abs(ang) / 8)), arc = [];
        for (var k = 0; k <= N; k++) {
          var th = ang * k / N * D2R;
          arc.push(add(it.c, add(mul(e1, it.r * Math.cos(th)), mul(e2, it.r * Math.sin(th)))));
        }
        it._arc = arc;
      }
    });
  };
  /* 「配位子を隠す」で描かない部品に印（_lig）を付ける．矢印と結合の端は原子の縁で切ってあるので，端に最も近い原子を，その球の縁から 0.3 以内で探す */
  Panel.prototype.markLigands = function (els) {
    var atoms = this.items.filter(function (it) { return it.t === 'atom'; });
    function isLig(a) { return els.indexOf(a.el) >= 0; }
    function at(q, tol) {                            /* 点 q にある原子（同じ位置に重なっているものは全部） */
      var dm = 1e30, out = [];
      atoms.forEach(function (a) { dm = Math.min(dm, norm(sub(a.p, q))); });
      atoms.forEach(function (a) { var d = norm(sub(a.p, q)); if (d < dm + 1e-3 && d <= (tol == null ? a.r + 0.3 : tol)) out.push(a); });
      return out;
    }
    var keep = atoms.filter(function (a) { return a.keep; });
    this.items.forEach(function (it) {
      if (it.t === 'arrow') keep = keep.concat(at(it.a), at(it.b));
      else if (it.t === 'poly') keep = keep.concat(at(it.pts[0]), at(it.pts[it.pts.length - 1]));
      else if (it.t === 'ring') keep = keep.concat(at(it.p, 0.02));
      else if (it.t === 'bond') it._lig = at(it.a).concat(at(it.b)).some(isLig);
    });
    atoms.forEach(function (a) { a._lig = isLig(a) && keep.indexOf(a) < 0; });
  };
  Panel.prototype.subdivTri = function (a, b, c, out) {
    var L = Math.max(norm(sub(a, b)), norm(sub(b, c)), norm(sub(c, a)));
    if (L <= this.segLen * 1.6 || out.length > 4000) { out.push([a, b, c]); return; }
    var ab = lerp(a, b, 0.5), bc = lerp(b, c, 0.5), ca = lerp(c, a, 0.5);
    this.subdivTri(a, ab, ca, out); this.subdivTri(ab, b, bc, out);
    this.subdivTri(ca, bc, c, out); this.subdivTri(ab, bc, ca, out);
  };

  /* 1 回分の描画．返り値は検査用の情報（各原子の画面座標など） */
  Panel.prototype.draw = function () {
    var cv = this.canvas, g = this.g;
    if (!cv || !g) return null;
    var W = this.cssW, H = this.cssH, dpr = this.dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    if (this.P.image) return this.drawImage(W, H);
    var B = this.view(), C = this.C, box = this.box;
    var k = W / (box[1] - box[0]);                  /* px / 図の単位 */
    var pt = this.ptUnit * k;                       /* px / pt */
    var Z = this.fig.zoom || 1;
    var ks = k * Z;                                 /* 拡大で変わるのは位置と球の大きさ．文字と線の太さ（pt）は変えない */
    var tg = Z > 1 && this.tgt ? [dot(this.tgt, B.r), dot(this.tgt, B.u)] : [0, 0];
    var D = this.persp > 0 ? this.persp * this.rad : 0;
    var c2 = this.c2;
    var self = this;
    function proj(p) {
      var d = sub(p, C), x = dot(d, B.r), y = dot(d, B.u), z = dot(d, B.t);
      var f = D > 0 ? D / (D - z) : 1;
      if (Z > 1) return [(c2[0] + (x * f - tg[0]) * Z - box[0]) * k, (box[3] - (c2[1] + (y * f - tg[1]) * Z)) * k, z, f];
      return [(c2[0] + x * f - box[0]) * k, (box[3] - (c2[1] + y * f)) * k, z, f];
    }
    this._proj = proj;
    /* 淡さの物差し（DepthScale と同じく，与えた点の奥行きの最小・最大） */
    var dmin = 1e30, dmax = -1e30, i;
    for (i = 0; i < this.depthPts.length; i++) {
      var dz = dot(sub(this.depthPts[i], C), B.t);
      if (dz < dmin) dmin = dz; if (dz > dmax) dmax = dz;
    }
    if (!(dmax > dmin)) { dmin = -this.rad; dmax = this.rad; }
    function tdep(z) { return (z - dmin) / (dmax - dmin); }
    function fk(fade, z) { return fade ? fade * (1 - clamp(tdep(z), 0, 1)) : 0; }
    /* 凸多面体の稜と，隠れるかどうか．面の外向きの法線 n と，面の中心から視点への向き d で n·d < 0 の面が裏向き．
       裏向きの 2 面が共有する稜が隠れる（真横を向く面は表とみなす）．弱い透視のときは視点を C + D t に置く． */
    /* 軸の矢印の文字の置き場所．長い矢印から順に，最初の候補（矢印の先の延長，⊙／⊗ は印の右上＝前と同じ）が
       ほかの文字・矢印・印と重ならなければそこ，重なるなら矢印の先（印）のまわりを 30° ずつ回した候補から重ならない所を選ぶ．
       視線に近い軸（矢印が短い・⊙／⊗）の文字がほかの軸の文字に重なって読めなくなるのを防ぐ（2026-12-19） */
    function placeTriadLabels(tl, it, col, len) {
      var fs = (it.fs || 11) * pt, gap = 0.06 * len, placed = [], segs = [], circ = [];
      tl.forEach(function (e) { if (e.seg) segs.push(e.seg); else circ.push([e.o, e.mk]); });
      function size(lab) {
        var n = 0, ns = 0;
        (lab[0] || []).forEach(function (r) { var t = r[0] || '', st = r[1] || ''; if (/[sp]/.test(st)) ns += t.length; else n += t.length; });
        return [fs * (0.62 * n + 0.45 * ns) + 2, fs * (ns ? 1.25 : 1.0) + 2];
      }
      function hitsBox(c, w, h, own) {
        var x0 = c[0] - w / 2, x1 = c[0] + w / 2, y0 = c[1] - h / 2, y1 = c[1] + h / 2, q, m;
        if (x0 < 3 || y0 < 3 || x1 > W - 3 || y1 > H - 3) return true;     /* パネルの外に出る（縁から 3 px は空ける） */
        for (q = 0; q < placed.length; q++) {
          var P = placed[q];
          if (x0 < P[2] && P[0] < x1 && y0 < P[3] && P[1] < y1) return true;
        }
        for (q = 0; q < segs.length; q++) for (m = 0; m <= 12; m++) {
          if (segs[q] === own) continue;            /* 自分の矢印は除く */
          var sx = segs[q][0][0] + (segs[q][1][0] - segs[q][0][0]) * m / 12, sy = segs[q][0][1] + (segs[q][1][1] - segs[q][0][1]) * m / 12;
          if (sx > x0 && sx < x1 && sy > y0 && sy < y1) return true;
        }
        for (q = 0; q < circ.length; q++) {
          var cx = clamp(circ[q][0][0], x0, x1), cy = clamp(circ[q][0][1], y0, y1);
          if ((cx - circ[q][0][0]) * (cx - circ[q][0][0]) + (cy - circ[q][0][1]) * (cy - circ[q][0][1]) < circ[q][1] * circ[q][1]) return true;
        }
        return false;
      }
      tl.slice().sort(function (x, y) { return y.n2 - x.n2; }).forEach(function (e) {
        var wh = size(e.lab), w = wh[0], h = wh[1], best = null, inside = false;
        var th0 = Math.atan2(e.first[1], e.first[0]);
        for (var k2 = 0; k2 < 12; k2++) {
          var th = th0 + (k2 === 0 ? 0 : (k2 % 2 ? 1 : -1) * Math.ceil(k2 / 2) * Math.PI / 6), cs = Math.cos(th), sn = Math.sin(th);
          var dd = e.seg ? (k2 === 0 ? e.dist : gap + 0.5 * (Math.abs(cs) * w + Math.abs(sn) * h) + 0.5 * 11 * 0.4 * pt)
                         : e.rad + 0.5 * (Math.abs(cs) * w + Math.abs(sn) * h);
          var c = [e.o[0] + cs * dd, e.o[1] + sn * dd];
          if (!hitsBox(c, w, h, e.seg)) { best = c; inside = true; break; }
          if (!inside && c[0] - w / 2 >= 3 && c[1] - h / 2 >= 3 && c[0] + w / 2 <= W - 3 && c[1] + h / 2 <= H - 3) { best = c; inside = true; }
          if (k2 === 0) best = c;            /* どこも重なるなら，パネルの中に収まる最初の候補（それも無ければ最初の候補） */
        }
        placed.push([best[0] - w / 2, best[1] - h / 2, best[0] + w / 2, best[1] + h / 2]);
        texts.push({ it: { lines: e.lab, size: it.fs, color: col, ha: 'center', va: 'center' }, x: best[0], y: best[1] });
      });
    }
    function convexEdges(vs, faces) {
      var cen = [0, 0, 0], i2, j2;
      for (i2 = 0; i2 < vs.length; i2++) cen = add(cen, vs[i2]);
      cen = mul(cen, 1 / vs.length);
      var eye = D > 0 ? add(C, mul(B.t, D)) : null;
      var back = faces.map(function (f) {
        var fc = [0, 0, 0], n = [0, 0, 0];
        for (var q = 0; q < f.length; q++) {
          var P0 = vs[f[q]], P1 = vs[f[(q + 1) % f.length]];
          fc = add(fc, P0);
          n = add(n, cross(P0, P1));          /* Newell の方法 */
        }
        fc = mul(fc, 1 / f.length);
        if (dot(n, sub(fc, cen)) < 0) n = mul(n, -1);
        var d = eye ? sub(eye, fc) : B.t;
        return dot(unit(n), unit(d)) < -1e-9;
      });
      var em = {}, out = [];
      faces.forEach(function (f, fi) {
        for (var q = 0; q < f.length; q++) {
          var a0 = f[q], b0 = f[(q + 1) % f.length], key = a0 < b0 ? a0 + '_' + b0 : b0 + '_' + a0;
          if (!em[key]) { em[key] = { a: Math.min(a0, b0), b: Math.max(a0, b0), f: [] }; out.push(em[key]); }
          em[key].f.push(fi);
        }
      });
      out.forEach(function (e) { e.hidden = e.f.length >= 2 && e.f.every(function (fi) { return back[fi]; }); });
      return out;
    }

    var L = [];          /* {z, f(g)} */
    var texts = [];
    var info = { atoms: [] };
    var segLen = this.segLen;

    function pushLine(a, b, color, lw, dash, fade, bias, cap, off0) {
      var len = norm(sub(b, a)), n = Math.max(1, Math.ceil(len / segLen));
      var off = off0 || 0, prev = proj(a);
      for (var s = 0; s < n; s++) {
        var p0 = lerp(a, b, s / n), p1 = lerp(a, b, (s + 1) / n);
        var q0 = s === 0 ? prev : proj(p0), q1 = proj(p1);
        var zm = (q0[2] + q1[2]) / 2;
        (function (q0, q1, zm, off) {
          L.push({ z: zm + (bias || 0), f: function () {
            g.strokeStyle = fade ? fadeCol(color, fk(fade, zm)) : color;
            g.lineWidth = Math.max(0.5, lw * pt);
            g.lineCap = dash ? 'butt' : (cap || 'round');
            if (dash) { g.setLineDash(dash.map(function (d) { return d * pt; })); g.lineDashOffset = off; }
            else g.setLineDash([]);
            g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.stroke();
            if (dash) g.setLineDash([]);
          } });
        })(q0, q1, zm, off);
        off += Math.sqrt((q1[0] - q0[0]) * (q1[0] - q0[0]) + (q1[1] - q0[1]) * (q1[1] - q0[1]));
        prev = q1;
      }
      return off;
    }
    function head(tipQ, dirx, diry, mut, color, z) {
      var hl = 0.4 * mut * pt, hw = 0.2 * mut * pt, n = Math.sqrt(dirx * dirx + diry * diry);
      if (n < 1e-6) return;
      var ux = dirx / n, uy = diry / n;
      L.push({ z: z, f: function () {
        g.fillStyle = color; g.beginPath();
        g.moveTo(tipQ[0], tipQ[1]);
        g.lineTo(tipQ[0] - ux * hl - uy * hw, tipQ[1] - uy * hl + ux * hw);
        g.lineTo(tipQ[0] - ux * hl + uy * hw, tipQ[1] - uy * hl - ux * hw);
        g.closePath(); g.fill();
      } });
    }
    function textAt(it, x, y) {
      texts.push({ it: it, x: x, y: y });
    }

    var noPoly = !!this.fig.polyHidden, noLig = !!this.fig.ligHidden;
    this.items.forEach(function (it) {
      var q, a, b;
      if (it.when === 'hidden' && !noPoly) return;
      if (noLig && it._lig) return;
      if (noPoly && (it.when === 'shown' || (it.t === 'hull' && !it.when))) return;
      switch (it.t) {
        case 'atom': {
          q = proj(it.p);
          var r = it.r * ks * q[3], z = q[2] + (it.bias == null ? 0.5 * it.r : it.bias);
          var kf = fk(it.fade, q[2]);
          info.atoms.push({ el: it.el, x: q[0], y: q[1], z: q[2], r: r });
          L.push({ z: z, f: function () {
            g.beginPath(); g.arc(q[0], q[1], r, 0, 2 * Math.PI);
            g.fillStyle = it.fadeFill === false ? it.fill : fadeCol(it.fill, kf); g.fill();
            if (it.lw > 0) {
              g.lineWidth = it.lw * pt; g.setLineDash([]);
              g.strokeStyle = it.fadeStroke === false ? it.stroke : fadeCol(it.stroke, kf); g.stroke();
            }
          } });
          break;
        }
        case 'ring': {      /* 原子に重ねる輪（ring_atom，ghost_atom） */
          q = proj(it.p);
          var rr = it.r * ks * q[3];
          L.push({ z: q[2] + (it.bias || 0), f: function () {
            g.beginPath(); g.arc(q[0], q[1], rr, 0, 2 * Math.PI);
            if (it.fill) { g.fillStyle = it.alpha != null ? fadeCol(it.fill, 0, it.alpha) : it.fill; g.fill(); }
            g.lineWidth = it.lw * pt; g.strokeStyle = it.color;
            g.setLineDash(it.dash ? it.dash.map(function (d) { return d * pt; }) : []);
            g.stroke(); g.setLineDash([]);
          } });
          break;
        }
        case 'bond':
        case 'line':
          pushLine(it.a, it.b, it.color, it.lw, it.dash, it.fade, it.bias, it.cap);
          break;
        case 'poly': {      /* 3 次元の折れ線（回転の弧など）．arrow があれば終点に矢じり */
          var pts = it.pts;
          var poff = 0;
          for (i = 0; i + 1 < pts.length; i++) poff = pushLine(pts[i], pts[i + 1], it.color, it.lw, it.dash, it.fade, it.bias, null, poff);
          if (it.arrow) {
            var qa = proj(pts[pts.length - 2]), qb = proj(pts[pts.length - 1]);
            head(qb, qb[0] - qa[0], qb[1] - qa[1], it.arrow, it.color, qb[2] + 1e-3);
          }
          break;
        }
        case 'cell': {      /* 平行六面体．隠れる稜（裏を向いた 2 面が共有する稜）を「奥の稜」として破線．2026-12-19 に規則を直した */
          var o = it.o, V = it.v, cv8 = [];
          for (var c = 0; c < 8; c++) {
            cv8.push(add(o, add(add(mul(V[0], c & 1), mul(V[1], (c >> 1) & 1)), mul(V[2], (c >> 2) & 1))));
          }
          convexEdges(cv8, CELL_FACES).forEach(function (e) {
            if (e.hidden) {
              if (it.back) pushLine(cv8[e.a], cv8[e.b], it.back.color, it.back.lw, it.back.dash, 0, -1e6);   /* 奥の稜は最初に（crystfig と同じ） */
            } else pushLine(cv8[e.a], cv8[e.b], it.color, it.lw, null, 0, it.bias);
          });
          break;
        }
        case 'hull': {      /* 凸多面体（verts と faces＝頂点の番号の並び）．隠れる稜を破線，fill があれば半透明の面も */
          var hv = it.verts;
          convexEdges(hv, it.faces).forEach(function (e) {
            if (e.hidden) {
              if (it.back) pushLine(hv[e.a], hv[e.b], it.back.color, it.back.lw, it.back.dash, it.back.fade || 0, -1e6);
            } else pushLine(hv[e.a], hv[e.b], it.color, it.lw, null, it.fade || 0, it.bias);
          });
          if (it.fill) it._tris.forEach(function (tr) {
            var A = proj(tr[0]), Bq = proj(tr[1]), Cq = proj(tr[2]);
            L.push({ z: (A[2] + Bq[2] + Cq[2]) / 3 + (it.bias || 0) - 1e-3, f: function () {
              g.fillStyle = fadeCol(it.fill, 0, it.alpha == null ? 0.12 : it.alpha);
              g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); g.lineTo(Cq[0], Cq[1]); g.closePath(); g.fill();
            } });
          });
          break;
        }
        case 'arrow': {
          a = it.a; b = it.b;
          var qa2 = proj(a), qb2 = proj(b);
          var dx = qb2[0] - qa2[0], dy = qb2[1] - qa2[1], dl = Math.sqrt(dx * dx + dy * dy);
          var sh = (it.shrink || 0) * pt * Z, hl2 = 0.4 * (it.head || 12) * pt;
          if (dl < 1e-6) break;
          var s1 = Math.max(0, (dl - sh) / dl), s0 = Math.max(0, (dl - sh - hl2 * 0.9) / dl);
          var tipQ = [qa2[0] + dx * s1, qa2[1] + dy * s1];
          var bend = lerp(a, b, s0);
          var ab = it.bias == null ? 0.02 * self.rad : it.bias;   /* 重なった稜より手前に */
          pushLine(a, bend, it.color, it.lw, it.dash, it.fade, ab, 'butt');
          head(tipQ, dx, dy, it.head || 12, it.color, qb2[2] + ab + 1e-3);
          break;
        }
        case 'face': {
          var fill = it.fill, al = it.alpha == null ? 0.15 : it.alpha;
          it._tris.forEach(function (tr) {
            var A = proj(tr[0]), Bq = proj(tr[1]), Cq = proj(tr[2]);
            L.push({ z: (A[2] + Bq[2] + Cq[2]) / 3 + (it.bias || 0), f: function () {
              g.fillStyle = fadeCol(fill, 0, al);
              g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Bq[0], Bq[1]); g.lineTo(Cq[0], Cq[1]); g.closePath(); g.fill();
            } });
          });
          if (it.stroke && it.lw > 0) {
            for (i = 0; i < it.pts.length; i++)
              pushLine(it.pts[i], it.pts[(i + 1) % it.pts.length], it.stroke, it.lw, it.dash, 0, (it.bias || 0) + 1e-3);
          }
          break;
        }
        case 'arc': {       /* 角度の扇形（c を中心に u から v の向きへ angle 度） */
          var arc = it._arc, c0 = proj(it.c);
          if (it.fill) {
            for (i = 0; i + 1 < arc.length; i++) (function (p0, p1) {
              var Q0 = proj(p0), Q1 = proj(p1);
              L.push({ z: (c0[2] + Q0[2] + Q1[2]) / 3 + (it.bias || 0), f: function () {
                g.fillStyle = fadeCol(it.fill, 0, it.alpha == null ? 0.35 : it.alpha);
                g.beginPath(); g.moveTo(c0[0], c0[1]); g.lineTo(Q0[0], Q0[1]); g.lineTo(Q1[0], Q1[1]); g.closePath(); g.fill();
              } });
            })(arc[i], arc[i + 1]);
          }
          var aoff = 0;
          if (it.stroke) for (i = 0; i + 1 < arc.length; i++) aoff = pushLine(arc[i], arc[i + 1], it.stroke, it.lw || 1, it.dash, 0, (it.bias || 0) + 1e-3, null, aoff);
          break;
        }
        case 'marker': {    /* 画面に正対する小さな記号（回転軸の記号など）．size は pt */
          q = proj(it.p);
          L.push({ z: q[2] + (it.bias || 0), f: function () {
            var s = (it.size || 8) * pt, n = { triangle: 3, square: 4, hexagon: 6 }[it.shape];
            g.beginPath();
            if (it.shape === 'circle') g.arc(q[0], q[1], s, 0, 2 * Math.PI);
            else if (it.shape === 'lens') { g.ellipse(q[0], q[1], s, s * 0.5, -(it.angle || 0) * D2R, 0, 2 * Math.PI); }
            else for (var j = 0; j < n; j++) {
              var th = ((it.angle || 90) + 360 * j / n) * D2R;
              if (j === 0) g.moveTo(q[0] + s * Math.cos(th), q[1] - s * Math.sin(th));
              else g.lineTo(q[0] + s * Math.cos(th), q[1] - s * Math.sin(th));
            }
            g.closePath();
            g.fillStyle = it.fill || '#1a1a1a'; g.fill();
            if (it.stroke) { g.lineWidth = (it.lw || 1) * pt; g.strokeStyle = it.stroke; g.stroke(); }
          } });
          break;
        }
        case 'text': {      /* 3 次元の点 p に付く文字．off3（図の単位の 3 次元のずれ）の画面上の長さは最初の長さの minFrac 倍より縮めない */
          q = proj(it.p);
          var x = q[0], y = q[1];
          if (it.off3) {
            var q2 = proj(add(it.p, it.off3));
            var vx = q2[0] - q[0], vy = q2[1] - q[1], vl = Math.sqrt(vx * vx + vy * vy);
            var L0 = norm(it.off3) * ks, need = L0 * (it.minFrac == null ? 0.85 : it.minFrac);
            if (vl < need) {
              if (vl > 0.25 * L0) { vx *= need / vl; vy *= need / vl; }
              else if (it.dir) {
                var qd = proj(add(it.p, it.dir)), ddx = qd[0] - q[0], ddy = qd[1] - q[1], dn = Math.sqrt(ddx * ddx + ddy * ddy);
                if (dn > 1e-6) { vx = ddx / dn * need; vy = ddy / dn * need; } else { vx = need * 0.7; vy = -need * 0.7; }
              } else { vx = need * 0.7; vy = -need * 0.7; }
            }
            x += vx; y += vy;
          }
          x += (it.dx || 0) * pt; y -= (it.dy || 0) * pt;
          textAt(it, x, y);
          break;
        }
        case 'triad': {     /* 画面に固定した位置（anchor：図の単位）から出る軸の矢印 */
          var anc = it._anchor || it.anchor, an = [(anc[0] - box[0]) * k, (box[3] - anc[1]) * k], len = it.len * k;
          var col = it.color || '#333333', tl = [];
          it.vecs.forEach(function (vv, j) {
            var uu = unit(vv), d2 = [dot(uu, B.r) * len, -dot(uu, B.u) * len], n2 = Math.sqrt(d2[0] * d2[0] + d2[1] * d2[1]);
            var lab = it.labels[j];
            if (n2 < 0.15 * len) {
              var toward = dot(uu, B.t) > 0, rr2 = 0.13 * len;
              L.push({ z: 1e9, f: function () {
                g.setLineDash([]); g.lineWidth = (it.lw || 1.3) * pt; g.strokeStyle = col; g.fillStyle = '#fff';
                g.beginPath(); g.arc(an[0], an[1], rr2, 0, 2 * Math.PI); g.fill(); g.stroke();
                if (toward) { g.fillStyle = col; g.beginPath(); g.arc(an[0], an[1], rr2 * 0.28, 0, 2 * Math.PI); g.fill(); }
                else {
                  var kk = rr2 * 0.65; g.beginPath();
                  g.moveTo(an[0] - kk, an[1] - kk); g.lineTo(an[0] + kk, an[1] + kk);
                  g.moveTo(an[0] - kk, an[1] + kk); g.lineTo(an[0] + kk, an[1] - kk); g.stroke();
                }
              } });
              tl.push({ lab: lab, o: an, n2: 0, rad: rr2 + 0.08 * len, mk: rr2,
                        first: [Math.SQRT1_2, -Math.SQRT1_2] });            /* 印の右上から（前と同じ向き） */
              return;
            }
            var tip = [an[0] + d2[0], an[1] + d2[1]];
            L.push({ z: 1e9, f: function () {
              g.setLineDash([]); g.strokeStyle = col; g.lineWidth = (it.lw || 1.3) * pt; g.lineCap = 'butt';
              var hl = 0.4 * 11 * pt, f = Math.max(0, (n2 - hl * 0.9) / n2);
              g.beginPath(); g.moveTo(an[0], an[1]); g.lineTo(an[0] + d2[0] * f, an[1] + d2[1] * f); g.stroke();
            } });
            head(tip, d2[0], d2[1], 11, col, 1e9 + 1);
            tl.push({ lab: lab, o: tip, n2: n2, seg: [an, tip], dist: (it.pad || 0.28) * len, first: [d2[0] / n2, d2[1] / n2] });
          });
          placeTriadLabels(tl, it, col, len);
          break;
        }
        case 'overlay': {   /* 画面に固定した文字（パネルの (a)，列の見出し）．at は図の単位 */
          var at0 = it._at || it.at;
          textAt(it, (at0[0] - box[0]) * k, (box[3] - at0[1]) * k);
          break;
        }
        case 'disc': {      /* 画面に固定した円（凡例） */
          var at1 = it._at || it.at, dc = [(at1[0] - box[0]) * k, (box[3] - at1[1]) * k], dr = it.r * k;
          L.push({ z: 2e9, f: function () {
            g.setLineDash([]); g.beginPath(); g.arc(dc[0], dc[1], dr, 0, 2 * Math.PI);
            g.fillStyle = it.fill; g.fill();
            if (it.lw > 0) { g.lineWidth = it.lw * pt; g.strokeStyle = it.stroke; g.stroke(); }
          } });
          break;
        }
        case 'path2d': {    /* 画面に固定した折れ線（図の単位．回しても動かない補助の線） */
          L.push({ z: 2e9, f: function () {
            g.setLineDash(it.dash ? it.dash.map(function (d) { return d * pt; }) : []);
            g.strokeStyle = it.color; g.lineWidth = it.lw * pt; g.beginPath();
            (it._pts || it.pts).forEach(function (p, j) {
              var X = (p[0] - box[0]) * k, Y = (box[3] - p[1]) * k;
              if (j === 0) g.moveTo(X, Y); else g.lineTo(X, Y);
            });
            g.stroke(); g.setLineDash([]);
          } });
          break;
        }
      }
    });
    var pl = Z > 1 ? this.plates(L, k, pt) : null;
    /* 奥から順に（安定な並べ替え） */
    for (i = 0; i < L.length; i++) L[i].i = i;
    L.sort(function (x, y) { return (x.z - y.z) || (x.i - y.i); });
    for (i = 0; i < L.length; i++) L[i].f();
    /* 文字はいちばん上に */
    var minPx = 9;
    texts.forEach(function (tx) {
      var it = tx.it, px = Math.max(minPx, (it.size || 13) * pt);
      if (pl && it.t === 'text' && pl.some(function (r) { return tx.x > r[0] - 4 && tx.x < r[0] + r[2] + 4 && tx.y > r[1] - 4 && tx.y < r[1] + r[3] + 4; })) return;
      drawRich(g, it.lines, tx.x, tx.y, px, it.color || '#1a1a1a', it.ha || 'center', it.va || 'center', it.halo !== false);
    });
    if (Z > 1) {                                    /* 拡大中は，切り抜いている枠を細い線で示す */
      g.setLineDash([]); g.lineWidth = 1; g.strokeStyle = '#d5d8dc'; g.strokeRect(0.5, 0.5, W - 1, H - 1);
    }
    info.k = k; info.pt = pt; info.W = W; info.H = H;
    this.lastInfo = info;
    return info;
  };

  /* 拡大中：枠に固定した部品（題，凡例，軸の矢印）の下に白い地を敷き，広がった構造と重なっても読めるようにする */
  Panel.prototype.plates = function (L, k, pt) {
    var g = this.g, box = this.box, rs = [];
    this.items.forEach(function (it) {
      var at, x, y, w, h;
      if (it.t === 'overlay') {
        at = it._at || it.at;
        var px = Math.max(9, (it.size || 13) * pt), nL = (it.lines || []).length;
        x = (at[0] - box[0]) * k; y = (box[3] - at[1]) * k; w = 0; h = nL * px * 1.18;
        (it.lines || []).forEach(function (ln) { w = Math.max(w, lineWidth(g, ln, px)); });
        x -= it.ha === 'left' ? 0 : (it.ha === 'right' ? w : w / 2);
        y -= it.va === 'top' ? 0 : (it.va === 'bottom' ? h : h / 2);
        rs.push([x - 3, y - 5, w + 6, h + 7]);
      } else if (it.t === 'disc') {
        at = it._at || it.at; w = it.r * k + 3;
        rs.push([(at[0] - box[0]) * k - w, (box[3] - at[1]) * k - w, 2 * w, 2 * w]);
      } else if (it.t === 'triad') {
        at = it._anchor || it.anchor; w = it.len * k * (1 + (it.pad || 0.28)) + 4;
        rs.push([(at[0] - box[0]) * k - w, (box[3] - at[1]) * k - w, 2 * w, 2 * w, w]);
      }
    });
    var W = this.cssW, H = this.cssH;
    L.push({ z: -1e9, f: function () { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); } });
    if (rs.length) L.push({ z: 9e8, f: function () {
      g.fillStyle = 'rgba(255,255,255,0.86)';
      g.beginPath();                                /* まとめて塗る（重なりが濃くならない） */
      rs.forEach(function (r) {
        if (r[4]) { g.moveTo(r[0] + 2 * r[4], r[1] + r[4]); g.arc(r[0] + r[4], r[1] + r[4], r[4], 0, 2 * Math.PI); }
        else g.rect(r[0], r[1], r[2], r[3]);
      });
      g.fill();
    } });
    return rs;
  };

  /* ---------------- 図（パネルの集まり，操作の帯） ---------------- */
  function Figure(host, data, name) {
    this.host = host; this.data = data; this.name = name;
    this.states = [];
    this.shared = { daz: 0, del: 0 };
    this.panels = [];
    this.pending = false;
    this.zoom = 1; this.panMode = false; this.polyHidden = false; this.ligHidden = false;
    var self = this, Ly = data.layout || {};
    var img = host.querySelector('img');
    var alt = img ? (img.getAttribute('alt') || '') : '';
    if (!img) { var sv = host.querySelector('svg'); alt = sv ? (sv.getAttribute('aria-label') || '') : ''; }
    var stage = document.createElement('div');
    stage.className = 'c3d-stage';
    this.stage = stage;
    (data.panels || []).forEach(function (P, i) {
      var p = new Panel(self, P, i);
      self.states.push({ daz: 0, del: 0 });
      var cell = document.createElement('div');
      cell.className = 'c3d-cell';
      var cv = document.createElement('canvas');
      cv.className = 'c3d-canvas';
      cv.tabIndex = 0;
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', (P.label ? P.label + ' ' : '') + alt + (EN ? ' (' + T.hint + '; ' + T.keys + ')' : '（' + T.hint + '，' + T.keys + '）'));
      cell.appendChild(cv);
      stage.appendChild(cell);
      p.canvas = cv; p.cell = cell; p.g = cv.getContext('2d');
      self.panels.push(p);
      self.bind(p);
    });
    /* 広げた枠：同じ行のパネルは上下の広げ幅（pt）をそろえる（行の中で (a) などの高さがそろったまま）．
       図の幅の上限（maxWidth）は，1 行目の枠の幅（pt）の伸びの分だけ広げる（ただし 1.2 倍まで．残りは図が少し小さくなる） */
    var cols0 = Ly.cols || this.panels.length, w0 = 0, w1 = 0;
    for (var r0 = 0; r0 < this.panels.length; r0 += cols0) {
      var row = this.panels.slice(r0, r0 + cols0), et = 0, eb = 0;
      row.forEach(function (p) { et = Math.max(et, (p.box[3] - p.box0[3]) / p.ptUnit); eb = Math.max(eb, (p.box0[2] - p.box[2]) / p.ptUnit); });
      row.forEach(function (p) { p.box[3] = p.box0[3] + et * p.ptUnit; p.box[2] = p.box0[2] - eb * p.ptUnit; });
    }
    this.panels.forEach(function (p, i) {
      p.placeFixed();
      if (i < cols0) { w0 += (p.box0[1] - p.box0[0]) / p.ptUnit; w1 += (p.box[1] - p.box[0]) / p.ptUnit; }
    });
    this.grow = w0 > 0 ? w1 / w0 : 1;
    stage.style.maxWidth = (this.grow > 1 + 1e-9 ? Math.round((Ly.maxWidth || 560) * Math.min(this.grow, 1.2)) : (Ly.maxWidth || 560)) + 'px';
    var bar = document.createElement('div');
    bar.className = 'c3d-bar';
    var hint = document.createElement('span');
    hint.className = 'c3d-hint';
    hint.textContent = T.hint;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'c3d-reset';
    btn.textContent = T.reset;
    btn.addEventListener('click', function () { self.reset(); });
    bar.appendChild(hint);
    this.hint = hint;
    this.extras(bar, btn);
    bar.appendChild(btn);
    this.bar = bar;
    /* 今の図（img か inline の svg．host の直下のもの）は隠す（印刷では出す） */
    for (var i = 0; i < host.children.length; i++) {
      var ch = host.children[i], tn = ch.tagName.toLowerCase();
      if (tn === 'img' || tn === 'svg') ch.classList.add('c3d-fallback');
    }
    host.appendChild(stage);
    host.appendChild(bar);
    host.classList.add('c3d-on');
    /* 画面の近く（上下 300 px）に入るまでは描かない（図の多いページでも初期化を軽くする）．
       IntersectionObserver が無いブラウザーではいつも描く． */
    this.visible = true;
    this.dirty = false;
    if (typeof IntersectionObserver !== 'undefined') {
      this.visible = false;
      new IntersectionObserver(function (ents) {
        var vis = false;
        for (var k = 0; k < ents.length; k++) if (ents[k].isIntersecting) vis = true;
        if (vis === self.visible) return;
        self.visible = vis;
        if (vis) self.layout();          /* 入れ物を作り直して描く */
        else self.panels.forEach(function (p) { p.canvas.width = 1; p.canvas.height = 1; p.sized = false; });
      }, { rootMargin: '300px 0px' }).observe(stage);
    }
    this.dpr0 = window.devicePixelRatio || 1;
    this.layout();
    if (typeof ResizeObserver !== 'undefined') {
      var lastW = -1;
      new ResizeObserver(function () {
        var w = stage.clientWidth;
        if (w !== lastW) { lastW = w; self.layout(); }
      }).observe(stage);
    }
    /* 幅の変化（ResizeObserver が無いとき）と，拡大率・画面の移動による devicePixelRatio の変化で描き直す */
    window.addEventListener('resize', function () {
      var d = window.devicePixelRatio || 1;
      if (typeof ResizeObserver === 'undefined' || d !== self.dpr0) { self.dpr0 = d; self.layout(); }
    });
  }
  /* 図ごとに有効にするボタン（data.polyToggle，data.ligandToggle，data.zoom）．どちらも無ければ何もしない */
  Figure.prototype.extras = function (bar, btnReset) {
    var self = this, PT = this.data.polyToggle, LT = this.data.ligandToggle, ZM = this.data.zoom;
    if (!PT && !LT && !ZM) return;
    bar.style.flexWrap = 'wrap';
    bar.style.gap = '0.35em 0.7em';
    function button(txt, fn, par) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'c3d-reset'; b.textContent = txt;
      b.style.whiteSpace = 'nowrap';
      b.addEventListener('click', fn);
      par.appendChild(b);
      return b;
    }
    function group() {
      var s = document.createElement('span');
      s.style.cssText = 'display:inline-flex;align-items:center;gap:0.35em;white-space:nowrap';
      bar.appendChild(s);
      return s;
    }
    /* 隠す⇄表示するのボタン．2 つの文字を同じ所に重ね，片方だけ見せる（押してもボタンの幅が変わらず，並びがずれない） */
    function toggle(O, noun0, key) {
      var noun = (EN ? O.nounEn : O.noun) || noun0;
      var hide = (EN ? O.hideEn : O.hide) || (EN ? TZ.hide + noun : noun + TZ.hide);
      var show = (EN ? O.showEn : O.show) || (EN ? TZ.show + noun : noun + TZ.show);
      var b = button('', function () { self[key] = !self[key]; label(); self.drawAll(); }, bar);
      var words = [hide, show].map(function (w) {
        var e = document.createElement('span');
        e.textContent = w; e.style.gridArea = '1 / 1';
        b.appendChild(e);
        return e;
      });
      function label() { words.forEach(function (e, i) { e.style.visibility = (i === 1) === self[key] ? '' : 'hidden'; }); }
      b.style.display = 'inline-grid'; b.style.justifyItems = 'center';
      label();
      return b;
    }
    if (PT) this.btnPoly = toggle(PT, TZ.noun, 'polyHidden');
    if (LT) this.btnLig = toggle(LT, TZ.lig, 'ligHidden');
    if (ZM) {
      this.zoomSteps = ZM.steps || [1, 1.5, 2, 3, 4];
      btnReset.textContent = TZ.resetAll;
      btnReset.style.whiteSpace = 'nowrap';
      var g1 = group(), g2 = group();
      this.btnIn = button(TZ.zin, function () { self.zoomBy(1); }, g1);
      this.btnOut = button(TZ.zout, function () { self.zoomBy(-1); }, g1);
      this.zoomLab = document.createElement('span');
      this.zoomLab.setAttribute('aria-live', 'polite');
      this.zoomLab.style.cssText = 'display:inline-block;min-width:3em';
      g1.appendChild(this.zoomLab);
      var lab = document.createElement('span');
      lab.textContent = TZ.drag;
      g2.appendChild(lab);
      this.btnRot = button(TZ.rot, function () { self.setPan(false); }, g2);
      this.btnPan = button(TZ.pan, function () { self.setPan(true); }, g2);
      this.syncBar();
    }
  };
  Figure.prototype.syncBar = function () {
    if (!this.zoomSteps) return;
    var i = this.zoomSteps.indexOf(this.zoom), pan = this.panMode;
    function dis(b, d) { b.disabled = d; b.style.opacity = d ? '0.45' : ''; b.style.cursor = d ? 'default' : ''; }
    function on(b, v) { b.setAttribute('aria-pressed', v ? 'true' : 'false'); b.style.background = v ? 'var(--accent)' : ''; b.style.color = v ? '#fff' : ''; }
    dis(this.btnIn, i >= this.zoomSteps.length - 1); dis(this.btnOut, i <= 0); dis(this.btnPan, i <= 0);
    on(this.btnRot, !pan); on(this.btnPan, pan);
    this.zoomLab.textContent = EN ? TZ.times + this.zoom : this.zoom + TZ.times;
    this.hint.textContent = pan ? TZ.panHint : T.hint;
    this.panels.forEach(function (p) {
      if (p.P.image) return;
      p.canvas.style.touchAction = pan ? 'none' : '';    /* ずらすときは，指の縦の動きも図に使う */
      p.canvas.style.cursor = pan ? 'move' : '';
    });
  };
  Figure.prototype.setPan = function (v) { this.panMode = !!v && this.zoom > 1; this.syncBar(); };
  /* 倍率を 1 段変える．1 倍に戻したら，ずらした量も捨てる（最初の表示と同じになる） */
  Figure.prototype.zoomBy = function (d) {
    var S = this.zoomSteps;
    if (!S) return;
    this.zoom = S[clamp(S.indexOf(this.zoom) + d, 0, S.length - 1)];
    if (this.zoom <= 1) this.home0();
    this.syncBar();
    this.drawAll();
  };
  Figure.prototype.home0 = function () { this.zoom = 1; this.panMode = false; this.panels.forEach(function (p) { p.tgt = null; }); };
  /* 画面の上で dx，dy px ずらす．枠の中央に来る点 C + tgt を 3 次元で持つので，ずらした後に回すと，見ている所のまわりに回る */
  Figure.prototype.shift = function (p, dx, dy) {
    var B = p.view(), s = (p.box[1] - p.box[0]) / p.cssW / this.zoom, t = p.tgt || [0, 0, 0], m = p.rad;
    var x = clamp(dot(t, B.r) - dx * s, -m, m), y = clamp(dot(t, B.u) + dy * s, -m, m);
    p.tgt = add(add(mul(B.r, x), mul(B.u, y)), mul(B.t, dot(t, B.t)));
    this.invalidate();
  };
  /* ずらし終えたら，中央に最も近い原子の奥行きに合わせる（画面の上の位置は変わらない） */
  Figure.prototype.settle = function (p) {
    if (!p.tgt) return;
    var B = p.view(), x = dot(p.tgt, B.r), y = dot(p.tgt, B.u), best = 1e30, z = 0;
    p.items.forEach(function (it) {
      if (it.t !== 'atom') return;
      var d = sub(it.p, p.C), ex = dot(d, B.r) - x, ey = dot(d, B.u) - y, e = ex * ex + ey * ey, dz = dot(d, B.t);
      if (e < best - 1e-6 || (e < best + 1e-6 && dz > z)) { best = e; z = dz; }
    });
    p.tgt = add(add(mul(B.r, x), mul(B.u, y)), mul(B.t, z));
  };
  Figure.prototype.stateOf = function (p) { return p.P.image ? { daz: 0, del: 0 } : (this.data.sync ? this.shared : this.states[p.idx]); };
  Figure.prototype.layout = function () {
    var Ly = this.data.layout || {}, W = this.stage.clientWidth || (Ly.maxWidth || 560);
    var nar = Ly.narrow && W < (Ly.narrow.below || 520);
    var cols = nar ? Ly.narrow.cols : (Ly.cols || this.panels.length);
    var order = nar && Ly.narrow.order ? Ly.narrow.order : null;
    var gap = Ly.gap == null ? 4 : Ly.gap;
    /* 列の幅は，パネルの枠の幅（pt）に比例させる（どのパネルも 1 pt が同じ px になり，今の SVG と同じ大きさの比になる） */
    var wts = [], c;
    for (c = 0; c < cols; c++) wts.push(0);
    this.panels.forEach(function (p, i) {
      var pos = order ? order.indexOf(i) : i, b = p.box;
      var wpt = (b[1] - b[0]) / p.ptUnit;
      c = pos % cols;
      if (wpt > wts[c]) wts[c] = wpt;
    });
    var tot = 0;
    for (c = 0; c < cols; c++) { if (!(wts[c] > 0)) wts[c] = 1; tot += wts[c]; }
    this.stage.style.gridTemplateColumns = wts.map(function (w) { return 'minmax(0, ' + (w / tot).toFixed(5) + 'fr)'; }).join(' ');
    this.stage.style.columnGap = gap + 'px';
    this.stage.style.rowGap = gap + 'px';
    var avail = W - gap * (cols - 1);
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    var self = this;
    this.panels.forEach(function (p, i) {
      var pos = order ? order.indexOf(i) : i;
      p.cell.style.order = pos;
      var b = p.box, w = Math.min(avail * wts[pos % cols] / tot, avail * ((b[1] - b[0]) / p.ptUnit) / tot) * (p.P.span || 1);
      var h = w * (b[3] - b[2]) / (b[1] - b[0]);
      p.cssW = w; p.cssH = h; p.dpr = dpr;
      p.canvas.style.width = w + 'px';
      p.canvas.style.height = h + 'px';
      /* 画素の入れ物は見えているときだけ持つ（見えない図はメモリーを使わない） */
      var on = self.visible;
      p.canvas.width = on ? Math.max(1, Math.round(w * dpr)) : 1;
      p.canvas.height = on ? Math.max(1, Math.round(h * dpr)) : 1;
      p.sized = on;
      if (p.P.span) p.cell.style.gridColumn = 'span ' + p.P.span;
    });
    this.drawAll();
  };
  /* force：見えていなくても描く（検査用）．見えていないときは印だけ付けて，画面に入ったら描く */
  Figure.prototype.drawAll = function (force) {
    if (force && this.panels.some(function (p) { return !p.sized; })) { var v = this.visible; this.visible = true; this.layout(); this.visible = v; return; }
    if (!force && !this.visible) { this.dirty = true; return; }
    this.dirty = false;
    this.panels.forEach(function (p) { p.draw(); });
  };
  Figure.prototype.invalidate = function () {
    if (this.pending) return;
    this.pending = true;
    var self = this;
    var go = function () { self.pending = false; self.drawAll(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(go); else setTimeout(go, 16);
  };
  Figure.prototype.reset = function () {
    this.shared.daz = 0; this.shared.del = 0;
    this.states.forEach(function (s) { s.daz = 0; s.del = 0; });
    if (this.zoomSteps) { this.home0(); this.syncBar(); }
    this.drawAll();
  };
  /* 右へ dx px，下へ dy px 動かした分だけ回す（手前の点がドラッグの向きに動く） */
  Figure.prototype.turn = function (p, dx, dy) {
    var st = this.stateOf(p);
    st.daz -= dx * DEG_PER_PX;
    st.del = clamp(st.del + dy * DEG_PER_PX, -90 - p.home.el, 90 - p.home.el);
    this.invalidate();
  };
  Figure.prototype.bind = function (p) {
    var self = this, cv = p.canvas, drag = null;
    if (p.P.image) {      /* 回さないパネル */
      cv.classList.add('c3d-static'); cv.removeAttribute('tabindex');
      cv.setAttribute('aria-label', (p.P.label ? p.P.label + ' ' : '') + (p.P.image.alt || ''));
      return;
    }
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
      try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 何もしない */ }
      if (e.pointerType === 'mouse') { e.preventDefault(); try { cv.focus({ preventScroll: true }); } catch (x) { cv.focus(); } }
      cv.classList.add('c3d-grabbing');
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drag || drag.id !== e.pointerId) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      if (dx || dy) { if (self.panMode) self.shift(p, dx, dy); else self.turn(p, dx, dy); }
    });
    function end(e) {
      if (drag && drag.id === e.pointerId) { drag = null; cv.classList.remove('c3d-grabbing'); if (self.panMode) self.settle(p); }
    }
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    cv.addEventListener('lostpointercapture', end);
    cv.addEventListener('dblclick', function (e) { e.preventDefault(); self.reset(); });
    cv.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d && self.panMode) { e.preventDefault(); self.shift(p, d[0] * 15, d[1] * 15); self.settle(p); return; }
      if (d) { e.preventDefault(); self.turn(p, d[0] * DEG_PER_KEY / DEG_PER_PX, d[1] * DEG_PER_KEY / DEG_PER_PX); return; }
      if (e.key === 'Home' || e.key === '0') { e.preventDefault(); self.reset(); }
    });
  };

  /* ---------------- 起動 ---------------- */
  function build(host, name, data) {
    if (host._c3d) return;
    try {
      host._c3d = new Figure(host, data, name);
      CV.instances.push(host._c3d);
    } catch (err) {
      /* 失敗したら SVG のまま */
      host.classList.remove('c3d-on');
      if (window.console && console.error) console.error('crystal-viewer: ' + name + ': ' + err);
    }
  }
  function scriptBase() {
    var s = document.querySelector('script[src*="crystal-viewer.js"]');
    if (!s) return 'figs3d/';
    return new URL('../figs3d/', s.src).href;
  }
  function start() {
    var hosts = document.querySelectorAll('[data-c3d]');
    if (!hosts.length || !document.createElement('canvas').getContext) return;
    var base = scriptBase();
    Array.prototype.forEach.call(hosts, function (host) {
      var name = host.getAttribute('data-c3d');
      if (REG[name]) { build(host, name, REG[name]); return; }
      (WAIT[name] = WAIT[name] || []).push(function (d) { build(host, name, d); });
      if (!document.querySelector('script[data-c3d-data="' + name + '"]')) {
        var s = document.createElement('script');
        s.src = host.getAttribute('data-c3d-src') || (base + name + '.js');
        s.setAttribute('data-c3d-data', name);
        s.onerror = function () { if (window.console) console.warn('crystal-viewer: ' + name + ' のデータを読めない（SVG のまま）'); };
        document.head.appendChild(s);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
