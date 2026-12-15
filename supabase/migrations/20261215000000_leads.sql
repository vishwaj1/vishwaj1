-- Leads from the /hi business landing page ("What's slowing your business down?").
-- Private: anon can insert only. Nobody can read leads with the anon key.
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  problem    text not null check (char_length(problem) between 1 and 1000),
  first_name text check (char_length(first_name) <= 60),
  contact    text not null check (char_length(contact) between 3 and 120),
  source     text check (char_length(source) <= 40),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant insert (problem, first_name, contact, source) on public.leads to anon;

drop policy if exists leads_anon_insert on public.leads;
create policy leads_anon_insert on public.leads for insert to anon with check (true);
