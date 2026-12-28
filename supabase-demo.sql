-- ============================================================
-- DÉMONSTRATION : une recette fictive pour vérifier la lecture
-- ============================================================
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- À lancer UNE SEULE FOIS. Pour tout retirer ensuite : supabase-demo-effacer.sql
-- Nécessite la colonne « unite » : lance d'abord supabase-ajout-unite.sql
-- si ta base a été créée avant son ajout. Données inventées. Rien ne dépend d'autre chose dans ta base.
--
-- Ce qu'on met en place :
--   - 2 ingrédients : Farine d'exemple et Beurre d'exemple ;
--   - 1 recette « Tarte d'exemple » en DEUX versions : une ancienne (qui ne doit
--     PAS s'afficher) et une courante (qui doit s'afficher) ;
--   - 2 lignes pour la version courante, 1 ligne pour l'ancienne.
--
-- Résultat attendu dans l'app : UNE seule recette, « Tarte d'exemple »,
-- à 2.00 CHF « par part ».
--   Calcul : farine 250 g à 2.20/kg = 0.55 ; beurre 125 g à 14.00/kg = 1.75 ;
--   + charges 3.00 = 5.30 ; pour 8 parts = 0.6625 ; × 3 = 1.9875 → 2.00 CHF.
--   (Si l'ancienne version s'affichait, on lirait « Tarte d'exemple (ancien nom) ».)

insert into public.ingredients (ingredient_id, nom, mode_achat, taille_lot, prix) values
  ('dddddddd-0000-0000-0000-000000000001', 'Farine d''exemple', 'kilo', 1000, 2.20),
  ('dddddddd-0000-0000-0000-000000000002', 'Beurre d''exemple', 'kilo', 1000, 14.00);

-- Les lignes d'abord, les versions ensuite (comme le fera l'app).
insert into public.lignes_recette
  (recette_version_id, ingredient_id, nom, quantite, prix, mode_achat, taille_lot)
values
  -- version COURANTE (id ...0002)
  ('dddddddd-0000-0000-0000-0000000000a2', 'dddddddd-0000-0000-0000-000000000001', 'Farine d''exemple', 250, 2.20,  'kilo', 1000),
  ('dddddddd-0000-0000-0000-0000000000a2', 'dddddddd-0000-0000-0000-000000000002', 'Beurre d''exemple', 125, 14.00, 'kilo', 1000),
  -- version ANCIENNE (id ...0001) : une seule ligne
  ('dddddddd-0000-0000-0000-0000000000a1', 'dddddddd-0000-0000-0000-000000000001', 'Farine d''exemple', 500, 2.20,  'kilo', 1000);

insert into public.recettes
  (id, recette_id, nom, date_recette, nb_unites, unite, charges, coefficient, created_at)
values
  -- ancienne version : créée plus tôt
  ('dddddddd-0000-0000-0000-0000000000a1', 'dddddddd-0000-0000-0000-0000000000c1',
   'Tarte d''exemple (ancien nom)', current_date, 6, 'piece', 2.00, 2.5, clock_timestamp() - interval '1 hour'),
  -- version courante : créée maintenant, même recette_id
  ('dddddddd-0000-0000-0000-0000000000a2', 'dddddddd-0000-0000-0000-0000000000c1',
   'Tarte d''exemple', current_date, 8, 'part', 3.00, 3, clock_timestamp());
