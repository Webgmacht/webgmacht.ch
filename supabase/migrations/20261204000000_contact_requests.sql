-- Kontaktanfragen aus dem Formular auf webgmacht.ch
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (
    char_length(email) <= 320
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  company text check (company is null or char_length(company) <= 200),
  package text check (package is null or package in ('starter', 'professional', 'premium')),
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'neu' check (status in ('neu', 'in_bearbeitung', 'erledigt')),
  source text not null default 'website' check (char_length(source) <= 50)
);

comment on table public.contact_requests is 'Offertanfragen aus dem Kontaktformular der Website.';

create index if not exists contact_requests_created_at_idx on public.contact_requests (created_at desc);
create index if not exists contact_requests_status_idx on public.contact_requests (status);

alter table public.contact_requests enable row level security;

-- Die Website darf nur neue Anfragen anlegen, aber nichts lesen, ändern oder löschen.
revoke all on public.contact_requests from anon, authenticated;
grant insert (name, email, company, package, message) on public.contact_requests to anon;

drop policy if exists "Website kann Anfragen erstellen" on public.contact_requests;
create policy "Website kann Anfragen erstellen"
  on public.contact_requests
  for insert
  to anon
  with check (status = 'neu' and source = 'website');
