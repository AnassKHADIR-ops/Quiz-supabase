/**
 * Concours d'accès à la Licence Fondamentale en Sciences de Gestion — Groupe ISCAE (Année 2025)
 * Épreuve officielle de Mathématiques : 20 questions indépendantes, durée 2 heures (120 min).
 * Barème officiel : +2 (réponse correcte), -1 (réponse fausse), 0 (pas de réponse).
 *
 * Toutes les formules LaTeX ont été vérifiées contre le sujet scanné original (iscae-2025.pdf)
 * et validées mathématiquement ainsi qu'avec KaTeX en mode strict.
 */

export const ISCAE_2025_EXAM = {
  school_name: "ISCAE",
  school_type: "bac_plus_2",
  subject_name: "Mathématiques",
  subject_level: "BAC+2",
  exam_id: "a5f4e0c0-66f0-4235-a434-2043532f71cb",
  title: "Concours d'accès à la Licence Fondamentale — Groupe ISCAE 2025",
  description:
    "Épreuve officielle de Mathématiques — Concours d'accès à la Licence Fondamentale en Sciences de Gestion (Groupe ISCAE, Année 2025). 20 questions totalement indépendantes à réponse unique. Durée : 2 heures. Barème officiel : +2 bonne réponse, −1 réponse fausse, 0 pas de réponse.",
  year: 2025,
  duration_minutes: 120,
  show_results: "instant",
  is_published: true,
  questions: [
    {
      position: 0,
      topic: "Inéquations",
      question_type: "single",
      question_text:
        "Soit $S$ l'ensemble des solutions dans $\\mathbb{R}$ de l'inéquation de la variable $x$ :\n$$x - 1 \\leqslant \\sqrt{x^2 - 3x - 4}$$\n$S =$",
      choices: [
        { choice_text: "$\\varnothing$", is_correct: false },
        { choice_text: "$]-\\infty;\\,-1] \\cup [4;\\,+\\infty[$", is_correct: false },
        { choice_text: "$[1;\\,+\\infty[$", is_correct: false },
        { choice_text: "$]-\\infty;\\,-1]$", is_correct: true },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "1. Domaine de définition :\nLa racine carrée existe si et seulement si $x^2 - 3x - 4 \\geqslant 0$.\nOr $x^2 - 3x - 4 = (x + 1)(x - 4)$, donc le domaine est :\n$$D = ]-\\infty;\\,-1] \\cup [4;\\,+\\infty[$$\n\n2. Disjonction de cas sur $D$ :\n• Cas 1 : $x - 1 < 0 \\iff x < 1$.\nLe membre de gauche est strictement négatif alors que $\\sqrt{x^2 - 3x - 4} \\geqslant 0$, donc l'inéquation est toujours vérifiée sur $D \\cap ]-\\infty;\\,1[ = ]-\\infty;\\,-1]$.\n\n• Cas 2 : $x - 1 \\geqslant 0 \\iff x \\geqslant 1$ (soit $x \\geqslant 4$ sur $D$).\nLes deux membres sont positifs, on peut donc élever au carré :\n$$(x - 1)^2 \\leqslant x^2 - 3x - 4 \\iff x^2 - 2x + 1 \\leqslant x^2 - 3x - 4 \\iff x \\leqslant -5$$\nC'est incompatible avec $x \\geqslant 4$, donc aucune solution dans ce cas ($S_2 = \\varnothing$).\n\nConclusion : $S = ]-\\infty;\\,-1]$.\nRéponse correcte : D.",
    },
    {
      position: 1,
      topic: "Limites",
      question_type: "single",
      question_text:
        "$$\\lim_{x \\to -2} \\frac{\\sqrt{x^2 + 5} - \\sqrt{3 - 3x}}{(x + 3)(x + 2)} =$$",
      choices: [
        { choice_text: "$0$", is_correct: false },
        { choice_text: "$-\\dfrac{1}{3}$", is_correct: false },
        { choice_text: "$-\\dfrac{1}{6}$", is_correct: true },
        { choice_text: "$-\\infty$", is_correct: false },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "Lorsque $x \\to -2$, le numérateur tend vers $\\sqrt{9} - \\sqrt{9} = 0$ et le dénominateur tend vers $1 \\times 0 = 0$ (forme indéterminée $\\dfrac{0}{0}$).\n\nMultiplions par l'expression conjuguée du numérateur :\n$$\\begin{aligned} \\frac{\\sqrt{x^2 + 5} - \\sqrt{3 - 3x}}{(x + 3)(x + 2)} &= \\frac{(x^2 + 5) - (3 - 3x)}{(x + 3)(x + 2)\\left(\\sqrt{x^2 + 5} + \\sqrt{3 - 3x}\\right)} \\\\ &= \\frac{x^2 + 3x + 2}{(x + 3)(x + 2)\\left(\\sqrt{x^2 + 5} + \\sqrt{3 - 3x}\\right)} \\\\ &= \\frac{(x + 1)(x + 2)}{(x + 3)(x + 2)\\left(\\sqrt{x^2 + 5} + \\sqrt{3 - 3x}\\right)} \\end{aligned}$$\n\nAprès simplification par $(x + 2)$ (pour $x \\neq -2$) :\n$$\\lim_{x \\to -2} \\frac{x + 1}{(x + 3)\\left(\\sqrt{x^2 + 5} + \\sqrt{3 - 3x}\\right)} = \\frac{-2 + 1}{(-2 + 3)(3 + 3)} = -\\frac{1}{6}$$\n\nRéponse correcte : C.",
    },
    {
      position: 2,
      topic: "Asymptotes",
      question_type: "single",
      question_text:
        "Soit $\\mathcal{C}$ la courbe représentative dans un repère orthonormé $(Ox, Oy)$ de la fonction de la variable réelle $x$ définie par :\n$$f(x) = \\frac{x^3 - 3x^2 - x + 2}{x^2 - 1}$$\n$\\mathcal{C}$ admet pour asymptote quand $x$ tend vers $+\\infty$ la droite d'équation :",
      choices: [
        { choice_text: "$y = \\dfrac{1}{2}x - 3$", is_correct: false },
        { choice_text: "$y = x + 3$", is_correct: false },
        { choice_text: "$y = x$", is_correct: false },
        { choice_text: "$y = x - 3$", is_correct: true },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "Effectuons la division euclidienne de $x^3 - 3x^2 - x + 2$ par $x^2 - 1$ :\n$$(x^2 - 1)(x - 3) = x^3 - 3x^2 - x + 3$$\n\nOn en déduit :\n$$x^3 - 3x^2 - x + 2 = (x^2 - 1)(x - 3) - 1$$\n\nAinsi, pour tout $x \\in \\mathbb{R} \\setminus \\{-1;\\,1\\}$ :\n$$f(x) = x - 3 - \\frac{1}{x^2 - 1}$$\n\nComme $\\displaystyle\\lim_{x \\to +\\infty} \\left(f(x) - (x - 3)\\right) = \\lim_{x \\to +\\infty} \\left(-\\frac{1}{x^2 - 1}\\right) = 0$, la droite d'équation $y = x - 3$ est asymptote oblique à $\\mathcal{C}$ en $+\\infty$.\n\nRéponse correcte : D.",
    },
    {
      position: 3,
      topic: "Logarithmes",
      question_type: "single",
      question_text:
        "Soit $S$ l'ensemble des solutions dans $\\mathbb{R}$ de l'inéquation de la variable $x$ :\n$$\\ln(x + 2)^3 - \\ln x^3 > 6$$\n$S =$",
      choices: [
        { choice_text: "$\\left]0;\\,\\dfrac{2}{e^3 - 1}\\right[$", is_correct: false },
        { choice_text: "$\\left]0;\\,\\dfrac{2}{e^2 - 1}\\right[$", is_correct: true },
        { choice_text: "$\\left]0;\\,\\dfrac{6}{e^3}\\right[$", is_correct: false },
        { choice_text: "$\\left]0;\\,\\dfrac{2}{e^3}\\right[$", is_correct: false },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "1. Domaine de définition :\nIl faut $(x + 2)^3 > 0$ (soit $x > -2$) et $x^3 > 0$ (soit $x > 0$). Le domaine est donc $D = ]0;\\,+\\infty[$.\n\n2. Résolution sur $]0;\\,+\\infty[$ :\n$$\\begin{aligned} \\ln(x + 2)^3 - \\ln x^3 > 6 &\\iff 3\\ln(x + 2) - 3\\ln(x) > 6 \\\\ &\\iff \\ln\\left(\\frac{x + 2}{x}\\right) > 2 \\\\ &\\iff \\frac{x + 2}{x} > e^2 \\\\ &\\iff 1 + \\frac{2}{x} > e^2 \\\\ &\\iff \\frac{2}{x} > e^2 - 1 \\end{aligned}$$\n\nComme $x > 0$ et $e^2 - 1 > 0$, on obtient :\n$$x < \\frac{2}{e^2 - 1}$$\n\nEn combinant avec $x > 0$, l'ensemble des solutions est :\n$$S = \\left]0;\\,\\frac{2}{e^2 - 1}\\right[$$\n\nRéponse correcte : B.",
    },
    {
      position: 4,
      topic: "Systèmes exp / ln",
      question_type: "single",
      question_text:
        "Soit $S$ l'ensemble des couples $(x, y)$ de $\\mathbb{R}^2$ solutions du système :\n$$\\begin{cases} e^{x - 1} \\times e^{y - 3} = 1 \\\\[6pt] \\ln\\dfrac{x}{2} + \\ln 8y = \\ln 12 \\end{cases}$$\n$S =$",
      choices: [
        { choice_text: "$(2;\\,2)$", is_correct: false },
        { choice_text: "$(1;\\,3),\\,(3;\\,1)$", is_correct: true },
        { choice_text: "$\\left\\{(2;\\,2),\\,\\left(2;\\,\\dfrac{3}{2}\\right)\\right\\}$", is_correct: false },
        { choice_text: "$\\varnothing$", is_correct: false },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "1. Domaine de définition :\nLa présence des logarithmes impose $\\dfrac{x}{2} > 0$ et $8y > 0$, soit $x > 0$ et $y > 0$.\n\n2. Transformation du système :\n• Première équation :\n$$e^{x - 1} \\times e^{y - 3} = 1 \\iff e^{x + y - 4} = e^0 \\iff x + y = 4$$\n\n• Deuxième équation :\n$$\\ln\\left(\\frac{x}{2} \\times 8y\\right) = \\ln 12 \\iff \\ln(4xy) = \\ln 12 \\iff 4xy = 12 \\iff xy = 3$$\n\n3. Résolution :\n$x$ et $y$ sont les racines du polynôme du second degré :\n$$t^2 - 4t + 3 = 0 \\iff (t - 1)(t - 3) = 0$$\n\nLes racines $1$ et $3$ étant strictement positives, les couples solutions sont $(1;\\,3)$ et $(3;\\,1)$.\n\nRéponse correcte : B.",
    },
    {
      position: 5,
      topic: "Suites numériques",
      question_type: "single",
      question_text:
        "On considère la suite $(u_n)$ définie par $u_0 = \\dfrac{1}{2}$ et telle que pour tout entier naturel $n$ :\n$$u_{n+1} = \\frac{3\\,u_n}{1 + 2\\,u_n}$$\nIndication : Vous pouvez remarquer que la suite $(v_n)$ définie par $v_n = \\dfrac{u_n}{1 - u_n}$ (pour tout entier naturel $n$) est géométrique pour déduire l'expression de $v_n$ en fonction de $n$.",
      choices: [
        { choice_text: "La suite $(u_n)$ est divergente", is_correct: false },
        { choice_text: "La suite $(u_n)$ est convergente et de limite $\\dfrac{1}{2}$", is_correct: false },
        { choice_text: "La suite $(u_n)$ est convergente et de limite $1$", is_correct: true },
        { choice_text: "La suite $(u_n)$ est convergente et de limite $0$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "On vérifie par récurrence que $0 < u_n < 1$ pour tout $n \\in \\mathbb{N}$ (car $u_0 = \\dfrac{1}{2}$ et $1 - u_{n+1} = \\dfrac{1 - u_n}{1 + 2u_n} > 0$), donc $v_n = \\dfrac{u_n}{1 - u_n}$ est bien définie.\n\n1. Nature de $(v_n)$ :\n$$v_{n+1} = \\frac{u_{n+1}}{1 - u_{n+1}} = \\frac{\\dfrac{3u_n}{1 + 2u_n}}{1 - \\dfrac{3u_n}{1 + 2u_n}} = \\frac{3u_n}{(1 + 2u_n) - 3u_n} = \\frac{3u_n}{1 - u_n} = 3v_n$$\nLa suite $(v_n)$ est donc géométrique de raison $q = 3$ et de premier terme $v_0 = \\dfrac{1/2}{1 - 1/2} = 1$, d'où $v_n = 3^n$.\n\n2. Expression et limite de $(u_n)$ :\n$$v_n = \\frac{u_n}{1 - u_n} \\iff u_n = \\frac{v_n}{1 + v_n} = \\frac{3^n}{1 + 3^n} = \\frac{1}{3^{-n} + 1}$$\nDonc $\\displaystyle\\lim_{n \\to +\\infty} u_n = 1$.\n\nRéponse correcte : C.",
    },
    {
      position: 6,
      topic: "Suites récurrentes",
      question_type: "single",
      question_text:
        "On considère la suite $(u_n)$ définie par $u_0 = 1$, $u_1 = 2$ et telle que pour tout entier naturel $n$ :\n$$u_{n+2} = \\frac{3}{2}\\,u_{n+1} - \\frac{1}{2}\\,u_n$$\nOn définit également la suite $(v_n)$ définie par $v_n = u_{n+1} - u_n$ (pour tout entier naturel $n$).",
      choices: [
        { choice_text: "La suite $(u_n)$ est arithmétique", is_correct: false },
        { choice_text: "La suite $(u_n)$ est géométrique", is_correct: false },
        { choice_text: "La suite $(v_n)$ est géométrique de raison $\\dfrac{1}{2}$", is_correct: true },
        { choice_text: "La suite $(v_n)$ est géométrique de raison $1$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "Pour tout entier naturel $n$, exprimons $v_{n+1}$ en fonction de $v_n$ :\n$$\\begin{aligned} v_{n+1} &= u_{n+2} - u_{n+1} \\\\ &= \\left(\\frac{3}{2}u_{n+1} - \\frac{1}{2}u_n\\right) - u_{n+1} \\\\ &= \\frac{1}{2}u_{n+1} - \\frac{1}{2}u_n \\\\ &= \\frac{1}{2}(u_{n+1} - u_n) = \\frac{1}{2}v_n \\end{aligned}$$\n\nLa suite $(v_n)$ est donc géométrique de raison $\\dfrac{1}{2}$ (et de premier terme $v_0 = u_1 - u_0 = 1$).\nOn vérifie d'ailleurs que $u_0 = 1$, $u_1 = 2$, $u_2 = \\dfrac{5}{2}$, donc $(u_n)$ n'est ni arithmétique ni géométrique.\n\nRéponse correcte : C.",
    },
    {
      position: 7,
      topic: "Suites couplées",
      question_type: "single",
      question_text:
        "On considère les suites $(u_n)$ et $(v_n)$ définies par $u_0 = v_0 = \\dfrac{1}{2}$ et telles que pour tout entier naturel $n$ :\n$$\\begin{cases} u_{n+1} = 0{,}6\\,u_n + 0{,}3\\,v_n \\\\[4pt] v_{n+1} = 0{,}4\\,u_n + 0{,}7\\,v_n \\end{cases}$$\nIndication : On pourra considérer les suites $(a_n)$ et $(b_n)$ définies pour tout entier naturel $n$ par :\n$$\\begin{cases} a_n = u_n + v_n \\\\ b_n = 4\\,u_n - 3\\,v_n \\end{cases}$$\npuis remarquer que $(a_n)$ est constante et $(b_n)$ est géométrique pour exprimer $u_n$ et $v_n$ en fonction de $n$.",
      choices: [
        { choice_text: "La suite $(u_n)$ est divergente", is_correct: false },
        { choice_text: "La suite $(v_n)$ est divergente", is_correct: false },
        { choice_text: "La suite $(v_n)$ est convergente et de limite $\\dfrac{1}{2}$", is_correct: false },
        { choice_text: "La suite $(u_n)$ est convergente et de limite $\\dfrac{3}{7}$", is_correct: true },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Étude de $(a_n)$ :\n$$a_{n+1} = u_{n+1} + v_{n+1} = (0{,}6 + 0{,}4)u_n + (0{,}3 + 0{,}7)v_n = u_n + v_n = a_n$$\nLa suite $(a_n)$ est constante : $a_n = a_0 = u_0 + v_0 = 1$.\n\n2. Étude de $(b_n)$ :\n$$\\begin{aligned} b_{n+1} &= 4(0{,}6u_n + 0{,}3v_n) - 3(0{,}4u_n + 0{,}7v_n) \\\\ &= 1{,}2u_n - 0{,}9v_n = 0{,}3(4u_n - 3v_n) = 0{,}3\\,b_n \\end{aligned}$$\nDonc $(b_n)$ est géométrique de raison $0{,}3$ et de premier terme $b_0 = 4\\left(\\dfrac{1}{2}\\right) - 3\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{2}$, soit $b_n = \\dfrac{1}{2}(0{,}3)^n$.\n\n3. Expression et limites de $(u_n)$ et $(v_n)$ :\nEn calculant $3a_n + b_n = 7u_n$ :\n$$u_n = \\frac{3}{7} + \\frac{1}{14}(0{,}3)^n \\xrightarrow[n \\to +\\infty]{} \\frac{3}{7}$$\nEt $v_n = 1 - u_n \\xrightarrow[n \\to +\\infty]{} \\dfrac{4}{7} \\neq \\dfrac{1}{2}$.\n\nRéponse correcte : D.",
    },
    {
      position: 8,
      topic: "Calcul intégral",
      question_type: "single",
      question_text:
        "On s'intéresse à l'intégrale suivante :\n$$I_n = \\int_1^2 \\frac{t^{n-1}\\ln(t)}{(t^n + 1)^2}\\,dt$$\n$n$ étant un entier strictement positif. On peut affirmer que :\nIndication : On pourra faire une intégration par parties avec $u(t) = \\ln(t)$ et $v'(t) = \\dfrac{t^{n-1}}{(t^n + 1)^2}$, puis écrire que $\\dfrac{1}{t(t^n + 1)} = -\\dfrac{t^{n-1}}{t^n + 1} + \\dfrac{1}{t}$.",
      choices: [
        {
          choice_text:
            "$I_n = -\\dfrac{\\ln(2)}{n(2^n + 1)} + \\dfrac{1}{n}\\ln\\left(\\sqrt[n]{\\dfrac{2^{n+1}}{2^n + 1}}\\right)$",
          is_correct: true,
        },
        {
          choice_text:
            "$I_n = \\dfrac{\\ln(2)}{n(2^n + 1)} - \\dfrac{1}{n}\\ln\\left(\\sqrt[n]{\\dfrac{2^{n+1}}{2^n + 1}}\\right)$",
          is_correct: false,
        },
        {
          choice_text:
            "$I_n = \\dfrac{\\ln(2)}{n(2^n + 1)} - \\ln\\left(\\sqrt[n]{\\dfrac{2^{n+1}}{2^n + 1}}\\right)$",
          is_correct: false,
        },
        {
          choice_text:
            "$I_n = \\dfrac{\\ln(2)}{(2^n + 1)} + \\dfrac{1}{n}\\ln\\left(\\sqrt[n]{\\dfrac{2^{n+1}}{2^n + 1}}\\right)$",
          is_correct: false,
        },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Intégration par parties :\nPosons $u(t) = \\ln(t)$ (donc $u'(t) = \\dfrac{1}{t}$) et $v'(t) = \\dfrac{t^{n-1}}{(t^n + 1)^2}$ (une primitive est $v(t) = -\\dfrac{1}{n(t^n + 1)}$).\n$$I_n = \\left[-\\frac{\\ln(t)}{n(t^n + 1)}\\right]_1^2 + \\frac{1}{n}\\int_1^2 \\frac{1}{t(t^n + 1)}\\,dt = -\\frac{\\ln(2)}{n(2^n + 1)} + \\frac{1}{n}\\int_1^2 \\frac{1}{t(t^n + 1)}\\,dt$$\n\n2. Calcul de l'intégrale restante via l'indication :\n$$\\begin{aligned} \\int_1^2 \\frac{1}{t(t^n + 1)}\\,dt &= \\int_1^2 \\left(-\\frac{t^{n-1}}{t^n + 1} + \\frac{1}{t}\\right)dt \\\\ &= \\left[-\\frac{1}{n}\\ln(t^n + 1) + \\ln(t)\\right]_1^2 \\\\ &= -\\frac{1}{n}\\ln(2^n + 1) + \\ln(2) + \\frac{1}{n}\\ln(2) \\\\ &= \\frac{1}{n}\\left((n + 1)\\ln(2) - \\ln(2^n + 1)\\right) \\\\ &= \\frac{1}{n}\\ln\\left(\\frac{2^{n+1}}{2^n + 1}\\right) = \\ln\\left(\\sqrt[n]{\\frac{2^{n+1}}{2^n + 1}}\\right) \\end{aligned}$$\n\n3. Conclusion :\n$$I_n = -\\frac{\\ln(2)}{n(2^n + 1)} + \\frac{1}{n}\\ln\\left(\\sqrt[n]{\\frac{2^{n+1}}{2^n + 1}}\\right)$$\n\nRéponse correcte : A.",
    },
    {
      position: 9,
      topic: "Dérivation & Tangente",
      question_type: "single",
      question_text:
        "On considère la fonction :\n$$f(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$$\ndéfinie sur l'ensemble des réels et de courbe représentative $C_f$. L'équation de la tangente à $C_f$ au point d'abscisse $0$ est donnée par :",
      choices: [
        { choice_text: "$y = x$", is_correct: true },
        { choice_text: "$y = 2x$", is_correct: false },
        { choice_text: "$y = 3x$", is_correct: false },
        { choice_text: "$y = 4x$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Valeur en $0$ :\n$$f(0) = \\frac{e^0 - e^0}{e^0 + e^0} = \\frac{0}{2} = 0$$\n\n2. Calcul de la dérivée :\n$$f'(x) = \\frac{(e^x + e^{-x})(e^x + e^{-x}) - (e^x - e^{-x})(e^x - e^{-x})}{(e^x + e^{-x})^2} = \\frac{4}{(e^x + e^{-x})^2}$$\nD'où $f'(0) = \\dfrac{4}{(1 + 1)^2} = 1$.\n\n3. Équation de la tangente en $0$ :\n$$y = f'(0)(x - 0) + f(0) = x$$\n\nRéponse correcte : A.",
    },
    {
      position: 10,
      topic: "Dérivabilité",
      question_type: "single",
      question_text:
        "Soit $f$ la fonction définie sur $[3, +\\infty[$ par :\n$$f(x) = |x - 4|\\sqrt{x - 3}$$\nOn cherche à étudier la dérivabilité de $f$ au point $4$.",
      choices: [
        { choice_text: "$f$ est dérivable en $4$ et $f'(4) = 0$", is_correct: false },
        { choice_text: "$f$ est dérivable en $4$ et $f'(4) = 1$", is_correct: false },
        {
          choice_text:
            "$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -f_d'(4) = -1$",
          is_correct: true,
        },
        {
          choice_text:
            "$f$ admet une dérivée à gauche de $4$ et une dérivée à droite de $4$ avec $f_g'(4) = -1$ et $f_d'(4) = 0$",
          is_correct: false,
        },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "On a $f(4) = 0$. Étudions le taux d'accroissement de $f$ en $4$ :\n\n• À droite de $4$ ($x > 4$, donc $|x - 4| = x - 4$) :\n$$f_d'(4) = \\lim_{x \\to 4^+} \\frac{f(x) - f(4)}{x - 4} = \\lim_{x \\to 4^+} \\frac{(x - 4)\\sqrt{x - 3}}{x - 4} = \\lim_{x \\to 4^+} \\sqrt{x - 3} = 1$$\n\n• À gauche de $4$ ($3 \\leqslant x < 4$, donc $|x - 4| = -(x - 4)$) :\n$$f_g'(4) = \\lim_{x \\to 4^-} \\frac{f(x) - f(4)}{x - 4} = \\lim_{x \\to 4^-} \\frac{-(x - 4)\\sqrt{x - 3}}{x - 4} = \\lim_{x \\to 4^-} (-\\sqrt{x - 3}) = -1$$\n\nLes dérivées à gauche et à droite existent et vérifient $f_g'(4) = -f_d'(4) = -1$ (donc $f$ n'est pas dérivable en $4$).\n\nRéponse correcte : C.",
    },
    {
      position: 11,
      topic: "Domaine de définition",
      question_type: "single",
      question_text:
        "On considère la fonction $f$ donnée par :\n$$f(x) = \\frac{\\ln\\left(\\dfrac{x^2 - 4}{x + 1}\\right)}{\\ln(x) - 1}$$\nQuel est son domaine de définition $D_f$ ?",
      choices: [
        { choice_text: "$D_f = \\,]2, e[ \\;\\cup\\; ]e, +\\infty[$", is_correct: true },
        { choice_text: "$D_f = \\,]-1, 2[ \\;\\cup\\; ]2, +\\infty[$", is_correct: false },
        { choice_text: "$D_f = \\,]0, 2[ \\;\\cup\\; ]2, e[ \\;\\cup\\; ]e, +\\infty[$", is_correct: false },
        { choice_text: "$D_f = \\,]-\\infty, -2[ \\;\\cup\\; ]0, 2[ \\;\\cup\\; ]2, +\\infty[$", is_correct: false },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "Un réel $x$ appartient à $D_f$ si et seulement si les trois conditions suivantes sont réunies :\n• $x > 0$ (pour que $\\ln(x)$ existe) ;\n• $\\ln(x) - 1 \\neq 0 \\iff x \\neq e$ ;\n• $x + 1 \\neq 0$ et $\\dfrac{x^2 - 4}{x + 1} > 0$.\n\nPour $x > 0$, on a $x + 1 > 0$ et $x + 2 > 0$, donc :\n$$\\frac{x^2 - 4}{x + 1} = \\frac{(x - 2)(x + 2)}{x + 1} > 0 \\iff x - 2 > 0 \\iff x > 2$$\n\nEn retirant la valeur $e \\in ]2, +\\infty[$, on obtient :\n$$D_f = ]2, e[ \\cup ]e, +\\infty[$$\n\nRéponse correcte : A.",
    },
    {
      position: 12,
      topic: "Suites & Fonctions",
      question_type: "single",
      question_text:
        "On considère la fonction $f$ définie sur $]-2, 4[$ par $f(x) = \\dfrac{4}{4 - x}$.\nOn définit pour tout entier naturel $n$ la suite $(u_n)$ par :\n$$\\begin{cases} u_0 = 0 \\\\ u_{n+1} = f(u_n) \\end{cases}$$\nOn considère la suite $(v_n)$ définie par $v_n = \\dfrac{1}{u_n - 2}$ pour tout entier naturel $n$.\nAprès avoir vérifié que $(v_n)$ est une suite arithmétique, on en déduit que la suite $(u_n)$ converge lorsque $n$ tend vers $+\\infty$ vers :",
      choices: [
        { choice_text: "$2$", is_correct: true },
        { choice_text: "$0$", is_correct: false },
        { choice_text: "$4$", is_correct: false },
        { choice_text: "$1$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "Calculons $v_{n+1}$ en fonction de $v_n$ :\n$$\\begin{aligned} v_{n+1} &= \\frac{1}{u_{n+1} - 2} = \\frac{1}{\\dfrac{4}{4 - u_n} - 2} = \\frac{4 - u_n}{4 - 2(4 - u_n)} \\\\ &= \\frac{4 - u_n}{2u_n - 4} = \\frac{2 - (u_n - 2)}{2(u_n - 2)} = \\frac{1}{u_n - 2} - \\frac{1}{2} = v_n - \\frac{1}{2} \\end{aligned}$$\n\nLa suite $(v_n)$ est donc arithmétique de raison $r = -\\dfrac{1}{2}$ et de premier terme $v_0 = \\dfrac{1}{u_0 - 2} = -\\dfrac{1}{2}$.\n\nAinsi, pour tout $n \\in \\mathbb{N}$ :\n$$v_n = -\\frac{1}{2} - \\frac{n}{2} = -\\frac{n + 1}{2}$$\n\nOn en déduit l'expression explicite de $u_n$ :\n$$u_n = 2 + \\frac{1}{v_n} = 2 - \\frac{2}{n + 1}$$\n\nDonc $\\displaystyle\\lim_{n \\to +\\infty} u_n = 2$.\n\nRéponse correcte : A.",
    },
    {
      position: 13,
      topic: "Limites de suites",
      question_type: "single",
      question_text:
        "Soit la suite $(u_n)$ définie pour tout entier naturel $n$ par :\n$$u_n = \\sqrt{n^2 - 3n + 2} - n$$\nLa limite de $(u_n)$ lorsque $n \\to +\\infty$ est :",
      choices: [
        { choice_text: "$-1$", is_correct: false },
        { choice_text: "$-\\dfrac{3}{2}$", is_correct: true },
        { choice_text: "$0$", is_correct: false },
        { choice_text: "$+\\infty$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "Multiplions par l'expression conjuguée (pour $n \\geqslant 2$, $n^2 - 3n + 2 \\geqslant 0$) :\n$$u_n = \\frac{(n^2 - 3n + 2) - n^2}{\\sqrt{n^2 - 3n + 2} + n} = \\frac{-3n + 2}{\\sqrt{n^2 - 3n + 2} + n}$$\n\nEn factorisant par $n > 0$ au numérateur et au dénominateur :\n$$u_n = \\frac{-3 + \\dfrac{2}{n}}{\\sqrt{1 - \\dfrac{3}{n} + \\dfrac{2}{n^2}} + 1}$$\n\nPar passage à la limite quand $n \\to +\\infty$ :\n$$\\lim_{n \\to +\\infty} u_n = \\frac{-3}{\\sqrt{1} + 1} = -\\frac{3}{2}$$\n\nRéponse correcte : B.",
    },
    {
      position: 14,
      topic: "Convexité & Inflexion",
      question_type: "single",
      question_text:
        "Soit la fonction $f$ définie sur $]0, 1[ \\cup ]1, +\\infty[$ par :\n$$f(x) = x + \\frac{1}{2} - \\frac{1}{\\ln x}$$\nSoit $(C)$ sa courbe représentative dans un repère orthonormé $(O, \\vec{i}, \\vec{j})$. $(C)$ a un point d'inflexion en :\n\nOn rappelle la propriété suivante : si $g$ est une fonction définie et deux fois dérivable sur un intervalle $]a, b[$, une condition nécessaire et suffisante pour que le point de coordonnées $(x_0, g(x_0))$ de la courbe représentative de $g$ soit un point d'inflexion est $g''(x_0) = 0$ et que $g''$ change de signe en $x_0$.",
      choices: [
        { choice_text: "$e^2$", is_correct: false },
        { choice_text: "$e^{-2}$", is_correct: true },
        { choice_text: "$e$", is_correct: false },
        { choice_text: "pas de point d'inflexion", is_correct: false },
        { choice_text: "Autre Réponse", is_correct: false },
      ],
      solution_text:
        "1. Calcul de $f'(x)$ et $f''(x)$ sur $]0, 1[ \\cup ]1, +\\infty[$ :\n$$f'(x) = 1 + \\frac{1}{x(\\ln x)^2}$$\nEn posant $h(x) = x(\\ln x)^2$, on a $h'(x) = (\\ln x)^2 + 2\\ln x = \\ln x\\,(\\ln x + 2)$, d'où :\n$$f''(x) = -\\frac{h'(x)}{(h(x))^2} = -\\frac{\\ln x + 2}{x^2 (\\ln x)^3}$$\n\n2. Annulation et changement de signe :\n$$f''(x) = 0 \\iff \\ln x + 2 = 0 \\iff x = e^{-2} \\in ]0, 1[$$\n\nSur l'intervalle $]0, 1[$, on a $x^2 > 0$ et $\\ln x < 0$, donc $(\\ln x)^3 < 0$ :\n• Pour $0 < x < e^{-2}$ : $\\ln x + 2 < 0$, donc $f''(x) < 0$ ;\n• Pour $e^{-2} < x < 1$ : $\\ln x + 2 > 0$, donc $f''(x) > 0$.\n\n$f''$ s'annule en changeant de signe en $x = e^{-2}$, donc $(C)$ admet un point d'inflexion en $e^{-2}$.\n\nRéponse correcte : B.",
    },
    {
      position: 15,
      topic: "Suites géométriques",
      question_type: "single",
      question_text:
        "Soit $(u_n)$ une suite géométrique de premier terme $u_0$ et de raison $q > 0$ telle que : $u_1 = 3$ et $u_2 = 6$.\nPour tout entier naturel $n$, on note : $S_n = u_0 + u_1 + \\cdots + u_n$.\nQuelle est l'expression correcte de $S_n$ en fonction de $n$ ?",
      choices: [
        { choice_text: "$S_n = 3\\,(2^n - 1)$", is_correct: false },
        { choice_text: "$S_n = 3\\,\\dfrac{2^{n+1} - 1}{2 - 1}$", is_correct: false },
        { choice_text: "$S_n = u_0\\,\\dfrac{2^{n+1} - 1}{2 - 1}$", is_correct: true },
        { choice_text: "$S_n = u_0\\,(2^n - 1)$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Détermination de la raison $q$ :\n$$q = \\frac{u_2}{u_1} = \\frac{6}{3} = 2$$\n(On note également que $u_0 = \\dfrac{u_1}{q} = \\dfrac{3}{2} \\neq 3$.)\n\n2. Somme des $(n + 1)$ premiers termes :\nDe $u_0$ à $u_n$, il y a $n + 1$ termes, donc :\n$$S_n = u_0 + u_1 + \\cdots + u_n = u_0 \\cdot \\frac{q^{n+1} - 1}{q - 1} = u_0\\,\\frac{2^{n+1} - 1}{2 - 1}$$\n\nRéponse correcte : C.",
    },
    {
      position: 16,
      topic: "Sommes & Limites",
      question_type: "single",
      question_text:
        "Soit la suite $(w_n)$ définie par : $w_n = n\\,(\\ln(n + 1) - \\ln(n))$.\nOn note $T_n = \\displaystyle\\sum_{k=1}^{n} \\frac{1}{k}\\,w_k$.\nQuelle est la limite de $T_n$ quand $n \\to +\\infty$ ?",
      choices: [
        { choice_text: "$0$", is_correct: false },
        { choice_text: "$1$", is_correct: false },
        { choice_text: "$+\\infty$", is_correct: true },
        { choice_text: "$e - 1$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "Pour tout entier $k \\geqslant 1$, on a :\n$$\\frac{1}{k}\\,w_k = \\frac{1}{k} \\cdot k\\,(\\ln(k + 1) - \\ln(k)) = \\ln(k + 1) - \\ln(k)$$\n\nLa somme $T_n$ est donc télescopique :\n$$T_n = \\sum_{k=1}^{n} (\\ln(k + 1) - \\ln(k)) = \\ln(n + 1) - \\ln(1) = \\ln(n + 1)$$\n\nAinsi :\n$$\\lim_{n \\to +\\infty} T_n = \\lim_{n \\to +\\infty} \\ln(n + 1) = +\\infty$$\n\nRéponse correcte : C.",
    },
    {
      position: 17,
      topic: "Suites & Modélisation",
      question_type: "single",
      question_text:
        "Un serveur informatique reçoit chaque mois de nouvelles données.\nAprès un mois, il enregistre 12 Go de données ; puis après chaque mois, le volume des données enregistrées augmente de 5 % par rapport au mois précédent.\nOn note $S_n$ la quantité totale de données (en Go) stockées après $n$ mois.\nQuelle est l'expression de $S_n$ en fonction de $n$ ?",
      choices: [
        { choice_text: "$S_n = \\dfrac{12\\,(1{,}05^n - 1)}{0{,}05}$", is_correct: true },
        { choice_text: "$S_n = \\dfrac{12\\,(1{,}05^n - 1)}{0{,}95}$", is_correct: false },
        { choice_text: "$S_n = \\dfrac{0{,}6\\,(1{,}05^n - 1)}{0{,}05}$", is_correct: false },
        { choice_text: "$S_n = \\dfrac{12\\,(1 - 1{,}05^{-n})}{0{,}05}$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "Notons $d_k$ le volume de données (en Go) enregistré au cours du $k$-ième mois ($k \\geqslant 1$).\nOn a $d_1 = 12$ et chaque mois le volume est multiplié par $q = 1 + 0{,}05 = 1{,}05$, donc $(d_k)$ est une suite géométrique de premier terme $d_1 = 12$ et de raison $q = 1{,}05$.\n\nLa quantité totale stockée après $n$ mois est la somme des $n$ premiers termes :\n$$S_n = \\sum_{k=1}^{n} 12 \\times 1{,}05^{k-1} = 12 \\cdot \\frac{1{,}05^n - 1}{1{,}05 - 1} = \\frac{12\\,(1{,}05^n - 1)}{0{,}05}$$\n\nRéponse correcte : A.",
    },
    {
      position: 18,
      topic: "Dérivabilité en un point",
      question_type: "single",
      question_text:
        "On définit la fonction $f$ sur $\\mathbb{R}$ par :\n$$f(x) = \\begin{cases} x^2 & \\text{si } x < 1 \\\\ 2x - 1 & \\text{si } x \\geqslant 1 \\end{cases}$$\nOn cherche à savoir si $f$ est dérivable en $x = 1$. Quelle est la bonne affirmation ?",
      choices: [
        { choice_text: "$f$ est dérivable en $1$ et $f'(1) = 2$", is_correct: true },
        { choice_text: "$f$ est dérivable en $1$ et $f'(1) = \\dfrac{1}{2}$", is_correct: false },
        { choice_text: "$f$ est dérivable en $1$ et $f'(1) = 1$", is_correct: false },
        {
          choice_text: "$f$ admet une dérivée à gauche et une à droite en $1$, mais elles sont différentes.",
          is_correct: false,
        },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Continuité en $1$ :\n$f(1) = 2(1) - 1 = 1$ et $\\displaystyle\\lim_{x \\to 1^-} f(x) = 1^2 = 1 = f(1)$, donc $f$ est continue en $1$.\n\n2. Dérivées à gauche et à droite en $1$ :\n• À gauche ($x < 1$) :\n$$f_g'(1) = \\lim_{x \\to 1^-} \\frac{x^2 - 1}{x - 1} = \\lim_{x \\to 1^-} (x + 1) = 2$$\n\n• À droite ($x > 1$) :\n$$f_d'(1) = \\lim_{x \\to 1^+} \\frac{(2x - 1) - 1}{x - 1} = \\lim_{x \\to 1^+} \\frac{2(x - 1)}{x - 1} = 2$$\n\nComme $f_g'(1) = f_d'(1) = 2$, $f$ est dérivable en $1$ et $f'(1) = 2$.\n\nRéponse correcte : A.",
    },
    {
      position: 19,
      topic: "Continuité",
      question_type: "single",
      question_text:
        "Soient $\\alpha$ un nombre réel et $f$ la fonction définie par :\n$$f(x) = \\begin{cases} \\dfrac{x^2 - 4}{x + 2} & \\text{si } x < -2 \\\\[8pt] \\alpha x - 1 & \\text{si } x \\geqslant -2 \\end{cases}$$\nOn cherche à déterminer la valeur réelle de $\\alpha$ pour que la fonction $f$ soit continue en $x = -2$. Quelle est la bonne réponse ?",
      choices: [
        { choice_text: "$-1$", is_correct: false },
        { choice_text: "$1$", is_correct: false },
        { choice_text: "$\\dfrac{1}{2}$", is_correct: false },
        { choice_text: "$\\dfrac{3}{2}$", is_correct: true },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text:
        "1. Limite à gauche en $-2$ :\nPour $x < -2$, on a $x + 2 \\neq 0$, donc :\n$$\\lim_{x \\to -2^-} f(x) = \\lim_{x \\to -2^-} \\frac{(x - 2)(x + 2)}{x + 2} = \\lim_{x \\to -2^-} (x - 2) = -4$$\n\n2. Valeur et limite à droite en $-2$ :\n$$f(-2) = \\lim_{x \\to -2^+} (\\alpha x - 1) = -2\\alpha - 1$$\n\n3. Condition de continuité en $-2$ :\n$$-2\\alpha - 1 = -4 \\iff -2\\alpha = -3 \\iff \\alpha = \\frac{3}{2}$$\n\nRéponse correcte : D.",
    },
  ],
};

export default ISCAE_2025_EXAM;
