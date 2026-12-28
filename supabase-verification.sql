-- ============================================================
-- Requêtes de vérification, À LANCER TOI-MÊME dans Supabase > SQL Editor
-- ============================================================
-- Lance-les UNE PAR UNE (colle un seul test, puis « Run »).
--
-- Important : l'éditeur SQL fonctionne par défaut avec le rôle « postgres »,
-- qui ignore la sécurité. Chaque test commence donc par « set local role anon »
-- pour se comporter comme l'app (la clé publique).
--
-- Chaque test est entouré de begin ... rollback : tout ce qu'il ajoute est
-- annulé à la fin, la base reste vide. Les données sont inventées.


-- ------------------------------------------------------------
-- TEST 1 : un ajout. DOIT MARCHER.
-- Résultat attendu : une ligne « Gâteau d'essai », 1 ligne de recette.
-- ------------------------------------------------------------
begin;
set local role anon;

insert into public.ingredients (ingredient_id, nom, mode_achat, taille_lot, prix)
values ('aaaaaaaa-0000-0000-0000-000000000001', 'Farine d''essai', 'kilo', 1000, 2.20);

-- Les lignes d'abord, la version en dernier (comme le fera l'app).
insert into public.lignes_recette
  (recette_version_id, ingredient_id, nom, quantite, prix, mode_achat, taille_lot)
values
  ('bbbbbbbb-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000001',
   'Farine d''essai', 250, 2.20, 'kilo', 1000);

insert into public.recettes
  (id, recette_id, nom, nb_unites, charges, coefficient)
values
  ('bbbbbbbb-0000-0000-0000-000000000001', 'cccccccc-0000-0000-0000-000000000001',
   'Gâteau d''essai', 8, 3.00, 3);

select r.nom, (select count(*) from public.lignes_recette l where l.recette_version_id = r.id) as nb_lignes
from public.recettes_courantes r;
rollback;


-- ------------------------------------------------------------
-- TEST 2 : modifier et masquer PAR AJOUT. DOIT MARCHER.
-- Résultat attendu : première requête = « Version 2 » seule ;
--                    deuxième requête = aucune ligne (recette masquée).
-- ------------------------------------------------------------
begin;
set local role anon;

insert into public.recettes (recette_id, nom, nb_unites, coefficient)
values ('cccccccc-0000-0000-0000-000000000002', 'Version 1', 8, 3);

-- Modification = nouvelle version, même recette_id.
insert into public.recettes (recette_id, nom, nb_unites, coefficient)
values ('cccccccc-0000-0000-0000-000000000002', 'Version 2', 8, 3);

select nom from public.recettes_courantes
where recette_id = 'cccccccc-0000-0000-0000-000000000002';

-- Suppression = nouvelle version masquée.
insert into public.recettes (recette_id, nom, nb_unites, coefficient, masquee)
values ('cccccccc-0000-0000-0000-000000000002', 'Version 2', 8, 3, true);

select nom from public.recettes_courantes
where recette_id = 'cccccccc-0000-0000-0000-000000000002';
rollback;


-- ------------------------------------------------------------
-- TEST 3 : une vraie modification. DOIT ÊTRE REFUSÉE.
-- Résultat attendu : erreur « permission denied for table recettes ».
-- ------------------------------------------------------------
begin;
set local role anon;
update public.recettes set nom = 'Piraté';
rollback;


-- ------------------------------------------------------------
-- TEST 4 : une vraie suppression. DOIT ÊTRE REFUSÉE.
-- Résultat attendu : erreur « permission denied for table recettes ».
-- ------------------------------------------------------------
begin;
set local role anon;
delete from public.recettes;
rollback;


-- ------------------------------------------------------------
-- TEST 5 : une donnée invalide. DOIT ÊTRE REFUSÉE.
-- Résultat attendu : erreur « violates check constraint » (0 unité).
-- ------------------------------------------------------------
begin;
set local role anon;
insert into public.recettes (nom, nb_unites, coefficient)
values ('Sans unité', 0, 3);
rollback;


-- ------------------------------------------------------------
-- TESTS 6 et 7 : mêmes refus pour le rôle « authenticated ».
-- Résultat attendu : erreur « permission denied for table ... » pour chacun.
-- ------------------------------------------------------------
begin;
set local role authenticated;
update public.recettes set nom = 'Piraté';
rollback;

begin;
set local role authenticated;
delete from public.ingredients;
rollback;


-- ------------------------------------------------------------
-- TEST 8 : lire les droits réels, pour anon ET authenticated (lecture seule).
-- Résultat attendu : seulement SELECT et INSERT sur les trois tables,
-- seulement SELECT sur les deux vues. Aucun UPDATE, DELETE ni TRUNCATE.
-- ------------------------------------------------------------
select grantee, table_name, string_agg(privilege_type, ', ' order by privilege_type) as droits
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated')
group by grantee, table_name
order by table_name, grantee;
