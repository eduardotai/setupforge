-- ============================================================
-- SetupForge — Schema do Supabase (Postgres)
-- Cole este arquivo inteiro no SQL Editor do Supabase e execute.
-- ============================================================

-- ------------------------------------------------------------
-- Enums
-- ------------------------------------------------------------
create type public.pilot_level as enum ('iniciante', 'intermediario', 'avancado');

create type public.subscription_status as enum (
  'trialing', 'active', 'past_due', 'canceled', 'incomplete'
);

-- ------------------------------------------------------------
-- profiles — espelho público de auth.users
-- ------------------------------------------------------------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text unique not null check (char_length(username) between 3 and 24),
  full_name   text,
  avatar_url  text,
  wheel       text,                                  -- ex: "Cammus C5", "Logitech G29"
  level       public.pilot_level not null default 'intermediario',
  is_premium  boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ------------------------------------------------------------
-- setups — o coração do app
-- ------------------------------------------------------------
create table public.setups (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  car         text not null,
  track       text not null,
  wheel       text,                                  -- hardware usado na volta
  level       public.pilot_level not null default 'intermediario',
  lap_time    text,                                  -- ex: "1:31.847"
  description text,
  setup_data  jsonb,                                 -- ajustes (asa, pressão, etc.)
  is_public   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index setups_car_idx        on public.setups (car);
create index setups_track_idx      on public.setups (track);
create index setups_user_id_idx    on public.setups (user_id);
create index setups_created_at_idx on public.setups (created_at desc);

-- ------------------------------------------------------------
-- ratings — upvote (+1) / downvote (-1), um voto por piloto
-- ------------------------------------------------------------
create table public.ratings (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles (id) on delete cascade,
  setup_id   uuid not null references public.setups (id) on delete cascade,
  value      smallint not null check (value in (-1, 1)),
  created_at timestamptz not null default now(),
  unique (user_id, setup_id)
);

create index ratings_setup_id_idx on public.ratings (setup_id);

-- ------------------------------------------------------------
-- comments
-- ------------------------------------------------------------
create table public.comments (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles (id) on delete cascade,
  setup_id   uuid not null references public.setups (id) on delete cascade,
  content    text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index comments_setup_id_idx on public.comments (setup_id);

-- ------------------------------------------------------------
-- subscriptions — estado da assinatura Stripe (escrito só pelo
-- webhook com service role; usuário apenas lê a própria linha)
-- ------------------------------------------------------------
create table public.subscriptions (
  id                     uuid primary key default gen_random_uuid(),
  user_id                uuid unique not null references public.profiles (id) on delete cascade,
  stripe_customer_id     text unique not null,
  stripe_subscription_id text unique,
  status                 public.subscription_status not null default 'incomplete',
  price_id               text,
  current_period_end     timestamptz,
  cancel_at_period_end   boolean not null default false,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

-- ------------------------------------------------------------
-- View agregada: score e contagens por setup
-- ------------------------------------------------------------
create view public.setup_stats
with (security_invoker = true) as
select
  s.id as setup_id,
  coalesce(sum(r.value), 0)::int            as score,
  count(*) filter (where r.value = 1)::int  as upvotes,
  count(*) filter (where r.value = -1)::int as downvotes,
  (select count(*)::int from public.comments c where c.setup_id = s.id) as comments_count
from public.setups s
left join public.ratings r on r.setup_id = s.id
group by s.id;

-- ------------------------------------------------------------
-- Trigger: cria o profile automaticamente no signup
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  base_username text;
begin
  base_username := coalesce(
    new.raw_user_meta_data ->> 'username',
    split_part(new.email, '@', 1)
  );

  -- evita colisão de username (ex.: dois "joao@..." diferentes)
  if exists (select 1 from public.profiles p where p.username = base_username) then
    base_username := base_username || '-' || substr(new.id::text, 1, 4);
  end if;

  insert into public.profiles (id, username, full_name, avatar_url)
  values (
    new.id,
    base_username,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- Trigger: mantém updated_at em dia
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger setups_updated_at before update on public.setups
  for each row execute function public.set_updated_at();

create trigger subscriptions_updated_at before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------
alter table public.profiles      enable row level security;
alter table public.setups        enable row level security;
alter table public.ratings       enable row level security;
alter table public.comments      enable row level security;
alter table public.subscriptions enable row level security;

-- profiles: todo mundo vê, dono edita
create policy "profiles_select_all"
  on public.profiles for select using (true);

create policy "profiles_update_own"
  on public.profiles for update using (auth.uid() = id);

-- setups: públicos visíveis pra todos; privados só pro dono
create policy "setups_select_public_or_own"
  on public.setups for select
  using (is_public or auth.uid() = user_id);

create policy "setups_insert_own"
  on public.setups for insert
  with check (auth.uid() = user_id);

create policy "setups_update_own"
  on public.setups for update using (auth.uid() = user_id);

create policy "setups_delete_own"
  on public.setups for delete using (auth.uid() = user_id);

-- ratings: visíveis pra todos (contagem), um voto por usuário
create policy "ratings_select_all"
  on public.ratings for select using (true);

create policy "ratings_insert_own"
  on public.ratings for insert
  with check (auth.uid() = user_id);

create policy "ratings_update_own"
  on public.ratings for update using (auth.uid() = user_id);

create policy "ratings_delete_own"
  on public.ratings for delete using (auth.uid() = user_id);

-- comments: visíveis pra todos; autenticado comenta; dono edita/apaga
create policy "comments_select_all"
  on public.comments for select using (true);

create policy "comments_insert_own"
  on public.comments for insert
  with check (auth.uid() = user_id);

create policy "comments_update_own"
  on public.comments for update using (auth.uid() = user_id);

create policy "comments_delete_own"
  on public.comments for delete using (auth.uid() = user_id);

-- subscriptions: usuário só lê a própria; escrita é via service role (webhook)
create policy "subscriptions_select_own"
  on public.subscriptions for select using (auth.uid() = user_id);
