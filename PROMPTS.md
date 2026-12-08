# Historique des prompts

## 2026-12-08

```text
Crée le fichier CLAUDE.md de ce projet avec ces règles :
1. Appuie-toi sur SPEC.md pour toutes tes décisions.
2. Uniquement HTML, CSS et JavaScript, sans framework et sans rien à installer.
3. À chaque demande, ajoute mon prompt à la fin de PROMPTS.md, avec la date.
4. Explique-moi simplement, comme à une débutante, ce que tu fais et pourquoi.
5. Le dépôt est public : n'utilise que des données d'exemple inventées, jamais de données personnelles ni de mot de passe.
```

```text
Résume SPEC.md en trois phrases.
```

```text
Lis SPEC.md et propose un plan en petites étapes pour construire d'abord l'écran « Recette », limité à la priorité 1. Pense à la façon dont elle ajoutera un ingrédient depuis cet écran. Ne code rien.
```

```text
Tes choix me conviennent, avec une modification : les charges par défaut sont de 3.00 CHF. Pour l'étape 2, prévois un moyen simple pour que je vérifie moi-même les calculs dans le navigateur, avec l'exemple de SPEC.md et le cas d'un prix qui tombe juste sur un multiple de 5 centimes. Ne construis pas encore l'étape 1, je vais d'abord te donner la charte graphique.
```

```text
Construis uniquement l'étape 1 du plan : la page « Recette » et son apparence, sans calcul, pensée d'abord pour le téléphone.

Style : élégant, doux et gourmand, avec beaucoup d'air et quelques petits cœurs discrets.
Couleurs : bordeaux #770916 (titres, boutons), texte #450a0c, fond #fde4dd, cartes blanches, filets dorés #c08a4a.
Polices : Great Vibes pour le titre « [retiré] » et les grands titres seulement, Quicksand pour tout le reste.
Regroupe les couleurs, les polices et les arrondis dans des variables CSS, dans un seul endroit.
N'affiche aucune coordonnée : ni téléphone, ni e-mail, ni réseau social, ni QR code.
```

```text
Ouvre index.html dans mon navigateur
```

```text
Construis uniquement l'étape 2 du plan : les calculs, dans un fichier à part, et la page verification.html. Explique-moi simplement comment lire le fichier des calculs.
```

```text
Explique-moi comme à une débutante la fonction qui arrondit le prix aux 5 centimes, ligne par ligne, et pourquoi le cas à 3.10 était un piège. Ne modifie pas le code.
```

```text
Construis uniquement l'étape 3 du plan : charges, nombre d'unités, coefficient et résultats en direct, avec les alertes. Dans l'application, affiche les montants avec deux décimales, sans arrondir les calculs intermédiaires.
```
