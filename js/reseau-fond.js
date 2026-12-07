// Fond animé : paquets de données qui circulent entre des noeuds, flouté.
// Coupé si "réduire les animations" est activé, et en pause quand l'onglet est caché.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas');
  cv.className = 'fond-reseau';
  cv.setAttribute('aria-hidden', 'true');
  document.addEventListener('DOMContentLoaded', function () { document.body.prepend(cv); start(); });

  function start() {
    var ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    var W, H, noeuds = [], liens = [], paquets = [];
    var ACCENT = '183,156,232', VERT = '159,224,180';

    function construire() {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // noeuds sur une grille irrégulière
      noeuds = []; liens = [];
      var pas = W < 700 ? 150 : 210;
      for (var y = pas / 2; y < H + pas; y += pas)
        for (var x = pas / 2; x < W + pas; x += pas)
          noeuds.push({ x: x + (Math.random() - .5) * pas * .6, y: y + (Math.random() - .5) * pas * .6 });
      // liens vers les voisins proches
      noeuds.forEach(function (a, i) {
        noeuds.forEach(function (b, j) {
          if (j <= i) return;
          var d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < pas * 1.25 && Math.random() < .75) liens.push({ a: a, b: b, d: d });
        });
      });
      paquets = [];
      var n = Math.round(liens.length * .35);
      for (var k = 0; k < n; k++) paquets.push(nouveau(true));
    }

    function nouveau(auHasard) {
      var l = liens[Math.random() * liens.length | 0];
      var sens = Math.random() < .5;
      return {
        l: l, sens: sens,
        t: auHasard ? Math.random() : 0,
        v: (40 + Math.random() * 70) / l.d,         // vitesse en "longueur de lien" par seconde
        taille: 2.5 + Math.random() * 3,
        coul: Math.random() < .15 ? VERT : ACCENT
      };
    }

    var avant = performance.now(), actif = true;
    document.addEventListener('visibilitychange', function () { actif = !document.hidden; avant = performance.now(); if (actif) requestAnimationFrame(image); });

    function image(now) {
      if (!actif) return;
      var dt = Math.min((now - avant) / 1000, .05); avant = now;
      ctx.clearRect(0, 0, W, H);

      // liens
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(' + ACCENT + ',.10)';
      ctx.beginPath();
      liens.forEach(function (l) { ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); });
      ctx.stroke();

      // noeuds
      ctx.fillStyle = 'rgba(' + ACCENT + ',.22)';
      noeuds.forEach(function (n) { ctx.beginPath(); ctx.arc(n.x, n.y, 2.2, 0, 6.283); ctx.fill(); });

      // paquets avec une traînée
      paquets.forEach(function (p, i) {
        p.t += p.v * dt;
        if (p.t >= 1) { paquets[i] = nouveau(false); return; }
        var A = p.sens ? p.l.a : p.l.b, B = p.sens ? p.l.b : p.l.a;
        var x = A.x + (B.x - A.x) * p.t, y = A.y + (B.y - A.y) * p.t;
        var t0 = Math.max(0, p.t - 26 / p.l.d);
        var x0 = A.x + (B.x - A.x) * t0, y0 = A.y + (B.y - A.y) * t0;
        var g = ctx.createLinearGradient(x0, y0, x, y);
        g.addColorStop(0, 'rgba(' + p.coul + ',0)');
        g.addColorStop(1, 'rgba(' + p.coul + ',.55)');
        ctx.strokeStyle = g; ctx.lineWidth = p.taille;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = 'rgba(' + p.coul + ',.9)';
        ctx.beginPath(); ctx.arc(x, y, p.taille * .75, 0, 6.283); ctx.fill();
      });
      requestAnimationFrame(image);
    }

    var tempo;
    addEventListener('resize', function () { clearTimeout(tempo); tempo = setTimeout(construire, 200); });
    construire();
    requestAnimationFrame(image);
  }
})();
