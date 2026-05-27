# Supabase - Primeira configuração

Use o Supabase para guardar usuários, clientes, perfis de marca, contas do Instagram e vídeos gerados.

## Contas que você precisa criar

1. Criar conta em `https://supabase.com`.
2. Criar um novo projeto.
3. Copiar a URL do projeto.
4. Copiar a chave pública `anon`.
5. Guardar a chave `service_role` somente no backend.

## Tabelas iniciais

### clients

Guarda os clientes que compram o serviço ou que uma agência cadastra.

```sql
create table clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  company_name text not null,
  niche text not null,
  city text,
  whatsapp text,
  tone text default 'Profissional e acolhedor',
  created_at timestamptz default now()
);
```

### brand_profiles

Guarda dados de marca usados pela IA.

```sql
create table brand_profiles (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  logo_url text,
  main_photo_url text,
  default_cta text,
  music_style text default 'Leve e profissional',
  music_volume integer default 12,
  created_at timestamptz default now()
);
```

### instagram_accounts

Guarda a conexão com Instagram. Os tokens devem ser criptografados no backend.

```sql
create table instagram_accounts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  instagram_user_id text,
  facebook_page_id text,
  username text,
  access_token_encrypted text,
  token_expires_at timestamptz,
  status text default 'disconnected',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### videos

Guarda cada reel gerado.

```sql
create table videos (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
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
```

### publishing_jobs

Guarda tentativas de publicação no Instagram.

```sql
create table publishing_jobs (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references videos(id) on delete cascade,
  instagram_account_id uuid references instagram_accounts(id) on delete cascade,
  platform text default 'instagram',
  status text default 'pending',
  scheduled_at timestamptz,
  published_at timestamptz,
  error_message text,
  created_at timestamptz default now()
);
```

## Próxima etapa técnica

Criar um app Next.js e instalar o SDK do Supabase:

```bash
npx create-next-app@latest reels-automaticos
cd reels-automaticos
npm install @supabase/supabase-js
```

Depois disso, configurar as variáveis:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```
