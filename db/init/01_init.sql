-- enable gen_random_uuid()
create extension if not exists pgcrypto;

create table if not exists public.athletes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sport text not null,
  created_at timestamptz not null default now()
);
