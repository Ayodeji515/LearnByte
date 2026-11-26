-- LearnByte V2: Initial Database Schema with Row Level Security (RLS)
-- Per PRD specifications (Pages 4-5)

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student', 'instructor', 'admin')) default 'student',
  full_name text not null,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Public fields visible to signed-in users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update own profile (excluding role)"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id and 
    role = (select role from public.profiles where id = auth.uid())
  );

-- Helper functions for role checks
create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_instructor()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('instructor', 'admin')
  );
$$;

-- 2. INSTRUCTOR APPLICATIONS
create table if not exists public.instructor_applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null check (status in ('pending', 'approved', 'rejected')) default 'pending',
  statement text not null,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id)
);

alter table public.instructor_applications enable row level security;

create policy "Applicant and admins can view applications"
  on public.instructor_applications for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

create policy "Users can submit own application"
  on public.instructor_applications for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Only admins can update application status"
  on public.instructor_applications for update
  to authenticated
  using (public.is_admin());

-- 3. COURSES
create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  instructor_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  slug text not null unique,
  description text,
  price_kobo bigint not null default 0, -- Stored in kobo, currency NGN
  status text not null check (status in ('draft', 'published')) default 'draft',
  thumbnail_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Published courses are visible to everyone"
  on public.courses for select
  using (status = 'published' or auth.uid() = instructor_id or public.is_admin());

create policy "Instructors can create courses"
  on public.courses for insert
  to authenticated
  with check (auth.uid() = instructor_id and public.is_instructor());

create policy "Instructors can update own courses"
  on public.courses for update
  to authenticated
  using (auth.uid() = instructor_id or public.is_admin());

-- 4. MODULES & LESSONS
create table if not exists public.modules (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.modules enable row level security;

create policy "Modules visible if course is visible"
  on public.modules for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = modules.course_id and (
        c.status = 'published' or c.instructor_id = auth.uid() or public.is_admin()
      )
    )
  );

create table if not exists public.lessons (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  position int not null default 0,
  video_url text, -- linked/streamed, never stored in Supabase
  body text,
  is_preview boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.lessons enable row level security;

-- 5. ENROLLMENTS
create table if not exists public.enrollments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null check (status in ('active', 'completed', 'revoked')) default 'active',
  paid_at timestamptz not null default now(),
  unique(user_id, course_id)
);

alter table public.enrollments enable row level security;

create policy "Users see own enrollments, instructors see students, admins see all"
  on public.enrollments for select
  to authenticated
  using (
    auth.uid() = user_id or
    exists (select 1 from public.courses where id = enrollments.course_id and instructor_id = auth.uid()) or
    public.is_admin()
  );

-- Lesson access policy
create policy "Lessons accessible by enrolled students, previews, or owners"
  on public.lessons for select
  using (
    is_preview = true or
    exists (select 1 from public.enrollments where course_id = lessons.course_id and user_id = auth.uid()) or
    exists (select 1 from public.courses where id = lessons.course_id and instructor_id = auth.uid()) or
    public.is_admin()
  );

-- 6. LESSON PROGRESS
create table if not exists public.lesson_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

create policy "Users manage own lesson progress"
  on public.lesson_progress for all
  to authenticated
  using (auth.uid() = user_id);

-- 7. CERTIFICATES
create table if not exists public.certificates (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  code text not null unique,
  issued_at timestamptz not null default now()
);

alter table public.certificates enable row level security;

create policy "Certificates are publicly verifiable by code"
  on public.certificates for select
  using (true);

-- 8. PAYMENTS (Paystack)
create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  reference text not null unique,
  amount_kobo bigint not null,
  status text not null check (status in ('pending', 'success', 'failed')) default 'pending',
  raw_event jsonb,
  created_at timestamptz not null default now()
);

alter table public.payments enable row level security;

create policy "Users see own payments, admins see all"
  on public.payments for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

-- 9. COMMUNITY: POSTS & REPLIES
create table if not exists public.posts (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  topic text not null,
  body text not null,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

create policy "Signed-in users can view posts"
  on public.posts for select
  to authenticated
  using (true);

create policy "Signed-in users can create posts"
  on public.posts for insert
  to authenticated
  with check (auth.uid() = author_id);

create table if not exists public.replies (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.replies enable row level security;

create policy "Signed-in users can view and add replies"
  on public.replies for all
  to authenticated
  using (true)
  with check (auth.uid() = author_id);

-- 10. COMMUNITY: EVENTS & RSVPS
create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  location text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;

create policy "Events are public"
  on public.events for select
  using (true);

create table if not exists public.event_rsvps (
  id uuid primary key default uuid_generate_v4(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(event_id, user_id)
);

alter table public.event_rsvps enable row level security;

create policy "Users view and manage own RSVPs"
  on public.event_rsvps for all
  to authenticated
  using (auth.uid() = user_id);

-- 11. LABS: PROJECTS & APPLICATIONS
create table if not exists public.lab_projects (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  repository_url text,
  live_url text,
  status text not null check (status in ('recruiting', 'in_progress', 'completed')) default 'recruiting',
  created_at timestamptz not null default now()
);

alter table public.lab_projects enable row level security;

create policy "Lab projects are public"
  on public.lab_projects for select
  using (true);

create table if not exists public.lab_applications (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.lab_projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null check (status in ('pending', 'accepted', 'rejected')) default 'pending',
  role_applied text not null,
  created_at timestamptz not null default now(),
  unique(project_id, user_id)
);

alter table public.lab_applications enable row level security;

create policy "Project owners and applicants can view applications"
  on public.lab_applications for select
  to authenticated
  using (
    auth.uid() = user_id or
    exists (select 1 from public.lab_projects where id = lab_applications.project_id and owner_id = auth.uid())
  );

-- 12. CAREERS: JOBS & APPLICATIONS
create table if not exists public.jobs (
  id uuid primary key default uuid_generate_v4(),
  employer text not null,
  title text not null,
  location text not null,
  type text not null default 'Full-time',
  salary_range text,
  description text not null,
  status text not null check (status in ('pending_review', 'approved', 'closed')) default 'approved',
  created_at timestamptz not null default now()
);

alter table public.jobs enable row level security;

create policy "Approved jobs are public"
  on public.jobs for select
  using (status = 'approved' or public.is_admin());

create table if not exists public.job_applications (
  id uuid primary key default uuid_generate_v4(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  resume_url text,
  cover_letter text,
  status text not null check (status in ('submitted', 'reviewing', 'interview', 'rejected', 'hired')) default 'submitted',
  created_at timestamptz not null default now(),
  unique(job_id, user_id)
);

alter table public.job_applications enable row level security;

create policy "Users see own job applications; admins see all"
  on public.job_applications for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

