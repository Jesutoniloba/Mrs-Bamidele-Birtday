-- Wishes for Mrs Abidemi Bamidele's 50th birthday.
-- Public can insert wishes; only server-side privileged access should read them.

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  message text not null,
  is_anonymous boolean not null default false,
  photo_path text,
  created_at timestamptz not null default now(),
  constraint wishes_sender_name_length check (char_length(sender_name) between 1 and 80),
  constraint wishes_message_length check (char_length(message) between 10 and 2000)
);

alter table public.wishes enable row level security;

-- Privileges (RLS still controls row access).
grant insert on public.wishes to anon, authenticated;
grant select, insert, delete on public.wishes to service_role;

-- Public submissions (anon/authenticated) can insert wishes.
drop policy if exists "Anyone can submit a wish" on public.wishes;
create policy "Anyone can submit a wish"
on public.wishes
for insert
to anon, authenticated
with check (
  char_length(sender_name) between 1 and 80
  and char_length(message) between 10 and 2000
);

-- No select/update/delete policies for anon or authenticated.
-- Reads are performed server-side with the service role key after the celebrant gate.

-- Storage bucket for optional wish photos.
insert into storage.buckets (id, name, public)
values ('wish-photos', 'wish-photos', false)
on conflict (id) do nothing;

-- Allow public uploads into the wish-photos bucket (validated by app; private bucket).
drop policy if exists "Anyone can upload a wish photo" on storage.objects;
create policy "Anyone can upload a wish photo"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'wish-photos');

-- No public select policy on storage.objects for this bucket.
-- Signed URLs are generated server-side for the celebrant inbox.
