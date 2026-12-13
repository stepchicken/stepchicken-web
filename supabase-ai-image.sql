-- 免费 AI 生图：额度与成本记账表
-- 在 Supabase 后台 → SQL Editor 里粘贴整段运行一次即可。
-- RLS 开启且不建 policy = 只有服务端 service key 能读写，浏览器端碰不到。

create table if not exists public.ai_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  gen_date date not null,               -- 洛杉矶时区的日期，用于每日额度
  prompt text,
  aspect text,
  category text,
  image_url text,
  provider text,
  model text,
  cost_usd numeric(10, 4) not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists ai_generations_user_date_idx
  on public.ai_generations (user_id, gen_date);

create index if not exists ai_generations_created_idx
  on public.ai_generations (created_at);

alter table public.ai_generations enable row level security;
