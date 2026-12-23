-- Phase 4: appointments and meeting documentation.
-- Run once in the Supabase SQL Editor, after 0003. It runs as one transaction: all of it or nothing.

begin;

create type public.appointment_type as enum ('in_person', 'zoom', 'phone');
create type public.appointment_status as enum ('scheduled', 'completed', 'cancelled', 'postponed');
create type public.appointment_purpose as enum (
  'intake', 'first_call', 'guidance', 'stage_two', 'stage_three', 'summary', 'short_call', 'other'
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  purpose public.appointment_purpose not null,
  type public.appointment_type not null,
  status public.appointment_status not null default 'scheduled',
  -- The date and time as they appear on the clock in Israel.
  date date not null,
  start_time time not null,
  duration_minutes smallint not null check (duration_minutes between 5 and 480),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint intake_is_in_person check (purpose <> 'intake' or type = 'in_person')
);

create index appointments_date_idx on public.appointments (date);
create index appointments_client_id_idx on public.appointments (client_id);

-- The part of the documentation that is meant for the client.
create table public.meeting_notes (
  appointment_id uuid primary key references public.appointments (id) on delete cascade,
  objective text not null default '',
  planned_topics text not null default '',
  activities text not null default '',
  summary text not null default '',
  follow_up_tasks text not null default '',
  -- The coach decides when the client may see it. Used from phase 6 on.
  is_shared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The coach's internal notes. A separate table, because RLS works on whole rows:
-- giving clients access to meeting_notes can never expose anything from here.
create table public.meeting_private_notes (
  appointment_id uuid primary key references public.appointments (id) on delete cascade,
  notes text not null default '',
  -- Answers to the guiding questions (src/features/meetings/guidingQuestions.ts).
  answers jsonb not null default '{}' check (jsonb_typeof(answers) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger appointments_set_updated_at
before update on public.appointments
for each row execute function private.set_updated_at();

create trigger meeting_notes_set_updated_at
before update on public.meeting_notes
for each row execute function private.set_updated_at();

create trigger meeting_private_notes_set_updated_at
before update on public.meeting_private_notes
for each row execute function private.set_updated_at();

-- Permissions: only the coach. Clients get access to their own appointments and shared
-- summaries in phase 6, and never to meeting_private_notes.
-- There is deliberately no delete: an appointment is cancelled, so the history is kept.
alter table public.appointments enable row level security;
alter table public.meeting_notes enable row level security;
alter table public.meeting_private_notes enable row level security;
revoke all on public.appointments, public.meeting_notes, public.meeting_private_notes
  from anon, authenticated;
grant select on public.appointments, public.meeting_notes, public.meeting_private_notes
  to authenticated;

grant
  insert (client_id, purpose, type, status, date, start_time, duration_minutes),
  update (client_id, purpose, type, status, date, start_time, duration_minutes)
  on public.appointments to authenticated;
grant
  insert (appointment_id, objective, planned_topics, activities, summary, follow_up_tasks, is_shared),
  update (appointment_id, objective, planned_topics, activities, summary, follow_up_tasks, is_shared)
  on public.meeting_notes to authenticated;
grant
  insert (appointment_id, notes, answers),
  update (appointment_id, notes, answers)
  on public.meeting_private_notes to authenticated;

create policy "The coach reads all appointments"
on public.appointments for select to authenticated using ((select private.is_coach()));
create policy "The coach adds appointments"
on public.appointments for insert to authenticated with check ((select private.is_coach()));
create policy "The coach updates appointments"
on public.appointments for update to authenticated
using ((select private.is_coach())) with check ((select private.is_coach()));

create policy "The coach reads all meeting notes"
on public.meeting_notes for select to authenticated using ((select private.is_coach()));
create policy "The coach adds meeting notes"
on public.meeting_notes for insert to authenticated with check ((select private.is_coach()));
create policy "The coach updates meeting notes"
on public.meeting_notes for update to authenticated
using ((select private.is_coach())) with check ((select private.is_coach()));

create policy "The coach reads private notes"
on public.meeting_private_notes for select to authenticated using ((select private.is_coach()));
create policy "The coach adds private notes"
on public.meeting_private_notes for insert to authenticated with check ((select private.is_coach()));
create policy "The coach updates private notes"
on public.meeting_private_notes for update to authenticated
using ((select private.is_coach())) with check ((select private.is_coach()));

commit;
