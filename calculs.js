// Les calculs de SPEC.md, et rien d'autre : ce fichier ne touche pas à l'écran.
// Les montants sont en CHF.

// Coût d'un ingrédient = quantité utilisée × prix d'achat ÷ quantité achetée
// Au kilo, la quantité achetée est 1000 (g). Au litre, 1000 (ml).
// Par lot, c'est le nombre de pièces du lot.
function coutIngredient(quantiteUtilisee, prixAchat, quantiteAchetee) {
  return quantiteUtilisee * prixAchat / quantiteAchetee;
}

// Le coût d'une ligne de recette.
// Au kilo on achète 1000 g, au litre 1000 ml, par lot le nombre de pièces.
function coutLigne(ligne) {
  const quantiteAchetee = ligne.mode === "lot" ? ligne.tailleLot : 1000;
  return coutIngredient(ligne.quantite, ligne.prix, quantiteAchetee);
}

// Prix de revient = somme des ingrédients + charges
// coutsIngredients est une liste, par exemple [0.50, 1.75, 1.40]
function prixDeRevient(coutsIngredients, charges) {
  let total = charges;
  for (const cout of coutsIngredients) {
    total = total + cout;
  }
  return total;
}

// Revient unitaire = prix de revient ÷ nombre de pièces ou de parts
function revientUnitaire(revient, nombre) {
  return revient / nombre;
}

// Arrondi aux 5 centimes supérieurs.
// Il y a 20 fois 5 centimes dans 1 franc : on compte en "pièces de 5 centimes",
// on arrondit au nombre entier supérieur, puis on revient en francs.
// L'ordinateur peut trouver 62.00000000000001 au lieu de 62 : on retire
// d'abord une poussière (0.000001) pour ne pas monter à 63 par erreur.
function arrondir5Centimes(montant) {
  return Math.ceil(montant * 20 - 0.000001) / 20;
}

// Prix conseillé = revient unitaire × coefficient, arrondi
function prixConseille(unitaire, coefficient) {
  return arrondir5Centimes(unitaire * coefficient);
}

// Le prix de vente d'une recette entière, pour une part ou une pièce.
// L'écran « Recette » et la liste l'utilisent tous les deux.
function prixDeVente(recette) {
  const revient = prixDeRevient(recette.lignes.map(coutLigne), recette.charges);
  return prixConseille(revientUnitaire(revient, recette.nombre), recette.coefficient);
}

// Reste par unité = prix retenu − revient unitaire
function resteParUnite(prixRetenu, unitaire) {
  return prixRetenu - unitaire;
}

// Reste total = prix retenu × nombre d'unités − prix de revient
function resteTotal(prixRetenu, nombre, revient) {
  return prixRetenu * nombre - revient;
}
