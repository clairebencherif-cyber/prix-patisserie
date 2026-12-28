-- ============================================================
-- Efface la démonstration (supabase-demo.sql), et seulement elle
-- ============================================================
-- À coller dans Supabase > SQL Editor, puis « Run ».
-- Ici on SUPPRIME, ce que l'app ne fait jamais : cela marche parce que
-- l'éditeur SQL utilise le rôle « postgres » (le propriétaire), qui n'est pas
-- concerné par les règles refusant la suppression à l'app.
-- Chaque ligne vise des identifiants précis (dddddddd-...) : tes vraies
-- recettes et ingrédients ne sont pas touchés.

delete from public.lignes_recette
  where recette_version_id in ('dddddddd-0000-0000-0000-0000000000a1',
                               'dddddddd-0000-0000-0000-0000000000a2');

delete from public.recettes
  where recette_id = 'dddddddd-0000-0000-0000-0000000000c1';

delete from public.ingredients
  where ingredient_id in ('dddddddd-0000-0000-0000-000000000001',
                          'dddddddd-0000-0000-0000-000000000002');

-- Vérification : les trois chiffres doivent valoir 0.
select
  (select count(*) from public.recettes       where recette_id = 'dddddddd-0000-0000-0000-0000000000c1') as recettes,
  (select count(*) from public.lignes_recette where recette_version_id::text like 'dddddddd-%')             as lignes,
  (select count(*) from public.ingredients    where ingredient_id::text like 'dddddddd-%')               as ingredients;
