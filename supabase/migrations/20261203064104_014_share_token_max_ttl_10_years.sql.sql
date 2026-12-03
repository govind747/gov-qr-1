/*
# Extend share link lifetime to 10 years

## Summary
Users want QR share links that effectively never expire instead of the old
24-hour / 30-day caps. This migration raises the server-side maximum TTL of
share tokens to 10 years (5,256,000 minutes) for every share level and makes
10 years the default when no duration is passed. The client sends the same
value, so existing tokens and the sharing flow keep working unchanged.

## Modified functions
- `public.create_share_token(text, int)`:
  - `v_max_minutes` for every level is now 5,256,000 (10 years).
  - `v_default_minutes` for every level is now 5,256,000 (10 years).
  - Rate limit (30 tokens / hour / user) unchanged.
  - Token generation via `extensions.gen_random_bytes` unchanged.

## Security
- Function stays SECURITY DEFINER with `SET search_path = public`.
- EXECUTE stays revoked from PUBLIC/anon and granted to `authenticated` only.

## Notes
- No table or column changes; existing tokens remain valid.
*/

CREATE OR REPLACE FUNCTION public.create_share_token(p_level text, p_ttl_minutes int DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_max_minutes int;
  v_default_minutes int;
  v_ttl int;
  v_token text;
  v_expires timestamptz;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'You must be signed in to create a share link';
  END IF;

  IF p_level NOT IN ('contact', 'short_bio', 'full_resume') THEN
    RAISE EXCEPTION 'Invalid share level';
  END IF;

  -- Maximum (and default) lifetime is now 10 years for every level.
  v_max_minutes := 5256000;
  v_default_minutes := 5256000;

  v_ttl := COALESCE(p_ttl_minutes, v_default_minutes);

  IF v_ttl < 1 OR v_ttl > v_max_minutes THEN
    RAISE EXCEPTION 'Invalid expiry duration';
  END IF;

  IF (
    SELECT count(*)
    FROM share_tokens
    WHERE user_id = v_user AND created_at > now() - interval '1 hour'
  ) >= 30 THEN
    RAISE EXCEPTION 'Too many share links created. Please wait before trying again.';
  END IF;

  v_expires := now() + make_interval(mins => v_ttl);
  v_token := encode(extensions.gen_random_bytes(24), 'hex');

  INSERT INTO share_tokens (token, user_id, level, expires_at)
  VALUES (v_token, v_user, p_level, v_expires);

  RETURN jsonb_build_object('token', v_token, 'expires_at', v_expires);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.create_share_token(text, int) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_share_token(text, int) TO authenticated;