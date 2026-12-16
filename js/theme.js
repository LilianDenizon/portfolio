// Thème clair / sombre : suit le réglage de l'appareil, puis le choix du visiteur.
(function () {
  var root = document.documentElement, cle = 'theme', tc;
  function lu() { try { return localStorage.getItem(cle); } catch (e) { return null; } }
  function sombre() { var v = lu(); return v ? v === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  function appliquer(d) {
    root.setAttribute('data-theme', d ? 'dark' : 'light');
    tc = tc || document.querySelector('meta[name=theme-color]');
    if (tc) tc.setAttribute('content', d ? '#1d1a27' : '#faf9fd');
    var b = document.getElementById('theme');
    if (b) {
      b.setAttribute('aria-pressed', d ? 'true' : 'false');
      b.setAttribute('aria-label', d ? 'Passer au thème clair' : 'Passer au thème sombre');
      var t = b.querySelector('.t'); if (t) t.textContent = d ? 'Thème clair' : 'Thème sombre';
    }
  }
  appliquer(sombre());
  document.addEventListener('DOMContentLoaded', function () {
    appliquer(sombre());
    var b = document.getElementById('theme');
    if (!b) return;
    b.addEventListener('click', function () {
      var d = root.getAttribute('data-theme') !== 'dark';
      try { localStorage.setItem(cle, d ? 'dark' : 'light'); } catch (e) {}
      appliquer(d);
    });
  });
})();
