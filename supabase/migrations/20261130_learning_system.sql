-- Target Learning first learning-system schema
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  sort_order integer not null default 0
);

create table if not exists public.course_categories (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slug text not null,
  title text not null,
  description text,
  sort_order integer not null default 0,
  unique(course_id, slug)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.course_categories(id) on delete cascade,
  slug text not null,
  title text not null,
  description text not null,
  learning_objectives text[] not null default '{}',
  explanation jsonb not null default '[]'::jsonb,
  examples jsonb not null default '[]'::jsonb,
  practice_questions jsonb not null default '[]'::jsonb,
  quiz_questions jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  unique(category_id, slug)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions >= 0),
  submitted_at timestamptz not null default now()
);

alter table public.courses enable row level security;
alter table public.course_categories enable row level security;
alter table public.lessons enable row level security;
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;

create policy "Published courses are public" on public.courses for select using (true);
create policy "Published categories are public" on public.course_categories for select using (true);
create policy "Published lessons are public" on public.lessons for select using (is_published = true);

create policy "Students read their profile" on public.profiles for select using (auth.uid() = id);
create policy "Students update their profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Students insert their profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Students read own progress" on public.lesson_progress for select using (auth.uid() = user_id);
create policy "Students insert own progress" on public.lesson_progress for insert with check (auth.uid() = user_id);
create policy "Students update own progress" on public.lesson_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Students read own quiz attempts" on public.quiz_attempts for select using (auth.uid() = user_id);
create policy "Students insert own quiz attempts" on public.quiz_attempts for insert with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

insert into public.courses (slug,title,description,sort_order) values
('target-math','Target Math','Build strong mathematical foundations through clear explanations and guided practice.',1),
('target-english','Target English','Develop vocabulary, grammar, reading, listening, writing and speaking skills.',2)
ON CONFLICT (slug) do nothing;

insert into public.course_categories(course_id,slug,title,description,sort_order)
select c.id,x.slug,x.title,x.description,x.sort_order
from public.courses c cross join (values
('number-system','Number System','Natural, whole, integer, rational, irrational and real numbers.',1),
('basic-operations','Basic Operations','Addition, subtraction, multiplication and division.',2),
('fractions-decimals','Fractions and Decimals','Represent and operate with fractions and decimals.',3),
('percentages','Percentages','Solve percentage, increase and decrease problems.',4),
('ratios-proportions','Ratios and Proportions','Understand ratio, rate and proportional relationships.',5),
('pre-algebra','Pre-Algebra','Prepare to use variables and expressions.',6),
('algebra','Algebra','Work with equations, expressions and functions.',7),
('geometry','Geometry','Explore shapes, measurement and spatial relationships.',8)
) as x(slug,title,description,sort_order)
where c.slug='target-math'
ON CONFLICT(course_id,slug) do nothing;

insert into public.course_categories(course_id,slug,title,description,sort_order)
select c.id,x.slug,x.title,x.description,x.sort_order
from public.courses c cross join (values
('vocabulary','Vocabulary','Learn words in meaningful contexts.',1),
('grammar','Grammar','Use clear, accurate English structures.',2),
('reading','Reading','Develop comprehension and analysis skills.',3),
('listening','Listening','Improve understanding of spoken English.',4),
('writing','Writing','Plan, organize and edit written work.',5),
('speaking','Speaking','Build fluency and confident expression.',6)
) as x(slug,title,description,sort_order)
where c.slug='target-english'
ON CONFLICT(course_id,slug) do nothing;

-- First complete Target Math lesson
insert into public.lessons (
  category_id, slug, title, description, learning_objectives,
  explanation, examples, practice_questions, quiz_questions, sort_order, is_published
)
select
  category.id,
  'number-system',
  'Number System',
  'Understand how natural numbers, whole numbers, integers, rational numbers, irrational numbers and real numbers are related.',
  array[
    'Distinguish the six major number sets.',
    'Classify a given number into the appropriate set.',
    'Explain the relationship between number sets.',
    'Use examples to justify number classification.'
  ],
  '[{"title":"Natural Numbers","text":"Natural numbers are the counting numbers: 1, 2, 3, 4, and so on. They begin at 1 and continue without end."},{"title":"Whole Numbers","text":"Whole numbers contain all natural numbers and zero: 0, 1, 2, 3, and so on."},{"title":"Integers","text":"Integers include positive whole numbers, negative whole numbers and zero: …, −3, −2, −1, 0, 1, 2, 3, …"},{"title":"Rational Numbers","text":"Rational numbers can be written as a fraction p/q, where p and q are integers and q is not zero. Terminating and repeating decimals are rational."},{"title":"Irrational Numbers","text":"Irrational numbers cannot be written as a fraction of two integers. Their decimal representations neither terminate nor repeat."},{"title":"Real Numbers","text":"Real numbers include both rational and irrational numbers. They form the number line used throughout real-world measurement and most school mathematics."}]'::jsonb,
  '[{"prompt":"Which number set does 7 belong to?","solution":"Natural, whole, integer, rational and real. It is not irrational."},{"prompt":"Is −4 a whole number?","solution":"No. −4 is an integer, rational number and real number, but it is not a whole number."},{"prompt":"Where does √2 belong?","solution":"√2 is an irrational number and therefore also a real number."}]'::jsonb,
  '[{"id":"p1","prompt":"Which number is a natural number?","options":["0","7","−3","1/2"],"answer":1,"explanation":"7 is a positive counting number, so it is natural."},{"id":"p2","prompt":"Which number is an integer but not a whole number?","options":["6","−2","0","3.5"],"answer":1,"explanation":"−2 is negative, so it is an integer but not a whole number."},{"id":"p3","prompt":"Which number is rational?","options":["√3","π","0.25","√5"],"answer":2,"explanation":"0.25 = 1/4, so it can be written as a fraction of integers."}]'::jsonb,
  '[{"id":"q1","prompt":"Which set contains −8?","options":["Only natural numbers","Only whole numbers","Integers","Irrational numbers"],"answer":2,"explanation":"−8 is negative, so it belongs to integers and is also rational and real."},{"id":"q2","prompt":"Which number is irrational?","options":["0.75","3/4","√7","−12"],"answer":2,"explanation":"√7 has a non-terminating, non-repeating decimal and cannot be written as a fraction of integers."},{"id":"q3","prompt":"Which statement is true?","options":["Every whole number is natural","Every integer is whole","Every irrational number is real","Every rational number is irrational"],"answer":2,"explanation":"Irrational numbers are included in the set of real numbers."},{"id":"q4","prompt":"What is 0?","options":["Natural only","Whole, integer, rational and real","Irrational","Not a real number"],"answer":1,"explanation":"Zero is a whole number, integer, rational number and real number, but it is not natural in the standard counting-number definition."}]'::jsonb,
  1,
  true
from public.course_categories category
join public.courses course on course.id = category.course_id
where course.slug = 'target-math' and category.slug = 'number-system'
ON CONFLICT(category_id,slug) do nothing;
