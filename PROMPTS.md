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

```text
Deux éléments ne doivent apparaître nulle part dans le dépôt : le nom commercial utilisé comme titre dans l'application, et le nom de la ville où travaille la pâtissière. Cela vaut pour les fichiers actuels, l'historique Git et les messages de commit. Remplace le nom par « Mes prix » dans les pages. Retire la mention de la ville en gardant des phrases correctes. Dans PROMPTS.md, écris « [retiré] » à la place. Les montants restent en CHF. Garde tous mes commits, avec leurs messages et leurs dates. Rien n'a été publié sur GitHub. Ne fais rien pour l'instant : explique-moi simplement ton plan, ses risques et comment on vérifiera à la fin que tout a disparu.
```

```text
Vas-y. Ne supprime aucune sauvegarde sans mon accord et n'envoie rien sur GitHub. À la fin, montre-moi le résultat de chaque vérification, simplement.
```

```text
Lis SPEC.md et le plan de l'écran Recette. Construis uniquement l'étape 4 : le panneau pour créer un ingrédient. Les lignes d'exemple disparaissent et le total se met à jour avec les ingrédients ajoutés.
```

```text
Construis uniquement l'étape 5 du plan : la réutilisation d'un ingrédient, avec son dernier prix et sa taille de lot préremplis.
```

```text
Construis uniquement l'étape 6 du plan : modifier ou retirer une ligne d'ingrédient, avec une confirmation avant chaque suppression.
```

```text
Avant de coder l'étape 7, explique-moi simplement ton plan : ce qui sera enregistré sur l'appareil, à quel moment, ce que je verrai après avoir rechargé la page, et comment je peux vérifier que la recette est bien enregistrée alors que l'écran « Mes recettes » n'existe pas encore. Ne modifie aucun fichier pour l'instant.
```

```text
Le plan me convient. Ajoute une précision : si des changements ne sont pas enregistrés, « Nouvelle recette » doit demander confirmation avant de vider la page. Construis ensuite l'étape 7, uniquement.
```

```text
Interdis d'enregistrer une recette sans ingrédient, avec un message clair.
```

```text
Quand le nom ou le nombre de parts manque, affiche le message près du champ concerné, pour qu'il soit visible sur un petit téléphone.
```

```text
Lis SPEC.md et le code existant, puis propose un plan pour l'écran « Mes recettes ». Ne code rien.
```

```text
Les choix me conviennent : étapes 1 à 3 maintenant, la recherche plus tard. Construis uniquement l'étape 1. Les recettes déjà enregistrées doivent apparaître dans la liste.
```

```text
Dans mon Chrome, index.html affiche trois recettes que je n'ai pas créées : « Dernière ajoutée », « Biscuits aux amandes et à la fleur d'oranger de la maison » et « Exemple SPEC » (datée du 1er décembre). Mes recettes d'essai n'apparaissent pas. Cherche d'où viennent ces données : le code, ou une écriture dans le localStorage de mon navigateur pendant tes tests. Dis-moi exactement quelles commandes et quels tests tu as lancés, et si mes données ont été remplacées. Ne modifie et n'efface rien.
```

```text
D'accord pour supprimer essai.html et ajouter mon dernier message à PROMPTS.md. Ajoute aussi cette règle à CLAUDE.md : « Ne lance jamais de test dans mon navigateur ni avec mes données sans me le demander d'abord. Si un test ne donne pas le résultat attendu, arrête-toi et dis-le-moi. » Ne change rien d'autre.
```

```text
Construis uniquement l'étape 2 du plan : la navigation entre la liste et la recette. Ne lance aucun test dans mon navigateur.
```

```text
Oui : corrige le défaut de la recette introuvable, répare la simulation et relance-la, sans lancer de navigateur et sans toucher à mes données. Si un échec vient de la simulation, montre-moi pourquoi. Dis-moi clairement ce qui reste non vérifié.
```

```text
Construis uniquement l'étape 3 du plan : la suppression d'une recette, avec confirmation. Ne lance aucun test dans mon navigateur.
```

```text
Avant la mise en ligne, ajoute sur toutes les pages HTML la balise qui demande aux moteurs de recherche de ne pas les indexer (noindex). Ne change rien d'autre et ne lance aucun test dans mon navigateur.
```
