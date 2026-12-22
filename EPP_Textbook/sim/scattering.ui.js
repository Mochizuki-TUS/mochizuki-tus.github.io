/* scattering.ui.js — 散乱で中を見る：場面の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_SCATTERING, K = U.color;
  var PLUS = '176,58,46', NAVY = '26,82,118';                 /* 正電荷の赤，電子の紺 */
  function line(c, pts, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.restore(); }
  function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function deg(t) { var d = t * M.DEG; return d < 0.1 ? '0.1° より小さい' : (d < 9.95 ? U.fmt(d, 2) : String(Math.round(d))) + '°'; }

  /* =================================================================
     場面 1：金箔に α 粒子を撃つ
     ================================================================= */
  function setupRutherford(S) {
    var seed = 22, shots = [], prog = 1, one = true;            /* prog：再生の進み．one：1 個の軌道を主役として描くか */
    var HALF = 170, T = 235, NT = 110, NB = 12, SHOW = 100, FLY = 0.3;
    function E() { return S.get('energy'); }
    function nucleus() { return S.get('model') === 'point'; }
    function make(n) {                                         /* 同じ種なら，ねらう所は模型・エネルギーによらず同じ */
      var r = U.rng(seed), e = E(), out = [], i;
      for (i = 0; i < n; i++) {
        var b = M.aim(r()) * r.sign(), t = M.theta(Math.abs(b), e);
        out.push({ b: b, th: t, thin: M.thetaThomson(Math.abs(b), e), path: i < SHOW ? M.track(b, e, T, NT) : null });
      }
      return out;
    }
    function shotT(i) { return U.clamp((prog - (1 - FLY) * i / shots.length) / FLY, 0, 1); }
    function landed() { if (prog >= 1) return shots; return shots.filter(function (s, i) { return shotT(i) >= 1; }); }
    function count(list, key) { var c = [], i; for (i = 0; i < NB; i++) c.push(0); list.forEach(function (s) { c[Math.min(NB - 1, Math.floor(s[key] * M.DEG / (180 / NB)))]++; }); return c; }
    function back(key) { return landed().filter(function (s) { return s[key || (nucleus() ? 'th' : 'thin')] > Math.PI / 2; }).length; }
    function shoot(n, done, keep) { if (!keep) seed += 1; one = false; shots = make(n); prog = 0; S.anim(n > SHOW ? 5200 : 4200, function (t) { prog = t; }, done); }
    function remake() { if (shots.length) shots = make(shots.length); prog = 1; }

    S.canvas({
      aspect: 0.6, get narrow() { return window.innerWidth < 320 ? 1.45 : 1.27; }, maxHeight: 620,
      label: function () {
        var s = nucleus() ? '金の原子核（点のように小さい正電荷）' : '原子全体に広がった正電荷';
        return s + 'に左から α 粒子を撃つ絵．' + (shots.length ? landed().length + ' 個撃って，90° より大きく跳ね返ったのは ' + back() + ' 個' : 'ずれが ' + Math.round(S.get('b')) + ' fm の α 粒子は ' + deg(nucleus() ? M.theta(S.get('b'), E()) : M.thetaThomson(S.get('b'), E())) + ' 曲がる');
      },
      draw: function (c, W, H) {
        var small = W < 560;
        var top = small ? 66 : 84, bot = small ? top + (H - top) * 0.52 : H - 10, B = small ? [6, top + 24, W - 6, bot] : [8, top + 28, W * 0.52, bot];
        overview(c, B, W, top, small);
        scene(c, B, small);
        hist(c, small ? [40, bot + 34, W - 10, H - 37] : [W * 0.52 + 56, top + 48, W - 14, H - 48], small);
      }
    });

    /* 原子全体の小さな絵．ねらった範囲がどれだけ小さいかを示し，下の拡大図へつなぐ */
    function overview(c, B, W, top, small) {
      var nar = W < 340, tiny = W < 270, r = tiny ? 18 : nar ? 23 : small ? 29 : 36, x = B[0] + r + (tiny ? 5 : nar ? 7 : small ? 14 : 34), y = small ? 32 : 39, pt = nucleus(), tx = x + r + (nar ? 12 : small ? 20 : 40), fs = small ? 11 : 13, i;
      c.fillStyle = 'rgba(14,107,123,.10)'; c.beginPath(); c.moveTo(x - 3, y + 2); c.lineTo(B[0], B[1]); c.lineTo(B[2], B[1]); c.lineTo(x + 3, y + 2); c.closePath(); c.fill();
      c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = pt ? '#fff' : 'rgb(244,222,220)'; c.fill(); c.strokeStyle = K.faint; c.lineWidth = 1.4; c.setLineDash([4, 3]); c.stroke(); c.restore();
      for (i = -3; i <= 3; i++) if (i) U.arrow(c, x - r - (tiny ? 4 : nar ? 6 : small ? 9 : 18), y + i * r * 0.27, x + r + (tiny ? 5 : nar ? 6 : small ? 11 : 20), y + i * r * 0.27, { color: 'rgb(140,168,186)', width: 1.2, head: 6 });
      disc(c, x, y, 3, K.accent);
      if (small) {
        U.label(c, tiny ? '原子：半径 10 万 fm．ほぼ素通り' : W < 340 ? '原子（半径 10 万 fm）：ほとんど素通り' : '原子全体：半径 10 万 fm．ほとんどは素通り', tx, 13, { size: fs, align: 'left', bold: true });
        U.label(c, tiny ? '点：ねらう範囲．半径 100 fm' : '中心の点：ねらう範囲．半径 100 fm', tx, 31, { size: fs, align: 'left', color: K.accent, bold: true });
        U.label(c, W < 340 ? '（原子の 1000 分の 1．点は拡大）' : '（原子の 1000 分の 1．点は大きく描いた）', tx, 48, { size: 11, align: 'left', color: K.sub });
      } else {
        U.label(c, '原子全体（半径 10 万 fm）．α 粒子のほとんどは，核から離れた所をまっすぐ素通りする', tx, 17, { size: fs, align: 'left', bold: true });
        U.label(c, '中心の点が，この実験でねらう範囲（半径 100 fm）．下は，そこだけの拡大図', tx, 38, { size: fs, align: 'left', color: K.accent, bold: true });
        U.label(c, '本当の大きさは原子の 1000 分の 1 で，見えないほど小さい（点は大きく描いた）', tx, 58, { size: 11.5, align: 'left', color: K.sub });
      }
    }
    function scene(c, B, small) {
      var w = B[2] - B[0], h = B[3] - B[1], k = w / (2 * (small ? 190 : HALF)), ox = B[0] + w / 2, oy = B[1] + h / 2, pt = nucleus();
      var P = function (p) { return [ox + k * p[0], oy - k * p[1]]; }, fs = small ? 11 : 12.5;
      c.save(); c.beginPath(); c.rect(B[0], B[1], w, h); c.clip();
      c.fillStyle = pt ? '#f8fafb' : 'rgba(' + PLUS + ',.13)'; c.fillRect(B[0], B[1], w, h);
      if (!pt) for (var gx = 0; gx * 34 < w + 34; gx++) for (var gy = 0; gy * 34 < h + 34; gy++) U.label(c, '+', B[0] + 14 + gx * 34 + (gy % 2) * 17, B[1] + 14 + gy * 34, { size: 13, color: 'rgba(' + PLUS + ',.45)', halo: false, box: false });
      /* 撃った α 粒子の軌道と玉 */
      if (shots.length) shots.slice(0, SHOW).forEach(function (s, i) {
        var t = shotT(i); if (t <= 0) return;
        var bounce = pt && s.th > Math.PI / 2, path = pt ? s.path : straight(s.b), m = Math.max(1, Math.round(t * NT)), q = path.slice(0, m + 1).map(P);
        line(c, q, bounce ? (one ? 'rgba(200,71,29,.35)' : K.polar) : 'rgba(' + NAVY + ',' + (one ? 0.12 : 0.3) + ')', bounce ? (one ? 1.2 : 2.4) : 1.2);
        if (t < 1) disc(c, q[m][0], q[m][1], small ? 2.6 : 3.4, bounce ? K.polar : K.particle);
      });
      if (pt) {
        disc(c, ox, oy, M.R_AU * k, 'rgb(' + PLUS + ')');
        U.label(c, '+', ox, oy, { size: Math.max(11, M.R_AU * k * 1.7), color: '#fff', halo: false, bold: true });
      }
      if (one) single(c, B, P, k, pt, fs);
      c.restore();
      c.save(); c.strokeStyle = '#c9d2d6'; c.lineWidth = 1; c.strokeRect(B[0], B[1], w, h); c.restore();
      U.label(c, pt ? '核のまわりだけを拡大' : '同じ場所を，同じ倍率で', B[0] + 2, B[1] - 12, { size: small ? 12 : 13.5, bold: true, align: 'left', color: K.ink });
      if (pt) U.label(c, '金の原子核', ox + (small ? 8 : 12), oy + M.R_AU * k + 11, { size: fs, align: 'left', color: 'rgb(' + PLUS + ')', bold: true });
      else U.label(c, '正電荷がうすく一様に（原子全体に広がる）', ox, one && Math.abs(h / 2 - S.get('b') * k - 15) < 12 ? Math.min(oy + 31, B[3] - 36) : B[1] + 15, { size: fs, color: 'rgb(' + PLUS + ')', bold: true });
      c.fillStyle = 'rgba(255,255,255,.88)'; c.fillRect(B[0] + 3, B[3] - 28, small ? 82 : 100, 24); c.fillRect(B[2] - 18 - 50 * k, B[3] - 28, 50 * k + 14, 25);
      U.arrow(c, B[0] + 8, B[3] - 16, B[0] + (small ? 38 : 54), B[3] - 16, { color: K.particle, width: 2.4 });
      U.label(c, 'α 粒子', B[0] + (small ? 43 : 60), B[3] - 16, { size: fs, align: 'left', color: K.particle, bold: true });
      /* 縮尺 */
      var sx = B[2] - 12 - 50 * k, sy = B[3] - 8; line(c, [[sx, sy - 4], [sx, sy], [sx + 50 * k, sy], [sx + 50 * k, sy - 4]], K.sub, 1.5);
      U.label(c, '50 fm', sx + 25 * k, sy - 11, { size: 11, color: K.sub });
    }
    function straight(b) { var p = []; for (var i = 0; i <= NT; i++) p.push([-T + 2 * T * i / NT, b]); return p; }

    function head(c, s, i) {                                    /* 軌道の i 番目の点に矢じり */
      var j = i; while (j > 0 && Math.hypot(s[j][0] - s[i][0], s[j][1] - s[i][1]) < 20) j--;
      U.arrow(c, s[j][0], s[j][1], s[i][0], s[i][1], { color: K.particle, width: 3, head: 14 });
    }
    function single(c, B, P, k, pt, fs) {                      /* 1 個の軌道．ずれ b と曲がる角 θ を書きこむ */
      var b = S.get('b'), a = M.dist(E()) / 2, th = pt ? M.theta(b, E()) : 0, path = pt ? M.track(b, E(), T, 220) : straight(b), lab = U.labeler(c, B);
      var ax0 = P([-200, 0]), O = P([0, 0]), w0 = c._epp ? c._epp.W : 560;
      lab.block(O[0] - 14, O[1] - 14, O[0] + 90, O[1] + 34); lab.block(B[0], B[3] - 30, B[0] + 110, B[3]); lab.block(B[2] - 80, B[3] - 32, B[2], B[3]);
      line(c, [ax0, O], K.faint, 1.2, U.dash.dotted);
      if (pt) {                                                /* 曲がらなかったときの道（破線）と，出ていく向き．交わるのは (−a, b) */
        var q = P([-a, b]); line(c, [q, P([200, b])], K.sub, 1.4, U.dash.dashed); lab.block(q[0], q[1] - 3, B[2], q[1] + 3);
        var L = 400; line(c, [q, P([-a + L * Math.cos(th), b + L * Math.sin(th)])], 'rgba(' + NAVY + ',.45)', 1.2, U.dash.dashed);
        var r = 40 * k; if (th > 0.12) { c.save(); c.strokeStyle = K.accent; c.lineWidth = 2.2; c.beginPath(); c.arc(q[0], q[1], r, 0, -th, true); c.stroke(); c.restore(); }
        var m = Math.min(th / 2, 1.1), txt = '曲がる角 *θ* = ' + deg(th); if (th < 0.7) U.label(c, txt, b * k < 22 + M.R_AU * k ? Math.max(q[0] + 12, O[0] + M.R_AU * k + 7) : q[0] + 12, q[1] + 13, { size: fs + 0.5, bold: true, align: 'left', color: K.accent }); else lab.add(txt, q[0] + (r + 10) * Math.cos(m), q[1] - (r + 10) * Math.sin(m) - 2, { size: fs + 0.5, bold: true, align: 'left', color: K.accent });
      }
      if (pt) {                                                /* 核にいちばん近い所で受ける反発力（核から遠ざかる向き） */
        var f = (Math.PI + th) / 2, rc = M.closest(b, E()), F0 = P([rc * Math.cos(f), rc * Math.sin(f)]), F1 = [F0[0] + 32 * Math.cos(f), F0[1] - 32 * Math.sin(f)];
        /* 上の枠に近いときは，同じ向きのまま核の側から軌道へ向けて描く */
        var low = F1[1] < B[1] + 8; if (low) { var al = Math.min(32, (rc - M.R_AU) * k - 3); F1 = F0; F0 = [F1[0] - al * Math.cos(f), F1[1] + al * Math.sin(f)]; }
        lab.block(F0[0], F0[1], F1[0], F1[1]); if (b * k > 17) lab.block(P([-140, 0])[0] - 5, P([0, b])[1], P([-140, 0])[0] + 3, O[1]);
        if (low) lab.add('反発力', Math.min(F0[0], F1[0]) - 5, rc * k < 52 && th < 1 && F1[1] > B[1] + 20 ? F1[1] - 15 : F0[1] + 4, { size: fs, bold: true, align: 'right', color: K.good }); else lab.add('反発力', b < 4 ? q[0] - r - 5 : F1[0] - 4, b < 4 ? F1[1] - 14 : Math.max(F1[1] - 9, B[1] + 9), { size: fs, bold: true, align: b < 4 ? 'right' : 'right', color: K.good });
        /* 「金の原子核」の名札と高さが重なるときは，線の上か，名札の 1 行下へ移す */
        var ny = O[1] + M.R_AU * k + 11, wy = q[1] + (th < 0.7 ? 30 : 13); if (Math.abs(wy - ny) < 16) wy = th > 1.2 && k > 0.65 ? q[1] - 11 : Math.min(ny + 17, B[3] - 34);
        U.label(c, '曲がらないときの道', B[2] - 6, wy, { size: 11, align: 'right', color: K.sub });
      }
      var s = path.map(P), i0 = Math.floor(path.length * 0.24); line(c, s, K.particle, 3);
      head(c, s, i0);
      var end = path.length - 1; while (end > 4 && (s[end][0] > B[2] - 14 || s[end][0] < B[0] + 14 || s[end][1] < B[1] + 14 || s[end][1] > B[3] - 14)) end--;
      if (Math.hypot(s[end][0] - s[i0][0], s[end][1] - s[i0][1]) > 40 || th > 2) head(c, s, end);
      if (pt) U.arrow(c, F0[0], F0[1], F1[0], F1[1], { color: K.good, width: 3.6, head: 12 });
      if (b > 0.5) {
        var x = P([-140, 0])[0], y1 = P([0, b])[1], mid = (O[1] + y1) / 2, tall = b * k > 17;
        if (tall) { U.arrow(c, x, mid, x, y1 + 2, { color: K.polar, width: 1.8, head: 8 }); U.arrow(c, x, mid, x, O[1], { color: K.polar, width: 1.8, head: 8 }); } else line(c, [[x, O[1]], [x, y1]], K.polar, 2.4);
        lab.add('ずれ *b* = ' + Math.round(b) + ' fm', w0 >= 560 ? x + 6 : Math.min(x + 6, O[0] - 104), tall && w0 >= 560 ? mid + (low ? 14 : 0) : O[1] + 13, { size: fs, bold: true, align: 'left', color: K.polar });
      } else lab.add('真正面', P([-140, 0])[0], O[1] + 13, { size: fs, bold: true, align: 'left', color: K.polar });
    }

    function hist(c, A, small) {
      var N = shots.length || 100, pt = nucleus(), list = landed(), e = E(), edges = [], i, lo = 0.5;
      for (i = 0; i <= NB; i++) edges.push(i * 180 / NB);
      var ax = null, X = function (d) { return A[0] + (A[2] - A[0]) * d / 180; };
      c.fillStyle = 'rgba(200,71,29,.08)'; c.fillRect(X(90), A[1], A[2] - X(90), A[3] - A[1]);
      ax = U.axes(c, { box: A, x: [0, 180], y: [lo, N * (small ? 200 : 20)], ylog: true, xticks: [0, 45, 90, 135, 180], yticks: N > 200 ? [1, 10, 100, 1000, 10000] : [1, 10, 100, 1000], xlabel: '曲がった角 *θ*（度）', ylabel: small ? '数（目盛りは 10 倍ずつ）' : '出てきた α 粒子の数（目盛りは 10 倍ずつ）' });
      if (pt) {                                                /* ねらいの外：撃っていない角 */
        var tm = M.thetaMin(e) * M.DEG, xm = X(tm); c.save(); c.beginPath(); c.rect(A[0], A[1], xm - A[0], A[3] - A[1]); c.clip(); c.fillStyle = 'rgba(90,105,115,.13)'; c.fillRect(A[0], A[1], xm - A[0], A[3] - A[1]);
        c.strokeStyle = 'rgba(90,105,115,.30)'; c.lineWidth = 1; c.beginPath(); for (i = -300; i < 300; i += 8) { c.moveTo(A[0] + i, A[3]); c.lineTo(A[0] + i + 300, A[3] - 300); } c.stroke(); c.restore();
        if (small) U.label(c, xm + 125 > (X(90) + A[2]) / 2 - 52 ? '← ねらいの外' : '← ねらいの外（素通り）', xm + 3, A[1] + 9, { size: 11, align: 'left', bold: true, color: K.sub });
        else { U.label(c, '← ねらいの外', xm + 4, A[1] + 11, { size: 12, align: 'left', bold: true, color: K.sub }); U.label(c, '素通りする粒', xm + 18, A[1] + 27, { size: 12, align: 'left', bold: true, color: K.sub }); }
      }
      var bt = small ? '跳ね返り（90° 超）' : '跳ね返り（90° より大）', down = small && pt && xm + 7 + U.textWidth(c, '← ねらいの外', 11, true) > (X(90) + A[2]) / 2 - U.textWidth(c, bt, 11, true) / 2;
      U.label(c, bt, (X(90) + A[2]) / 2, A[1] + (down ? 25 : 11), { size: small ? 11 : 12, color: K.bad, bold: true });
      var up = function (n) { return n > 0 ? n : lo; }, now = count(list, pt ? 'th' : 'thin');
      if (shots.length) {
        var other = count(list, pt ? 'thin' : 'th'), st = [], sx = [];
        other.forEach(function (v, j) { sx.push(edges[j], edges[j + 1]); st.push(up(v), up(v)); });
        if (!pt) ax.line(sx, st, { color: K.faint, width: 1.6, dash: U.dash.dotted });
        ax.bars(edges, now.map(up), { color: K.particle, alpha: 0.75 });
        if (pt) {                                              /* Rutherford の式の予想 */
          var ey = [], ex = [], g; for (g = 3; g < 179; g += 1) { ex.push(g); ey.push(Math.max(lo / 2, M.perWidth(N, g / M.DEG, 15 / M.DEG, e))); }
          ax.line(ex, ey, { color: K.polar, width: 2, dash: U.dash.dashed });
          var rf = A[2] - A[0] < 215 ? 'Rutherford' : 'Rutherford の式', lw = small ? U.textWidth(c, rf, 11) : 0, lx = small ? A[2] + 4 - lw - 21 : X(90) + 4, ly = small ? A[1] - 13 : A[1] + 45;
          line(c, [[lx, ly], [lx + 17, ly]], K.polar, 2, U.dash.dashed);
          U.label(c, rf, lx + 21, ly, { size: small ? 11 : 12, align: 'left', color: K.polar });
        } else {
          U.label(c, '← 全部が左端の棒', X(90) + 4, A[1] + (small ? 25 : 34), { size: small ? 11 : 12, bold: true, align: 'left', color: K.particle });
          U.label(c, '点線：核が小さいとき', X(90) + 4, A[1] + (small ? 40 : 52), { size: 11, align: 'left', color: K.sub });
        }
        now.forEach(function (v, j) { if (v > 0) { var d = (edges[j] + edges[j + 1]) / 2; if (!small || v < 1000) U.label(c, String(v), ax.X(d), Math.max(ax.Y(pt ? Math.max(v, M.perWidth(N, Math.max(d, tm + 3) / M.DEG, 15 / M.DEG, e)) : v) - 9, A[1] + (d > 90 ? 26 : 8)), { size: 11, bold: true, color: j >= NB / 2 ? K.bad : K.particle }); } });   /* 個数は，式の線に消されないように最後に描く */
      } else U.label(c, '撃つと，ここに数がたまります', (A[0] + A[2]) / 2, down ? A[1] + 40 : (A[1] + A[3]) / 2, { size: small ? 12 : 13, color: K.sub });
      if (one) { var th = (pt ? M.theta(S.get('b'), e) : M.thetaThomson(S.get('b'), e)) * M.DEG, x = X(th); c.fillStyle = K.accent; c.beginPath(); c.moveTo(x, A[3] - 1); c.lineTo(x - 6, A[3] - 12); c.lineTo(x + 6, A[3] - 12); c.closePath(); c.fill(); }
    }

    function caption() {
      S.caption(S.controls.model && !nucleus() ? '<b>撃っているのは，原子の中心の近く（100 fm 以内）をねらった粒だけです．</b>正電荷が原子全体に広がっていると，どこを通ってもほぼまっすぐ素通りします（教育用の合成データ）．'
        : '<b>撃っているのは，核の近く（100 fm 以内）をねらった粒だけです．</b>原子全体に一様に撃つと，そこに 100 個入るまでに，約 1 億個が離れた所をほぼまっすぐ素通りします．<b style="color:' + K.polar + '">朱の線</b>は 90° より大きく跳ね返った粒（教育用の合成データ）．');
    }
    caption();
    S.main('▶ 100 個撃つ', function () { shoot(100); });
    S.choice({ id: 'model', label: '金の原子の中の正電荷', value: 'point', options: [
      { value: 'point', label: '小さな核に集中', sub: 'Rutherford の模型', icon: icon(1) }, { value: 'spread', label: '原子全体に広がる', sub: 'Thomson の模型', icon: icon(0) }], onChange: function () { remake(); caption(); } });
    function icon(p) { return U.svg.html(56, 34, function (g) { U.svg.el(g, 'circle', { cx: 28, cy: 17, r: 15, fill: p ? '#fff' : 'rgba(' + PLUS + ',.25)', stroke: '#8a95a0', 'stroke-dasharray': '3 2' }); if (p) U.svg.el(g, 'circle', { cx: 28, cy: 17, r: 2.6, fill: 'rgb(' + PLUS + ')' }); }); }
    S.slider({ id: 'b', label: '1 個だけ見る：中心からのずれ <i>b</i>（衝突径数）', min: 0, max: 80, step: 1, value: 20, format: function (v) { return Math.round(v) + ' fm'; }, onChange: function () { one = true; } });
    S.slider({ id: 'energy', label: 'α 粒子の運動エネルギー', min: 4, max: 20, step: 0.1, value: 7.7, format: function (v) { return U.fmt(v, 2) + ' MeV'; }, onChange: remake });
    S.readout(function () {
      var b = S.get('b'), e = E(), pt = nucleus(), n = landed().length;
      return [{ label: '90° より大きく跳ね返った数', value: n ? back() + ' 個' : '—', note: n ? (pt ? '核の近くへ' : '中心の近くへ') + '撃った ' + n + ' 個のうち' : 'まだ撃っていません' },
        { label: 'ずれ ' + Math.round(b) + ' fm のとき曲がる角', value: deg(pt ? M.theta(b, e) : M.thetaThomson(b, e)), note: pt ? 'ずれが小さいほど大きく曲がります' : 'まわりの正電荷が薄く，力が弱いためです' },
        pt ? { label: '真正面のとき核に近づける距離', value: Math.round(M.dist(e)) + ' fm', note: '金の原子核の半径は 7.0 fm' } : { label: '正電荷の球の半径（原子の大きさ）', value: '10 万 fm', note: '絵の幅は，原子の直径の 500 分の 1 もありません' }];
    });
    S.reset(function () { seed = 22; shots = []; prog = 1; one = true; caption(); });
    S.tries([
      { label: '正電荷が広がっていたら？', look: '同じ所をねらって 100 個撃ちます．跳ね返るものがあるかを見ます．',
        run: function (done) { S.controls.energy.set(7.7); S.controls.model.set('spread'); caption(); S.controls.b.set(20); seed = 23; shoot(100, done, true); },
        learned: function () { return '跳ね返りは ' + back() + ' 個でした．核が小さいときは，同じねらいで ' + back('th') + ' 個が跳ね返ります．跳ね返りがあることは，正電荷が小さな核に集まっている証拠です．'; } },
      { label: '真正面へ寄せていく', look: '中心からのずれを 80 fm から 0 まで減らします．曲がる角がどう変わるかを見ます．',
        run: function (done) { S.controls.energy.set(7.7); S.controls.model.set('point'); caption(); shots = []; one = true; S.anim(5000, function (t) { S.controls.b.set(Math.round(80 * (1 - t))); }, done, { ease: true }); },
        learned: function () { return 'ずれが 80 fm なら ' + deg(M.theta(80, 7.7)) + '，15 fm で約 90°，真正面なら 180° です．大きく曲がるのは，核のすぐ近くを通ったものだけです．'; } },
      { label: '2000 個撃つ', look: '軌道は 100 本だけ描き，数は全部かぞえます．棒と朱の破線（Rutherford の式）を比べます．',
        run: function (done) { S.controls.energy.set(7.7); S.controls.model.set('point'); caption(); S.controls.b.set(20); seed = 8; shoot(2000, done, true); },
        learned: function () { return '跳ね返ったのは 2000 個のうち ' + back() + ' 個です．角が大きいほど数は減りますが，急には 0 にならず，式の線に沿います．小さい角ほど多く，その先はねらいの外です．'; } }
    ]);
  }

  /* =================================================================
     場面 2：波長が短いほど，細かく見える
     ================================================================= */
  function setupForm(S) {
    var ghost = null, memo = {};                              /* ghost：動かす前のエネルギー */
    var NAME = { proton: '陽子', gold: '金の原子核', point: '点の粒子' }, HALF = { proton: 2.6, gold: 15, point: 2.6 }, TOP = { proton: 1000, gold: 200, point: 1000 };
    var RED = '176,58,46', LO = 1e-5;
    function E() { return S.get('energy'); }
    function tg() { return S.get('target'); }
    function profile(t, e) {                                   /* ぼかした像の明るさ（中心から外へ 49 点．中心ほど細かく）と，全体の濃さ */
      var key = t + Math.round(400 * Math.log10(e)); if (memo[key]) return memo[key];
      var h = HALF[t], s = Math.max(M.lambdabar(e), h / 90), R = h * 4, p = [], i, mx = M.blurred(t, h / 90, 0);
      for (i = 0; i <= 48; i++) p.push(Math.max(0, M.blurred(t, s, R * i * i / 2304)));
      return (memo[key] = { p: p.map(function (v) { return v / p[0]; }), amp: U.clamp(Math.pow(p[0] / mx, t === 'gold' ? 0.4 : 0.16), 0.1, 1), R: R });
    }
    function eText(e) { return e >= 999.5 ? U.fmt(e / 1000, 2) + ' GeV' : U.fmt(e, 2) + ' MeV'; }
    function pct(v) { return v > 0.995 ? '100 %' : v >= 0.01 ? U.fmt(100 * v, 2) + ' %' : v >= 0.001 ? U.fmt(100 * v, 1) + ' %' : '0.1 % 未満'; }
    function verdict() { if (tg() === 'point') return 'いつまでも点'; var s = M.strength(tg(), E(), Math.PI); return s > 0.9 ? '点と区別がつかない' : s > 0.1 ? '大きさがあると分かる' : '広がり方まで見える'; }

    S.canvas({
      aspect: 0.52, narrow: 1.3, maxHeight: 470,
      label: function () { return eText(E()) + ' の電子の波で' + NAME[tg()] + 'を見る絵．見分けられる大きさの目安は ' + U.fmt(M.lambdabar(E()), 2) + ' fm．90° に散る電子は点の粒子のときの ' + pct(M.strength(tg(), E(), Math.PI / 2)) + '．' + verdict(); },
      draw: function (c, W, H) {
        var small = W < 560, rh = small ? 74 : 80;
        picture(c, small ? [6, 24, W - 6, 24 + (H - rh) * 0.35] : [8, 28, W * 0.47, H - rh - 8], small);
        graph(c, small ? [44, 24 + (H - rh) * 0.35 + 36, W - 10, H - rh - 36] : [W * 0.47 + 62, 56, W - 16, H - rh - 46], small);
        ruler(c, small ? 14 : 24, W - (small ? 14 : 24), H - (small ? 34 : 36), small);
      }
    });
    function picture(c, B, small) {
      var w = B[2] - B[0], h = B[3] - B[1], t = tg(), k = h / 2 / HALF[t], cx = B[0] + w * 0.6, cy = B[1] + h / 2, lb = M.lambdabar(E()), lam = 2 * Math.PI * lb * k, pr = profile(t, E()), fs = small ? 11 : 12.5, i;
      c.save(); c.beginPath(); c.rect(B[0], B[1], w, h); c.clip(); c.fillStyle = '#fff'; c.fillRect(B[0], B[1], w, h);
      /* 左から来る電子の波：縞の間隔＝波長（標的と同じ縮尺） */
      var x1 = B[0] + w * 0.36;
      for (var x = B[0]; x < x1; x += 1) { var f = 1 - Math.pow((x - B[0]) / (x1 - B[0]), 3), v = lam < 3 ? 0.5 : 0.5 + 0.5 * Math.cos(2 * Math.PI * (x - B[0]) / lam); c.fillStyle = 'rgba(' + NAVY + ',' + (0.05 + 0.4 * v) * f + ')'; c.fillRect(x, B[1], 1.05, h); }
      /* ぼかした電荷の分布 */
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, pr.R * k);
      pr.p.forEach(function (v, j) { g.addColorStop(j * j / 2304, 'rgba(' + RED + ',' + (0.95 * pr.amp * v).toFixed(4) + ')'); });
      c.fillStyle = g; c.fillRect(B[0], B[1], w, h);
      /* もとの大きさ */
      if (M.TARGET[t].R) { c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.4; c.setLineDash(U.dash.dashed); c.beginPath(); c.arc(cx, cy, M.TARGET[t].R * k, 0, 7); c.stroke(); c.restore(); }
      c.restore();
      c.save(); c.strokeStyle = '#c9d2d6'; c.lineWidth = 1; c.strokeRect(B[0], B[1], w, h); c.restore();
      U.label(c, eText(E()) + ' の電子で見た' + (t === 'gold' && w < 250 ? '金の核' : NAME[t]) + '（模式図）', B[0] + 2, B[1] - 12, { size: small ? 12 : 13.5, bold: true, align: 'left' });
      U.arrow(c, B[0] + 8, B[1] + 16, B[0] + (small ? 36 : 48), B[1] + 16, { color: K.particle, width: 2.6 });
      U.label(c, '電子の波', B[0] + (small ? 41 : 54), B[1] + 16, { size: fs, bold: true, align: 'left', color: K.particle });
      U.label(c, lam > (x1 - B[0]) * 1.3 ? '波長は枠より長い' : lam < 3 ? '波長が短く，縞は見えない' : '縞の間隔＝波長', B[0] + 8, B[3] - 13, { size: 11, align: 'left', color: K.particle });
      if (M.TARGET[t].R) U.label(c, (w < 250 ? '破線：' : '破線：半径 ') + (t === 'gold' ? '7.0' : '0.84') + ' fm', B[2] - 6, B[1] + 14, { size: 11, align: 'right', color: K.ink });
      var u = t === 'gold' ? 5 : 1, sx = B[2] - 12 - u * k, sy = B[3] - 10; line(c, [[sx, sy - 4], [sx, sy], [sx + u * k, sy], [sx + u * k, sy - 4]], K.sub, 1.5);
      U.label(c, u + ' fm', sx + u * k / 2, sy - 11, { size: 11, color: K.sub });
    }
    function graph(c, A, small) {
      var t = tg(), room = small ? 34 : 38, ax = U.axes(c, { box: A, x: [0, 180], y: [LO, Math.pow(LO, -room / (A[3] - A[1] - room))], ylog: true, xticks: [0, 45, 90, 135, 180], yticks: [1, 0.01, 0.0001], xlabel: small ? '散乱角 *θ*（度．180° は真後ろ）' : '散乱角 *θ*（度．0° は直進，180° は真後ろ）', ylabel: small ? '点の粒子に比べた強さ（点＝1）' : '点の粒子に比べた散る強さ（点の粒子＝1）' });
      function curve(e, s) { var xs = [], ys = []; for (var d = 0; d <= 180; d += 0.25) { xs.push(d); ys.push(Math.max(LO / 3, M.strength(t, e, d / M.DEG))); } ax.line(xs, ys, s); }
      ax.line([0, 180], [1, 1], { color: K.sub, width: 1.8, dash: U.dash.dashed });
      if (ghost && Math.abs(ghost / E() - 1) > 0.05 && t !== 'point') { curve(ghost, { color: K.faint, width: 2, dash: U.dash.dotted }); }
      curve(E(), { color: K.accent, width: 3 });
      var sz = small ? 11 : 12, old = ghost && Math.abs(ghost / E() - 1) > 0.05;
      if (t === 'point') { U.label(c, '点の粒子：どの角でも 1 のまま', (A[0] + A[2]) / 2, ax.Y(1) + 17, { size: sz + 0.5, bold: true, color: K.accent }); return; }
      /* 凡例は「1」の線より上に 2 行．強さは 1 を超えないので，どの相手・エネルギーでも曲線は通らない */
      if (A[2] - A[0] < 250) sz = 11;
      var items = [[(A[2] - A[0] < 215 ? '' : '実線：') + (t === 'gold' && A[2] - A[0] < 270 ? '金の核' : NAME[t]) + '，' + eText(E()), K.accent, true], [A[2] - A[0] < 270 ? '破線：点なら 1' : '破線：点の粒子なら 1', K.sub]];
      if (old) items.push(['点線：' + eText(ghost) + ' のとき', K.sub]);
      else if (t === 'gold' && E() > 1000) items.push(['谷が細かすぎて，つぶれて見えます', K.bad]);
      items.forEach(function (q, i) { U.label(c, q[0], i % 2 ? A[2] - 2 : A[0] + 5, A[1] + 8 + (i > 1 ? 15 : 0), { size: sz, bold: q[2], align: i % 2 ? 'right' : 'left', color: q[1] }); });
    }
    function ruler(c, x0, x1, y, small) {                       /* 大きさの物差し：左ほど粗い，右ほど細かい（対数） */
      var X = function (f) { return x0 + (x1 - x0) * (Math.log10(200) - Math.log10(f)) / (Math.log10(200) - Math.log10(0.02)); }, lb = M.lambdabar(E());
      U.arrow(c, x0, y, x1, y, { color: K.sub, width: 1.6, head: 9 });
      [[M.R_AU, '金の核'], [M.RP, '陽子']].forEach(function (m) { disc(c, X(m[0]), y, 4.5, 'rgb(' + RED + ')'); U.label(c, m[1], X(m[0]), y + 13, { size: small ? 11 : 12, color: K.ink }); U.label(c, m[0].toFixed(m[0] > 1 ? 1 : 2) + ' fm', X(m[0]), y + 26, { size: 11, color: K.sub }); });
      c.save(); c.strokeStyle = 'rgba(' + RED + ',.55)'; c.lineWidth = 6; c.beginPath(); c.moveTo(X(0.1), y); c.lineTo(x1 - 10, y); c.stroke(); c.restore();
      U.label(c, small ? '陽子の中身' : '陽子の中身（クォーク）', X(0.045), y + 13, { size: small ? 11 : 12, color: K.ink }); U.label(c, '0.1 fm 以下', X(0.045), y + 26, { size: 11, color: K.sub });
      U.label(c, small ? '← 原子' : '← 原子はずっと左', x0, y + 13, { size: small ? 11 : 12, align: 'left', color: K.ink }); U.label(c, '10 万 fm', x0, y + 26, { size: 11, align: 'left', color: K.sub });
      var x = X(lb); c.fillStyle = K.accent; c.beginPath(); c.moveTo(x, y - 3); c.lineTo(x - 7, y - 15); c.lineTo(x + 7, y - 15); c.closePath(); c.fill();
      U.label(c, 'この電子で見分けられる大きさ', x, y - 24, { size: small ? 11 : 12.5, bold: true, color: K.accent });
    }

    S.caption('赤い像は，電荷の分布を，見分けられる大きさの幅でぼかした模式図です．グラフは，散る電子の強さを，点の粒子のときの強さで割った比です（目盛りは 100 倍ごと）．点の粒子でも，実際の数は大きい角ほど減ります．');
    S.main('▶ エネルギーを上げる', function () { sweep(); });
    function sweep(done, from, to) { var a = from || (E() < 0.6 * TOP[tg()] ? E() : 20), b = to || TOP[tg()]; ghost = a; S.controls.energy.set(a); S.anim(4200, function (t) { S.controls.energy.set(t === 1 ? b : a * Math.pow(b / a, t)); }, done, { ease: true }); }
    S.choice({ id: 'target', label: '電子を当てる相手', value: 'proton', options: [
      { value: 'proton', label: '陽子', sub: '中心ほど濃い', icon: icon([[13, 0.18], [8, 0.3], [4, 0.8]]) }, { value: 'gold', label: '金の原子核', sub: '一様な球とみなす', icon: icon([[14, 0.75]]) }, { value: 'point', label: '点の粒子', sub: '大きさなし', icon: icon([[2.4, 1]]) }], onChange: function () { ghost = null; } });
    function icon(q) { return U.svg.html(50, 32, function (g) { q.forEach(function (r) { U.svg.el(g, 'circle', { cx: 25, cy: 16, r: r[0], fill: 'rgba(' + RED + ',' + r[1] + ')' }); }); }); }
    S.slider({ id: 'energy', label: '電子のエネルギー', min: 20, max: 5000, value: 50, log: true, format: eText, onChange: function () { ghost = null; } });
    S.readout(function () {
      var e = E(), lb = M.lambdabar(e);
      return [{ label: '見分けられる大きさの目安', value: '約 ' + U.fmt(lb, 2) + ' fm', note: '電子の波長を 2π で割った長さ <i>ƛ</i>．相手がこれより少し小さくても，強さの落ち方から大きさは分かります' },
        { label: '90° に散る電子', value: pct(M.strength(tg(), e, Math.PI / 2)), note: '点の粒子のときを 100 % として' },
        { label: NAME[tg()] + 'は', value: verdict(), note: tg() === 'point' ? '点の式で割った比なので，点なら必ず 1 です' : tg() === 'proton' && lb <= 0.1 ? '中のクォークを見るには，陽子が壊れる散乱を調べます（本文 11.2 節）' : '仮の目安：真後ろ（180°）の強さが 90 % と 10 % を下回る所で切り替えています' }];
    });
    S.reset(function () { ghost = null; });
    S.tries([
      { label: '点の粒子を見る', look: 'エネルギーを上げていきます．グラフの線が 1 から落ちるかを見ます．',
        run: function (done) { S.controls.target.set('point'); sweep(done, 20, 1000); },
        learned: 'どこまで上げても，強さは 1 のままでした．点の式からずれないことが，相手が点である印です．陽子が壊れるほど強くぶつけたときにも同じ印が現れ，中の点（クォーク）が見つかりました．' },
      { label: '金の原子核を見る', look: '20 MeV から 200 MeV へ上げます．グラフに谷が現れるかを見ます．',
        run: function (done) { S.controls.target.set('gold'); sweep(done, 20, 200); },
        learned: '強さが 0 に近づく谷ができました．球のあちこちから来る波が打ち消し合う角度です．谷の角度から，核の半径が分かります．' },
      { label: '陽子の大きさを測る', look: '50 MeV から 200 MeV へ上げます．90° での強さが 1 からどれだけ落ちるかを見ます．',
        run: function (done) { S.controls.target.set('proton'); sweep(done, 50, 200); },
        learned: function () { return '90° に散る電子は，点の粒子のときの ' + pct(M.strength('proton', 200, Math.PI / 2)) + ' に減りました．この落ち方を式に合わせると，陽子の半径は約 0.81 fm と求まります（簡単な式を使ったため，今の推奨値 0.84 fm より少し小さい値です）．'; } }
    ]);
  }

  EPPUI.boot({
    name: 'scattering', title: '散乱で中を見る', lead: '小さすぎて見えないものに粒子を当て，散り方から中の様子を読み取ります．',
    links: [{ href: '../ch02_history.html#sec2-1', label: '本文 2.1 節' }, { href: '../ch10_qed.html#sec10-5', label: '本文 10.5 節' }, { href: '../ch11_qcd.html#sec11-2', label: '本文 11.2 節' }],
    scenes: [
      { key: 'rutherford', tab: '金箔に撃つ', title: '跳ね返る α 粒子は，何を教えてくれる？', lead: '正の電気をもつ α 粒子を，金の原子に左から撃ちます．正電荷どうしは反発するので，原子の中の正電荷が集まっているか広がっているかで，曲がり方が変わります．', setup: setupRutherford },
      { key: 'formfactor', tab: '細かく見る', title: 'エネルギーを上げると，何が見えてくる？', lead: '電子の波を当てて，小さな粒の大きさを調べます．波長が短いほど，細かい所まで見分けられます．', setup: setupForm }
    ]
  });
})();
