/* kinematics.ui.js — 場面の絵・操作・動き */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_KINEMATICS, K = U.color;
  var ZCOL = '#117864', HCOL = '#555555', GAMMA = '#b9770e';                 /* 教科書の図の約束（Z：青緑，光子：橙） */
  function gev(E, sig) { return E >= 1000 ? U.fmt(E / 1000, sig || 3) + ' TeV' : U.fmt(E, sig || 3) + ' GeV'; }
  function speed(b) { return b < 0.005 ? '止まったまま' : b > 0.995 ? 'ほぼ光速' : '光速の ' + Math.round(100 * b) + ' %'; }
  function fit(c, w, size, bold, list) { return list.find(function (t) { return U.textWidth(c, t, size, bold) <= w; }) || list[list.length - 1]; }   /* 幅に入るいちばん長い言い方 */
  function ball(c, x, y, r, col, txt, open) {
    c.save(); c.setLineDash([]); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = open ? '#fff' : col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = col; if (open) c.stroke(); c.restore();
    if (txt) U.label(c, txt, x, y, { size: Math.max(11, r * 1.25), bold: true, color: open ? col : '#fff', halo: false });
  }
  function line(c, x0, y0, x1, y1, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w || 1; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); }
  function circle(c, x, y, r, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w || 1; c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore(); }

  /* =================================================================
     場面 1：ぶつけ方で，使えるエネルギーはどう変わる？
     ================================================================= */
  function setupCollide(S) {
    var k = 0, full = 0, before = null;        /* k：進み（0 ぶつける前，HIT で衝突，1 終わり）．full：棒の目盛の固定（0 は自動）．before：比べる前の値 */
    var HIT = 0.42;
    var GOAL = { pbar: { name: '反陽子', col: K.antiparticle }, Z: { name: 'Z 粒子', col: ZCOL }, H: { name: 'Higgs 粒子', col: HCOL } };
    var LOOK = { p: { col: K.particle, t: 'p' }, pbar: { col: K.antiparticle, t: 'p̄', open: true }, Z: { col: ZCOL, t: 'Z', big: 1.3 }, H: { col: HCOL, t: 'H', big: 1.3 } };
    function E() { return S.get('E'); }
    function goal() { return S.get('goal'); }

    function lane(c, kind, x0, w, top, h, small) {
      var fixed = kind === 'fixed', f = M.final(E(), goal(), kind), cx = x0 + w / 2, cy = top + h / 2, r = small ? 8.5 : 11, R = Math.min(w / 2 - r * 2.6, h / 2 - 24 - r * 2.9), b = Math.sqrt(1 - Math.pow(M.MP / E(), 2));
      c.save(); c.fillStyle = '#f7f9fa'; c.fillRect(x0, top, w, h); c.restore();
      line(c, x0 + 4, cy, x0 + w - 4, cy, K.grid, 1.5);
      var start = (w / 2 - r - 3) * b, gone = U.clamp(k / HIT, 0, 1), d = start * (1 - gone);
      if (k < HIT) {
        var a = small ? 24 : 38;
        var show = d > a + 2 * r;
        ball(c, cx - Math.max(d, r), cy, r, K.particle, 'p');
        if (show) U.arrow(c, cx - d + r + 2, cy, cx - d + r + a, cy, { color: K.polar, width: 3 });
        ball(c, cx + (fixed ? r : Math.max(d, r)), cy, r, K.particle, 'p');
        if (!fixed && show) U.arrow(c, cx + d - r - 2, cy, cx + d - r - a, cy, { color: K.polar, width: 3 });
        if (k === 0) {
          U.label(c, gev(E()), cx - d, cy - r - 13, { size: small ? 11 : 13, color: K.polar, bold: true, box: [x0, top, x0 + w, top + h] });
          U.label(c, fixed ? '止まっている' : gev(E()), cx + (fixed ? r : d), cy + (fixed ? r + 14 : -r - 13), { size: small ? 11 : 13, color: fixed ? K.sub : K.polar, bold: !fixed, box: [x0, top, x0 + w, top + h] });
        }
        return;
      }
      /* 前の状態を薄く残す */
      circle(c, cx - start, cy, r, K.ghost, 1.6, [3, 3]); circle(c, cx + (fixed ? r : start), cy, r, K.ghost, 1.6, [3, 3]);
      var u = (k - HIT) / (1 - HIT), near = small ? 1.35 : 1.45;
      var pts = f.list.map(function (q) { var ox = Math.cos(q.dir) * r * near, oy = -Math.sin(q.dir) * r * near; return { q: q, sx: cx + ox, sy: cy + oy, x: cx + ox + q.vx * R * u, y: cy + oy - q.vy * R * u }; });
      if (u < 0.35) { c.save(); c.globalAlpha = 0.5 * (1 - u / 0.35); c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(cx, cy, r * (1.5 + 6 * u), 0, 7); c.fill(); c.restore(); }
      pts.forEach(function (p) { line(c, p.sx, p.sy, p.x, p.y, LOOK[p.q.id].col, 1.6, [2, 3]); });
      pts.forEach(function (p) { var L = LOOK[p.q.id]; ball(c, p.x, p.y, r * (L.big || 1), L.col, L.t, L.open); });
      if (u > 0.3) {
        var ok = f.ok, g = GOAL[goal()].name;
        var vs = small ? 11.5 : 14;
        U.label(c, fit(c, w - 4, vs, true, ok ? ['○ ' + g + 'を作れる', '○ 作れる'] : ['× ' + g + 'には足りない', '× 足りない']), cx, top + 13, { size: vs, bold: true, color: ok ? K.good : K.bad });
        var vmax = Math.max.apply(null, f.list.map(function (q) { return Math.hypot(q.vx, q.vy); }));
        U.label(c, fixed ? '全体が' + speed(f.beta).replace('%', '% ') + 'で前へ' : vmax < 0.1 ? 'ほとんど動かない' : '全体としては動かない', cx, top + h - 12, { size: small ? 11 : 12.5, color: K.sub });
      }
    }
    function hatch(c, x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#eceff1'; c.fillRect(x, y, w, h); c.strokeStyle = '#c3cbd0'; c.lineWidth = 1.2; c.beginPath(); for (var i = -h; i < w; i += 8) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.stroke(); c.restore(); }
    S.canvas({
      aspect: 0.64, narrow: 1.02, maxHeight: 480,
      label: function () {
        var a = M.rootsFixed(E()), b = M.rootsCollider(E()), n = M.GOAL[goal()].sum;
        return '左は止まった陽子に陽子をぶつける絵，右は 2 本の陽子ビームを正面からぶつける絵．ビームは 1 本 ' + gev(E()) + '．' + (k < 1 ? 'まだぶつけていない' : '使えるエネルギーは固定標的 ' + gev(a) + '，衝突型 ' + gev(b) + '．' + GOAL[goal()].name + 'に必要な ' + gev(n) + 'に，固定標的は' + (a >= n ? '足りる' : '足りない') + '，衝突型は' + (b >= n ? '足りる' : '足りない'));
      },
      draw: function (c, W, H) {
        var small = W < 480, pad = small ? 6 : 14, gap = small ? 8 : 16, w = (W - 2 * pad - gap) / 2, barH = small ? 18 : 24, head = small ? 17 : 21;
        var low = 2 * (barH + head) + (small ? 30 : 38), top = small ? 38 : 46, h = H - top - low - (small ? 4 : 8);
        [['fixed', '固定標的', '止まった相手にぶつける'], ['collider', '衝突型', '正面からぶつけ合う']].forEach(function (q, i) {
          var x0 = pad + i * (w + gap);
          U.label(c, q[1], x0 + w / 2, small ? 11 : 14, { size: small ? 13 : 15, bold: true });
          U.label(c, q[2], x0 + w / 2, small ? 27 : 33, { size: small ? 11 : 12, color: K.sub });
          lane(c, q[0], x0, w, top, h, small);
        });
        /* 下：エネルギーの棒．2 本とも同じ目盛 */
        var need = M.GOAL[goal()].sum, total = [E() + M.MP, 2 * E()], use = [M.rootsFixed(E()), M.rootsCollider(E())], span = full || Math.max(total[1], total[0], need) * 1.03, X0 = pad, X = function (v) { return X0 + (W - 2 * pad) * v / span; };
        var y = top + h + (small ? 4 : 8), g = U.ease(U.clamp((k - HIT) / 0.35, 0, 1)), sz = small ? 11 : 12.5, xn = X(need), yn = y + 2 * (barH + head);
        ['固定標的', '衝突型'].forEach(function (nm, i) {
          var yb = y + head + i * (barH + head), known = g > 0.95;
          var ht = nm + '：' + (known ? gev(total[i]) + ' のうち，使えるのは ' + gev(use[i]) : '全部のエネルギー ' + gev(total[i])), hs = small ? 11.5 : 13; hs = Math.min(hs, hs * (W - pad - 4) / U.textWidth(c, ht, hs + 0.2, known));
          U.label(c, ht, X0, yb - head / 2, { size: hs, align: 'left', bold: known, color: known ? K.accent : K.sub });
          if (k < HIT) { c.fillStyle = '#eceff1'; c.fillRect(X0, yb, X(total[i]) - X0, barH); U.label(c, 'このうち，いくら使える？', X0 + 8, yb + barH / 2, { size: sz, align: 'left', color: K.sub, halo: false }); }
          else {
            hatch(c, X0, yb, X(total[i]) - X0, barH);
            c.fillStyle = K.accent; c.fillRect(X0, yb, Math.max(1.5, (X(use[i]) - X0) * g), barH);
            if (before) { line(c, X(before[i]), yb - 2, X(before[i]), yb + barH + 2, '#fff', 6); line(c, X(before[i]), yb - 2, X(before[i]), yb + barH + 2, K.ink, 3); }
            var rest = '前へ進む運動に残る分', half = U.textWidth(c, rest, sz) / 2 + 7, lo = X(use[i]), hi = X(total[i]);
            if (xn > lo && xn < hi) { if (hi - xn > xn - lo) lo = xn; else hi = xn; }                       /* 必要なエネルギーの線に重ねない */
            if (known && i === 0 && hi - lo > 2 * half) U.label(c, rest, (lo + hi) / 2, yb + barH / 2, { size: sz, color: K.sub });
          }
          [['#fff', 5, []], [K.bad, 2.4, [6, 3]]].forEach(function (q) { line(c, xn, yb, xn, yb + barH + (i ? 3 : 0), q[0], q[1], q[2]); });   /* 下の棒の見出しの文字に掛けない */
        });
        /* 三角は破線の真下．文字はその下（端では絵の中へ寄る） */
        c.save(); c.setLineDash([]); c.fillStyle = K.bad; c.beginPath(); c.moveTo(xn, yn + 5); c.lineTo(xn - 6, yn + (small ? 14 : 15)); c.lineTo(xn + 6, yn + (small ? 14 : 15)); c.closePath(); c.fill(); c.restore();
        U.label(c, GOAL[goal()].name + 'に必要 ' + gev(need), xn, yn + (small ? 22 : 26), { size: sz, bold: true, color: K.bad });
      }
    });
    S.caption('<b>○ と × は，エネルギーと運動量の保存だけで決めた判定です．</b>陽子どうしの衝突で実際にぶつかるのは，中のクォークやグルーオンです．1 回の反応で使えるのは陽子のエネルギーの一部なので，十分な数を作るには，もっと高いエネルギーが要ります．<br>質量も GeV で表します（<i>E</i> = <i>mc</i><sup>2</sup>）．必要なエネルギーには，後に残る陽子の質量も入っています．玉の大きさは模式図です．');
    function show() { k = 1; full = 0; before = null; }
    function go(done) { full = 0; before = null; S.anim(2600, function (t) { k = t; }, done); }
    S.main('▶ ぶつける', function () { go(); });
    S.slider({ id: 'E', label: 'ビーム 1 本のエネルギー（質量込み）', min: 2, max: 7000, value: 50, log: true, format: function (v) { return U.html(gev(v)); }, onChange: show });
    function ico(col, t, open) { return U.svg.html(34, 26, function (g) { U.svg.el(g, 'circle', { cx: 17, cy: 13, r: 10.5, fill: open ? '#fff' : col, stroke: col, 'stroke-width': 2 }); U.svg.label(g, t, 17, 13, { size: 13, bold: true, color: open ? col : '#fff', halo: false }); }); }
    S.choice({ id: 'goal', label: '作りたい粒子', value: 'Z', options: [
      { value: 'pbar', label: '反陽子', sub: '質量 0.94 GeV', icon: ico(K.antiparticle, 'p̄', true) }, { value: 'Z', label: 'Z', sub: '質量 91 GeV', icon: ico(ZCOL, 'Z') }, { value: 'H', label: 'Higgs', sub: '質量 125 GeV', icon: ico(HCOL, 'H') }], onChange: show });
    S.readout(function () {
      var on = k > HIT + 0.3, a = M.rootsFixed(E()), b = M.rootsCollider(E());
      return [{ label: '固定標的で使えるエネルギー', value: on ? U.html(gev(a)) : '—', note: on ? '全部の ' + pct(a / (E() + M.MP)) : 'ぶつけると出ます' },
        { label: '衝突型で使えるエネルギー', value: on ? U.html(gev(b)) : '—', note: on ? '全部のエネルギーと同じ' : 'ぶつけると出ます' },
        { label: '固定標的で衝突型に追いつくには', value: on ? U.html(gev(M.equivalentFixed(b), 2)) : '—', note: 'ビームに必要なエネルギー' }];
    });
    function pct(p) { return (p < 0.095 ? U.fmt(100 * p, p < 0.0095 ? 1 : 2) : Math.round(100 * p)) + ' %'; }
    S.reset(function () { k = 0; full = 0; before = null; });
    S.tries([
      { label: 'ビームを 4 倍にする', look: '100 GeV から 400 GeV へ上げます．2 本の棒の青緑の部分が，黒い印（100 GeV のとき）から何倍にのびるかを比べます．',
        run: function (done) { S.controls.goal.set('Z'); S.controls.E.set(100); k = 1; full = 830; before = [M.rootsFixed(100), M.rootsCollider(100)];
          S.anim(2600, function (t) { S.controls.E.set(100 * Math.pow(4, U.ease(t))); }, done); },
        learned: function () { return '衝突型は 200 GeV から 800 GeV へ 4 倍になりました．固定標的は ' + gev(M.rootsFixed(100)) + ' から ' + gev(M.rootsFixed(400)) + ' へ，2 倍にしかなりません．固定標的で使えるエネルギーは，ビームのエネルギーの平方根でしか増えないからです．'; } },
      { label: '反陽子を初めて作った加速器', look: '陽子を 7.14 GeV（運動エネルギーで 6.2 GeV）にして，止まった陽子にぶつけます．左の絵で，できた 4 個の動き方を見ます．',
        run: function (done) { S.controls.goal.set('pbar'); S.controls.E.set(6.2 + M.MP); go(done); },
        learned: function () { var e = 6.2 + M.MP, f = M.final(e, 'pbar', 'fixed'), vs = f.list.map(function (q) { return Math.hypot(q.vx, q.vy); }).sort(function (a, b) { return b - a; }); return '使えるのは ' + gev(f.roots) + ' で，必要な 3.75 GeV をわずかに上回ります．4 個はどれも前へ進み，速さは 2 個が' + speed(vs[0]) + '，2 個が' + speed(vs[3]).replace('%', '% ') + 'です．全体では' + speed(f.beta).replace('%', '% ') + 'で前へ進みます．この前進に使われた分は，新しい粒子の質量には回せません．'; } },
      { label: 'LHC のビームを使う', look: '7 TeV の陽子ビームで Higgs 粒子をねらいます．左右の結果を比べます．',
        run: function (done) { S.controls.goal.set('H'); S.controls.E.set(7000); go(done); },
        learned: function () { return '固定標的の重心系のエネルギーは ' + gev(M.rootsFixed(7000)) + ' で，Higgs 粒子には足りません．衝突型では 14 TeV になり，条件を大きく上回ります．実際の反応で使われるのは，陽子の中のクォークやグルーオンが持つ，その一部です．同じ 14 TeV を固定標的で出すには，約 ' + U.html(gev(M.equivalentFixed(14000), 2)) + ' のビームが要ります．'; } }
    ]);
  }

  /* =================================================================
     場面 2：飛んでいる粒子が壊れると，どちらへ飛び出す？
     ================================================================= */
  function setupDecay(S) {
    var k = 0, N = 40, HIT = 0.3, ev = [];     /* k：進み（0 崩壊の前，HIT で崩壊，1 終わり）．ev：40 回分の [cosθ*, 上下] */
    var r = U.rng(4); for (var i = 0; i < N; i++) ev.push([-1 + 2 * (i + r()) / N, i % 2 ? 1 : -1]);     /* cosθ* が一様＝どの向きにも同じ割合 */
    var LOOK = {
      pimunu: { parent: 'π^{+}', pc: K.hadron, d: [{ t: 'μ^{+}', col: K.antiparticle, open: true }, { t: 'ν_{μ}', col: K.lepton }] },
      kpipi: { parent: 'K^{+}', pc: K.hadron, d: [{ t: 'π^{+}', col: K.hadron }, { t: 'π^{0}', col: K.strong, open: true }] },
      pigg: { parent: 'π^{0}', pc: K.hadron, d: [{ t: 'γ', col: GAMMA, wave: true }, { t: 'γ', col: GAMMA, wave: true }] },
      zmumu: { parent: 'Z', pc: ZCOL, d: [{ t: 'μ^{−}', col: K.particle }, { t: 'μ^{+}', col: K.antiparticle, open: true }] }
    };
    function key() { return S.get('kind'); }
    function b() { return S.get('beta'); }
    function dot(c, x, y, rr, L) { c.save(); c.setLineDash([]); c.beginPath(); c.arc(x, y, rr, 0, 7); if (L.open) { c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.7; c.strokeStyle = L.col; c.stroke(); } else { c.fillStyle = L.col; c.fill(); } c.restore(); }
    /* 光子の波線＋矢じり */
    function ray(c, x0, y0, x1, y1, L) {
      if (!L.wave) { U.arrow(c, x0, y0, x1, y1, { color: L.col, width: 3.4 }); return; }
      var len = Math.hypot(x1 - x0, y1 - y0); if (len < 16) return; var ux = (x1 - x0) / len, uy = (y1 - y0) / len, m = len - 12, n = Math.max(2, Math.round(m / 11));
      c.save(); c.setLineDash([]); c.strokeStyle = L.col; c.lineWidth = 2.6; c.beginPath(); for (var i = 0; i <= 80; i++) { var s = i / 80, q = 3.6 * Math.sin(2 * Math.PI * n * s), X = x0 + ux * m * s - uy * q, Y = y0 + uy * m * s + ux * q; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); c.restore();
      U.arrow(c, x1 - ux * 13, y1 - uy * 13, x1, y1, { color: L.col, width: 2.6, head: 12 });
    }
    /* 名札「速度」：丸・矢印・灰色の輪・破線の円・ほかの名札に重ならない置き場所のうち，自分の矢印にいちばん近い所を探す（止まった後の絵だけ）．
       近くに場所が無ければ，粒子の名前だけにする */
    function gap(q, x, y) { return Math.hypot(Math.max(q[0] - x, 0, x - q[2]), Math.max(q[1] - y, 0, y - q[3])); }   /* 四角 q と点の間 */
    function tags(c, small, ts, area, cx, cy, R, rp, f, D, L) {
      var pts = [[cx + (f === 'l' ? b() : 0) * R, cy, rp * 0.75 + 2]], rr = small ? 2.5 : 3.7, seg, used = [], miss = false, found = [];
      ev.forEach(function (e) { M.decay(key(), e[0], e[1], b()).forEach(function (d) { pts.push([cx + d[f].vx * R, cy - d[f].vy * R, rr + 2.5]); }); });
      seg = D.map(function (d) { var X = d[f].vx * R, Y = -d[f].vy * R, a = []; for (var m = 0; m <= 24; m++) a.push([cx + X * m / 24, cy + Y * m / 24, m > 21 ? 9 : 6]); return a; });
      var hard = pts.concat(seg[0], seg[1]);
      function put(d, j, names) {
        var aim = seg[j][15], best = null;
        names.some(function (t) {
          var hw = U.textWidth(c, t, ts, true) / 2 + 1, up = ts * 0.85, dn = ts * 0.7; best = null;
          for (var y = area[1] + up; y <= area[3] - dn; y += 3) for (var x = area[0] + hw; x <= area[2] - hw; x += 3) {
            var q = [x - hw, y - up, x + hw, y + dn];
            if (hard.some(function (p) { return gap(q, p[0], p[1]) < p[2]; }) || used.some(function (o) { return q[0] < o[2] + 4 && q[2] > o[0] - 4 && q[1] < o[3] + 2 && q[3] > o[1] - 2; })) continue;
            var near = Math.min.apply(null, seg[j].map(function (p) { return gap(q, p[0], p[1]); })), other = Math.min.apply(null, seg[1 - j].map(function (p) { return gap(q, p[0], p[1]); }));
            var far = Math.max(Math.hypot(q[0] - cx, q[1] - cy), Math.hypot(q[2] - cx, q[1] - cy), Math.hypot(q[0] - cx, q[3] - cy), Math.hypot(q[2] - cx, q[3] - cy));
            var v = near + 0.12 * Math.hypot(x - aim[0], y - aim[1]) + (other < near ? 25 : 0) + (far > R - 1 && gap(q, cx, cy) < R + 1 ? 20 : 0) + (q[1] < cy && q[3] > cy ? 5 : 0);
            if (!best || v < best.v) best = { v: v, x: x, y: y, q: q, t: t };
          }
          return best && best.v < (t === L.d[j].t ? 1e9 : 32);
        });
        if (best) { used.push(best.q); best.col = L.d[j].col; found.push(best); } else miss = true;
      }
      D.forEach(function (d, j) { put(d, j, [L.d[j].t + ' の速度', L.d[j].t]); });
      if (miss) { used = []; found = []; D.forEach(function (d, j) { put(d, j, [L.d[j].t]); }); }     /* 片方が入らないときは，両方とも名前だけで置き直す */
      found.forEach(function (o) { U.label(c, o.t, o.x, o.y, { size: ts, bold: true, color: o.col }); });
    }
    S.canvas({
      aspect: 0.6, narrow: 0.76, maxHeight: 450,
      label: function () { return U.plain(LOOK[key()].parent) + ' の崩壊．左は親と一緒に動いて見た絵，右は実験室から見た絵．親の速さは' + speed(b()) + '．' + (k < 1 ? 'まだ崩壊していない' : '左では ' + N + ' 回分の娘の粒子があらゆる向きへ，右では親の進む右の向きへ寄って飛び出している'); },
      draw: function (c, W, H) {
        var small = W < 480, w = W / 2, top = small ? 40 : 50, bot = small ? 32 : 40, R = Math.min(w - (small ? 7 : 16), H - top - bot) / 2 - (small ? 2 : 6), cy = top + (H - top - bot) / 2, L = LOOK[key()], u = U.clamp((k - HIT) / (1 - HIT), 0, 1), D = M.decay(key(), Math.cos(65 * Math.PI / 180), 1, b());
        line(c, w, 8, w, H - 8, K.grid, 1.5);
        [['r', '親と一緒に動いて見ると', '（静止系）'], ['l', '実験室から見ると', '（実験室系）']].forEach(function (q, i) {
          var cx = w * (i + 0.5), f = q[0], v = f === 'l' ? b() : 0, rp = small ? 11 : 14, ts = small ? 12 : 14.5;
          U.label(c, q[1], cx, small ? 11 : 15, { size: small ? 12 : 15, bold: true }); U.label(c, q[2], cx, small ? 26 : 33, { size: small ? 11 : 12, color: K.sub });
          c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fillStyle = '#f7f9fa'; c.fill(); c.restore();
          circle(c, cx, cy, R, K.faint, 1.3, U.dash.dashed); line(c, cx - R, cy, cx + R, cy, K.grid, 1.5);
          if (k < HIT) {
            var x = cx - v * R * 0.55 * (1 - k / HIT); ball(c, x, cy, rp, L.pc, L.parent);
            if (v > 0.02) U.arrow(c, x + rp + 2, cy, x + rp + 6 + v * R * 0.42, cy, { color: K.polar, width: 3.4 });
            if (k === 0) U.label(c, v > 0.02 ? '親は' + speed(v) : '親は止まっている', cx, cy + rp + 18, { size: small ? 11 : 13, color: v > 0.02 ? K.polar : K.sub });
          } else {
            ev.forEach(function (e) { M.decay(key(), e[0], e[1], b()).forEach(function (d, j) { dot(c, cx + d[f].vx * R * u, cy - d[f].vy * R * u, small ? 2.5 : 3.7, L.d[j]); }); });
            circle(c, cx + v * R * u, cy, rp * 0.75, K.ghost, 1.8, [3, 3]);
            c.fillStyle = K.ink; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
            D.forEach(function (d, j) { var X = cx + d[f].vx * R * u, Y = cy - d[f].vy * R * u; ray(c, cx, cy, X, Y, L.d[j]); });
            if (u === 1) tags(c, small, ts, [w * i + 4, top - 8, w * (i + 1) - 4, H - bot + 8], cx, cy, R, rp, f, D, L);
          }
          if (i === 0) U.label(c, small ? '矢印＝速度，破線＝光速' : '矢印：速度　　破線の円：光の速さ', cx, H - (small ? 13 : 17), { size: small ? 11 : 12, color: K.sub });
          else { var aw = small ? 44 : 60, yy = H - (small ? 13 : 17), tw = U.textWidth(c, '親の進む向き', small ? 11 : 12); U.label(c, '親の進む向き', cx - aw / 2, yy, { size: small ? 11 : 12, color: K.polar }); U.arrow(c, cx - aw / 2 + tw / 2 + 6, yy, cx - aw / 2 + tw / 2 + 6 + aw * 0.6, yy, { color: K.polar, width: 2.4, head: 9 }); }
        });
      }
    });
    function legend() { var L = LOOK[key()]; S.caption(L.d.filter(function (d, i) { return i === 0 || d.t !== L.d[0].t; }).map(function (d) { return '<b style="color:' + d.col + '">' + (d.open ? '○' : '●') + '</b> ' + U.html(d.t); }).join('　') + '　灰色の輪：壊れなければ親がいた所．崩壊から同じ時間がたったときの位置を，' + N + ' 回分重ねました（教育用の合成データ）．<b>矢印は速度（同じ時間に進む距離）</b>で，1 回分の例です．教科書の図4.5 の矢印は運動量です．'); }
    function go(done) { legend(); S.anim(2600, function (t) { k = t; }, done); }
    function show() { k = 1; legend(); }
    S.main('▶ 崩壊させる', function () { go(); });
    S.slider({ id: 'beta', label: '親の速さ', min: 0, max: 0.99, step: 0.01, value: 0.6, format: function (v) { return v < 0.005 ? '止まっている' : '光速の ' + Math.round(100 * v) + ' %'; }, onChange: show });
    S.choice({ id: 'kind', label: '崩壊の種類', value: 'pimunu', options: ['pimunu', 'kpipi', 'pigg', 'zmumu'].map(function (q) { var L = LOOK[q]; return { value: q, label: U.html(L.parent + ' → ' + L.d[0].t + ' ' + L.d[1].t), sub: { pimunu: '重い娘と軽い娘', kpipi: '重い娘が 2 個', pigg: '光が 2 本', zmumu: '重い親' }[q] }; }), onChange: show });
    legend();
    function pc(p) { return p > 0.99 && p < 1 ? U.fmt(100 * p, 3) : String(Math.round(100 * p)); }
    function en(x) { return key() === 'zmumu' ? x / 1000 : x; }
    S.readout(function () {
      var D = M.DECAY[key()], L = LOOK[key()], un = key() === 'zmumu' ? 'GeV' : 'MeV', p = M.pstar(D.M, D.m1, D.m2), a = M.range(key(), 1, b()), n1 = U.html(L.d[0].t), n2 = U.html(L.d[1].t), f1 = pc(M.forward(key(), 1, b())), f2 = pc(M.forward(key(), 2, b()));
      return [{ label: '静止系での運動量', value: U.html(U.fmt(en(p), 3)) + ' ' + un + '/<i>c</i>', note: '矢印（速度）の長さではありません．運動量は 2 個で等しく，重い粒子ほど遅く進みます' },
        { label: '実験室系で右半分へ出る割合', value: k < HIT ? '—' : f1 === f2 ? f1 + ' %' : n1 + ' ' + f1 + ' %，' + n2 + ' ' + f2 + ' %', note: k < HIT ? '崩壊させると出ます' : '親が止まっていれば 50 %' },
        { label: n1 + ' のエネルギー（実験室系）', value: b() < 0.005 ? U.html(U.fmt(en(a[0]), 3)) + ' ' + un : U.html(U.fmt(en(a[0]), 3)) + '〜' + U.html(U.fmt(en(a[1]), 3)) + ' ' + un, note: b() < 0.005 ? '1 つの値に決まります' : '飛び出す向きで変わります' }];
    });
    S.reset(function () { k = 0; legend(); });
    S.tries([
      { label: '止まった π<sup>+</sup> が壊れると', look: '2 個の飛び出す向きと，同じ時間に進んだ距離を比べます．',
        run: function (done) { S.controls.kind.set('pimunu'); S.controls.beta.set(0); go(done); },
        learned: function () { return '2 個はいつも正反対へ飛びます．矢印の長さ（速度）は違いますが，運動量はどちらも 29.8 MeV/<i>c</i> です．同じ運動量でも，重い粒子ほど遅く進みます．μ<sup>+</sup> は' + speed(M.daughterBeta('pimunu', 1)) + '，質量がほぼ 0 の ν<sub>μ</sub> はほぼ光速です．μSR で材料に打ち込む「表面ミュオン」は，この決まった運動量の μ<sup>+</sup> です．'; } },
      { label: '親が娘より速いと', look: '同じ崩壊を，光速の 50 % で飛ぶ π<sup>+</sup> で起こします．右の絵で，左へ戻る μ<sup>+</sup>（○）があるかを見ます．',
        run: function (done) { S.controls.kind.set('pimunu'); S.controls.beta.set(0.5); go(done); },
        learned: '左へ戻る μ<sup>+</sup> は 1 個もありません．静止系で後ろ向きに出ても，その速さ（光速の 27 %）より親のほうが速いので，実験室では全部が前へ進みます．' },
      { label: '光速近くで飛ぶ π<sup>0</sup>', look: '光速の 99 % で飛ぶ π<sup>0</sup> から出る光を見ます．左右の絵で，光の散らばり方を比べます．',
        run: function (done) { S.controls.kind.set('pigg'); S.controls.beta.set(0.99); go(done); },
        learned: function () { return '静止系ではあらゆる向きに出た光が，実験室では前へ集まります．半分の光が，進む向きから ' + Math.round(M.halfAngle(0.99)) + '° 以内に入ります．速い粒子の崩壊は，前へ向いた細い束として見えます．'; } }
    ]);
  }

  /* =================================================================
     場面 3：消えた粒子を，残った 2 個から見つける
     ================================================================= */
  function setupMass(S) {
    var MAXN = 4000, LO = 60, HI = 180, BW = 2, seed = 7, evs = [], n = 1, pick = -1, cache = { key: '' };   /* n：ためた数．pick：絵に出す事象（−1 は最後の事象） */
    function make() { var r = U.rng(seed); evs = []; for (var i = 0; i < MAXN; i++) evs.push(M.event(r)); cache.key = ''; }
    make();
    function b() { return S.get('obs'); }
    function esum() { return S.get('axis') === 'E'; }
    function vals() { var ky = seed + '/' + b() + '/' + esum(); if (cache.key !== ky) { cache.key = ky; cache.v = evs.map(function (e) { var q = M.seen(e, b()); return esum() ? q[0].E + q[1].E : M.invMass(q[0], q[1]); }); } return cache.v; }
    function counts(m) { return M.hist(vals().slice(0, m == null ? n : m), LO, HI, BW); }
    function now() { return pick >= 0 ? pick : n - 1; }
    function peak(h) { var i = h.indexOf(Math.max.apply(null, h)); return { lo: LO + BW * i, n: h[i], bg: M.background(n, LO + BW * i, LO + BW * i + BW) }; }
    S.canvas({
      aspect: 0.62, narrow: 1.12, maxHeight: 460,
      label: function () { var q = M.seen(evs[now()], b()); return '1 回の事象の 2 個のミュオンの運動量の矢印と，' + (esum() ? 'エネルギーの和' : '不変質量') + 'のヒストグラム．' + n + ' 回分．この事象のエネルギーの和は ' + Math.round(q[0].E + q[1].E) + ' GeV，不変質量は ' + Math.round(M.invMass(q[0], q[1])) + ' GeV'; },
      draw: function (c, W, H) {
        var small = W < 560, eb = small ? [0, 0, W, H * 0.46] : [0, 0, W * 0.42, H], hb = small ? [46, H * 0.46 + 26, W - 12, H - 42] : [W * 0.42 + 52, 52, W - 16, H - 46];
        var e = evs[now()], q = M.seen(e, b()), rest = e.p, S1 = q[0].E + q[1].E, m = M.invMass(q[0], q[1]);
        /* --- 1 回の事象 */
        var tx = small ? 8 : 14, cx = small ? W * 0.36 : W * 0.21, cy = small ? eb[3] * 0.58 : H * 0.46, rx = small ? W * 0.25 : W * 0.21 - 40, ry = small ? eb[3] * 0.42 - 26 : H * 0.3;
        U.label(c, '1 回の衝突で出た 2 個', tx, small ? 12 : 18, { size: small ? 12.5 : 14.5, bold: true, align: 'left' });
        var sc = rx / 70; q.concat(rest).forEach(function (p) { sc = Math.min(sc, rx / Math.max(1, Math.abs(p.px)), ry / Math.max(1, Math.abs(p.py))); });
        line(c, cx - rx, cy, cx + rx, cy, K.grid, 2); 
        if (b() > 0.005) rest.forEach(function (p) { U.arrow(c, cx, cy, cx + p.px * sc, cy - p.py * sc, { color: K.ghost, width: 2.4, dash: [4, 3] }); });
        var lab = U.labeler(c); lab.block(0, 0, W * 0.6, small ? 21 : 28); if (b() > 0.005) rest.forEach(function (p) { for (var i = 2; i <= 8; i++) { var X = cx + p.px * sc * i / 8, Y = cy - p.py * sc * i / 8; lab.block(X - 5, Y - 5, X + 5, Y + 5); } });
        var names = ['μ^{−}', 'μ^{+}'], col = [K.particle, K.antiparticle];
        q.forEach(function (p, i) { U.arrow(c, cx, cy, cx + p.px * sc, cy - p.py * sc, { color: col[i], width: 3.6 }); });
        c.fillStyle = K.ink; c.beginPath(); c.arc(cx, cy, 4, 0, 7); c.fill();
        /* 「ビームの向き」：線の左下・左上・右下・右上のうち，矢印に掛からない所（どこも掛かるときは，いちばん離れた所） */
        var bt = 'ビームの向き', bw = U.textWidth(c, bt, 11), arr = b() > 0.005 ? q.concat(rest) : q, at = null;
        [[-1, 1], [-1, -1], [1, 1], [1, -1]].forEach(function (s) {
          var x0 = s[0] < 0 ? cx - rx : cx + rx - bw, y0 = cy + s[1] * 11, d = 99;
          arr.forEach(function (p) { for (var i = 0; i <= 20; i++) { var X = cx + p.px * sc * i / 20, Y = cy - p.py * sc * i / 20; d = Math.min(d, Math.hypot(Math.max(x0 - X, 0, X - x0 - bw), Math.max(y0 - 7 - Y, 0, Y - y0 - 7))); } });
          d = Math.min(d, 6); if (!at || d > at.d) at = { d: d, x: x0, y: y0 };
        });
        U.label(c, bt, at.x, at.y, { size: 11, color: K.faint, align: 'left' }); lab.block(at.x, at.y - 6, at.x + bw, at.y + 6);
        q.forEach(function (p, i) { var l = Math.hypot(p.px, p.py), ex = cx + p.px * sc, ey = cy - p.py * sc; lab.add(names[i] + ' ' + Math.round(p.E) + ' GeV', U.clamp(ex + (p.px / l) * 8, small ? 42 : 50, small ? W * 0.66 - 40 : eb[2] - 50), ey - (p.py / l) * 15 + (Math.abs(p.py / l) < 0.35 ? -14 : 0), { size: small ? 11.5 : 13, bold: true, color: col[i]}); });
        var bx = small ? W * 0.68 : 14, by = small ? 24 : H - 84, bs = small ? 11.5 : 13.5, st = Math.min(46, eb[3] - 106);
        var rows = [['エネルギーの和', Math.round(S1) + ' GeV', esum(), K.sub], ['不変質量', Math.round(m) + ' GeV', !esum(), K.accent]];
        rows.forEach(function (R, i) {
          if (small) { U.label(c, R[0], bx, by + 16 + i * st, { size: bs, align: 'left', color: K.sub }); U.label(c, R[1], bx, by + 34 + i * st, { size: 16, align: 'left', bold: true, color: R[3] }); }
          else { U.label(c, R[0], bx, by + i * 27, { size: bs, align: 'left', color: K.sub }); U.label(c, R[1], eb[2] - 18, by + i * 27, { size: 17, align: 'right', bold: true, color: R[3] }); }
        });
        var len = 50 * sc, lx = small ? bx : 14, ly = small ? eb[3] - 14 : H - 24; line(c, lx, ly, lx + len, ly, K.sub, 2); line(c, lx, ly - 4, lx, ly + 4, K.sub, 2); line(c, lx + len, ly - 4, lx + len, ly + 4, K.sub, 2); U.label(c, '50 GeV/*c*', small ? lx : lx + len + 6, small ? ly - 12 : ly, { size: 11, align: 'left', color: K.sub });
        if (!small) line(c, W * 0.42, 12, W * 0.42, H - 12, K.grid, 1.5); else line(c, 8, eb[3], W - 8, eb[3], K.grid, 1.5);
        /* --- ヒストグラム */
        var h = counts(), top = Math.max(8, Math.max.apply(null, h) * 1.18), v = vals()[now()], edges = h.map(function (x, i) { return LO + BW * i; }).concat([HI]);
        var ax = U.axes(c, { box: hb, x: [LO, HI], y: [0, top], xticks: [60, 80, 100, 120, 140, 160, 180], xlabel: esum() ? '2 個のエネルギーの和 [GeV]' : '不変質量 *m* [GeV]', ylabel: '回数' });
        U.label(c, n + ' 回分を積んだ図', hb[2], hb[1] - 13, { size: small ? 12.5 : 14.5, bold: true, align: 'right' });
        ax.bars(edges, h, { color: esum() ? '#7d8b95' : K.accent });
        if (!esum() && n >= 100) { var xs = [], ys = []; for (var x = LO; x <= HI; x += 4) { xs.push(x); ys.push(M.background(n, x - BW / 2, x + BW / 2)); } ax.line(xs, ys, { color: K.bad, width: 2, dash: U.dash.dashed }); U.label(c, 'Z が無ければ，この破線', ax.X(128), Math.min(ax.Y(M.background(n, 127, 129)) - 16, hb[3] - 14), { size: small ? 11 : 12.5, color: K.bad, align: 'left' }); }
        var pk = peak(h); if (!esum() && pk.n > 2.5 * pk.bg && pk.n > 15) U.label(c, 'Z の山', ax.X(pk.lo + BW) + 9, ax.Y(pk.n) + 10, { size: small ? 13 : 15, bold: true, color: K.accent, align: 'left' });
        /* この事象の入る所 */
        if (v >= LO && v < HI) { var X = ax.X(v), Y = ax.Y(h[Math.floor((v - LO) / BW)]); c.save(); c.fillStyle = K.polar; c.beginPath(); c.moveTo(X, Y - 2); c.lineTo(X - 6, Y - 12); c.lineTo(X + 6, Y - 12); c.closePath(); c.fill(); c.restore(); }
        else U.label(c, 'この回は図の外（' + Math.round(v) + ' GeV）→', hb[2] - 4, hb[1] + 14, { size: 11, color: K.polar, align: 'right' });
      }
    });
    S.caption('<b>不変質量</b>：2 個のエネルギーと運動量から計算した，親の質量にあたる値．<b style="color:' + K.polar + '">▼</b> 絵に出ている 1 回が入る所．矢印は運動量（長さが大きさ）．教育用の合成データです．実際の測定ではありません．');
    function fill(from, to, ms, done) { pick = -1; S.anim(ms, function (t) { n = Math.max(1, Math.round(from + (to - from) * (t === 1 ? 1 : Math.pow(t, 2.2)))); }, done); }   /* はじめは 1 回ずつ見えるようにゆっくり */
    S.main('▶ 事象をためる', function () { if (n >= MAXN) { seed++; make(); n = 1; } var f = n === 1 ? 0 : n; fill(f, Math.min(MAXN, f + 1000), 5200); });
    function ico(kind) { return U.svg.html(60, 26, function (g) { var v = kind === 'm' ? [5, 4, 4, 22, 6, 3, 3, 2] : [6, 9, 12, 13, 12, 10, 8, 6]; v.forEach(function (h, i) { U.svg.el(g, 'rect', { x: 4 + i * 6.6, y: 25 - h, width: 5.6, height: h, fill: kind === 'm' ? K.accent : '#7d8b95' }); }); }); }
    S.choice({ id: 'axis', label: '何を横軸にして積む？', value: 'm', options: [{ value: 'm', label: '親の質量', sub: '不変質量' }, { value: 'E', label: 'エネルギーの和', sub: '2 個を足しただけ' }] });
    S.slider({ id: 'obs', label: '見る人の速さ（右へ）', min: 0, max: 0.8, step: 0.05, value: 0, format: function (v) { return v < 0.005 ? '止まっている' : '光速の ' + Math.round(100 * v) + ' %'; } });
    S.readout(function () {
      var h = counts(), p = peak(h);
      return [{ label: 'ためた事象', value: n + ' 回', note: '3 回に 1 回ほどが Z から，残りは無関係な組' },
        { label: 'いちばん高い棒', value: n < 100 ? '—' : p.lo + '〜' + (p.lo + BW) + ' GeV', note: n < 100 ? 'まだ決められません' : p.n + ' 回' }];
    });
    S.reset(function () { seed = 7; make(); n = 1; pick = -1; });
    S.tries([
      { label: '50 回だけためる', look: 'はじめの 50 回だけを積みます．山があると言えるでしょうか．',
        run: function (done) { seed = 7; make(); S.controls.axis.set('m'); S.controls.obs.set(0); fill(0, 50, 3600, done); },
        learned: function () { var h = counts(), p = peak(h); return 'いちばん高い棒でも ' + p.n + ' 回です．それらしい所はありますが，たまたま集まっただけかもしれません．「▶ 事象をためる」を押すと，回数が増えて山がはっきりします．'; } },
      { label: 'エネルギーの和で積むと', look: '同じ 1000 回を，2 個のエネルギーの和で積みます．91 GeV の鋭い山がどう変わるかを見ます．',
        run: function (done) { seed = 7; make(); S.controls.axis.set('E'); S.controls.obs.set(0); fill(0, 1000, 4200, done); },
        learned: '鋭かった山は低くなり，右へ広がりました．Z が動いていると，2 個のエネルギーの和は，その運動の分だけ大きくなるからです．運動の分を差し引いたものが不変質量で，親の質量がそのまま出ます．' },
      { label: '動きながら見ると', look: '見る人が右へ動き出します．2 本の矢印とエネルギーの和，そして不変質量の数字を見比べます．',
        run: function (done) { seed = 7; make(); n = 1000; pick = good(); S.controls.axis.set('m'); S.controls.obs.set(0); S.anim(3000, function (t) { S.controls.obs.set(0.6 * U.ease(t)); }, done); },
        learned: function () { var e = evs[good()], a = M.seen(e, 0), q = M.seen(e, 0.6); return '矢印は変わり，エネルギーの和は ' + Math.round(a[0].E + a[1].E) + ' GeV から ' + Math.round(q[0].E + q[1].E) + ' GeV へ変わりました．不変質量は ' + Math.round(M.invMass(q[0], q[1])) + ' GeV のままで，積んだ図も変わりません．だれが見ても同じ値になるので「不変」と呼びます．'; } }
    ]);
    function good() { for (var i = 0; i < evs.length; i++) { var e = evs[i], p = e.p[0], q = e.p[1]; if (e.sig && Math.abs(e.m0 - M.MZ) < 0.4 && Math.abs(p.py) > 28 && Math.abs(p.px + q.px) < 25 && Math.abs(p.px) > 15) return i; } return 0; }
  }

  EPPUI.boot({
    name: 'kinematics', title: '衝突と崩壊の運動学', lead: '粒子をぶつける，粒子が壊れる，壊れた粒子を見つける．3 つの場面を，エネルギーと運動量の保存だけで見ます．',
    links: [{ href: '../ch04_relativistic_kinematics.html#sec4-4', label: '本文 4.4 節' }, { href: '../ch04_relativistic_kinematics.html#sec4-5', label: '本文 4.5 節' }, { href: '../ch04_relativistic_kinematics.html#sec4-3-2', label: '本文 4.3.2 項' }],
    scenes: [
      { key: 'collide', tab: '粒子をぶつける', title: 'ぶつけ方で，使えるエネルギーはどう変わる？', lead: '同じ陽子ビームを，止まった陽子に当てる場合（左）と，正面からぶつけ合う場合（右）を比べます．新しい粒子を作れるのはどちらでしょうか．', setup: setupCollide },
      { key: 'decay', tab: '粒子が壊れる', title: '飛んでいる粒子が壊れると，どちらへ飛び出す？', lead: '同じ崩壊を，親の粒子と一緒に動く人（左）と，実験室に立つ人（右）が見ます．壊れる前の粒子を親，出てきた粒子を娘と呼びます．', setup: setupDecay },
      { key: 'mass', tab: '消えた粒子を探す', title: '消えた粒子を，残った 2 個から見つけられる？', lead: 'Z 粒子はすぐに壊れ，2 個のミュオンになることがあります．ミュオンが 2 個出た衝突だけを集め，その 2 個から計算した値を 1 回ずつ積みます．', setup: setupMass }
    ]
  });
})();
