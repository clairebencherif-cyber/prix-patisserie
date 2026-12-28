// L'écran « Mes recettes » : lit les recettes dans Supabase (depot.js),
// calcule leur prix (calculs.js) et les affiche.

// Un petit morceau de texte avec sa classe, pour le style
function morceau(classe, texte) {
  const span = document.createElement("span");
  span.className = classe;
  span.textContent = texte;
  return span;
}

// Le prix affiché : celui saisi à la main s'il y en a un, sinon le conseillé
function prixAffiche(recette) {
  return recette.prixManuel ?? prixDeVente(recette);
}

// Montre ou cache les trois messages : chargement, erreur, liste vide
function montrerEtat(etat) {
  document.getElementById("chargement").hidden = etat !== "chargement";
  document.getElementById("erreur-lecture").hidden = etat !== "erreur";
  document.getElementById("liste-vide").hidden = etat !== "vide";
}

// Pour ignorer une réponse arrivée en retard si on a relancé entre-temps
let derniereLecture = 0;

async function afficherRecettes() {
  const numero = ++derniereLecture;
  const liste = document.getElementById("liste-recettes");
  liste.replaceChildren(); // on repart d'une liste vide
  montrerEtat("chargement");

  let recettes;
  try {
    recettes = await lireRecettes();
  } catch (erreur) {
    if (numero !== derniereLecture) return;
    console.error("Lecture des recettes impossible :", erreur);
    montrerEtat("erreur");
    return;
  }
  if (numero !== derniereLecture) return;

  for (const recette of recettes) {
    const item = document.createElement("li");
    const lien = document.createElement("a"); // toute la ligne se touche
    lien.href = "recette.html?id=" + encodeURIComponent(recette.id);
    lien.append(
      morceau("recette-nom", recette.nom),
      morceau("recette-prix", montant(prixAffiche(recette))),
      morceau("recette-date", dateLisible(recette.date)),
      morceau("recette-unite", "par " + (recette.unite === "piece" ? "pièce" : "part"))
    );
    item.append(lien);
    liste.append(item);
  }
  montrerEtat(recettes.length === 0 ? "vide" : "liste");
}

document.getElementById("reessayer").addEventListener("click", afficherRecettes);

// « pageshow » : à l'ouverture, et aussi quand on revient avec le bouton retour
window.addEventListener("pageshow", afficherRecettes);
