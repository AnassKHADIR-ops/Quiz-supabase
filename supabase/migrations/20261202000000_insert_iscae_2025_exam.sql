-- ============================================================================
-- Migration: Insert / Sync Concours ISCAE 2025 (20 questions + solutions)
-- Project:   Quiz-supabase (quiz.anasskhadir.com)
-- Source:    iscae-2025.pdf (officiel, audité et vérifié KaTeX strict)
-- Idempotent: Peut être exécuté plusieurs fois sans créer de doublons.
-- ============================================================================

DO $iscae2025$
DECLARE
  v_school_id uuid;
  v_subject_id uuid;
  v_exam_id uuid;
  v_question_id uuid;
  v_choice_id uuid;
BEGIN
  -- 1. Récupérer ou créer l'école ISCAE
  SELECT id INTO v_school_id FROM public.schools WHERE lower(name) = 'iscae' LIMIT 1;
  IF v_school_id IS NULL THEN
    INSERT INTO public.schools (name, type, description, icon)
    VALUES (
      'ISCAE',
      'bac_plus_2',
      'Préparez le concours d''accès à la Grande École de Commerce du Maroc (Groupe ISCAE). QCM officiels corrigés en mathématiques.',
      '🎓'
    )
    RETURNING id INTO v_school_id;
  END IF;

  -- 2. Récupérer ou créer la matière Mathématiques sous ISCAE
  SELECT id INTO v_subject_id
  FROM public.subjects
  WHERE school_id = v_school_id AND lower(name) = lower('Mathématiques')
  LIMIT 1;

  IF v_subject_id IS NULL THEN
    INSERT INTO public.subjects (school_id, name, level)
    VALUES (v_school_id, 'Mathématiques', 'BAC+2')
    RETURNING id INTO v_subject_id;
  END IF;

  -- 3. Mettre à jour l'examen ISCAE 2025 existant (ou le créer s'il n'existe pas)
  SELECT id INTO v_exam_id FROM public.exams WHERE id = 'a5f4e0c0-66f0-4235-a434-2043532f71cb'::uuid;
  IF v_exam_id IS NULL THEN
    SELECT id INTO v_exam_id
    FROM public.exams
    WHERE school_id = v_school_id AND subject_id = v_subject_id AND year = 2025
    ORDER BY created_at ASC
    LIMIT 1;
  END IF;

  IF v_exam_id IS NULL THEN
    INSERT INTO public.exams (
      title, description, subject_id, school_id, year,
      duration_minutes, show_results, is_published
    ) VALUES (
      $txt$Concours d'accès à la Licence Fondamentale — Groupe ISCAE 2025$txt$,
      $txt$Épreuve officielle de Mathématiques — Concours d'accès à la Licence Fondamentale en Sciences de Gestion (Groupe ISCAE, Année 2025). 20 questions totalement indépendantes à réponse unique. Durée : 2 heures. Barème officiel : +2 bonne réponse, −1 réponse fausse, 0 pas de réponse.$txt$,
      v_subject_id, v_school_id, 2025,
      120, 'instant', true
    )
    RETURNING id INTO v_exam_id;
  ELSE
    UPDATE public.exams
    SET
      title = $txt$Concours d'accès à la Licence Fondamentale — Groupe ISCAE 2025$txt$,
      description = $txt$Épreuve officielle de Mathématiques — Concours d'accès à la Licence Fondamentale en Sciences de Gestion (Groupe ISCAE, Année 2025). 20 questions totalement indépendantes à réponse unique. Durée : 2 heures. Barème officiel : +2 bonne réponse, −1 réponse fausse, 0 pas de réponse.$txt$,
      subject_id = v_subject_id,
      school_id = v_school_id,
      year = 2025,
      duration_minutes = 120,
      show_results = 'instant',
      is_published = true
    WHERE id = v_exam_id;
  END IF;

  -- 4. Upsert des 20 questions (positions 0..19) et de leurs 5 choix (positions 0..4)
  -- ── Question 1 (Inéquations) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 0 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $S$ l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation de la variable $x$ :
$$x - 1 \leqslant \sqrt{x^2 - 3x - 4}$$
$S =$$txt$, 'single', $txt$Inéquations$txt$, $txt$1. Domaine de définition :
La racine carrée existe si et seulement si $x^2 - 3x - 4 \geqslant 0$.
Or $x^2 - 3x - 4 = (x + 1)(x - 4)$, donc le domaine est :
$$D = ]-\infty;\,-1] \cup [4;\,+\infty[$$

2. Disjonction de cas sur $D$ :
• Cas 1 : $x - 1 < 0 \iff x < 1$.
Le membre de gauche est strictement négatif alors que $\sqrt{x^2 - 3x - 4} \geqslant 0$, donc l'inéquation est toujours vérifiée sur $D \cap ]-\infty;\,1[ = ]-\infty;\,-1]$.

• Cas 2 : $x - 1 \geqslant 0 \iff x \geqslant 1$ (soit $x \geqslant 4$ sur $D$).
Les deux membres sont positifs, on peut donc élever au carré :
$$(x - 1)^2 \leqslant x^2 - 3x - 4 \iff x^2 - 2x + 1 \leqslant x^2 - 3x - 4 \iff x \leqslant -5$$
C'est incompatible avec $x \geqslant 4$, donc aucune solution dans ce cas ($S_2 = \varnothing$).

Conclusion : $S = ]-\infty;\,-1]$.
Réponse correcte : D.$txt$, 0)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $S$ l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation de la variable $x$ :
$$x - 1 \leqslant \sqrt{x^2 - 3x - 4}$$
$S =$$txt$,
      question_type = 'single',
      topic = $txt$Inéquations$txt$,
      solution_text = $txt$1. Domaine de définition :
La racine carrée existe si et seulement si $x^2 - 3x - 4 \geqslant 0$.
Or $x^2 - 3x - 4 = (x + 1)(x - 4)$, donc le domaine est :
$$D = ]-\infty;\,-1] \cup [4;\,+\infty[$$

2. Disjonction de cas sur $D$ :
• Cas 1 : $x - 1 < 0 \iff x < 1$.
Le membre de gauche est strictement négatif alors que $\sqrt{x^2 - 3x - 4} \geqslant 0$, donc l'inéquation est toujours vérifiée sur $D \cap ]-\infty;\,1[ = ]-\infty;\,-1]$.

• Cas 2 : $x - 1 \geqslant 0 \iff x \geqslant 1$ (soit $x \geqslant 4$ sur $D$).
Les deux membres sont positifs, on peut donc élever au carré :
$$(x - 1)^2 \leqslant x^2 - 3x - 4 \iff x^2 - 2x + 1 \leqslant x^2 - 3x - 4 \iff x \leqslant -5$$
C'est incompatible avec $x \geqslant 4$, donc aucune solution dans ce cas ($S_2 = \varnothing$).

Conclusion : $S = ]-\infty;\,-1]$.
Réponse correcte : D.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\varnothing$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\varnothing$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$]-\infty;\,-1] \cup [4;\,+\infty[$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$]-\infty;\,-1] \cup [4;\,+\infty[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$[1;\,+\infty[$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$[1;\,+\infty[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$]-\infty;\,-1]$$txt$, true, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$]-\infty;\,-1]$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 2 (Limites) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 1 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$$$\lim_{x \to -2} \frac{\sqrt{x^2 + 5} - \sqrt{3 - 3x}}{(x + 3)(x + 2)} =$$$txt$, 'single', $txt$Limites$txt$, $txt$Lorsque $x \to -2$, le numérateur tend vers $\sqrt{9} - \sqrt{9} = 0$ et le dénominateur tend vers $1 \times 0 = 0$ (forme indéterminée $\dfrac{0}{0}$).

Multiplions par l'expression conjuguée du numérateur :
$$\begin{aligned} \frac{\sqrt{x^2 + 5} - \sqrt{3 - 3x}}{(x + 3)(x + 2)} &= \frac{(x^2 + 5) - (3 - 3x)}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \\ &= \frac{x^2 + 3x + 2}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \\ &= \frac{(x + 1)(x + 2)}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \end{aligned}$$

Après simplification par $(x + 2)$ (pour $x \neq -2$) :
$$\lim_{x \to -2} \frac{x + 1}{(x + 3)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} = \frac{-2 + 1}{(-2 + 3)(3 + 3)} = -\frac{1}{6}$$

Réponse correcte : C.$txt$, 1)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$$$\lim_{x \to -2} \frac{\sqrt{x^2 + 5} - \sqrt{3 - 3x}}{(x + 3)(x + 2)} =$$$txt$,
      question_type = 'single',
      topic = $txt$Limites$txt$,
      solution_text = $txt$Lorsque $x \to -2$, le numérateur tend vers $\sqrt{9} - \sqrt{9} = 0$ et le dénominateur tend vers $1 \times 0 = 0$ (forme indéterminée $\dfrac{0}{0}$).

Multiplions par l'expression conjuguée du numérateur :
$$\begin{aligned} \frac{\sqrt{x^2 + 5} - \sqrt{3 - 3x}}{(x + 3)(x + 2)} &= \frac{(x^2 + 5) - (3 - 3x)}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \\ &= \frac{x^2 + 3x + 2}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \\ &= \frac{(x + 1)(x + 2)}{(x + 3)(x + 2)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} \end{aligned}$$

Après simplification par $(x + 2)$ (pour $x \neq -2$) :
$$\lim_{x \to -2} \frac{x + 1}{(x + 3)\left(\sqrt{x^2 + 5} + \sqrt{3 - 3x}\right)} = \frac{-2 + 1}{(-2 + 3)(3 + 3)} = -\frac{1}{6}$$

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$0$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-\dfrac{1}{3}$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-\dfrac{1}{3}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-\dfrac{1}{6}$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-\dfrac{1}{6}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-\infty$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-\infty$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 3 (Asymptotes) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 2 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $\mathcal{C}$ la courbe représentative dans un repère orthonormé $(Ox, Oy)$ de la fonction de la variable réelle $x$ définie par :
$$f(x) = \frac{x^3 - 3x^2 - x + 2}{x^2 - 1}$$
$\mathcal{C}$ admet pour asymptote quand $x$ tend vers $+\infty$ la droite d'équation :$txt$, 'single', $txt$Asymptotes$txt$, $txt$Effectuons la division euclidienne de $x^3 - 3x^2 - x + 2$ par $x^2 - 1$ :
$$(x^2 - 1)(x - 3) = x^3 - 3x^2 - x + 3$$

On en déduit :
$$x^3 - 3x^2 - x + 2 = (x^2 - 1)(x - 3) - 1$$

Ainsi, pour tout $x \in \mathbb{R} \setminus \{-1;\,1\}$ :
$$f(x) = x - 3 - \frac{1}{x^2 - 1}$$

Comme $\displaystyle\lim_{x \to +\infty} \left(f(x) - (x - 3)\right) = \lim_{x \to +\infty} \left(-\frac{1}{x^2 - 1}\right) = 0$, la droite d'équation $y = x - 3$ est asymptote oblique à $\mathcal{C}$ en $+\infty$.

Réponse correcte : D.$txt$, 2)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $\mathcal{C}$ la courbe représentative dans un repère orthonormé $(Ox, Oy)$ de la fonction de la variable réelle $x$ définie par :
$$f(x) = \frac{x^3 - 3x^2 - x + 2}{x^2 - 1}$$
$\mathcal{C}$ admet pour asymptote quand $x$ tend vers $+\infty$ la droite d'équation :$txt$,
      question_type = 'single',
      topic = $txt$Asymptotes$txt$,
      solution_text = $txt$Effectuons la division euclidienne de $x^3 - 3x^2 - x + 2$ par $x^2 - 1$ :
$$(x^2 - 1)(x - 3) = x^3 - 3x^2 - x + 3$$

On en déduit :
$$x^3 - 3x^2 - x + 2 = (x^2 - 1)(x - 3) - 1$$

Ainsi, pour tout $x \in \mathbb{R} \setminus \{-1;\,1\}$ :
$$f(x) = x - 3 - \frac{1}{x^2 - 1}$$

Comme $\displaystyle\lim_{x \to +\infty} \left(f(x) - (x - 3)\right) = \lim_{x \to +\infty} \left(-\frac{1}{x^2 - 1}\right) = 0$, la droite d'équation $y = x - 3$ est asymptote oblique à $\mathcal{C}$ en $+\infty$.

Réponse correcte : D.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = \dfrac{1}{2}x - 3$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = \dfrac{1}{2}x - 3$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = x + 3$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = x + 3$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = x$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = x$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = x - 3$$txt$, true, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = x - 3$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 4 (Logarithmes) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 3 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $S$ l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation de la variable $x$ :
$$\ln(x + 2)^3 - \ln x^3 > 6$$
$S =$$txt$, 'single', $txt$Logarithmes$txt$, $txt$1. Domaine de définition :
Il faut $(x + 2)^3 > 0$ (soit $x > -2$) et $x^3 > 0$ (soit $x > 0$). Le domaine est donc $D = ]0;\,+\infty[$.

2. Résolution sur $]0;\,+\infty[$ :
$$\begin{aligned} \ln(x + 2)^3 - \ln x^3 > 6 &\iff 3\ln(x + 2) - 3\ln(x) > 6 \\ &\iff \ln\left(\frac{x + 2}{x}\right) > 2 \\ &\iff \frac{x + 2}{x} > e^2 \\ &\iff 1 + \frac{2}{x} > e^2 \\ &\iff \frac{2}{x} > e^2 - 1 \end{aligned}$$

Comme $x > 0$ et $e^2 - 1 > 0$, on obtient :
$$x < \frac{2}{e^2 - 1}$$

En combinant avec $x > 0$, l'ensemble des solutions est :
$$S = \left]0;\,\frac{2}{e^2 - 1}\right[$$

Réponse correcte : B.$txt$, 3)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $S$ l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation de la variable $x$ :
$$\ln(x + 2)^3 - \ln x^3 > 6$$
$S =$$txt$,
      question_type = 'single',
      topic = $txt$Logarithmes$txt$,
      solution_text = $txt$1. Domaine de définition :
Il faut $(x + 2)^3 > 0$ (soit $x > -2$) et $x^3 > 0$ (soit $x > 0$). Le domaine est donc $D = ]0;\,+\infty[$.

2. Résolution sur $]0;\,+\infty[$ :
$$\begin{aligned} \ln(x + 2)^3 - \ln x^3 > 6 &\iff 3\ln(x + 2) - 3\ln(x) > 6 \\ &\iff \ln\left(\frac{x + 2}{x}\right) > 2 \\ &\iff \frac{x + 2}{x} > e^2 \\ &\iff 1 + \frac{2}{x} > e^2 \\ &\iff \frac{2}{x} > e^2 - 1 \end{aligned}$$

Comme $x > 0$ et $e^2 - 1 > 0$, on obtient :
$$x < \frac{2}{e^2 - 1}$$

En combinant avec $x > 0$, l'ensemble des solutions est :
$$S = \left]0;\,\frac{2}{e^2 - 1}\right[$$

Réponse correcte : B.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\left]0;\,\dfrac{2}{e^3 - 1}\right[$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\left]0;\,\dfrac{2}{e^3 - 1}\right[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\left]0;\,\dfrac{2}{e^2 - 1}\right[$$txt$, true, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\left]0;\,\dfrac{2}{e^2 - 1}\right[$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\left]0;\,\dfrac{6}{e^3}\right[$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\left]0;\,\dfrac{6}{e^3}\right[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\left]0;\,\dfrac{2}{e^3}\right[$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\left]0;\,\dfrac{2}{e^3}\right[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 5 (Systèmes exp / ln) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 4 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $S$ l'ensemble des couples $(x, y)$ de $\mathbb{R}^2$ solutions du système :
$$\begin{cases} e^{x - 1} \times e^{y - 3} = 1 \\[6pt] \ln\dfrac{x}{2} + \ln 8y = \ln 12 \end{cases}$$
$S =$$txt$, 'single', $txt$Systèmes exp / ln$txt$, $txt$1. Domaine de définition :
La présence des logarithmes impose $\dfrac{x}{2} > 0$ et $8y > 0$, soit $x > 0$ et $y > 0$.

2. Transformation du système :
• Première équation :
$$e^{x - 1} \times e^{y - 3} = 1 \iff e^{x + y - 4} = e^0 \iff x + y = 4$$

• Deuxième équation :
$$\ln\left(\frac{x}{2} \times 8y\right) = \ln 12 \iff \ln(4xy) = \ln 12 \iff 4xy = 12 \iff xy = 3$$

3. Résolution :
$x$ et $y$ sont les racines du polynôme du second degré :
$$t^2 - 4t + 3 = 0 \iff (t - 1)(t - 3) = 0$$

Les racines $1$ et $3$ étant strictement positives, les couples solutions sont $(1;\,3)$ et $(3;\,1)$.

Réponse correcte : B.$txt$, 4)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $S$ l'ensemble des couples $(x, y)$ de $\mathbb{R}^2$ solutions du système :
$$\begin{cases} e^{x - 1} \times e^{y - 3} = 1 \\[6pt] \ln\dfrac{x}{2} + \ln 8y = \ln 12 \end{cases}$$
$S =$$txt$,
      question_type = 'single',
      topic = $txt$Systèmes exp / ln$txt$,
      solution_text = $txt$1. Domaine de définition :
La présence des logarithmes impose $\dfrac{x}{2} > 0$ et $8y > 0$, soit $x > 0$ et $y > 0$.

2. Transformation du système :
• Première équation :
$$e^{x - 1} \times e^{y - 3} = 1 \iff e^{x + y - 4} = e^0 \iff x + y = 4$$

• Deuxième équation :
$$\ln\left(\frac{x}{2} \times 8y\right) = \ln 12 \iff \ln(4xy) = \ln 12 \iff 4xy = 12 \iff xy = 3$$

3. Résolution :
$x$ et $y$ sont les racines du polynôme du second degré :
$$t^2 - 4t + 3 = 0 \iff (t - 1)(t - 3) = 0$$

Les racines $1$ et $3$ étant strictement positives, les couples solutions sont $(1;\,3)$ et $(3;\,1)$.

Réponse correcte : B.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$(2;\,2)$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$(2;\,2)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$(1;\,3),\,(3;\,1)$$txt$, true, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$(1;\,3),\,(3;\,1)$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\left\{(2;\,2),\,\left(2;\,\dfrac{3}{2}\right)\right\}$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\left\{(2;\,2),\,\left(2;\,\dfrac{3}{2}\right)\right\}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\varnothing$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\varnothing$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 6 (Suites numériques) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 5 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère la suite $(u_n)$ définie par $u_0 = \dfrac{1}{2}$ et telle que pour tout entier naturel $n$ :
$$u_{n+1} = \frac{3\,u_n}{1 + 2\,u_n}$$
Indication : Vous pouvez remarquer que la suite $(v_n)$ définie par $v_n = \dfrac{u_n}{1 - u_n}$ (pour tout entier naturel $n$) est géométrique pour déduire l'expression de $v_n$ en fonction de $n$.$txt$, 'single', $txt$Suites numériques$txt$, $txt$On vérifie par récurrence que $0 < u_n < 1$ pour tout $n \in \mathbb{N}$ (car $u_0 = \dfrac{1}{2}$ et $1 - u_{n+1} = \dfrac{1 - u_n}{1 + 2u_n} > 0$), donc $v_n = \dfrac{u_n}{1 - u_n}$ est bien définie.

1. Nature de $(v_n)$ :
$$v_{n+1} = \frac{u_{n+1}}{1 - u_{n+1}} = \frac{\dfrac{3u_n}{1 + 2u_n}}{1 - \dfrac{3u_n}{1 + 2u_n}} = \frac{3u_n}{(1 + 2u_n) - 3u_n} = \frac{3u_n}{1 - u_n} = 3v_n$$
La suite $(v_n)$ est donc géométrique de raison $q = 3$ et de premier terme $v_0 = \dfrac{1/2}{1 - 1/2} = 1$, d'où $v_n = 3^n$.

2. Expression et limite de $(u_n)$ :
$$v_n = \frac{u_n}{1 - u_n} \iff u_n = \frac{v_n}{1 + v_n} = \frac{3^n}{1 + 3^n} = \frac{1}{3^{-n} + 1}$$
Donc $\displaystyle\lim_{n \to +\infty} u_n = 1$.

Réponse correcte : C.$txt$, 5)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère la suite $(u_n)$ définie par $u_0 = \dfrac{1}{2}$ et telle que pour tout entier naturel $n$ :
$$u_{n+1} = \frac{3\,u_n}{1 + 2\,u_n}$$
Indication : Vous pouvez remarquer que la suite $(v_n)$ définie par $v_n = \dfrac{u_n}{1 - u_n}$ (pour tout entier naturel $n$) est géométrique pour déduire l'expression de $v_n$ en fonction de $n$.$txt$,
      question_type = 'single',
      topic = $txt$Suites numériques$txt$,
      solution_text = $txt$On vérifie par récurrence que $0 < u_n < 1$ pour tout $n \in \mathbb{N}$ (car $u_0 = \dfrac{1}{2}$ et $1 - u_{n+1} = \dfrac{1 - u_n}{1 + 2u_n} > 0$), donc $v_n = \dfrac{u_n}{1 - u_n}$ est bien définie.

1. Nature de $(v_n)$ :
$$v_{n+1} = \frac{u_{n+1}}{1 - u_{n+1}} = \frac{\dfrac{3u_n}{1 + 2u_n}}{1 - \dfrac{3u_n}{1 + 2u_n}} = \frac{3u_n}{(1 + 2u_n) - 3u_n} = \frac{3u_n}{1 - u_n} = 3v_n$$
La suite $(v_n)$ est donc géométrique de raison $q = 3$ et de premier terme $v_0 = \dfrac{1/2}{1 - 1/2} = 1$, d'où $v_n = 3^n$.

2. Expression et limite de $(u_n)$ :
$$v_n = \frac{u_n}{1 - u_n} \iff u_n = \frac{v_n}{1 + v_n} = \frac{3^n}{1 + 3^n} = \frac{1}{3^{-n} + 1}$$
Donc $\displaystyle\lim_{n \to +\infty} u_n = 1$.

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est divergente$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est divergente$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est convergente et de limite $\dfrac{1}{2}$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est convergente et de limite $\dfrac{1}{2}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est convergente et de limite $1$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est convergente et de limite $1$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est convergente et de limite $0$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est convergente et de limite $0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 7 (Suites récurrentes) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 6 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère la suite $(u_n)$ définie par $u_0 = 1$, $u_1 = 2$ et telle que pour tout entier naturel $n$ :
$$u_{n+2} = \frac{3}{2}\,u_{n+1} - \frac{1}{2}\,u_n$$
On définit également la suite $(v_n)$ définie par $v_n = u_{n+1} - u_n$ (pour tout entier naturel $n$).$txt$, 'single', $txt$Suites récurrentes$txt$, $txt$Pour tout entier naturel $n$, exprimons $v_{n+1}$ en fonction de $v_n$ :
$$\begin{aligned} v_{n+1} &= u_{n+2} - u_{n+1} \\ &= \left(\frac{3}{2}u_{n+1} - \frac{1}{2}u_n\right) - u_{n+1} \\ &= \frac{1}{2}u_{n+1} - \frac{1}{2}u_n \\ &= \frac{1}{2}(u_{n+1} - u_n) = \frac{1}{2}v_n \end{aligned}$$

La suite $(v_n)$ est donc géométrique de raison $\dfrac{1}{2}$ (et de premier terme $v_0 = u_1 - u_0 = 1$).
On vérifie d'ailleurs que $u_0 = 1$, $u_1 = 2$, $u_2 = \dfrac{5}{2}$, donc $(u_n)$ n'est ni arithmétique ni géométrique.

Réponse correcte : C.$txt$, 6)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère la suite $(u_n)$ définie par $u_0 = 1$, $u_1 = 2$ et telle que pour tout entier naturel $n$ :
$$u_{n+2} = \frac{3}{2}\,u_{n+1} - \frac{1}{2}\,u_n$$
On définit également la suite $(v_n)$ définie par $v_n = u_{n+1} - u_n$ (pour tout entier naturel $n$).$txt$,
      question_type = 'single',
      topic = $txt$Suites récurrentes$txt$,
      solution_text = $txt$Pour tout entier naturel $n$, exprimons $v_{n+1}$ en fonction de $v_n$ :
$$\begin{aligned} v_{n+1} &= u_{n+2} - u_{n+1} \\ &= \left(\frac{3}{2}u_{n+1} - \frac{1}{2}u_n\right) - u_{n+1} \\ &= \frac{1}{2}u_{n+1} - \frac{1}{2}u_n \\ &= \frac{1}{2}(u_{n+1} - u_n) = \frac{1}{2}v_n \end{aligned}$$

La suite $(v_n)$ est donc géométrique de raison $\dfrac{1}{2}$ (et de premier terme $v_0 = u_1 - u_0 = 1$).
On vérifie d'ailleurs que $u_0 = 1$, $u_1 = 2$, $u_2 = \dfrac{5}{2}$, donc $(u_n)$ n'est ni arithmétique ni géométrique.

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est arithmétique$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est arithmétique$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est géométrique$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est géométrique$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(v_n)$ est géométrique de raison $\dfrac{1}{2}$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(v_n)$ est géométrique de raison $\dfrac{1}{2}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(v_n)$ est géométrique de raison $1$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(v_n)$ est géométrique de raison $1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 8 (Suites couplées) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 7 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère les suites $(u_n)$ et $(v_n)$ définies par $u_0 = v_0 = \dfrac{1}{2}$ et telles que pour tout entier naturel $n$ :
$$\begin{cases} u_{n+1} = 0{,}6\,u_n + 0{,}3\,v_n \\[4pt] v_{n+1} = 0{,}4\,u_n + 0{,}7\,v_n \end{cases}$$
Indication : On pourra considérer les suites $(a_n)$ et $(b_n)$ définies pour tout entier naturel $n$ par :
$$\begin{cases} a_n = u_n + v_n \\ b_n = 4\,u_n - 3\,v_n \end{cases}$$
puis remarquer que $(a_n)$ est constante et $(b_n)$ est géométrique pour exprimer $u_n$ et $v_n$ en fonction de $n$.$txt$, 'single', $txt$Suites couplées$txt$, $txt$1. Étude de $(a_n)$ :
$$a_{n+1} = u_{n+1} + v_{n+1} = (0{,}6 + 0{,}4)u_n + (0{,}3 + 0{,}7)v_n = u_n + v_n = a_n$$
La suite $(a_n)$ est constante : $a_n = a_0 = u_0 + v_0 = 1$.

2. Étude de $(b_n)$ :
$$\begin{aligned} b_{n+1} &= 4(0{,}6u_n + 0{,}3v_n) - 3(0{,}4u_n + 0{,}7v_n) \\ &= 1{,}2u_n - 0{,}9v_n = 0{,}3(4u_n - 3v_n) = 0{,}3\,b_n \end{aligned}$$
Donc $(b_n)$ est géométrique de raison $0{,}3$ et de premier terme $b_0 = 4\left(\dfrac{1}{2}\right) - 3\left(\dfrac{1}{2}\right) = \dfrac{1}{2}$, soit $b_n = \dfrac{1}{2}(0{,}3)^n$.

3. Expression et limites de $(u_n)$ et $(v_n)$ :
En calculant $3a_n + b_n = 7u_n$ :
$$u_n = \frac{3}{7} + \frac{1}{14}(0{,}3)^n \xrightarrow[n \to +\infty]{} \frac{3}{7}$$
Et $v_n = 1 - u_n \xrightarrow[n \to +\infty]{} \dfrac{4}{7} \neq \dfrac{1}{2}$.

Réponse correcte : D.$txt$, 7)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère les suites $(u_n)$ et $(v_n)$ définies par $u_0 = v_0 = \dfrac{1}{2}$ et telles que pour tout entier naturel $n$ :
$$\begin{cases} u_{n+1} = 0{,}6\,u_n + 0{,}3\,v_n \\[4pt] v_{n+1} = 0{,}4\,u_n + 0{,}7\,v_n \end{cases}$$
Indication : On pourra considérer les suites $(a_n)$ et $(b_n)$ définies pour tout entier naturel $n$ par :
$$\begin{cases} a_n = u_n + v_n \\ b_n = 4\,u_n - 3\,v_n \end{cases}$$
puis remarquer que $(a_n)$ est constante et $(b_n)$ est géométrique pour exprimer $u_n$ et $v_n$ en fonction de $n$.$txt$,
      question_type = 'single',
      topic = $txt$Suites couplées$txt$,
      solution_text = $txt$1. Étude de $(a_n)$ :
$$a_{n+1} = u_{n+1} + v_{n+1} = (0{,}6 + 0{,}4)u_n + (0{,}3 + 0{,}7)v_n = u_n + v_n = a_n$$
La suite $(a_n)$ est constante : $a_n = a_0 = u_0 + v_0 = 1$.

2. Étude de $(b_n)$ :
$$\begin{aligned} b_{n+1} &= 4(0{,}6u_n + 0{,}3v_n) - 3(0{,}4u_n + 0{,}7v_n) \\ &= 1{,}2u_n - 0{,}9v_n = 0{,}3(4u_n - 3v_n) = 0{,}3\,b_n \end{aligned}$$
Donc $(b_n)$ est géométrique de raison $0{,}3$ et de premier terme $b_0 = 4\left(\dfrac{1}{2}\right) - 3\left(\dfrac{1}{2}\right) = \dfrac{1}{2}$, soit $b_n = \dfrac{1}{2}(0{,}3)^n$.

3. Expression et limites de $(u_n)$ et $(v_n)$ :
En calculant $3a_n + b_n = 7u_n$ :
$$u_n = \frac{3}{7} + \frac{1}{14}(0{,}3)^n \xrightarrow[n \to +\infty]{} \frac{3}{7}$$
Et $v_n = 1 - u_n \xrightarrow[n \to +\infty]{} \dfrac{4}{7} \neq \dfrac{1}{2}$.

Réponse correcte : D.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est divergente$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est divergente$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(v_n)$ est divergente$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(v_n)$ est divergente$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(v_n)$ est convergente et de limite $\dfrac{1}{2}$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(v_n)$ est convergente et de limite $\dfrac{1}{2}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$La suite $(u_n)$ est convergente et de limite $\dfrac{3}{7}$$txt$, true, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$La suite $(u_n)$ est convergente et de limite $\dfrac{3}{7}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 9 (Calcul intégral) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 8 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On s'intéresse à l'intégrale suivante :
$$I_n = \int_1^2 \frac{t^{n-1}\ln(t)}{(t^n + 1)^2}\,dt$$
$n$ étant un entier strictement positif. On peut affirmer que :
Indication : On pourra faire une intégration par parties avec $u(t) = \ln(t)$ et $v'(t) = \dfrac{t^{n-1}}{(t^n + 1)^2}$, puis écrire que $\dfrac{1}{t(t^n + 1)} = -\dfrac{t^{n-1}}{t^n + 1} + \dfrac{1}{t}$.$txt$, 'single', $txt$Calcul intégral$txt$, $txt$1. Intégration par parties :
Posons $u(t) = \ln(t)$ (donc $u'(t) = \dfrac{1}{t}$) et $v'(t) = \dfrac{t^{n-1}}{(t^n + 1)^2}$ (une primitive est $v(t) = -\dfrac{1}{n(t^n + 1)}$).
$$I_n = \left[-\frac{\ln(t)}{n(t^n + 1)}\right]_1^2 + \frac{1}{n}\int_1^2 \frac{1}{t(t^n + 1)}\,dt = -\frac{\ln(2)}{n(2^n + 1)} + \frac{1}{n}\int_1^2 \frac{1}{t(t^n + 1)}\,dt$$

2. Calcul de l'intégrale restante via l'indication :
$$\begin{aligned} \int_1^2 \frac{1}{t(t^n + 1)}\,dt &= \int_1^2 \left(-\frac{t^{n-1}}{t^n + 1} + \frac{1}{t}\right)dt \\ &= \left[-\frac{1}{n}\ln(t^n + 1) + \ln(t)\right]_1^2 \\ &= -\frac{1}{n}\ln(2^n + 1) + \ln(2) + \frac{1}{n}\ln(2) \\ &= \frac{1}{n}\left((n + 1)\ln(2) - \ln(2^n + 1)\right) \\ &= \frac{1}{n}\ln\left(\frac{2^{n+1}}{2^n + 1}\right) = \ln\left(\sqrt[n]{\frac{2^{n+1}}{2^n + 1}}\right) \end{aligned}$$

3. Conclusion :
$$I_n = -\frac{\ln(2)}{n(2^n + 1)} + \frac{1}{n}\ln\left(\sqrt[n]{\frac{2^{n+1}}{2^n + 1}}\right)$$

Réponse correcte : A.$txt$, 8)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On s'intéresse à l'intégrale suivante :
$$I_n = \int_1^2 \frac{t^{n-1}\ln(t)}{(t^n + 1)^2}\,dt$$
$n$ étant un entier strictement positif. On peut affirmer que :
Indication : On pourra faire une intégration par parties avec $u(t) = \ln(t)$ et $v'(t) = \dfrac{t^{n-1}}{(t^n + 1)^2}$, puis écrire que $\dfrac{1}{t(t^n + 1)} = -\dfrac{t^{n-1}}{t^n + 1} + \dfrac{1}{t}$.$txt$,
      question_type = 'single',
      topic = $txt$Calcul intégral$txt$,
      solution_text = $txt$1. Intégration par parties :
Posons $u(t) = \ln(t)$ (donc $u'(t) = \dfrac{1}{t}$) et $v'(t) = \dfrac{t^{n-1}}{(t^n + 1)^2}$ (une primitive est $v(t) = -\dfrac{1}{n(t^n + 1)}$).
$$I_n = \left[-\frac{\ln(t)}{n(t^n + 1)}\right]_1^2 + \frac{1}{n}\int_1^2 \frac{1}{t(t^n + 1)}\,dt = -\frac{\ln(2)}{n(2^n + 1)} + \frac{1}{n}\int_1^2 \frac{1}{t(t^n + 1)}\,dt$$

2. Calcul de l'intégrale restante via l'indication :
$$\begin{aligned} \int_1^2 \frac{1}{t(t^n + 1)}\,dt &= \int_1^2 \left(-\frac{t^{n-1}}{t^n + 1} + \frac{1}{t}\right)dt \\ &= \left[-\frac{1}{n}\ln(t^n + 1) + \ln(t)\right]_1^2 \\ &= -\frac{1}{n}\ln(2^n + 1) + \ln(2) + \frac{1}{n}\ln(2) \\ &= \frac{1}{n}\left((n + 1)\ln(2) - \ln(2^n + 1)\right) \\ &= \frac{1}{n}\ln\left(\frac{2^{n+1}}{2^n + 1}\right) = \ln\left(\sqrt[n]{\frac{2^{n+1}}{2^n + 1}}\right) \end{aligned}$$

3. Conclusion :
$$I_n = -\frac{\ln(2)}{n(2^n + 1)} + \frac{1}{n}\ln\left(\sqrt[n]{\frac{2^{n+1}}{2^n + 1}}\right)$$

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$I_n = -\dfrac{\ln(2)}{n(2^n + 1)} + \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$I_n = -\dfrac{\ln(2)}{n(2^n + 1)} + \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$I_n = \dfrac{\ln(2)}{n(2^n + 1)} - \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$I_n = \dfrac{\ln(2)}{n(2^n + 1)} - \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$I_n = \dfrac{\ln(2)}{n(2^n + 1)} - \ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$I_n = \dfrac{\ln(2)}{n(2^n + 1)} - \ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$I_n = \dfrac{\ln(2)}{(2^n + 1)} + \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$I_n = \dfrac{\ln(2)}{(2^n + 1)} + \dfrac{1}{n}\ln\left(\sqrt[n]{\dfrac{2^{n+1}}{2^n + 1}}\right)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 10 (Dérivation & Tangente) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 9 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère la fonction :
$$f(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}$$
définie sur l'ensemble des réels et de courbe représentative $C_f$. L'équation de la tangente à $C_f$ au point d'abscisse $0$ est donnée par :$txt$, 'single', $txt$Dérivation & Tangente$txt$, $txt$1. Valeur en $0$ :
$$f(0) = \frac{e^0 - e^0}{e^0 + e^0} = \frac{0}{2} = 0$$

2. Calcul de la dérivée :
$$f'(x) = \frac{(e^x + e^{-x})(e^x + e^{-x}) - (e^x - e^{-x})(e^x - e^{-x})}{(e^x + e^{-x})^2} = \frac{4}{(e^x + e^{-x})^2}$$
D'où $f'(0) = \dfrac{4}{(1 + 1)^2} = 1$.

3. Équation de la tangente en $0$ :
$$y = f'(0)(x - 0) + f(0) = x$$

Réponse correcte : A.$txt$, 9)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère la fonction :
$$f(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}$$
définie sur l'ensemble des réels et de courbe représentative $C_f$. L'équation de la tangente à $C_f$ au point d'abscisse $0$ est donnée par :$txt$,
      question_type = 'single',
      topic = $txt$Dérivation & Tangente$txt$,
      solution_text = $txt$1. Valeur en $0$ :
$$f(0) = \frac{e^0 - e^0}{e^0 + e^0} = \frac{0}{2} = 0$$

2. Calcul de la dérivée :
$$f'(x) = \frac{(e^x + e^{-x})(e^x + e^{-x}) - (e^x - e^{-x})(e^x - e^{-x})}{(e^x + e^{-x})^2} = \frac{4}{(e^x + e^{-x})^2}$$
D'où $f'(0) = \dfrac{4}{(1 + 1)^2} = 1$.

3. Équation de la tangente en $0$ :
$$y = f'(0)(x - 0) + f(0) = x$$

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = x$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = x$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = 2x$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = 2x$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = 3x$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = 3x$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$y = 4x$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$y = 4x$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 11 (Dérivabilité) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 10 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $f$ la fonction définie sur $[3, +\infty[$ par :
$$f(x) = |x - 4|\sqrt{x - 3}$$
On cherche à étudier la dérivabilité de $f$ au point $4$.$txt$, 'single', $txt$Dérivabilité$txt$, $txt$On a $f(4) = 0$. Étudions le taux d'accroissement de $f$ en $4$ :

• À droite de $4$ ($x > 4$, donc $|x - 4| = x - 4$) :
$$f_d'(4) = \lim_{x \to 4^+} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4^+} \frac{(x - 4)\sqrt{x - 3}}{x - 4} = \lim_{x \to 4^+} \sqrt{x - 3} = 1$$

• À gauche de $4$ ($3 \leqslant x < 4$, donc $|x - 4| = -(x - 4)$) :
$$f_g'(4) = \lim_{x \to 4^-} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4^-} \frac{-(x - 4)\sqrt{x - 3}}{x - 4} = \lim_{x \to 4^-} (-\sqrt{x - 3}) = -1$$

Les dérivées à gauche et à droite existent et vérifient $f_g'(4) = -f_d'(4) = -1$ (donc $f$ n'est pas dérivable en $4$).

Réponse correcte : C.$txt$, 10)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $f$ la fonction définie sur $[3, +\infty[$ par :
$$f(x) = |x - 4|\sqrt{x - 3}$$
On cherche à étudier la dérivabilité de $f$ au point $4$.$txt$,
      question_type = 'single',
      topic = $txt$Dérivabilité$txt$,
      solution_text = $txt$On a $f(4) = 0$. Étudions le taux d'accroissement de $f$ en $4$ :

• À droite de $4$ ($x > 4$, donc $|x - 4| = x - 4$) :
$$f_d'(4) = \lim_{x \to 4^+} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4^+} \frac{(x - 4)\sqrt{x - 3}}{x - 4} = \lim_{x \to 4^+} \sqrt{x - 3} = 1$$

• À gauche de $4$ ($3 \leqslant x < 4$, donc $|x - 4| = -(x - 4)$) :
$$f_g'(4) = \lim_{x \to 4^-} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4^-} \frac{-(x - 4)\sqrt{x - 3}}{x - 4} = \lim_{x \to 4^-} (-\sqrt{x - 3}) = -1$$

Les dérivées à gauche et à droite existent et vérifient $f_g'(4) = -f_d'(4) = -1$ (donc $f$ n'est pas dérivable en $4$).

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ est dérivable en $4$ et $f'(4) = 0$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ est dérivable en $4$ et $f'(4) = 0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ est dérivable en $4$ et $f'(4) = 1$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ est dérivable en $4$ et $f'(4) = 1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -f_d'(4) = -1$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -f_d'(4) = -1$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -1$ et $f_d'(4) = 0$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -1$ et $f_d'(4) = 0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 12 (Domaine de définition) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 11 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère la fonction $f$ donnée par :
$$f(x) = \frac{\ln\left(\dfrac{x^2 - 4}{x + 1}\right)}{\ln(x) - 1}$$
Quel est son domaine de définition $D_f$ ?$txt$, 'single', $txt$Domaine de définition$txt$, $txt$Un réel $x$ appartient à $D_f$ si et seulement si les trois conditions suivantes sont réunies :
• $x > 0$ (pour que $\ln(x)$ existe) ;
• $\ln(x) - 1 \neq 0 \iff x \neq e$ ;
• $x + 1 \neq 0$ et $\dfrac{x^2 - 4}{x + 1} > 0$.

Pour $x > 0$, on a $x + 1 > 0$ et $x + 2 > 0$, donc :
$$\frac{x^2 - 4}{x + 1} = \frac{(x - 2)(x + 2)}{x + 1} > 0 \iff x - 2 > 0 \iff x > 2$$

En retirant la valeur $e \in ]2, +\infty[$, on obtient :
$$D_f = ]2, e[ \cup ]e, +\infty[$$

Réponse correcte : A.$txt$, 11)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère la fonction $f$ donnée par :
$$f(x) = \frac{\ln\left(\dfrac{x^2 - 4}{x + 1}\right)}{\ln(x) - 1}$$
Quel est son domaine de définition $D_f$ ?$txt$,
      question_type = 'single',
      topic = $txt$Domaine de définition$txt$,
      solution_text = $txt$Un réel $x$ appartient à $D_f$ si et seulement si les trois conditions suivantes sont réunies :
• $x > 0$ (pour que $\ln(x)$ existe) ;
• $\ln(x) - 1 \neq 0 \iff x \neq e$ ;
• $x + 1 \neq 0$ et $\dfrac{x^2 - 4}{x + 1} > 0$.

Pour $x > 0$, on a $x + 1 > 0$ et $x + 2 > 0$, donc :
$$\frac{x^2 - 4}{x + 1} = \frac{(x - 2)(x + 2)}{x + 1} > 0 \iff x - 2 > 0 \iff x > 2$$

En retirant la valeur $e \in ]2, +\infty[$, on obtient :
$$D_f = ]2, e[ \cup ]e, +\infty[$$

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$D_f = \,]2, e[ \;\cup\; ]e, +\infty[$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$D_f = \,]2, e[ \;\cup\; ]e, +\infty[$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$D_f = \,]-1, 2[ \;\cup\; ]2, +\infty[$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$D_f = \,]-1, 2[ \;\cup\; ]2, +\infty[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$D_f = \,]0, 2[ \;\cup\; ]2, e[ \;\cup\; ]e, +\infty[$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$D_f = \,]0, 2[ \;\cup\; ]2, e[ \;\cup\; ]e, +\infty[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$D_f = \,]-\infty, -2[ \;\cup\; ]0, 2[ \;\cup\; ]2, +\infty[$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$D_f = \,]-\infty, -2[ \;\cup\; ]0, 2[ \;\cup\; ]2, +\infty[$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 13 (Suites & Fonctions) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 12 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On considère la fonction $f$ définie sur $]-2, 4[$ par $f(x) = \dfrac{4}{4 - x}$.
On définit pour tout entier naturel $n$ la suite $(u_n)$ par :
$$\begin{cases} u_0 = 0 \\ u_{n+1} = f(u_n) \end{cases}$$
On considère la suite $(v_n)$ définie par $v_n = \dfrac{1}{u_n - 2}$ pour tout entier naturel $n$.
Après avoir vérifié que $(v_n)$ est une suite arithmétique, on en déduit que la suite $(u_n)$ converge lorsque $n$ tend vers $+\infty$ vers :$txt$, 'single', $txt$Suites & Fonctions$txt$, $txt$Calculons $v_{n+1}$ en fonction de $v_n$ :
$$\begin{aligned} v_{n+1} &= \frac{1}{u_{n+1} - 2} = \frac{1}{\dfrac{4}{4 - u_n} - 2} = \frac{4 - u_n}{4 - 2(4 - u_n)} \\ &= \frac{4 - u_n}{2u_n - 4} = \frac{2 - (u_n - 2)}{2(u_n - 2)} = \frac{1}{u_n - 2} - \frac{1}{2} = v_n - \frac{1}{2} \end{aligned}$$

La suite $(v_n)$ est donc arithmétique de raison $r = -\dfrac{1}{2}$ et de premier terme $v_0 = \dfrac{1}{u_0 - 2} = -\dfrac{1}{2}$.

Ainsi, pour tout $n \in \mathbb{N}$ :
$$v_n = -\frac{1}{2} - \frac{n}{2} = -\frac{n + 1}{2}$$

On en déduit l'expression explicite de $u_n$ :
$$u_n = 2 + \frac{1}{v_n} = 2 - \frac{2}{n + 1}$$

Donc $\displaystyle\lim_{n \to +\infty} u_n = 2$.

Réponse correcte : A.$txt$, 12)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On considère la fonction $f$ définie sur $]-2, 4[$ par $f(x) = \dfrac{4}{4 - x}$.
On définit pour tout entier naturel $n$ la suite $(u_n)$ par :
$$\begin{cases} u_0 = 0 \\ u_{n+1} = f(u_n) \end{cases}$$
On considère la suite $(v_n)$ définie par $v_n = \dfrac{1}{u_n - 2}$ pour tout entier naturel $n$.
Après avoir vérifié que $(v_n)$ est une suite arithmétique, on en déduit que la suite $(u_n)$ converge lorsque $n$ tend vers $+\infty$ vers :$txt$,
      question_type = 'single',
      topic = $txt$Suites & Fonctions$txt$,
      solution_text = $txt$Calculons $v_{n+1}$ en fonction de $v_n$ :
$$\begin{aligned} v_{n+1} &= \frac{1}{u_{n+1} - 2} = \frac{1}{\dfrac{4}{4 - u_n} - 2} = \frac{4 - u_n}{4 - 2(4 - u_n)} \\ &= \frac{4 - u_n}{2u_n - 4} = \frac{2 - (u_n - 2)}{2(u_n - 2)} = \frac{1}{u_n - 2} - \frac{1}{2} = v_n - \frac{1}{2} \end{aligned}$$

La suite $(v_n)$ est donc arithmétique de raison $r = -\dfrac{1}{2}$ et de premier terme $v_0 = \dfrac{1}{u_0 - 2} = -\dfrac{1}{2}$.

Ainsi, pour tout $n \in \mathbb{N}$ :
$$v_n = -\frac{1}{2} - \frac{n}{2} = -\frac{n + 1}{2}$$

On en déduit l'expression explicite de $u_n$ :
$$u_n = 2 + \frac{1}{v_n} = 2 - \frac{2}{n + 1}$$

Donc $\displaystyle\lim_{n \to +\infty} u_n = 2$.

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$2$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$2$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$0$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$4$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$4$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$1$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 14 (Limites de suites) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 13 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit la suite $(u_n)$ définie pour tout entier naturel $n$ par :
$$u_n = \sqrt{n^2 - 3n + 2} - n$$
La limite de $(u_n)$ lorsque $n \to +\infty$ est :$txt$, 'single', $txt$Limites de suites$txt$, $txt$Multiplions par l'expression conjuguée (pour $n \geqslant 2$, $n^2 - 3n + 2 \geqslant 0$) :
$$u_n = \frac{(n^2 - 3n + 2) - n^2}{\sqrt{n^2 - 3n + 2} + n} = \frac{-3n + 2}{\sqrt{n^2 - 3n + 2} + n}$$

En factorisant par $n > 0$ au numérateur et au dénominateur :
$$u_n = \frac{-3 + \dfrac{2}{n}}{\sqrt{1 - \dfrac{3}{n} + \dfrac{2}{n^2}} + 1}$$

Par passage à la limite quand $n \to +\infty$ :
$$\lim_{n \to +\infty} u_n = \frac{-3}{\sqrt{1} + 1} = -\frac{3}{2}$$

Réponse correcte : B.$txt$, 13)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit la suite $(u_n)$ définie pour tout entier naturel $n$ par :
$$u_n = \sqrt{n^2 - 3n + 2} - n$$
La limite de $(u_n)$ lorsque $n \to +\infty$ est :$txt$,
      question_type = 'single',
      topic = $txt$Limites de suites$txt$,
      solution_text = $txt$Multiplions par l'expression conjuguée (pour $n \geqslant 2$, $n^2 - 3n + 2 \geqslant 0$) :
$$u_n = \frac{(n^2 - 3n + 2) - n^2}{\sqrt{n^2 - 3n + 2} + n} = \frac{-3n + 2}{\sqrt{n^2 - 3n + 2} + n}$$

En factorisant par $n > 0$ au numérateur et au dénominateur :
$$u_n = \frac{-3 + \dfrac{2}{n}}{\sqrt{1 - \dfrac{3}{n} + \dfrac{2}{n^2}} + 1}$$

Par passage à la limite quand $n \to +\infty$ :
$$\lim_{n \to +\infty} u_n = \frac{-3}{\sqrt{1} + 1} = -\frac{3}{2}$$

Réponse correcte : B.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-1$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-\dfrac{3}{2}$$txt$, true, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-\dfrac{3}{2}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$0$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$+\infty$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$+\infty$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 15 (Convexité & Inflexion) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 14 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit la fonction $f$ définie sur $]0, 1[ \cup ]1, +\infty[$ par :
$$f(x) = x + \frac{1}{2} - \frac{1}{\ln x}$$
Soit $(C)$ sa courbe représentative dans un repère orthonormé $(O, \vec{i}, \vec{j})$. $(C)$ a un point d'inflexion en :

On rappelle la propriété suivante : si $g$ est une fonction définie et deux fois dérivable sur un intervalle $]a, b[$, une condition nécessaire et suffisante pour que le point de coordonnées $(x_0, g(x_0))$ de la courbe représentative de $g$ soit un point d'inflexion est $g''(x_0) = 0$ et que $g''$ change de signe en $x_0$.$txt$, 'single', $txt$Convexité & Inflexion$txt$, $txt$1. Calcul de $f'(x)$ et $f''(x)$ sur $]0, 1[ \cup ]1, +\infty[$ :
$$f'(x) = 1 + \frac{1}{x(\ln x)^2}$$
En posant $h(x) = x(\ln x)^2$, on a $h'(x) = (\ln x)^2 + 2\ln x = \ln x\,(\ln x + 2)$, d'où :
$$f''(x) = -\frac{h'(x)}{(h(x))^2} = -\frac{\ln x + 2}{x^2 (\ln x)^3}$$

2. Annulation et changement de signe :
$$f''(x) = 0 \iff \ln x + 2 = 0 \iff x = e^{-2} \in ]0, 1[$$

Sur l'intervalle $]0, 1[$, on a $x^2 > 0$ et $\ln x < 0$, donc $(\ln x)^3 < 0$ :
• Pour $0 < x < e^{-2}$ : $\ln x + 2 < 0$, donc $f''(x) < 0$ ;
• Pour $e^{-2} < x < 1$ : $\ln x + 2 > 0$, donc $f''(x) > 0$.

$f''$ s'annule en changeant de signe en $x = e^{-2}$, donc $(C)$ admet un point d'inflexion en $e^{-2}$.

Réponse correcte : B.$txt$, 14)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit la fonction $f$ définie sur $]0, 1[ \cup ]1, +\infty[$ par :
$$f(x) = x + \frac{1}{2} - \frac{1}{\ln x}$$
Soit $(C)$ sa courbe représentative dans un repère orthonormé $(O, \vec{i}, \vec{j})$. $(C)$ a un point d'inflexion en :

On rappelle la propriété suivante : si $g$ est une fonction définie et deux fois dérivable sur un intervalle $]a, b[$, une condition nécessaire et suffisante pour que le point de coordonnées $(x_0, g(x_0))$ de la courbe représentative de $g$ soit un point d'inflexion est $g''(x_0) = 0$ et que $g''$ change de signe en $x_0$.$txt$,
      question_type = 'single',
      topic = $txt$Convexité & Inflexion$txt$,
      solution_text = $txt$1. Calcul de $f'(x)$ et $f''(x)$ sur $]0, 1[ \cup ]1, +\infty[$ :
$$f'(x) = 1 + \frac{1}{x(\ln x)^2}$$
En posant $h(x) = x(\ln x)^2$, on a $h'(x) = (\ln x)^2 + 2\ln x = \ln x\,(\ln x + 2)$, d'où :
$$f''(x) = -\frac{h'(x)}{(h(x))^2} = -\frac{\ln x + 2}{x^2 (\ln x)^3}$$

2. Annulation et changement de signe :
$$f''(x) = 0 \iff \ln x + 2 = 0 \iff x = e^{-2} \in ]0, 1[$$

Sur l'intervalle $]0, 1[$, on a $x^2 > 0$ et $\ln x < 0$, donc $(\ln x)^3 < 0$ :
• Pour $0 < x < e^{-2}$ : $\ln x + 2 < 0$, donc $f''(x) < 0$ ;
• Pour $e^{-2} < x < 1$ : $\ln x + 2 > 0$, donc $f''(x) > 0$.

$f''$ s'annule en changeant de signe en $x = e^{-2}$, donc $(C)$ admet un point d'inflexion en $e^{-2}$.

Réponse correcte : B.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$e^2$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$e^2$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$e^{-2}$$txt$, true, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$e^{-2}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$e$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$e$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$pas de point d'inflexion$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$pas de point d'inflexion$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre Réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre Réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 16 (Suites géométriques) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 15 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit $(u_n)$ une suite géométrique de premier terme $u_0$ et de raison $q > 0$ telle que : $u_1 = 3$ et $u_2 = 6$.
Pour tout entier naturel $n$, on note : $S_n = u_0 + u_1 + \cdots + u_n$.
Quelle est l'expression correcte de $S_n$ en fonction de $n$ ?$txt$, 'single', $txt$Suites géométriques$txt$, $txt$1. Détermination de la raison $q$ :
$$q = \frac{u_2}{u_1} = \frac{6}{3} = 2$$
(On note également que $u_0 = \dfrac{u_1}{q} = \dfrac{3}{2} \neq 3$.)

2. Somme des $(n + 1)$ premiers termes :
De $u_0$ à $u_n$, il y a $n + 1$ termes, donc :
$$S_n = u_0 + u_1 + \cdots + u_n = u_0 \cdot \frac{q^{n+1} - 1}{q - 1} = u_0\,\frac{2^{n+1} - 1}{2 - 1}$$

Réponse correcte : C.$txt$, 15)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit $(u_n)$ une suite géométrique de premier terme $u_0$ et de raison $q > 0$ telle que : $u_1 = 3$ et $u_2 = 6$.
Pour tout entier naturel $n$, on note : $S_n = u_0 + u_1 + \cdots + u_n$.
Quelle est l'expression correcte de $S_n$ en fonction de $n$ ?$txt$,
      question_type = 'single',
      topic = $txt$Suites géométriques$txt$,
      solution_text = $txt$1. Détermination de la raison $q$ :
$$q = \frac{u_2}{u_1} = \frac{6}{3} = 2$$
(On note également que $u_0 = \dfrac{u_1}{q} = \dfrac{3}{2} \neq 3$.)

2. Somme des $(n + 1)$ premiers termes :
De $u_0$ à $u_n$, il y a $n + 1$ termes, donc :
$$S_n = u_0 + u_1 + \cdots + u_n = u_0 \cdot \frac{q^{n+1} - 1}{q - 1} = u_0\,\frac{2^{n+1} - 1}{2 - 1}$$

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = 3\,(2^n - 1)$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = 3\,(2^n - 1)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = 3\,\dfrac{2^{n+1} - 1}{2 - 1}$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = 3\,\dfrac{2^{n+1} - 1}{2 - 1}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = u_0\,\dfrac{2^{n+1} - 1}{2 - 1}$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = u_0\,\dfrac{2^{n+1} - 1}{2 - 1}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = u_0\,(2^n - 1)$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = u_0\,(2^n - 1)$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 17 (Sommes & Limites) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 16 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soit la suite $(w_n)$ définie par : $w_n = n\,(\ln(n + 1) - \ln(n))$.
On note $T_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k}\,w_k$.
Quelle est la limite de $T_n$ quand $n \to +\infty$ ?$txt$, 'single', $txt$Sommes & Limites$txt$, $txt$Pour tout entier $k \geqslant 1$, on a :
$$\frac{1}{k}\,w_k = \frac{1}{k} \cdot k\,(\ln(k + 1) - \ln(k)) = \ln(k + 1) - \ln(k)$$

La somme $T_n$ est donc télescopique :
$$T_n = \sum_{k=1}^{n} (\ln(k + 1) - \ln(k)) = \ln(n + 1) - \ln(1) = \ln(n + 1)$$

Ainsi :
$$\lim_{n \to +\infty} T_n = \lim_{n \to +\infty} \ln(n + 1) = +\infty$$

Réponse correcte : C.$txt$, 16)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soit la suite $(w_n)$ définie par : $w_n = n\,(\ln(n + 1) - \ln(n))$.
On note $T_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k}\,w_k$.
Quelle est la limite de $T_n$ quand $n \to +\infty$ ?$txt$,
      question_type = 'single',
      topic = $txt$Sommes & Limites$txt$,
      solution_text = $txt$Pour tout entier $k \geqslant 1$, on a :
$$\frac{1}{k}\,w_k = \frac{1}{k} \cdot k\,(\ln(k + 1) - \ln(k)) = \ln(k + 1) - \ln(k)$$

La somme $T_n$ est donc télescopique :
$$T_n = \sum_{k=1}^{n} (\ln(k + 1) - \ln(k)) = \ln(n + 1) - \ln(1) = \ln(n + 1)$$

Ainsi :
$$\lim_{n \to +\infty} T_n = \lim_{n \to +\infty} \ln(n + 1) = +\infty$$

Réponse correcte : C.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$0$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$0$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$1$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$+\infty$$txt$, true, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$+\infty$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$e - 1$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$e - 1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 18 (Suites & Modélisation) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 17 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Un serveur informatique reçoit chaque mois de nouvelles données.
Après un mois, il enregistre 12 Go de données ; puis après chaque mois, le volume des données enregistrées augmente de 5 % par rapport au mois précédent.
On note $S_n$ la quantité totale de données (en Go) stockées après $n$ mois.
Quelle est l'expression de $S_n$ en fonction de $n$ ?$txt$, 'single', $txt$Suites & Modélisation$txt$, $txt$Notons $d_k$ le volume de données (en Go) enregistré au cours du $k$-ième mois ($k \geqslant 1$).
On a $d_1 = 12$ et chaque mois le volume est multiplié par $q = 1 + 0{,}05 = 1{,}05$, donc $(d_k)$ est une suite géométrique de premier terme $d_1 = 12$ et de raison $q = 1{,}05$.

La quantité totale stockée après $n$ mois est la somme des $n$ premiers termes :
$$S_n = \sum_{k=1}^{n} 12 \times 1{,}05^{k-1} = 12 \cdot \frac{1{,}05^n - 1}{1{,}05 - 1} = \frac{12\,(1{,}05^n - 1)}{0{,}05}$$

Réponse correcte : A.$txt$, 17)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Un serveur informatique reçoit chaque mois de nouvelles données.
Après un mois, il enregistre 12 Go de données ; puis après chaque mois, le volume des données enregistrées augmente de 5 % par rapport au mois précédent.
On note $S_n$ la quantité totale de données (en Go) stockées après $n$ mois.
Quelle est l'expression de $S_n$ en fonction de $n$ ?$txt$,
      question_type = 'single',
      topic = $txt$Suites & Modélisation$txt$,
      solution_text = $txt$Notons $d_k$ le volume de données (en Go) enregistré au cours du $k$-ième mois ($k \geqslant 1$).
On a $d_1 = 12$ et chaque mois le volume est multiplié par $q = 1 + 0{,}05 = 1{,}05$, donc $(d_k)$ est une suite géométrique de premier terme $d_1 = 12$ et de raison $q = 1{,}05$.

La quantité totale stockée après $n$ mois est la somme des $n$ premiers termes :
$$S_n = \sum_{k=1}^{n} 12 \times 1{,}05^{k-1} = 12 \cdot \frac{1{,}05^n - 1}{1{,}05 - 1} = \frac{12\,(1{,}05^n - 1)}{0{,}05}$$

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = \dfrac{12\,(1{,}05^n - 1)}{0{,}05}$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = \dfrac{12\,(1{,}05^n - 1)}{0{,}05}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = \dfrac{12\,(1{,}05^n - 1)}{0{,}95}$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = \dfrac{12\,(1{,}05^n - 1)}{0{,}95}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = \dfrac{0{,}6\,(1{,}05^n - 1)}{0{,}05}$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = \dfrac{0{,}6\,(1{,}05^n - 1)}{0{,}05}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$S_n = \dfrac{12\,(1 - 1{,}05^{-n})}{0{,}05}$$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$S_n = \dfrac{12\,(1 - 1{,}05^{-n})}{0{,}05}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 19 (Dérivabilité en un point) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 18 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$On définit la fonction $f$ sur $\mathbb{R}$ par :
$$f(x) = \begin{cases} x^2 & \text{si } x < 1 \\ 2x - 1 & \text{si } x \geqslant 1 \end{cases}$$
On cherche à savoir si $f$ est dérivable en $x = 1$. Quelle est la bonne affirmation ?$txt$, 'single', $txt$Dérivabilité en un point$txt$, $txt$1. Continuité en $1$ :
$f(1) = 2(1) - 1 = 1$ et $\displaystyle\lim_{x \to 1^-} f(x) = 1^2 = 1 = f(1)$, donc $f$ est continue en $1$.

2. Dérivées à gauche et à droite en $1$ :
• À gauche ($x < 1$) :
$$f_g'(1) = \lim_{x \to 1^-} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1^-} (x + 1) = 2$$

• À droite ($x > 1$) :
$$f_d'(1) = \lim_{x \to 1^+} \frac{(2x - 1) - 1}{x - 1} = \lim_{x \to 1^+} \frac{2(x - 1)}{x - 1} = 2$$

Comme $f_g'(1) = f_d'(1) = 2$, $f$ est dérivable en $1$ et $f'(1) = 2$.

Réponse correcte : A.$txt$, 18)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$On définit la fonction $f$ sur $\mathbb{R}$ par :
$$f(x) = \begin{cases} x^2 & \text{si } x < 1 \\ 2x - 1 & \text{si } x \geqslant 1 \end{cases}$$
On cherche à savoir si $f$ est dérivable en $x = 1$. Quelle est la bonne affirmation ?$txt$,
      question_type = 'single',
      topic = $txt$Dérivabilité en un point$txt$,
      solution_text = $txt$1. Continuité en $1$ :
$f(1) = 2(1) - 1 = 1$ et $\displaystyle\lim_{x \to 1^-} f(x) = 1^2 = 1 = f(1)$, donc $f$ est continue en $1$.

2. Dérivées à gauche et à droite en $1$ :
• À gauche ($x < 1$) :
$$f_g'(1) = \lim_{x \to 1^-} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1^-} (x + 1) = 2$$

• À droite ($x > 1$) :
$$f_d'(1) = \lim_{x \to 1^+} \frac{(2x - 1) - 1}{x - 1} = \lim_{x \to 1^+} \frac{2(x - 1)}{x - 1} = 2$$

Comme $f_g'(1) = f_d'(1) = 2$, $f$ est dérivable en $1$ et $f'(1) = 2$.

Réponse correcte : A.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ est dérivable en $1$ et $f'(1) = 2$$txt$, true, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ est dérivable en $1$ et $f'(1) = 2$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ est dérivable en $1$ et $f'(1) = \dfrac{1}{2}$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ est dérivable en $1$ et $f'(1) = \dfrac{1}{2}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ est dérivable en $1$ et $f'(1) = 1$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ est dérivable en $1$ et $f'(1) = 1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$f$ admet une dérivée à gauche et une à droite en $1$, mais elles sont différentes.$txt$, false, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$f$ admet une dérivée à gauche et une à droite en $1$, mais elles sont différentes.$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  -- ── Question 20 (Continuité) ──
  SELECT id INTO v_question_id FROM public.questions WHERE exam_id = v_exam_id AND position = 19 ORDER BY created_at ASC LIMIT 1;
  IF v_question_id IS NULL THEN
    INSERT INTO public.questions (exam_id, question_text, question_type, topic, solution_text, position)
    VALUES (v_exam_id, $txt$Soient $\alpha$ un nombre réel et $f$ la fonction définie par :
$$f(x) = \begin{cases} \dfrac{x^2 - 4}{x + 2} & \text{si } x < -2 \\[8pt] \alpha x - 1 & \text{si } x \geqslant -2 \end{cases}$$
On cherche à déterminer la valeur réelle de $\alpha$ pour que la fonction $f$ soit continue en $x = -2$. Quelle est la bonne réponse ?$txt$, 'single', $txt$Continuité$txt$, $txt$1. Limite à gauche en $-2$ :
Pour $x < -2$, on a $x + 2 \neq 0$, donc :
$$\lim_{x \to -2^-} f(x) = \lim_{x \to -2^-} \frac{(x - 2)(x + 2)}{x + 2} = \lim_{x \to -2^-} (x - 2) = -4$$

2. Valeur et limite à droite en $-2$ :
$$f(-2) = \lim_{x \to -2^+} (\alpha x - 1) = -2\alpha - 1$$

3. Condition de continuité en $-2$ :
$$-2\alpha - 1 = -4 \iff -2\alpha = -3 \iff \alpha = \frac{3}{2}$$

Réponse correcte : D.$txt$, 19)
    RETURNING id INTO v_question_id;
  ELSE
    UPDATE public.questions SET
      question_text = $txt$Soient $\alpha$ un nombre réel et $f$ la fonction définie par :
$$f(x) = \begin{cases} \dfrac{x^2 - 4}{x + 2} & \text{si } x < -2 \\[8pt] \alpha x - 1 & \text{si } x \geqslant -2 \end{cases}$$
On cherche à déterminer la valeur réelle de $\alpha$ pour que la fonction $f$ soit continue en $x = -2$. Quelle est la bonne réponse ?$txt$,
      question_type = 'single',
      topic = $txt$Continuité$txt$,
      solution_text = $txt$1. Limite à gauche en $-2$ :
Pour $x < -2$, on a $x + 2 \neq 0$, donc :
$$\lim_{x \to -2^-} f(x) = \lim_{x \to -2^-} \frac{(x - 2)(x + 2)}{x + 2} = \lim_{x \to -2^-} (x - 2) = -4$$

2. Valeur et limite à droite en $-2$ :
$$f(-2) = \lim_{x \to -2^+} (\alpha x - 1) = -2\alpha - 1$$

3. Condition de continuité en $-2$ :
$$-2\alpha - 1 = -4 \iff -2\alpha = -3 \iff \alpha = \frac{3}{2}$$

Réponse correcte : D.$txt$
    WHERE id = v_question_id;
  END IF;

  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 0 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$-1$$txt$, false, 0);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$-1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 1 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$1$$txt$, false, 1);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$1$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 2 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\dfrac{1}{2}$$txt$, false, 2);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\dfrac{1}{2}$$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 3 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$$\dfrac{3}{2}$$txt$, true, 3);
  ELSE
    UPDATE public.choices SET choice_text = $txt$$\dfrac{3}{2}$$txt$, is_correct = true WHERE id = v_choice_id;
  END IF;
  SELECT id INTO v_choice_id FROM public.choices WHERE question_id = v_question_id AND position = 4 ORDER BY id ASC LIMIT 1;
  IF v_choice_id IS NULL THEN
    INSERT INTO public.choices (question_id, choice_text, is_correct, position) VALUES (v_question_id, $txt$Autre réponse$txt$, false, 4);
  ELSE
    UPDATE public.choices SET choice_text = $txt$Autre réponse$txt$, is_correct = false WHERE id = v_choice_id;
  END IF;
  DELETE FROM public.choices WHERE question_id = v_question_id AND position >= 5;

  RAISE NOTICE 'ISCAE 2025 synced successfully for exam % (20 questions).', v_exam_id;
END $iscae2025$;
