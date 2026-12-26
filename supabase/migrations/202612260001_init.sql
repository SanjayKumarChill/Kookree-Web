-- Kookree website CMS
-- Run this file in the Supabase SQL editor, then run supabase/seed.sql.

create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  contact_email text not null default 'enquiry@kookree.ai',
  phone text not null default '+65 8833 3210',
  address text not null default '01-70, 81 Ayer Rajah Crescent, Singapore 139967',
  linkedin_url text not null default 'https://www.linkedin.com/company/kookree-ai',
  booking_url text not null default '',
  notify_email text not null default 'enquiry@kookree.ai',
  metrics jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.organisations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text not null,
  sector text not null default '',
  logo_url text not null default '',
  crest_url text not null default '',
  logo_tone text not null default 'dark' check (logo_tone in ('dark', 'light')),
  paragraph text not null default '',
  website_url text not null default '',
  capabilities text[] not null default '{}',
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text not null default '',
  photo_url text not null default '',
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  dek text not null default '',
  body_html text not null default '',
  cover_url text not null default '',
  category text not null default 'Insights',
  author text not null default 'Kookree',
  seo_title text not null default '',
  seo_description text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  body_html text not null default '',
  cover_url text not null default '',
  organisation text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  department text not null default '',
  location text not null default 'Singapore',
  employment_type text not null default 'Full-time',
  description_html text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('demo', 'contact', 'careers')),
  name text not null,
  email text not null,
  company text not null default '',
  phone text not null default '',
  message text not null default '',
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

alter table public.admins enable row level security;
alter table public.site_settings enable row level security;
alter table public.organisations enable row level security;
alter table public.team_members enable row level security;
alter table public.posts enable row level security;
alter table public.case_studies enable row level security;
alter table public.jobs enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "Admins can read admin list" on public.admins;
create policy "Admins can read admin list"
  on public.admins for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Public can read settings" on public.site_settings;
create policy "Public can read settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can update settings" on public.site_settings;
create policy "Admins can update settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published organisations" on public.organisations;
create policy "Public can read published organisations"
  on public.organisations for select
  to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage organisations" on public.organisations;
create policy "Admins manage organisations"
  on public.organisations for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published team" on public.team_members;
create policy "Public can read published team"
  on public.team_members for select
  to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage team" on public.team_members;
create policy "Admins manage team"
  on public.team_members for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "Admins manage posts" on public.posts;
create policy "Admins manage posts"
  on public.posts for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published case studies" on public.case_studies;
create policy "Public can read published case studies"
  on public.case_studies for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "Admins manage case studies" on public.case_studies;
create policy "Admins manage case studies"
  on public.case_studies for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published jobs" on public.jobs;
create policy "Public can read published jobs"
  on public.jobs for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "Admins manage jobs" on public.jobs;
create policy "Admins manage jobs"
  on public.jobs for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins read enquiries" on public.enquiries;
create policy "Admins read enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins update enquiries" on public.enquiries;
create policy "Admins update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins delete enquiries" on public.enquiries;
create policy "Admins delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view media" on storage.objects;
create policy "Public can view media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "Admins can upload media" on storage.objects;
create policy "Admins can upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can update media" on storage.objects;
create policy "Admins can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can delete media" on storage.objects;
create policy "Admins can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

grant usage on schema public to anon, authenticated;
grant select on public.site_settings, public.organisations, public.team_members, public.posts, public.case_studies, public.jobs to anon, authenticated;
grant select, insert, update, delete on public.site_settings, public.organisations, public.team_members, public.posts, public.case_studies, public.jobs, public.enquiries, public.admins to authenticated;
grant select on public.enquiries to authenticated;
