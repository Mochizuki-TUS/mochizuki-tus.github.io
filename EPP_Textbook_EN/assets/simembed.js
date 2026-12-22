/* Receiver for the embedded simulators (iframe.qsim-embed). Sets the height of an iframe to the value the
   simulator sends with postMessage({qsim:'height', height:h}). Accepts 200-8000 px only, and only from
   an iframe.qsim-embed on this page (same behavior as in CompMatSci_Textbook_EN and ML_Textbook_EN).
   Loaded in the head of a chapter with <script src="assets/simembed.js" defer></script>. */
(function () {
  if (window.__qsimEmbedResize) return;
  window.__qsimEmbedResize = 1;
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.qsim !== 'height') return;
    var h = Number(d.height);
    if (!(h > 200 && h < 8000)) return;
    var fs = document.querySelectorAll('iframe.qsim-embed');
    for (var i = 0; i < fs.length; i++) {
      if (fs[i].contentWindow === e.source) {
        fs[i].style.height = Math.ceil(h) + 'px';
        return;
      }
    }
  });
})();
