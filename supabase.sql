-- ============================================================
-- Prix pâtisserie : création de la base dans Supabase
-- ============================================================
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- Ne contient aucune donnée, seulement la structure.
--
-- Principe : on n'efface et on ne modifie JAMAIS rien, on AJOUTE.
-- Modifier = ajouter une nouvelle version.
-- Supprimer = ajouter une nouvelle version marquée « masquée ».
-- La version la plus récente (created_at) est la version courante.
--
-- Si une ancienne version de ce script a déjà été lancée, il faut d'abord
-- supprimer ses tables (seulement si elles ne contiennent rien d'utile) :
--   drop table if exists public.lignes_recette, public.recettes, public.ingredients cascade;
--
-- Si la base existe déjà SANS la colonne « unite » de la table recettes,
-- ne relance pas ce script : lance seulement supabase-ajout-unite.sql.


-- ------------------------------------------------------------
-- 1. INGREDIENTS : une ligne = une version d'un ingrédient.
-- ------------------------------------------------------------
-- id            : identifiant de CETTE version.
-- ingredient_id : identifiant de l'ingrédient, le même pour toutes ses versions.
--                 Premier ajout : l'app en choisit un nouveau.
--                 Modification ou retrait : l'app reprend celui de l'ingrédient.
-- masque        : vrai = ingrédient retiré (il n'est plus proposé).
-- created_at    : clock_timestamp() et non now(), pour que deux versions
--                 ajoutées dans la même transaction aient bien deux heures
--                 différentes (now() donnerait la même heure aux deux).
create table public.ingredients (
  id             uuid primary key default gen_random_uuid(),
  ingredient_id  uuid not null default gen_random_uuid(),
  nom            text not null check (length(trim(nom)) > 0),
  mode_achat     text not null check (mode_achat in ('kilo', 'litre', 'lot')),
  taille_lot     numeric not null check (taille_lot > 0),   -- g, ml ou pièces
  prix           numeric not null check (prix >= 0),        -- en CHF
  masque         boolean not null default false,
  created_at     timestamptz not null default clock_timestamp()
);

-- Retrouver vite la dernière version de chaque ingrédient.
create index on public.ingredients (ingredient_id, created_at desc);


-- ------------------------------------------------------------
-- 2. RECETTES : une ligne = une version d'une recette.
-- ------------------------------------------------------------
-- id         : identifiant de CETTE version (les lignes s'y rattachent).
-- recette_id : identifiant de la recette, le même pour toutes ses versions.
--              Une duplication reçoit un NOUVEAU recette_id.
-- unite      : 'part' ou 'piece' : ce que compte nb_unites (SPEC.md : « pièces
--              ou parts »). Sans accent dans la base ; l'app écrit « pièce ».
-- masquee    : vrai = recette supprimée de la liste. Une version masquée
--              reprend les mêmes champs que la précédente et n'a pas de lignes.
create table public.recettes (
  id            uuid primary key default gen_random_uuid(),
  recette_id    uuid not null default gen_random_uuid(),
  nom           text not null check (length(trim(nom)) > 0),
  date_recette  date not null default current_date,
  nb_unites     numeric not null check (nb_unites > 0),
  unite         text not null default 'part' check (unite in ('part', 'piece')),
  charges       numeric not null default 0 check (charges >= 0),
  coefficient   numeric not null check (coefficient > 0),
  prix_manuel   numeric check (prix_manuel >= 0),           -- vide si aucun prix saisi
  masquee       boolean not null default false,
  created_at    timestamptz not null default clock_timestamp()
);

create index on public.recettes (recette_id, created_at desc);


-- ------------------------------------------------------------
-- 3. LIGNES_RECETTE : les ingrédients d'UNE version de recette.
-- ------------------------------------------------------------
-- Chaque ligne garde une copie du nom, du prix, du mode d'achat et du lot
-- au moment de la saisie : elle ne dépend plus de la fiche de l'ingrédient.
--
-- recette_version_id et ingredient_id n'ont volontairement PAS de « foreign key » :
--  - l'app enregistre d'abord les lignes, puis la version en dernier
--    (voir le plan « enregistrement en deux temps » : si l'enregistrement
--    échoue au milieu, les lignes restent invisibles au lieu de créer
--    une recette vide) ;
--  - ingredient_id n'est pas unique (il se répète à chaque version).
create table public.lignes_recette (
  id                  uuid primary key default gen_random_uuid(),
  recette_version_id  uuid not null,       -- = recettes.id de la version
  ingredient_id       uuid not null,       -- = ingredients.ingredient_id
  nom                 text not null check (length(trim(nom)) > 0),
  quantite            numeric not null check (quantite > 0),
  prix                numeric not null check (prix >= 0),
  mode_achat          text not null check (mode_achat in ('kilo', 'litre', 'lot')),
  taille_lot          numeric not null check (taille_lot > 0),
  created_at          timestamptz not null default clock_timestamp()
);

create index on public.lignes_recette (recette_version_id);


-- ------------------------------------------------------------
-- 4. VUES : les listes « toutes prêtes » pour l'app.
-- ------------------------------------------------------------
-- Une vue ne contient pas de données : c'est une question enregistrée.
-- distinct on (...) garde la version la plus récente de chaque recette ;
-- le filtre « not masquee » est appliqué APRÈS, pour qu'une recette dont
-- la dernière version est masquée disparaisse entièrement.
--
-- security_invoker = true : la vue s'exécute avec les droits de la personne
-- qui l'interroge, donc les règles de sécurité (RLS) des tables s'appliquent.
-- Sans cette option, la vue s'exécuterait avec les droits de son créateur
-- (le propriétaire de la base), qui ignore la RLS : la vue contournerait
-- alors silencieusement la sécurité.
create view public.recettes_courantes
with (security_invoker = true) as
select *
from (
  select distinct on (recette_id) *
  from public.recettes
  order by recette_id, created_at desc, id desc
) as derniere_version
where not masquee;

create view public.ingredients_courants
with (security_invoker = true) as
select *
from (
  select distinct on (ingredient_id) *
  from public.ingredients
  order by ingredient_id, created_at desc, id desc
) as derniere_version
where not masque;


-- ------------------------------------------------------------
-- 5. SÉCURITÉ (RLS) : on l'active sur les trois tables.
-- ------------------------------------------------------------
-- Avec la RLS active, tout ce qui n'a pas de règle est refusé.
alter table public.ingredients    enable row level security;
alter table public.recettes       enable row level security;
alter table public.lignes_recette enable row level security;

-- Règles : tout le monde peut LIRE et AJOUTER.
-- Deux rôles sont visés : « anon » (visiteur sans connexion, c'est l'app) et
-- « authenticated » (visiteur muni d'un jeton de connexion). L'app n'a pas de
-- comptes, mais n'importe qui connaissant la clé publique peut se créer un
-- compte via l'API de Supabase et devenir « authenticated ». Il faut donc
-- que les deux rôles aient exactement les mêmes limites.
create policy "lecture pour tous" on public.ingredients    for select to anon, authenticated using (true);
create policy "ajout pour tous"   on public.ingredients    for insert to anon, authenticated with check (true);

create policy "lecture pour tous" on public.recettes       for select to anon, authenticated using (true);
create policy "ajout pour tous"   on public.recettes       for insert to anon, authenticated with check (true);

create policy "lecture pour tous" on public.lignes_recette for select to anon, authenticated using (true);
create policy "ajout pour tous"   on public.lignes_recette for insert to anon, authenticated with check (true);

-- Il n'y a AUCUNE règle « update » ni « delete » : modifier et supprimer sont refusés.


-- ------------------------------------------------------------
-- 6. DROITS : un deuxième verrou, au niveau des tables et des vues.
-- ------------------------------------------------------------
-- On part de zéro, puis on donne seulement ce qui est voulu.
revoke all on public.ingredients, public.recettes, public.lignes_recette
  from anon, authenticated;
revoke all on public.recettes_courantes, public.ingredients_courants
  from anon, authenticated;

-- Tables : lire et ajouter, rien d'autre (ni modifier, ni supprimer, ni vider).
grant select, insert on public.ingredients, public.recettes, public.lignes_recette
  to anon, authenticated;

-- Vues : lecture seulement.
grant select on public.recettes_courantes, public.ingredients_courants
  to anon, authenticated;
