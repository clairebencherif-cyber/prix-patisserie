-- ============================================================
-- Ajout de la colonne « unite » à la table recettes (base déjà créée)
-- ============================================================
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- À lancer UNE SEULE FOIS. Une deuxième fois, le premier ordre refuse
-- (« la colonne existe déjà ») et rien d'autre n'est modifié.
-- Les nouvelles bases créées avec supabase.sql ont déjà cette colonne :
-- ne lance alors pas ce script.

begin;

-- 1. La colonne. Les recettes déjà enregistrées reçoivent « part »
--    (c'était le choix par défaut de l'app). Seuls « part » et « piece » sont admis.
alter table public.recettes
  add column unite text not null default 'part'
  check (unite in ('part', 'piece'));

-- 2. La vue. Une vue garde la liste de colonnes qu'elle avait à sa création :
--    sans cette étape, recettes_courantes ne montrerait pas la nouvelle colonne.
--    « create or replace » garde les droits déjà donnés ; security_invoker
--    est répété pour rester actif.
create or replace view public.recettes_courantes
with (security_invoker = true) as
select *
from (
  select distinct on (recette_id) *
  from public.recettes
  order by recette_id, created_at desc, id desc
) as derniere_version
where not masquee;

commit;

-- Contrôle : doit afficher la colonne « unite », valeur par défaut 'part'.
select column_name, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'recettes_courantes' and column_name = 'unite';
