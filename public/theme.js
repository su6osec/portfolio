/* Light/dark only: persisted choice wins, otherwise system preference.
   Loaded synchronously in <head> so the theme is set before first paint.
   Kept external so the CSP needs no inline-script hash for it. */
(function () {
  document.documentElement.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t !== 'light' && t !== 'dark') {
      t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = t;
    document.documentElement.style.colorScheme = t;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
