-- ============================================================
-- Efface les données créées par les TESTS de l'étape 4, et seulement elles
-- ============================================================
-- À coller dans Supabase > SQL Editor, puis « Run ».
-- Ici on SUPPRIME, ce que l'app ne fait jamais : cela marche parce que
-- l'éditeur SQL utilise le rôle « postgres » (le propriétaire).
-- Aucun « delete » global : chaque ordre vise des noms ou identifiants précis.
--
-- Il suppose que les tests ont utilisé EXACTEMENT ces noms :
--   - la recette « Gâteau de test » (toutes ses versions) ;
--   - l'ingrédient « Sucre de test » ;
--   - le prix 2.50 pour « Farine d'exemple » (une version ajoutée par le test).
-- Si tu as utilisé un autre nom, change-le ci-dessous AVANT de lancer.
-- Les données de supabase-demo.sql ne sont pas touchées (l'ancienne version de
-- la farine à 2.20 reste) ; pour elles, utilise supabase-demo-effacer.sql.

-- 1. Les lignes : celles des versions de « Gâteau de test », et les lignes
--    orphelines d'essais ratés (reconnues à l'ingrédient « Sucre de test »).
delete from public.lignes_recette
  where recette_version_id in (select id from public.recettes where nom = 'Gâteau de test')
     or ingredient_id in (select ingredient_id from public.ingredients where nom = 'Sucre de test');

-- 2. Les versions de la recette.
delete from public.recettes
  where nom = 'Gâteau de test';

-- 3. Les ingrédients : « Sucre de test », et la version à 2.50 de la farine d'exemple
--    (identifiée par l'identifiant de la farine de la démo).
delete from public.ingredients
  where nom = 'Sucre de test';

delete from public.ingredients
  where ingredient_id = 'dddddddd-0000-0000-0000-000000000001'
    and prix = 2.50;

-- Contrôle : les quatre premiers chiffres doivent valoir 0.
-- « farine_demo » vaut 1 si la démo est encore en place (0 si tu l'as effacée).
select
  (select count(*) from public.recettes       where nom = 'Gâteau de test')                              as recettes_test,
  (select count(*) from public.ingredients    where nom = 'Sucre de test')                               as sucre_test,
  (select count(*) from public.ingredients    where ingredient_id = 'dddddddd-0000-0000-0000-000000000001'
                                                and prix = 2.50)                                          as farine_a_2_50,
  (select count(*) from public.lignes_recette l
     where l.nom = 'Sucre de test')                                                                      as lignes_sucre,
  (select count(*) from public.ingredients    where ingredient_id = 'dddddddd-0000-0000-0000-000000000001') as farine_demo;
