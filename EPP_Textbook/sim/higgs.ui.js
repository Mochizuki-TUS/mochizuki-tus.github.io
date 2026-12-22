/* higgs.ui.js — 場面の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_HIGGS, K = U.color;
  var CX = '#b03a2e', CE = '#2f7d4f';                 /* 谷に沿う向き ξ（赤），谷を登る向き η（緑）．本文の図13.3 と同じ */
  var TAU = 2 * Math.PI;

  /* =================================================================
     場面 1：ボールはどこに落ち着く？
     ================================================================= */
  function setupBottle(S) {
    var TOP = 0.15, ZS = 2.4, N = 600;                    /* 曲面を切る高さ，縦の倍率，1 つの運動の点の数 */
    var seed = 3, rest = null, marks = [], run = null, k = 1, view, btnA, btnB;
    /* rest：落ち着いた角度（null は中央）．marks：前に落ち着いた角度．run：[{path, kind:'free'|'along'|'climb'}]，k：進み 0→1 */
    function mu2() { return Math.round(10 * S.get('mu2')) / 10 || 0; }
    function broken() { return mu2() > 0; }
    function deg(a) { return Math.round(((a / TAU * 360) % 360 + 360) % 360) % 360; }

    function drop(angle) {                             /* 放してから落ち着くまで（時間は 1/μ でそろえる） */
      var m = mu2(), s = Math.sqrt(Math.max(Math.abs(m), 0.15)), r0 = m > 0 ? 0.03 * M.vev(m) : 0.75 * M.rim(m, TOP);
      return { kind: 'free', angle: angle, path: M.roll([r0 * Math.cos(angle), r0 * Math.sin(angle), 0, 0], m, 0.4 * s, 26 / s, N) };
    }
    function push(kind) {                              /* 同じ強さ（同じ初めの速さ）で，2 つの向きのどちらかに押す */
      var m = mu2(), v = M.vev(m), a = rest || 0, u = 0.4 * Math.max(Math.abs(m), 0.1), d = kind === 'climb' ? a : a + TAU / 4;
      return { kind: kind, angle: a, path: M.roll([v * Math.cos(a), v * Math.sin(a), u * Math.cos(d), u * Math.sin(d)], m, 0.15, 45, N) };
    }
    function release(done) {
      seed += 1; if (rest !== null && marks.indexOf(rest) < 0) marks.push(rest);
      var a = U.rng(seed)() * TAU; run = [drop(a)]; rest = broken() ? a : null; if (!broken()) marks = [];
      S.anim(3200, function (t) { k = t; }, done);
    }
    function shake(kinds, done) {
      var top = broken() && rest === null; if (top) rest = 5.6;
      if (!broken()) rest = null;
      marks = []; run = kinds.map(push); k = 0;
      var al = run.filter(function (b) { return b.kind === 'along'; })[0], from = rest;
      if (al && broken() && run.length === 1) { var e = al.path[N]; rest = Math.atan2(e[1], e[0]); }
      run.from = from;
      if (!top) { S.anim(6500, function (t) { k = t; }, done); return; }
      var fall = [drop(from)], pushed = run, p = 0.3; run = fall;                /* 山の上にいたときは，先に谷底まで転がしてから押す */
      S.anim(9300, function (t) { if (t < p) { run = fall; k = t / p; } else { run = pushed; k = (t - p) / (1 - p); } }, done);
    }
    function at(b) { var x = k * N, i = Math.min(N - 1, Math.floor(x)), f = x - i, p = b.path[i], q = b.path[i + 1]; return [U.lerp(p[0], q[0], f), U.lerp(p[1], q[1], f)]; }
    function colOf(b) { return b.kind === 'along' ? CX : b.kind === 'climb' ? CE : K.particle; }
    function balls() {
      if (run) return run.map(function (b) { var p = at(b); return { x: p[0], y: p[1], kind: b.kind, col: colOf(b), b: b }; });
      var v = rest === null ? 0 : M.vev(mu2()), a = rest || 0;
      return [{ x: v * Math.cos(a), y: v * Math.sin(a), kind: 'rest', col: K.particle }];
    }

    function describe() {
      if (!broken()) return '谷が中央に 1 つだけの曲面．ボールは中央に落ち着く';
      if (rest === null) return 'ワインボトルの底の形をした曲面．ボールは中央の山の上にある';
      return 'ワインボトルの底の形をした曲面．ボールは谷底の角度 ' + deg(rest) + ' 度の所にある';
    }
    S.canvas({
      aspect: 0.6, narrow: 1.0, maxHeight: 450,
      label: describe,
      draw: function (c, W, H) {
        var small = W < 600, m = mu2(), bs = balls();
        var aw = small ? W : W * 0.63, ah = small ? H - 128 : H;
        view.place(aw / 2, ah * 0.5 + (small ? 0 : 4), Math.min(aw / 3.9, ah / (small ? 3.85 : 3.5)));
        area = [aw, ah]; taken = []; surface(c, m, bs, small);
        if (small) { var w = (W - 30) / 2; panel(c, [10, H - 122, 10 + w, H - 4], 0, m, bs, small); panel(c, [20 + w, H - 122, 20 + 2 * w, H - 4], 1, m, bs, small); }
        else { var x0 = aw + 6, h = (H - 34) / 2; panel(c, [x0, 12, W - 10, 12 + h], 0, m, bs, small); panel(c, [x0, 22 + h, W - 10, 22 + 2 * h], 1, m, bs, small); }
      }
    });
    view = S.view3({ yaw: -30, pitch: 40, presets: [{ label: '斜め上', yaw: -30, pitch: 40 }, { label: '横', pitch: 14 }, { label: '真上', pitch: 88 }] });
    S.caption('ボールの位置は，空間の場所ではなく「場の値」を表します．角度は <i>φ</i><sub>1</sub> の矢印を 0° とし，上から見て反時計回りに測ります．目盛りは <i>λ</i> = 1 とした値（縦は 2.4 倍に誇張）．');

    /* ---- 立体の絵 ---- */
    function P(r, a, lift) { return view.project([r * Math.cos(a), r * Math.sin(a), (M.V(r, mu2()) + 0.1) * ZS + (lift || 0)]); }
    function mix(a, b, t) { return a.map(function (x, i) { return Math.round(U.lerp(x, b[i], t)); }); }
    function heat(z) { var t = U.clamp((z + 0.25) / (TOP + 0.25), 0, 1); return t < 0.5 ? mix([92, 158, 184], [214, 232, 226], t * 2) : mix([214, 232, 226], [240, 203, 140], t * 2 - 1); }
    var area = [0, 0], taken = [];
    function surface(c, m, bs, small) {
      var R = M.rim(m, TOP), nr = 16, na = 48, items = [], i, j, v = M.vev(m);
      var g = []; for (i = 0; i <= nr; i++) { g.push([]); for (j = 0; j <= na; j++) g[i].push(P(R * i / nr, TAU * j / na)); }
      for (i = 0; i < nr; i++) for (j = 0; j < na; j++) (function (i, j) {
        var q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], r = R * (i + 0.5) / nr, a = TAU * (j + 0.5) / na;
        var ar = 0; for (var n = 0; n < 4; n++) { var s = q[n], e = q[(n + 1) % 4]; ar += s.x * e.y - e.x * s.y; }       /* 画面での向き：上の面が見えているか */
        var up = ar < 0, sl = M.dV(r, m) * ZS, lit = (1 - 0.45 * sl * Math.cos(a + 1.1)) / Math.sqrt(1 + sl * sl);     /* 斜め上からの光 */
        items.push({ depth: view.dir([r * Math.cos(a), r * Math.sin(a), (M.V(r, m) + 0.1) * ZS])[2], draw: function () {
          var col = heat(M.V(r, m)), f = U.clamp(0.8 + 0.22 * lit, 0.8, 1.04); col = col.map(function (x) { return Math.min(255, Math.round(x * f)); });
          c.beginPath(); q.forEach(function (p, n) { if (n) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.closePath();
          c.fillStyle = 'rgba(' + col.join(',') + ',' + (up ? 1 : 0.14) + ')'; c.fill();
          c.lineWidth = 0.7; c.strokeStyle = up ? 'rgba(60,90,105,.28)' : 'rgba(60,90,105,.13)'; c.stroke();
        } });
      })(i, j);
      bs.forEach(function (b) { var r = Math.hypot(b.x, b.y), a = Math.atan2(b.y, b.x); items.push({ depth: view.dir([b.x, b.y, (M.V(r, m) + 0.1) * ZS])[2] + 0.22, draw: function () { ball(c, P(r, a, 0.09), b.col, small ? 8 : 11); } }); });
      U.sortByDepth(items).forEach(function (q) { q.draw(); });
      bs.forEach(function (b) { trail(c, b); if (!v) ball(c, P(Math.hypot(b.x, b.y), Math.atan2(b.y, b.x), 0.09), b.col, small ? 8 : 11); });
      /* 谷底の輪と，前に落ち着いた所 */
      if (v) {
        c.save(); c.strokeStyle = CX; c.lineWidth = 1.6; c.setLineDash(U.dash.dashed); c.globalAlpha = 0.75; c.beginPath();
        for (j = 0; j <= 96; j++) { var p = P(v, TAU * j / 96, 0.01); if (j) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); } c.stroke(); c.restore();
        marks.forEach(function (a) { ring(c, P(v, a, 0.03), K.particle, small ? 6 : 8); });
        if (run && run[0].kind !== 'free') ring(c, P(v, run.from, 0.03), K.sub, small ? 6 : 8);
        bs.forEach(function (b) { ball(c, P(Math.hypot(b.x, b.y), Math.atan2(b.y, b.x), 0.09), b.col, small ? 8 : 11); });       /* 輪の上に重ねる */
      }
      axis(c, 0, R, v ? '*φ*_{1}（0°）' : '*φ*_{1}', small); axis(c, TAU / 4, R, '*φ*_{2}', small);
      if (v) sense(c, R, small);
      if (v && rest !== null && (!run || (run.length === 1 && k === 1))) hints(c, rest, v, R, small);
    }
    /* 軸の向き：曲面の外側，谷底と同じ高さに短い矢印で */
    function axis(c, a, R, name, small) {
      var z = (M.V(M.vev(mu2()), mu2()) + 0.1) * ZS, w = function (r) { return view.project([r * Math.cos(a), r * Math.sin(a), z]); };
      var p = w(R + 0.06), q = w(R + 0.42), dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), sz = small ? 12 : 14;
      if (d < 8) return;
      var ux = dx / d, uy = dy / d, hw = U.textWidth(c, name, sz) / 2 + 2, hh = sz * 0.75, aw = area[0], ah = area[1];
      /* 名札は矢印の延長上に置き，文字の枠を矢の先から 7 px 離す．絵の端に当たるときは矢印を短くし，それでも入らなければ矢印の横に置く */
      var arc = [], i; if (broken()) for (i = 0; i <= 30; i++) { var t0 = U.lerp(0.14, 1.02, i / 30), r0 = R + 0.24; arc.push(view.project([r0 * Math.cos(t0), r0 * Math.sin(t0), z])); }
      for (i = 0; i <= 8; i++) { var o = TAU / 4 - a, r1 = R + 0.06 + 0.045 * i; arc.push(view.project([r1 * Math.cos(o), r1 * Math.sin(o), z])); }
      var reach = Math.min((hw + 5) / Math.max(Math.abs(ux), 1e-6), (hh + 7) / Math.max(Math.abs(uy), 1e-6)), side = hw * Math.abs(uy) + hh * Math.abs(ux) + 6;
      var fits = function (x, y) { return x - hw >= 2 && x + hw <= aw - 2 && y - hh >= 2 && y + hh <= ah - 2 && !arc.some(function (t) { return Math.abs(t.x - x) < hw + 6 && Math.abs(t.y - y) < hh + 6; }); }, len = d, lx, ly, ok = false, n;
      for (n = 0; n < 8 && !ok; n++) { len = Math.max(d * (1 - 0.1 * n), Math.min(d, 14)); lx = p.x + ux * (len + reach); ly = p.y + uy * (len + reach); ok = fits(lx, ly); }
      for (n = 0; n < 96 && !ok; n++) { var sg = n % 2 ? -1 : 1, b = len + 6 - 6 * ((n >> 1) % 12); if (n && n % 24 === 0) side += 9; lx = p.x + ux * b - uy * side * sg; ly = p.y + uy * b + ux * side * sg; ok = fits(lx, ly); }
      U.arrow(c, p.x, p.y, p.x + ux * len, p.y + uy * len, { color: K.sub, width: 1.8, head: 9 });
      U.label(c, name, lx, ly, { size: sz, color: K.sub });
      taken.push([lx - hw, ly - hh, lx + hw, ly + hh]);
      for (n = 0; n <= 6; n++) taken.push([p.x + ux * len * n / 6, p.y + uy * len * n / 6, p.x + ux * len * n / 6, p.y + uy * len * n / 6]);
    }
    function sense(c, R, small) {
      var z = (M.V(M.vev(mu2()), mu2()) + 0.1) * ZS, w = function (a, r) { return view.project([r * Math.cos(a), r * Math.sin(a), z]); }, i, n = 24, a0 = 0.14, a1 = 1.02, p = [], r = R + 0.24;
      for (i = 0; i <= n; i++) p.push(w(U.lerp(a0, a1, i / n), r));
      c.save(); c.strokeStyle = K.rotation; c.lineWidth = small ? 2 : 2.6; c.beginPath(); p.slice(0, n - 1).forEach(function (q, j) { if (j) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }); c.stroke(); c.restore();
      [n / 2, n].forEach(function (j) { U.arrow(c, p[j - 2].x, p[j - 2].y, p[j].x, p[j].y, { color: K.rotation, width: small ? 2 : 2.6, head: small ? 9 : 12 }); });
      /* 「角度」：弧の先の続き．軸の名札や矢印に近すぎるときは，まわりのすいた所へずらす */
      var sz = small ? 11 : 13, hw = U.textWidth(c, '角度', sz, true) / 2 + 1, hh = sz * 0.75, t = w(1.24, r + 0.04), best = -1e9, at = t, k;
      p.forEach(function (q) { taken.push([q.x, q.y, q.x, q.y]); });
      for (k = 0; k < 61 && best < 4; k++) {
        var ring0 = Math.ceil(k / 12), th = k * TAU / 12, x = t.x + ring0 * 9 * Math.cos(th), y = t.y + ring0 * 7 * Math.sin(th), gap = Math.min(x - hw, area[0] - x - hw, y - hh, area[1] - y - hh) + 2;
        taken.forEach(function (b) { gap = Math.min(gap, Math.max(b[0] - x - hw, x - hw - b[2], b[1] - y - hh, y - hh - b[3])); });
        if (gap > best + 0.5) { best = gap; at = { x: x, y: y }; }
      }
      U.label(c, '角度', at.x, at.y, { size: sz, bold: true, color: K.rotation });
    }
    function ball(c, p, col, r) { var g = c.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.1, p.x, p.y, r); g.addColorStop(0, '#fff'); g.addColorStop(0.35, col); g.addColorStop(1, col); c.save(); c.setLineDash([]); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    function ring(c, p, col, r) { c.save(); c.lineWidth = 2; c.strokeStyle = col; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); c.stroke(); c.restore(); }
    function trail(c, b) {
      if (!b.b) return; var n = Math.floor(k * N); if (n < 2) return;
      c.save(); c.strokeStyle = b.col; c.lineWidth = 2.4; c.globalAlpha = 0.6; c.lineJoin = 'round'; c.beginPath();
      for (var i = 0; i <= n; i += 2) { var p = b.b.path[i], q = P(Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]), 0.02); if (i) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.stroke(); c.restore();
    }
    /* 落ち着いたボールのまわりの 2 つの向き */
    function curve(c, pts, col) { var n = pts.length, e = pts[n - 1], d = pts[n - 3]; c.save(); c.strokeStyle = col; c.lineWidth = 3.5; c.beginPath(); pts.slice(0, n - 2).forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.stroke(); c.restore(); U.arrow(c, d.x, d.y, e.x, e.y, { color: col, width: 3.5, head: 11 }); }
    function hints(c, a, v, R, small) {
      [1, -1].forEach(function (s) {
        var A = [], B = [], i; for (i = 0; i <= 10; i++) { A.push(P(v, a + s * (0.24 + 0.05 * i), 0.03)); B.push(P(s > 0 ? U.lerp(v + 0.2 * v, v + 0.85 * (R - v), i / 10) : U.lerp(0.8 * v, 0.42 * v, i / 10), a, 0.03)); }
        curve(c, A, CX); curve(c, B, CE);
      });
      var t = P(v, a + 0.95, 0.03), e = P(v + 0.85 * (R - v), a, 0.03), o = { size: small ? 13 : 16, bold: true }; U.label(c, '*ξ*', t.x, t.y, Object.assign({ color: CX }, o)); U.label(c, '*η*', e.x + 12, e.y - 6, Object.assign({ color: CE }, o));
    }

    /* ---- 断面の絵 ---- */
    function panel(c, b, which, m, bs, small) {
      var v = M.vev(m), R = 1.62, col = which ? CE : CX, top = b[1] + (small ? 36 : 44), bot = b[3] - (small ? 24 : 30), xm = (b[0] + b[2]) / 2, hw = (b[2] - b[0]) / 2 - 12;
      function X(x) { return xm + hw * x; } function Y(z) { return bot - (bot - top) * (z + 0.27) / (TOP + 0.27); }
      c.save(); c.fillStyle = '#fbfcfc'; c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); c.fill(); c.stroke(); c.restore();
      var t1 = m > 0 ? (which ? '谷を登る向き *η*' : '谷に沿う向き *ξ*') : (which ? '*φ*_{1} の向き' : '*φ*_{2} の向き');
      U.label(c, t1 + (small ? '' : m > 0 ? ' の断面' : 'の断面'), b[0] + 8, b[1] + 13, { size: small ? 12 : 14, align: 'left', bold: true, color: col, halo: false });
      var bl = bs.filter(function (q) { return q.kind === 'free' || q.kind === (which ? 'climb' : 'along'); })[0], flat = m > 0 && !which, x, z, ghost = null;
      var r = bl ? Math.hypot(bl.x, bl.y) : 0;
      if (flat) {
        z = bl && bl.kind === 'free' ? M.V(r, m) : M.V(rest === null ? 0 : v, m); x = 0;
        if (bl && bl.kind === 'along') { x = wound(bl.b) / Math.PI; ghost = [0, M.V(v, m)]; }
      } else if (m > 0) {
        x = bl ? r : (rest === null ? 0 : v); z = M.V(x, m); x /= R; if (bl && bl.kind === 'climb') ghost = [v / R, M.V(v, m)];
      } else { x = bl ? (bl.kind === 'free' ? (which ? bl.x : bl.y) : which ? bl.x : bl.y) : 0; z = M.V(x, m); x /= R; if (bl && bl.kind !== 'free') ghost = [0, 0]; }
      c.save(); c.strokeStyle = col; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath();
      if (flat) { c.moveTo(X(-1), Y(z)); c.lineTo(X(1), Y(z)); }
      else { var rm = M.rim(m, TOP); for (var i = 0; i <= 80; i++) { var q = -rm + 2 * rm * i / 80; if (i) c.lineTo(X(q / R), Y(M.V(q, m))); else c.moveTo(X(q / R), Y(M.V(q, m))); } }
      c.stroke(); c.restore();
      var hill = rest === null || (bl && bl.kind === 'free' && r < v / Math.sqrt(3));      /* 曲面が上に凸の所（山の側） */
      var br = small ? 6 : 8, off = br + 2;
      if (ghost) ring(c, { x: X(ghost[0]), y: Y(ghost[1]) - off }, K.sub, br - 1);
      ball(c, { x: X(U.clamp(x, -1, 1)), y: Y(z) - off }, bl ? bl.col : K.particle, br);
      U.label(c, flat ? (hill ? 'どの角度でも同じ高さ' : '平ら：戻す力がない') : m > 0 ? (hill ? '山の上：止まれない' : '坂：押し戻す力がある') : m === 0 ? '底が平ら：戻す力が弱い' : '坂：押し戻す力がある', xm, b[3] - (small ? 11 : 14), { size: small ? 11 : 12.5, color: K.ink, halo: false });
    }
    function wound(b) { var n = Math.floor(k * N), a = b.angle, i, t; for (i = 0; i <= n; i += 4) { t = Math.atan2(b.path[i][1], b.path[i][0]); while (t - a > Math.PI) t -= TAU; while (t - a < -Math.PI) t += TAU; a = t; } return a - b.angle; }

    /* ---- 操作 ---- */
    S.main('▶ ボールを放す', function () { release(); });
    function relabel() { btnA.label(broken() ? '谷に沿って押す' : '<i>φ</i><sub>2</sub> の向きに押す'); btnB.label(broken() ? '谷を登る向きに押す' : '<i>φ</i><sub>1</sub> の向きに押す'); }
    S.slider({ id: 'mu2', label: '曲面の形を決める <i>μ</i><sup>2</sup>', min: -0.5, max: 1, step: 0.1, value: 1,
      format: function (v) { v = Math.round(10 * v) / 10 || 0; return U.mn(v.toFixed(1)) + (v > 0 ? '（ワインボトルの底）' : '（谷は中央に 1 つ）'); },
      onChange: function () { run = null; marks = []; if (!broken()) rest = null; relabel(); } });
    btnA = S.button('谷に沿って押す', function () { shake(['along']); });
    btnB = S.button('谷を登る向きに押す', function () { shake(['climb']); });
    function endAngle(b) { return Math.atan2(b.path[N][1], b.path[N][0]); }
    S.readout(function () {
      var m = M.masses(mu2()), b = broken(), f = function (x) { return U.fmt(x, 2); };
      var place = !b ? '中央（1 か所だけ）' : rest === null ? 'まだ山の上' : S.running() ? '…' : run && run.length === 2 ? '緑 ' + deg(rest) + '°，赤 ' + deg(endAngle(run[0])) + '°' : '角度 ' + deg(rest) + '° の谷底';
      return [{ label: 'ボールのいる所', value: place, note: !b ? '真空の値 <i>v</i> = 0' : (run && run[0].kind === 'free' && !S.running() ? '曲面は対称なまま，ボールは 1 つの向きを選びました．' : '') + '谷底の半径（真空の値）<i>v</i> = ' + f(M.vev(mu2())) },
        { label: b ? '谷に沿う揺れの質量 <i>m<sub>ξ</sub></i>' : '<i>φ</i><sub>2</sub> の向きの揺れの質量', value: f(m.along), note: b ? '戻す力がない（南部–Goldstone モード）' : '2 つの向きは区別がない' },
        { label: b ? '谷を登る揺れの質量 <i>m<sub>η</sub></i>' : '<i>φ</i><sub>1</sub> の向きの揺れの質量', value: f(m.climb), note: b ? '坂が押し戻す（Higgs モード）' : '2 つの向きは区別がない' }];
    });
    S.reset(function () { seed = 3; rest = null; marks = []; run = null; k = 1; relabel(); });
    function setup(m) { S.controls.mu2.set(m); relabel(); marks = []; run = null; rest = null; }
    S.tries([
      { label: '3 回続けて放すと？', look: '毎回，山の真上のほとんど同じ所から放します．落ち着く場所を見比べます．',
        run: function (done) {
          setup(1); var as = [6, 9, 48].map(function (s) { return U.rng(s)() * TAU; }), ds = as.map(drop); rest = as[2]; release.last = as;
          S.anim(8400, function (t) { var i = Math.min(2, Math.floor(3 * t)); run = [ds[i]]; k = t === 1 ? 1 : Math.min(1, (3 * t - i) * 1.12); marks = as.slice(0, i); }, done);
        },
        learned: function () { return '落ち着いた角度は ' + release.last.map(function (a) { return deg(a) + '°'; }).join('，') + ' と，ばらばらでした．曲面はどの向きにも同じ形（法則は対称なまま）なのに，ボールは 1 つの向きを選びます（状態は対称でない）．これが対称性の自発的破れです．'; } },
      { label: '同じ強さで，2 つの向きに押すと？', look: '赤は谷に沿う向き，緑は谷を登る向きです．灰色の輪（元の場所）に戻るのはどちらでしょうか．',
        run: function (done) { setup(1); view.home(); rest = 5.6; shake(['along', 'climb'], done); },
        learned: '緑は坂に押し戻されて何度も揺れ，元の場所に戻りました．質量をもつ Higgs モードです．赤は戻す力がないので，押されたぶんだけ進み，元の場所へ戻りません．質量 0 の南部–Goldstone モードです（やがて止まるのは，見やすくするために足した弱い摩擦のためです）．' },
      { label: '谷が 1 つだけなら？', look: '<i>μ</i><sup>2</sup> を負にして，同じように 2 つの向きに押します．揺れ方の違いを探します．',
        run: function (done) { setup(-0.5); view.home(); shake(['along', 'climb'], done); },
        learned: '2 つの向きは同じ速さで揺れ，どちらも中央に戻りました．谷がワインボトルの底の形に変わって初めて，「質量 0」と「質量あり」の 2 種類に分かれます．' }
    ]);
  }

  /* =================================================================
     場面 2：粒子の質量は，何で決まる？
     ================================================================= */
  function setupMass(S) {
    var CT = K.weak, CW = '#0e6b7b', CL = '#b9770e';
    function v() { return S.get('v'); }
    function log() { return S.get('scale') === 'log'; }

    S.canvas({
      aspect: 0.56, narrow: 1.08, maxHeight: 460,
      label: function () { return '横軸が Higgs 場との結合の強さ，縦軸が質量のグラフ．真空の値は ' + Math.round(v()) + ' GeV，W の質量は ' + Math.round(M.mass(M.get('W').k, v())) + ' GeV．右の絵は弱い力の届く距離と，鉛の磁場の侵入長'; },
      draw: function (c, W, H) {
        var small = W < 600, gw = small ? W : W * 0.6, gh = small ? H - 118 : H;
        graph(c, [small ? 38 : 50, 26, gw - 12, gh - 40], small);
        var x0 = small ? 8 : gw + 14, x1 = W - 8;
        if (small) { var w = (W - 26) / 2; strip(c, [8, H - 112, 8 + w, H - 4], 0, true); strip(c, [18 + w, H - 112, 18 + 2 * w, H - 4], 1, true); }
        else { var h = (H - 26) / 2; strip(c, [x0, 8, x1, 8 + h], 0, false); strip(c, [x0, 18 + h, x1, 18 + 2 * h], 1, false); }
      }
    });
    function graph(c, box, small) {
      var L = log(), V = v(), ax = U.axes(c, L ? { box: box, xlog: true, ylog: true, x: [1e-6, 1], y: [1e-4, 1e3], xlabel: 'Higgs 場との結合の強さ（質量 ÷ *v*）', ylabel: '質量（GeV）', yticks: [1e-4, 1e-3, 1e-2, 1e-1, 1, 10, 100, 1e3], xticks: [1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1] }
        : { box: box, x: [0, 0.8], y: [0, 220], xlabel: 'Higgs 場との結合の強さ（質量 ÷ *v*）', ylabel: '質量（GeV）', yticks: [0, 50, 100, 150, 200], xticks: [0, 0.2, 0.4, 0.6, 0.8] });
      var lo = 1e-4, xs = [], i; for (i = 0; i <= 60; i++) xs.push(L ? Math.pow(10, -6 + i / 10) : 0.8 * i / 60);
      function curve(q) { return xs.map(function (x) { var m = M.mass(x, q); return L && m < lo ? null : m; }); }
      if (Math.round(V) !== 246) ax.line(xs, curve(M.V0), { color: K.ghost, width: 1.8, dash: U.dash.dashed });
      ax.line(xs, curve(V), { color: K.accent, width: 2.2 });
      var bw = small ? 9 : 14;
      function stem(kk, col, open) {
        var m = M.mass(kk, V), x = ax.X(kk), base = box[3];
        if (Math.round(V) !== 246) { var yg = ax.Y(M.mass(kk, M.V0)); c.save(); c.strokeStyle = K.ghost; c.lineWidth = 2; c.beginPath(); c.moveTo(x - bw / 2, yg); c.lineTo(x + bw / 2, yg); c.stroke(); c.restore(); }
        if (L && m <= lo) return null; var y = ax.Y(m);
        c.save(); c.globalAlpha = 0.85; c.fillStyle = open ? '#fff' : col; c.fillRect(x - bw / 2, y, bw, base - y); c.lineWidth = 1.8; c.strokeStyle = col; if (open) { c.setLineDash([4, 3]); c.strokeRect(x - bw / 2, y, bw, base - y); } c.restore();
        ax.point(kk, m, { color: col, open: open, r: small ? 4 : 5 }); return [x, y];
      }
      var fs = small ? 11 : 13, tiny = box[2] - box[0] < 245;
      var tops = {}; M.LIST.forEach(function (p) { if (L || p.k > 0.05) tops[p.id] = stem(p.k, p.kind === 'g' ? K.boson : p.kind === 'h' ? CW : K.quark); });
      var kt = S.get('k'), near = kt < 0.17, t = L && kt === 0 ? null : stem(kt, CT, true), o = { size: fs, bold: true, color: CT };
      if (t && L) { if (small) { /* 幅が狭いときは名札を省く（点線の輪郭が目印） */ } else if (kt < 0.25) U.label(c, 'ためし', t[0] - 8, t[1] - 5, Object.assign({ align: 'right' }, o)); else U.label(c, 'ためし →', ax.X(0.27) - 4, (t[1] + box[3]) / 2, Object.assign({ align: 'right' }, o)); }
      else if (t && near && V >= (small ? 180 : 72)) { var yy = box[3] - (small ? 14 : 17); U.label(c, small ? 'ためし' : 'ためしの', t[0] + bw / 2 + 5, yy - (small ? 6 : 8), Object.assign({ align: 'left' }, o)); U.label(c, (small ? '' : '粒子 ') + Math.round(M.mass(kt, V)), t[0] + bw / 2 + 5, yy + (small ? 7 : 8), Object.assign({ align: 'left' }, o)); }
      else if (t && near) { var yl = Math.max(t[1] - (small ? 48 : 62), box[1] + 52); if (t[1] - yl > 20) { c.save(); c.strokeStyle = CT; c.lineWidth = 1.2; c.beginPath(); c.moveTo(t[0], yl + 8); c.lineTo(t[0], t[1] - 7); c.stroke(); c.restore(); } var tx = (small ? 'ためし ' : 'ためしの粒子 ') + Math.round(M.mass(kt, V)); U.label(c, tx, Math.max(box[0] + 8, t[0] + 6 - U.textWidth(c, tx, fs, true)), yl, Object.assign({ align: 'left' }, o)); }
      var names = []; M.LIST.forEach(function (p) {
        var q = tops[p.id], dx = -7, dy = -8; if (!q) return;
        if (p.id === 'Z') dy = small ? -17 : -20; if (p.id === 'W') dy = small ? -4 : -5; if (V < 30 && p.kind === 'g') dy = p.id === 'W' ? -12 : -27;
        if (p.id === 'H') { dx = 10; dy = small ? -12 : -16; }
        if (small && !L && p.id === 't' && V < 150) { dx = -2; dy = tiny ? -23 : -18; } else if (tiny && !L && p.id === 't') dx = -5;      /* 狭い幅で v が小さいとき，Higgs の名札の上へ */
        var name = p.id === 'H' ? 'Higgs' : p.name, al = 'right';
        if (L) { if (p.id === 'W' || p.id === 'H') return; if (p.id === 'Z') { name = 'W・Z・Higgs'; dx = small ? -14 : 4; dy = small ? -5 : -20; } if (p.id === 't') { dx = 8; dy = small ? -16 : -30; } if (p.id === 'tau') dy = -3; if (p.id === 'b') { dx = 4; dy = -15; } if (p.id === 'e') { al = 'left'; dx = -8; dy = small ? -18 : -22; } }
        var tn = L ? name : name + ' ' + Math.round(M.mass(p.k, V)); names.push({ id: p.id, q: q, txt: tn, x: q[0] + dx, y: Math.max(q[1] + dy, box[1] + 6), al: al, w: U.textWidth(c, tn, fs, true), color: p.kind === 'g' ? '#8a5a00' : p.kind === 'h' ? CW : K.quark });
      });
      var r1 = tiny ? ['電子・ミュー・', 'タウ・ボトム'] : [small ? '電子・ミュー・タウ・ボトム' : '電子・ミュー粒子・タウ粒子・ボトム'], r2 = tiny ? '光子・グルーオン：0' : '光子・グルーオン（質量 0）', rs = tiny ? 10.5 : small ? 11 : 12.5, rx = box[0] + (tiny ? 3 : 10), ry = tiny ? [6, 17, 29] : small ? [8, 20] : [16, 35];
      if (!L && t && !near) {
        var tt = (small ? 'ためし ' : 'ためしの粒子 ') + Math.round(M.mass(kt, V)), at = arrange(names, t, U.textWidth(c, tt, fs, true), fs, box, (tiny ? [r2].concat(r1) : r1.concat(r2)).map(function (a, n) { return [rx, box[1] + ry[n] - 7, rx + U.textWidth(c, a, rs, true), box[1] + ry[n] + 7]; }), small);
        if (at) { c.save(); c.strokeStyle = CT; c.lineWidth = 1.2; c.beginPath(); c.moveTo(at.a[0], at.a[1]); c.lineTo(at.b[0], at.b[1]); c.stroke(); c.restore(); U.label(c, tt, at.x, at.y, Object.assign({ align: 'left' }, o)); }
        else {                                       /* 上に置けないときは，自分の点線の棒の根元に重ねる（となりの棒との間） */
          var xs2 = [box[0]].concat(names.map(function (n) { return n.q[0]; })), lo2 = Math.max.apply(null, xs2.filter(function (q) { return q < t[0]; })), hi2 = Math.min.apply(null, xs2.filter(function (q) { return q > t[0]; }).concat(box[2])), hw = U.textWidth(c, 'ためし', fs, true) / 2 + bw / 2 + 1, cx = hi2 - lo2 < 2 * hw ? (lo2 + hi2) / 2 : U.clamp(t[0], lo2 + hw, hi2 - hw);
          U.label(c, 'ためし', cx, box[3] - 21, o); U.label(c, String(Math.round(M.mass(kt, V))), cx, box[3] - 8, o);
        }
      }
      names.forEach(function (n) { U.label(c, n.txt, n.x, n.y, { size: fs, align: n.al, bold: true, color: n.color }); });
      if (!L) {                                        /* 軽い粒子は原点の近くに集まる */
        var px = ax.X(0.008), py = ax.Y(0); ax.point(0, 0, { color: K.sub, open: true, r: 4 }); 
        r1.forEach(function (a, n) { U.label(c, a, rx, box[1] + ry[tiny ? n + 1 : n], { size: rs, align: 'left', color: K.quark, bold: true }); });
        U.label(c, r2, rx, box[1] + ry[tiny ? 0 : 1], { size: rs, align: 'left', color: K.sub });
        U.arrow(c, box[0] + 16, box[1] + (small ? 38 : 48), px + 5, py - 14, { color: K.sub, width: 1.3, head: 8, dash: U.dash.dotted });
        /* 傾きの三角：横に 0.1 進むと，縦に v の 0.1 倍だけ上がる */
        var g = M.reading(false, V), x0 = ax.X(0.55), x1 = ax.X(0.55 + g.run), y0 = ax.Y(M.mass(0.55, V)), y1 = ax.Y(M.mass(0.55 + g.run, V));
        if (kt < 0.5 && box[3] - y0 > 36) {
          c.save(); c.strokeStyle = K.accent; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1, y1); c.stroke(); c.restore();
          U.label(c, '横 0.1 で', (x0 + x1) / 2, y0 + 11, { size: 11, color: K.accent }); U.label(c, '縦 ' + Math.round(g.rise), (x0 + x1) / 2, y0 + 25, { size: 11, color: K.accent });
        }
      } else {
        if (tiny) ['光子・グルーオンは', '質量 0（この目盛り', 'には描けない）'].forEach(function (a, n) { U.label(c, a, box[0] + 4, box[1] + 8 + 12 * n, { size: 10.5, align: 'left', color: K.sub }); });
        else {
        U.label(c, small ? '光子・グルーオンは質量 0' : '光子・グルーオンは質量 0：この目盛りには描けない', box[0] + 8, box[1] + (small ? 11 : 9), { size: small ? 11 : 12, align: 'left', color: K.sub });
        if (small) U.label(c, '（この目盛りには描けない）', box[0] + 2, box[1] + 25, { size: 11, align: 'left', color: K.sub });
        }
        var hv = M.reading(true, V).value; if (hv > lo) U.arrow(c, box[2] + 5, box[3], box[2] + 5, ax.Y(hv), { color: K.accent, width: 2, head: 9 });      /* 結合 1 の所の高さ */
      }
      if (L && V < 1) U.label(c, 'どの粒子も質量 0（この目盛りの下）', (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, { size: small ? 12 : 14, bold: true, color: K.accent });
      var rd = M.reading(L, V); U.label(c, (L ? (small ? '右端の直線の高さ = ' : '直線の高さ（結合 1 の所）= 真空の値 ') : '直線の傾き = 真空の値 ') + '*v* = ' + Math.round(rd.value) + ' GeV', box[2] + (small ? 6 : 0), box[1] - 13, { size: small ? 11 : 12.5, align: 'right', color: K.accent, bold: true });
    }
    /* ためしの粒子の名札の置き場所：直線より上で，ほかの名札・点・原点への矢印から離れ，点まで引き出し線を引ける所を探す．入らないときだけ，ほかの名札を少しずらす */
    function arrange(names, t, w, fs, box, rows, small) {
      var h = fs * 0.6, sl = (box[3] - t[1]) / (t[0] - box[0]), e = small ? 7 : 9, best = null, pos = [], x, y;
      function by(id) { return names.filter(function (n) { return n.id === id; })[0]; }
      function line(q) { return box[3] - (q - box[0]) * sl; }
      function gap(q, b) { return Math.hypot(Math.max(b[0] - q[0], 0, q[0] - b[2]), Math.max(b[1] - q[1], 0, q[1] - b[3])); }
      function left(id) { return Math.min(0, t[0] - 7 - by(id).x); }
      function hit(a, b, m) { return a[0] < b[2] + m && b[0] < a[2] + m && a[1] < b[3] + 1 && b[1] < a[3] + 1; }
      function clear(p, b, m) { return !hit(p.r, b, 5) && p.s.every(function (q) { return gap(q, b) >= m; }); }
      for (x = box[0] + (w < 50 && box[2] - box[0] < 260 ? 46 : small ? 54 : 62); x < t[0] + 24; x += 4) for (y = box[1] + h + 1; y < t[1] - h - 8; y += 3) {
        if (y + h + 4 > line(x + w) || x + w > box[2]) continue;
        var a = [U.clamp(t[0], x - 3, x + w + 3), y + h + 1], d; if (a[0] !== t[0]) a[1] = U.clamp(t[1], y, y + h + 1); d = Math.hypot(t[0] - a[0], t[1] - a[1]); if (d < e + 7) continue;
        var b = [t[0] + (a[0] - t[0]) * e / d, t[1] + (a[1] - t[1]) * e / d], p = { x: x, y: y, a: a, b: b, d: d, r: [x, y - h, x + w, y + h], s: [] }, i; for (i = 0; i <= 16; i++) p.s.push([a[0] + (b[0] - a[0]) * i / 16, a[1] + (b[1] - a[1]) * i / 16]);
        if (rows.every(function (r) { return clear(p, r, 3); }) && names.every(function (n) { return Math.abs(n.q[0] - t[0]) < 9 || clear(p, [n.q[0] - 4, n.q[1] - 4, n.q[0] + 4, n.q[1] + 4], 3); })) pos.push(p);
      }
      pos.sort(function (m, n) { return m.d - n.d; });
      var zr = 12 + by('Z').w, hr = Math.max(0, t[0] + 8 - by('H').x + by('H').w), ch = { W: [[0, 0], [left('W'), 0]], Z: [[0, 0], [0, -6], [left('Z'), 0], [left('Z'), -6], [zr, 0], [zr, -6]], H: [[0, 0], [0, -6], [0, -12], [8, 0], [12, -6], [18, -10], [-17, 6], [left('H'), 0], [left('H'), 6], [hr, -4], [hr, -10], [0, -24]], t: [[0, 0], [0, -6], [0, -12], [4, -20]] };
      ch.W.forEach(function (sw, iw) { ch.Z.forEach(function (sz, iz) { ch.H.forEach(function (sh, ih) { ch.t.forEach(function (st, it) {
        var cost = 12 * (iw + iz + ih + it) + 2 * (Math.max(0, -16 - sw[0]) + Math.max(0, -16 - sz[0])); if (best && cost >= best.cost) return;
        var sf = { W: sw, Z: sz, H: sh, t: st }, rc = names.map(function (n) { var q = n.x + sf[n.id][0], yy = Math.max(n.y + sf[n.id][1], box[1] + 6); return [q - n.w, yy - h, q, yy + h]; }), k, m;
        for (k = 0; k < rc.length; k++) { if (gap(t, rc[k]) < 7 || (sf[names[k].id][0] > 0 && rc[k][3] + 2 > line(rc[k][2]))) return; for (m = 0; m < k; m++) if (hit(rc[k], rc[m], 3)) return; if (cost) for (m = 0; m < rows.length; m++) if (hit(rc[k], rows[m], 6)) return; }
        for (k = 0; k < pos.length && (!best || cost + pos[k].d < best.cost); k++) if (rc.every(function (r) { return clear(pos[k], r, 2.5); })) { best = { cost: cost + pos[k].d, p: pos[k], sf: sf }; return; }
      }); }); }); });
      if (!best) return null;
      names.forEach(function (n) { n.x += best.sf[n.id][0]; n.y = Math.max(n.y + best.sf[n.id][1], box[1] + 6); });
      return best.p;
    }
    /* 強さが e^{−x/R} で弱まる絵．which 0：弱い力，1：鉛の中の磁場．横幅は v = 246 GeV のときの長さの 5 倍 */
    function strip(c, b, which, small) {
      var narrow = b[2] - b[0] < 135, V = v(), R0 = which ? M.LL_PB : M.reachW(M.V0), R = which ? M.reachPb(V) : M.reachW(V), full = 5 * R0, col = which ? K.axial : K.weak;
      var L = b[0] + (small ? 16 : 22), top = b[1] + (small ? 34 : 48), bot = b[3] - (small ? 20 : 30), w = b[2] - 8 - L, x, px;
      c.save(); c.fillStyle = '#fbfcfc'; c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); c.fill(); c.stroke(); c.restore();
      U.label(c, which ? (small ? '鉛に入る磁場' : '鉛（超伝導）に入る磁場') : '弱い力の届き方', b[0] + (narrow ? 5 : 8), b[1] + 13, { size: narrow ? 11 : small ? 12 : 14, align: 'left', bold: true, color: col, halo: false });
      c.save(); var gr = c.createLinearGradient(L, 0, L + w, 0); for (px = 0; px <= 20; px++) gr.addColorStop(px / 20, 'rgba(' + (which ? '26,79,138' : '85,60,139') + ',' + (0.5 * (R === Infinity ? 1 : M.decay(px / 20 * full / R))).toFixed(4) + ')'); c.fillStyle = gr; c.fillRect(L, top, w, bot - top);
      c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (px = 0; px <= w; px += 2) { x = px / w * full; var y = bot - (bot - top) * (R === Infinity ? 1 : M.decay(x / R)); if (px) c.lineTo(L + px, y); else c.moveTo(L + px, y); } c.stroke();
      c.strokeStyle = K.sub; c.lineWidth = 1.2; c.beginPath(); c.moveTo(L, bot); c.lineTo(L + w, bot); c.stroke();
      if (which) { c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(b[0] + 4, top, L - b[0] - 4, bot - top); c.globalAlpha = 1; } else { c.fillStyle = col; c.beginPath(); c.arc(L - 7, (top + bot) / 2, small ? 5 : 7, 0, 7); c.fill(); }
      c.restore();
      var rx = R === Infinity ? 9e9 : L + w * R / full, u = which ? ' nm' : ' fm', s = R === Infinity ? 'どこまでも届く' : U.fmt(R, 2) + u;
      if (rx < L + w) { c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.6; c.setLineDash(U.dash.dashed); c.beginPath(); c.moveTo(rx, top - 4); c.lineTo(rx, bot); c.stroke(); c.restore(); U.arrow(c, L, top - 5, rx, top - 5, { color: K.ink, width: 1.6, head: 7 }); }
      var ls = { size: small ? 11.5 : 13, bold: true, color: K.ink, box: b }, need = small ? 62 : 74;
      if (rx < L + w && rx + need < b[2]) U.label(c, s, rx + 6, top - 6, Object.assign({ align: 'left' }, ls));
      else if (rx < L + w) U.label(c, s, (L + rx) / 2, top - 6, ls);
      else U.label(c, R === Infinity ? s : s + '（図の外）', L + w / 2 + (narrow ? 5 : 0), (top + bot) / 2 + (small ? 4 : 8), ls);
      U.label(c, which ? (small ? '外 → 表面からの深さ' : '左の帯が外．右へ行くほど深い所') : (small ? '粒子からの距離 →' : '左の丸が W を出す粒子．右へ行くほど遠い'), (L + b[2]) / 2 - (small ? 6 : 10), b[3] - (small ? 9 : 14), { size: small ? 11 : 12, color: K.sub, halo: false });
    }
    S.caption('<i>v</i> を変えるのは仮想の実験です（変えると，現実の直線が灰色の破線で残ります）．フェルミオンの横軸の値は，表13.3 の湯川結合 <i>y<sub>f</sub></i> の 1/√2 倍です．点線の輪郭が「ためしの粒子」．右の 2 つは模式図で，鉛の Cooper 対の波の大きさも <i>v</i> と同じ割合で変えています．');

    S.main('▶ 真空の値を 0 から上げる', function () { sweep(0, 246); });
    function sweep(a, b, done) { S.anim(3000, function (t) { S.controls.v.set(t === 1 ? b : U.lerp(a, b, t)); }, done, { ease: true }); }
    S.slider({ id: 'v', label: '真空の値（期待値）<i>v</i>', min: 0, max: 300, step: 1, value: 246, format: function (x) { return Math.round(x) + ' GeV' + (Math.round(x) === 246 ? '（現実の値）' : '（仮想）'); } });
    S.slider({ id: 'k', label: 'ためしの粒子の結合の強さ', min: 0, max: 0.6, step: 0.01, value: 0.15, format: function (x) { return x.toFixed(2); } });
    S.choice({ id: 'scale', label: '目盛り', value: 'lin', options: [{ value: 'lin', label: 'ふつうの目盛り', sub: '質量を棒の長さで比べる' }, { value: 'log', label: '10 倍ごとの目盛り', sub: '軽い粒子も見える' }] });
    S.readout(function () {
      var w = M.mass(M.get('W').k, v()), t = M.mass(S.get('k'), v()), r = M.reachW(v());
      return [{ label: 'W の質量', value: gev(w), note: '結合 0.33 × 真空の値' }, { label: 'ためしの粒子の質量', value: gev(t), note: '結合 ' + S.get('k').toFixed(2) + ' × 真空の値' },
        { label: '弱い力が届く距離', value: r === Infinity ? 'どこまでも' : '約 ' + U.html(U.fmt(r, 2)) + ' fm', note: 'W が重いほど短い' }];
    });
    function gev(x) { return x === 0 ? '0' : '約 ' + U.html(U.fmt(x, 2)) + ' GeV'; }
    S.reset(function () {});
    function cond(v0, k0, s) { S.controls.v.set(v0); S.controls.k.set(k0); S.controls.scale.set(s); }
    S.tries([
      { label: '真空の値を半分にすると？', look: '棒の長さと，右の 2 つの矢印の長さが，それぞれ何倍になるかを見ます．',
        run: function (done) { cond(246, 0.15, 'lin'); sweep(246, 123, done); },
        learned: function () { return '棒はどれも半分になり，W は約 ' + U.fmt(M.mass(M.get('W').k, 123), 2) + ' GeV になりました．反対に，弱い力の届く距離と磁場の侵入長は 2 倍にのびました．'; } },
      { label: '結合を 2 倍にすると？', look: '真空の値は 246 GeV のまま，ためしの粒子の結合だけを 0.15 から 0.30 にします．',
        run: function (done) { cond(246, 0.15, 'lin'); S.anim(2200, function (t) { S.controls.k.set(t === 1 ? 0.3 : U.lerp(0.15, 0.3, t)); }, done, { ease: true }); },
        learned: function () { return '質量も 2 倍（約 ' + U.fmt(M.mass(0.15, 246), 2) + ' → ' + U.fmt(M.mass(0.3, 246), 2) + ' GeV）になりました．質量は動かしにくさ（慣性）です．Higgs 場が，飛んでいる粒子にブレーキをかけるわけではありません．'; } },
      { label: '電子はなぜ軽い？', look: '目盛りを 10 倍ごとに変えて，真空の値を 0 から上げます．直線は傾きを変えずに上がります．電子とトップの横の位置を比べます．',
        run: function (done) { cond(0, 0.15, 'log'); sweep(1, 246, done); },
        learned: function () { return '真空の値はどの粒子にも共通です．電子が軽いのは結合がトップの約 ' + Math.round(M.get('t').k / M.get('e').k / 1e4) + ' 万分の 1 だからです．結合がなぜこの値なのかは，まだ分かっていません．'; } }
    ]);
  }

  EPPUI.boot({
    name: 'higgs', title: '対称性の自発的破れと質量', lead: 'ボールが谷のどこか 1 点に落ち着くことと，粒子が質量をもつことのつながりを，絵で確かめます．',
    links: [{ href: '../ch13_gauge_higgs.html#sec13-7', label: '本文 13.7 節' }, { href: '../ch13_gauge_higgs.html#sec13-8', label: '本文 13.8 節' }, { href: '../ch13_gauge_higgs.html#sec13-9', label: '本文 13.9 節' }],
    scenes: [
      { key: 'bottle', tab: 'ボールを放す', title: 'ボールはどこに落ち着く？', lead: '曲面の高さは，Higgs 場のエネルギーです．はじめ，ボール（場の値）は中央の山の上にあります．放すとどうなるでしょうか．', setup: setupBottle },
      { key: 'mass', tab: '質量を決める', title: '粒子の質量は，何で決まる？', lead: '棒の長さが粒子の質量です．真空にある Higgs 場の値を変えると，質量はどう変わるでしょうか．', setup: setupMass }
    ]
  });
})();
