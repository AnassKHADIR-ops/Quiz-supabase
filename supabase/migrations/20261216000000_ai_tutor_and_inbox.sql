-- ============================================================================
-- QUIZ-SUPABASE (quiz.anasskhadir.com) — AGENT IA & BOÎTE DE RÉCEPTION PROF
-- ============================================================================
-- Tables créées :
--   1. public.ai_threads : historique synchronisé (PC + Mobile) des discussions
--      de chaque étudiant avec le Tuteur IA Maths CPGE / Passerelle / ISCAE.
--   2. public.ai_inbox   : questions/photos transmises au Pr. Anass Khadir et
--      réponses directes du professeur visibles dans le tiroir IA de l'étudiant.
--
-- Sécurité RLS native via auth.uid() :
--   - Chaque étudiant ne voit et ne modifie QUE ses propres discussions/demandes.
--   - Les professeurs/admins (profiles.role IN ('teacher','admin')) ont accès
--     complet à la boîte de réception dans /dashboard.
-- ============================================================================

BEGIN;

-- 1. Discussions IA synchronisées par utilisateur
CREATE TABLE IF NOT EXISTS public.ai_threads (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  pole TEXT NOT NULL DEFAULT 'maths',
  title TEXT NOT NULL,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb,
  has_professor_reply BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_threads_user_updated
  ON public.ai_threads (user_id, updated_at DESC);

ALTER TABLE public.ai_threads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own ai_threads" ON public.ai_threads;
CREATE POLICY "Users manage own ai_threads" ON public.ai_threads
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 2. Boîte de réception Professeur (escalades, essais d'exercices & réponses)
CREATE TABLE IF NOT EXISTS public.ai_inbox (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  student_email TEXT NOT NULL,
  student_phone TEXT NOT NULL DEFAULT '',
  branch TEXT NOT NULL DEFAULT 'CPGE',
  pole TEXT NOT NULL DEFAULT 'maths',
  reason TEXT NOT NULL DEFAULT 'blocage' CHECK (reason IN ('essai', 'blocage', 'probleme')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'resolved')),
  student_message TEXT NOT NULL,
  ai_summary TEXT,
  image_data_url TEXT,
  current_path TEXT,
  professor_replies JSONB NOT NULL DEFAULT '[]'::jsonb,
  student_unread BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  resolved_by TEXT
);

CREATE INDEX IF NOT EXISTS idx_ai_inbox_status_created
  ON public.ai_inbox (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ai_inbox_user_created
  ON public.ai_inbox (user_id, created_at DESC);

ALTER TABLE public.ai_inbox ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students read own ai_inbox" ON public.ai_inbox;
CREATE POLICY "Students read own ai_inbox" ON public.ai_inbox
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Students insert own ai_inbox" ON public.ai_inbox;
CREATE POLICY "Students insert own ai_inbox" ON public.ai_inbox
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Students mark own ai_inbox read" ON public.ai_inbox;
CREATE POLICY "Students mark own ai_inbox read" ON public.ai_inbox
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Teachers full access ai_inbox" ON public.ai_inbox;
CREATE POLICY "Teachers full access ai_inbox" ON public.ai_inbox
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin')
    )
  );

COMMIT;
