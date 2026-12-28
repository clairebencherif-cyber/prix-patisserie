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

## 2026-12-15

```text
Lis la rubrique "données" de SPEC.md. Propose-moi les tables nécessaires (trois maximum) et explique-les simplement. Puis écris le script SQL pour les créer dans Supabase, avec la sécurité RLS activée : tout le monde peut lire et ajouter, personne ne peut modifier ni supprimer. Si mon app a besoin de modifier ou supprimer, dis-le moi. Ne modifie pas encore le code de l'app.
```

```text
Option A. Les réglages restent sur l'appareil. Avant de modifier le script : propose-moi le modèle de versions en restant à trois tables (une suppression serait une nouvelle version marquée « masquée »), dis-moi comment gérer la modification et le retrait d'un ingrédient, et explique ce qui changera dans l'app. Ne modifie pas encore le code.
```

```text
Le modèle me convient, je repartirai de zéro pour les recettes actuelles (pas d'import). Avant de réécrire supabase.sql : 1) crée les deux vues avec l'option security_invoker et explique-moi pourquoi, 2) dis-moi ce qui se passe si l'enregistrement des lignes échoue après celui de la version, et propose une solution simple. Ajoute dans le script des commentaires qui expliquent chaque bloc, et donne-moi à part quelques requêtes de vérification à lancer moi-même dans l'éditeur SQL : un ajout qui doit marcher, une modification et une suppression qui doivent être refusées. Ne modifie pas encore le code de l'app.
```

```text
Vérifie que les règles RLS et les droits retirés (modification, suppression) couvrent aussi le rôle authenticated, pas seulement anon. Explique-moi pourquoi c'est nécessaire alors que mon app n'a pas de comptes, et corrige le script si besoin. Ne modifie pas le code de l'app.
```

```text
Connecte l'app à Supabase. URL du projet : https://gzurvdmjlkdwpzvubfnn.supabase.co. Clé publishable : sb_publishable_[retirée]. Charge la bibliothèque Supabase avec la balise script du CDN jsdelivr, sans rien installer. Mets l'URL et la clé dans un fichier config.js. Les données des écrans "Mes recettes" et "Recette" doivent être lues depuis les vues recettes_courantes et ingredients_courants, et enregistrées dans les tables recettes, lignes_recette et ingredients, en respectant supabase.sql (on ajoute des versions, on ne modifie ni ne supprime jamais). Puis explique-moi ce que tu as changé. Ne code rien pour l'instant : propose d'abord un plan en petites étapes, et construis ensuite une seule étape à la fois. N'écris aucune donnée de test dans Supabase sans mon accord.
```

```text
Oui pour l'étape 1. Avant l'étape 2, corrige le plan : (a) explique comment tu récupères les lignes de chaque recette puisque le lien obligatoire entre lignes et version a été retiré, et propose deux demandes si une seule n'est pas possible ; (b) ajoute la modification et le retrait d'un ingrédient ; (c) retire « Dupliquer », qui n'est pas dans l'app actuelle ; (d) avant de retirer stockage.js, vérifie s'il gère les réglages et garde cette partie sur l'appareil. Ne code que l'étape 1 pour l'instant.
```

## 2026-12-28

```text
Oui pour l'étape 2 : lecture de « Mes recettes » en deux demandes (les recettes dans recettes_courantes, puis leurs lignes dans lignes_recette), avec un message de chargement et un message clair en cas d'erreur réseau. Ne construis que cette étape. N'écris rien dans Supabase et ne lance aucun test dans mon navigateur sans me le demander. Pour que je puisse vérifier la lecture, propose-moi un petit script SQL de démonstration (une recette fictive avec deux ingrédients) que je lancerai moi-même dans le SQL Editor, ainsi que le script pour l'effacer ensuite. Explique-moi ensuite ce que tu as changé et comment je teste moi-même.
```

```text
Oui, je veux garder la distinction « par part » et « par pièce » : ajoute une colonne dans la table recettes pour l'unité (part ou pièce, avec une valeur par défaut et une contrainte pour n'accepter que ces deux valeurs). Reprends ce que dit SPEC.md. Mets à jour supabase.sql et propose-moi aussi une commande ALTER TABLE à lancer une seule fois dans le SQL Editor, car la base existe déjà. Adapte supabase-demo.sql si besoin, et fais afficher « par part » ou « par pièce » dans la liste. N'écris rien dans Supabase toi-même. Explique-moi ce que tu as changé et comment je teste.
```

```text
Oui, tout est testé et commité (migration de la colonne unite incluse). Passe à l'étape 3 : l'écran « Recette » doit lire ses données dans Supabase, en lecture seulement. Ce que je veux : le formulaire de recette propose les ingrédients déjà connus, lus depuis la vue ingredients_courants, avec le dernier prix connu pré-rempli ; ouvrir une recette existante depuis la liste affiche ses lignes lues depuis Supabase (via depot.js, comme pour la liste) ; pas d'écriture dans Supabase à cette étape : l'enregistrement reste inchangé pour l'instant, et dis-moi clairement ce que cela implique pour l'usage (par exemple, une recette créée maintenant n'apparaît pas dans la liste) ; ne code rien avant de m'avoir présenté ton plan en quelques lignes, et attends mon accord ; aucun test dans mon navigateur sans me demander ; n'écris aucune donnée de test dans Supabase sans mon accord. Avant l'étape 4, réponds aussi à une question restée floue : tu as dit que l'app n'avait pas d'écran pour modifier ou retirer un ingrédient. Parles-tu des lignes d'une recette, ou de fiches d'ingrédients à part ? Précise ce qui existe réellement dans l'app. Puis explique-moi ce que tu as changé, en mots simples.
```

```text
Plan validé, avec mes réponses : 1. Oui, masque le bouton « Supprimer » jusqu'à l'étape 5. 2. Oui, ajoute l'avertissement sous « Enregistrer », avec un commentaire dans le code « À RETIRER À L'ÉTAPE 4 » pour ne pas l'oublier. Avant de coder, confirme-moi que le lien de la liste vers une recette utilise recette_id (l'identifiant stable) et non l'id de la version, qui change à chaque modification. Je te demande aussi de vérifier, après ton changement sur la taille du lot (null pour le kilo et le litre), que le prix conseillé de la Tarte d'exemple reste 2.00 CHF. Vas-y, code l'étape 3 (lecture seule), puis explique-moi ce que tu as changé et donne-moi les pas de test. Tu ne lances aucun test dans mon navigateur et tu n'écris rien dans Supabase.
```

```text
Étape 3 testée et commitée. Passe à l'étape 4 : l'enregistrement d'une recette dans Supabase. Ne code rien avant que je valide ton plan. Rappelle d'abord le modèle (recettes versionnées, lignes écrites en premier en une seule demande, version en dernier, identifiant généré côté app, régénéré à chaque nouvel essai), puis précise : ce qui est écrit pour une nouvelle recette, et pour la modification d'une recette existante (nouvelle version, même recette_id) ; ce qui est écrit pour un ingrédient nouveau ou dont le prix a changé (nouvelle version, seulement si le prix a vraiment changé) ; comment tu évites un doublon si je clique deux fois sur « Enregistrer » ; le message affiché en cas d'échec, et ce qui peut rester dans la base (lignes orphelines : jamais affichées) ; où l'unité part / pièce est enregistrée ; comment l'avertissement sous « Enregistrer » est retiré ; comment je teste, avec quelles données, et comment je les vérifie dans le Table Editor de Supabase. Je donnerai mon accord avant la première écriture dans Supabase. Aucune clé secrète dans le code. Tu ne lances aucun test dans mon navigateur sans me demander. Ne touche pas à stockage.js avant l'étape 6.
```

```text
Plan validé, y compris l'ordre ingrédients → lignes → version et les ingrédients retenus seulement à l'enregistrement de la recette. Avant de coder, intègre ces 4 points : 1. Pour la comparaison du lot, ramène les deux côtés à la même forme (null pour kilo et litre, ou 1000 des deux côtés), sinon chaque enregistrement créerait une version d'ingrédient inutile. Confirme que tu l'as prévu. 2. Après un enregistrement réussi, affiche un message « Recette enregistrée » et propose le retour à la liste. Dis-moi ce que tu choisis. 3. Avant toute écriture, bloque et explique si la saisie est invalide (nom vide, aucune ligne, nombre de parts à 0 ou négatif, tout ce que la base refuserait). Rien ne part dans ce cas. 4. Le script d'effacement des tests doit cibler les lignes par identifiants ou noms explicites, sans DELETE global, et finir par un contrôle de comptage, comme supabase-demo-effacer.sql. Ensuite code l'étape 4, puis explique-moi ce que tu as changé, en mots simples, et donne-moi les pas de test. Tu n'écris rien dans Supabase et tu ne lances aucun test dans mon navigateur. Chaque écriture partira de mon clic sur « Enregistrer ».
```

```text
Bug constaté après l'étape 4 : dans « Nouvelle recette », quand je clique sur « + Ajouter un ingrédient », Farine d'exemple et Beurre d'exemple ne sont pas proposés et leur prix n'est pas prérempli, alors que l'étape 3 le prévoyait et que je l'avais validée. Console : aucun problème. Je n'ai fait aucun enregistrement. Ne corrige rien tout de suite : cherche d'abord la cause (lecture de ingredients_courants, ou changement fait à l'étape 4 dans app.js), explique-la-moi en mots simples, puis propose le correctif et attends mon accord.
```

```text
Étape 4 testée, commitée et synchronisée. Passe à l'étape 5 : retirer une recette de la liste, par une version masquée (on ne supprime jamais). Ne code rien avant que je valide ton plan. Précise : le libellé du bouton (« Retirer de la liste ») et le message de confirmation avant de retirer ; ce qui est écrit dans Supabase (une nouvelle version avec masquee = true, même recette_id, mêmes lignes ?) et dans quel ordre ; ce que devient la recette dans la liste, et ce qui arrive si j'ouvre son adresse directement ; le comportement en cas d'échec réseau, et si je clique deux fois ; comment je teste avec « Gâteau de test », et comment je vérifie dans le Table Editor ; comment on pourrait la rétablir plus tard (même si on ne le construit pas). Je donnerai mon accord avant la première écriture. Aucun test dans mon navigateur sans me demander. Aucune clé secrète dans le code.
```

```text
Plan validé. Deux réponses : 1. Le bug des ingrédients n'en était pas un : je testais sur le site public, qui tournait encore avec l'ancienne version. Tout est réglé depuis la synchronisation. 2. Simplifie le texte de confirmation : « Retirer « [nom] » de la liste ? Elle n'apparaîtra plus dans « Mes recettes ». » (sans mentionner la base). Garde la phrase sur les changements non enregistrés. Code l'étape 5, puis explique-moi ce que tu as changé, en mots simples, et donne-moi les pas de test. Tu n'écris rien dans Supabase et tu ne lances aucun test dans mon navigateur : chaque écriture partira de mon clic.
```

```text
Étape 5 testée et commitée. Passe à l'étape 6 : le nettoyage final, avec un plan d'abord et sans coder avant mon accord. 1. stockage.js : dis-moi précisément ce qu'il contient encore et ce qui est encore utilisé par l'app (par exemple les fonctions de date aujourdHui et dateLisible, ou des réglages comme les charges et le coefficient par défaut). Propose de supprimer ce qui ne sert plus, et de déplacer le reste au bon endroit (affichage.js pour les dates). Dis-moi si des réglages sont encore gardés sur l'appareil et si cela doit rester. 2. Vérifie qu'aucun fichier ne lit ou n'écrit encore dans le localStorage pour les recettes ou les ingrédients, et que verification.html fonctionne toujours (corrige-le s'il utilisait stockage.js). 3. SPEC.md : mets à jour la rubrique « Données » (les données sont dans Supabase, trois tables et deux vues, modèle de versions, champ unité part ou pièce, « Retirer de la liste » à la place de « Supprimer »). Montre-moi le texte avant de l'écrire. 4. Vérifie dans tout le projet qu'aucune clé secrète n'est présente (sb_secret, service_role autrement que dans un commentaire). 5. Donne-moi la liste des fichiers du projet et le rôle de chacun, pour que je mette à jour mon récap. Aucune écriture dans Supabase, aucun test dans mon navigateur sans me demander. Explique-moi chaque changement en mots simples.
```

```text
Plan validé : déplacer aujourdHui et dateLisible dans affichage.js, retirer la section « Enregistré sur cet appareil » de verification.html, supprimer stockage.js et ses balises, changer les deux mots (lignes 48 et 60). Laisse mes anciennes données du navigateur, je ne les vide pas. Pour SPEC.md, trois corrections avant d'écrire : 1. Le paragraphe « Réglages » dit qu'ils resteront sur l'appareil, ce qui est faux d'après ta propre analyse. Écris la réalité : charges 3.00 CHF et coefficient 3 sont des valeurs fixes dans l'app, il n'y a pas d'écran de réglages dans cette version. 2. « Dupliquer » et l'écran « Ingrédients et réglages » ne sont pas construits. Marque-les clairement « non construit, prochaine version » dans SPEC.md, sans les supprimer. 3. Reformule la ligne « Hors périmètre » sur la synchronisation : les données sont en ligne, donc les mêmes recettes sur tous les appareils. Précise qu'il n'y a ni compte ni connexion, donc toute personne qui connaît l'adresse peut voir, ajouter et retirer des recettes (limite assumée de cette version). Montre-moi le SPEC.md complet mis à jour (les passages modifiés) avant de l'écrire dans le fichier. Après le code, donne-moi les pas de test : les trois pages se chargent sans erreur en console, les dates s'affichent toujours, et un enregistrement fonctionne encore. Aucune écriture dans Supabase sans mon clic, aucun test dans mon navigateur sans me demander.
```

```text
Texte validé, avec deux changements : 1. Phrase sur les clés : « toute personne qui connaît l'adresse de l'application peut voir, ajouter et retirer des recettes ; la clé publique, visible dans le code, donne le même accès directement à la base. » Renomme la puce « Synchronisation sur mesure » en « Protection par utilisateur ». 2. Oui, marque aussi « non construit, prochaine version » la recherche, le prix manuel et l'export et restauration. Écris SPEC.md avec ces changements, et dis-moi seulement quels passages ont été modifiés. Ne commite rien.
```
