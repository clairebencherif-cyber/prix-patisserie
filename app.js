// L'écran « Recette » : lit les champs, appelle les calculs (calculs.js)
// et affiche les résultats.

// Les ingrédients mémorisés et les lignes de la recette en cours.
// L'enregistrement sur l'appareil est dans stockage.js ; la lecture, dans depot.js (Supabase).
const ingredients = []; // { nom, mode, tailleLot, dernierPrix }
const lignes = [];      // { ingredient, quantite, prix, mode, tailleLot }

function element(id) {
  return document.getElementById(id);
}

// Lit un champ : accepte la virgule ou le point.
// Rend null si le champ est vide, NaN si ce n'est pas un nombre.
function lire(id) {
  const texte = element(id).value.trim().replace(",", ".");
  if (texte === "") return null;
  const nombre = Number(texte);
  return Number.isFinite(nombre) ? nombre : NaN;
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
    const actions = document.createElement("div");
    actions.className = "ingredient-actions";
    actions.append(
      boutonLigne("Modifier", ligne, ouvrirPanneau),
      boutonLigne("Retirer", ligne, retirerLigne)
    );
    item.append(actions);
    element("liste-ingredients").append(item);
  }
  element("liste-vide").hidden = lignes.length > 0;
}

// Un petit bouton « Modifier » ou « Retirer » sous une ligne
function boutonLigne(texte, ligne, action) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "bouton-ligne";
  bouton.textContent = texte;
  bouton.setAttribute("aria-label", texte + " " + ligne.ingredient.nom);
  bouton.addEventListener("click", () => action(ligne));
  return bouton;
}

// Toute suppression demande une confirmation
function retirerLigne(ligne) {
  const question = "Retirer « " + ligne.ingredient.nom + " » de la recette ?\n" +
    "L'ingrédient reste dans « Mes ingrédients ».";
  if (!confirm(question)) return;
  lignes.splice(lignes.indexOf(ligne), 1);
  afficherIngredients();
  mettreAJour();
}

// ===== Le panneau « Ajouter un ingrédient » =====

// L'ingrédient connu qui correspond au nom du champ (ou null).
// Quand on modifie une ligne : les valeurs de cette ligne.
let reconnu = null;

// La ligne en cours de modification (null quand on ajoute)
let ligneModifiee = null;

// « Farine » et « farine » sont le même ingrédient
function chercherIngredient(nom) {
  const cherche = nom.trim().toLocaleLowerCase("fr");
  return ingredients.find(i => i.nom.toLocaleLowerCase("fr") === cherche) ?? null;
}

// Le prix tel qu'on l'écrit dans le champ : « 4.20 », sans jamais arrondir
function textePrix(prix) {
  return Number(prix.toFixed(2)) === prix ? prix.toFixed(2) : String(prix);
}

function choisirMode(mode) {
  document.querySelector('input[name="mode"][value="' + mode + '"]').checked = true;
}

// Remplit la liste « Mes ingrédients », par ordre alphabétique
function remplirConnus() {
  const noms = ingredients.map(i => i.nom).sort((a, b) => a.localeCompare(b, "fr"));
  element("connus").replaceChildren(
    new Option("— Un nouvel ingrédient —", ""),
    ...noms.map(nom => new Option(nom))
  );
  element("bloc-connus").hidden = ingredients.length === 0;
}

// Appelée quand le nom change : préremplit les champs d'un ingrédient connu
function reconnaitre() {
  const trouve = chercherIngredient(element("ingredient-saisi").value);
  element("connus").value = trouve ? trouve.nom : "";
  element("info-connu").hidden = trouve === null;
  if (trouve === reconnu) return; // rien de nouveau : on garde ce qu'elle a saisi

  // Si le nom ne correspond plus, on vide ce qui avait été prérempli.
  // La quantité n'est jamais touchée.
  choisirMode(trouve ? trouve.mode : "kilo");
  element("taille-lot").value = trouve?.tailleLot ?? "";
  element("prix-achat").value = trouve ? textePrix(trouve.dernierPrix) : "";
  reconnu = trouve;
  adapterPanneau();
}

// Un prix au kilo n'a pas de sens pour un lot : si elle change le mode d'achat
// d'un ingrédient connu, on retire le prix prérempli (pas un prix qu'elle a tapé).
function changerMode() {
  if (reconnu) {
    const ancien = textePrix(reconnu.dernierPrix);
    const champ = element("prix-achat");
    if (champ.value === ancien || champ.value === "") {
      champ.value = lireMode() === reconnu.mode ? ancien : "";
    }
  }
  adapterPanneau();
}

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

// Sans argument : ajouter. Avec une ligne : la modifier.
function ouvrirPanneau(ligne = null) {
  element("formulaire-ingredient").reset();
  element("erreur-ingredient").hidden = true;
  element("info-connu").hidden = true;
  reconnu = null;
  ligneModifiee = ligne;
  remplirConnus();

  element("titre-panneau").textContent = ligne ? "Modifier la ligne" : "Ajouter un ingrédient";
  element("valider").textContent = ligne ? "Valider" : "Ajouter";
  element("bloc-nom").hidden = ligne !== null;
  element("nom-ligne").hidden = ligne === null;

  if (ligne) {
    // On reprend les valeurs de la ligne, pas le dernier prix de l'ingrédient
    element("nom-ligne").textContent = ligne.ingredient.nom;
    element("ingredient-saisi").value = ligne.ingredient.nom;
    choisirMode(ligne.mode);
    element("taille-lot").value = ligne.tailleLot ?? "";
    element("prix-achat").value = textePrix(ligne.prix);
    element("quantite").value = ligne.quantite;
    reconnu = { mode: ligne.mode, dernierPrix: ligne.prix };
  }

  adapterPanneau();
  element("panneau").showModal();
  // En modification, le contour se place sur le mode choisi, pas sur « Au kilo »
  if (ligne) document.querySelector('input[name="mode"]:checked').focus();
}

// Montre le message et place le curseur dans le champ à corriger
function refuser(texte, id) {
  element("erreur-ingredient").textContent = texte;
  element("erreur-ingredient").hidden = false;
  element(id).focus();
}

// Le dernier prix de l'ingrédient ne change que si elle modifie le prix.
// Corriger la quantité d'une ancienne ligne ne doit pas ramener l'ancien prix.
function modifierLigne(ligne, valeurs) {
  const { ingredient } = ligne;
  const { mode, tailleLot, prix } = valeurs;

  if (prix !== ligne.prix || mode !== ligne.mode) {
    Object.assign(ingredient, { mode, tailleLot, dernierPrix: prix });
  } else if (ingredient.dernierPrix === ligne.prix && ingredient.mode === ligne.mode &&
             ingredient.tailleLot === ligne.tailleLot) {
    ingredient.tailleLot = tailleLot; // correction de la taille du lot
  }
  Object.assign(ligne, valeurs);
}

function ajouterIngredient(evenement) {
  evenement.preventDefault(); // empêche la page de se recharger

  const nom = element("ingredient-saisi").value.trim();
  const mode = lireMode();
  const tailleLot = mode === "lot" ? lire("taille-lot") : null;
  const prix = lire("prix-achat");
  const quantite = lire("quantite");

  if (nom === "") return refuser("Indiquez le nom de l'ingrédient.", "ingredient-saisi");
  if (mode === "lot" && !(Number.isInteger(tailleLot) && tailleLot > 0)) {
    return refuser("Indiquez le nombre de pièces du lot (un nombre entier).", "taille-lot");
  }
  if (prix === null || !(prix >= 0)) return refuser("Indiquez le prix, à partir de 0.", "prix-achat");
  if (!(quantite > 0)) return refuser("La quantité utilisée doit être supérieure à zéro.", "quantite");

  let ingredient;
  if (ligneModifiee) {
    ingredient = ligneModifiee.ingredient;
    modifierLigne(ligneModifiee, { quantite, prix, mode, tailleLot });
  } else {
    // Un ingrédient connu n'est pas créé deux fois : on retient ses nouvelles
    // valeurs. Si elle n'a pas touché au prix prérempli, il reste le même.
    ingredient = chercherIngredient(nom);
    if (ingredient) {
      Object.assign(ingredient, { mode, tailleLot, dernierPrix: prix });
    } else {
      ingredient = { nom, mode, tailleLot, dernierPrix: prix };
      ingredients.push(ingredient);
    }
    // La ligne garde sa propre copie du prix : un prix saisi plus tard ne la change pas
    lignes.push({ ingredient, quantite, prix, mode, tailleLot });
  }

  element("panneau").close();
  afficherIngredients();
  mettreAJour();
  // L'ingrédient n'est PAS écrit ici : il est retenu quand la recette est enregistrée.
}

function lireCoefficient() {
  const choix = document.querySelector('input[name="coefficient"]:checked').value;
  return choix === "libre" ? lire("coefficient-libre") : Number(choix);
}

// Appelée à chaque frappe et à chaque choix
function mettreAJour() {
  element("message-enregistrement").hidden = true;
  element("retour-liste").hidden = true;
  element("erreur-nom").hidden = true;
  element("erreur-unites").hidden = true;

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
        prix = prixDeVente({ lignes, charges, nombre, coefficient });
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

// ===== La recette : enregistrer, rouvrir, retirer de la liste, quitter =====

let recetteId = null;    // null tant que la recette n'a jamais été enregistrée
let dateRecette = null;  // la date du premier enregistrement
let versionEnBase = null; // les champs de la dernière version ENREGISTRÉE (pour la copie masquée)
let prixManuel = null;   // lu avec la recette, recopié tel quel (pas de champ à l'écran)
let nouvelIdRecette = null; // le recette_id d'une nouvelle recette : généré UNE fois, gardé entre les essais
let enregistrementEnCours = false; // le « verrou » contre le double clic
let etatEnregistre = ""; // la photo de la page au dernier enregistrement

// Une « photo » de ce qui est saisi, pour savoir si quelque chose a changé
function photoPage() {
  const choix = document.querySelector('input[name="coefficient"]:checked').value;
  return JSON.stringify([
    element("nom").value,
    element("charges").value,
    element("unites").value,
    element("type-unite").value,
    choix === "libre" ? element("coefficient-libre").value : choix,
    lignes.map(l => [l.ingredient.nom, l.quantite, l.prix, l.mode, l.tailleLot])
  ]);
}

// Affiche une recette enregistrée, ou une page vide si on donne null
function remplirPage(recette) {
  recetteId = recette?.id ?? null;
  dateRecette = recette?.date ?? null;
  prixManuel = recette?.prixManuel ?? null;
  // Ce qui est en base, et non ce qui est à l'écran : c'est ce que « Retirer » recopie
  versionEnBase = recette === null ? null : {
    nom: recette.nom, date: recette.date, nombre: recette.nombre,
    unite: recette.typeUnite === "pièces" ? "piece" : "part",
    charges: recette.charges, coefficient: recette.coefficient, prixManuel: recette.prixManuel ?? null
  };

  element("nom").value = recette?.nom ?? "";
  element("charges").value = textePrix(recette?.charges ?? 3); // 3.00 CHF par défaut
  element("unites").value = recette?.nombre ?? "";
  element("type-unite").value = recette?.typeUnite ?? "parts";

  const coefficient = recette?.coefficient ?? 3;
  const propose = coefficient === 2.5 || coefficient === 3;
  const valeur = propose ? String(coefficient) : "libre";
  document.querySelector('input[name="coefficient"][value="' + valeur + '"]').checked = true;
  element("coefficient-libre").value = propose ? "" : String(coefficient).replace(".", ",");

  // Chaque ligne reprend son propre prix et retrouve son ingrédient par le nom
  lignes.length = 0;
  for (const l of recette?.lignes ?? []) {
    // Un ingrédient disparu du catalogue (retiré) garde son identifiant d'origine
    // et n'est jamais réécrit : sa ligne a sa propre copie.
    const ingredient = chercherIngredient(l.ingredient) ??
      { nom: l.ingredient, mode: l.mode, tailleLot: l.tailleLot, dernierPrix: l.prix,
        ingredientId: l.ingredientId, horsCatalogue: true };
    lignes.push({ ...l, ingredient });
  }

  element("sous-titre").textContent = recette
    ? "Recette enregistrée le " + dateLisible(recette.date)
    : "Nouvelle recette";

  element("retirer").hidden = recetteId === null; // rien à retirer si elle n'est pas enregistrée

  afficherIngredients();
  mettreAJour();
  etatEnregistre = photoPage();
}

function direEnregistrement(texte, alerte) {
  element("message-enregistrement").textContent = texte;
  element("message-enregistrement").classList.toggle("alerte", alerte);
  element("message-enregistrement").hidden = false;
}

// Le message s'affiche sous le champ, et la page place ce champ en haut de
// l'écran : le clavier du téléphone ne le cache pas.
function signalerChamp(id, texte) {
  const message = element("erreur-" + id);
  message.textContent = texte;
  message.hidden = false;
  element(id).focus({ preventScroll: true });
  element(id).scrollIntoView({ block: "start" });
}

// Ce que la base refuserait dans les lignes (rend le texte à montrer, ou null si tout va bien)
function problemeDansLesLignes() {
  for (const l of lignes) {
    const nom = l.ingredient.nom;
    if (nom.trim() === "") return "Une ligne n'a pas de nom d'ingrédient.";
    if (!(l.quantite > 0) || !Number.isFinite(l.quantite)) {
      return "La quantité de « " + nom + " » doit être supérieure à zéro.";
    }
    if (!(l.prix >= 0) || !Number.isFinite(l.prix)) {
      return "Le prix de « " + nom + " » doit être un montant, à partir de 0.";
    }
    if (l.mode === "lot" && !(l.tailleLot > 0)) {
      return "Le lot de « " + nom + " » doit contenir au moins une pièce.";
    }
  }
  return null;
}

// L'ingrédient a-t-il vraiment changé depuis sa dernière version en base ?
// Un ingrédient jamais enregistré (pas de « enBase ») compte comme nouveau.
function ingredientAChange(ingredient) {
  const ancien = ingredient.enBase;
  if (!ancien) return true;
  return ingredient.mode !== ancien.mode ||
    lotComparable(ingredient.mode, ingredient.tailleLot) !== ancien.lot ||
    ingredient.dernierPrix !== ancien.prix;
}

// Enregistre dans Supabase, en ajoutant seulement, dans cet ordre :
//   1. les ingrédients nouveaux ou dont le prix a changé ;
//   2. toutes les lignes, en une demande, rattachées à la future version ;
//   3. la version de la recette, EN DERNIER.
// Si une étape échoue, les suivantes ne partent pas.
async function enregistrer() {
  if (enregistrementEnCours) return; // double clic : le deuxième est ignoré

  // On efface les messages du dernier essai
  for (const id of ["message-enregistrement", "erreur-nom", "erreur-unites"]) {
    element(id).hidden = true;
  }
  element("retour-liste").hidden = true;

  const nom = element("nom").value.trim();
  const charges = lire("charges") ?? 0;
  const nombre = lire("unites");
  const coefficient = lireCoefficient();

  // ----- Vérifications : rien ne part vers Supabase si la saisie est invalide -----
  const corriger = (texte, id) => {
    direEnregistrement(texte, true);
    element(id).focus();
  };
  if (nom === "") return signalerChamp("nom", "Donnez un nom à la recette.");
  // Pas de déplacement du curseur ici : le message reste visible près du bouton
  if (lignes.length === 0) {
    return direEnregistrement("Ajoutez au moins un ingrédient avant d'enregistrer la recette.", true);
  }
  if (!(charges >= 0)) return corriger("Les charges doivent être un montant, à partir de 0.", "charges");
  if (!(nombre > 0)) {
    const unites = element("type-unite").value; // « parts » ou « pièces »
    return signalerChamp("unites", "Indiquez un nombre de " + unites + " supérieur à zéro.");
  }
  if (!(coefficient > 0)) return corriger("Indiquez un coefficient supérieur à zéro.", "coefficient-libre");
  const probleme = problemeDansLesLignes();
  if (probleme) return direEnregistrement(probleme, true);

  // Déjà enregistrée et rien n'a changé : on n'ajoute pas une version pour rien
  if (recetteId !== null && !aDesChangements()) {
    return direEnregistrement("Aucun changement à enregistrer.", false);
  }

  enregistrementEnCours = true;
  element("enregistrer").disabled = true;
  direEnregistrement("Enregistrement en cours…", false);

  const idRecette = recetteId ?? (nouvelIdRecette ??= nouvelId());
  const date = dateRecette ?? aujourdHui();
  const unite = element("type-unite").value === "pièces" ? "piece" : "part";

  try {
    // 1. Les ingrédients dont le prix a vraiment changé, ou qui sont nouveaux
    const utilises = [...new Set(lignes.map(l => l.ingredient))].filter(i => !i.horsCatalogue);
    const aEcrire = utilises.filter(ingredientAChange);
    for (const i of aEcrire) i.ingredientId ??= nouvelId(); // gardé en mémoire : un nouvel essai le reprend
    if (aEcrire.length > 0) {
      await ecrireIngredients(aEcrire.map(i => ({
        ingredientId: i.ingredientId, nom: i.nom, mode: i.mode, tailleLot: i.tailleLot, prix: i.dernierPrix
      })));
      // Écrit : on le retient, pour ne pas le réécrire à un prochain essai
      for (const i of aEcrire) {
        i.enBase = { mode: i.mode, lot: lotComparable(i.mode, i.tailleLot), prix: i.dernierPrix };
      }
    }

    // 2. Les lignes, avec l'identifiant de la future version (nouveau à chaque essai)
    const versionId = nouvelId();
    await ecrireLignes(versionId, lignes.map(l => ({
      ingredientId: l.ingredient.ingredientId, nom: l.ingredient.nom, quantite: l.quantite,
      prix: l.prix, mode: l.mode, tailleLot: l.tailleLot
    })));

    // 3. La version, en dernier
    await ecrireVersion({
      versionId, recetteId: idRecette, nom, date, nombre, unite, charges, coefficient, prixManuel
    });
  } catch (erreur) {
    console.error("Enregistrement impossible :", erreur);
    direEnregistrement("La recette n'a pas pu être enregistrée. Vérifie ta connexion internet, " +
      "puis réessaie. Ta saisie est toujours à l'écran.", true);
    return;
  } finally {
    enregistrementEnCours = false;
    element("enregistrer").disabled = false;
  }

  // Succès : la page montre la recette telle qu'enregistrée
  remplirPage({
    id: idRecette, nom, date, nombre, typeUnite: element("type-unite").value,
    charges, coefficient, prixManuel,
    lignes: lignes.map(l => ({ ...l, ingredient: l.ingredient.nom }))
  });
  // L'adresse retient la recette : recharger la page la rouvre
  history.replaceState(null, "", "recette.html?id=" + encodeURIComponent(idRecette));
  direEnregistrement("Recette enregistrée.", false);
  element("retour-liste").hidden = false;
}

// Retire la recette de la liste. On ne supprime RIEN : on ajoute une nouvelle version
// « masquée » (même recette_id, mêmes champs que la dernière version enregistrée,
// sans lignes). La vue recettes_courantes ne la montre alors plus.
// Toute suppression demande une confirmation.
async function retirer() {
  if (enregistrementEnCours || versionEnBase === null) return; // double clic : ignoré

  let question = "Retirer « " + versionEnBase.nom + " » de la liste ?\n" +
    "Elle n'apparaîtra plus dans « Mes recettes ».";
  if (aDesChangements()) question += "\nLes changements non enregistrés seront perdus.";
  if (!confirm(question)) return;

  element("message-enregistrement").hidden = true;
  element("retour-liste").hidden = true;
  enregistrementEnCours = true;
  element("enregistrer").disabled = true;
  element("retirer").disabled = true;
  direEnregistrement("Retrait en cours…", false);

  try {
    await ecrireVersion({ ...versionEnBase, versionId: nouvelId(), recetteId, masquee: true });
  } catch (erreur) {
    console.error("Retrait impossible :", erreur);
    direEnregistrement("La recette n'a pas pu être retirée. Vérifie ta connexion internet, " +
      "puis réessaie. Rien n'a été changé.", true);
    return;
  } finally {
    enregistrementEnCours = false;
    element("enregistrer").disabled = false;
    element("retirer").disabled = false;
  }
  departAccepte = true; // plus rien à perdre : pas d'autre question
  location.replace("index.html");
}

// Vrai quand elle a déjà accepté de quitter : on ne redemande pas
let departAccepte = false;

function aDesChangements() {
  return photoPage() !== etatEnregistre;
}

// Le lien « ← Mes recettes » : on demande avant de perdre des changements
function quitter(evenement) {
  if (!aDesChangements()) return;
  if (confirm("Des changements ne sont pas enregistrés.\nQuitter quand même ?")) {
    departAccepte = true;
  } else {
    evenement.preventDefault(); // on reste sur la recette
  }
}

// Bouton retour, rechargement, fermeture : le navigateur pose sa propre
// question. Certains téléphones, surtout l'iPhone, ne la posent pas.
function avantDePartir(evenement) {
  if (!departAccepte && aDesChangements()) evenement.preventDefault();
}

// À l'ouverture : on LIT dans Supabase les ingrédients connus et, si l'adresse
// contient ?id=…, la recette demandée (sinon c'est une nouvelle recette).
// Lecture seule : l'enregistrement reste sur l'appareil jusqu'à l'étape 4.
async function ouvrirApplication() {
  element("chargement").hidden = false;
  element("erreur-lecture").hidden = true;
  element("contenu").hidden = true;
  etatEnregistre = photoPage(); // rien de saisi pendant le chargement : pas d'avertissement en partant

  const id = new URLSearchParams(location.search).get("id");
  let connus, recette;
  try {
    [connus, recette] = await Promise.all([
      lireIngredients(),
      id === null ? null : lireRecette(id)
    ]);
  } catch (erreur) {
    console.error("Lecture impossible :", erreur);
    element("chargement").hidden = true;
    element("erreur-lecture").hidden = false;
    return;
  }

  element("chargement").hidden = true;
  if (id !== null && recette === null) return location.replace("index.html"); // introuvable

  ingredients.length = 0;
  ingredients.push(...connus);
  element("contenu").hidden = false;
  remplirPage(recette);
}

element("reessayer").addEventListener("click", ouvrirApplication);
element("enregistrer").addEventListener("click", enregistrer);
element("retirer").addEventListener("click", retirer);
element("retour").addEventListener("click", quitter);
window.addEventListener("beforeunload", avantDePartir);
window.addEventListener("pageshow", () => { departAccepte = false; });
element("ouvrir-panneau").addEventListener("click", () => ouvrirPanneau());
element("annuler").addEventListener("click", () => element("panneau").close());
element("formulaire-ingredient").addEventListener("submit", ajouterIngredient);
element("ingredient-saisi").addEventListener("input", reconnaitre);
element("connus").addEventListener("change", () => {
  element("ingredient-saisi").value = element("connus").value;
  reconnaitre();
});
for (const radio of document.querySelectorAll('input[name="mode"]')) {
  radio.addEventListener("change", changerMode);
}
document.addEventListener("input", mettreAJour);
document.addEventListener("change", mettreAJour);
ouvrirApplication();
