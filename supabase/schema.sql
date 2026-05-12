-- ============================================================
-- AquinTutor.ai — Virtual University Schema (Phase 1)
-- Run this entire file in Supabase SQL Editor.
-- ============================================================

-- Extensions
create extension if not exists "pgcrypto";

-- ============================================================
-- IDENTITY & ROLES
-- ============================================================

create type user_role as enum ('student', 'faculty', 'admin');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role user_role not null default 'student',
  country text,
  date_of_birth date,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- ACADEMIC STRUCTURE: schools → departments → courses → modules → lessons
-- ============================================================

create table schools (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,             -- e.g. "School of Engineering"
  tagline text,
  description text,
  hero_image_url text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table departments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  slug text not null,
  name text not null,             -- e.g. "Computer Science"
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  unique(school_id, slug)
);

create type course_level as enum ('foundation', 'undergraduate', 'graduate', 'professional');
create type course_status as enum ('draft', 'published', 'archived');
create type pricing_model as enum ('free', 'freemium', 'paid', 'subscription');

create table courses (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references departments(id) on delete restrict,
  slug text not null unique,
  code text not null unique,       -- e.g. "CS-101"
  title text not null,
  subtitle text,
  description text,
  level course_level not null default 'undergraduate',
  credit_hours numeric(4,1) not null default 3.0,
  duration_weeks int not null default 12,
  hours_per_week int not null default 6,
  status course_status not null default 'draft',
  pricing_model pricing_model not null default 'free',
  price_usd numeric(10,2) default 0,
  cover_image_url text,
  learning_outcomes jsonb,         -- array of strings
  prerequisites jsonb,             -- array of course_ids or text
  syllabus_url text,
  tutor_system_prompt text,        -- per-course Claude system prompt
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  title text not null,
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create type lesson_kind as enum ('reading', 'video', 'interactive', 'lab', 'discussion');

create table lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references modules(id) on delete cascade,
  kind lesson_kind not null default 'reading',
  title text not null,
  content_md text,                 -- markdown body
  video_url text,
  estimated_minutes int default 15,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ENROLLMENT & PROGRESS
-- ============================================================

create type enrollment_status as enum ('active', 'completed', 'withdrawn', 'failed');

create table enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id) on delete cascade,
  course_id uuid not null references courses(id) on delete restrict,
  status enrollment_status not null default 'active',
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  final_grade numeric(5,2),
  unique(student_id, course_id)
);

create table lesson_progress (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references enrollments(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  completed_at timestamptz,
  time_spent_seconds int default 0,
  unique(enrollment_id, lesson_id)
);

-- ============================================================
-- ASSESSMENTS: quizzes, assignments, exams
-- ============================================================

create type assessment_kind as enum ('quiz', 'assignment', 'midterm', 'final', 'project');
create type question_kind as enum ('mcq', 'short_answer', 'essay', 'code');

create table assessments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  module_id uuid references modules(id) on delete set null,
  kind assessment_kind not null,
  title text not null,
  description text,
  weight_percent numeric(5,2) not null default 10,
  passing_score numeric(5,2) not null default 60,
  time_limit_minutes int,
  proctored boolean not null default false,
  available_from timestamptz,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references assessments(id) on delete cascade,
  kind question_kind not null,
  prompt text not null,
  options jsonb,                   -- for MCQ
  correct_answer text,             -- for auto-grading
  rubric jsonb,                    -- for AI grading
  points numeric(6,2) not null default 1,
  display_order int not null default 0
);

create table submissions (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references enrollments(id) on delete cascade,
  assessment_id uuid not null references assessments(id) on delete cascade,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  score numeric(6,2),
  ai_feedback text,
  proctor_log jsonb,
  unique(enrollment_id, assessment_id)
);

create table answers (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  question_id uuid not null references questions(id) on delete cascade,
  response text,
  is_correct boolean,
  points_awarded numeric(6,2),
  ai_critique text,
  unique(submission_id, question_id)
);

-- ============================================================
-- AI TUTOR CONVERSATIONS (per student per course)
-- ============================================================

create table tutor_conversations (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references enrollments(id) on delete cascade,
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tutor_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references tutor_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- CREDENTIALS
-- ============================================================

create type credential_kind as enum ('certificate', 'badge', 'diploma', 'degree');

create table credentials (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id) on delete cascade,
  course_id uuid references courses(id) on delete set null,
  kind credential_kind not null,
  title text not null,
  description text,
  issued_at timestamptz not null default now(),
  verification_code text not null unique default encode(gen_random_bytes(12), 'hex'),
  certificate_url text
);

-- ============================================================
-- PROSPECTS (email capture before signup)
-- ============================================================

create table prospects (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  interested_in text,
  source text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_departments_school on departments(school_id);
create index idx_courses_department on courses(department_id);
create index idx_courses_status on courses(status);
create index idx_modules_course on modules(course_id);
create index idx_lessons_module on lessons(module_id);
create index idx_enrollments_student on enrollments(student_id);
create index idx_enrollments_course on enrollments(course_id);
create index idx_lesson_progress_enrollment on lesson_progress(enrollment_id);
create index idx_submissions_enrollment on submissions(enrollment_id);
create index idx_tutor_messages_conversation on tutor_messages(conversation_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table profiles enable row level security;
alter table enrollments enable row level security;
alter table lesson_progress enable row level security;
alter table submissions enable row level security;
alter table answers enable row level security;
alter table tutor_conversations enable row level security;
alter table tutor_messages enable row level security;
alter table credentials enable row level security;
alter table prospects enable row level security;

-- Public catalog tables (read-only to all)
alter table schools enable row level security;
alter table departments enable row level security;
alter table courses enable row level security;
alter table modules enable row level security;
alter table lessons enable row level security;
alter table assessments enable row level security;
alter table questions enable row level security;

create policy "public read schools" on schools for select using (true);
create policy "public read departments" on departments for select using (true);
create policy "public read published courses" on courses for select using (status = 'published' or auth.role() = 'authenticated');
create policy "public read modules" on modules for select using (true);
create policy "public read lessons" on lessons for select using (true);
create policy "public read assessments" on assessments for select using (true);
create policy "public read questions" on questions for select using (auth.role() = 'authenticated');

-- Profile policies
create policy "users read own profile" on profiles for select using (auth.uid() = id);
create policy "users update own profile" on profiles for update using (auth.uid() = id);
create policy "users insert own profile" on profiles for insert with check (auth.uid() = id);

-- Enrollment policies
create policy "students read own enrollments" on enrollments for select using (auth.uid() = student_id);
create policy "students create own enrollments" on enrollments for insert with check (auth.uid() = student_id);

create policy "students read own progress" on lesson_progress for select
  using (exists (select 1 from enrollments e where e.id = enrollment_id and e.student_id = auth.uid()));
create policy "students write own progress" on lesson_progress for all
  using (exists (select 1 from enrollments e where e.id = enrollment_id and e.student_id = auth.uid()));

create policy "students read own submissions" on submissions for select
  using (exists (select 1 from enrollments e where e.id = enrollment_id and e.student_id = auth.uid()));
create policy "students write own submissions" on submissions for all
  using (exists (select 1 from enrollments e where e.id = enrollment_id and e.student_id = auth.uid()));

create policy "students read own answers" on answers for select
  using (exists (select 1 from submissions s join enrollments e on e.id = s.enrollment_id where s.id = submission_id and e.student_id = auth.uid()));
create policy "students write own answers" on answers for all
  using (exists (select 1 from submissions s join enrollments e on e.id = s.enrollment_id where s.id = submission_id and e.student_id = auth.uid()));

create policy "students read own conversations" on tutor_conversations for all
  using (exists (select 1 from enrollments e where e.id = enrollment_id and e.student_id = auth.uid()));
create policy "students rw own messages" on tutor_messages for all
  using (exists (select 1 from tutor_conversations c join enrollments e on e.id = c.enrollment_id where c.id = conversation_id and e.student_id = auth.uid()));

create policy "students read own credentials" on credentials for select using (auth.uid() = student_id);

create policy "anyone inserts prospects" on prospects for insert with check (true);

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
