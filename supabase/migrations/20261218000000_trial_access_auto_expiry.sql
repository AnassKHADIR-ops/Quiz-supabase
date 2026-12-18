-- ============================================================================
-- Migration: Trial Access with Automatic Expiration + Auto-Revocation
-- Project:   Quiz-supabase (quiz.anasskhadir.com)
-- Date:      2026-12-18
-- ============================================================================
-- Features:
--   1. Adds trial columns (`trial_started_at`, `trial_expires_at`, `trial_days`)
--      to `public.profiles`.
--   2. Automatically revokes overdue trial students (`expire_overdue_trials()`)
--      whenever:
--        - an approved trial student loads their session (`sync_my_access_status()`),
--        - an admin loads the user list (`get_users_list()`),
--        - or every 15 minutes via pg_cron if enabled on the project.
--   3. Enforces trial expiration directly inside `public.is_approved_user()`
--      so RLS policies and RPCs immediately block access at the exact deadline,
--      even before any cron runs.
--   4. Adds staff-only RPCs `grant_trial_access(p_user_id, p_days)` and
--      `grant_trial_by_email(p_email, p_days)` to transfer existing validated
--      students or new accounts into the Trial section with a fixed duration.
-- ============================================================================

BEGIN;

-- 1. Add trial tracking columns to public.profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS trial_started_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS trial_expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS trial_days INTEGER;

CREATE INDEX IF NOT EXISTS idx_profiles_active_trials
  ON public.profiles (trial_expires_at)
  WHERE status = 'approved' AND trial_expires_at IS NOT NULL;

-- 2. Protect trial columns from unauthorized edits by students
CREATE OR REPLACE FUNCTION public.prevent_profile_privilege_change()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF (
       NEW.role <> OLD.role
       OR NEW.status <> OLD.status
       OR NEW.approved_at IS DISTINCT FROM OLD.approved_at
       OR NEW.revoked_at IS DISTINCT FROM OLD.revoked_at
       OR NEW.trial_started_at IS DISTINCT FROM OLD.trial_started_at
       OR NEW.trial_expires_at IS DISTINCT FROM OLD.trial_expires_at
       OR NEW.trial_days IS DISTINCT FROM OLD.trial_days
     )
     AND current_user NOT IN ('postgres', 'service_role', 'supabase_admin')
     AND NOT public.is_staff()
  THEN
    RAISE EXCEPTION 'Roles, access status and trial period can only be modified by an administrator';
  END IF;
  RETURN NEW;
END;
$$;

-- 3. Enforce trial expiration immediately in is_approved_user() (used by RLS & RPCs)
CREATE OR REPLACE FUNCTION public.is_approved_user(p_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = p_user_id
      AND (
        role IN ('teacher', 'admin')
        OR (
          status = 'approved'
          AND (trial_expires_at IS NULL OR trial_expires_at > now())
        )
      )
  );
$$;

-- 4. Automatic bulk expiration helper: flips all overdue trials to 'revoked'
CREATE OR REPLACE FUNCTION public.expire_overdue_trials()
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_count INTEGER := 0;
BEGIN
  UPDATE public.profiles
  SET status = 'revoked',
      revoked_at = COALESCE(trial_expires_at, now()),
      updated_at = now()
  WHERE role = 'student'
    AND status = 'approved'
    AND trial_expires_at IS NOT NULL
    AND trial_expires_at <= now();

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

-- 5. Self-sync RPC called when a student loads/refreshes their profile:
--    if their own trial deadline has passed, immediately revokes them in DB.
CREATE OR REPLACE FUNCTION public.sync_my_access_status()
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_profile public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN NULL;
  END IF;

  UPDATE public.profiles
  SET status = 'revoked',
      revoked_at = COALESCE(trial_expires_at, now()),
      updated_at = now()
  WHERE id = auth.uid()
    AND role = 'student'
    AND status = 'approved'
    AND trial_expires_at IS NOT NULL
    AND trial_expires_at <= now();

  SELECT * INTO v_profile
  FROM public.profiles
  WHERE id = auth.uid();

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  RETURN to_jsonb(v_profile);
END;
$$;

-- 6. Update approve_user(): permanent approval clears any trial fields
CREATE OR REPLACE FUNCTION public.approve_user(p_user_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
DECLARE
  v_user public.profiles;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  UPDATE auth.users
  SET email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
  WHERE id = p_user_id;

  UPDATE public.profiles
  SET status = 'approved',
      approved_at = now(),
      revoked_at = NULL,
      trial_started_at = NULL,
      trial_expires_at = NULL,
      trial_days = NULL,
      updated_at = now()
  WHERE id = p_user_id
  RETURNING * INTO v_user;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'User not found';
  END IF;

  RETURN jsonb_build_object(
    'id', v_user.id,
    'full_name', v_user.full_name,
    'email', v_user.email,
    'role', v_user.role,
    'status', v_user.status,
    'approved_at', v_user.approved_at,
    'revoked_at', v_user.revoked_at,
    'trial_started_at', v_user.trial_started_at,
    'trial_expires_at', v_user.trial_expires_at,
    'trial_days', v_user.trial_days
  );
END;
$$;

-- 7. Update quick_approve_by_email(): permanent approval clears trial fields
CREATE OR REPLACE FUNCTION public.quick_approve_by_email(p_email TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
DECLARE
  v_clean_email TEXT;
  v_auth_user auth.users;
  v_profile public.profiles;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  v_clean_email := lower(trim(coalesce(p_email, '')));
  IF v_clean_email = '' THEN
    RAISE EXCEPTION 'Veuillez saisir une adresse e-mail valide.';
  END IF;

  SELECT * INTO v_auth_user
  FROM auth.users
  WHERE lower(email) = v_clean_email
  ORDER BY created_at DESC
  LIMIT 1;

  IF NOT FOUND THEN
    SELECT * INTO v_profile
    FROM public.profiles
    WHERE lower(email) = v_clean_email
    LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Aucun compte trouvé avec l''adresse "%". L''étudiant doit d''abord créer un compte sur la plateforme.', v_clean_email;
    END IF;

    UPDATE public.profiles
    SET status = 'approved',
        approved_at = now(),
        revoked_at = NULL,
        trial_started_at = NULL,
        trial_expires_at = NULL,
        trial_days = NULL,
        updated_at = now()
    WHERE id = v_profile.id
    RETURNING * INTO v_profile;

    RETURN to_jsonb(v_profile);
  END IF;

  UPDATE auth.users
  SET email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
  WHERE id = v_auth_user.id;

  INSERT INTO public.profiles (
    id, full_name, email, phone, role, status,
    approved_at, revoked_at, trial_started_at, trial_expires_at, trial_days,
    created_at, updated_at
  )
  VALUES (
    v_auth_user.id,
    coalesce(nullif(trim(v_auth_user.raw_user_meta_data ->> 'full_name'), ''), split_part(v_auth_user.email, '@', 1), 'Étudiant'),
    v_auth_user.email,
    nullif(trim(v_auth_user.raw_user_meta_data ->> 'phone'), ''),
    'student',
    'approved',
    now(),
    NULL,
    NULL,
    NULL,
    NULL,
    coalesce(v_auth_user.created_at, now()),
    now()
  )
  ON CONFLICT (id) DO UPDATE
  SET status = 'approved',
      approved_at = now(),
      revoked_at = NULL,
      trial_started_at = NULL,
      trial_expires_at = NULL,
      trial_days = NULL,
      updated_at = now()
  RETURNING * INTO v_profile;

  RETURN to_jsonb(v_profile);
END;
$$;

-- 8. NEW RPC: Grant or transfer a student into Trial Access for N days
--    Works for ALREADY APPROVED students (transfer to trial), trial extensions,
--    pending, or revoked students!
CREATE OR REPLACE FUNCTION public.grant_trial_access(
  p_user_id UUID,
  p_days INTEGER DEFAULT 7
)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
DECLARE
  v_days INTEGER;
  v_now TIMESTAMPTZ := now();
  v_expires TIMESTAMPTZ;
  v_user public.profiles;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  IF p_user_id = auth.uid() THEN
    RAISE EXCEPTION 'Impossible de mettre votre propre compte administrateur en essai.';
  END IF;

  v_days := GREATEST(1, LEAST(COALESCE(p_days, 7), 365));
  v_expires := v_now + make_interval(days => v_days);

  UPDATE auth.users
  SET email_confirmed_at = COALESCE(email_confirmed_at, v_now),
      updated_at = v_now
  WHERE id = p_user_id;

  UPDATE public.profiles
  SET status = 'approved',
      approved_at = COALESCE(approved_at, v_now),
      revoked_at = NULL,
      trial_started_at = v_now,
      trial_expires_at = v_expires,
      trial_days = v_days,
      updated_at = v_now
  WHERE id = p_user_id
    AND role = 'student'
  RETURNING * INTO v_user;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Étudiant introuvable ou compte administrateur protégé.';
  END IF;

  RETURN to_jsonb(v_user);
END;
$$;

-- 9. NEW RPC: Grant Trial Access directly by Email (1-click from WhatsApp)
CREATE OR REPLACE FUNCTION public.grant_trial_by_email(
  p_email TEXT,
  p_days INTEGER DEFAULT 7
)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
DECLARE
  v_clean_email TEXT;
  v_days INTEGER;
  v_now TIMESTAMPTZ := now();
  v_expires TIMESTAMPTZ;
  v_auth_user auth.users;
  v_profile public.profiles;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  v_clean_email := lower(trim(coalesce(p_email, '')));
  IF v_clean_email = '' THEN
    RAISE EXCEPTION 'Veuillez saisir une adresse e-mail valide.';
  END IF;

  v_days := GREATEST(1, LEAST(COALESCE(p_days, 7), 365));
  v_expires := v_now + make_interval(days => v_days);

  SELECT * INTO v_auth_user
  FROM auth.users
  WHERE lower(email) = v_clean_email
  ORDER BY created_at DESC
  LIMIT 1;

  IF NOT FOUND THEN
    SELECT * INTO v_profile
    FROM public.profiles
    WHERE lower(email) = v_clean_email
    LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Aucun compte trouvé avec l''adresse "%". L''étudiant doit d''abord créer un compte sur la plateforme.', v_clean_email;
    END IF;

    IF v_profile.role IN ('teacher', 'admin') THEN
      RAISE EXCEPTION 'Impossible de mettre un compte administrateur en essai.';
    END IF;

    UPDATE public.profiles
    SET status = 'approved',
        approved_at = COALESCE(approved_at, v_now),
        revoked_at = NULL,
        trial_started_at = v_now,
        trial_expires_at = v_expires,
        trial_days = v_days,
        updated_at = v_now
    WHERE id = v_profile.id
    RETURNING * INTO v_profile;

    RETURN to_jsonb(v_profile);
  END IF;

  UPDATE auth.users
  SET email_confirmed_at = COALESCE(email_confirmed_at, v_now),
      updated_at = v_now
  WHERE id = v_auth_user.id;

  INSERT INTO public.profiles (
    id, full_name, email, phone, role, status,
    approved_at, revoked_at, trial_started_at, trial_expires_at, trial_days,
    created_at, updated_at
  )
  VALUES (
    v_auth_user.id,
    coalesce(nullif(trim(v_auth_user.raw_user_meta_data ->> 'full_name'), ''), split_part(v_auth_user.email, '@', 1), 'Étudiant'),
    v_auth_user.email,
    nullif(trim(v_auth_user.raw_user_meta_data ->> 'phone'), ''),
    'student',
    'approved',
    v_now,
    NULL,
    v_now,
    v_expires,
    v_days,
    coalesce(v_auth_user.created_at, v_now),
    v_now
  )
  ON CONFLICT (id) DO UPDATE
  SET status = 'approved',
      approved_at = COALESCE(public.profiles.approved_at, v_now),
      revoked_at = NULL,
      trial_started_at = v_now,
      trial_expires_at = v_expires,
      trial_days = v_days,
      updated_at = v_now
  RETURNING * INTO v_profile;

  RETURN to_jsonb(v_profile);
END;
$$;

-- 10. Update get_users_list(): auto-expire overdue trials first & include trial metadata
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
            WHEN p.status = 'approved' AND p.trial_expires_at IS NOT NULL AND p.trial_expires_at > now() THEN 0
            WHEN p.status = 'approved' THEN 1
            WHEN p.status = 'pending' THEN 2
            WHEN p.status = 'revoked' THEN 3
            ELSE 4
          END,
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

-- 11. Grant execute permissions to authenticated users
GRANT EXECUTE ON FUNCTION public.expire_overdue_trials() TO authenticated;
GRANT EXECUTE ON FUNCTION public.sync_my_access_status() TO authenticated;
GRANT EXECUTE ON FUNCTION public.grant_trial_access(UUID, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.grant_trial_by_email(TEXT, INTEGER) TO authenticated;

-- 12. Optional pg_cron schedule (runs silently if pg_cron is enabled in Supabase)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.unschedule('expire-overdue-student-trials');
    PERFORM cron.schedule(
      'expire-overdue-student-trials',
      '*/15 * * * *',
      $cron$SELECT public.expire_overdue_trials();$cron$
    );
  END IF;
EXCEPTION WHEN OTHERS THEN
  -- pg_cron not enabled on this tier; sync_my_access_status() + is_approved_user()
  -- still guarantee immediate automatic expiration with zero manual work.
  NULL;
END;
$$;

COMMIT;
