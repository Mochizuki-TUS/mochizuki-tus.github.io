/* 閲覧ガード（シミュレーター用）．EPP_Textbook/assets/access-guard.js と同じ鍵と値にしておくこと．
   章の中の iframe では何もしない（章の側のガードを通っているため）．直接開いたときだけ，鍵が無ければ入口へ戻す． */
(function () {
  var ACCESS_KEY = 'textbookAccess';
  var ACCESS_VALUE = 'verified-2026-08';
  var framed = true, allowed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed) return;
  try { allowed = sessionStorage.getItem(ACCESS_KEY) === ACCESS_VALUE; } catch (e) { allowed = false; }
  if (!allowed) {
    document.documentElement.style.display = 'none';
    window.location.replace('../../education.html#epp-textbook');
  }
})();
