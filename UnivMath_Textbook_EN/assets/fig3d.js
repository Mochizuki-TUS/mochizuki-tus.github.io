/* fig3d.js — 立体図（plotly）を，画面に近づいたときに読み込んで回せるようにする（2026-12-17）．
 *
 * HTML の書き方：
 *   <div class="f3d" data-f3d="ch10_fig10-8" style="max-width:520px;aspect-ratio:520/420">
 *   <img src="figs3d/ch10_fig10-8.png" alt="…" loading="lazy">
 *   </div>
 * 図のデータは figs3d/<名前>.js（中身は FIG3D.add("<名前>", {data:[…], layout:{…}}); の 1 文）．
 * plotly.js（gl3d 版）は必要になったとき 1 回だけ CDN から読む．fetch は使わない（file:// でも動く）．
 * 同時に生かす立体図は MAX_LIVE 個まで．超えたら画面から最も遠いものをポスターに戻す．
 * 読み込みに失敗したら，ポスター（静止画）のまま何もしない．
 *
 * 望遠化（2026-12-17 改修）：plotly の既定の視野角 45° では遠近が強すぎる（円柱が上に広がる，軸が傾く）．
 *   カメラを注視点から TELE 倍遠ざけて描き（newPlot の前に layout の eye を TELE 倍する），描いた直後に
 *   gl3d の視野角を fovy' = 2 atan(tan(fovy/2) / TELE) に狭める．図の大きさはそのままで，遠近だけが弱まる．
 *   図のデータ（figs3d/*.js）の eye は視野角 45° のときの値のまま．glplot.fovy が数値でなければ
 *   45° のカメラで描き直す（今までどおりの見え方）．掛けた倍率は box._f3dTele，既定の倍率は FIG3D.TELE．
 *   奥行きの精度を保つため zNear も ZNEAR_K 倍する（カメラが遠いと面の上の線がちらつくため）．
 * 背景は透明（例題・解答の灰色の囲みの中でも白い箱にならない）．
 */
(function () {
  'use strict';
  if (window.FIG3D && window.FIG3D._ready) return;

  var PLOTLY_URL = 'https://cdn.jsdelivr.net/npm/plotly.js-gl3d-dist-min@4.1.1/plotly-gl3d.min.js';
  var MAX_LIVE = 6;
  var TELE = 2.5;          // 望遠化の倍率（カメラの距離の倍率．視野角は約 45°/TELE）
  var ZNEAR_K = 6.25;      // zNear の倍率（= TELE²．奥行きの分解能を視野角 45° のときと同じに保つ）
  var CLEAR = 'rgba(0,0,0,0)';
  var me = document.currentScript;
  var BASE = me && me.src ? new URL('../figs3d/', me.src).href : 'figs3d/';
  var EN = (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;
  var TXT = EN ? {
    reset: '↺ Reset view', zin: '+', zout: '−', hint: 'Drag to rotate',
    rotOn: 'Rotate', rotOff: 'Stop rotating', zinT: 'Zoom in', zoutT: 'Zoom out',
    hintTouch: 'Tap “Rotate”, then drag'
  } : {
    reset: '↺ 最初の向き', zin: '＋', zout: '−', hint: 'ドラッグで回せます',
    rotOn: '回す', rotOff: '回すのをやめる', zinT: '拡大', zoutT: '縮小',
    hintTouch: '「回す」を押してからドラッグ'
  };
  var TOUCH = !!(window.matchMedia && window.matchMedia('(hover:none) and (pointer:coarse)').matches);

  var specs = {};      // 名前 → {data, layout}
  var waiting = {};    // 名前 → [resolve, …]
  var scripts = {};    // url → Promise
  var live = [];       // 生きている .f3d 要素

  function loadScript(url) {
    if (scripts[url]) return scripts[url];
    scripts[url] = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = url; s.async = true;
      s.onload = function () { res(); };
      s.onerror = function () { delete scripts[url]; rej(new Error('load ' + url)); };
      document.head.appendChild(s);
    });
    return scripts[url];
  }

  function getSpec(name) {
    if (specs[name]) return Promise.resolve(specs[name]);
    var p = new Promise(function (res) { (waiting[name] = waiting[name] || []).push(res); });
    return loadScript(BASE + encodeURIComponent(name) + '.js').then(function () { return p; });
  }

  function webglOK() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function camera(gd) {
    try { return gd._fullLayout.scene._scene.getCamera(); } catch (e) { /* 下へ */ }
    return clone((gd.layout.scene && gd.layout.scene.camera) || {});
  }

  function zoom(box, f) {
    var gd = box._f3dPlot;
    if (!gd || !window.Plotly) return;
    var cam = camera(gd), e = cam.eye, c = cam.center || { x: 0, y: 0, z: 0 };
    var ne = { x: c.x + (e.x - c.x) * f, y: c.y + (e.y - c.y) * f, z: c.z + (e.z - c.z) * f };
    var d = Math.sqrt(Math.pow(ne.x - c.x, 2) + Math.pow(ne.y - c.y, 2) + Math.pow(ne.z - c.z, 2));
    var k = box._f3dTele || 1;
    if (d < 0.35 * k || d > 12 * k) return;
    Plotly.relayout(gd, { 'scene.camera.eye': ne });
  }

  function reset(box) {
    var gd = box._f3dPlot;
    if (!gd || !window.Plotly || !box._f3dCam) return;
    Plotly.relayout(gd, { 'scene.camera': clone(box._f3dCam) });
  }

  // 望遠化の倍率（平行投影の図とカメラの無い図は 1）．
  function teleOf(cam) {
    if (!cam || !cam.eye || !(TELE > 1)) return 1;
    if (cam.projection && cam.projection.type === 'orthographic') return 1;
    return TELE;
  }

  // カメラを注視点から k 倍遠ざけたもの．
  function farCam(cam, k) {
    var c = clone(cam), e = c.eye, o = c.center || { x: 0, y: 0, z: 0 };
    if (e && k !== 1) c.eye = { x: o.x + (e.x - o.x) * k, y: o.y + (e.y - o.y) * k, z: o.z + (e.z - o.z) * k };
    return c;
  }

  // 描いた直後に視野角を狭める．できたら true．
  // 注意：newPlot の直後に relayout で eye を変えると，plotly の内部のカメラに反映されないことがある
  //（試験で確かめた）．そのため eye は newPlot の前に layout の側で K 倍しておき，ここでは視野角だけを変える．
  function narrowFov(gd, K) {
    try {
      var gl = gd._fullLayout.scene._scene.glplot;
      if (!gl || typeof gl.fovy !== 'number') return false;
      gl.fovy = 2 * Math.atan(Math.tan(gl.fovy / 2) / K);
      if (typeof gl.zNear === 'number') gl.zNear = gl.zNear * ZNEAR_K;
      if (typeof gl.redraw === 'function') gl.redraw();
      return true;
    } catch (err) {
      return false;
    }
  }

  function btn(text, title, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'f3d-btn';
    b.textContent = text;
    if (title) { b.title = title; b.setAttribute('aria-label', title); }
    b.addEventListener('click', fn);
    return b;
  }

  // .f3d を div.f3d-wrap で包み，下に操作列を付ける（1 回だけ）．
  function prepare(box) {
    if (box._f3dWrap) return;
    var wrap = document.createElement('div');
    wrap.className = 'f3d-wrap';
    if (box.style.maxWidth) wrap.style.maxWidth = box.style.maxWidth;
    box.parentNode.insertBefore(wrap, box);
    wrap.appendChild(box);
    var ctl = document.createElement('div');
    ctl.className = 'f3d-ctl';
    ctl.style.visibility = 'hidden';   // 場所は先に取っておく（読み込み後にページがずれないように）
    if (TOUCH) {
      var cover = document.createElement('div');
      cover.className = 'f3d-cover';
      box.appendChild(cover);
      var rot = btn(TXT.rotOn, '', function () {
        var on = !box.classList.contains('f3d-on');
        box.classList.toggle('f3d-on', on);
        rot.textContent = on ? TXT.rotOff : TXT.rotOn;
        rot.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      rot.classList.add('f3d-rot');
      rot.setAttribute('aria-pressed', 'false');
      ctl.appendChild(rot);
    }
    ctl.appendChild(btn(TXT.reset, '', function () { reset(box); }));
    ctl.appendChild(btn(TXT.zin, TXT.zinT, function () { zoom(box, 1 / 1.2); }));
    ctl.appendChild(btn(TXT.zout, TXT.zoutT, function () { zoom(box, 1.2); }));
    var hint = document.createElement('span');
    hint.className = 'f3d-hint';
    hint.textContent = TOUCH ? TXT.hintTouch : TXT.hint;
    ctl.appendChild(hint);
    wrap.appendChild(ctl);
    box._f3dWrap = wrap;
    box._f3dCtl = ctl;
  }

  function distance(box) {
    var r = box.getBoundingClientRect(), vh = window.innerHeight || 800;
    var mid = (r.top + r.bottom) / 2;
    return Math.abs(mid - vh / 2);
  }

  function retire(box) {
    var i = live.indexOf(box);
    if (i >= 0) live.splice(i, 1);
    var gd = box._f3dPlot;
    if (gd) {
      try { window.Plotly && Plotly.purge(gd); } catch (e) { /* 何もしない */ }
      if (gd.parentNode) gd.parentNode.removeChild(gd);
    }
    box._f3dPlot = null;
    box._f3dState = '';
    box.classList.remove('f3d-live');
    if (box._f3dCtl) box._f3dCtl.style.visibility = 'hidden';
  }

  function makeRoom() {
    while (live.length >= MAX_LIVE) {
      var far = null, fd = -1;
      for (var i = 0; i < live.length; i++) {
        var d = distance(live[i]);
        if (d > fd) { fd = d; far = live[i]; }
      }
      if (!far) break;
      retire(far);
    }
  }

  function activate(box) {
    if (box._f3dState) return;           // 読み込み中か，生きている
    var name = box.getAttribute('data-f3d');
    if (!name) return;
    box._f3dState = 'loading';
    prepare(box);
    Promise.all([loadScript(PLOTLY_URL), getSpec(name)]).then(function (r) {
      var spec = r[1];
      if (box._f3dState !== 'loading' || !window.Plotly) return;
      makeRoom();
      var gd = document.createElement('div');
      gd.className = 'f3d-plot';
      box.insertBefore(gd, box.firstChild);
      var layout = clone(spec.layout);
      layout.autosize = true;
      delete layout.width; delete layout.height;
      layout.paper_bgcolor = CLEAR; layout.plot_bgcolor = CLEAR;      // 背景は透明
      if (layout.scene) layout.scene.bgcolor = CLEAR;
      var cfg = { displayModeBar: false, scrollZoom: false, responsive: true,
                  doubleClick: false, showTips: false, staticPlot: false };
      // 望遠化：カメラを K 倍遠ざけて描き，描いた直後に視野角を狭める．「最初の向き」は望遠化した後のカメラ．
      var cam0 = clone((layout.scene && layout.scene.camera) || {});
      var K = layout.scene ? teleOf(cam0) : 1;
      if (K !== 1) layout.scene.camera = farCam(cam0, K);
      box._f3dCam = clone((layout.scene && layout.scene.camera) || {});
      box._f3dTele = 1;
      box._f3dPlot = gd;
      return Plotly.newPlot(gd, spec.data, layout, cfg).then(function () {
        if (box._f3dPlot !== gd || K === 1) return;
        if (narrowFov(gd, K)) { box._f3dTele = K; return; }
        // 視野角を変えられなかった：今までどおりのカメラ（視野角 45° のときの値）で描き直す．
        try { Plotly.purge(gd); } catch (e) { /* 何もしない */ }
        layout.scene.camera = cam0;
        box._f3dCam = clone(cam0);
        return Plotly.newPlot(gd, spec.data, layout, cfg);
      }).then(function () {
        if (box._f3dPlot !== gd) return;
        box._f3dState = 'live';
        live.push(box);
        box.classList.add('f3d-live');
        if (box._f3dCtl) box._f3dCtl.style.visibility = '';
      });
    }).catch(function () {
      // 失敗：ポスターのまま
      if (box._f3dPlot) { try { Plotly.purge(box._f3dPlot); } catch (e) { /* 何もしない */ }
        if (box._f3dPlot.parentNode) box._f3dPlot.parentNode.removeChild(box._f3dPlot); }
      box._f3dPlot = null;
      box._f3dState = 'failed';
      box.classList.remove('f3d-live');
    });
  }

  window.FIG3D = {
    _ready: true,
    add: function (name, spec) {
      specs[name] = spec;
      var w = waiting[name];
      if (w) { delete waiting[name]; w.forEach(function (f) { f(spec); }); }
    },
    live: function () { return live.slice(); },
    MAX_LIVE: MAX_LIVE,
    TELE: TELE,
    ZNEAR_K: ZNEAR_K
  };

  function start() {
    var boxes = document.querySelectorAll('.f3d[data-f3d]');
    if (!boxes.length) return;
    if (!webglOK()) return;                // WebGL が使えない：ポスターのまま
    for (var k = 0; k < boxes.length; k++) prepare(boxes[k]);
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < Math.min(boxes.length, MAX_LIVE); i++) activate(boxes[i]);
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) activate(en.target); });
    }, { rootMargin: '400px 0px 400px 0px' });
    for (var j = 0; j < boxes.length; j++) io.observe(boxes[j]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
