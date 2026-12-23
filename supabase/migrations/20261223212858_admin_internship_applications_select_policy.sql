create policy "Allow admin reads of internship applications"
on public.internship_applications
for select
to authenticated
using (((auth.jwt() -> 'app_metadata') ->> 'role') = 'admin');

grant select on table public.internship_applications to authenticated;
