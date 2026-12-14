/* Access guard for the advanced textbooks (English edition).
   The five protected books (Computational Materials Science, Solid-State Physics,
   Density Functional Theory, Linear Response Theory, Elementary Particle Physics)
   share one password and one storage key: once the password is confirmed on
   education-en.html, all of them open in this tab. ACCESS_KEY and ACCESS_VALUE
   must match the other access-guard.js files; only the return anchor in the
   last line differs. */
(function () {
  var ACCESS_KEY = 'textbookAccess';
  var ACCESS_VALUE = 'verified-2026-08';
  var allowed = false;

  try {
    allowed = sessionStorage.getItem(ACCESS_KEY) === ACCESS_VALUE;
  } catch (e) {
    allowed = false;
  }

  if (!allowed) {
    document.documentElement.style.display = 'none';
    window.location.replace('../education-en.html#ssp-textbook');
  }
})();

/* 図の利用：各図の下に「この図を使う」を付ける，サイト共通の figure-use.js を読み込む（2026-12-14）． */
(function () {
  var me = document.currentScript;
  if (!me || !me.src) return;
  var s = document.createElement('script');
  s.src = new URL('../../figure-use.js', me.src).href;
  s.defer = true;
  document.head.appendChild(s);
})();
