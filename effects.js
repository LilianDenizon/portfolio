// Animations et interactions du portfolio
// Amélioration progressive : sans ce fichier, le site reste complet et lisible.
(function () {
  var d = document, root = d.documentElement;
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var souris = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (!calme) root.classList.add('js');

  d.addEventListener('DOMContentLoaded', function () {
    terminal();
    if (calme) return; // réglage "réduire les animations" : on s'arrête là

    /* 1. Titres principaux découpés mot par mot */
    d.querySelectorAll('.hero h1, .ph h1').forEach(function (h) {
      var i = 0;
      function emballer(n) {
        var w = d.createElement('span'), wi = d.createElement('span');
        w.className = 'w'; wi.className = 'wi'; wi.style.setProperty('--d', i++);
        n.parentNode.insertBefore(w, n); wi.appendChild(n); w.appendChild(wi);
      }
      [].slice.call(h.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var mots = n.textContent.split(/(\s+)/);
          var frag = d.createDocumentFragment();
          mots.forEach(function (m) {
            if (!m) return;
            if (/^\s+$/.test(m)) { frag.appendChild(d.createTextNode(' ')); return; }
            var t = d.createTextNode(m); frag.appendChild(t);
          });
          var enfants = [].slice.call(frag.childNodes);
          h.replaceChild(frag, n);
          enfants.forEach(function (c) { if (c.textContent.trim()) emballer(c); });
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          emballer(n);
        }
      });
      h.classList.add('split');
    });

    /* 2. Apparition au défilement, en cascade */
    var sel = '.sec .hd,.sec .indice,.sec .card,.sec .skill,.sec .tab,.sec .lst li,.sec .tags,.sec>p,.sec .about .txt>p';
    var els = [].slice.call(d.querySelectorAll(sel)), groupes = new Map();
    els.forEach(function (e) {
      var p = e.parentNode, n = groupes.get(p) || 0; groupes.set(p, n + 1);
      e.classList.add('rv'); e.style.setProperty('--i', Math.min(n, 6));
    });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var e = x.target; io.unobserve(e); e.classList.add('in');
        setTimeout(function () { e.classList.remove('rv', 'in'); e.style.removeProperty('--i'); }, 1500);
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });

    /* 3. Lignes de séparation qui se dessinent */
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); io2.unobserve(x.target); } });
    }, { threshold: 0 });
    d.querySelectorAll('.sec').forEach(function (s) { io2.observe(s); });

    /* 4. Effet "décodage" des titres de section */
    function brouiller(h) {
      if (!h) return;
      var n = [].slice.call(h.childNodes).filter(function (c) { return c.nodeType === 3 && c.textContent.trim(); })[0];
      if (!n) return;
      h.setAttribute('aria-label', h.textContent.trim());
      var fin = n.textContent, maj = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', min = 'abcdefghijklmnopqrstuvwxyz';
      var debut = performance.now(), duree = 650;
      (function pas(t) {
        var k = Math.min(1, (t - debut) / duree), out = '';
        for (var j = 0; j < fin.length; j++) {
          var c = fin[j];
          if (j / fin.length < k || !/[a-zà-ÿ]/i.test(c)) out += c;
          else out += (c === c.toUpperCase() ? maj : min)[Math.random() * 26 | 0];
        }
        n.textContent = out;
        if (k < 1) requestAnimationFrame(pas); else { n.textContent = fin; h.removeAttribute('aria-label'); }
      })(debut);
    }

    /* 5. Barre de progression, en-tête qui se réduit, retour en haut */
    var barre = d.createElement('div'); barre.className = 'prog'; d.body.appendChild(barre);
    var haut = d.createElement('button'); haut.className = 'totop'; haut.type = 'button';
    haut.setAttribute('aria-label', 'Retour en haut de la page');
    haut.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    haut.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
    d.body.appendChild(haut);
    var hdr = d.querySelector('.hdr'), occupe = false;
    function auScroll() {
      var y = scrollY, max = root.scrollHeight - innerHeight;
      barre.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      hdr.classList.toggle('sc', y > 24);
      haut.classList.toggle('show', y > 700);
      occupe = false;
    }
    addEventListener('scroll', function () { if (!occupe) { occupe = true; requestAnimationFrame(auScroll); } }, { passive: true });
    auScroll();

    /* 6. Effets à la souris (ordinateur uniquement) */
    if (!souris) return;
    d.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card,.skill,.ct');
      if (c) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }
    });

    var hero = d.querySelector('.hero'), art = d.querySelector('.art');
    if (hero && art) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        art.style.setProperty('--ry', (x * 12) + 'deg'); art.style.setProperty('--rx', (-y * 9) + 'deg');
      });
      hero.addEventListener('pointerleave', function () { art.style.setProperty('--ry', '0deg'); art.style.setProperty('--rx', '0deg'); });
    }
  });

  /* Terminal de l'accueil : commandes des TP tapées en boucle */
  function terminal() {
    var el = d.getElementById('term');
    if (!el || calme) return; // sans animation : le contenu fixe du HTML reste affiché
    var CMD = [
      ['ansible-playbook -i inventaire site.yml', 'PLAY RECAP · <span class="ok">ok=12 changed=3 failed=0</span>'],
      ['systemctl status zabbix-agent', '● zabbix-agent.service · <span class="ok">active (running)</span>'],
      ['haproxy -c -f /etc/haproxy/haproxy.cfg', '<span class="ok">Configuration file is valid</span>'],
      ['ping -c 1 srv-web.lan', '64 bytes from srv-web.lan · <span class="ok">time=0.4 ms</span>']
    ];
    var i = 0, visible = true;
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(el);
    function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    async function boucle() {
      for (;;) {
        var c = CMD[i % CMD.length]; i++;
        el.innerHTML = '<span class="p">$</span> <span class="cmd"></span><span class="car"></span>';
        var cmd = el.querySelector('.cmd');
        for (var k = 1; k <= c[0].length; k++) {
          while (!visible || d.hidden) await attendre(300);
          cmd.textContent = c[0].slice(0, k);
          await attendre(38 + Math.random() * 55);
        }
        await attendre(350);
        el.querySelector('.car').remove();
        el.insertAdjacentHTML('beforeend', '<span class="out">' + c[1] + '</span><span class="p">$</span> <span class="car"></span>');
        await attendre(2600);
      }
    }
    setTimeout(boucle, 1400);
  }
})();
