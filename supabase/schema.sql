create table if not exists public.attempts (
  id uuid primary key,
  mission_id text not null,
  turns jsonb not null default '[]',
  goals_met jsonb not null default '[]',
  status text not null default 'playing' check (status in ('playing', 'finished')),
  stars int check (stars between 0 and 3),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only the server (secret key) can read or write.
alter table public.attempts enable row level security;
