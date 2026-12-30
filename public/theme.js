/* Light/dark only: persisted choice wins, otherwise system preference.
   Loaded synchronously in <head> so the theme is set before first paint.
   Kept external so the CSP needs no inline-script hash for it.
   Also syncs the theme-color meta so mobile browser chrome matches the
   chosen theme even when it differs from the OS setting. */
(function () {
  document.documentElement.classList.add('js');
  let t;
  try {
    t = localStorage.getItem('theme');
    if (t !== 'light' && t !== 'dark') {
      t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  } catch {
    t = 'light';
  }
  document.documentElement.dataset.theme = t;
  document.documentElement.style.colorScheme = t;
  var meta = document.getElementById('theme-color');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#101014' : '#F6F1E9');
})();
