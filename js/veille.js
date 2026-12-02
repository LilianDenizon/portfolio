// ===== AJOUTE TES ENTRÉES ICI (la plus récente en premier) =====
// Modèle d'entrée :
// { date: "2026-11-27", source: "Nom du site", titre: "Titre de l'article", lien: "https://...",
//   resume: "Ton résumé en 2 ou 3 phrases : ce que c'est et pourquoi c'est important." },
const VEILLE = [
];

const zone = document.getElementById('veille');
if (VEILLE.length === 0) {
  zone.innerHTML = '<p>Aucune entrée pour le moment.</p>';
} else {
  zone.innerHTML = VEILLE.map(v => {
    const d = new Date(v.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const titre = v.lien ? `<a href="${v.lien}">${v.titre}</a>` : v.titre;
    return `<article class="card"><p class="dt">${d} · ${v.source}</p><h2>${titre}</h2><p>${v.resume}</p></article>`;
  }).join('');
}
