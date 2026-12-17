-- ============================================================================
-- QUIZ-SUPABASE (quiz.anasskhadir.com) — SUIVI PERSONNALISÉ & MAÎTRISE PAR CHAPITRE
-- ============================================================================
-- Table créée :
--   public.student_chapter_progress
--     Stocke pour chaque étudiant inscrit (user_id) et pour chaque chapitre de sa filière :
--       - mastery_level : niveau d'auto-évaluation (0 = Non évalué, 1 = Faible,
--                         2 = Moyen, 3 = Bien acquis, 4 = Fort / Maîtrisé)
--       - checked_items : tableau JSON des cases cochées du programme du chapitre
--       - custom_tasks  : tableau JSON des exercices / points personnels à traiter
--                         ajoutés librement par l'étudiant ({ id, text, kind, done, createdAt })
--       - personal_note : bloc-notes personnel libre sur le chapitre
--
-- Sécurité RLS native via auth.uid() :
--   - Chaque étudiant possède son propre espace isolé : il lit et modifie uniquement ses lignes.
--   - Les professeurs/admins peuvent consulter la progression à des fins de suivi pédagogique.
-- ============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.student_chapter_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  branch_id TEXT NOT NULL,
  chapter_key TEXT NOT NULL,
  chapter_title TEXT NOT NULL DEFAULT '',
  mastery_level SMALLINT NOT NULL DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 4),
  checked_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  custom_tasks JSONB NOT NULL DEFAULT '[]'::jsonb,
  personal_note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_student_chapter_progress UNIQUE (user_id, branch_id, chapter_key)
);

CREATE INDEX IF NOT EXISTS idx_student_chapter_progress_user_branch
  ON public.student_chapter_progress (user_id, branch_id);

CREATE INDEX IF NOT EXISTS idx_student_chapter_progress_user_updated
  ON public.student_chapter_progress (user_id, updated_at DESC);

CREATE OR REPLACE FUNCTION public.touch_student_chapter_progress_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_student_chapter_progress_updated_at
  ON public.student_chapter_progress;

CREATE TRIGGER trg_student_chapter_progress_updated_at
  BEFORE UPDATE ON public.student_chapter_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_student_chapter_progress_updated_at();

ALTER TABLE public.student_chapter_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students manage own chapter progress" ON public.student_chapter_progress;
CREATE POLICY "Students manage own chapter progress" ON public.student_chapter_progress
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Teachers read student chapter progress" ON public.student_chapter_progress;
CREATE POLICY "Teachers read student chapter progress" ON public.student_chapter_progress
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin')
    )
  );

GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_chapter_progress TO authenticated;

COMMIT;
