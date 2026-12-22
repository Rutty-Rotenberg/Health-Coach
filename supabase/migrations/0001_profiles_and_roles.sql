-- Phase 2: user roles and the base of the permission system.
-- Run once in the Supabase SQL Editor. It runs as one transaction: all of it or nothing.

begin;

create type public.user_role as enum ('coach', 'client');

-- One row per login account. Passwords are kept only by Supabase Auth, never here.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'client',
  full_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helper functions live in a schema that is not exposed through the API.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- "security definer" lets the function read profiles without triggering the policy
-- that calls it, which would otherwise be an endless loop.
create function private.is_coach()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'coach'
  );
$$;
revoke all on function private.is_coach() from public;
grant execute on function private.is_coach() to authenticated;

create function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

-- Every new account gets a profile. The role is always 'client': it is never read from
-- data sent by the browser, so nobody can sign up as a coach.
create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

-- Accounts that were created before this file was run.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

-- Permissions: signed-in users can only read, and RLS decides which rows.
-- There is deliberately no insert/update/delete for them, so a role cannot be changed
-- from the browser.
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

create policy "Users read their own profile, the coach reads all"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select private.is_coach()));

commit;
