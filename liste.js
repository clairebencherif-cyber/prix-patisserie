// L'écran « Mes recettes » : lit les recettes enregistrées (stockage.js),
// calcule leur prix (calculs.js) et les affiche.

// La plus récente en haut. À date égale, la dernière ajoutée d'abord.
function trierRecettes(recettes) {
  return [...recettes].reverse().sort((a, b) => b.date.localeCompare(a.date));
}

// Un petit morceau de texte avec sa classe, pour le style
function morceau(classe, texte) {
  const span = document.createElement("span");
  span.className = classe;
  span.textContent = texte;
  return span;
}

function afficherRecettes() {
  const donnees = lireDonnees();
  const recettes = trierRecettes(donnees?.recettes ?? []);
  const liste = document.getElementById("liste-recettes");
  liste.replaceChildren(); // on repart d'une liste vide

  for (const recette of recettes) {
    const unite = recette.typeUnite === "pièces" ? "pièce" : "part";
    const item = document.createElement("li");
    const lien = document.createElement("a"); // toute la ligne se touche
    lien.href = "recette.html?id=" + encodeURIComponent(recette.id);
    lien.append(
      morceau("recette-nom", recette.nom),
      morceau("recette-prix", montant(prixDeVente(recette))),
      morceau("recette-date", dateLisible(recette.date)),
      morceau("recette-unite", "par " + unite)
    );
    item.append(lien);
    liste.append(item);
  }

  document.getElementById("liste-vide").hidden = donnees === null || recettes.length > 0;
  document.getElementById("erreur-lecture").hidden = donnees !== null;
}

// « pageshow » : à l'ouverture, et aussi quand on revient avec le bouton retour
window.addEventListener("pageshow", afficherRecettes);
