// L'écran « Recette » : lit les champs, appelle les calculs (calculs.js)
// et affiche les résultats.

// Les ingrédients mémorisés et les lignes de la recette en cours.
// Pour l'instant ils s'effacent si on recharge la page (étape 7).
const ingredients = []; // { nom, mode, tailleLot, dernierPrix }
const lignes = [];      // { ingredient, quantite, prix, mode, tailleLot }

function element(id) {
  return document.getElementById(id);
}

// Deux décimales, pour l'affichage seulement : les calculs gardent tout.
const deuxDecimales = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false
});

function montant(valeur) {
  if (valeur === null) return "— CHF";
  const texte = deuxDecimales.format(valeur);
  return (texte === "-0.00" ? "0.00" : texte) + " CHF";
}

// Lit un champ : accepte la virgule ou le point.
// Rend null si le champ est vide, NaN si ce n'est pas un nombre.
function lire(id) {
  const texte = element(id).value.trim().replace(",", ".");
  if (texte === "") return null;
  const nombre = Number(texte);
  return Number.isFinite(nombre) ? nombre : NaN;
}

// Au kilo on achète 1000 g, au litre 1000 ml, par lot le nombre de pièces.
function coutLigne(ligne) {
  const quantiteAchetee = ligne.mode === "lot" ? ligne.tailleLot : 1000;
  return coutIngredient(ligne.quantite, ligne.prix, quantiteAchetee);
}

// La petite phrase sous le nom, par exemple « 250 g · 2.00 CHF le kilo »
function detailLigne(ligne) {
  if (ligne.mode === "kilo") return ligne.quantite + " g · " + montant(ligne.prix) + " le kilo";
  if (ligne.mode === "litre") return ligne.quantite + " ml · " + montant(ligne.prix) + " le litre";
  const pieces = ligne.quantite < 2 ? " pièce" : " pièces";
  const lot = ligne.tailleLot === 1 ? " la pièce" : " les " + ligne.tailleLot;
  return ligne.quantite + pieces + " · " + montant(ligne.prix) + lot;
}

function afficherIngredients() {
  element("liste-ingredients").replaceChildren(); // on repart d'une liste vide
  for (const ligne of lignes) {
    const item = document.createElement("li");
    const morceaux = [
      ["nom", ligne.ingredient.nom],
      ["cout", montant(coutLigne(ligne))],
      ["detail", detailLigne(ligne)]
    ];
    for (const [classe, texte] of morceaux) {
      const morceau = document.createElement("span");
      morceau.className = "ingredient-" + classe;
      morceau.textContent = texte;
      item.append(morceau);
    }
    element("liste-ingredients").append(item);
  }
  element("liste-vide").hidden = lignes.length > 0;
}

// ===== Le panneau « Nouvel ingrédient » =====

function lireMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

// Les libellés suivent le mode d'achat choisi
function adapterPanneau() {
  const mode = lireMode();
  const textes = {
    kilo: ["Prix du kilo (CHF)", "Quantité utilisée (g)", "Ex. 250"],
    litre: ["Prix du litre (CHF)", "Quantité utilisée (ml)", "Ex. 200"],
    lot: ["Prix du lot (CHF)", "Quantité utilisée (pièces)", "Ex. 2"]
  }[mode];
  element("libelle-prix-achat").textContent = textes[0];
  element("libelle-quantite").textContent = textes[1];
  element("quantite").placeholder = textes[2];
  element("bloc-lot").hidden = mode !== "lot";
}

function ouvrirPanneau() {
  element("formulaire-ingredient").reset();
  element("erreur-ingredient").hidden = true;
  adapterPanneau();
  element("panneau").showModal();
}

// Montre le message et place le curseur dans le champ à corriger
function refuser(texte, id) {
  element("erreur-ingredient").textContent = texte;
  element("erreur-ingredient").hidden = false;
  element(id).focus();
}

function ajouterIngredient(evenement) {
  evenement.preventDefault(); // empêche la page de se recharger

  const nom = element("ingredient-saisi").value.trim();
  const mode = lireMode();
  const tailleLot = mode === "lot" ? lire("taille-lot") : null;
  const prix = lire("prix-achat");
  const quantite = lire("quantite");

  // « Farine » et « farine » sont le même ingrédient
  const existe = ingredients.some(i => i.nom.toLocaleLowerCase("fr") === nom.toLocaleLowerCase("fr"));

  if (nom === "") return refuser("Indiquez le nom de l'ingrédient.", "ingredient-saisi");
  if (existe) return refuser("Cet ingrédient existe déjà.", "ingredient-saisi");
  if (mode === "lot" && !(Number.isInteger(tailleLot) && tailleLot > 0)) {
    return refuser("Indiquez le nombre de pièces du lot (un nombre entier).", "taille-lot");
  }
  if (prix === null || !(prix >= 0)) return refuser("Indiquez le prix, à partir de 0.", "prix-achat");
  if (!(quantite > 0)) return refuser("La quantité utilisée doit être supérieure à zéro.", "quantite");

  const ingredient = { nom, mode, tailleLot, dernierPrix: prix };
  ingredients.push(ingredient);
  lignes.push({ ingredient, quantite, prix, mode, tailleLot });

  element("panneau").close();
  afficherIngredients();
  mettreAJour();
}

function lireCoefficient() {
  const choix = document.querySelector('input[name="coefficient"]:checked').value;
  return choix === "libre" ? lire("coefficient-libre") : Number(choix);
}

// Appelée à chaque frappe et à chaque choix
function mettreAJour() {
  const unite = element("type-unite").value === "pièces" ? "pièce" : "part";
  element("libelle-nombre").textContent = "Nombre de " + unite + "s";
  element("libelle-prix").textContent = "Prix de vente par " + unite;
  element("libelle-unitaire").textContent = "Revient par " + unite;
  element("libelle-reste").textContent = "Reste par " + unite;

  const charges = lire("charges") ?? 0; // champ vide : pas de charges
  const nombre = lire("unites");
  const coefficient = lireCoefficient();

  const chargesJustes = charges >= 0;
  const nombreJuste = nombre > 0;
  const coefficientJuste = coefficient > 0;

  let revient = null;
  let unitaire = null;
  let prix = null;
  let reste = null;
  let total = null;

  if (chargesJustes) {
    const couts = lignes.map(coutLigne);
    revient = prixDeRevient(couts, charges);
    if (nombreJuste) {
      unitaire = revientUnitaire(revient, nombre);
      if (coefficientJuste) {
        prix = prixConseille(unitaire, coefficient);
        reste = resteParUnite(prix, unitaire);
        total = resteTotal(prix, nombre, revient);
      }
    }
  }

  element("revient").textContent = montant(revient);
  element("unitaire").textContent = montant(unitaire);
  element("prix").textContent = montant(prix);
  element("reste").textContent = montant(reste);
  element("total").textContent = montant(total);

  // Un seul message à la fois : d'abord les erreurs de saisie
  let texte = "";
  let alerte = true;
  if (!chargesJustes) {
    texte = "Les charges doivent être un montant, à partir de 0.";
  } else if (nombre !== null && !nombreJuste) {
    texte = "Le nombre de " + unite + "s doit être supérieur à zéro.";
  } else if (coefficient !== null && !coefficientJuste) {
    texte = "Le coefficient doit être un nombre supérieur à zéro.";
  } else if (prix !== null && prix < unitaire - 0.000001) {
    texte = "Attention : le prix de vente est inférieur au revient. Vous vendez à perte.";
  } else if (nombre === null) {
    texte = "Indiquez le nombre de " + unite + "s pour voir le prix.";
    alerte = false;
  } else if (coefficient === null) {
    texte = "Indiquez le coefficient pour voir le prix.";
    alerte = false;
  }

  element("message").textContent = texte;
  element("message").hidden = texte === "";
  element("message").classList.toggle("alerte", alerte);
}

afficherIngredients();
element("ouvrir-panneau").addEventListener("click", ouvrirPanneau);
element("annuler").addEventListener("click", () => element("panneau").close());
element("formulaire-ingredient").addEventListener("submit", ajouterIngredient);
element("formulaire-ingredient").addEventListener("change", adapterPanneau);
document.addEventListener("input", mettreAJour);
document.addEventListener("change", mettreAJour);
mettreAJour();
