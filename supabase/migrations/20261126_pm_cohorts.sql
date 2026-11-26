-- LearnByte V2: Product Management 4-Week Cohort Schema
-- Supports YouTube Integration, Weekly Automated Unlocking, and Paystack Certification Payments

-- 1. COHORTS TABLE
create table if not exists public.cohorts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  instructor_id uuid references public.profiles(id) on delete set null,
  start_date timestamptz not null default now(),
  status text not null check (status in ('upcoming', 'active', 'completed')) default 'active',
  created_at timestamptz not null default now()
);

alter table public.cohorts enable row level security;

create policy "Cohorts are visible to everyone"
  on public.cohorts for select
  using (true);

create policy "Admins can manage cohorts"
  on public.cohorts for all
  to authenticated
  using (public.is_admin());

-- 2. COHORT WEEKS TABLE (With Automated & Manual Unlock Controls)
create table if not exists public.cohort_weeks (
  id uuid primary key default uuid_generate_v4(),
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  week_number int not null check (week_number between 1 and 4),
  title text not null,
  theme text not null,
  description text,
  unlock_date timestamptz not null,
  is_manually_unlocked boolean not null default false,
  assignment_prompt text,
  created_at timestamptz not null default now(),
  unique(cohort_id, week_number)
);

alter table public.cohort_weeks enable row level security;

create policy "Weeks are visible to authenticated students"
  on public.cohort_weeks for select
  to authenticated
  using (true);

create policy "Only admins can update week unlock status"
  on public.cohort_weeks for update
  to authenticated
  using (public.is_admin());

-- 3. COHORT LESSONS TABLE (YouTube Embedded Video Integration)
create table if not exists public.cohort_lessons (
  id uuid primary key default uuid_generate_v4(),
  week_id uuid not null references public.cohort_weeks(id) on delete cascade,
  position int not null default 0,
  title text not null,
  youtube_video_id text not null, -- YouTube Video ID (e.g. dQw4w9WgXcQ)
  youtube_channel_url text not null, -- Channel URL for subscriber traffic
  youtube_channel_name text not null,
  duration_minutes int not null default 25,
  summary text,
  resources jsonb default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.cohort_lessons enable row level security;

-- Function to check if a week is currently unlocked for students
create or replace function public.is_week_unlocked(target_week_id uuid)
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.cohort_weeks
    where id = target_week_id
    and (
      is_manually_unlocked = true 
      or unlock_date <= now()
      or public.is_admin()
    )
  );
$$;

create policy "Lessons visible if week is unlocked or user is admin"
  on public.cohort_lessons for select
  to authenticated
  using (public.is_week_unlocked(week_id));

-- 4. COHORT ENROLLMENTS (Free Basic Track vs Paid Certified Pro Track)
create table if not exists public.cohort_enrollments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  track text not null check (track in ('basic_free', 'certified_pro')) default 'basic_free',
  status text not null check (status in ('enrolled', 'active', 'graduated', 'dropped')) default 'enrolled',
  payment_reference text unique,
  paid_amount_kobo bigint default 0,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  unique(user_id, cohort_id)
);

alter table public.cohort_enrollments enable row level security;

create policy "Users see own enrollments; admins see all"
  on public.cohort_enrollments for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

create policy "Users can enroll themselves in free basic track"
  on public.cohort_enrollments for insert
  to authenticated
  with check (auth.uid() = user_id and track = 'basic_free');

-- 5. LESSON PROGRESS & VIDEO WATCH TRACKING
create table if not exists public.cohort_lesson_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.cohort_lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  watch_time_seconds int not null default 0,
  created_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

alter table public.cohort_lesson_progress enable row level security;

create policy "Users track own lesson progress; admins view for analytics"
  on public.cohort_lesson_progress for all
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

-- 6. CERTIFICATES TABLE
create table if not exists public.certificates (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  code text not null unique,
  issued_at timestamptz not null default now(),
  unique(user_id, cohort_id)
);

alter table public.certificates enable row level security;

create policy "Certificates are publicly verifiable"
  on public.certificates for select
  using (true);

