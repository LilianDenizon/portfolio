// ===== AJOUTE TES ENTRÉES ICI (la plus récente en premier) =====
const VEILLE = [
  { date: "2026-11-27", source: "[Nom du site]", titre: "[Titre de l'article ou de l'actualité]", lien: "https://exemple.fr",
    resume: "[Ton résumé en 2 ou 3 phrases : ce que c'est et pourquoi c'est important.]" },
  { date: "2026-11-10", source: "[Nom du site]", titre: "[Autre exemple]", lien: "",
    resume: "[Résumé.]" }
];

const diag = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>';
document.getElementById('veille').innerHTML = VEILLE.map(v => {
  const d = new Date(v.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const titre = v.lien ? `<a href="${v.lien}">${v.titre}${diag}</a>` : v.titre;
  return `<article class="card"><p class="dt">${d} · ${v.source}</p><h2>${titre}</h2><p>${v.resume}</p></article>`;
}).join('');
