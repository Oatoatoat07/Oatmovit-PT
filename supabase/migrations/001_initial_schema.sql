-- ============================================
-- Oatmovit PT Platform — Database Schema
-- Run this entire file in Supabase SQL Editor
-- ============================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================
-- ENUM TYPES
-- ============================================

create type user_role as enum ('trainer', 'client');
create type client_status as enum ('lead', 'onboarding', 'active', 'paused', 'expired');
create type program_status as enum ('draft', 'active', 'completed', 'archived');
create type payment_status as enum ('pending', 'paid', 'failed', 'refunded');
create type experience_level as enum ('beginner', 'intermediate', 'advanced');
create type goal_type as enum ('fat_loss', 'muscle_gain', 'general_fitness', 'strength', 'endurance', 'body_recomp');
create type muscle_group as enum (
  'chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms',
  'quads', 'hamstrings', 'glutes', 'calves', 'core', 'full_body', 'cardio'
);
create type equipment_type as enum (
  'barbell', 'dumbbell', 'cable', 'machine', 'bodyweight',
  'kettlebell', 'resistance_band', 'smith_machine', 'trx', 'cardio_machine', 'other'
);
create type difficulty_level as enum ('beginner', 'intermediate', 'advanced');
create type checkin_energy as enum ('very_low', 'low', 'moderate', 'high', 'very_high');
create type checkin_sleep as enum ('poor', 'fair', 'good', 'great');

-- ============================================
-- USERS & PROFILES
-- ============================================

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'client',
  full_name text not null,
  display_name text,
  avatar_url text,
  phone text,
  line_id text,
  language text default 'th',
  timezone text default 'Asia/Bangkok',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.client_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  trainer_id uuid references public.profiles(id),
  status client_status default 'lead',
  current_package_id uuid,
  package_start_date date,
  package_end_date date,
  height_cm numeric(5,1),
  weight_kg numeric(5,1),
  body_fat_percent numeric(4,1),
  age integer,
  gender text,
  primary_goal goal_type,
  secondary_goal goal_type,
  experience experience_level default 'beginner',
  training_days_per_week integer default 3 check (training_days_per_week between 1 and 7),
  session_duration_minutes integer default 60,
  available_equipment equipment_type[] default '{bodyweight}',
  occupation text,
  daily_activity_level text,
  sleep_hours_avg numeric(3,1),
  stress_level text,
  injuries text,
  medical_conditions text,
  medications text,
  onboarding_completed boolean default false,
  onboarding_completed_at timestamptz,
  trainer_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- PACKAGES & PAYMENTS
-- ============================================

create table public.packages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  name_th text,
  description text,
  description_th text,
  duration_weeks integer not null,
  price_thb numeric(10,2) not null,
  price_usd numeric(10,2),
  features text[],
  is_active boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table public.payments (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id),
  package_id uuid not null references public.packages(id),
  amount numeric(10,2) not null,
  currency text default 'thb',
  status payment_status default 'pending',
  gateway text default 'omise',
  gateway_session_id text,
  gateway_charge_id text,
  paid_at timestamptz,
  created_at timestamptz default now()
);

-- ============================================
-- EXERCISE LIBRARY
-- ============================================

create table public.exercises (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  name_th text,
  description text,
  description_th text,
  primary_muscle muscle_group not null,
  secondary_muscles muscle_group[] default '{}',
  equipment equipment_type not null default 'bodyweight',
  difficulty difficulty_level default 'beginner',
  video_url text,
  thumbnail_url text,
  instructions text,
  instructions_th text,
  tips text,
  is_compound boolean default false,
  is_custom boolean default false,
  created_by uuid references public.profiles(id),
  tags text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_exercises_name on exercises using gin(to_tsvector('english', name));
create index idx_exercises_muscle on exercises(primary_muscle);
create index idx_exercises_equipment on exercises(equipment);

-- ============================================
-- PROGRAMS & WORKOUTS
-- ============================================

create table public.programs (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  trainer_id uuid not null references public.profiles(id),
  name text not null,
  description text,
  status program_status default 'draft',
  duration_weeks integer not null default 4,
  days_per_week integer not null default 3,
  start_date date,
  end_date date,
  is_ai_generated boolean default false,
  ai_generation_prompt text,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.program_workouts (
  id uuid primary key default uuid_generate_v4(),
  program_id uuid not null references public.programs(id) on delete cascade,
  name text not null,
  name_th text,
  day_of_week integer,
  week_number integer default 1,
  sort_order integer default 0,
  estimated_duration_minutes integer default 60,
  warmup_notes text,
  cooldown_notes text,
  notes text,
  created_at timestamptz default now()
);

create table public.workout_exercises (
  id uuid primary key default uuid_generate_v4(),
  workout_id uuid not null references public.program_workouts(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  sort_order integer not null default 0,
  sets integer not null default 3,
  reps_min integer,
  reps_max integer,
  reps_target text,
  weight_prescription text,
  rest_seconds integer default 90,
  tempo text,
  rpe_target numeric(3,1),
  superset_group text,
  circuit_group text,
  notes text,
  notes_th text,
  created_at timestamptz default now()
);

-- ============================================
-- WORKOUT LOGS
-- ============================================

create table public.workout_sessions (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  workout_id uuid references public.program_workouts(id),
  program_id uuid references public.programs(id),
  started_at timestamptz default now(),
  completed_at timestamptz,
  duration_minutes integer,
  overall_feeling text,
  overall_rpe numeric(3,1),
  notes text,
  is_completed boolean default false,
  created_at timestamptz default now()
);

create table public.set_logs (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  workout_exercise_id uuid not null references public.workout_exercises(id),
  set_number integer not null,
  reps_completed integer,
  weight_kg numeric(6,1),
  rpe_actual numeric(3,1),
  is_completed boolean default true,
  is_warmup boolean default false,
  notes text,
  created_at timestamptz default now()
);

create index idx_sessions_client on workout_sessions(client_id);
create index idx_sessions_date on workout_sessions(started_at desc);
create index idx_set_logs_session on set_logs(session_id);

-- ============================================
-- WEEKLY CHECK-INS
-- ============================================

create table public.checkins (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  weight_kg numeric(5,1),
  body_fat_percent numeric(4,1),
  measurements jsonb,
  energy_level checkin_energy,
  sleep_quality checkin_sleep,
  stress_level text,
  soreness_level integer,
  hunger_level text,
  training_adherence integer,
  nutrition_adherence integer,
  photo_front_url text,
  photo_side_url text,
  photo_back_url text,
  client_notes text,
  trainer_notes text,
  trainer_reviewed boolean default false,
  trainer_reviewed_at timestamptz,
  week_number integer,
  checkin_date date default current_date,
  created_at timestamptz default now()
);

create index idx_checkins_client on checkins(client_id, checkin_date desc);

-- ============================================
-- MESSAGING
-- ============================================

create table public.conversations (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id),
  trainer_id uuid not null references public.profiles(id),
  last_message_at timestamptz default now(),
  client_unread_count integer default 0,
  trainer_unread_count integer default 0,
  created_at timestamptz default now()
);

create table public.messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id),
  content text,
  image_url text,
  is_read boolean default false,
  read_at timestamptz,
  created_at timestamptz default now()
);

create index idx_messages_conversation on messages(conversation_id, created_at desc);

-- ============================================
-- PROGRAM TEMPLATES
-- ============================================

create table public.program_templates (
  id uuid primary key default uuid_generate_v4(),
  trainer_id uuid not null references public.profiles(id),
  name text not null,
  description text,
  target_goal goal_type,
  target_experience experience_level,
  duration_weeks integer not null default 4,
  days_per_week integer not null default 3,
  template_data jsonb not null,
  use_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- NOTIFICATIONS
-- ============================================

create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  data jsonb,
  is_read boolean default false,
  read_at timestamptz,
  created_at timestamptz default now()
);

create index idx_notifications_user on notifications(user_id, is_read, created_at desc);

-- ============================================
-- PERSONAL RECORDS
-- ============================================

create table public.personal_records (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  record_type text not null,
  value numeric(10,2) not null,
  achieved_at timestamptz default now(),
  session_id uuid references public.workout_sessions(id),
  previous_value numeric(10,2),
  created_at timestamptz default now()
);

create index idx_prs_client on personal_records(client_id, exercise_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

alter table public.profiles enable row level security;
alter table public.client_profiles enable row level security;
alter table public.packages enable row level security;
alter table public.payments enable row level security;
alter table public.exercises enable row level security;
alter table public.programs enable row level security;
alter table public.program_workouts enable row level security;
alter table public.workout_exercises enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.set_logs enable row level security;
alter table public.checkins enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.personal_records enable row level security;

-- Profiles
create policy "Users read own profile"
  on profiles for select using (auth.uid() = id);

create policy "Trainers read client profiles"
  on profiles for select using (
    exists (
      select 1 from client_profiles
      where client_profiles.user_id = profiles.id
      and client_profiles.trainer_id = auth.uid()
    )
  );

create policy "Users update own profile"
  on profiles for update using (auth.uid() = id);

create policy "Users insert own profile"
  on profiles for insert with check (auth.uid() = id);

-- Client profiles
create policy "Client reads own profile"
  on client_profiles for select using (user_id = auth.uid());

create policy "Trainer reads assigned clients"
  on client_profiles for select using (trainer_id = auth.uid());

create policy "Trainer updates assigned clients"
  on client_profiles for update using (trainer_id = auth.uid());

create policy "Client updates own profile"
  on client_profiles for update using (user_id = auth.uid());

create policy "Client inserts own profile"
  on client_profiles for insert with check (user_id = auth.uid());

-- Packages
create policy "Anyone reads active packages"
  on packages for select using (is_active = true);

-- Programs
create policy "Client reads own programs"
  on programs for select using (client_id = auth.uid());

create policy "Trainer manages programs"
  on programs for all using (trainer_id = auth.uid());

-- Program workouts
create policy "Client reads own workouts"
  on program_workouts for select using (
    exists (select 1 from programs where programs.id = program_workouts.program_id and programs.client_id = auth.uid())
  );

create policy "Trainer manages workouts"
  on program_workouts for all using (
    exists (select 1 from programs where programs.id = program_workouts.program_id and programs.trainer_id = auth.uid())
  );

-- Workout exercises
create policy "Client reads own workout exercises"
  on workout_exercises for select using (
    exists (
      select 1 from program_workouts pw
      join programs p on p.id = pw.program_id
      where pw.id = workout_exercises.workout_id and p.client_id = auth.uid()
    )
  );

create policy "Trainer manages workout exercises"
  on workout_exercises for all using (
    exists (
      select 1 from program_workouts pw
      join programs p on p.id = pw.program_id
      where pw.id = workout_exercises.workout_id and p.trainer_id = auth.uid()
    )
  );

-- Exercises
create policy "Anyone reads exercises"
  on exercises for select using (true);

create policy "Trainers manage exercises"
  on exercises for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'trainer')
  );

-- Workout sessions
create policy "Client manages own sessions"
  on workout_sessions for all using (client_id = auth.uid());

create policy "Trainer reads client sessions"
  on workout_sessions for select using (
    exists (
      select 1 from client_profiles
      where client_profiles.user_id = workout_sessions.client_id
      and client_profiles.trainer_id = auth.uid()
    )
  );

-- Set logs
create policy "Client manages own set logs"
  on set_logs for all using (
    exists (select 1 from workout_sessions where workout_sessions.id = set_logs.session_id and workout_sessions.client_id = auth.uid())
  );

create policy "Trainer reads client set logs"
  on set_logs for select using (
    exists (
      select 1 from workout_sessions ws
      join client_profiles cp on cp.user_id = ws.client_id
      where ws.id = set_logs.session_id and cp.trainer_id = auth.uid()
    )
  );

-- Check-ins
create policy "Client manages own checkins"
  on checkins for all using (client_id = auth.uid());

create policy "Trainer reads client checkins"
  on checkins for select using (
    exists (
      select 1 from client_profiles
      where client_profiles.user_id = checkins.client_id
      and client_profiles.trainer_id = auth.uid()
    )
  );

create policy "Trainer updates client checkins"
  on checkins for update using (
    exists (
      select 1 from client_profiles
      where client_profiles.user_id = checkins.client_id
      and client_profiles.trainer_id = auth.uid()
    )
  );

-- Messages
create policy "Participants read messages"
  on messages for select using (
    exists (
      select 1 from conversations
      where conversations.id = messages.conversation_id
      and (conversations.client_id = auth.uid() or conversations.trainer_id = auth.uid())
    )
  );

create policy "Participants send messages"
  on messages for insert with check (sender_id = auth.uid());

-- Conversations
create policy "Participants read conversations"
  on conversations for select using (client_id = auth.uid() or trainer_id = auth.uid());

create policy "Trainer creates conversations"
  on conversations for insert with check (trainer_id = auth.uid());

-- Notifications
create policy "Users read own notifications"
  on notifications for select using (user_id = auth.uid());

create policy "Users update own notifications"
  on notifications for update using (user_id = auth.uid());

-- Personal records
create policy "Client reads own PRs"
  on personal_records for select using (client_id = auth.uid());

create policy "Trainer reads client PRs"
  on personal_records for select using (
    exists (
      select 1 from client_profiles
      where client_profiles.user_id = personal_records.client_id
      and client_profiles.trainer_id = auth.uid()
    )
  );

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, role, full_name, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'role', 'client')::user_role,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'display_name', '')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Auto-create client_profile for new clients
create or replace function public.handle_new_client()
returns trigger as $$
begin
  if new.role = 'client' then
    insert into public.client_profiles (user_id)
    values (new.id)
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_profile_created
  after insert on public.profiles
  for each row execute function public.handle_new_client();

-- Auto-update updated_at
create or replace function public.update_timestamp()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_timestamp
  before update on profiles
  for each row execute function update_timestamp();

create trigger update_client_profiles_timestamp
  before update on client_profiles
  for each row execute function update_timestamp();

create trigger update_programs_timestamp
  before update on programs
  for each row execute function update_timestamp();

-- Auto-detect personal records on set log insert
create or replace function public.check_personal_record()
returns trigger as $$
declare
  v_exercise_id uuid;
  v_client_id uuid;
  v_current_max numeric;
begin
  select exercise_id into v_exercise_id
  from workout_exercises where id = new.workout_exercise_id;

  select client_id into v_client_id
  from workout_sessions where id = new.session_id;

  select max(value) into v_current_max
  from personal_records
  where client_id = v_client_id
  and exercise_id = v_exercise_id
  and record_type = 'weight';

  if new.weight_kg > coalesce(v_current_max, 0) and new.is_completed = true then
    insert into personal_records (client_id, exercise_id, record_type, value, session_id, previous_value)
    values (v_client_id, v_exercise_id, 'weight', new.weight_kg, new.session_id, v_current_max);
  end if;

  return new;
end;
$$ language plpgsql security definer;

create trigger on_set_logged
  after insert on set_logs
  for each row execute function check_personal_record();

-- ============================================
-- SEED DATA: Default Packages
-- ============================================

insert into packages (name, name_th, description, description_th, duration_weeks, price_thb, features, sort_order) values
('Starter', 'แพ็กเริ่มต้น', '4-week personalized program with weekly check-ins', 'โปรแกรม 4 สัปดาห์พร้อมเช็คอินรายสัปดาห์', 4, 2990, '{โปรแกรม AI ออกแบบ, เช็คอินรายสัปดาห์, แชทกับเทรนเนอร์, คลังท่าออกกำลังกาย}', 1),
('Standard', 'แพ็กมาตรฐาน', '8-week program with bi-weekly program adjustments', 'โปรแกรม 8 สัปดาห์ปรับแผนทุก 2 สัปดาห์', 8, 4990, '{โปรแกรม AI ออกแบบ, เช็คอินรายสัปดาห์, แชทกับเทรนเนอร์, คลังท่าออกกำลังกาย, ปรับโปรแกรมทุก 2 สัปดาห์, รายงานความคืบหน้า}', 2),
('Transformation', 'แพ็กเปลี่ยนร่าง', '12-week full transformation with priority support', 'โปรแกรม 12 สัปดาห์เปลี่ยนร่างเต็มรูปแบบ', 12, 6990, '{โปรแกรม AI ออกแบบ, เช็คอินรายสัปดาห์, แชทก่อนใคร, คลังท่าออกกำลังกาย, ปรับโปรแกรมรายสัปดาห์, รายงานความคืบหน้ารายเดือน, แนะนำโภชนาการ}', 3);
