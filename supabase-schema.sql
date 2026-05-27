create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  company_name text not null,
  niche text not null,
  city text,
  whatsapp text,
  tone text default 'Profissional e acolhedor',
  created_at timestamptz default now()
);

alter table clients enable row level security;

drop policy if exists "Users can view own clients" on clients;
create policy "Users can view own clients"
on clients for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own clients" on clients;
create policy "Users can insert own clients"
on clients for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update own clients" on clients;
create policy "Users can update own clients"
on clients for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create table if not exists brand_profiles (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade not null,
  logo_url text,
  main_photo_url text,
  default_cta text,
  music_style text default 'Leve e profissional',
  music_volume integer default 12,
  created_at timestamptz default now()
);

alter table brand_profiles enable row level security;

create table if not exists instagram_accounts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade not null,
  instagram_user_id text,
  facebook_page_id text,
  username text,
  access_token_encrypted text,
  token_expires_at timestamptz,
  status text default 'disconnected',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table instagram_accounts enable row level security;

create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade not null,
  title text,
  niche text,
  script text,
  cta text,
  caption text,
  music_style text,
  video_url text,
  status text default 'draft',
  created_at timestamptz default now()
);

alter table videos enable row level security;

create table if not exists publishing_jobs (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references videos(id) on delete cascade not null,
  instagram_account_id uuid references instagram_accounts(id) on delete cascade,
  platform text default 'instagram',
  status text default 'pending',
  scheduled_at timestamptz,
  published_at timestamptz,
  error_message text,
  created_at timestamptz default now()
);

alter table publishing_jobs enable row level security;
