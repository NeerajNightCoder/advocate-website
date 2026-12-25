create table public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 1 and 200),
  contact_detail text not null check (char_length(contact_detail) between 5 and 80),
  query text not null check (char_length(query) between 1 and 5000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'shortlisted', 'rejected'))
);

alter table public.contact_inquiries enable row level security;

create policy "Allow public contact inquiry inserts"
on public.contact_inquiries
for insert
to anon, authenticated
with check (status = 'new');

create policy "Allow admin reads of contact inquiries"
on public.contact_inquiries
for select
to authenticated
using (((auth.jwt() -> 'app_metadata') ->> 'role') = 'admin');

revoke all on table public.contact_inquiries from anon, authenticated;

grant insert on table public.contact_inquiries to anon, authenticated;
grant select on table public.contact_inquiries to authenticated;
