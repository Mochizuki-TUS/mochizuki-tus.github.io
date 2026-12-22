/* symop-figure.js — operation selector for rotatable figures (Part VI of the solid-state physics textbook).
 *
 * Works on top of crystal-viewer.js (which is not modified).  No dependency, no text in any language here:
 * every word shown to the reader lives in the HTML of the figure.
 *
 * HTML:   <figure class="symop"> … <div class="c3d" data-c3d="NAME">…</div> …
 *           <button type="button" data-symop-key="op" data-symop-val="mz">        choose a value of one key
 *           <button type="button" data-symop-key="n" data-symop-step="1">         move along the values of a key (no wrap)
 *           <div data-symop-status aria-live="polite"></div>                      filled from the template of the current state
 *           <template data-symop-state="mz:7">…</template>
 *             (or one template per value of the first key, data-symop-state="mz", completed from symop.fill["mz:7"]:
 *              <span data-symop-fill="t"></span> gets fill.t;  data-symop-if="move" / "!move" keeps the element or drops it)
 *           <tr data-symop-row="mz">                                              marked while key "row" (first key) has this value
 *           <g data-symop-turn="45">                                              SVG hand turned by 45 deg x (value of the first key)
 * Data (figs3d/NAME.js):  symop: { keys: ["op","ni"], values: {op:[…], ni:[…]}, initial: {op:"mz", ni:"7"},
 *           base: [number of common items of each panel], variants: { "mz:7": [ [items of panel 0], [items of panel 1] ] } }
 *         panels[k].items = common items + items of the initial state (so the figure is right even without this file).
 * On a narrow screen the buttons stand above the figure; after a press the page is scrolled just enough to show the part of
 * the figure given by  data-symop-focus  (fraction of its height, on the <figure>), never moving the buttons out of sight.
 * An item with  side: s  is an arrow drawn beside its site: before each drawing it is shifted by s (figure units)
 * along the screen-horizontal direction, which is always perpendicular to the vertical axis of the viewer.
 */
(function () {
  'use strict';

  function each(list, f) { Array.prototype.forEach.call(list, f); }

  function shiftSide(panel) {
    var r = null;
    panel.items.forEach(function (it) {
      if (it.side == null) return;
      if (!r) r = panel.view().r;
      var s = it.side;
      it.a = [it.a0[0] + s * r[0], it.a0[1] + s * r[1], it.a0[2] + s * r[2]];
      it.b = [it.b0[0] + s * r[0], it.b0[1] + s * r[1], it.b0[2] + s * r[2]];
    });
  }

  /* a label with  w  (its width in pt) is pushed back into the frame when the rotation would carry it out */
  function keepInside(panel) {
    var r = null, C = panel.C, W = (panel.box[1] - panel.box[0]) / panel.ptUnit;
    panel.items.forEach(function (it) {
      if (it.t !== 'text' || !it.w) return;
      if (!r) r = panel.view().r;
      if (it.dx0 == null) it.dx0 = it.dx || 0;
      var x = ((it.p[0] - C[0]) * r[0] + (it.p[1] - C[1]) * r[1] + (it.p[2] - C[2]) * r[2] + panel.c2[0] - panel.box[0]) / panel.ptUnit + it.dx0;
      var left = it.ha === 'right' ? x - it.w : it.ha === 'left' ? x : x - it.w / 2;
      it.dx = it.dx0 + Math.max(0, 3 - left) - Math.max(0, left + it.w - W + 3);
    });
  }

  function attach(root, fig) {
    var S = fig.data.symop;
    if (!S) return;
    var state = {}, first = S.keys[0];
    S.keys.forEach(function (k) { state[k] = S.initial[k]; });
    var common = fig.panels.map(function (p, i) { return p.P.items.slice(0, S.base[i]); });
    fig.panels.forEach(function (p) {
      var draw = p.draw;
      p.draw = function () { shiftSide(p); keepInside(p); return draw.call(p); };
    });
    var box = root.querySelector('[data-symop-status]');
    var templates = {};
    each(root.querySelectorAll('template[data-symop-state]'), function (t) { templates[t.getAttribute('data-symop-state')] = t; });
    var buttons = root.querySelectorAll('button[data-symop-key]');

    function index(key) { return S.values[key].indexOf(state[key]); }
    function target(b) {            /* the value a button leads to, or null at the end of the row */
      var key = b.getAttribute('data-symop-key'), step = b.getAttribute('data-symop-step');
      if (step == null) return b.getAttribute('data-symop-val');
      var j = index(key) + parseInt(step, 10);
      return j < 0 || j >= S.values[key].length ? null : S.values[key][j];
    }
    function show() {
      var id = S.keys.map(function (k) { return state[k]; }).join(':'), v = S.variants[id];
      if (!v) return;
      fig.panels.forEach(function (p, i) { p.items = common[i].concat(v[i] || []); p.prepare(); });
      fig.drawAll();
      each(buttons, function (b) {
        if (b.hasAttribute('data-symop-step')) b.setAttribute('aria-disabled', target(b) == null ? 'true' : 'false');
        else if (!b.hasAttribute('data-symop-plain')) b.setAttribute('aria-pressed', state[b.getAttribute('data-symop-key')] === b.getAttribute('data-symop-val') ? 'true' : 'false');
      });
      var tpl = templates[id] || templates[state[first]];
      if (box && tpl) {
        var words = tpl.content.cloneNode(true), fill = (S.fill || {})[id] || {};
        each(words.querySelectorAll('[data-symop-if]'), function (e) {
          var k = e.getAttribute('data-symop-if'), no = k.charAt(0) === '!';
          if (!fill[no ? k.slice(1) : k] !== no) e.parentNode.removeChild(e);
        });
        each(words.querySelectorAll('[data-symop-fill]'), function (e) { e.innerHTML = fill[e.getAttribute('data-symop-fill')] || ''; });
        box.textContent = ''; box.appendChild(words);
      }
      each(root.querySelectorAll('[data-symop-row]'), function (r) { r.classList.toggle('symop-now', r.getAttribute('data-symop-row') === state[first]); });
      each(root.querySelectorAll('[data-symop-turn]'), function (g) {
        g.setAttribute('transform', 'rotate(' + parseFloat(g.getAttribute('data-symop-turn')) * index(first) + ')');
      });
      root.setAttribute('data-symop-current', id);
    }
    function reveal() {
      if (!window.matchMedia || !window.matchMedia('(max-width: 760px)').matches) return;
      var r = fig.stage.getBoundingClientRect(), f = parseFloat(root.getAttribute('data-symop-focus')) || 1;
      var bar = document.querySelector('header.site'), top = bar && getComputedStyle(bar).position === 'sticky' ? bar.getBoundingClientRect().bottom : 0;
      var row = root.querySelector('.symop-btns').getBoundingClientRect().top;
      var d = Math.min(r.top + f * r.height + 6 - window.innerHeight, row - Math.max(top, 0) - 6);
      if (d > 4) window.scrollBy({ top: d, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    each(buttons, function (b) {
      b.addEventListener('click', function () {
        var t = target(b);
        if (t == null) return;
        state[b.getAttribute('data-symop-key')] = t;
        show();
        reveal();
      });
    });
    root.classList.add('symop-on');
    fig.layout();                    /* the column of the figure may have become narrower */
    show();
  }

  function start() {
    each(document.querySelectorAll('.symop'), function (root) {
      var host = root.querySelector('[data-c3d]'), left = 600;
      if (!host) return;
      (function wait() {             /* the viewer builds the figure after its data file has arrived */
        if (host._c3d) { attach(root, host._c3d); return; }
        if (left-- > 0) setTimeout(wait, left > 540 ? 25 : 200);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
