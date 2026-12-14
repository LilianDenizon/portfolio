(function () {
  var ac = document.getElementById('ac');
  var items = Array.prototype.slice.call(document.querySelectorAll('#menu button'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.ac-tabs button'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.ac-panel'));
  var names = ['profil', 'parcours', 'experiences', 'contact'];
  var cur = 0;

  function marque(i) {
    cur = (i + items.length) % items.length;
    items.forEach(function (b, k) { b.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
  }
  function ouvre(nom, majHash) {
    if (names.indexOf(nom) < 0) return;
    ac.classList.add('is-view');
    tabs.forEach(function (t) { var on = t.getAttribute('data-go') === nom; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panels.forEach(function (p) { var on = p.id === 'p-' + nom; p.classList.toggle('on', on); p.hidden = !on; });
    marque(names.indexOf(nom));
    if (majHash !== false) history.replaceState(null, '', '#' + nom);
    window.scrollTo(0, 0);
    var t = document.getElementById('t-' + nom); if (t && majHash !== 'init') t.focus({ preventScroll: true });
  }
  function accueil() {
    ac.classList.remove('is-view');
    history.replaceState(null, '', location.pathname);
    items[cur].focus({ preventScroll: true });
  }

  items.forEach(function (b, k) {
    b.addEventListener('mouseenter', function () { marque(k); });
    b.addEventListener('focus', function () { marque(k); });
    b.addEventListener('click', function () { ouvre(b.getAttribute('data-go')); });
  });
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { ouvre(t.getAttribute('data-go')); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      ouvre(names[(k + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]);
    });
  });
  document.getElementById('back').addEventListener('click', accueil);

  document.addEventListener('keydown', function (e) {
    if (ac.classList.contains('is-view')) { if (e.key === 'Escape') accueil(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); marque(cur + 1); items[cur].focus({ preventScroll: true }); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); marque(cur - 1); items[cur].focus({ preventScroll: true }); }
    else if (e.key === 'Enter' && document.activeElement && document.activeElement.tagName !== 'BUTTON' && document.activeElement.tagName !== 'A') { ouvre(items[cur].getAttribute('data-go')); }
  });

  // frise : détail de l'étape
  var steps = Array.prototype.slice.call(document.querySelectorAll('#steps button'));
  var detail = document.querySelector('#detail p');
  function etape(b) {
    steps.forEach(function (s) { s.setAttribute('aria-pressed', s === b ? 'true' : 'false'); });
    detail.textContent = b.getAttribute('data-d');
  }
  steps.forEach(function (b) { b.addEventListener('click', function () { etape(b); }); });
  etape(steps[steps.length - 1]);

  marque(0);
  var h = location.hash.replace('#', '');
  if (names.indexOf(h) >= 0) ouvre(h, 'init');
})();
