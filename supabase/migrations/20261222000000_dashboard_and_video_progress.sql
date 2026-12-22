-- ============================================================================
-- QUIZ-SUPABASE (quiz.anasskhadir.com)
-- Migration idempotente :
--   1. Extension de public.student_chapter_progress (is_completed, completed_at)
--   2. Création de public.student_video_progress (reprise vidéo façon YouTube)
-- ============================================================================
-- Entièrement ré-exécutable sans erreur (42710 / 42P07 / 42701).
-- Sécurité RLS native via auth.uid() : chaque étudiant est strictement isolé.
-- ============================================================================

BEGIN;

-- 1. Extension de student_chapter_progress
ALTER TABLE IF EXISTS public.student_chapter_progress
  ADD COLUMN IF NOT EXISTS is_completed BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE IF EXISTS public.student_chapter_progress
  ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_student_chapter_progress_user_branch
  ON public.student_chapter_progress (user_id, branch_id);

CREATE INDEX IF NOT EXISTS idx_student_chapter_progress_user_completed
  ON public.student_chapter_progress (user_id, branch_id, is_completed);

-- 2. Table student_video_progress
CREATE TABLE IF NOT EXISTS public.student_video_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  video_key TEXT NOT NULL,
  video_url TEXT NOT NULL DEFAULT '',
  video_title TEXT NOT NULL DEFAULT '',
  chapter_key TEXT NOT NULL DEFAULT '',
  branch_id TEXT NOT NULL DEFAULT '',
  position_seconds DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (position_seconds >= 0),
  duration_seconds DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  progress_percent DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  last_watched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_student_video_progress UNIQUE (user_id, video_key)
);

CREATE INDEX IF NOT EXISTS idx_student_video_progress_user_recent
  ON public.student_video_progress (user_id, last_watched_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_video_progress_user_branch
  ON public.student_video_progress (user_id, branch_id);

CREATE OR REPLACE FUNCTION public.touch_student_video_progress_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_student_video_progress_updated_at
  ON public.student_video_progress;

CREATE TRIGGER trg_student_video_progress_updated_at
  BEFORE UPDATE ON public.student_video_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_student_video_progress_updated_at();

ALTER TABLE public.student_video_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students manage own video progress" ON public.student_video_progress;
CREATE POLICY "Students manage own video progress" ON public.student_video_progress
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Teachers read student video progress" ON public.student_video_progress;
CREATE POLICY "Teachers read student video progress" ON public.student_video_progress
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin')
    )
  );

REVOKE ALL ON public.student_video_progress FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_video_progress TO authenticated;

COMMIT;
