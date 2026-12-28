// La lecture des recettes dans Supabase. Ce fichier ne touche pas à l'écran
// et n'écrit rien : il ne fait que LIRE.
//
// Il faut deux demandes, car lignes_recette n'a volontairement pas de lien
// déclaré avec recettes (voir supabase.sql) :
//   1. les recettes courantes (la dernière version de chacune) ;
//   2. les lignes de ces versions-là, et seulement elles.
// Ensuite on rattache chaque ligne à sa recette ici, dans le navigateur.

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

  return versions.map(version => ({
    id: version.recette_id,       // le même pour toutes les versions d'une recette
    versionId: version.id,        // cette version-ci
    nom: version.nom,
    date: version.date_recette,
    nombre: Number(version.nb_unites),
    unite: version.unite,         // « part » ou « piece »
    charges: Number(version.charges),
    coefficient: Number(version.coefficient),
    prixManuel: version.prix_manuel === null ? null : Number(version.prix_manuel),
    lignes: reponseLignes.data
      .filter(ligne => ligne.recette_version_id === version.id)
      .map(ligne => ({
        ingredient: ligne.nom,
        quantite: Number(ligne.quantite),
        prix: Number(ligne.prix),
        mode: ligne.mode_achat,
        tailleLot: Number(ligne.taille_lot)
      }))
  }));
}
