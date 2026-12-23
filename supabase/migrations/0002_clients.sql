-- Phase 3: the clients the coach works with.
-- Run once in the Supabase SQL Editor, after 0001. It runs as one transaction: all of it or nothing.

begin;

create type public.client_status as enum ('intake', 'active', 'follow_up', 'completed');

-- A client record is separate from a login account, so the coach can add a client
-- before she has access to the personal area.
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 100),
  phone text not null check (char_length(phone) between 9 and 20),
  email text check (char_length(email) <= 254),
  birth_date date check (birth_date >= date '1900-01-01'),
  city text check (char_length(city) <= 100),
  status public.client_status not null default 'intake',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger clients_set_updated_at
before update on public.clients
for each row execute function private.set_updated_at();

-- Permissions: only the coach. Clients get no access here, not even to their own row,
-- until the personal area is built (phase 6).
-- There is deliberately no delete: a finished process is marked 'completed', so its history is kept.
alter table public.clients enable row level security;
revoke all on public.clients from anon, authenticated;
grant select on public.clients to authenticated;
grant insert (full_name, phone, email, birth_date, city, status) on public.clients to authenticated;
grant update (full_name, phone, email, birth_date, city, status) on public.clients to authenticated;

create policy "The coach reads all clients"
on public.clients for select to authenticated
using ((select private.is_coach()));

create policy "The coach adds clients"
on public.clients for insert to authenticated
with check ((select private.is_coach()));

create policy "The coach updates clients"
on public.clients for update to authenticated
using ((select private.is_coach()))
with check ((select private.is_coach()));

commit;
