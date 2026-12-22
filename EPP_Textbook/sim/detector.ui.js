/* detector.ui.js — 飛跡・検出器の層・電磁シャワーの絵と操作 */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_DETECTOR, K = U.color, PHOTON = '#b9770e', DROP = '#5d7f95';
  function path(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function wave(c, x0, y0, x1, y1, amp, lam) {                       /* 光子の波線 */
    var L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = Math.max(1, Math.round(L / lam)), p = [], i;
    for (i = 0; i <= n * 10; i++) { var s = i / (n * 10), a = amp * Math.sin(2 * Math.PI * n * s); p.push([x0 + s * L * ux - a * uy, y0 + s * L * uy + a * ux]); }
    path(c, p);
  }
  function ball(c, x, y, r, anti) { c.save(); c.lineWidth = 2.5; c.strokeStyle = anti ? K.antiparticle : K.particle; c.fillStyle = anti ? '#fff' : K.particle; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.restore(); }
  function cm(x) { return x < 100 ? U.html(U.fmt(x, 2)) + ' cm' : U.html(U.fmt(x / 100, 2)) + ' m'; }

  /* =================================================================
     場面 1：磁場の中で曲がる飛跡
     ================================================================= */
  function setupTrack(S) {
    var t = 1, last = null, ghost = null, rival = false, H_CM = 24;       /* t：進み．ghost：前に飛ばした条件．rival：上から来た e⁻ を重ねる */
    function now() { return { who: S.get('who'), Bz: Number(S.get('dir')) * S.get('B'), p: S.get('p') / 1000, plate: S.get('plate') === 'on' }; }
    function same(a, b) { return a && b && a.who === b.who && a.Bz === b.Bz && a.p === b.p && a.plate === b.plate; }
    function geo(o, w, extra) { return M.track(Object.assign({ p: o.p, q: M.PARTICLES[o.who].q, Bz: o.Bz, w: w, h: H_CM, plate: o.plate }, extra)); }
    function go(done) { ghost = same(last, now()) ? ghost : last; last = now(); S.anim(2000, function (u) { t = u; }, done); }
    function changed() { rival = false; t = 1; ghost = last; }
    function turn(o) { return M.side(M.PARTICLES[o.who].q, o.Bz) > 0 ? '左' : '右'; }
    function far(o) { return o.plate && M.reaches(o.p, o.Bz, H_CM); }                  /* 鉛の板まで届くか */
    function pick(p, s) { var i = 0; while (i < p.length - 1 && p[i].s < s) i++; return p[i]; }

    S.canvas({
      aspect: 0.64, narrow: 0.92, maxHeight: 470,
      label: function () { var o = now(); return '霧箱を正面から見た絵．磁場は' + (o.Bz < 0 ? '奥向き' : '手前向き') + '．' + M.PARTICLES[o.who].ja + 'が下から上へ進み，進む向きの' + turn(o) + 'へ曲がる．曲率半径は約 ' + U.plain(U.fmt(M.radius(o.p, o.Bz), 2)) + ' cm' + (far(o) ? '．中央の鉛の板を抜けた後は，曲がりがきつくなる' : o.plate ? '．鉛の板まで届かずに曲がって戻る' : ''); },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11.5 : 13, top = 30, bot = 24, k = (H - top - bot) / H_CM, w = (W - 16) / k, o = now(), P = M.PARTICLES[o.who];
        var X = function (x) { return W / 2 + x * k; }, Y = function (y) { return H - bot - y * k; }, L = 8, R = W - 8, i, j;
        c.fillStyle = '#eef3f6'; c.fillRect(L, top, R - L, H - top - bot); c.strokeStyle = '#8fa3ad'; c.lineWidth = 2; c.strokeRect(L, top, R - L, H - top - bot);
        /* 磁場の印 */
        var st = small ? 62 : 84, nx = Math.floor((R - L) / st), ny = Math.floor((H - top - bot) / st);
        c.save(); c.globalAlpha = 0.3; for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) U.dirMark(c, L + (R - L) * (i + 0.5) / nx, top + (H - top - bot) * (j + 0.5) / ny, o.Bz > 0 ? 'out' : 'in', { r: small ? 6 : 7.5, color: K.axial }); c.restore();
        U.dirMark(c, 20, 15, o.Bz > 0 ? 'out' : 'in', { r: 8, color: K.axial });
        U.label(c, '磁場 **B**：' + (o.Bz > 0 ? '手前向き（紙面の裏から表へ）' : '奥向き（紙面の表から裏へ）'), 34, 15, { align: 'left', size: fs, bold: true, color: K.axial });
        /* 鉛の板 */
        if (o.plate) { var ph = M.ANDERSON.plate * k; c.fillStyle = '#6b7780'; c.fillRect(L + 1, Y(H_CM / 2) - ph / 2, R - L - 2, ph); U.label(c, '鉛の板 6 mm', R - 8, Y(H_CM / 2) - ph / 2 - 11, { align: 'right', size: fs, bold: true, color: '#4b555c' }); }
        c.save(); c.beginPath(); c.rect(L, top, R - L, H - top - bot); c.clip();
        /* 前の条件 */
        if (ghost && !same(ghost, o) && !rival) {
          var gp = geo(ghost, w), GP = M.PARTICLES[ghost.who], over = GP.q === P.q && ghost.Bz === o.Bz && ghost.p === o.p && ghost.plate === o.plate, off = over ? 3 * M.side(P.q, o.Bz) : 0;
          /* 同じ道筋に重なるときは，横に 3 cm ずらして霧の粒の濃さを見比べる */
          if (over) drops(c, gp, ghost, 1e9, '#8a95a0', off); else { c.strokeStyle = '#8a95a0'; c.lineWidth = 2; c.setLineDash(U.dash.dashed); path(c, gp.map(function (q) { return [X(q.x), Y(q.y)]; })); c.setLineDash([]); }
          var ge = pick(gp, (over ? 0.35 : 0.86) * gp[gp.length - 1].s), gR = over ? off > 0 : X(ge.x) > W / 2;
          U.label(c, (over && !tiny ? '横にずらした前の飛跡（' : '前の飛跡（') + GP.name + '）', X(ge.x + off) + (gR ? 12 : -12), Y(ge.y) + (over ? 0 : 16), { size: small ? 11 : 12, color: K.sub, align: gR ? 'left' : 'right', box: [L, top, R, H - bot] });
        }
        /* 上から来た電子（板の下で曲がりがきつい） */
        if (rival && t === 1) {
          var rp = geo({ who: 'e-', Bz: o.Bz, p: o.p, plate: true }, w, { dir: -1 }); c.strokeStyle = K.bad; c.lineWidth = 2.5; c.setLineDash(U.dash.dashed); path(c, rp.map(function (q) { return [X(q.x), Y(q.y)]; })); c.setLineDash([]);
          var r1 = pick(rp, 0.12 * rp[rp.length - 1].s), r2 = pick(rp, 0.12 * rp[rp.length - 1].s + 1.6); U.arrow(c, X(r1.x), Y(r1.y), X(r2.x), Y(r2.y), { color: K.bad, width: 2.5, head: 12 });
        }
        /* 霧の粒：間隔は β² に比例（濃さ 1/β²．10 倍で頭打ち） */
        function drops(c, tr, o, f, col, off) {
          var end = tr[tr.length - 1].s, b = M.beta(o.p, M.PARTICLES[o.who].m), r = U.rng(5), gap = 0.42 / Math.min(10, M.ionize(b)), s = 0, j = 0;
          c.fillStyle = col;
          while (s < end && s <= f) {
            var dr = r.normal(), dx = r.normal(); while (j < tr.length - 1 && tr[j].s < s) j++;
            if (tr[j].part !== 1) { c.beginPath(); c.arc(X(tr[j].x + off + 0.05 * dr), Y(tr[j].y + 0.05 * dx), small ? 1.5 : 2, 0, 7); c.fill(); }
            s += gap * (0.6 + 0.8 * r());
          }
        }
        var tr = geo(o, w), S1 = tr[tr.length - 1].s, f = t * S1; drops(c, tr, o, f, DROP, 0);
        /* 飛んでいる粒子と，その場の速度・力の矢印 */
        var stopS = (far(o) ? 0.32 * tr.filter(function (q) { return q.part === 0; }).pop().s : Math.min(0.42 * S1, M.radius(o.p, o.Bz) < 5 ? 0.25 * M.radius(o.p, o.Bz) : S1)), probe = pick(tr, Math.min(f, stopS)), v = [Math.cos(probe.phi), Math.sin(probe.phi)], F = M.force(P.q, [v[0], v[1], 0], Math.sign(o.Bz)), px = X(probe.x), py = Y(probe.y), al = small ? 44 : 58;
        c.restore();
        U.arrow(c, px, py, px + al * F[0], py - al * F[1], { color: K.good, width: 4, label: '力 **F**', labelOpt: { size: fs, bold: true, box: [0, 0, W, H - bot + 1] } });
        U.arrow(c, px, py, px + al * v[0], py - al * v[1], { color: K.polar, width: 4, label: '速度 **v**', labelOpt: { size: fs, bold: true } });
        ball(c, px, py, t < 1 && f > stopS ? 2.5 : small ? 5 : 6, o.who === 'e+');
        if (t < 1 && f > stopS) { var h = pick(tr, f); ball(c, X(h.x), Y(h.y), small ? 5 : 6, o.who === 'e+'); }
        U.label(c, P.name, px + (F[0] > 0 ? -16 : 16), py > H - bot - 22 ? py - 10 : py + 12, { size: small ? 14 : 16, bold: true, color: o.who === 'e+' ? '#8a5a00' : K.particle });
        if (o.plate && !far(o)) (tiny ? ['この運動量では，', '板まで届かずに曲がって戻ります'] : ['この運動量では，板まで届かずに曲がって戻ります']).forEach(function (s, i) { U.label(c, s, tiny ? 16 : W / 2, tiny ? top + 14 + 16 * i : Y(H_CM * 0.75), { align: tiny ? 'left' : 'center', size: small ? 12 : 14, bold: true, color: K.bad }); });
        if (far(o)) {
          var R0 = M.radius(o.p, o.Bz), R1 = R0 * M.ANDERSON.after / M.ANDERSON.before, right = turn(o) === '左', lx = right ? W / 2 + 16 : W / 2 - 16, la = right ? 'left' : 'right';
          U.label(c, (tiny ? '後：半径 ' : '板の後：半径 ') + U.plain(U.fmt(R1, 2)) + ' cm', tiny && !right ? W / 2 - 24 : lx, Y(H_CM * (tiny ? 0.65 : 0.62)), { align: la, size: fs, bold: true });
          U.label(c, (tiny ? '前：半径 ' : '板の前：半径 ') + U.plain(U.fmt(R0, 2)) + ' cm', tiny && !right ? W / 2 - 24 : lx, Y(H_CM * (tiny ? 0.44 : 0.40)), { align: la, size: fs, bold: true });
          if (rival && t === 1) U.label(c, tiny ? '破線：上から来た e^{−}' : '破線：e^{−} が上から来た場合', right !== tiny ? 16 : W - 12, top + 14, { align: right !== tiny ? 'left' : 'right', size: fs, color: K.bad, bold: true });
        }
        /* 物差し */
        c.strokeStyle = K.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(R - 5 * k, H - 11); c.lineTo(R, H - 11); c.moveTo(R - 5 * k, H - 15); c.lineTo(R - 5 * k, H - 7); c.moveTo(R, H - 15); c.lineTo(R, H - 7); c.stroke();
        U.label(c, '5 cm', R - 5 * k - 8, H - 11, { align: 'right', size: small ? 11 : 12 });
        U.label(c, '↑ 粒子は下から入る', 10, H - 11, { align: 'left', size: small ? 11 : 12, color: K.sub });
      }
    });
    function caption() { S.caption('点は霧の粒（飛跡）．矢印は向きだけを表します．飛跡の形と半径は 5 cm の物差しと同じ縮尺です．' + (S.get('plate') === 'on' ? '<b>教育用の模型で，Anderson の写真の再現ではありません．</b>' : '')); }
    S.main('▶ 粒子を飛ばす', function () { rival = false; go(); });
    S.choice({ id: 'who', label: '飛ばす粒子', value: 'e-', options: ['e-', 'e+', 'mu-', 'pi+', 'p'].map(function (k) { var P = M.PARTICLES[k]; return { value: k, label: U.html(P.name), sub: P.ja }; }), onChange: changed });
    S.slider({ id: 'p', label: '運動量 <i>p</i>', min: 20, max: 1000, value: 100, log: true, format: function (v) { return U.html(U.fmt(v, 3)) + ' MeV/<i>c</i>'; }, onChange: changed });
    S.slider({ id: 'B', label: '磁場の強さ <i>B</i>', min: 0.5, max: 4, step: 0.1, value: 1.5, format: function (v) { return v.toFixed(1) + ' T'; }, onChange: changed });
    S.choice({ id: 'dir', label: '磁場の向き', value: '-1', options: [{ value: '-1', label: '⊗ 奥向き' }, { value: '1', label: '⊙ 手前向き' }], onChange: changed });
    S.choice({ id: 'plate', label: '霧箱の中', value: 'off', options: [{ value: 'off', label: '何も置かない' }, { value: 'on', label: '鉛の板を置く' }], onChange: changed });
    S.readout(function () {
      caption();
      var o = now(), P = M.PARTICLES[o.who], R = M.radius(o.p, o.Bz), b = M.beta(o.p, P.m);
      return [{ label: '曲がる向き（進む向きに対して）', value: turn(o) + 'へ', note: P.q > 0 ? '電荷は正です' : '電荷は負です' },
        { label: '円の半径（曲率半径 <i>ρ</i>）', value: far(o) ? cm(R) + ' → ' + cm(R * M.ANDERSON.after / M.ANDERSON.before) : '約 ' + cm(R), note: far(o) ? '鉛の板の前 → 後（どの粒子も 63 → 23 の割合で減るとした模型）' : o.plate ? '小さすぎて，鉛の板まで届きません' : '大きいほど，まっすぐに近い飛跡です' },
        { label: '速さ', value: b > 0.995 ? 'ほぼ光速' : '光速の約 ' + U.html(U.fmt(100 * b, 2)) + ' %', note: '遅い粒子ほど，霧の粒が濃くなります' }];
    });
    S.reset(function () { t = 1; rival = false; ghost = null; last = now(); });
    function set(who, p, B, dir, plate) { S.controls.who.set(who); S.controls.p.set(p); S.controls.B.set(B); S.controls.dir.set(dir); S.controls.plate.set(plate); }
    function versus(a, b, done) { rival = false; set.apply(null, a); last = now(); ghost = null; set.apply(null, b); go(done); }
    S.tries([
      { label: '電荷の符号を逆にすると？', look: '電子の飛跡（灰色の破線）と，陽電子の飛跡を比べます．運動量と磁場は同じです．',
        run: function (done) { versus(['e-', 100, 1.5, '-1', 'off'], ['e+', 100, 1.5, '-1', 'off'], done); },
        learned: '曲がり具合は同じで，向きだけが左右逆になりました．曲がる向きから電荷の符号が，半径から運動量が読み取れます．' },
      { label: '陽電子と陽子は見分けられる？', look: '同じ運動量の陽電子（灰色）と陽子です．曲がり方と，霧の粒の濃さを見ます．灰色は横にずらしてあります．',
        run: function (done) { versus(['e+', 100, 1.5, '-1', 'off'], ['p', 100, 1.5, '-1', 'off'], done); },
        learned: function () { return '曲がり方は同じです．違うのは粒の濃さで，光速の約 ' + U.html(U.fmt(100 * M.beta(0.1, M.PARTICLES.p.m), 2)) + ' % しかない陽子は，ほぼ光速の陽電子よりずっと濃くなります．曲がり方と濃さの両方を見ると，重さの見当がつきます．'; } },
      { label: '鉛の板 1 枚で正体をあばく', look: 'Anderson が陽電子を見つけたときの数値です．板の下と上で，どちらの曲がりがきついかを見ます．',
        run: function (done) { set('e+', 63, 1.5, '-1', 'on'); last = null; ghost = null; rival = true; go(done); },
        learned: '板の上のほうがきつく曲がるので，粒子は板でエネルギーを失い，下から上へ進んだと分かります．その向きで左へ曲がるのは正の電荷です．もし電子が上から来たのなら，破線のように板の下がきつくなるはずです．' }
    ]);
    last = now();
  }

  /* =================================================================
     場面 2：層を重ねて粒子を見分ける
     ================================================================= */
  function setupLayers(S) {
    var NAMES = { 'e-': 'e^{−}', gamma: 'γ', 'mu-': 'μ^{−}', 'pi+': 'π^{+}', n: 'n', nu: 'ν' }, JA = { 'e-': '電子', gamma: '光子', 'mu-': 'ミュオン', 'pi+': 'π 中間子', n: '中性子', nu: 'ニュートリノ' };
    var LN = { track: '飛跡検出器', ecal: '電磁カロリメータ', hcal: 'ハドロンカロリメータ', muon: 'ミュオン検出器' };
    /* 層の内側と外側（検出器の半径を 1 とする．模式） */
    var BAND = { track: [0.07, 0.31], ecal: [0.34, 0.48], hcal: [0.51, 0.74], muon: [0.77, 0.99] }, FILL = { track: '#eaf2f7', ecal: '#fbf0dc', hcal: '#ece4ee', muon: '#e4f0ec' };
    var t = 1, shots = [{ k: 'e-', a: 0.06 }], quiz = null, seed = 3, answer = null, round = 0, bag = [];         /* quiz：隠した粒子．answer：null，'ok'，'ng' */
    var hiddenNow = function () { return quiz !== null && answer !== 'ok'; };

    /* 道筋：飛跡検出器の中だけ磁場で曲がる（半径は模式）．r は中心からの距離 */
    function route(shot) {
      var q = M.KINDS[shot.k].q, k = M.side(q || 1, -1) * (q ? 0.75 : 0), x = 0, y = 0, f = shot.a, out = [], ds = 0.004, r = 0;
      while (r < 1.06 && out.length < 400) { out.push({ x: x, y: y, r: r }); if (r < BAND.track[1]) f += k * ds; x += ds * Math.cos(f); y += ds * Math.sin(f); r = Math.hypot(x, y); }
      return out;
    }
    function atR(p, r) { for (var i = 0; i < p.length - 1; i++) if (p[i].r >= r) return Object.assign({ f: Math.atan2(p[i + 1].y - p[i].y, p[i + 1].x - p[i].x) }, p[i]); return p[p.length - 1]; }
    function fire(list, done) { shots = list; t = 0; S.anim(1900, function (u) { t = u; }, done); }

    S.canvas({
      aspect: 0.6, narrow: 0.98, maxHeight: 460,
      label: function () { return '検出器の断面．左の衝突点から右へ，飛跡検出器，電磁カロリメータ，ハドロンカロリメータ，ミュオン検出器の順に層が重なる．' + shots.map(function (s) { return (hiddenNow() ? '正体を隠した粒子' : JA[s.k]) + '：' + ends(s.k) + '，' + trail(s.k); }).join('．'); },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11 : 13, x0 = small ? 16 : 30, R = W - x0 - 8, y0 = 42, y1 = H - 10 - 21 * shots.length, rows = shots.length, yc = (y0 + y1) / 2, hid = hiddenNow();
        var X = function (p) { return x0 + p.x * R; }, Y = function (p) { return yc - p.y * R; }, front = t * 1.06;
        c.save(); c.beginPath(); c.rect(2, y0, W - 4, y1 - y0); c.clip(); c.fillStyle = '#f7f8f8'; c.fillRect(0, y0, W, y1 - y0);
        M.LAYERS.forEach(function (l) { var b = BAND[l]; c.beginPath(); c.arc(x0, yc, b[1] * R, -1.57, 1.57); c.arc(x0, yc, b[0] * R, 1.57, -1.57, true); c.closePath(); c.fillStyle = FILL[l]; c.fill(); c.strokeStyle = '#a9b6bc'; c.lineWidth = 1.2; c.stroke(); });
        /* 層の中の構造：シリコンの薄い板，結晶の仕切り，吸収体の板，ミュオンの検出面 */
        function arcs(rs, col, lw) { c.strokeStyle = col; c.lineWidth = lw; rs.forEach(function (r) { c.beginPath(); c.arc(x0, yc, r * R, -1.57, 1.57); c.stroke(); }); }
        var SI = [0.09, 0.13, 0.17, 0.21, 0.25, 0.29], MU = [0.80, 0.86, 0.92, 0.97]; arcs(SI, '#b7ccd8', 1.5); arcs([0.55, 0.59, 0.63, 0.67, 0.71], '#d3c6d8', 2); arcs(MU, '#a9cdc0', 2.5);
        c.strokeStyle = '#ead9b6'; c.lineWidth = 1; for (var q = -30; q <= 30; q++) { var an = q * 0.05; c.beginPath(); c.moveTo(x0 + 0.34 * R * Math.cos(an), yc + 0.34 * R * Math.sin(an)); c.lineTo(x0 + 0.48 * R * Math.cos(an), yc + 0.48 * R * Math.sin(an)); c.stroke(); }
        U.dirMark(c, x0 + 0.19 * R, y1 - (small && !tiny ? 40 : 34), 'in', { r: small ? 7 : 9, color: K.axial }); U.label(c, '**B** 奥向き', x0 + 0.19 * R, y1 - (tiny ? 12 : 14), { size: small ? 11 : 12, color: K.axial });

        shots.forEach(function (s, si) {
          var k = M.KINDS[s.k], p = route(s), end = k.ecal === 'shower' ? 0.355 : k.hcal === 'shower' ? 0.53 : 1.06, vis = p.filter(function (z) { return z.r <= Math.min(front, end); }), pts = vis.map(function (z) { return [X(z), Y(z)]; });
          /* 道筋：電荷があれば実線，光子は波線，ほかの見えない粒子は破線．クイズの間は隠す */
          if (!hid && pts.length > 1) {
            if (s.k === 'gamma') { c.strokeStyle = PHOTON; c.lineWidth = 1.8; wave(c, pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1], 3.5, 13); }
            else { c.strokeStyle = k.q ? K.particle : '#7d8890'; c.lineWidth = k.q ? 2.2 : 1.8; c.setLineDash(k.q ? [] : U.dash.dashed); path(c, pts); c.setLineDash([]); }
          }
          var dot = function (r, rad, col) { if (r > front) return; var z = atR(p, r); c.fillStyle = col; c.beginPath(); c.arc(X(z), Y(z), rad, 0, 7); c.fill(); };
          if (k.ecal) shower(c, 'ecal', k.ecal, p, si); if (k.hcal) shower(c, 'hcal', k.hcal, p, si);
          if (k.track) SI.forEach(function (r) { dot(r, small ? 3.2 : 4.2, '#c0392b'); });
          if (k.muon) MU.forEach(function (r) { dot(r, small ? 4 : 5.5, '#c0392b'); });
          /* 名札 */
          if (!hid && t > 0.25) { var z = atR(p, 0.20), up = s.a > -0.1 ? -1 : 1; U.label(c, NAMES[s.k], X(z), Y(z) + up * (small ? 17 : 22), { size: small ? 15 : 18, bold: true, color: s.k === 'gamma' ? '#8a5a00' : K.particle }); }
        });
        /* 重なり合う粒の束：入口から奥へ広がる短い線 */
        function shower(c, l, mode, p, si) {
          var b = BAND[l], em = l === 'ecal';
          if (mode === 'trace') { [0.25, 0.5, 0.75].forEach(function (u) { var r = b[0] + u * (b[1] - b[0]); if (r > front) return; var z = atR(p, r); c.fillStyle = '#c0392b'; c.beginPath(); c.arc(X(z), Y(z), small ? 1.8 : 2.4, 0, 7); c.fill(); }); return; }
          var r0 = em ? 0.355 : 0.53, z0 = atR(p, r0), rn = U.rng(100 * seed + si * 7 + (em ? 1 : 2)), dep = b[1] - r0 - 0.01, wid = em ? 0.018 : 0.05, n = em ? 90 : 80, i;
          c.save(); c.beginPath(); c.arc(x0, yc, b[1] * R, -1.57, 1.57); c.arc(x0, yc, b[0] * R, 1.57, -1.57, true); c.clip(); c.strokeStyle = em ? '#c96a00' : '#6d4c7d'; c.lineWidth = small ? 1.1 : 1.5; c.globalAlpha = 0.75;
          for (i = 0; i < n; i++) {
            var u = Math.pow(rn(), 1.1) * 0.86, a = rn.normal(), d = 0.035 + 0.05 * rn(), g = 0.35 * rn.normal(), sx = u * dep, sy = U.clamp(a, -2.2, 2.2) * wid * (0.25 + 1.5 * u) * (u > 0.8 ? 0.7 : 1), ex = Math.min(dep, sx + d * Math.cos(g)), ey = sy + d * Math.sin(g) + 0.2 * sy;
            if (r0 + sx > front) continue;
            var cf = Math.cos(z0.f), sf = Math.sin(z0.f), A = { x: z0.x + sx * cf - sy * sf, y: z0.y + sx * sf + sy * cf }, B = { x: z0.x + ex * cf - ey * sf, y: z0.y + ex * sf + ey * cf };
            c.beginPath(); c.moveTo(X(A), Y(A)); c.lineTo(X(B), Y(B)); c.stroke();
          }
          c.restore();
        }
        c.fillStyle = K.bad; c.beginPath(); for (q = 0; q < 16; q++) { var rr = q % 2 ? 4 : 9; c.lineTo(x0 + rr * Math.cos(q * Math.PI / 8), yc + rr * Math.sin(q * Math.PI / 8)); } c.closePath(); c.fill();
        U.label(c, '衝突点', x0, yc + (small ? 24 : 28), { size: small ? 11 : 12, color: K.bad, bold: true });
        /* ニュートリノ：足りない運動量（ビームに垂直な面内のつり合い） */
        if (t === 1 && !hid) shots.forEach(function (s) {
          if (s.k !== 'nu') return; var z = atR(route(s), 0.60); U.label(c, small ? '痕なし' : 'どの層にも痕がない', X(z), Y(z) + (s.a > -0.02 ? 20 : 26), { size: fs, bold: true, color: K.sub });
          var bw = tiny ? 166 : small ? 188 : 268, bh = tiny ? 68 : small ? 76 : 100, bx = W - bw - 5, by = y0 + (tiny ? 3 : 5), ox = bx + bw / 2, oy = by + bh * (tiny ? 0.62 : 0.52), len = bw * (tiny ? 0.22 : 0.35), dx = len * Math.cos(z.f), dy = len * Math.sin(z.f);
          c.fillStyle = 'rgba(255,255,255,.96)'; c.strokeStyle = '#8fa3ad'; c.lineWidth = 1.2; c.beginPath(); c.rect(bx, by, bw, bh); c.fill(); c.stroke();
          (tiny ? ['ビームに垂直な', '運動量の和は 0 のはず'] : ['ビームに垂直な運動量の和は 0 のはず']).forEach(function (s, i) { U.label(c, s, ox, by + (small ? 11 : 14) + 12 * i, { size: small ? 10.5 : 13, bold: true, halo: false }); });
          U.arrow(c, ox, oy, ox - dx, oy + dy, { color: K.polar, width: small ? 3 : 4 }); U.arrow(c, ox, oy, ox + dx, oy - dy, { color: K.polar, width: small ? 2.5 : 3, dash: U.dash.dashed });
          c.fillStyle = K.bad; c.beginPath(); c.arc(ox, oy, 3.5, 0, 7); c.fill();
          U.label(c, '見えた粒子の和', bx + bw * 0.26, by + bh - (small ? 10 : 13), { size: small ? 11 : 13, bold: true, color: K.polar, halo: false }); U.label(c, '足りない分＝ν', bx + bw * 0.75, by + bh - (small ? 10 : 13), { size: small ? 11 : 13, bold: true, color: K.polar, halo: false });
        });
        c.restore();
        /* 層の名前と，反応の灯り */
        [['track', '飛跡', '検出器'], ['ecal', '電磁', 'カロリメータ'], ['hcal', 'ハドロン', 'カロリメータ'], ['muon', 'ミュオン', '検出器']].forEach(function (m) {
          var b = BAND[m[0]], x = x0 + R * (b[0] + b[1]) / 2 + (m[0] === 'ecal' && small && !tiny ? -4 : 0);
          U.label(c, m[1], x, 12, { size: fs, bold: true }); if (W >= 350 || m[2] !== 'カロリメータ') U.label(c, m[2], x, 28, { size: fs, bold: true }); else if (m[0] === 'ecal') U.label(c, '─ カロリメータ ─', x0 + R * 0.53, 28, { size: fs, bold: true });   /* 幅が狭いときは 2 つの層で 1 つの名前 */
          /* 粒子ごとに 1 段．塗りつぶし＝ここで止まる，輪に点＝通った痕だけ，空の輪＝痕なし */
          shots.forEach(function (s, j) {
            var st = front > b[0] + 0.03 ? M.state(s.k, m[0]) : 'none', y = y1 + 15 + 21 * j, tx = st === 'stop' ? '止まる' : st === 'pass' ? '通過' : '痕なし', w = U.textWidth(c, tx, tiny ? 10 : small ? 11 : 13, st !== 'none'), xi = x - (w + (tiny ? 11 : 14)) / 2 + (tiny ? 4 : 5), on = st !== 'none';
            c.beginPath(); c.arc(xi, y, tiny ? 4 : small ? 5 : 6, 0, 7); c.fillStyle = st === 'stop' ? '#c0392b' : '#fff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = on ? '#c0392b' : '#a9b6bc'; c.stroke();
            if (st === 'pass') { c.beginPath(); c.arc(xi, y, tiny ? 1.8 : 2.2, 0, 7); c.fillStyle = '#c0392b'; c.fill(); }
            U.label(c, tx, xi + (tiny ? 7 : 9), y, { align: 'left', size: tiny ? 10 : small ? 11 : 13, bold: on, color: on ? '#a02a1e' : K.sub });
          });
        });
        if (rows > 1 || !hid) shots.forEach(function (s, j) { U.label(c, NAMES[s.k], small ? 4 : 16, y1 + 15 + 21 * j, { align: 'left', size: small ? 13 : 16, bold: true, color: s.k === 'gamma' ? '#8a5a00' : K.particle }); });
        else U.label(c, '？', small ? 4 : 16, y1 + 15, { align: 'left', size: small ? 13 : 16, bold: true });
      }
    });
    S.caption('検出器をビームに垂直に切った断面の右側だけを描いた模式図です（厚さと曲がりは誇張）．下の段は粒子ごとの痕です．<b style="color:#c0392b">●</b> 通った痕　<b style="color:#c96a00">橙の線</b> 電磁シャワー　<b style="color:#6d4c7d">紫の線</b> ハドロンのシャワー　破線は検出器には見えない道筋．');
    function ends(k) { var l = M.stopAt(k); return l ? LN[l] + 'で止まる' : '止まらない'; }
    function trail(k) { var p = M.passed(k); return '通った痕：' + (p.length === 4 ? '4 つの層すべて' : p.length ? p.map(function (l) { return LN[l]; }).join('と') : 'なし') + (k === 'nu' ? '．運動量のつり合いだけが崩れます' : ''); }
    var HINT = { 'e-': '飛跡があり，電磁カロリメータで止まる', gamma: '飛跡がなく，電磁カロリメータで止まる', 'mu-': 'いちばん外まで突き抜ける', 'pi+': '飛跡があり，ハドロンカロリメータで止まる', n: '飛跡がなく，ハドロンカロリメータで止まる', nu: '痕がなく，運動量のつり合いだけが崩れる' };

    var main = S.main('▶ 粒子を撃つ', function () { if (hiddenNow()) { fire(shots); return; } quiz = null; answer = null; var k = S.get('who') || 'e-'; S.controls.who.set(k); seed += 1; fire([{ k: k, a: 0.06 }]); });
    function icon(k) { return U.svg.html(54, 16, function (g) {
      if (k === 'gamma') { for (var d = 'M4 8', i = 1; i <= 46; i++) d += 'L' + (4 + i) + ' ' + (8 - 4 * Math.sin(i * 0.55)).toFixed(1); U.svg.el(g, 'path', { d: d, fill: 'none', stroke: PHOTON, 'stroke-width': 2 }); }
      else U.svg.el(g, 'line', Object.assign({ x1: 4, y1: 8, x2: 50, y2: 8, stroke: M.KINDS[k].q ? K.particle : '#7d8890', 'stroke-width': 2.4 }, M.KINDS[k].q ? {} : { 'stroke-dasharray': '6 4' })); }); }
    S.choice({ id: 'who', label: '粒子（クイズのときは答え）', value: 'e-', options: Object.keys(M.KINDS).map(function (k) { return { value: k, label: U.html(NAMES[k]), sub: JA[k], icon: icon(k) }; }),
      onChange: function (v) { if (hiddenNow()) { answer = v === quiz ? 'ok' : 'ng'; t = 1; return; } quiz = null; answer = null; shots = [{ k: v, a: 0.06 }]; t = 1; } });
    S.button('？ 粒子当てクイズ', function () { if (!bag.length) { bag = M.deal(U.rng(40 + round), quiz); round += 1; } var k = bag.shift(); quiz = k; answer = null; seed += 1; S.controls.who.set(null); fire([{ k: k, a: 0.06 }]); });
    S.readout(function () {
      if (hiddenNow()) return [{ label: 'この痕は何の粒子？', value: answer === 'ng' ? 'ちがいます' : '札で答える', note: answer === 'ng' ? 'もう一度，どの層に痕があるかを見てください' : t < 1 ? '粒子が 1 個，通っています' : '粒子は 1 個，通り終わりました．痕が無いことも手がかりです' }];
      var out = quiz !== null ? [{ label: 'クイズの答え', value: '正解！ ' + JA[quiz], note: HINT[quiz] }] : [];
      if (quiz === null) shots.slice(0, 2).forEach(function (s) { out.push({ label: JA[s.k] + '（' + U.html(NAMES[s.k]) + '）', value: ends(s.k), note: trail(s.k) }); });
      return out;
    });
    S.reset(function () { t = 1; seed = 3; quiz = null; answer = null; round = 0; bag = []; shots = [{ k: 'e-', a: 0.06 }]; });
    function pair(a, b, done) { quiz = null; answer = null; seed = 3; S.controls.who.set(null); fire([{ k: a, a: M.KINDS[a].q > 0 ? -0.03 : 0.13 }, { k: b, a: -0.22 }], done); }
    S.tries([
      { label: '電子と光子を見分ける', look: '上が電子，下が光子です．どの層で違いが出るかを見ます．', run: function (done) { pair('e-', 'gamma', done); },
        learned: '電磁カロリメータでの止まり方は同じです．違いは飛跡で，電荷をもたない光子は飛跡検出器を素通りします．' },
      { label: 'π 中間子と中性子を見分ける', look: '上が π 中間子，下が中性子です．止まる層と，飛跡の有無を見ます．', run: function (done) { pair('pi+', 'n', done); },
        learned: 'どちらもクォークでできた粒子（ハドロン）で，ハドロンカロリメータまで進んで止まりました．飛跡と，電磁カロリメータを通った小さな痕があるのは，電荷をもつ π 中間子だけです．' },
      { label: 'いちばん外まで届くのは？', look: '上がミュオン，下がニュートリノです．外側の層の痕を比べます．', run: function (done) { pair('mu-', 'nu', done); },
        learned: 'どちらも突き抜けますが，ミュオンは全部の層に痕を残し，ニュートリノは何も残しません．ニュートリノが飛び去ったことは，見えた粒子の運動量を，ビームに垂直な向きで足しても 0 にならないことから分かります．' }
    ]);
  }

  /* =================================================================
     場面 3：材料で決まるシャワーの深さ
     ================================================================= */
  function setupShower(S) {
    function len(x) { return x >= 100 ? String(Math.round(x)) : U.fmt(x, 2); }
    var t = 1, KIND = M.kinds(13), SHOW = 256, AX = 125;                   /* SHOW：1 世代に描く線の上限．AX：下の棒の右端 [cm] */
    function cur() { return M.shower(S.get('E'), S.get('mat')); }
    function go(done) { S.anim(2600, function (u) { t = u; }, done); }
    S.canvas({
      aspect: 0.68, narrow: 1.06, minHeight: 320, maxHeight: 480,
      label: function () { var s = cur(), m = M.MATERIALS[S.get('mat')]; return '材料 ' + m.name + ' に左から電子が入り，枝分かれしながら増えるシャワー．' + s.n + ' 回増えて約 ' + U.plain(U.fmt(s.N, 2)) + ' 個になる深さは約 ' + len(s.depth) + ' cm．下の棒は 4 つの材料の深さの比較'; },
      draw: function (c, W, H) {
        var small = W < 480, tiny = W < 300, fs = small ? 11 : 13, m = M.MATERIALS[S.get('mat')], s = cur(), xa = small ? 52 : 70, xb = W - 10, dx = (xb - xa) / 13, top = 46, by = Math.round(H * (small ? 0.60 : 0.62)), yc = (top + by) / 2, hh = (by - top) / 2 - 6, f = t * (s.n + 0.7), g, i;
        c.fillStyle = '#eef3f6'; c.fillRect(xa, top, xb - xa, by - top); c.strokeStyle = '#8fa3ad'; c.lineWidth = 1.5; c.strokeRect(xa, top, xb - xa, by - top);
        U.label(c, m.name + ' の中', xb, 12, { align: 'right', size: fs, bold: true, color: K.sub });
        /* X0 ごとの仕切りと，粒子の数 */
        for (g = 0; g <= 12; g++) { c.strokeStyle = '#d3dde2'; c.lineWidth = 1; c.beginPath(); c.moveTo(xa + g * dx, top); c.lineTo(xa + g * dx, by); c.stroke(); }
        U.label(c, '粒子の数', small ? 3 : 8, 32, { align: 'left', size: small ? 11 : 12, color: K.sub, halo: false });
        for (g = 1; g <= s.n; g++) if (f >= g && (!small || g % 2 === s.n % 2)) U.label(c, String(Math.pow(2, g)), xa + g * dx, 32, { size: tiny ? 10 : fs, bold: g === s.n, color: g === s.n ? K.polar : K.ink });
        /* 枝：横の広がりは模式 */
        function spread(g) { return hh * (1 - Math.pow(0.72, g)); }
        function yy(g, i) { var N = Math.pow(2, g); return yc + (g ? spread(g) * (2 * (i + 0.5) / N - 1) : 0); }
        c.save(); c.beginPath(); c.rect(0, top - 1, xb, by - top + 2); c.clip();
        ray(xa - (small ? 32 : 56), yc, xa, yc, 0, 0, 1); U.arrow(c, xa - (small ? 32 : 56), yc, xa - 4, yc, { color: K.particle, width: 3, head: 11 });
        for (g = s.n; g >= 0; g--) {
          var N = Math.pow(2, g), st = Math.max(1, N / SHOW), u = Math.min(1, f - g);
          if (u <= 0) continue;
          for (var i0 = 0; i0 < N; i0 += st) {
            i = i0 + Math.floor(st * ((i0 / st * 0.618) % 1));                              /* 間引くときは，電子と光子がかたよらないように選ぶ */
            var x1 = xa + g * dx, y1 = yy(g, i), kd = KIND[g][i];
            if (g < s.n) { for (var ch = 0; ch < 2; ch++) if (2 * N <= SHOW || ch === (i0 / st) % 2) { var kk = KIND[g + 1][2 * i + ch], ye = yy(g + 1, 2 * i + ch); ray(x1, y1, x1 + dx * u, y1 + (ye - y1) * u, kk, g, 1); } }
            else [0, 1, 2].forEach(function (v) { if (3 * u > v) ray(x1 + dx * 0.28 * v, y1, x1 + dx * 0.28 * Math.min(v + 1, 3 * u), y1, kd, g, [0.55, 0.3, 0.12][v]); });                            /* もう増えずに止まる */
          }
        }
        function ray(x0, y0, x1, y1, kd, g, al) {
          c.globalAlpha = al * (g < 5 ? 1 : g < 7 ? 0.75 : 0.5); c.strokeStyle = kd ? PHOTON : K.particle; c.lineWidth = Math.max(0.7, 2.6 - 0.36 * g);
          if (kd && g < (small ? 3 : 4)) wave(c, x0, y0, x1, y1, small ? 2.2 : 3.2, small ? 8 : 11); else { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
        }
        c.restore();
        U.label(c, 'e^{−}', small ? 16 : 32, yc - 18, { size: small ? 14 : 17, bold: true, color: K.particle });
        if (f >= s.n) { var xe = xa + s.n * dx; c.save(); c.strokeStyle = K.polar; c.lineWidth = 2; c.setLineDash(U.dash.dashed); c.beginPath(); c.moveTo(xe, top); c.lineTo(xe, by); c.stroke(); c.restore(); }
        /* 深さの目盛（cm）：放射長ごと */
        for (g = 0; g <= 12; g += small ? 4 : 2) U.label(c, len(g * m.X0), xa + g * dx, by + 12, { size: small ? 11 : 12 });
        U.label(c, '深さ [cm]．1 目盛＝放射長 ' + U.fmt(m.X0, 2) + ' cm' + (m.from === 'calc' ? (tiny ? '（目安）' : '（計算した目安）') : ''), small ? W / 2 : (xa + xb) / 2, by + 29, { size: small ? 11 : 12, color: K.sub });
        /* 4 つの材料の比較（同じ縮尺） */
        var y0 = by + (small ? 58 : 62), row = (H - 20 - y0) / 4, ks = Object.keys(M.MATERIALS), Xc = function (v) { return xa + (xb - xa) * v / AX; };
        U.label(c, '同じ縮尺で比べた「増え終わる深さ」', small ? 6 : 8, y0 - 10, { align: 'left', size: small ? 11.5 : 13, bold: true });
        [0, 50, 100].forEach(function (v) { c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(Xc(v), y0); c.lineTo(Xc(v), H - 18); c.stroke(); U.label(c, v + ' cm', Xc(v), H - 9, { size: 11, color: K.sub }); });
        ks.forEach(function (k, j) {
          var q = M.shower(S.get('E'), k), on = k === S.get('mat'), y = y0 + (j + 0.5) * row, h = Math.min(12, row * 0.62), w = Xc(q.depth) - xa; if (on) w *= Math.min(1, f / Math.max(s.n, 1));
          U.label(c, M.MATERIALS[k].name, xa - 6, y, { align: 'right', size: small ? 11 : 13, bold: on, color: on ? K.polar : K.ink });
          c.fillStyle = on ? K.polar : '#9fb4be'; c.fillRect(xa, y - h / 2, Math.max(1, w), h);
          var end = Xc(q.depth);
          if (k === 'pwo') { c.save(); c.strokeStyle = K.ink; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.strokeRect(xa, y - h / 2 - 1.5, Xc(23) - xa, h + 3); c.restore(); end = Xc(23); }
          U.label(c, len(q.depth) + ' cm' + (k === 'pwo' ? (tiny ? '（破線：CMS 23 cm）' : '（破線：CMS の結晶 23 cm）') : ''), end + 7, y, { align: 'left', size: small ? 11 : 12, bold: on, color: on ? K.polar : K.ink });
        });
      }
    });
    S.caption('<b style="color:' + K.particle + '">紺の線</b> 電子と陽電子　<b style="color:' + PHOTON + '">橙の線</b> 光子．<b>赤い破線で増え終わりますが，シャワーはその先も続きます．実際の結晶はもっと長く作ります（CMS の PbWO<sub>4</sub> は 23 cm）．</b>規則正しく枝分かれする教育用の模型です（横の広がりは模式．多い所は線を間引き）．BGO と Si の放射長は計算した目安です．');
    S.main('▶ 電子を打ち込む', function () { go(); });
    S.choice({ id: 'mat', label: '材料', value: 'pwo', options: [['pwo', '重い元素 Pb，W'], ['bgo', '重い元素 Bi'], ['nai', '中くらいの I'], ['si', '軽い元素']].map(function (q) { return { value: q[0], label: U.html(M.MATERIALS[q[0]].name), sub: q[1] }; }), onChange: function () { t = 1; } });
    S.slider({ id: 'E', label: '電子のエネルギー <i>E</i><sub>0</sub>', min: 1, max: 100, value: 10, log: true, format: function (v) { return U.html(U.fmt(v, 2)) + ' GeV'; }, onChange: function () { t = 1; } });
    S.readout(function () {
      var s = cur();
      return [{ label: '増え終わる深さ', value: '約 ' + len(s.depth) + ' cm', note: '放射長 ' + U.html(U.fmt(s.X0, 2)) + ' cm の ' + s.n + ' 個ぶん．全部を受け止めるには，もっと厚くします' },
        { label: 'そこでの粒子の数', value: s.N + ' 個', note: s.n + ' 回，2 倍に増えました' },
        { label: '1 個あたりのエネルギー', value: '約 ' + U.html(U.fmt(1000 * s.each, 2)) + ' MeV', note: '約 ' + U.html(U.fmt(1000 * s.Ec, 2)) + ' MeV（臨界エネルギーの目安）を下回る手前で，増えるのが止まります' }];
    });
    S.reset(function () { t = 1; });
    S.tries([
      { label: '軽い材料（Si）に打ち込む', look: '下の棒で，PbWO<sub>4</sub> の何倍の深さで増え終わるかを見ます．', run: function (done) { S.controls.mat.set('si'); S.controls.E.set(10); go(done); },
        learned: function () { var a = M.shower(10, 'si'), b = M.shower(10, 'pwo'); return 'Si では約 ' + U.html(U.fmt(a.depth, 2)) + ' cm，PbWO<sub>4</sub> では約 ' + U.html(U.fmt(b.depth, 2)) + ' cm でした．薄い Si は粒子をほとんど止めないので，飛跡を見る層に向いています．止める層には重い元素の材料を使います．'; } },
      { label: '重い材料（PbWO₄）に打ち込む', look: 'Si の後で押して，枝分かれが 1 回進むのに何 cm かかるかを比べます．', run: function (done) { S.controls.mat.set('pwo'); S.controls.E.set(10); go(done); },
        learned: function () { var b = M.shower(10, 'pwo'); return '0.89 cm ごとに 2 倍になり，約 ' + U.html(U.fmt(b.depth, 2)) + ' cm で ' + b.N + ' 個になりました．原子番号が大きく密度も高い材料ほど，短い距離で枝分かれします．'; } },
      { label: 'エネルギーを 10 倍にすると？', look: '10 GeV のときの深さ（約 8.0 cm）と比べます．', run: function (done) { S.controls.mat.set('pwo'); S.controls.E.set(100); go(done); },
        learned: function () { var a = M.shower(100, 'pwo'), b = M.shower(10, 'pwo'); return '100 GeV でも約 ' + U.html(U.fmt(a.depth, 2)) + ' cm で，' + (a.n - b.n) + ' 回ぶん深くなっただけです．2 倍，2 倍と増えるので，エネルギーが 10 倍になっても深さは少ししか増えません．'; } }
    ]);
  }

  EPPUI.boot({
    name: 'detector', title: '粒子を見る — 飛跡と検出器', lead: '見えない粒子の正体を，曲がり方，止まる場所，材料の選び方から読み取ります．',
    links: [{ href: '../ch02_history.html#sec2-4-3', label: '本文 2.4.3 項' }, { href: '../ch15_beyond_sm.html#sec15-6', label: '本文 15.6 節' }, { href: '../ch16_materials.html#sec16-8', label: '本文 16.8 節' }],
    scenes: [
      { key: 'track', tab: '磁場で曲げる', title: '曲がった飛跡から，何が分かる？', lead: '磁場をかけた霧箱を，粒子が下から上へ通り抜けます．飛跡の曲がり方を見てください．', setup: setupTrack },
      { key: 'layers', tab: '層で見分ける', title: 'どの層で止まるかで，粒子を見分けられる？', lead: '左の衝突点から出た粒子が，役目の違う 4 つの層を順に通ります．痕の残る層に注目します．', setup: setupLayers },
      { key: 'shower', tab: '枝分かれを追う', title: '高エネルギーの電子の枝分かれは，何 cm で増え終わる？', lead: '電子は材料の中で枝分かれし，電子と光子の束（電磁シャワー）になります．増え終わるまでの深さを比べます．', setup: setupShower }
    ]
  });
})();
