/* Dark-only site. This runs synchronously in <head> to (1) mark JS as
   available before first paint, so scroll-reveal only hides content
   when it can reveal it again, and (2) clear the stored light/dark
   preference from the previous build — there is no light mode to
   restore. Kept external so the CSP needs no inline-script hash. */
(function () {
  document.documentElement.classList.add('js');
  try { localStorage.removeItem('theme'); } catch { /* storage blocked */ }
})();
