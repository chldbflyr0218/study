create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.grade_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  curriculum_version text not null default '2022_REVISED',
  grade_scale text not null default 'FIVE_LEVEL',
  school_grades jsonb not null,
  mock_exam_grades jsonb not null,
  elective_subjects jsonb not null default '[]'::jsonb,
  target_grades jsonb not null default '{}'::jsonb,
  weaknesses jsonb not null default '{}'::jsonb,
  interest_track text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analysis_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_university text not null,
  target_department text not null,
  chance text not null,
  probability integer not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.study_coaching_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  grade_profile_id uuid references public.grade_profiles(id) on delete set null,
  result jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  author text not null,
  title text not null,
  content text not null,
  category text not null,
  resource_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author text not null,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.community_attachments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  file_url text,
  resource_url text,
  label text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.grade_profiles enable row level security;
alter table public.analysis_results enable row level security;
alter table public.study_coaching_results enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_attachments enable row level security;

create policy "profiles are readable by owner"
on public.profiles for select
using (auth.uid() = id);

create policy "profiles are insertable by owner"
on public.profiles for insert
with check (auth.uid() = id);

create policy "grade profiles are manageable by owner"
on public.grade_profiles for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "analysis results are manageable by owner"
on public.analysis_results for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "study coaching results are manageable by owner"
on public.study_coaching_results for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "community posts are readable by everyone"
on public.community_posts for select
using (true);

create policy "community posts are insertable by signed in users"
on public.community_posts for insert
with check (auth.uid() = user_id);

create policy "community posts are editable by owner"
on public.community_posts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "community comments are readable by everyone"
on public.community_comments for select
using (true);

create policy "community comments are insertable by signed in users"
on public.community_comments for insert
with check (auth.uid() = user_id);

create policy "community attachments are readable by everyone"
on public.community_attachments for select
using (true);

create policy "community attachments are insertable by signed in users"
on public.community_attachments for insert
with check (true);
