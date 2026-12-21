-- ============================================================================
-- Migration: Unified Notifications System (Telegram, Email J+1, WhatsApp)
-- Project:   Quiz-supabase (quiz.anasskhadir.com)
-- Date:      2026-12-21
-- ============================================================================
-- Features:
--   1. Adds `followup_j1_sent_at` on `public.profiles` to guarantee idempotent
--      email follow-ups 24h after student registration.
--   2. Protects `followup_j1_sent_at` inside `prevent_profile_privilege_change()`.
--   3. Creates `public.notification_logs` (staff-only read/write via RLS) to
--      audit every Telegram, Email J+1, Email Approval/Trial, and WhatsApp alert.
--   4. Exposes staff-only RPCs:
--        - `get_pending_j1_followups()` : lists students registered >= 24h ago
--          whose J+1 email has not been sent yet.
--        - `mark_j1_followup_sent(p_user_id)` : marks a student as notified.
-- ============================================================================

BEGIN;

-- 1. Track J+1 follow-up email on public.profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS followup_j1_sent_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_profiles_pending_j1_followup
  ON public.profiles (created_at)
  WHERE role = 'student' AND followup_j1_sent_at IS NULL;

-- 2. Protect privileged columns (including followup_j1_sent_at) from student edits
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
       OR NEW.followup_j1_sent_at IS DISTINCT FROM OLD.followup_j1_sent_at
     )
     AND current_user NOT IN ('postgres', 'service_role', 'supabase_admin')
     AND NOT public.is_staff()
  THEN
    RAISE EXCEPTION 'Roles, access status, trial period and notification flags can only be modified by an administrator';
  END IF;
  RETURN NEW;
END;
$$;

-- 3. Audit log table for all notifications
CREATE TABLE IF NOT EXISTS public.notification_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  recipient_email TEXT,
  recipient_phone TEXT,
  channel TEXT NOT NULL CHECK (channel IN ('telegram', 'email', 'whatsapp')),
  event_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('sent', 'skipped', 'failed')),
  error_message TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notification_logs_created
  ON public.notification_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notification_logs_user_event
  ON public.notification_logs (user_id, event_type, created_at DESC);

ALTER TABLE public.notification_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Staff manage notification_logs" ON public.notification_logs;
CREATE POLICY "Staff manage notification_logs" ON public.notification_logs
  FOR ALL
  TO authenticated
  USING (public.is_staff())
  WITH CHECK (public.is_staff());

-- 4. Staff RPC: list students registered >= 24 hours ago without J+1 email sent
CREATE OR REPLACE FUNCTION public.get_pending_j1_followups(p_limit INTEGER DEFAULT 100)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_lim INTEGER;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  v_lim := GREATEST(1, LEAST(COALESCE(p_limit, 100), 250));

  RETURN COALESCE(
    (
      SELECT jsonb_agg(
        jsonb_build_object(
          'id', p.id,
          'full_name', p.full_name,
          'email', p.email,
          'phone', p.phone,
          'status', p.status,
          'created_at', p.created_at,
          'followup_j1_sent_at', p.followup_j1_sent_at
        )
        ORDER BY p.created_at ASC
      )
      FROM (
        SELECT id, full_name, email, phone, status, created_at, followup_j1_sent_at
        FROM public.profiles
        WHERE role = 'student'
          AND status IN ('pending', 'approved')
          AND email IS NOT NULL
          AND trim(email) <> ''
          AND lower(email) NOT LIKE '%@example.%'
          AND lower(email) NOT LIKE '%@test.com'
          AND lower(email) NOT LIKE 'td-verify%'
          AND followup_j1_sent_at IS NULL
          AND created_at <= now() - interval '24 hours'
          AND created_at >= now() - interval '7 days'
        ORDER BY created_at DESC
        LIMIT v_lim
      ) p
    ),
    '[]'::jsonb
  );
END;
$$;

-- 5. Staff RPC: mark a student's J+1 follow-up email as sent
CREATE OR REPLACE FUNCTION public.mark_j1_followup_sent(p_user_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Administrator access required';
  END IF;

  UPDATE public.profiles
  SET followup_j1_sent_at = now(),
      updated_at = now()
  WHERE id = p_user_id;
END;
$$;

-- 6. Permissions
REVOKE EXECUTE ON FUNCTION public.get_pending_j1_followups(INTEGER) FROM public, anon;
REVOKE EXECUTE ON FUNCTION public.mark_j1_followup_sent(UUID) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_pending_j1_followups(INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.mark_j1_followup_sent(UUID) TO authenticated;

COMMIT;
