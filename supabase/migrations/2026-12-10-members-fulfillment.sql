-- StepChicken: members + monthly fulfillment reservations
-- Run once in Supabase SQL Editor (project motcbzierihxpadltctp)

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  tier_id text,
  tier_name text,
  zip text,
  address text,
  city text,
  initial_fulfillment text,
  frequency text,
  stripe_customer_id text,
  stripe_payment_method_id text,
  card_saved_consent boolean not null default false,
  birds_remaining int not null default 12,
  created_at timestamptz not null default now()
);

create table if not exists public.monthly_fulfillments (
  id uuid primary key default gen_random_uuid(),
  member_email text not null references public.members(email),
  month text not null,               -- YYYY-MM
  window_id text not null,              -- 'A' (1-7) or 'B' (15-21)
  method text not null,              -- cold_chain_48h | farm_pickup | restaurant_dine_in
  status text not null default 'reserved',  -- reserved | charged | charge_failed | completed | cancelled
  fee_cents int not null default 0,
  stripe_payment_intent_id text,
  created_at timestamptz not null default now(),
  unique (member_email, month)
);

alter table public.members enable row level security;
alter table public.monthly_fulfillments enable row level security;
-- No public policies: all access goes through server routes using the service role key.
