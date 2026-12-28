# Prix pâtisserie : spécification

Application web qui permet à une pâtissière à domicile de calculer le prix de vente de ses créations.

## Utilisatrice

- Une seule personne, sans compte ni mot de passe.
- Utilisation surtout sur téléphone ; l'affichage reste correct sur ordinateur.
- Interface en français, montants en CHF, simple et esthétique.

## Fonctionnalité principale

Composer une recette et obtenir son prix de vente, en gardant l'historique des prix.

- Les ingrédients sont enregistrés une fois et réutilisés. Elle peut en créer de nouveaux depuis une recette.
- À l'ajout d'un ingrédient connu, le dernier prix saisi est prérempli et modifiable.
- Chaque recette garde ses propres prix. Un nouveau prix ne recalcule jamais les recettes déjà enregistrées.
- Pour refaire une recette, elle la duplique : la copie est datée du jour et propose les derniers prix. L'originale reste intacte. **(Non construit, prochaine version.)**

## Coefficient

- Il rémunère la main-d'œuvre et se choisit pour chaque recette : **2,5**, **3** ou une valeur libre.
- Une nouvelle recette commence à **3**. Dans cette version, cette valeur est fixe : il n'y a pas de réglages.
- Elle peut le modifier à tout moment, y compris sur une recette enregistrée. Les prix se recalculent en direct, et seule cette recette change.
- Un prix de vente saisi à la main reste en place si le coefficient change ; elle peut revenir au prix conseillé. **(Prix saisi à la main : non construit, prochaine version.)**

## Calculs

| Résultat | Formule |
|---|---|
| Coût d'un ingrédient | quantité utilisée × prix d'achat ÷ quantité achetée |
| Prix de revient | somme des ingrédients + charges |
| Revient unitaire | prix de revient ÷ nombre de pièces ou de parts |
| Prix conseillé | revient unitaire × coefficient, arrondi aux 5 centimes supérieurs |
| Prix retenu | prix conseillé, ou le prix qu'elle saisit à la place |
| Reste par unité | prix retenu − revient unitaire |
| Reste total | prix retenu × nombre d'unités − prix de revient |

- Achat au kilo (quantité en g), au litre (quantité en ml) ou par lot de pièces (quantité en pièces).
- Seul le prix conseillé est arrondi aux 5 centimes ; les calculs intermédiaires restent exacts.

**Exemple :** ingrédients 12.40 + charges 3.00 = 15.40 CHF de revient. Pour 8 parts : 1.925 CHF la part. Avec un coefficient de 3 : 5.775, soit **5.80 CHF** la part. Reste : environ 3.88 CHF par part et 31.00 CHF au total.

## Règles

- Le nombre d'unités doit être supérieur à zéro.
- Une alerte s'affiche si le prix retenu est inférieur au revient unitaire.
- Tout retrait d'une recette de la liste demande une confirmation.
- Un prix qui tombe déjà sur un multiple de 5 centimes n'est pas arrondi au-dessus (4.40 reste 4.40).

## Priorités

1. Calcul et enregistrement d'une recette, avec la liste des ingrédients et les réglages par défaut.
2. Duplication, prix manuel et recherche. **(Non construit, prochaine version.)**
3. Export et restauration. **(Non construit, prochaine version.)**

## Écrans

1. **Mes recettes** : liste (nom, date, prix de vente unitaire), recherche **(non construit, prochaine version)**, bouton « Nouvelle recette ».
2. **Recette** : nom, ingrédients (quantité et prix), charges, nombre de pièces ou de parts, choix du coefficient, prix retenu. Résultats calculés en direct. Actions : enregistrer, retirer de la liste, dupliquer **(non construit, prochaine version)**. Le prix retenu est le prix conseillé ; la saisie d'un prix à la main n'est **pas construite** (prochaine version).
3. **Ingrédients et réglages** **(non construit, prochaine version)** : ingrédients et leur dernier prix, charges et coefficient par défaut, export et restauration des données.

## Données

Les données sont enregistrées dans Supabase (une base en ligne), pas sur l'appareil. L'app utilise une clé publique, sans compte. Les règles de sécurité de la base (RLS) autorisent seulement **lire** et **ajouter** : aucune ligne existante ne peut être modifiée ni supprimée.

**Principe : on ajoute, on ne modifie jamais.**

- Modifier un ingrédient ou une recette = ajouter une nouvelle version.
- Retirer une recette de la liste = ajouter une version marquée « masquée », sans lignes.
- La version la plus récente est la version courante. Deux vues, `recettes_courantes` et `ingredients_courants`, ne montrent que les versions courantes non masquées. L'app lit ces vues.

**Trois tables** (une ligne = une version) :

- **ingredients** : nom, mode d'achat (kilo, litre ou lot), taille du lot, prix, masqué ou non. Un `ingredient_id` identifie l'ingrédient d'une version à l'autre. Une nouvelle version n'est ajoutée que si le prix, le mode ou le lot a vraiment changé.
- **recettes** : nom, date, nombre d'unités, **unité (part ou pièce)**, charges, coefficient, prix saisi à la main s'il y en a un (champ prévu dans la base, mais l'écran n'a pas encore de saisie), masquée ou non. Un `recette_id` identifie la recette d'une version à l'autre.
- **lignes_recette** : les ingrédients d'une version de recette. Chaque ligne garde sa propre copie du nom, de la quantité, du prix, du mode d'achat et du lot au moment de la saisie.

**Enregistrement en trois temps** : d'abord les ingrédients nouveaux ou au prix changé, puis toutes les lignes en une seule demande, et la version de la recette en dernier. Si l'enregistrement échoue en route, les lignes restent sans recette et ne sont jamais affichées.

**Réglages** : dans cette version, il n'y a pas d'écran de réglages. Les charges (**3.00 CHF**) et le coefficient (**3**) proposés pour une nouvelle recette sont des valeurs fixes dans l'application, modifiables recette par recette.

## Hors périmètre

- Comptes et mots de passe
- Protection par utilisateur : les données étant en ligne, les mêmes recettes apparaissent sur tous les appareils. **Limite assumée de cette version :** il n'y a ni compte ni connexion, donc toute personne qui connaît l'adresse de l'application peut voir, ajouter et retirer des recettes ; la clé publique, visible dans le code, donne le même accès directement à la base.
- Devis, factures, commandes, clients
- Stock et listes de courses
- Temps de travail calculé à un tarif horaire
- TVA, impôts, comptabilité
- Recettes imbriquées (une base réutilisée comme ingrédient)
- Prix automatiques des magasins, autres devises
- Instructions de préparation, notes, photos, partage de recettes
