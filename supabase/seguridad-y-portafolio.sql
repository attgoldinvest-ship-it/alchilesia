-- NiroAcademy: cierra el hueco de puntos/vidas y guarda el portafolio en la cuenta.
-- Supabase → SQL Editor → New query → pegar TODO → Run. Se puede correr más de una vez.
-- No borra ni cambia datos de usuarios.
begin;

-- ── 1) SEGURIDAD ──
-- Antes: sin sesión, auth.uid() es null y "uid <> null" no detenía a nadie.
create or replace function public.sumar_xp(uid uuid, monto integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or uid is distinct from auth.uid() then raise exception 'No autorizado'; end if;
  -- Lo más que da la app de una vez es Muerte Súbita (menos de 700).
  if monto is null or monto < 0 or monto > 700 then raise exception 'Monto no permitido'; end if;
  update public.profiles set xp = xp + monto where id = uid;
end; $$;

create or replace function public.ajustar_corazones(uid uuid, delta integer)
returns table (corazones integer, corazon_perdido_en timestamptz)
language plpgsql security definer set search_path = public as $$
declare actual integer; nuevo integer;
begin
  if auth.uid() is null or uid is distinct from auth.uid() then raise exception 'No autorizado'; end if;
  -- La app solo quita vidas por aquí; se recuperan con el tiempo.
  if delta is null or delta > 0 or delta < -3 then raise exception 'Cambio no permitido'; end if;
  select p.corazones into actual from public.profiles p where p.id = uid for update;
  nuevo := greatest(0, least(3, actual + delta));
  update public.profiles p set corazones = nuevo,
    corazon_perdido_en = case when nuevo >= 3 then null when delta < 0 and actual >= 3 then now() else p.corazon_perdido_en end
  where p.id = uid;
  return query select p.corazones, p.corazon_perdido_en from public.profiles p where p.id = uid;
end; $$;

-- Repasar una lección devuelve una vida: máximo una cada 2 minutos.
alter table public.profiles add column if not exists vida_por_repaso timestamptz;
create or replace function public.recuperar_corazon(uid uuid)
returns table (corazones integer, corazon_perdido_en timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or uid is distinct from auth.uid() then raise exception 'No autorizado'; end if;
  update public.profiles p set corazones = least(3, p.corazones + 1), vida_por_repaso = now(),
    corazon_perdido_en = case when p.corazones + 1 >= 3 then null else p.corazon_perdido_en end
  where p.id = uid and p.corazones < 3 and (p.vida_por_repaso is null or p.vida_por_repaso < now() - interval '2 minutes');
  return query select p.corazones, p.corazon_perdido_en from public.profiles p where p.id = uid;
end; $$;

create or replace function public.regenerar_corazones(uid uuid, recarga_min integer default 5)
returns void language plpgsql security definer set search_path = public as $$
declare actual integer; perdido_en timestamptz; ganadas integer; nuevo integer; minutos integer;
begin
  if auth.uid() is null or uid is distinct from auth.uid() then raise exception 'No autorizado'; end if;
  minutos := greatest(5, coalesce(recarga_min, 5)); -- nadie puede pedir recarga instantánea
  select p.corazones, p.corazon_perdido_en into actual, perdido_en from public.profiles p where p.id = uid for update;
  if actual is null or actual >= 3 or perdido_en is null then return; end if;
  ganadas := floor(extract(epoch from (now() - perdido_en)) / (minutos * 60));
  if ganadas <= 0 then return; end if;
  nuevo := least(3, actual + ganadas);
  update public.profiles set corazones = nuevo,
    corazon_perdido_en = case when nuevo >= 3 then null else perdido_en + make_interval(secs => ganadas * minutos * 60) end
  where id = uid;
end; $$;

create or replace function public.registrar_actividad(uid uuid)
returns void language plpgsql security definer set search_path = public as $$
declare ultima date; hoy date := (now() at time zone 'America/Mexico_City')::date; -- el día cambia a medianoche de México
begin
  if auth.uid() is null or uid is distinct from auth.uid() then raise exception 'No autorizado'; end if;
  select ultima_actividad into ultima from public.profiles where id = uid;
  if ultima >= hoy then return;
  elsif ultima = hoy - 1 then
    update public.profiles set racha = racha + 1, ultima_actividad = hoy where id = uid;
  else
    update public.profiles set racha = 1, ultima_actividad = hoy where id = uid;
  end if;
end; $$;

-- El permiso venía de "public" (todo el mundo), por eso quitarlo solo a "anon" no servía.
revoke execute on function public.sumar_xp(uuid, integer), public.ajustar_corazones(uuid, integer),
  public.regenerar_corazones(uuid, integer), public.registrar_actividad(uuid), public.recuperar_corazon(uuid) from public, anon;
grant execute on function public.sumar_xp(uuid, integer), public.ajustar_corazones(uuid, integer),
  public.regenerar_corazones(uuid, integer), public.registrar_actividad(uuid), public.recuperar_corazon(uuid) to authenticated;

-- Del perfil, cada quien solo edita su nombre y su avatar (no XP, vidas ni racha).
revoke insert, update, delete, truncate on public.profiles from anon, authenticated;
grant update (nombre, avatar) on public.profiles to authenticated;

-- ── 2) PORTAFOLIO ──
create table if not exists public.portafolios (
  user_id uuid primary key references auth.users(id) on delete cascade,
  estado jsonb not null,
  updated_at timestamptz not null default now(),
  constraint portafolio_valido check (
    coalesce(jsonb_typeof(estado -> 'mov') = 'number', false) and pg_column_size(estado) < 20000
  )
);
alter table public.portafolios enable row level security;
revoke all on public.portafolios from anon, authenticated;
grant select, insert, update on public.portafolios to authenticated;

drop policy if exists "portafolios_select_own" on public.portafolios;
create policy "portafolios_select_own" on public.portafolios for select to authenticated using (auth.uid() = user_id);
drop policy if exists "portafolios_insert_own" on public.portafolios;
create policy "portafolios_insert_own" on public.portafolios for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "portafolios_update_own" on public.portafolios;
create policy "portafolios_update_own" on public.portafolios for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Con dos celulares, uno atrasado no puede borrar lo más nuevo.
create or replace function public.portafolio_mas_nuevo()
returns trigger language plpgsql set search_path = public as $$
begin
  if (new.estado ->> 'mov')::numeric < (old.estado ->> 'mov')::numeric then return old; end if;
  new.updated_at := now();
  return new;
end; $$;
drop trigger if exists trg_portafolio_mas_nuevo on public.portafolios;
create trigger trg_portafolio_mas_nuevo before update on public.portafolios
for each row execute procedure public.portafolio_mas_nuevo();

commit;

-- Comprobación: las tres columnas deben decir true.
select
  not has_function_privilege('anon', 'public.sumar_xp(uuid, integer)', 'execute') as puntos_cerrados,
  not has_column_privilege('authenticated', 'public.profiles', 'xp', 'update') as perfil_cerrado,
  to_regclass('public.portafolios') is not null as portafolio_listo;
