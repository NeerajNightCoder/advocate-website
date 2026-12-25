alter table public.internship_applications
  alter column cover_letter drop not null,
  alter column cv_url drop not null;
