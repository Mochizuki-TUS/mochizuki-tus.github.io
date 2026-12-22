/* Access guard for the simulators (English edition). Keep the key and the value the same as in EPP_Textbook_EN/assets/access-guard.js.
   Inside an iframe in a chapter it does nothing (the chapter has its own guard). Opened directly without the key, it returns to the entrance. */
(function () {
  var ACCESS_KEY = 'textbookAccess';
  var ACCESS_VALUE = 'verified-2026-08';
  var framed = true, allowed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed) return;
  try { allowed = sessionStorage.getItem(ACCESS_KEY) === ACCESS_VALUE; } catch (e) { allowed = false; }
  if (!allowed) {
    document.documentElement.style.display = 'none';
    window.location.replace('../../education-en.html#epp-textbook');
  }
})();
