create table if not exists inquiries (
  id text primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  location text not null,
  stay_type text not null,
  check_in date not null,
  check_out date not null,
  guest_count integer not null,
  notes text not null default '',
  referral_source text not null
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);

create table if not exists app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);

create table if not exists owner_sessions (
  token_hash text primary key,
  expires_at timestamptz not null
);
