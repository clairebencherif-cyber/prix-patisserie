// La lecture des recettes dans Supabase. Ce fichier ne touche pas à l'écran
// et n'écrit rien : il ne fait que LIRE.
//
// Il faut deux demandes, car lignes_recette n'a volontairement pas de lien
// déclaré avec recettes (voir supabase.sql) :
//   1. les recettes courantes (la dernière version de chacune) ;
//   2. les lignes de ces versions-là, et seulement elles.
// Ensuite on rattache chaque ligne à sa recette ici, dans le navigateur.

// La taille du lot n'a de sens que pour un achat « par lot » : sinon null,
// comme dans le reste de l'app (le calcul prend alors 1000 g ou 1000 ml).
function tailleLotDepuisBase(mode, tailleLot) {
  return mode === "lot" ? Number(tailleLot) : null;
}

// Une ligne de la base devient une ligne telle que l'app la connaît
function ligneDepuisBase(ligne) {
  return {
    ingredient: ligne.nom,
    quantite: Number(ligne.quantite),
    prix: Number(ligne.prix),
    mode: ligne.mode_achat,
    tailleLot: tailleLotDepuisBase(ligne.mode_achat, ligne.taille_lot)
  };
}

// Une version de recette de la base, avec ses lignes, devient une recette de l'app
function recetteDepuisBase(version, toutesLesLignes) {
  return {
    id: version.recette_id,       // STABLE : le même pour toutes les versions (sert dans l'adresse)
    versionId: version.id,        // cette version-ci, qui change à chaque modification
    nom: version.nom,
    date: version.date_recette,
    nombre: Number(version.nb_unites),
    unite: version.unite,         // « part » ou « piece »
    typeUnite: version.unite === "piece" ? "pièces" : "parts", // pour le menu de l'écran Recette
    charges: Number(version.charges),
    coefficient: Number(version.coefficient),
    prixManuel: version.prix_manuel === null ? null : Number(version.prix_manuel),
    lignes: toutesLesLignes
      .filter(ligne => ligne.recette_version_id === version.id)
      .map(ligneDepuisBase)
  };
}

// Rend la liste des recettes, la plus récente d'abord.
// Si la lecture échoue (réseau, Supabase), lance une erreur : l'écran la montre.
async function lireRecettes() {
  const reponseRecettes = await base
    .from("recettes_courantes")
    .select("*")
    .order("date_recette", { ascending: false })
    .order("created_at", { ascending: false });
  if (reponseRecettes.error) throw reponseRecettes.error;

  const versions = reponseRecettes.data;
  if (versions.length === 0) return [];

  const reponseLignes = await base
    .from("lignes_recette")
    .select("*")
    .in("recette_version_id", versions.map(v => v.id));
  if (reponseLignes.error) throw reponseLignes.error;

  return versions.map(version => recetteDepuisBase(version, reponseLignes.data));
}

// Rend UNE recette (avec ses lignes), ou null si elle n'existe pas.
// Deux demandes, comme pour la liste : la recette, puis les lignes de sa version courante.
// « id » est le recette_id (celui de l'adresse), pas l'id d'une version.
async function lireRecette(id) {
  // Un identifiant mal formé (ancienne adresse, faute de frappe) : introuvable, pas une panne
  const forme = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!forme.test(id)) return null;

  const reponseRecette = await base
    .from("recettes_courantes")
    .select("*")
    .eq("recette_id", id)
    .maybeSingle();
  if (reponseRecette.error) throw reponseRecette.error;
  if (reponseRecette.data === null) return null;

  const reponseLignes = await base
    .from("lignes_recette")
    .select("*")
    .eq("recette_version_id", reponseRecette.data.id)
    .order("created_at", { ascending: true });
  if (reponseLignes.error) throw reponseLignes.error;

  return recetteDepuisBase(reponseRecette.data, reponseLignes.data);
}

// Rend les ingrédients connus (leur dernière version, sans les retirés),
// avec le dernier prix connu.
async function lireIngredients() {
  const reponse = await base.from("ingredients_courants").select("*");
  if (reponse.error) throw reponse.error;

  return reponse.data.map(ingredient => ({
    nom: ingredient.nom,
    mode: ingredient.mode_achat,
    tailleLot: tailleLotDepuisBase(ingredient.mode_achat, ingredient.taille_lot),
    dernierPrix: Number(ingredient.prix),
    ingredientId: ingredient.ingredient_id // le même pour toutes les versions
  }));
}
