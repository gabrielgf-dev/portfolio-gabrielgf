begin;

create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (btrim(title) <> ''),
  description text not null check (btrim(description) <> ''),
  kind text not null check (kind in ('image', 'video')),
  object_path text not null check (btrim(object_path) <> ''),
  cover_path text check (btrim(cover_path) <> ''),
  alt_text text check (btrim(alt_text) <> ''),
  captions_path text check (btrim(captions_path) <> ''),
  project_id text,
  featured boolean not null default false,
  published_at timestamptz,
  check (
    (kind = 'image' and alt_text is not null and captions_path is null)
    or (kind = 'video' and cover_path is not null)
  )
);

alter table public.media_items enable row level security;

revoke all on table public.media_items from public, anon, authenticated;
grant select (
  id, title, description, kind, object_path, cover_path, alt_text,
  captions_path, project_id, featured, published_at
) on public.media_items to anon;

drop policy if exists "Read published portfolio media" on public.media_items;
create policy "Read published portfolio media"
  on public.media_items for select to anon
  using (published_at <= now());

insert into storage.buckets (id, name, public, allowed_mime_types)
values (
  'portfolio-gabrielgf-midias',
  'portfolio-gabrielgf-midias',
  true,
  array['image/avif', 'image/webp', 'image/jpeg', 'image/png',
        'video/mp4', 'video/webm', 'text/vtt']
)
on conflict (id) do nothing;

commit;
