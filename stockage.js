// L'enregistrement sur l'appareil (localStorage du navigateur).
// Ce fichier ne touche pas à l'écran.
//
// Tout est rangé sous une seule clé :
//   ingredients : [{ nom, mode, tailleLot, dernierPrix }]
//   recettes    : [{ id, nom, date, nombre, typeUnite, charges, coefficient, lignes }]
//   lignes      : [{ ingredient (son nom), quantite, prix, mode, tailleLot }]

const CLE = "mes-prix";

// Rend les données, ou null si elles ne peuvent pas être lues
function lireDonnees() {
  try {
    const texte = localStorage.getItem(CLE);
    if (texte === null) return { ingredients: [], recettes: [] };
    const donnees = JSON.parse(texte);
    const correct = Array.isArray(donnees.ingredients) && Array.isArray(donnees.recettes);
    return correct ? donnees : null;
  } catch {
    return null;
  }
}

// Relit, change, réécrit. Rend false si l'enregistrement a échoué.
function modifierDonnees(changer) {
  const donnees = lireDonnees();
  if (donnees === null) return false; // on n'écrase jamais des données illisibles
  changer(donnees);
  try {
    localStorage.setItem(CLE, JSON.stringify(donnees));
    return true;
  } catch {
    return false;
  }
}

// Remplace l'élément qui correspond, ou l'ajoute à la fin
function remplacerOuAjouter(liste, nouveau, correspond) {
  const place = liste.findIndex(correspond);
  if (place === -1) liste.push(nouveau);
  else liste[place] = nouveau;
}

function enregistrerIngredient(ingredient) {
  const nom = ingredient.nom.toLocaleLowerCase("fr");
  return modifierDonnees(donnees => {
    remplacerOuAjouter(donnees.ingredients, ingredient, i => i.nom.toLocaleLowerCase("fr") === nom);
  });
}

function enregistrerRecette(recette) {
  return modifierDonnees(donnees => {
    remplacerOuAjouter(donnees.recettes, recette, r => r.id === recette.id);
  });
}

function supprimerRecette(id) {
  return modifierDonnees(donnees => {
    donnees.recettes = donnees.recettes.filter(r => r.id !== id);
  });
}

// La date du jour sur l'appareil, par exemple « 2026-12-08 »
function aujourdHui() {
  const d = new Date();
  const deux = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}

// « 2026-12-08 » devient « 8 décembre 2026 »
function dateLisible(date) {
  const [annee, mois, jour] = date.split("-").map(Number);
  return new Date(annee, mois - 1, jour).toLocaleDateString("fr-CH", {
    day: "numeric", month: "long", year: "numeric"
  });
}
