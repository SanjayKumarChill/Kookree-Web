-- Optional Simplified Chinese fields for public CMS content.
-- Run this after supabase/migrations/202612260001_init.sql, then run supabase/seed-zh.sql.

alter table public.site_settings
  add column if not exists address_zh text not null default '',
  add column if not exists metrics_zh jsonb not null default '[]'::jsonb;

alter table public.organisations
  add column if not exists name_zh text not null default '',
  add column if not exists short_name_zh text not null default '',
  add column if not exists sector_zh text not null default '',
  add column if not exists paragraph_zh text not null default '',
  add column if not exists capabilities_zh text[] not null default '{}';

alter table public.team_members
  add column if not exists role_zh text not null default '',
  add column if not exists bio_zh text not null default '';

alter table public.posts
  add column if not exists title_zh text not null default '',
  add column if not exists dek_zh text not null default '',
  add column if not exists body_html_zh text not null default '',
  add column if not exists category_zh text not null default '',
  add column if not exists seo_title_zh text not null default '',
  add column if not exists seo_description_zh text not null default '';

alter table public.case_studies
  add column if not exists title_zh text not null default '',
  add column if not exists summary_zh text not null default '',
  add column if not exists body_html_zh text not null default '',
  add column if not exists organisation_zh text not null default '';

alter table public.jobs
  add column if not exists title_zh text not null default '',
  add column if not exists department_zh text not null default '',
  add column if not exists location_zh text not null default '',
  add column if not exists employment_type_zh text not null default '',
  add column if not exists description_html_zh text not null default '';
