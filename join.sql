-- Run once in Supabase Dashboard -> SQL Editor.
-- Public visitors can ONLY insert. Nobody can read the list through the API;
-- view signups yourself in Dashboard -> Table Editor.
create table if not exists public.signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('waitlist','volunteer')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 5 and 254),
  phone text check (char_length(phone) <= 30),
  city text check (char_length(city) <= 80),
  blood_group text check (blood_group in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  message text check (char_length(message) <= 1000)
);
create unique index if not exists signups_email_kind on public.signups (lower(email), kind);
alter table public.signups enable row level security;
revoke all on public.signups from anon, authenticated;
grant insert on public.signups to anon;
create policy "public can join" on public.signups for insert to anon with check (true);
