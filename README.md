# Kookree

Marketing website for Kookree Pte Ltd and Sensemaker. Public copy is limited to claims that can be checked against kookree.ai or another public source. See `docs/SOURCES.md`.

The public site works without a database. If Supabase is not connected, pages use the built-in content already on the site. After Supabase is connected and seeded, public pages read published content from the database and refresh about once a minute.

## Develop

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Handover setup

Scott can give Kookree a working CMS with the steps below. Do not commit real keys.

### 1. Create a Supabase project

1. Create a project at [https://supabase.com](https://supabase.com).
2. Open **Project Settings → API**.
3. Copy the project URL, the `anon` public key, and the `service_role` key.

### 2. Create the database

In the Supabase SQL editor:

1. Paste and run `supabase/migrations/202612260001_init.sql`.
2. Paste and run `supabase/seed.sql`.
3. Paste and run `supabase/migrations/202612270001_zh_fields.sql`.
4. Paste and run `supabase/seed-zh.sql`.

The seed loads organisations and logos shown on kookree.ai, the team titles published on kookree.ai/company, sourced public stories, and contact details. Sample blog posts and sample job openings are stored as drafts.

- Kelvin Kok, Co-founder
- Burhan Ul Tayyab, Co-founder
- Nicholas Chua, Co-founder
- Edward Goh, Business Development
- enquiry@kookree.ai
- +65 8833 3210
- 01-70, 81 Ayer Rajah Crescent, Singapore 139967

If the database was already seeded, run `supabase/verified-content.sql` once. It updates English and Chinese rows, sets the sample posts, sample jobs, and the unpublished operational-pilots story to draft, and clears the unused booking link. It does not change enquiries or admins.

The migration also creates a public `media` storage bucket for logos, photos, and cover images.

### 3. Create the first admin user

1. In Supabase, open **Authentication → Users → Add user**.
2. Create the client’s email and a temporary password. Turn on auto-confirm if the dashboard offers it.
3. Copy the new user’s UUID.
4. In the SQL editor, run the following, replacing the email and UUID:

```sql
insert into public.admins (user_id, email)
values ('PASTE-USER-UUID', 'client@example.com');
```

The sign-in form accepts either a full email or a plain username. If the typed value has no `@`, the site signs in as `<username>@admin.kookree.local`.

To add a username-style admin:

1. In Supabase Auth, create the user `<name>@admin.kookree.local` and confirm the email.
2. Insert that user into `public.admins`, using the same email and the new user’s UUID.

```sql
insert into public.admins (user_id, email)
values ('PASTE-USER-UUID', 'name@admin.kookree.local');
```

The person can then sign in at `/admin` with the plain username `<name>`.

Only people listed in `public.admins` can change website content. Visitors can read published content only.

### 4. Add environment variables in Vercel

In the Vercel project, open **Settings → Environment Variables** and add:

| Name | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public site address, for example `https://kookree.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes, for CMS | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes, for CMS | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes, for forms | Server key used only to save enquiries |
| `RESEND_API_KEY` | Optional | Sends enquiry emails. If missing, enquiries are still saved |
| `RESEND_FROM_EMAIL` | Optional | Verified sender, for example `Kookree Website <noreply@kookree.ai>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile secret |

Redeploy after saving the variables.

### 5. Optional email with Resend

1. Create a Resend account and verify the sending domain.
2. Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in Vercel.
3. Set the notification address in **Admin → Settings**.

If the Resend key is absent, the website skips email and still stores the enquiry.

### 6. Client admin guide

Give the client `docs/ADMIN-GUIDE.md`. The admin lives at `/admin`.

Until Supabase keys are added, `/admin` opens a preview of the same screens so the workflow can be demonstrated. Preview changes stay in the browser and do not update the public website.

## Public pages

- `/` homepage
- `/platform`
- `/customers`, `/organisations`
- `/blog`, `/blog/[slug]`
- `/careers`, `/company`, `/contact`
- `/privacy`, `/terms`
- `/admin` website admin

`/resources` redirects to `/blog`. `/solutions`, `/technology`, and `/security` redirect to `/platform`.
