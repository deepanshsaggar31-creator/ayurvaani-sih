insert into storage.buckets (id, name, public) values ('medical-documents', 'medical-documents', true);
create policy "Public Access" on storage.objects for select using ( bucket_id = 'medical-documents' );
create policy "Public Insert" on storage.objects for insert with check ( bucket_id = 'medical-documents' );
