-- MONIZA YACHT: run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.yachts (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique check (singleton = true),
  name text not null default 'MONIZA',
  tagline text not null default '',
  description text not null default '',
  capacity integer not null default 12,
  length text not null default '',
  cabins integer not null default 1,
  crew integer not null default 2,
  image_url text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  whatsapp text not null default '',
  phone text not null default '',
  email text not null default '',
  location text not null default 'Istanbul, Türkiye',
  updated_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  preferred_date date,
  guests integer not null default 1 check (guests > 0),
  occasion text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

insert into public.yachts (name, tagline, description, capacity, cabins, crew, location)
values ('MONIZA','A private world on the water','Discover Istanbul from the Bosphorus aboard MONIZA.',12,1,2,'Istanbul, Türkiye')
on conflict (singleton) do nothing;

alter table public.yachts enable row level security;
alter table public.reservations enable row level security;

-- Public can read the single yacht profile. Only authenticated admins can change it.
drop policy if exists "Public can view yacht" on public.yachts;
create policy "Public can view yacht" on public.yachts for select using (true);
drop policy if exists "Admins manage yacht" on public.yachts;
create policy "Admins manage yacht" on public.yachts for all to authenticated using (true) with check (true);

-- Visitors can submit enquiries. Only authenticated admins can read and update them.
drop policy if exists "Anyone can submit reservation" on public.reservations;
create policy "Anyone can submit reservation" on public.reservations for insert to anon, authenticated with check (true);
drop policy if exists "Admins read reservations" on public.reservations;
create policy "Admins read reservations" on public.reservations for select to authenticated using (true);
drop policy if exists "Admins update reservations" on public.reservations;
create policy "Admins update reservations" on public.reservations for update to authenticated using (true) with check (true);

-- Create admin users manually in Supabase Dashboard > Authentication > Users.
-- Do not enable public sign-up for this private company admin panel.
