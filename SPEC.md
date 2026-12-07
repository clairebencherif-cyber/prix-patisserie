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
- Pour refaire une recette, elle la duplique : la copie est datée du jour et propose les derniers prix. L'originale reste intacte.

## Coefficient

- Il rémunère la main-d'œuvre et se choisit pour chaque recette : **2,5**, **3** ou une valeur libre.
- Une nouvelle recette reprend le coefficient par défaut des réglages.
- Elle peut le modifier à tout moment, y compris sur une recette enregistrée. Les prix se recalculent en direct, et seule cette recette change.
- Un prix de vente saisi à la main reste en place si le coefficient change ; elle peut revenir au prix conseillé.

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
- Toute suppression demande une confirmation.
- Un prix qui tombe déjà sur un multiple de 5 centimes n'est pas arrondi au-dessus (4.40 reste 4.40).

## Priorités

1. Calcul et enregistrement d'une recette, avec la liste des ingrédients et les réglages par défaut.
2. Duplication, prix manuel et recherche.
3. Export et restauration.

## Écrans

1. **Mes recettes** : liste (nom, date, prix de vente unitaire), recherche, bouton « Nouvelle recette ».
2. **Recette** : nom, ingrédients (quantité et prix), charges, nombre de pièces ou de parts, choix du coefficient, prix retenu. Résultats calculés en direct. Actions : enregistrer, dupliquer, supprimer.
3. **Ingrédients et réglages** : ingrédients et leur dernier prix, charges et coefficient par défaut, export et restauration des données.

## Données

Pour cette première version, les données sont stockées sur l'appareil, avec sauvegarde exportable dans un fichier. La base de données et la protection des données seront revues ensuite.

- **Ingrédient** : nom, mode d'achat (kilo, litre ou lot), taille du lot, dernier prix.
- **Recette** : nom, date, nombre d'unités (pièces ou parts), charges (un montant), coefficient, prix saisi à la main s'il y en a un.
- **Ligne de recette** : ingrédient, quantité utilisée, prix, mode d'achat et taille du lot au moment de la saisie.
- **Réglages** : charges par défaut, coefficient par défaut.

## Hors périmètre

- Comptes, mots de passe, synchronisation entre appareils
- Devis, factures, commandes, clients
- Stock et listes de courses
- Temps de travail calculé à un tarif horaire
- TVA, impôts, comptabilité
- Recettes imbriquées (une base réutilisée comme ingrédient)
- Prix automatiques des magasins, autres devises
- Instructions de préparation, notes, photos, partage de recettes
