// L'écran « Recette » : lit les champs, appelle les calculs (calculs.js)
// et affiche les résultats.

// Ingrédients d'exemple inventés, remplacés à l'étape 4.
const lignes = [
  { nom: "Farine", detail: "250 g · 2.00 CHF le kilo", quantite: 250, prix: 2.00, quantiteAchetee: 1000 },
  { nom: "Beurre", detail: "125 g · 14.00 CHF le kilo", quantite: 125, prix: 14.00, quantiteAchetee: 1000 },
  { nom: "Œufs", detail: "2 pièces · 4.20 CHF les 6", quantite: 2, prix: 4.20, quantiteAchetee: 6 }
];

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

function afficherIngredients() {
  for (const ligne of lignes) {
    const item = document.createElement("li");
    const cout = coutIngredient(ligne.quantite, ligne.prix, ligne.quantiteAchetee);
    for (const [classe, texte] of [["nom", ligne.nom], ["cout", montant(cout)], ["detail", ligne.detail]]) {
      const morceau = document.createElement("span");
      morceau.className = "ingredient-" + classe;
      morceau.textContent = texte;
      item.append(morceau);
    }
    element("liste-ingredients").append(item);
  }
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
    const couts = lignes.map(l => coutIngredient(l.quantite, l.prix, l.quantiteAchetee));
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
document.addEventListener("input", mettreAJour);
document.addEventListener("change", mettreAJour);
mettreAJour();
