/*
# App releases and iOS waitlist

## Summary
Adds backend support for the public app-download page:
- `app_releases`: Android APK releases the owner inserts manually via the
  Supabase dashboard. Anyone (even signed-out visitors) can read published
  rows; nobody can insert/update through the public API.
- `ios_waitlist`: emails of visitors who want the iPhone app. Visitors can
  insert their email; nobody can read it back through the public API.
- A public storage bucket `apk` for the APK files (public read, no public
  upload — files are uploaded by the owner via the dashboard).
- `get_latest_release()`: returns the published row with the highest
  `version_code`; callable by signed-out visitors.

## New tables
- `app_releases`
  - `id` uuid pk
  - `version_name` text, e.g. "1.0.0"
  - `version_code` int UNIQUE
  - `apk_url` text
  - `file_size_mb` numeric
  - `sha256` text
  - `changelog` text
  - `min_supported_code` int default 1
  - `is_latest` boolean default false
  - `is_published` boolean default true
  - `created_at` timestamptz default now()
- `ios_waitlist`
  - `id` uuid pk
  - `email` text
  - `created_at` timestamptz default now()

## Security
- RLS enabled on both tables.
- `app_releases`: SELECT for `anon, authenticated` where `is_published = true`.
  No insert/update/delete policies — the owner writes via the dashboard
  (service role bypasses RLS).
- `ios_waitlist`: INSERT for `anon, authenticated` (email column only).
  No select policy — rows are write-only through the public API.
- Storage: public bucket `apk`; anyone may download objects; no public upload
  policy (uploads happen with elevated privileges via the dashboard).
- `get_latest_release()` SECURITY DEFINER returns one jsonb row; EXECUTE
  granted to `anon` and `authenticated`.
*/

CREATE TABLE IF NOT EXISTS public.app_releases (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version_name      text NOT NULL,
  version_code      int  NOT NULL UNIQUE,
  apk_url           text NOT NULL,
  file_size_mb      numeric,
  sha256            text,
  changelog         text,
  min_supported_code int NOT NULL DEFAULT 1,
  is_latest         boolean NOT NULL DEFAULT false,
  is_published      boolean NOT NULL DEFAULT true,
  created_at        timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.app_releases ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.app_releases TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can read published releases" ON public.app_releases;
CREATE POLICY "Anyone can read published releases"
ON public.app_releases FOR SELECT
TO anon, authenticated
USING (is_published = true);

CREATE TABLE IF NOT EXISTS public.ios_waitlist (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.ios_waitlist ENABLE ROW LEVEL SECURITY;

GRANT INSERT (email) ON public.ios_waitlist TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can join the iOS waitlist" ON public.ios_waitlist;
CREATE POLICY "Anyone can join the iOS waitlist"
ON public.ios_waitlist FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Public read-only bucket for APK files. No public upload policy: the owner
-- uploads releases via the dashboard with elevated privileges.
INSERT INTO storage.buckets (id, name, public)
VALUES ('apk', 'apk', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read access to apk bucket" ON storage.objects;
CREATE POLICY "Public read access to apk bucket"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'apk');

CREATE OR REPLACE FUNCTION public.get_latest_release()
RETURNS jsonb
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT to_jsonb(r)
  FROM public.app_releases r
  WHERE r.is_published = true
  ORDER BY r.version_code DESC
  LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION public.get_latest_release() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_latest_release() TO anon, authenticated;