// ===== MODIFIE TES ÉTAPES ICI (de la plus ancienne à la plus récente) =====
const ETAPES = [
  {
    "id": "bac",
    "date": "2023 – 2024",
    "title": "Bac général",
    "place": "Lycée Henri Wallon",
    "full": "Baccalauréat général, mention Bien",
    "text": "Spécialités Mathématiques et NSI au lycée Henri Wallon de Valenciennes. Premières bases d'algorithmique et de programmation.",
    "tags": [
      "Mathématiques",
      "NSI"
    ]
  },
  {
    "id": "licence",
    "date": "2024 – 2025",
    "title": "Licence Informatique",
    "place": "Valenciennes",
    "full": "1ère année de Licence Informatique",
    "text": "Une année à l'université de Valenciennes, centrée sur les mathématiques (nombres complexes, matrices), avant de me réorienter vers l'École-IT.",
    "tags": [
      "Mathématiques"
    ]
  },
  {
    "id": "bachelor",
    "date": "Nov. 2025 – juin 2026",
    "title": "Bachelor",
    "place": "École-IT",
    "full": "1ère année de Bachelor, École-IT",
    "text": "Une année en école d'informatique à Valenciennes, avec un stage de juin à juillet 2026 : la création du site vitrine de LML Événement.",
    "tags": [
      "Développement web",
      "Stage"
    ]
  },
  {
    "id": "bts",
    "date": "2026 – 2027",
    "title": "BTS SIO SISR",
    "place": "Lycée Henri Wallon",
    "full": "2ème année de BTS SIO, option SISR (en cours)",
    "text": "Solutions d'infrastructure, systèmes et réseaux. TP de réseau, de haute disponibilité, de supervision, de conteneurisation, d'automatisation et de cybersécurité. Stage SIEM-XDR prévu chez RUBIKA début 2027.",
    "tags": [
      "Ansible",
      "Zabbix",
      "HAProxy"
    ]
  }
];

const tabs = document.getElementById('tabs');
const detail = document.getElementById('parcours-detail');
const arrow = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let selected = ETAPES.length - 1;

function render(dir) {
  tabs.style.setProperty('--prog', selected);
  tabs.innerHTML = ETAPES.map((s, i) =>
    `<button class="tab${i < selected ? ' past' : ''}" role="tab" id="tab-${i}" aria-selected="${i === selected}" aria-controls="parcours-detail" tabindex="${i === selected ? 0 : -1}" data-i="${i}">
      <span class="dot"></span><span class="d">${s.date}</span><span class="t">${s.title}</span><span class="p">${s.place}</span></button>`).join('');
  const c = ETAPES[selected];
  detail.setAttribute('aria-labelledby', 'tab-' + selected);
  detail.innerHTML = `<div><p class="dd">${c.date}${selected === ETAPES.length - 1 ? ' · EN COURS' : ''}</p><h3>${c.full}</h3><p class="tx">${c.text}</p>
    <div class="tags">${c.tags.map(t => `<span>${t}</span>`).join('')}</div></div>
    <a class="btn out" href="${c.id}.html">Voir la page de cette année</a>`;
  if (dir) {
    detail.style.setProperty('--dir', dir);
    detail.classList.remove('swap'); void detail.offsetWidth; detail.classList.add('swap');
  }
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  const p = selected; selected = +b.dataset.i; render(selected > p ? 1 : -1);
  document.getElementById('tab-' + selected).focus();
});
tabs.addEventListener('keydown', e => {
  const n = ETAPES.length; let i = selected;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') i = (i + 1) % n;
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') i = (i + n - 1) % n;
  else if (e.key === 'Home') i = 0;
  else if (e.key === 'End') i = n - 1;
  else return;
  e.preventDefault(); const p = selected; selected = i; render(i > p ? 1 : -1);
  document.getElementById('tab-' + i).focus();
});
render();
