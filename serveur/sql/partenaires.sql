-- Miam Ride : boulangeries partenaires (avantage + fidélité), gérées depuis la page « partenaires.html »
-- À coller dans Supabase › SQL Editor › New query › Run (après places.sql et import-places.sql).
-- Rien à modifier dans ce fichier. Tu peux le relancer sans risque : les partenaires déjà enregistrés sont conservés.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.partners (
  id          text primary key,                      -- identifiant court, ex. 'aux-plaisirs-gourmands'
  name        text not null,
  addr        text,
  lat         double precision not null,
  lng         double precision not null,
  hours       text,                                  -- horaires au format OpenStreetMap (facultatif)
  perk        text not null default '',              -- avantage à chaque passage, ex. 'Un croissant offert'
  loy_n       int  not null default 10 check (loy_n between 3 and 20),   -- passages pour la récompense
  loy_reward  text not null default '',              -- récompense, ex. 'un café offert'
  cats        text[] not null default '{}',          -- spécialités
  active      boolean not null default true,         -- décoché = n'apparaît plus dans l'appli
  test        boolean not null default false,        -- « offre de test » affichée dans l'appli
  code_hash   text not null,                         -- code du boulanger (jamais lisible)
  updated_at  timestamptz not null default now()
);
alter table public.partners add column if not exists contact_email text;   -- pour l'envoi du code au boulanger (jamais lisible par le public)
alter table public.partners add column if not exists contact_phone text;   -- format international, ex. +33612345678
alter table public.partners enable row level security;   -- aucune règle : la table est fermée, on passe par la vue et les fonctions

-- Ce que l'appli des cyclistes lit : les partenaires actifs, sans le code.
create or replace view public.partners_public as
  select id, name, addr, lat, lng, hours, perk, loy_n, loy_reward, cats, test, updated_at
  from public.partners where active;
grant select on public.partners_public to anon, authenticated;

-- Outils internes
create or replace function public._is_admin(p_key text) returns boolean
language sql security definer set search_path = public as $$
  select p_key is not distinct from (select value from app_secrets where name = 'IMPORT_KEY') $$;
revoke all on function public._is_admin(text) from public, anon, authenticated;

create or replace function public._hash(p_code text) returns text
language sql immutable set search_path = public, extensions as $$
  select encode(extensions.digest(lower(trim(p_code)), 'sha256'), 'hex') $$;
revoke all on function public._hash(text) from public, anon, authenticated;

drop function if exists public.partner_admin_list(text);
drop function if exists public.partner_add(text,text,text,text,double precision,double precision,text,text,int,text,text[],boolean);

-- ADMIN : liste complète (y compris les partenaires désactivés)
create or replace function public.partner_admin_list(p_key text)
returns table (id text, name text, addr text, lat double precision, lng double precision, hours text,
               perk text, loy_n int, loy_reward text, cats text[], active boolean, test boolean, updated_at timestamptz,
               contact_email text, contact_phone text)
language plpgsql security definer set search_path = public as $$
begin
  if not _is_admin(p_key) then raise exception 'cle_refusee'; end if;
  return query select p.id, p.name, p.addr, p.lat, p.lng, p.hours, p.perk, p.loy_n, p.loy_reward, p.cats, p.active, p.test, p.updated_at,
                      p.contact_email, p.contact_phone
               from partners p order by p.name;
end $$;

-- ADMIN : ajoute un partenaire ; renvoie le code à donner au boulanger (affiché une seule fois)
create or replace function public.partner_add(p_key text, p_id text, p_name text, p_addr text, p_lat double precision, p_lng double precision,
                                              p_hours text, p_perk text, p_loy_n int, p_loy_reward text, p_cats text[], p_test boolean,
                                              p_email text default null, p_phone text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare v_code text;
begin
  if not _is_admin(p_key) then raise exception 'cle_refusee'; end if;
  if exists (select 1 from partners where id = p_id) then raise exception 'existe_deja'; end if;
  v_code := encode(extensions.gen_random_bytes(4), 'hex');
  insert into partners (id, name, addr, lat, lng, hours, perk, loy_n, loy_reward, cats, test, code_hash, contact_email, contact_phone)
  values (p_id, p_name, p_addr, p_lat, p_lng, nullif(p_hours, ''), coalesce(p_perk, ''), coalesce(p_loy_n, 10), coalesce(p_loy_reward, ''),
          coalesce(p_cats, '{}'), coalesce(p_test, false), _hash(v_code), nullif(trim(p_email), ''), nullif(trim(p_phone), ''));
  return v_code;
end $$;

-- ADMIN : modifie ce qu'il faut (name, addr, lat, lng, hours, perk, loy_n, loy_reward, cats, active, test, contact_email, contact_phone)
create or replace function public.partner_admin_update(p_key text, p_id text, p_patch jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not _is_admin(p_key) then raise exception 'cle_refusee'; end if;
  update partners set
    name       = coalesce(p_patch->>'name', name),
    addr       = case when p_patch ? 'addr' then p_patch->>'addr' else addr end,
    lat        = coalesce((p_patch->>'lat')::double precision, lat),
    lng        = coalesce((p_patch->>'lng')::double precision, lng),
    hours      = case when p_patch ? 'hours' then nullif(p_patch->>'hours', '') else hours end,
    perk       = coalesce(p_patch->>'perk', perk),
    loy_n      = coalesce((p_patch->>'loy_n')::int, loy_n),
    loy_reward = coalesce(p_patch->>'loy_reward', loy_reward),
    cats       = case when p_patch ? 'cats' then array(select jsonb_array_elements_text(p_patch->'cats')) else cats end,
    active     = coalesce((p_patch->>'active')::boolean, active),
    test       = coalesce((p_patch->>'test')::boolean, test),
    contact_email = case when p_patch ? 'contact_email' then nullif(trim(p_patch->>'contact_email'), '') else contact_email end,
    contact_phone = case when p_patch ? 'contact_phone' then nullif(trim(p_patch->>'contact_phone'), '') else contact_phone end,
    updated_at = now()
  where id = p_id;
  if not found then raise exception 'inconnu'; end if;
end $$;

-- ADMIN : nouveau code pour un boulanger qui a perdu le sien
create or replace function public.partner_reset_code(p_key text, p_id text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare v_code text;
begin
  if not _is_admin(p_key) then raise exception 'cle_refusee'; end if;
  v_code := encode(extensions.gen_random_bytes(4), 'hex');
  update partners set code_hash = _hash(v_code), updated_at = now() where id = p_id;
  if not found then raise exception 'inconnu'; end if;
  return v_code;
end $$;

-- BOULANGER : lit sa fiche avec son code
create or replace function public.partner_get(p_id text, p_code text)
returns table (id text, name text, addr text, perk text, loy_n int, loy_reward text, cats text[], active boolean, test boolean)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from partners p where p.id = p_id and p.code_hash = _hash(p_code)) then
    perform pg_sleep(0.5); raise exception 'code_refuse';
  end if;
  return query select p.id, p.name, p.addr, p.perk, p.loy_n, p.loy_reward, p.cats, p.active, p.test from partners p where p.id = p_id;
end $$;

-- BOULANGER : modifie son avantage, sa fidélité et ses spécialités (pas son nom, ni son adresse, ni son statut)
create or replace function public.partner_set(p_id text, p_code text, p_perk text, p_loy_n int, p_loy_reward text, p_cats text[])
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from partners p where p.id = p_id and p.code_hash = _hash(p_code)) then
    perform pg_sleep(0.5); raise exception 'code_refuse';
  end if;
  if p_loy_n < 3 or p_loy_n > 20 then raise exception 'passages_3_a_20'; end if;
  update partners set perk = left(coalesce(p_perk, ''), 60), loy_n = p_loy_n, loy_reward = left(coalesce(p_loy_reward, ''), 60),
                      cats = coalesce(p_cats, '{}'), updated_at = now() where id = p_id;
end $$;

grant execute on function public.partner_admin_list(text), public.partner_add(text,text,text,text,double precision,double precision,text,text,int,text,text[],boolean,text,text),
      public.partner_admin_update(text,text,jsonb), public.partner_reset_code(text,text), public.partner_get(text,text),
      public.partner_set(text,text,text,int,text,text[]) to anon, authenticated;
notify pgrst, 'reload schema';
