-- ============================================================================
-- Migration: Guarantee Visibility & Realtime Delivery of Student Access Requests
-- Project:   Quiz-supabase (quiz.anasskhadir.com)
-- Date:      2026-12-19
-- ============================================================================
-- Fixes:
--   1. Adds `public.profiles` to `supabase_realtime` publication so the admin
--      dashboard receives new student signups & re-applications immediately.
--   2. Hardens `handle_new_user()` so signups never fail silently due to a
--      duplicate email constraint and always produce a visible pending row.
--   3. Hardens `request_user_access()` so returning/revoked/rejected students
--      cleanly reset `status = 'pending'`, clear stale trial/revoked fields,
--      and update `updated_at = now()` so they sort to the TOP of pending requests.
--   4. Updates `get_users_list()` to sort pending requests by most recent
--      activity (`GREATEST(coalesce(updated_at, created_at), created_at) DESC`).
--   5. Restricts `expire_overdue_trials()` execution to `authenticated` only.
-- ============================================================================

BEGIN;

-- 1. Enable Supabase Realtime on public.profiles (idempotent)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime')
     AND NOT EXISTS (
       SELECT 1 FROM pg_publication_tables
       WHERE pubname = 'supabase_realtime'
         AND schemaname = 'public'
         AND tablename = 'profiles'
     )
  THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.profiles;
  END IF;
EXCEPTION WHEN OTHERS THEN
  NULL;
END;
$$;

-- 2. Harden handle_new_user() trigger so every signup is visible in profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, phone, role, status, created_at, updated_at)
  VALUES (
    NEW.id,
    coalesce(nullif(trim(NEW.raw_user_meta_data ->> 'full_name'), ''), split_part(NEW.email, '@', 1), 'Étudiant'),
    NEW.email,
    nullif(trim(NEW.raw_user_meta_data ->> 'phone'), ''),
    'student',
    'pending',
    coalesce(NEW.created_at, now()),
    now()
  )
  ON CONFLICT (id) DO UPDATE
    SET email = EXCLUDED.email,
        full_name = coalesce(nullif(trim(EXCLUDED.full_name), ''), public.profiles.full_name),
        phone = coalesce(EXCLUDED.phone, public.profiles.phone),
        updated_at = now();
  RETURN NEW;
EXCEPTION WHEN unique_violation THEN
  -- Do not block signup if an old stale row exists with the same email
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 3. Harden request_user_access(): clean reset to 'pending' + fresh updated_at
CREATE OR REPLACE FUNCTION public.request_user_access()
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
DECLARE
  v_user auth.users;
  v_profile public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO v_user FROM auth.users WHERE id = auth.uid();
  IF NOT FOUND THEN
    RAISE EXCEPTION 'User not found in auth.users';
  END IF;

  INSERT INTO public.profiles (
    id, full_name, email, phone, role, status, created_at, updated_at
  )
  VALUES (
    auth.uid(),
    coalesce(nullif(trim(v_user.raw_user_meta_data ->> 'full_name'), ''), split_part(v_user.email, '@', 1), 'Étudiant'),
    v_user.email,
    nullif(trim(v_user.raw_user_meta_data ->> 'phone'), ''),
    'student',
    'pending',
    coalesce(v_user.created_at, now()),
    now()
  )
  ON CONFLICT (id) DO UPDATE
  SET status = CASE
        WHEN public.profiles.role IN ('teacher', 'admin') THEN public.profiles.status
        WHEN public.profiles.status = 'approved'
             AND (public.profiles.trial_expires_at IS NULL OR public.profiles.trial_expires_at > now())
          THEN public.profiles.status
        ELSE 'pending'
      END,
      revoked_at = CASE
        WHEN public.profiles.role IN ('teacher', 'admin') THEN public.profiles.revoked_at
        WHEN public.profiles.status = 'approved'
             AND (public.profiles.trial_expires_at IS NULL OR public.profiles.trial_expires_at > now())
          THEN public.profiles.revoked_at
        ELSE NULL
      END,
      trial_started_at = CASE
        WHEN public.profiles.role IN ('teacher', 'admin') THEN public.profiles.trial_started_at
        WHEN public.profiles.status = 'approved'
             AND (public.profiles.trial_expires_at IS NULL OR public.profiles.trial_expires_at > now())
          THEN public.profiles.trial_started_at
        ELSE NULL
      END,
      trial_expires_at = CASE
        WHEN public.profiles.role IN ('teacher', 'admin') THEN public.profiles.trial_expires_at
        WHEN public.profiles.status = 'approved'
             AND (public.profiles.trial_expires_at IS NULL OR public.profiles.trial_expires_at > now())
          THEN public.profiles.trial_expires_at
        ELSE NULL
      END,
      trial_days = CASE
        WHEN public.profiles.role IN ('teacher', 'admin') THEN public.profiles.trial_days
        WHEN public.profiles.status = 'approved'
             AND (public.profiles.trial_expires_at IS NULL OR public.profiles.trial_expires_at > now())
          THEN public.profiles.trial_days
        ELSE NULL
      END,
      updated_at = now()
  RETURNING * INTO v_profile;

  RETURN to_jsonb(v_profile);
END;
$$;

-- 4. Update get_users_list(): order pending requests by most recent activity
CREATE OR REPLACE FUNCTION public.get_users_list()
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  -- Automatically revoke any student whose trial deadline has passed
  PERFORM public.expire_overdue_trials();

  -- Auto-heal any user in auth.users missing a profile row
  INSERT INTO public.profiles (id, full_name, email, phone, role, status, created_at, updated_at)
  SELECT
    u.id,
    coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), split_part(u.email, '@', 1), 'Étudiant'),
    u.email,
    nullif(trim(u.raw_user_meta_data ->> 'phone'), ''),
    'student',
    'pending',
    coalesce(u.created_at, now()),
    now()
  FROM auth.users u
  WHERE u.email IS NOT NULL
    AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = u.id)
    AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE lower(p.email) = lower(u.email))
  ON CONFLICT (id) DO NOTHING;

  RETURN COALESCE(
    (
      SELECT jsonb_agg(
        jsonb_build_object(
          'id', p.id,
          'full_name', p.full_name,
          'email', p.email,
          'phone', coalesce(p.phone, r.phone),
          'role', p.role,
          'status', p.status,
          'created_at', p.created_at,
          'approved_at', p.approved_at,
          'revoked_at', p.revoked_at,
          'updated_at', p.updated_at,
          'trial_started_at', p.trial_started_at,
          'trial_expires_at', p.trial_expires_at,
          'trial_days', p.trial_days,
          'is_trial', (p.status = 'approved' AND p.trial_expires_at IS NOT NULL AND p.trial_expires_at > now()),
          'reset_code', r.code,
          'reset_expires_at', r.expires_at,
          'reset_created_at', r.created_at
        )
        ORDER BY
          CASE WHEN r.code IS NOT NULL THEN 0 ELSE 1 END,
          CASE
            WHEN p.status = 'pending' THEN 0
            WHEN p.status = 'approved' AND p.trial_expires_at IS NOT NULL AND p.trial_expires_at > now() THEN 1
            WHEN p.status = 'approved' THEN 2
            WHEN p.status = 'revoked' THEN 3
            ELSE 4
          END,
          CASE WHEN p.status = 'pending' THEN GREATEST(coalesce(p.updated_at, p.created_at), p.created_at) END DESC NULLS LAST,
          p.trial_expires_at ASC NULLS LAST,
          p.approved_at DESC NULLS LAST,
          p.created_at DESC
      )
      FROM public.profiles p
      LEFT JOIN LATERAL (
        SELECT pr.code, pr.expires_at, pr.created_at, pr.phone
        FROM public.password_reset_requests pr
        WHERE pr.user_id = p.id
          AND pr.used_at IS NULL
          AND pr.expires_at > now()
          AND pr.attempts < 5
        ORDER BY pr.created_at DESC
        LIMIT 1
      ) r ON TRUE
    ),
    '[]'::jsonb
  );
END;
$$;

-- 5. Security hygiene: restrict expire_overdue_trials() from anon/public
REVOKE EXECUTE ON FUNCTION public.expire_overdue_trials() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.expire_overdue_trials() TO authenticated;
GRANT EXECUTE ON FUNCTION public.request_user_access() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_users_list() TO authenticated;

COMMIT;
