-- Production PostgreSQL/Supabase schema. The current app uses data/households.json,
-- but these tables map directly to the TypeScript model when you move to Supabase.
create extension if not exists pgcrypto;

create type public.rsvp_status as enum ('pending', 'attending', 'declined');

create table public.households (
  id uuid primary key default gen_random_uuid(),
  household_name text not null,
  passcode varchar(12) not null unique check (passcode ~ '^WED-[A-Z0-9]{4}$'),
  total_seats integer not null check (total_seats > 0),
  rsvp_status public.rsvp_status not null default 'pending',
  checked_in boolean not null default false,
  checked_in_at timestamptz,
  phone text not null default '',
  email text not null default '',
  created_at timestamptz not null default now(),
  constraint checked_in_timestamp_consistency check ((checked_in = false and checked_in_at is null) or (checked_in = true and checked_in_at is not null))
);

create table public.guests (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id) on delete cascade,
  full_name text not null,
  is_child boolean not null default false,
  attending boolean not null default false,
  dietary_requirements text not null default '',
  plus_one_allowed boolean not null default false,
  plus_one_attending boolean not null default false,
  table_number text,
  seat_number text
);
create index guests_household_id_idx on public.guests(household_id);

-- Memory wall photos with moderation status
create type public.photo_status as enum ('pending', 'approved', 'rejected');

create table public.memory_photos (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  caption text not null default '',
  image_url text not null,
  status public.photo_status not null default 'pending',
  created_at timestamptz not null default now()
);
create index memory_photos_status_idx on public.memory_photos(status);

-- Atomic, double-entry-safe production check-in.
create or replace function public.check_in_household(input_passcode text)
returns public.households language plpgsql security definer as $$
declare changed public.households;
begin
  update public.households set checked_in = true, checked_in_at = now()
  where passcode = upper(trim(input_passcode)) and checked_in = false
  returning * into changed;
  if changed.id is null then raise exception 'Invalid or already checked-in passcode'; end if;
  return changed;
end; $$;