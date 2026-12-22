/* reaction.ui.js - pictures, controls, and motion of the scenes (conservation-law checks, Feynman diagrams) */
(function () {
  'use strict';
  var U = EPPUI, M = EPP_REACTION, K = U.color, PART = M.PART;
  /* line colors follow the figures of the text; each force takes the color of the line of its carrier */
  var INK = { fermion: '#1a5276', photon: '#b9770e', gluon: '#6c3483', weak: '#117864', vertex: '#b03a2e' };
  var FORCE = { strong: { name: 'Strong force', col: INK.gluon }, em: { name: 'Electromagnetic force', col: INK.photon }, weak: { name: 'Weak force', col: INK.weak } };
  function H(t) { return U.html(t); }
  function names(ids) { return ids.map(function (i) { return PART[i].name; }); }
  function eqn(a, b) { return names(a).join(' + ') + ' → ' + names(b).join(' + '); }
  /* font size that fits the width w */
  function fit(c, t, s, w) { while (s > 8 && U.textWidth(c, t, s, true) > w) s -= 0.5; return s; }
  function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function sgn(v) { return v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0'; }

  /* =================================================================
     Scene 1: does this reaction occur?
     ================================================================= */
  function setupCheck(S) {
    var EX = [
      ['n>p,e-,anue', 'n > p e- anue'], ['n>p,e-', 'n > p e-'], ['pi0>2g', 'pi0 > gamma gamma'], ['pi0>3g', 'pi0 > gamma gamma gamma'],
      ['Lambda>p,pi-', 'Lambda > p pi-'], ['Lambda>p,K-', 'Lambda > p K-'], ['Delta', 'Delta++ > p pi+'], ['proton', 'p > e+ pi0'],
      ['mug', 'mu- > e- gamma'], ['Xi', 'Xi- > n pi-'], ['assoc', 'pi- p > K0 Lambda'], ['single', 'pi- p > K0 n']
    ];
    var before = [], after = [], seen = 0, res = null, where = 'after', panel = null;     /* seen: progress of the check, 0 to 1 */
    function ids(s) { return s.trim().split(/\s+/); }
    function put(a, b) { before = a.slice(); after = b.slice(); seen = 0; res = M.check(before, after); if (panel) panel.sync(); }
    function load(key) { EX.forEach(function (e) { if (e[0] === key) { var q = e[1].split('>'); put(ids(q[0]), ids(q[1])); } }); }
    function open() { return Math.min(res.rows.length, Math.floor(seen * (res.rows.length + 0.6) + 1e-9)); }      /* number of rows already checked */
    function finished() { return seen >= 1 && res.state === 'ok'; }

    /* ---- words ---- */
    function badText(r) {
      if (r.key === 'energy') return r.single ? 'cannot be just 1 particle' : 'not enough mass';
      if (r.key === 'c') return 'sign of C not equal'; if (r.key === 'j') return 'angular momentum not conserved';
      return low(r.label) + ' not conserved';
    }
    /* if two sums fail, say it once: A and B not conserved */
    function numbers(t) { return t.replace(/ number and ([a-z]+) number not/, ' and $1 numbers not'); }
    function badAll() { var b = res.broken.slice(0, 2), plain = b.every(function (r) { return !/^(energy|c|j)$/.test(r.key); }); return plain ? numbers(b.map(function (r) { return low(r.label); }).join(' and ') + ' not conserved') : b.map(badText).join(', '); }
    function verdict() {
      if (res.state === 'empty') return ['Put 1 or more particles on each side', K.sub, ''];
      if (res.state === 'same') return ['Nothing changed. Edit the right side', K.sub, ''];
      if (!finished()) return [seen > 0 ? 'Checking …' : 'Does it occur? Guess first, then check', K.sub, ''];
      if (res.verdict === 'no') return ['Does not occur: ' + badAll(), K.bad, 'bad'];
      if (res.verdict === 'rare') return ['Almost never occurs: ' + (res.why === 'collide' ? 'the strong force cannot make it' : 'rare even for the weak force'), K.bad, 'warn'];
      return ['Occurs: ' + (res.decay ? 'decays' : 'reacts') + ' by the ' + low(FORCE[res.force].name), K.good, 'ok'];
    }
    function whyForce() {
      return { ds: 'only the weak force changes strangeness', nu: 'a neutrino comes in or goes out, so it is the weak force', photon: 'a photon comes in or goes out, so it is the electromagnetic force', lepton: 'charged leptons come in or go out without a neutrino, so it is the electromagnetic force',
        strong: 'no photon, no lepton, and no change of strangeness, so it is the strong force', ds2: 'strangeness changes by 2 or more at once, so 2 or more W bosons are needed', fcnc: 'flavor-changing neutral currents cancel (GIM mechanism)', dsdq: 'strangeness and charge change in opposite directions, so 1 W boson cannot do it', collide: 'strangeness changes, so the strong force cannot do it, and for the weak force the probability is too small' }[res.why];
    }

    /* ---- picture ---- */
    S.canvas({
      aspect: 0.7, narrow: 1.06, maxHeight: 478, minHeight: 380,
      label: function () { var s = 'Reaction ' + U.plain(eqn(before, after)) + '. Check of the conservation laws. ' + verdict()[0]; if (finished()) res.rows.forEach(function (r) { s += '. ' + r.label + (r.mark === 'ok' ? ': equal' : r.mark === 'bad' ? ': not equal' : ': changes'); }); return s; },
      draw: function (c, W, Hh) {
        var small = W < 480, L = small ? 87 : 122, R = small ? 77 : 170, n = before.length + after.length + 1, gap = (W - L - R) / Math.max(n, 5), x0 = L + (W - L - R - gap * n) / 2;
        var X = function (i) { return x0 + gap * (i + 0.5); }, xA = X(before.length), XB = function (i) { return X(before.length + 1 + i); };
        var head = small ? 62 : 74, foot = small ? 84 : 92, r = Math.min(small ? 15 : 21, gap / 2 - 1.5), fs = small ? 11 : 13;
        /* particles */
        U.label(c, 'before', small ? L - 14 : L - 22, head / 2 + 5, { size: small ? 11 : 13, color: K.sub, align: 'right' });
        U.label(c, 'after', W - R + (small ? 14 : 20), head / 2 + 5, { size: small ? 11 : 13, color: K.sub, align: 'left' });
        before.forEach(function (id, i) { ball(c, id, X(i), head / 2 + 5, r, small); }); after.forEach(function (id, i) { ball(c, id, XB(i), head / 2 + 5, r, small); });
        U.arrow(c, xA - gap * 0.36, head / 2 + 5, xA + gap * 0.36, head / 2 + 5, { color: K.ink, width: 2.5, head: 11 });
        /* rows of the check */
        var rows = res.rows, top = head, avail = Hh - head - foot, unit = avail / (rows.length + 0.45), y = top, done = open();
        rows.forEach(function (q, k) {
          var h = k === 0 ? unit * 1.45 : unit, cy = y + h / 2, shown = k < done, now = seen > 0 && seen < 1 && k === done - 1;
          c.fillStyle = now ? '#fff6dc' : shown && q.mark === 'bad' ? '#fbeee6' : k % 2 ? '#fff' : '#f6f8f8'; c.fillRect(0, y, W, h);
          var ls = small ? 11 : 13.5, cut = q.label.lastIndexOf(' '), lo = { size: ls, align: 'left', bold: true, color: K.ink, halo: false };
          if (cut > 0 && U.textWidth(c, q.label, ls, true) > L - 12) { U.label(c, q.label.slice(0, cut), 7, cy - ls * 0.55, lo); U.label(c, q.label.slice(cut + 1), 7, cy + ls * 0.55, lo); } else U.label(c, q.label, 7, cy, lo);
          if (q.key === 'energy') bars(c, q, L, W - R, cy, h, small);
          else if (q.key !== 'j') {
            before.forEach(function (id, i) { token(c, PART[id][q.key], X(i), cy, small, Math.min(r, h / 2 - 3)); }); after.forEach(function (id, i) { token(c, PART[id][q.key], XB(i), cy, small, Math.min(r, h / 2 - 3)); });
            U.label(c, shown ? (q.before === q.after ? '=' : '≠') : '?', xA, cy, { size: small ? 14 : 17, bold: true, color: shown ? (q.mark === 'ok' ? K.good : K.bad) : K.faint, halo: false });
          } else U.label(c, 'spin 0 cannot split into this pair', (L + W - R) / 2, cy, { size: small ? 11 : 12.5, color: K.sub, halo: false, box: [L, 0, W - R, Hh] });
          if (shown) result(c, q, W - R + (small ? 3 : 14), cy, W, small);
          y += h;
        });
        if (!rows.length) U.label(c, res.state === 'empty' ? 'The rows of the check appear here' : '', W / 2, top + avail / 2, { size: 13, color: K.faint });
        foots(c, W, Hh, Hh - foot, small, fs);
      }
    });
    function ball(c, id, x, y, r, small) {
      var p = PART[id], col = { photon: INK.photon, lepton: K.sub, nu: K.sub, meson: INK.fermion, baryon: INK.fermion }[p.kind], hollow = p.kind === 'nu' || p.kind === 'photon';
      c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = hollow ? '#fff' : col; c.fill(); c.lineWidth = 2; c.strokeStyle = col; c.stroke();
      U.label(c, p.name, x, y, { size: fit(c, p.name, r < 15.5 ? 11.5 : 15, 2 * r - 1), bold: true, color: hollow ? col : '#fff', halo: false });
    }
    /* +1 filled, -1 open, 0 a small dot */
    function token(c, v, x, y, small, r) {
      if (!v) { c.fillStyle = K.ghost; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); return; }
      var w = Math.min(r * 1.05, small ? 13 : 17), h = Math.min(r * 0.82, small ? 10 : 12.5); c.beginPath(); c.roundRect(x - w, y - h, 2 * w, 2 * h, h);
      c.fillStyle = v > 0 ? '#2d6da3' : '#fff'; c.fill(); c.lineWidth = 2; c.strokeStyle = v > 0 ? '#2d6da3' : '#b5651d'; c.stroke();
      U.label(c, sgn(v), x, y, { size: fit(c, sgn(v), small ? 11.5 : 14, 2 * w - 3), bold: true, color: v > 0 ? '#fff' : '#8a4300', halo: false });
    }
    function bars(c, q, xa, xb, cy, h, small) {
      var w = xb - xa - 8, m = Math.max(q.before, q.after, 1e-9), bh = Math.min(small ? 15 : 19, h * 0.37), y0 = cy - bh - 2, y1 = cy + 2, X0 = xa + 4;
      function run(list, y, col) { var x = X0; list.forEach(function (id, i) { var ww = PART[id].m / m * w; if (ww <= 0) return; c.fillStyle = col[i % 2]; c.fillRect(x, y, Math.max(ww - 1, 1.2), bh); if (ww > (small ? 34 : 30)) U.label(c, PART[id].name, x + ww / 2, y + bh / 2 + 1, { size: small ? 11 : 12, color: '#fff', bold: true, halo: false }); x += ww; }); return x; }
      var e0 = run(before, y0, ['#1a5276', '#2d6da3']); run(after, y1, ['#6b7b86', '#8694a0']);
      if (!res.decay && q.after > q.before) { c.save(); c.setLineDash([4, 3]); c.lineWidth = 1.6; c.strokeStyle = K.polar; c.strokeRect(e0 + 1, y0 + 0.5, X0 + w - e0 - 2, bh - 1); c.restore();
        /* write only words that fit inside the box; if none fits, write nothing (the caption explains the box) */
        var fz = small ? 11 : 11.5, room = X0 + w - e0 - 10, t = ['supplied by the collision', 'from the collision', 'collision'].filter(function (q) { return U.textWidth(c, q, fz, true) <= room; })[0];
        if (t) U.label(c, t, (e0 + X0 + w) / 2, y0 + bh / 2, { size: fz, color: K.polar, bold: true, halo: false }); }
    }
    function energyWord(q) {
      if (q.single && q.mark === 'bad') return ['cannot', 'be just 1']; if (!res.decay) return ['OK if fast', 'enough'];
      var d = q.before - q.after; return [d >= 0 ? 'left over' : 'short by', U.fmt(Math.abs(d), 3) + ' MeV'];
    }
    function result(c, q, x, y, W, small) {
      var col = q.mark === 'ok' ? K.good : K.bad, mx = W - (small ? 11 : 18);
      if (q.key === 'energy') { var t = energyWord(q); U.label(c, t[0], x, y - 8, { size: small ? 11 : 12.5, align: 'left', color: col, bold: true, halo: false }); U.label(c, t[1], x, y + 8, { size: small ? 11 : 12.5, align: 'left', color: col, bold: true, halo: false, box: [x - 3, 0, W - (small ? 16 : 30), 999] }); }
      else if (q.key === 'j') { if (!small) U.label(c, 'not equal', x, y, { size: 12.5, align: 'left', color: col, bold: true, halo: false }); }
      else U.label(c, sgn(q.before) + (small ? '→' : ' → ') + sgn(q.after), x, y, { size: small ? 11.5 : 14, align: 'left', color: col, bold: true, halo: false });
      if (!small && q.key !== 'energy' && q.key !== 'j') U.label(c, q.mark === 'ok' ? 'equal' : q.mark === 'warn' ? 'changes' : 'not equal', mx - 14, y, { size: 12, align: 'right', color: col, halo: false });
      mark(c, q.mark, mx, q.key === 'energy' && small ? y - 9 : y, small ? 6 : 8);
    }
    function mark(c, k, x, y, r) {
      c.save(); c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = k === 'ok' ? K.good : K.bad; c.beginPath();
      if (k === 'ok') c.arc(x, y, r, 0, 7); else if (k === 'warn') { c.moveTo(x, y - r); c.lineTo(x + r, y + r * 0.8); c.lineTo(x - r, y + r * 0.8); c.closePath(); } else { c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); }
      c.stroke(); c.restore();
    }
    /* verdict and the scale of lifetimes */
    function foots(c, W, Hh, y, small, fs) {
      var v = verdict(), bh = small ? 32 : 36; c.fillStyle = v[2] === 'ok' ? '#e6f3ec' : v[2] ? '#fbeadf' : '#eef2f3'; c.beginPath(); c.roundRect(6, y + 4, W - 12, bh, 8); c.fill();
      if (v[2]) mark(c, v[2], 24, y + 4 + bh / 2, 8);
      var size = v[2] ? (small ? 13 : 17) : (small ? 12 : 14.5); while (size > 11 && U.textWidth(c, v[0], size, true) > W - (v[2] ? 60 : 24)) size -= 0.5;
      var vo = { size: size, bold: true, color: v[1], halo: false }, vx = v[2] ? W / 2 + 12 : W / 2, vy = y + 4 + bh / 2, col = v[0].indexOf(': ');
      if (col > 0 && U.textWidth(c, v[0], size, true) > W - 60) { U.label(c, v[0].slice(0, col + 1), vx, vy - 7, vo); var why = v[0].slice(col + 2); if (U.textWidth(c, why, size, true) > W - 84) why = why.split(', ')[0]; vo.size = fit(c, why, size, W - 66); U.label(c, why, vx, vy + 7, vo); } else U.label(c, v[0], vx, vy, vo);
      var a = small ? 12 : L0(W), b = W - (small ? 12 : 24), X = function (e) { return a + (e + 25) / 29 * (b - a); }, yy = Hh - 21, on = finished() && res.decay && res.verdict === 'yes' ? res.force : null;
      if (!small) U.label(c, 'Rough lifetime', 14, yy - 2, { size: 12.5, align: 'left', color: K.sub, bold: true });
      c.fillStyle = '#e9eded'; c.fillRect(a, yy - 5, b - a, 8);
      Object.keys(FORCE).forEach(function (f) { var e = M.BAND[f], xa = X(e[0]), xb = X(e[1]); c.globalAlpha = on && on !== f ? 0.25 : on ? 1 : 0.55; c.fillStyle = FORCE[f].col; c.fillRect(xa, yy - 5, xb - xa, 8); c.globalAlpha = 1; var nm = FORCE[f].name.replace(' force', ''), wide = f === 'em' && U.textWidth(c, nm, 11.5, true) > xb - xa; U.label(c, nm, wide ? xa : (xa + xb) / 2, yy - 17, { align: wide ? 'left' : 'center', size: 11.5, bold: on === f, color: on && on !== f ? K.faint : FORCE[f].col }); });
      [[-23, '10^{−23} s'], [-18, '10^{−18} s'], [-10, '10^{−10} s'], [0, '1 s']].forEach(function (t) { U.label(c, t[1], X(t[0]), yy + 13, { size: 11, color: K.sub }); });
      if (on && res.tau) { var xm = X(Math.log10(res.tau)); c.fillStyle = K.ink; c.beginPath(); c.moveTo(xm, yy - 5); c.lineTo(xm - 5, yy - 11); c.lineTo(xm + 5, yy - 11); c.closePath(); c.fill(); c.fillRect(xm - 1, yy - 6, 2, 10); }
    }
    function L0() { return 110; }
    S.caption('Blue tag: <b>+</b>; white tag: <b>−</b>; dot: 0. Energy bars: particle masses (top: before, bottom: total after). Dashed box: energy supplied by the collision. ▼: measured lifetime.');

    /* ---- controls ---- */
    function run(done) { seen = 0; if (res.state !== 'ok') { S.refresh(); return; } S.anim(420 * (res.rows.length + 1), function (t) { seen = t; }, done); }
    S.main('▶ Check it', function () { run(); });
    S.choice({ id: 'ex', label: 'Choose a reaction', value: EX[0][0], options: EX.map(function (e) { var q = e[1].split('>'); return { value: e[0], label: H(names(ids(q[0])).join(' ') + ' → ' + names(ids(q[1])).join(' ')) }; }), onChange: load });
    S.readout(function () {
      var f = finished();
      if (!f) return [{ label: 'Verdict', value: '?', note: 'not checked yet' }, { label: 'Force responsible', value: '?' }];
      var v = res.verdict, out = [{ label: 'Verdict', value: v === 'yes' ? 'occurs' : v === 'rare' ? 'almost never occurs' : 'does not occur', note: v === 'no' ? (res.broken.some(function (r) { return r.key === 'c'; }) ? 'the sign <i>C</i>, multiplied by −1 for each photon, is not equal' : 'not equal: ' + res.broken.map(function (r) { return r.key === 'c' ? r.label : low(r.label); }).join(', ')) + (res.notfound ? '; ' + H(res.notfound) : '') : res.notfound ? H(res.notfound) : v === 'yes' ? 'no conservation law is violated' : 'not forbidden, but it occurs only very rarely' }];
      if (v !== 'no') out.push({ label: 'Force responsible', value: low(FORCE[res.force].name), note: whyForce() });
      if (v === 'yes' && res.decay) { var b = M.BAND[res.force]; out.push({ label: 'Rough lifetime', value: res.force === 'weak' ? 'longer than ' + H('10^{−13}') + ' s' : H('10^{' + U.mn(b[0]) + '}–10^{' + U.mn(b[1]) + '}') + ' s', note: res.tau ? 'measured lifetime: ' + H(U.fmt(res.tau, 3).replace(/(\.\d)0×/, '$1×')) + ' s' : '' }); }
      if (v === 'yes' && !res.decay) out.push({ label: 'What is needed', value: 'a fast collision', note: res.rows[0].after > res.rows[0].before ? 'the missing mass, ' + H(U.fmt(res.rows[0].after - res.rows[0].before, 3)) + ' MeV, comes from kinetic energy' : 'there is enough mass' });
      return out;
    });

    /* ---- build your own ---- */
    (function () {
      var d = document.createElement('details'); d.className = 'builder'; d.innerHTML = '<summary>Build your own reaction</summary>';
      var row = document.createElement('div'), side = document.createElement('div'), pal = document.createElement('div'); row.className = 'b-now'; side.className = 'b-side'; pal.className = 'b-pal'; d.appendChild(row); d.appendChild(side); d.appendChild(pal);
      function btn(p, html, fn, say, cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (cls || ''); b.innerHTML = html; if (say) b.setAttribute('aria-label', say); b.addEventListener('click', fn); p.appendChild(b); return b; }
      var sb = {}; ['before', 'after'].forEach(function (w) { sb[w] = btn(side, w === 'before' ? 'Add before' : 'Add after', function () { where = w; panel.sync(); }, '', 'b-tab'); });
      [['Light particles', ['gamma', 'e-', 'e+', 'nue', 'anue', 'mu-', 'mu+', 'numu', 'anumu', 'tau-', 'nutau']], ['Mesons', ['pi+', 'pi0', 'pi-', 'K+', 'K0', 'K-', 'rho0']], ['Heavy particles', ['p', 'pbar', 'n', 'Lambda', 'Sigma+', 'Sigma0', 'Sigma-', 'Xi0', 'Xi-', 'Omega-', 'Delta++']]].forEach(function (g) {
        var q = document.createElement('div'); q.className = 'b-grp'; q.innerHTML = '<span class="b-g">' + g[0] + '</span>'; pal.appendChild(q);
        g[1].forEach(function (id) { btn(q, H(PART[id].name), function () { S.operate(function () { var a = before.slice(), b = after.slice(), t = where === 'before' ? a : b; if (t.length >= (where === 'before' ? 2 : 4)) return; t.push(id); S.controls.ex.set(''); put(a, b); }); }, 'Add ' + PART[id].say, 'b-p'); });
      });
      function sync() {
        ['before', 'after'].forEach(function (w) { sb[w].classList.toggle('on', where === w); sb[w].setAttribute('aria-pressed', where === w ? 'true' : 'false'); });
        row.innerHTML = ''; [['Before', before], ['After', after]].forEach(function (w, k) {
          var s = document.createElement('span'); s.className = 'b-lab'; s.textContent = w[0] + ': '; row.appendChild(s); if (!w[1].length) { var e = document.createElement('span'); e.className = 'b-lab'; e.textContent = '(none)'; row.appendChild(e); }
          w[1].forEach(function (id, i) { btn(row, H(PART[id].name) + ' ✕', function () { S.operate(function () { var a = before.slice(), b = after.slice(); (k ? b : a).splice(i, 1); S.controls.ex.set(''); put(a, b); }); }, 'Remove ' + PART[id].say, 'b-p'); });
          if (!k) row.appendChild(document.createElement('br'));
        });
        btn(row, 'Remove all', function () { S.operate(function () { S.controls.ex.set(''); where = 'before'; put([], []); }); }, '', 'b-p b-clear');
      }
      panel = { sync: sync }; d.addEventListener('toggle', function () { U.postHeight(); });
      S.root.querySelector('.slot-sub').insertAdjacentElement('beforebegin', d);
    })();

    S.reset(function () { where = 'after'; load(EX[0][0]); });
    function go(key, done) { S.controls.ex.set(key); load(key); run(done); }
    S.tries([
      { label: 'What if you forget the neutrino?', look: 'Suppose the neutron decays into only a proton and an electron, and check it. Look for the row that is not equal.', run: function (d) { go('n>p,e-', d); },
        learned: function () { return 'The electron number goes ' + sgn(res.rows[3].before) + ' → ' + sgn(res.rows[3].after) + ', so it is not equal. If a ' + H('ν̄_{e}') + ' with electron number −1 also comes out (' + H(eqn(['n'], ['p', 'e-', 'anue'])) + '), every row is equal.'; } },
      { label: 'Why does the proton not decay?', look: 'Here a proton splits into a positron and a ' + H('π^{0}') + '. There is enough mass. Look at the other rows.', run: function (d) { go('proton', d); },
        learned: 'Plenty of mass is left over, but the baryon number goes 1 → 0 and is not equal. No baryon is lighter than the proton, so the proton has nothing to decay into. Thanks to this conservation law, the matter around us does not disappear.' },
      { label: 'Why are 2 particles born together?', look: 'In this reaction a ' + H('*K*^{0}') + ' and a Λ are born as a pair. Watch the strangeness row.', run: function (d) { go('assoc', d); },
        learned: 'The +1 of the ' + H('*K*^{0}') + ' and the −1 of the Λ cancel, so the strong force can do it. If only a ' + H('*K*^{0}') + ' is made (' + H(eqn(['pi-', 'p'], ['K0', 'n'])) + '), the total changes 0 → +1, so it almost never occurs.' }
    ]);
    load(EX[0][0]);
  }

  /* =================================================================
     Scene 2: read a Feynman diagram along time
     ================================================================= */
  function setupDiagram(S) {
    var view = 0, k = 0, prev = null, now = 0;             /* view: orientation; k: progress 0 to 1 toward the next one; prev: orientation before; now: time 0 to 1 */
    function key() { return S.get('dia'); }
    function D() { return M.DIA[key()]; }
    function nameSum(list) { return list.map(function (p) { return p.name; }).join(' + '); }
    function hadron(v) { return v === 0 ? '*n* → *p* + *e*^{−} + ν̄_{e}' : '*n* + ν_{e} → *p* + *e*^{−}'; }
    function react(v, quark) { if (key() === 'beta' && !quark) return hadron(v); var r = M.reaction(key(), v); return nameSum(r.before) + ' → ' + nameSum(r.after); }
    function X(t) { var s = M.span(key(), view); return s[0] + (s[1] - s[0]) * t; }          /* time 0 to 1 -> horizontal position (left end to right end of the lines) */

    /* ---- shapes of lines (they always reach both ends) ---- */
    function curve(a, b, kind) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, p = [], n, i, s, al, of;
      if (kind === 'gluon') { n = Math.max(3, Math.round(L / 11)); for (i = 0; i <= n * 20; i++) { s = i / (n * 20); al = L * s - 6 * (1 - Math.cos(2 * Math.PI * n * s)) * (1 - s) + 6 * (1 - Math.cos(2 * Math.PI * n * s)) * s; of = 6.5 * Math.sin(2 * Math.PI * n * s); p.push([a[0] + ux * al - uy * of, a[1] + uy * al + ux * of]); } return p; }
      n = Math.max(2, Math.round(L / (kind === 'weak' ? 26 : 19))); for (i = 0; i <= n * 16; i++) { s = i / (n * 16); of = 5.5 * Math.sin(2 * Math.PI * n * s); p.push([a[0] + dx * s - uy * of, a[1] + dy * s + ux * of]); }
      return p;
    }
    function stroke(c, p, col, w, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = dash ? 'butt' : 'round'; c.setLineDash(dash || []); c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); c.restore(); }
    function headAt(c, a, b, f, col, s) { var x = U.lerp(a[0], b[0], f), y = U.lerp(a[1], b[1], f), t = Math.atan2(b[1] - a[1], b[0] - a[0]); c.save(); c.translate(x, y); c.rotate(t); c.fillStyle = col; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * 0.8, s * 0.62); c.lineTo(-s * 0.8, -s * 0.62); c.closePath(); c.fill(); c.restore(); }
    function colOf(l) { return l.boson ? INK[l.line] : INK.fermion; }
    function drawLine(c, l, pa, pb, w) {
      if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 4) return;
      if (l.boson) stroke(c, curve(pa, pb, l.line), INK[l.line], w * 0.9, l.line === 'weak' ? [7, 4] : null);
      else { stroke(c, [pa, pb], colOf(l), l.inner ? w * 1.6 : w); headAt(c, pa, pb, 0.54, colOf(l), w * (l.inner ? 4 : 3.6)); }
    }
    function thirds(q3) { return q3 % 3 === 0 ? sgn(q3 / 3) : (q3 > 0 ? '+' : '−') + Math.abs(q3) + '/3'; }

    S.canvas({
      aspect: 0.68, narrow: 1.04, maxHeight: 470, minHeight: 370,
      label: function () { return 'Feynman diagram. Time runs from left to right. ' + U.plain(react(view)) + ' (' + D().titles[view] + ')'; },
      draw: function (c, W, Hh) {
        var small = W < 480, d = D(), pt = M.points(key(), view, k), ls = M.read(key(), pt), turning = k > 0, nv = d.vert.length;
        var top = small ? 58 : 64, bot = Hh - (small ? 28 : 30) - 19 * nv - 18, sy = (bot - top) / 2, cy = (top + bot) / 2, cx = W / 2 + (small ? 0 : 20), sx = Math.min(W / 2 - (d.spect ? (small ? 68 : 86) : 46), sy * 1.25);
        var P = function (q) { return [cx + sx * q[0], cy - sy * q[1]]; };
        U.label(c, turning ? 'Connections and arrowheads stay as they are …' : react(view), W / 2, 17, { size: turning ? (small ? 13.5 : 16) : small ? 15 : 19, bold: true, color: K.ink });
        if (!turning) U.label(c, d.titles[view], W / 2, small ? 37 : 42, { size: small ? 12 : 14, color: K.sub });
        /* line of the present time */
        var xn = cx + sx * X(now);
        if (!turning) { c.fillStyle = 'rgba(201,138,0,.13)'; c.fillRect(xn - 9, top - 6, 18, bot - top + 12); c.save(); c.strokeStyle = '#a06f00'; c.setLineDash([5, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(xn, top - 6); c.lineTo(xn, bot + 6); c.stroke(); c.restore(); }
        /* spectator quarks */
        if (d.spect) {
          [['*u*', 0.92], ['*d*', 0.65]].forEach(function (q) { var a = P([-1, q[1]]), b = P([1, q[1]]); stroke(c, [a, b], '#9db4c4', 2); headAt(c, a, b, 0.54, '#9db4c4', 7); U.label(c, q[0], a[0] - 20, a[1], { size: 13, color: '#6d8799' }); U.label(c, q[0], b[0] + 20, b[1], { size: 13, color: '#6d8799' }); });
          [[-1, '*n*'], [1, '*p*']].forEach(function (q) { var x = P([q[0], 0])[0] + q[0] * 36, y0 = P([0, 1.02])[1], y1 = P([0, 0.2])[1]; c.save(); c.strokeStyle = K.sub; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + q[0] * 9, (y0 + y1) / 2, x, y1); c.stroke(); c.restore(); U.label(c, q[1], x + q[0] * 16, (y0 + y1) / 2, { size: 16, bold: true, color: K.ink }); });
        }
        /* a vertical internal line lights up as a whole (which end came first is not decided) */
        if (!turning) M.alive(key(), view, X(now)).forEach(function (l) { if (l.upright) { c.save(); c.globalAlpha = 0.28; stroke(c, [P(l.a), P(l.b)], colOf(l), 20); c.restore(); } });
        /* lines and vertices */
        ls.forEach(function (l) { drawLine(c, l, P(l.a), P(l.b), small ? 2.4 : 2.8); });
        var near = [];
        var vs = M.vertices(key(), view);
        vs.forEach(function (v) { var q = P(pt[v.id]), hot = !turning && Math.abs(X(now) - v.x) < 0.05; near.push(hot); if (hot) { c.fillStyle = 'rgba(176,58,46,.2)'; c.beginPath(); c.arc(q[0], q[1], 17, 0, 7); c.fill(); } c.fillStyle = INK.vertex; c.beginPath(); c.arc(q[0], q[1], small ? 4.5 : 5.5, 0, 7); c.fill(); });
        /* labels */
        ls.forEach(function (l) {
          var a = P(l.a), b = P(l.b), col = colOf(l);
          if (l.inner) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, st = Math.abs(a[0] - b[0]), sl = Math.abs(a[1] - b[1]), t = l.name; if (sl > st * 1.5) U.label(c, t, mx + 15, my, { size: l.boson ? 16 : 12.5, bold: true, color: col, align: 'left' }); else U.label(c, t, sl > st * 0.3 ? mx + 20 : mx, my - 23, { size: l.boson ? 16 : 12.5, bold: true, color: col }); return; }
          var e = l.from[0] === 'v' ? l.b : l.a, r = Math.hypot(e[0], e[1]) || 1, q = P(e); U.label(c, l.name, q[0] + (turning ? e[0] / r * 20 : e[0] > 0 ? (d.spect ? 25 : 30) : (d.spect ? -25 : -30)), q[1] - (turning ? e[1] / r * 16 : 0), { size: 16, bold: true, color: col });
        });
        /* particles present now */
        if (!turning) M.alive(key(), view, X(now)).forEach(function (l) {
          if (l.upright) return;
          var f = U.clamp((X(now) - l.a[0]) / (l.b[0] - l.a[0]), 0, 1), a = P(l.a), b = P(l.b); dot(c, U.lerp(a[0], b[0], f), U.lerp(a[1], b[1], f), l, small ? 7 : 8.5);
        });
        if (d.spect && !turning) [0.92, 0.65].forEach(function (y) { var q = P([U.clamp(X(now), -1, 1), y]); c.fillStyle = '#9db4c4'; c.beginPath(); c.arc(q[0], q[1], 5, 0, 7); c.fill(); });
        if (!turning) U.label(c, 'now', xn, bot + 14, { size: 12, bold: true, color: '#8a5f00' });
        /* time arrow and the sums at the vertices */
        var ty = bot + 32; U.label(c, 'start', small ? 24 : cx - sx - 28, ty, { size: 12, color: K.sub }); U.label(c, 'end', small ? W - 26 : cx + sx + 32, ty, { size: 12, color: K.sub });
        U.arrow(c, small ? 44 : cx - sx, ty, small ? W - 50 : Math.min(cx + sx, W - 52), ty, { color: K.sub, width: 1.6, head: 9 }); U.label(c, 'time', cx, ty, { size: 12, bold: true, color: K.sub, haloWidth: 9 });
        if (!turning) vs.forEach(function (v, i) {
          var q = function (list) { return list.map(function (l) { return l.name + '(' + thirds(l.q) + ')'; }).join(' + '); }, t = q(v.before) + ' → ' + q(v.after), y = ty + 19 + 19 * i, s = (nv > 1 ? 'Vertex ' + (i + 1) : 'Vertex') + '\u00a0\u00a0 ' + t + '\u00a0\u00a0 ' + (small ? 'charge OK' : 'charge conserved'), fs = small ? 11.5 : 13.5, w; while ((w = U.textWidth(c, s, fs, near[i]) / 2) > W / 2 - 18 && fs > 9) fs -= 0.25;
          c.fillStyle = INK.vertex; c.beginPath(); c.arc(W / 2 - w - 10, y, 4, 0, 7); c.fill(); U.label(c, s, W / 2, y, { size: fs, bold: near[i], color: near[i] ? INK.vertex : K.ink });
        });
        if (nv > 1 && !turning) vs.forEach(function (v, i) { var q = P([v.x, v.y]), up = v.y > vs[1 - i].y + 0.1; U.label(c, String(i + 1), q[0], q[1] + (up ? -17 : 17), { size: 12, bold: true, color: INK.vertex }); });
        /* small picture before rotating */
        if (prev !== null && !turning && !small && !d.spect && cx - sx - 42 > 104) thumb(c, prev, 8, top - 4, 92, 74);
      }
    });
    function dot(c, x, y, l, r) { var col = colOf(l), hol = l.anti; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = hol ? '#fff' : col; c.fill(); c.lineWidth = 2.6; c.strokeStyle = col; c.stroke(); }
    function thumb(c, v, x, y, w, h) {
      var pt = M.points(key(), v, 0), P = function (q) { return [x + w / 2 + q[0] * w * 0.44, y + h / 2 + 8 - q[1] * h * 0.36]; };
      c.fillStyle = '#f6f8f8'; c.strokeStyle = K.grid; c.lineWidth = 1; c.beginPath(); c.roundRect(x, y, w, h + 18, 6); c.fill(); c.stroke(); U.label(c, 'before rotating', x + w / 2, y + 11, { size: fit(c, 'before rotating', 11, w - 6), color: K.sub, halo: false });
      c.save(); c.globalAlpha = 0.75; M.read(key(), pt).forEach(function (l) { var a = P(l.a), b = P(l.b); stroke(c, [a, b], colOf(l), 1.8, l.line === 'weak' ? [4, 3] : null); if (!l.boson) headAt(c, a, b, 0.56, colOf(l), 5); }); c.restore();
    }
    function cap() {
      var s = function (col, t) { return '<b style="color:' + col + '">' + t + '</b>'; }, b = { photon: s(INK.photon, 'orange wavy line: photon'), vertex: s(INK.photon, 'orange wavy line: photon'), compton: s(INK.photon, 'orange wavy line: photon'), gluon: s(INK.gluon, 'purple coil: gluon'), z: s(INK.weak, 'blue-green dashed wavy line: Z boson'), beta: s(INK.weak, 'blue-green dashed wavy line: W boson') }[key()];
      S.caption(s(INK.fermion, 'Navy line: particle or antiparticle') + ' (antiparticle: arrowhead backward in time, open ball); ' + b + '; ' + s(INK.vertex, 'red dot: vertex') + '. The balls are the particles present “now.” The slope of a line does not show speed (schematic).' + (key() === 'beta' ? ' The vertical order of the lines has no meaning either; it is reversed from Figure 3.9(b) so that the lines do not cross.' : ''));
    }

    /* ---- motion ---- */
    function timeline() {                                      /* pause at each vertex: [fraction, time] of a broken line */
      var xs = []; D().vert.forEach(function (v) { var p = M.span(key(), view), x = (D().views[view][v[0]][0] - p[0]) / (p[1] - p[0]); if (!xs.some(function (y) { return Math.abs(y - x) < 0.01; })) xs.push(x); }); xs.sort();
      var tot = 1 + 0.3 * xs.length, at = 0, last = 0, seg = [[0, 0]]; xs.forEach(function (x) { at += (x - last) / tot; seg.push([at, x]); at += 0.3 / tot; seg.push([at, x]); last = x; }); seg.push([1, 1]); return seg;
    }
    function timeAt(seg, t) { for (var i = 1; i < seg.length; i++) if (t <= seg[i][0] + 1e-12) { var a = seg[i - 1], b = seg[i]; return b[0] === a[0] ? b[1] : U.lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } return 1; }
    function setNow(t) { now = t; S.controls.time.set(Math.round(100 * t)); }
    function play(done) { var seg = timeline(); S.anim(3000 + 900 * (seg.length / 2 - 1), function (t) { setNow(t === 1 ? 1 : timeAt(seg, t)); }, done); }
    function turn(done, then) {                               /* then: after rotating, also let time run */
      var v0 = view, n = D().views.length, seg = null, cut = then ? 0.3 : 1; prev = v0; setNow(0);
      S.anim(then ? 5600 : 1700, function (t) {
        if (t < cut) { view = v0; k = U.ease(t / cut); if (k >= 1) k = 0.9999; }
        else { view = (v0 + 1) % n; k = 0; if (then) { seg = seg || timeline(); setNow(t === 1 ? 1 : timeAt(seg, (t - cut) / (1 - cut))); } }
        turnLabel();
      }, done);
    }
    S.main('▶ Let time run', function () { play(); });
    var tb = S.button('', function () { turn(); }); tb.el.classList.add('btn-turn'); S.root.querySelector('.slot-main').appendChild(tb.el);
    function turnLabel() { tb.label(key() === 'beta' ? (view === 0 ? '↺ Swing the neutrino line to the left' : '↻ Swing the neutrino line back to the right') : '↺ Rotate the diagram by ' + D().step + '°'); }
    function ico(kind, f) { return U.svg.html(62, 26, function (g) { var p = curve([18, 26], [106, 26], kind).map(function (q) { return [q[0] / 2, q[1] / 2]; });  U.svg.el(g, 'polyline', { points: p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '), fill: 'none', stroke: INK[kind], 'stroke-width': 1.8, 'stroke-dasharray': kind === 'weak' ? '4 2.5' : 'none' }); (f || [9, 53]).forEach(function (x) { U.svg.el(g, 'circle', { cx: x, cy: 13, r: 3.6, fill: INK.vertex }); }); }); }
    S.choice({ id: 'dia', label: 'Choose a diagram', value: 'photon', options: [
      { value: 'photon', label: 'Electron and muon', sub: 'exchange a photon', icon: ico('photon') }, { value: 'vertex', label: 'One vertex only', sub: 'with a photon', icon: ico('photon', [9]) }, { value: 'compton', label: 'Light and electron', sub: 'Compton scattering', icon: ico('photon', [53]) },
      { value: 'gluon', label: 'Two quarks', sub: 'gluon', icon: ico('gluon') }, { value: 'beta', label: 'Neutron decay', sub: 'W boson', icon: ico('weak') }, { value: 'z', label: 'Neutrino', sub: 'electron, Z boson', icon: ico('weak') }],
      onChange: fresh });
    function fresh() { view = 0; k = 0; prev = null; setNow(0); turnLabel(); cap(); }
    S.slider({ id: 'time', label: 'Time of “now”', min: 0, max: 100, step: 1, value: 0, format: function (v) { return v <= 1 ? 'start' : v >= 99 ? 'end' : 'on the way'; }, onChange: function (v) { now = v / 100; } });
    S.readout(function () {
      var d = D(), al = k > 0 ? [] : M.alive(key(), view, X(now)), real = al.filter(function (l) { return !l.inner; }), vir = al.filter(function (l) { return l.inner; }), ch = d.chan && d.chan[view];
      var txt = real.map(function (l) { return l.name; }).join(', ') + (vir.length ? (real.length ? ', ' : '') + vir[0].name : '');
      return [{ label: 'Reaction in this diagram', value: k > 0 ? '…' : H(react(view)), note: prev !== null && k === 0 ? 'before rotating: ' + H(react(prev)) : key() === 'beta' ? 'in terms of quarks: ' + H(react(view, true)) : '' },
        { label: 'Particles present now', value: k > 0 ? '…' : H(txt), note: vir.length ? 'the ' + H(vir[0].name) + ' is ' + (vir[0].boson ? 'a virtual particle, ' : '') + 'present only on the way and cannot be seen from outside' : d.spect ? 'plus the spectators ' + H('*u*, *d*') : '' },
        { label: 'Shape of the diagram', value: d.single ? '1 vertex' : ch === 's' ? 'merge into 1 line, then separate' : ch === 't' ? (key() === 'compton' ? 'exchange an electron line' : 'exchange a particle in passing') : 'break up', note: d.single ? 'only a component; energy and momentum cannot be conserved at the same time, so it does not actually occur' : ch ? 'called the ' + H('*' + ch + '*') + '-channel' : 'on the way, the ' + H('*W*^{−}') + ' becomes an electron and an antineutrino' }];
    });
    S.reset(function () { fresh(); });
    function to(id) { S.controls.dia.set(id); fresh(); }
    S.tries([
      { label: 'Read the diagram from left to right', look: 'Let time run in the electron–muon diagram. See what happens when a ball reaches a red dot (vertex).', run: function (d) { to('photon'); play(d); },
        learned: 'The electron and the muon exchanged 1 photon and parted. Cut the diagram vertically, and you see the particles present at that time. A vertical line is a way of drawing that does not say which one threw first.' },
      { label: 'What if you rotate the diagram by 90°?', look: 'Rotate the same diagram, then let time run. Look at the names of the particles coming in from the left and at the arrowheads.', run: function (d) { to('photon'); turn(d, true); },
        learned: function () { return 'The scattering diagram became one in which an electron and a positron vanish and a muon pair is born (' + H(react(1)) + '). The connections and the vertices are the same; a line whose arrowhead points left is read as an antiparticle. To make it actually occur, the collision must be energetic enough to supply the mass of 2 muons.'; } },
      { label: 'What if you swing the neutrino to the left?', look: 'In the diagram of neutron β decay, swing only the line of the outgoing neutrino to the left.', run: function (d) { to('beta'); turn(d, true); },
        learned: function () { return 'The line of the outgoing ' + H('ν̄_{e}') + ' became the line of an incoming ' + H('ν_{e}') + '. Now a neutron takes in a neutrino and becomes a proton and an electron (' + H(react(1)) + '). The same vertices serve both for decays and for collisions.'; } }
    ]);
    fresh();
  }

  EPPUI.boot({
    name: 'reaction', title: 'Does this reaction occur? Conservation laws and Feynman diagrams', lead: 'Decide by simple addition whether a particle reaction occurs, and read a reaction from a single diagram.',
    links: [{ href: '../ch03_forces.html#sec3-5', label: 'Section 3.5' }, { href: '../ch03_forces.html#sec3-2', label: 'Section 3.2' }, { href: '../ch08_feynman_rules.html#sec8-3', label: 'Section 8.3' }],
    scenes: [
      { key: 'check', tab: 'Check a reaction', title: 'Does this reaction occur?', lead: 'The particles on the left turn into the particles on the right. Row by row, add the numbers and check that left and right are equal.', setup: setupCheck },
      { key: 'diagram', tab: 'Read and rotate a diagram', title: 'Does rotating the diagram give a different reaction?', lead: 'This picture (a Feynman diagram) shows particle paths. Time runs from left to right. Let time run to read it, then rotate it.', setup: setupDiagram }
    ]
  });
})();
