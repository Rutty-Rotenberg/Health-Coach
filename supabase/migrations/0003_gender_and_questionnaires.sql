-- Phase 3: gender of the client, and the answers of the coach's forms.
-- Run once in the Supabase SQL Editor, after 0002. It runs as one transaction: all of it or nothing.

begin;

create type public.gender as enum ('female', 'male');

-- Empty for clients that were added before this file; the app asks for it on the next edit.
alter table public.clients add column gender public.gender;
grant insert (gender), update (gender) on public.clients to authenticated;

-- One row per client and form. The questions themselves are in the code
-- (src/features/questionnaires/forms), and "answers" maps a question id to its answer.
create table public.questionnaire_answers (
  client_id uuid not null references public.clients (id) on delete cascade,
  form text not null check (form in ('intake', 'blood_tests', 'diagnosis')),
  answers jsonb not null check (jsonb_typeof(answers) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (client_id, form)
);

create trigger questionnaire_answers_set_updated_at
before update on public.questionnaire_answers
for each row execute function private.set_updated_at();

-- Permissions: only the coach, permanently. Clients must never see these answers.
alter table public.questionnaire_answers enable row level security;
revoke all on public.questionnaire_answers from anon, authenticated;
grant select on public.questionnaire_answers to authenticated;
grant insert (client_id, form, answers) on public.questionnaire_answers to authenticated;
grant update (client_id, form, answers) on public.questionnaire_answers to authenticated;

create policy "The coach reads all answers"
on public.questionnaire_answers for select to authenticated
using ((select private.is_coach()));

create policy "The coach adds answers"
on public.questionnaire_answers for insert to authenticated
with check ((select private.is_coach()));

create policy "The coach updates answers"
on public.questionnaire_answers for update to authenticated
using ((select private.is_coach()))
with check ((select private.is_coach()));

commit;
