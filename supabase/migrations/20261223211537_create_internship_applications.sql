create table public.internship_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  phone text not null check (char_length(phone) between 5 and 40),
  city_state text check (city_state is null or char_length(city_state) <= 200),
  college text not null check (char_length(college) between 1 and 300),
  course_year text not null check (char_length(course_year) between 1 and 200),
  availability_period text not null check (char_length(availability_period) between 1 and 200),
  availability_preference text not null check (availability_preference in ('full-time', 'part-time', 'flexible')),
  cover_letter text not null check (char_length(cover_letter) between 1 and 5000),
  cv_url text not null check (char_length(cv_url) <= 2000),
  writing_sample_url text not null check (char_length(writing_sample_url) <= 2000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'shortlisted', 'rejected'))
);

alter table public.internship_applications enable row level security;

create policy "Allow public internship application inserts"
on public.internship_applications
for insert
to anon, authenticated
with check (status = 'new');

revoke all on table public.internship_applications from anon, authenticated;

grant insert on table public.internship_applications to anon, authenticated;
