-- Internship documents must not be world-readable. Admin access uses signed URLs.
update storage.buckets
set public = false
where id = 'internship-documents';

drop policy if exists "Allow public uploads to internship documents" on storage.objects;

create policy "Allow admin reads of internship documents"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'internship-documents'
  and ((auth.jwt() -> 'app_metadata') ->> 'role') = 'admin'
);

-- Public clients must not insert rows or files directly. The Next.js server
-- writes with the service role after validation, rate limiting, and auth checks.
drop policy if exists "Allow public contact inquiry inserts" on public.contact_inquiries;
drop policy if exists "Allow public internship application inserts" on public.internship_applications;

revoke insert on table public.contact_inquiries from anon, authenticated;
revoke insert on table public.internship_applications from anon, authenticated;
revoke insert on table storage.objects from anon, authenticated;
