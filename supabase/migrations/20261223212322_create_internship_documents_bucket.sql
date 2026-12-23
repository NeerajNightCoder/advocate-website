insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'internship-documents',
  'internship-documents',
  true,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Allow public uploads to internship documents"
on storage.objects
for insert
to anon, authenticated
with check (
  bucket_id = 'internship-documents'
  and (storage.foldername(name))[1] = 'applications'
);

grant insert on table storage.objects to anon, authenticated;
