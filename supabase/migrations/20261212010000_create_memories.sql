-- Guest-submitted photos for the memories deck.
-- Reads and writes go through the server (service role), so no anon policies.

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null,
  uploader_name text,
  created_at timestamptz not null default now(),
  constraint memories_uploader_name_length
    check (uploader_name is null or char_length(uploader_name) between 1 and 80)
);

create index if not exists memories_created_at_idx on public.memories (created_at);

alter table public.memories enable row level security;

grant select, insert, delete on public.memories to service_role;

-- Public bucket: the gallery serves these images to every visitor.
insert into storage.buckets (id, name, public)
values ('memory-photos', 'memory-photos', true)
on conflict (id) do update set public = true;

-- Public read access for files in the memories bucket.
drop policy if exists "Memory photos are publicly readable" on storage.objects;
create policy "Memory photos are publicly readable"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'memory-photos');

-- No insert policy for anon/authenticated: uploads are validated and written
-- server-side with the service role key.
