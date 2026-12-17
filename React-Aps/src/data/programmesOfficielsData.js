export const PROGRAMMES_OFFICIELS = {
  "mp": {
    "officialTitle": "Programme officiel de Mathématiques — Classe MP (Maroc)",
    "sections": [
      {
        "id": "mp-structures-algebriques",
        "period": "Première période",
        "titre": "Structures algébriques usuelles",
        "cat": "algebre",
        "keywords": [
          "structures algebriques",
          "groupes",
          "sous-groupes",
          "monogene",
          "cyclique",
          "ordre",
          "anneaux",
          "ideaux",
          "bezout",
          "pgcd",
          "z/nz",
          "congruences",
          "theoreme chinois",
          "euler",
          "fermat",
          "polynomes",
          "irreductibles",
          "algebre"
        ],
        "resume": "Approfondir l'arithmétique de $\\mathbb{Z}$ et de $\\mathbb{K}[X]$ (MPSI) dans un cadre algébrique plus général centré sur les notions de groupe, d'anneau, d'idéal et d'algèbre unitaire, illustré par de nombreux exemples.",
        "horsProgramme": [
          "Démonstration du théorème de d'Alembert-Gauss",
          "Étude des polynômes irréductibles de $\\mathbb{K}[X]$ pour un corps autre que $\\mathbb{R}$ ou $\\mathbb{C}$"
        ],
        "parties": [
          {
            "titre": "Compléments sur les groupes",
            "contenus": [
              "Intersection de sous-groupes ; sous-groupe engendré par une partie ; partie génératrice d'un groupe.",
              "Sous-groupes de $(\\mathbb{Z}, +)$ ; groupe $(\\mathbb{Z}/n\\mathbb{Z}, +)$ et ses générateurs.",
              "Groupe monogène, groupe cyclique ; groupe des racines $n$-ièmes de l'unité.",
              "Isomorphisme de tout groupe monogène infini avec $(\\mathbb{Z}, +)$ et de tout groupe cyclique de cardinal $n$ avec $(\\mathbb{Z}/n\\mathbb{Z}, +)$.",
              "Élément d'ordre fini $d$ d'un groupe $G$ (neutre $e$) : l'ordre est le cardinal du sous-groupe engendré, et $x^k = e \\iff d \\mid k$.",
              "Dans un groupe fini $G$, tout élément est d'ordre fini et cet ordre divise $|G|$."
            ],
            "capacites": [
              "Connaître des exemples de parties génératrices du groupe symétrique $\\mathfrak{S}_n$.",
              "Savoir démontrer que l'ordre d'un élément divise le cardinal du groupe dans le cas où $G$ est commutatif."
            ]
          },
          {
            "titre": "Compléments sur les anneaux",
            "contenus": [
              "Produit fini d'anneaux.",
              "Idéal d'un anneau commutatif ; le noyau d'un morphisme d'anneaux est un idéal.",
              "Idéal engendré par un élément (notation $xA$).",
              "Divisibilité dans un anneau commutatif intègre et interprétation en termes d'idéaux."
            ],
            "capacites": [
              "Savoir caractériser un idéal d'un anneau commutatif et utiliser la notion de noyau de morphisme.",
              "Relier la relation de divisibilité $a \\mid b$ à l'inclusion d'idéaux $bA \\subset aA$."
            ]
          },
          {
            "titre": "Idéaux de Z",
            "contenus": [
              "Description des idéaux de l'anneau $\\mathbb{Z}$ (sous la forme $n\\mathbb{Z}$).",
              "Définition du pgcd de $n \\geqslant 2$ entiers relatifs en termes d'idéaux et relation de Bézout."
            ],
            "capacites": [
              "Faire le lien entre l'approche par idéaux et l'arithmétique de première année MPSI."
            ]
          },
          {
            "titre": "Anneau Z/nZ",
            "contenus": [
              "Structure d'anneau de $\\mathbb{Z}/n\\mathbb{Z}$ et caractérisation de ses éléments inversibles.",
              "Condition nécessaire et suffisante pour que $\\mathbb{Z}/n\\mathbb{Z}$ soit un corps ($n$ premier ; notation $\\mathbb{F}_p$).",
              "Théorème chinois : isomorphisme naturel $\\mathbb{Z}/mn\\mathbb{Z} \\simeq \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$ lorsque $m \\wedge n = 1$, et extension à plus de deux facteurs.",
              "Indicatrice d'Euler $\\varphi$ : multiplicativité pour $m \\wedge n = 1$, expression de $\\varphi(p^k)$ ($p$ premier, $k \\in \\mathbb{N}^*$) et calcul via la décomposition en facteurs premiers.",
              "Théorème d'Euler et lien avec le petit théorème de Fermat."
            ],
            "capacites": [
              "Appliquer le théorème chinois à la résolution de systèmes de congruences et d'équations dans $\\mathbb{Z}/n\\mathbb{Z}$.",
              "Utiliser l'indicatrice d'Euler et le théorème d'Euler pour calculer des puissances modulaires."
            ]
          },
          {
            "titre": "Anneaux de polynômes à une indéterminée",
            "contenus": [
              "Cadre : $\\mathbb{K}$ est un sous-corps de $\\mathbb{C}$.",
              "Idéaux de l'anneau $\\mathbb{K}[X]$ ; définition du pgcd de $n \\geqslant 2$ polynômes en termes d'idéaux et relation de Bézout.",
              "Polynômes irréductibles de $\\mathbb{K}[X]$ ; existence et unicité de la décomposition en produit d'irréductibles unitaires.",
              "Caractérisation des polynômes irréductibles de $\\mathbb{C}[X]$ et de $\\mathbb{R}[X]$."
            ],
            "capacites": [
              "Par convention, le pgcd de polynômes est choisi unitaire.",
              "La démonstration du théorème de d'Alembert-Gauss est hors programme ; factoriser des polynômes dans $\\mathbb{R}[X]$ et $\\mathbb{C}[X]$."
            ]
          },
          {
            "titre": "Structure d'algèbre",
            "contenus": [
              "Définition d'une algèbre (les algèbres considérées sont unitaires).",
              "Exemples fondamentaux : $\\mathbb{K}[X]$, $\\mathcal{L}(E)$, $\\mathcal{M}_n(\\mathbb{K})$, $\\mathcal{F}(X, \\mathbb{K})$.",
              "Sous-algèbre et morphisme d'algèbres."
            ],
            "capacites": [
              "Identifier et vérifier qu'une partie forme une sous-algèbre ou qu'une application est un morphisme d'algèbres."
            ]
          }
        ]
      },
      {
        "id": "mp-topologie",
        "period": "Première période",
        "titre": "Topologie des espaces normés",
        "cat": "analyse",
        "keywords": [
          "topologie",
          "norme",
          "espaces vectoriels normes",
          "evn",
          "distance",
          "boules",
          "suites",
          "valeurs d'adherence",
          "equivalentes",
          "ouvert",
          "ferme",
          "adherence",
          "interieur",
          "frontiere",
          "densite",
          "continuite",
          "lipschitzienne",
          "applications lineaires continues",
          "norme d'operateur",
          "compacite",
          "heine",
          "bornes atteintes",
          "connexite par arcs",
          "dimension finie"
        ],
        "resume": "Introduire la topologie des espaces vectoriels normés sur $\\mathbb{R}$ ou $\\mathbb{C}$, les notions de compacité et de connexité par arcs, la norme d'opérateur et l'équivalence des normes en dimension finie en vue de leurs applications à l'analyse et à l'optimisation.",
        "horsProgramme": [
          "Notions de suite de Cauchy et d'espace de Banach",
          "Propriété de Borel-Lebesgue pour la compacité",
          "Démonstration du critère de continuité des applications multilinéaires (non exigible)",
          "Démonstration de l'équivalence des normes en dimension finie (non exigible)"
        ],
        "parties": [
          {
            "titre": "Normes et espaces vectoriels normés",
            "contenus": [
              "Norme sur un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$), espace vectoriel normé, vecteurs unitaires.",
              "Distance associée à une norme, inégalité triangulaire, distance à une partie ; boules ouvertes, boules fermées, sphères ; parties convexes et convexité des boules.",
              "Parties, suites et fonctions bornées ; norme associée à un produit scalaire sur un espace préhilbertien réel.",
              "Normes usuelles $\\|\\cdot\\|_1$, $\\|\\cdot\\|_2$ et $\\|\\cdot\\|_\\infty$ sur $\\mathbb{K}^n$ et sur $\\mathcal{M}_{n,p}(\\mathbb{K})$.",
              "Norme de la convergence uniforme sur l'espace des fonctions bornées de $X$ dans $\\mathbb{K}$ ; normes de la convergence en moyenne ($\\|\\cdot\\|_1$) et en moyenne quadratique ($\\|\\cdot\\|_2$) sur $\\mathcal{C}([a,b], \\mathbb{K})$.",
              "Produit fini d'espaces vectoriels normés et norme produit."
            ],
            "capacites": [
              "Connaître les formules des normes usuelles sur $\\mathbb{K}^n$, $\\mathcal{M}_{n,p}(\\mathbb{K})$ et les espaces fonctionnels.",
              "Savoir manipuler géométriquement boules, sphères et convexité."
            ]
          },
          {
            "titre": "Suites d'éléments d'un espace vectoriel normé",
            "contenus": [
              "Suite convergente, suite divergente, unicité de la limite, caractère borné d'une suite convergente.",
              "Opérations algébriques sur les suites convergentes ; convergence d'une suite dans un produit fini d'espaces normés.",
              "Suites extraites et valeurs d'adhérence ; une suite ayant au moins deux valeurs d'adhérence diverge."
            ],
            "capacites": [
              "Étudier la convergence ou la divergence de suites vectorielles, matricielles ou fonctionnelles via les suites extraites et valeurs d'adhérence."
            ]
          },
          {
            "titre": "Comparaison des normes",
            "contenus": [
              "Normes équivalentes.",
              "Invariance du caractère borné et de la convergence d'une suite par passage à une norme équivalente."
            ],
            "capacites": [
              "Savoir comparer des normes usuelles, notamment sur des espaces fonctionnels.",
              "Utiliser des suites pour démontrer que deux normes ne sont pas équivalentes."
            ]
          },
          {
            "titre": "Topologie d'un espace vectoriel normé",
            "contenus": [
              "Ouverts d'un espace normé (stabilité par réunion quelconque et intersection finie) ; voisinage d'un point.",
              "Fermés d'un espace normé (stabilité par intersection quelconque et réunion finie).",
              "Point intérieur, point adhérent ; intérieur, adhérence et frontière d'une partie ; caractérisation séquentielle des points adhérents et des fermés.",
              "Partie dense ; invariance des notions topologiques par passage à une norme équivalente.",
              "Topologie induite sur une partie $A$ : ouverts relatifs, fermés relatifs, voisinages relatifs et caractérisation séquentielle des fermés relatifs."
            ],
            "capacites": [
              "Savoir qu'une boule ouverte est ouverte, qu'une boule fermée et une sphère sont fermées, et qu'un produit fini d'ouverts (resp. fermés) est ouvert (resp. fermé).",
              "Caractériser ouverts relatifs $U = V \\cap A$ et fermés relatifs $F = G \\cap A$ et utiliser la caractérisation séquentielle."
            ]
          },
          {
            "titre": "Étude locale d'une application, continuité",
            "contenus": [
              "Limite en un point adhérent à une partie $A$ et caractérisation séquentielle.",
              "Extensions : limite lorsque $\\|x\\| \\to +\\infty$, limite en $\\pm\\infty$ sur une partie de $\\mathbb{R}$, limite infinie pour une fonction réelle, cas d'un produit fini d'espaces normés.",
              "Opérations algébriques sur les limites et limite d'une composée.",
              "Continuité en un point (caractérisation séquentielle), applications continues, opérations et composition.",
              "Prolongement/égalité : deux applications continues coïncidant sur une partie dense sont égales ; image réciproque d'un ouvert ou d'un fermé par une application continue.",
              "Applications uniformément continues et applications lipschitziennes (toute application lipschitzienne est uniformément continue)."
            ],
            "capacites": [
              "Exploiter la densité pour établir des identités entre fonctions continues.",
              "Connaître le caractère $1$-lipschitzien de $x \\mapsto d(x, B)$ pour $B \\neq \\emptyset$."
            ]
          },
          {
            "titre": "Applications linéaires et multilinéaires continues",
            "contenus": [
              "Critère de continuité d'une application linéaire $u \\in \\mathcal{L}(E, F)$ : $\\exists C > 0, \\forall x \\in E, \\|u(x)\\|_F \\leqslant C\\|x\\|_E$.",
              "Espace $\\mathcal{L}_c(E, F)$ et norme d'opérateur (norme subordonnée) $\\|\\!|u\\|\\!|$ (ou $\\|\\!|u\\|\\!|_{\\mathrm{op}}$).",
              "La norme d'opérateur est une norme sur $\\mathcal{L}_c(E, F)$ et est sous-multiplicative : $\\|\\!|v \\circ u\\|\\!| \\leqslant \\|\\!|v\\|\\!|\\,\\|\\!|u\\|\\!|$.",
              "Critère de continuité des applications multilinéaires."
            ],
            "capacites": [
              "Maîtriser les expressions équivalentes de $\\|\\!|u\\|\\!|$ ($\\sup_{\\|x\\|\\leqslant 1}$, $\\sup_{\\|x\\|=1}$, $\\sup_{x\\neq 0} \\|u(x)\\|/\\|x\\|$, $\\inf C$).",
              "Adapter aux matrices : savoir que les normes usuelles $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ ne sont pas en général les normes d'opérateurs, mais que les normes d'opérateurs associées aux normes $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ sur $\\mathbb{K}^p,\\mathbb{K}^n$ s'adaptent aux matrices (attention : le texte indique « Les normes usuelles $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ sont des normes d'opérateurs sur $\\mathcal{M}_{n,p}(\\mathbb{K})$ » en référence à la définition matricielle choisie $\\|A\\|_1 = \\sup_{1\\leqslant j\\leqslant p} \\sum_{i=1}^n |a_{i,j}|$ et $\\|A\\|_\\infty = \\sup_{1\\leqslant i\\leqslant n} \\sum_{j=1}^p |a_{i,j}|$)."
            ]
          },
          {
            "titre": "Parties compactes d'un espace vectoriel normé",
            "contenus": [
              "Définition d'une partie compacte $K$ par la propriété de Bolzano-Weierstrass (toute suite de $K$ admet une valeur d'adhérence dans $K$).",
              "Propriétés : toute partie compacte est fermée et bornée ; tout fermé relatif d'un compact est compact ; produit fini de compacts.",
              "Suite dans un compact : convergence si et seulement si elle admet une unique valeur d'adhérence.",
              "Théorème de Heine : toute application continue sur un compact est uniformément continue.",
              "Image d'un compact par une application continue (compacte) et théorème des bornes atteintes pour une fonction réelle continue sur un compact non vide."
            ],
            "capacites": [
              "Prouver l'existence d'un extremum global en se ramenant par coercivité ou restriction à un compact.",
              "La propriété de Borel-Lebesgue est hors programme."
            ]
          },
          {
            "titre": "Parties connexes par arcs d'un espace vectoriel normé",
            "contenus": [
              "Arc (chemin continu) joignant deux points et définition d'une partie connexe par arcs.",
              "Composantes connexes par arcs ; cas des parties convexes et des parties étoilées.",
              "Les parties connexes par arcs de $\\mathbb{R}$ sont exactement les intervalles.",
              "L'image d'une partie connexe par arcs par une application continue est connexe par arcs ; généralisation du théorème des valeurs intermédiaires."
            ],
            "capacites": [
              "Savoir justifier la connexité par arcs géométriquement (dans les cas simples, un dessin pertinent peut valoir preuve) et appliquer le TVI généralisé."
            ]
          },
          {
            "titre": "Espaces vectoriels normés de dimension finie",
            "contenus": [
              "Équivalence de toutes les normes sur un espace vectoriel de dimension finie ; topologie naturelle associée.",
              "Convergence d'une suite ou limite d'une fonction équivalente à celle de ses coordonnées dans une base.",
              "Caractérisation des compacts en dimension finie : parties fermées et bornées ; convergence d'une suite bornée admettant une unique valeur d'adhérence.",
              "Tout sous-espace vectoriel de dimension finie d'un espace normé est fermé.",
              "Continuité automatique de toute application linéaire $\\mathcal{L}(E, F) = \\mathcal{L}_c(E, F)$ lorsque $\\dim E < +\\infty$, ainsi que des applications polynomiales et multilinéaires sur un produit d'espaces de dimension finie."
            ],
            "capacites": [
              "Reconnaître immédiatement la continuité d'applications classiques (déterminant, produit matriciel, composition d'applications linéaires).",
              "La démonstration de l'équivalence des normes en dimension finie n'est pas exigible."
            ]
          }
        ]
      },
      {
        "id": "mp-reduction",
        "period": "Première période",
        "titre": "Réduction des endomorphismes et des matrices carrées",
        "cat": "algebre",
        "keywords": [
          "reduction",
          "endomorphismes",
          "matrices",
          "somme directe",
          "blocs",
          "sous-espace stable",
          "valeurs propres",
          "vecteurs propres",
          "spectre",
          "polynome caracteristique",
          "diagonalisation",
          "trigonalisation",
          "nilpotent",
          "polynome annulateur",
          "polynome minimal",
          "decomposition des noyaux",
          "decomposition spectrale",
          "cayley-hamilton",
          "sous-espaces caracteristiques"
        ],
        "resume": "Étudier la réduction des endomorphismes et matrices carrées en dimension finie (sur un sous-corps de $\\mathbb{C}$, pratiquement $\\mathbb{R}$ ou $\\mathbb{C}$) en articulant l'approche géométrique (sous-espaces stables, éléments propres) et l'approche algébrique (polynômes annulateurs, minimal, décomposition des noyaux).",
        "horsProgramme": [
          "Notion de valeur spectrale",
          "Pratique de la trigonalisation effective (hors objectif)",
          "Démonstration du produit matriciel par blocs (non exigible)",
          "Démonstration du théorème de Cayley-Hamilton (non exigible)"
        ],
        "parties": [
          {
            "titre": "Compléments d'algèbre linéaire",
            "contenus": [
              "Somme et somme directe d'une famille finie de sous-espaces vectoriels ; caractérisation par l'unicité de la décomposition du vecteur nul et par la dimension ($\\dim \\sum F_i \\leqslant \\sum \\dim F_i$).",
              "Base adaptée à une somme directe $E = \\bigoplus_{i=1}^p E_i$, projecteurs associés et recollement d'applications linéaires $u_i \\in \\mathcal{L}(E_i, F)$.",
              "Matrices définies par blocs : interprétation géométrique, opérations par blocs (combinaison linéaire, produit, transposition), transvections par blocs, invariance et calcul du déterminant d'une matrice triangulaire par blocs."
            ],
            "capacites": [
              "Utiliser une base adaptée et les matrices par blocs pour simplifier des calculs de déterminants ou de produits (démonstration du produit par blocs non exigible)."
            ]
          },
          {
            "titre": "Sous-espaces stables ; éléments propres d'un endomorphisme, d'une matrice carrée",
            "contenus": [
              "Sous-espace $F$ stable par $u$, endomorphisme induit $u_F$, somme et intersection de sous-espaces stables ; traduction matricielle dans une base adaptée (matrices triangulaires ou diagonales par blocs) ; droite stable.",
              "Valeur propre, vecteur propre (non nul), sous-espace propre et spectre d'un endomorphisme en dimension finie (cas des projecteurs et symétries).",
              "Somme directe d'une famille finie de sous-espaces propres ; liberté d'une famille de vecteurs propres associés à des valeurs propres distinctes ; majoration $|\\mathrm{Sp}(u)| \\leqslant \\dim E$.",
              "Stabilité de $\\ker u$ et $\\operatorname{Im} u$ par $v$ lorsque $u$ et $v$ commutent (en particulier stabilité des sous-espaces propres).",
              "Éléments propres et spectre d'une matrice carrée ; invariance du spectre par similitude ; inclusion $\\mathrm{Sp}_{\\mathbb{K}}(M) \\subset \\mathrm{Sp}_{\\mathbb{L}}(M)$ si $\\mathbb{K} \\subset \\mathbb{L}$."
            ],
            "capacites": [
              "Traduire la stabilité d'une décomposition en somme directe sur la matrice.",
              "Exploiter la commutation de deux endomorphismes pour étudier leurs sous-espaces propres."
            ]
          },
          {
            "titre": "Polynôme caractéristique",
            "contenus": [
              "Polynôme caractéristique $\\chi_A$, $\\chi_u$ (convention unitaire) et valeurs des coefficients de degrés $0$ et $n-1$.",
              "Invariance par transposition et par similitude ; les valeurs propres dans $\\mathbb{K}$ sont les racines de $\\chi_u$.",
              "Multiplicité d'une valeur propre $\\lambda$ et inégalité $1 \\leqslant \\dim E_\\lambda \\leqslant m(\\lambda)$.",
              "Si $\\chi_u$ est scindé, somme des valeurs propres égale à $\\mathrm{Tr}(u)$ et produit égal à $\\det(u)$.",
              "Polynôme caractéristique d'une matrice triangulaire et d'un endomorphisme induit (divisibilité de $\\chi_u$ par $\\chi_{u_F}$)."
            ],
            "capacites": [
              "Calculer $\\chi_A$, exprimer trace et déterminant lorsque $\\chi_A$ est scindé, et relier le polynôme caractéristique à un sous-espace stable."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées diagonalisables",
            "contenus": [
              "Définition d'un endomorphisme diagonalisable et d'une matrice diagonalisable (similitude à une diagonale) ; cas des projecteurs et des symétries.",
              "Caractérisations : $E = \\bigoplus_{\\lambda \\in \\mathrm{Sp}(u)} E_\\lambda$, $\\sum_{\\lambda \\in \\mathrm{Sp}(u)} \\dim E_\\lambda = \\dim E$.",
              "Critère via $\\chi_u$ : $\\chi_u$ scindé sur $\\mathbb{K}$ et $\\dim E_\\lambda = m(\\lambda)$ pour toute valeur propre $\\lambda$.",
              "Condition suffisante : $n$ valeurs propres distinctes en dimension $n$ ($\\chi_u$ scindé à racines simples)."
            ],
            "capacites": [
              "Mener une diagonalisation effective dans des cas standard (en pratique $n=2$ ou $n=3$)."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées trigonalisables",
            "contenus": [
              "Définition d'un endomorphisme trigonalisable et d'une matrice trigonalisable ; interprétation géométrique.",
              "Critère : $u$ est trigonalisable si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$ (toujours vrai sur $\\mathbb{C}$).",
              "Expression de la trace et du déterminant d'un endomorphisme ou d'une matrice trigonalisable à l'aide des valeurs propres."
            ],
            "capacites": [
              "La pratique générale de la trigonalisation effective n'est pas un objectif du programme."
            ]
          },
          {
            "titre": "Endomorphismes nilpotents, matrices nilpotentes",
            "contenus": [
              "Définition d'un endomorphisme nilpotent et d'une matrice nilpotente ; indice de nilpotence.",
              "Caractérisation : $u$ est nilpotent si et seulement si $u$ est trigonalisable avec pour seule valeur propre $0$ (équivaut à $\\chi_u(X) = X^n$).",
              "L'indice de nilpotence est majoré par $\\dim E$."
            ],
            "capacites": [
              "Reconnaître une matrice nilpotente à partir de son polynôme caractéristique ou de sa trigonalisation."
            ]
          },
          {
            "titre": "Polynômes d'un endomorphisme, d'une matrice carrée",
            "contenus": [
              "Morphisme d'algèbres $P \\mapsto P(u)$ de $\\mathbb{K}[X]$ dans $\\mathcal{L}(E)$ (resp. $\\mathcal{M}_n(\\mathbb{K})$) ; idéal annulateur et sous-algèbre commutative $\\mathbb{K}[u]$ (resp. $\\mathbb{K}[M]$).",
              "Polynôme minimal unitaire $\\pi_u$ (ou $\\mu_u$), $\\pi_M$ ; si $d = \\deg \\pi_u$, la famille $(u^k)_{0 \\leqslant k \\leqslant d-1}$ est une base de $\\mathbb{K}[u]$.",
              "Si $u(x) = \\lambda x$, alors $P(u)(x) = P(\\lambda)x$ ; toute valeur propre est racine de tout polynôme annulateur ; les racines de $\\pi_u$ dans $\\mathbb{K}$ sont exactement les valeurs propres de $u$."
            ],
            "capacites": [
              "Déterminer le polynôme minimal et l'utiliser pour calculer $u^k$ ou $u^{-1}$ et identifier les valeurs propres possibles."
            ]
          },
          {
            "titre": "Lemme de décomposition des noyaux",
            "contenus": [
              "Si $P_1, \\dots, P_r \\in \\mathbb{K}[X]$ sont deux à deux premiers entre eux et $P = \\prod_{i=1}^r P_i$, alors $\\ker(P(u)) = \\bigoplus_{i=1}^r \\ker(P_i(u))$."
            ],
            "capacites": [
              "Utiliser les projecteurs de la décomposition (via Bézout) et appliquer le lemme pour prouver des critères de réduction."
            ]
          },
          {
            "titre": "Application à la réduction de la notion de polynôme annulateur",
            "contenus": [
              "Critère de diagonalisabilité : $u$ est diagonalisable si et seulement s'il existe un polynôme annulateur scindé à racines simples (ou si et seulement si $\\pi_u$ est scindé à racines simples).",
              "Décomposition spectrale d'un endomorphisme diagonalisable : $u = \\sum_{i=1}^r \\lambda_i p_i$ avec les projecteurs associés à $E = \\bigoplus F_i$, et $P(u) = \\sum_{i=1}^r P(\\lambda_i) p_i$.",
              "Polynôme minimal d'un endomorphisme induit (divise $\\pi_u$) ; tout endomorphisme induit sur un sous-espace stable par un endomorphisme diagonalisable est diagonalisable.",
              "Critère de trigonalisabilité : $u$ est trigonalisable si et seulement s'il annule un polynôme scindé (ou si $\\pi_u$ est scindé)."
            ],
            "capacites": [
              "Traduire tous ces critères dans le registre matriciel.",
              "Utiliser la décomposition spectrale pour calculer des polynômes ou puissances d'un endomorphisme diagonalisable."
            ]
          },
          {
            "titre": "Théorème de Cayley-Hamilton et sous-espaces caractéristiques",
            "contenus": [
              "Théorème de Cayley-Hamilton : $\\chi_u(u) = 0$ (et $\\chi_A(A) = 0$).",
              "Sous-espaces caractéristiques d'un endomorphisme dont $\\chi_u$ est scindé ; $E$ est somme directe des sous-espaces caractéristiques $\\ker((u - \\lambda \\mathrm{id})^{m(\\lambda)})$.",
              "Sur chaque sous-espace caractéristique (de dimension égale à la multiplicité $m(\\lambda)$), $u$ induit la somme d'une homothétie $\\lambda \\mathrm{id}$ et d'un endomorphisme nilpotent.",
              "Traduction matricielle : similitude à une matrice diagonale par blocs, chaque bloc étant triangulaire à diagonale constante."
            ],
            "capacites": [
              "La démonstration du théorème de Cayley-Hamilton n'est pas exigible.",
              "Savoir exploiter la décomposition en sous-espaces caractéristiques pour l'étude théorique ou le calcul des puissances."
            ]
          }
        ]
      },
      {
        "id": "mp-series-sommables",
        "period": "Première période",
        "titre": "Séries dans un espace normé de dimension finie ; familles sommables",
        "cat": "analyse",
        "keywords": [
          "series numeriques",
          "comparaison serie integrale",
          "sommation des relations de comparaison",
          "cesaro",
          "abel",
          "sommation par parties",
          "series vectorielles",
          "convergence absolue",
          "algebre normee",
          "serie de neumann",
          "exponentielle de matrice",
          "ensembles denombrables",
          "familles sommables",
          "sommation par paquets",
          "fubini",
          "suites doubles",
          "produit de cauchy"
        ],
        "resume": "Consolider les séries numériques (MPSI), étendre les séries aux espaces normés de dimension finie afin de définir l'exponentielle d'endomorphismes et de matrices, et introduire les ensembles dénombrables et familles sommables en vue notamment des probabilités.",
        "horsProgramme": [
          "Critère de Cauchy pour les séries",
          "Démonstration du caractère non dénombrable de $\\mathbb{R}$ (non exigible)",
          "Démonstration du théorème de sommation par paquets"
        ],
        "parties": [
          {
            "titre": "Révisions sur les séries numériques",
            "contenus": [
              "Comparaison série-intégrale entre $\\int_0^{+\\infty} f(t)\\,\\mathrm{d}t$ et $\\sum_{n\\geqslant 0} f(n)$ pour $f:[0,+\\infty[\\to\\mathbb{R}_+$ continue par morceaux et décroissante ; séries de Riemann.",
              "Sommation des relations de comparaison ($O$, $o$, $\\sim$) pour des séries à suite de référence de signe constant, dans les cas convergent et divergent ; application au théorème de Cesàro.",
              "Exemples d'utilisation de la formule de sommation par parties (transformation d'Abel) pour ramener l'étude d'une série non absolument convergente à celle d'une série absolument convergente."
            ],
            "capacites": [
              "Estimer des sommes partielles de séries divergentes ou des restes de séries convergentes par comparaison série-intégrale."
            ]
          },
          {
            "titre": "Séries à valeurs dans un espace normé de dimension finie",
            "contenus": [
              "Sommes partielles, convergence, divergence, somme $\\sum_{n=0}^{+\\infty} u_n$ et reste d'ordre $n$ ; divergence grossière si $u_n \\not\\to 0$.",
              "Linéarité de la somme ; lien suite-série via les séries télescopiques $\\sum (u_{n+1} - u_n)$.",
              "Convergence absolue ; en dimension finie, toute série absolument convergente converge et vérifie l'inégalité triangulaire.",
              "Algèbre normée de dimension finie : série géométrique de Neumann $\\sum_{n\\geqslant 0} a^n = (e-a)^{-1}$ pour $\\|a\\|<1$, et définition de l'exponentielle $\\exp(u) = \\sum_{n=0}^{+\\infty} \\frac{u^n}{n!}$.",
              "Cas particuliers de l'exponentielle d'un complexe, d'un endomorphisme ou d'une matrice carrée ; exponentielle d'une matrice diagonale, de matrices semblables et spectre de $\\exp(A)$."
            ],
            "capacites": [
              "Le critère de Cauchy est hors programme.",
              "Calculer $\\exp(A)$ sur des matrices diagonales, diagonalisables ou nilpotentes."
            ]
          },
          {
            "titre": "Familles sommables de nombres complexes",
            "contenus": [
              "Ensembles dénombrables et au plus dénombrables : $\\mathbb{Z}$, $\\mathbb{N}^p$, $\\mathbb{Q}$, parties infinies de $\\mathbb{N}$, produit fini et réunion dénombrable ; non-dénombrabilité de $\\mathbb{R}$.",
              "Familles sommables de réels positifs dans $[0,+\\infty]$ : somme $\\sum_{i\\in I} u_i = \\sup_{F\\text{ finie}} \\sum_{i\\in F} u_i$, invariance par bijection, support au plus dénombrable, comparaison, théorème de sommation par paquets et théorème de Fubini positif (suites doubles).",
              "Familles sommables de nombres complexes ($\\ell^1(I)$) : définition via $\\sum_{i\\in I}|u_i| < +\\infty$, somme réelle/complexe, lien avec la convergence absolue pour $I = \\mathbb{N}$, invariance par permutation, critère de comparaison, linéarité et inégalité triangulaire.",
              "Théorème de sommation par paquets, théorème de Fubini et interversion des sommations pour les suites doubles ; produit de familles sommables.",
              "Produit de Cauchy de deux séries absolument convergentes et application à $\\exp(u+v) = \\exp(u)\\exp(v)$ lorsque $uv = vu$ dans une algèbre normée de dimension finie."
            ],
            "capacites": [
              "Pour une famille positive, justifier la sommabilité directement par les calculs dans $[0,+\\infty]$ ; pour une famille complexe, étudier d'abord la sommabilité des modules avant d'intervertir les sommes.",
              "Démontrer la relation fonctionnelle $\\exp(u+v)=\\exp(u)\\exp(v)$ pour $u$ et $v$ qui commutent."
            ]
          }
        ]
      },
      {
        "id": "mp-fonctions-vectorielles",
        "period": "Première période",
        "titre": "Fonctions vectorielles d'une variable réelle",
        "cat": "analyse",
        "keywords": [
          "fonctions vectorielles",
          "derivation",
          "taux d'accroissement",
          "vitesse",
          "acceleration",
          "leibniz",
          "integration sur un segment",
          "sommes de riemann",
          "theoreme fondamental",
          "inegalite des accroissements finis",
          "taylor",
          "taylor-young",
          "taylor-lagrange",
          "reste integral"
        ],
        "resume": "Étendre la dérivation et l'intégration sur un segment aux fonctions d'une variable réelle à valeurs dans un espace vectoriel normé de dimension finie $F$, en dégager les interprétations cinématiques et en déduire l'inégalité des accroissements finis et les formules de Taylor.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Dérivation",
            "contenus": [
              "Dérivabilité en un point (taux d'accroissement, DL à l'ordre $1$), caractérisation coordonnée par coordonnée dans une base de $F$, interprétation cinématique (vitesse) et géométrique (tangente) ; dérivabilité sur un intervalle.",
              "Opérations sur les fonctions dérivables : combinaison linéaire, $L \\circ f$ ($L$ linéaire), $B(f,g)$ ($B$ bilinéaire), $M(f_1,\\dots,f_p)$ ($M$ multilinéaire), produit scalaire et $\\|f\\|^2$ dans un espace euclidien, déterminant, composée $f \\circ \\varphi$.",
              "Dérivées d'ordre supérieur, espace $\\mathcal{C}^k(I, F)$ et algèbre $\\mathcal{C}^k(I)$ ($0 \\leqslant k \\leqslant +\\infty$) ; accélération ; formule de Leibniz pour $B(f,g)$ ; classe $\\mathcal{C}^k$ de $f \\circ \\varphi$."
            ],
            "capacites": [
              "Dériver efficacement des applications bilinéaires ou multilinéaires (produit scalaire, norme euclidienne au carré, déterminant).",
              "Exploiter l'interprétation cinématique des dérivées première et seconde."
            ]
          },
          {
            "titre": "Intégration sur un segment",
            "contenus": [
              "Intégrale sur $[a,b]$ d'une fonction continue par morceaux à valeurs dans $F$ (définie coordonnée par coordonnée) ; linéarité, relation de Chasles, composition par une application linéaire $L\\left(\\int_a^b f\\right) = \\int_a^b L\\circ f$.",
              "Inégalité triangulaire $\\left\\|\\int_a^b f\\right\\| \\leqslant \\int_a^b \\|f\\|$ et convergence des sommes de Riemann à pas constant.",
              "Intégrale fonction de sa borne supérieure $x \\mapsto \\int_a^x f(t)\\,\\mathrm{d}t$, théorème fondamental du calcul intégral ($G(x) = G(a) + \\int_a^x f(t)\\,\\mathrm{d}t$) et rappels sur le calcul de primitives.",
              "Inégalité des accroissements finis pour une fonction de classe $\\mathcal{C}^1$ : $\\|f(b)-f(a)\\| \\leqslant M(b-a)$ si $\\|f'\\| \\leqslant M$ sur $[a,b]$.",
              "Formules de Taylor : Taylor avec reste intégral (classe $\\mathcal{C}^{n+1}$), inégalité de Taylor-Lagrange (classe $\\mathcal{C}^n$, ou $\\mathcal{C}^{n+1}$ selon l'hypothèse de majoration de $f^{(n+1)}$ : le texte mentionne classe $\\mathcal{C}^n$ pour Taylor-Lagrange et Taylor-Young) et formule de Taylor-Young (locale)."
            ],
            "capacites": [
              "Distinguer clairement la nature locale de Taylor-Young des résultats globaux (Taylor avec reste intégral, inégalité de Taylor-Lagrange).",
              "Utiliser l'inégalité des accroissements finis pour des majorations vectorielles."
            ]
          }
        ]
      },
      {
        "id": "mp-suites-series-fonctions",
        "period": "Première période",
        "titre": "Suites et séries de fonctions",
        "cat": "analyse",
        "keywords": [
          "suites de fonctions",
          "series de fonctions",
          "convergence simple",
          "convergence uniforme",
          "convergence normale",
          "double limite",
          "interversion",
          "continuite",
          "integration terme a terme",
          "derivation terme a terme",
          "approximation uniforme",
          "fonctions en escalier",
          "weierstrass"
        ],
        "resume": "Définir les modes de convergence (simple, uniforme, normale) des suites et séries de fonctions à valeurs dans un espace normé de dimension finie $F$, étudier le transfert des propriétés par passage à la limite et présenter les théorèmes d'approximation uniforme sur un segment.",
        "horsProgramme": [
          "Démonstration du théorème d'interversion des limites (double limite) (non exigible)",
          "Démonstration du théorème d'approximation polynomiale de Weierstrass (non exigible)"
        ],
        "parties": [
          {
            "titre": "Modes de convergence d'une suite ou d'une série de fonctions",
            "contenus": [
              "Convergence simple d'une suite ou d'une série d'applications de $X$ dans $F$ (définie via les sommes partielles pour une série).",
              "Convergence uniforme d'une suite ou d'une série ; implication convergence uniforme $\\implies$ convergence simple ; critère via la convergence uniforme des restes vers $0$ pour une série.",
              "Interprétation dans l'espace normé $(\\mathcal{B}(X, F), \\|\\cdot\\|_\\infty)$ des fonctions bornées.",
              "Convergence normale d'une série de fonctions ; implication convergence normale $\\implies$ convergence uniforme et convergence absolue en tout point."
            ],
            "capacites": [
              "Démontrer la convergence normale à l'aide d'une série numérique majorante $\\sum \\alpha_n$ avec $\\|f_n\\|_\\infty \\leqslant \\alpha_n$.",
              "Choisir l'intervalle ou la partie adaptée (ex. tout segment) pour obtenir la convergence uniforme."
            ]
          },
          {
            "titre": "Stabilité des propriétés des fonctions par passage à la limite",
            "contenus": [
              "Théorème de la double limite (interversion de limites en un point adhérent à $X$, ou en $\\pm\\infty$ sur un intervalle) sous hypothèse de convergence uniforme.",
              "Théorème de continuité en un point ou sur un domaine (y compris sous hypothèse locale, notamment sur tout segment) ; application à la continuité de $a \\mapsto (e-a)^{-1}$ et $a \\mapsto \\exp(a)$ dans une algèbre normée de dimension finie.",
              "Intégration d'une limite uniforme sur tout segment : convergence uniforme de $x \\mapsto \\int_{x_0}^x f_n$ vers $x \\mapsto \\int_{x_0}^x f$, et théorème d'intégration terme à terme sur un segment.",
              "Dérivation d'une suite (ou série) de fonctions de classe $\\mathcal{C}^1$ et extension à la classe $\\mathcal{C}^k$ (convergence simple des dérivées d'ordre $< k$ et convergence uniforme de la dérivée $k$-ième sur tout segment) ; application à la dérivation de $t \\mapsto \\exp(ta)$ et à $e^{(t+s)a} = e^{ta}e^{sa}$."
            ],
            "capacites": [
              "Vérifier méthodiquement les hypothèses d'interversion limite-somme, continuité, intégration sur un segment et dérivation terme à terme.",
              "Savoir localiser la convergence uniforme sur tout segment $[a,b]$ ou $[\\alpha, \\beta]$."
            ]
          },
          {
            "titre": "Approximation uniforme",
            "contenus": [
              "Approximation uniforme d'une fonction continue par morceaux sur $[a,b]$ à valeurs dans $F$ par une suite de fonctions en escalier.",
              "Théorème d'approximation polynomiale de Weierstrass : toute fonction continue sur un segment à valeurs complexes y est limite uniforme d'une suite de fonctions polynomiales."
            ],
            "capacites": [
              "Exploiter le théorème de Weierstrass dans des problèmes d'analyse (par exemple annulation d'intégrales $\\int_a^b t^n f(t)\\,\\mathrm{d}t = 0$)."
            ]
          }
        ]
      },
      {
        "id": "mp-series-entieres",
        "period": "Première période",
        "titre": "Séries entières",
        "cat": "analyse",
        "keywords": [
          "series entieres",
          "rayon de convergence",
          "lemme d'abel",
          "d'alembert",
          "produit de cauchy",
          "abel radial",
          "developpement en serie entiere",
          "dse",
          "taylor",
          "developpements usuels"
        ],
        "resume": "Étudier la convergence des séries entières de la variable complexe ou réelle via le rayon de convergence, les propriétés de régularité de leur somme et le développement en série entière des fonctions usuelles (ou solutions d'équations différentielles).",
        "horsProgramme": [
          "Étude des propriétés de la somme au bord du disque ouvert de convergence (hors objectif)",
          "Démonstration du théorème d'Abel radial"
        ],
        "parties": [
          {
            "titre": "Rayon de convergence d'une série entière",
            "contenus": [
              "Série entière $\\sum_{n\\geqslant 0} a_n z^n$ ; lemme d'Abel et définition du rayon de convergence $R \\in [0, +\\infty]$.",
              "Disque ouvert de convergence $D(0, R)$ et intervalle ouvert de convergence $]-R, R[$ : convergence absolue pour $|z|<R$, divergence grossière pour $|z|>R$.",
              "Comparaison des rayons de convergence ($|a_n| \\leqslant |b_n|$, $a_n = O(b_n)$, $|a_n| \\sim |b_n|$) ; invariance du rayon de $\\sum n^\\alpha a_n z^n$ et de la série dérivée.",
              "Calcul du rayon par la règle de d'Alembert ; somme et produit de Cauchy de deux séries entières (minoration du rayon, linéarité et produit des sommes)."
            ],
            "capacites": [
              "Déterminer le rayon de convergence d'une série entière dans des cas standard."
            ]
          },
          {
            "titre": "Continuité de la somme d'une série entière de la variable complexe",
            "contenus": [
              "Convergence normale sur tout disque fermé $\\overline{D}(0, r)$ avec $0 < r < R$ (donc sur tout compact contenu dans $D(0, R)$).",
              "Continuité de la somme $z \\mapsto \\sum_{n=0}^{+\\infty} a_n z^n$ sur le disque ouvert de convergence $D(0, R)$."
            ],
            "capacites": [
              "Justifier la convergence normale sur les disques fermés de rayon strictement inférieur à $R$."
            ]
          },
          {
            "titre": "Régularité de la somme d'une série entière de la variable réelle",
            "contenus": [
              "Théorème d'Abel radial : si $R \\in [0,+\\infty[$ et $\\sum a_n R^n$ converge, alors $\\lim_{x\\to R^-} \\sum_{n=0}^{+\\infty} a_n x^n = \\sum_{n=0}^{+\\infty} a_n R^n$.",
              "Primitivation et dérivation terme à terme sur $]-R, R[$ ; la somme est de classe $\\mathcal{C}^\\infty$ sur $]-R, R[$ et $a_k = \\frac{f^{(k)}(0)}{k!}$.",
              "Unicité des coefficients : si deux séries entières coïncident sur un voisinage de $0$ (ou sur $]0, \\alpha]$), leurs coefficients sont égaux."
            ],
            "capacites": [
              "Utiliser les dérivations et primitivations terme à terme pour calculer des sommes de séries entières ou de séries numériques (via Abel radial)."
            ]
          },
          {
            "titre": "Développement d'une fonction en série entière, développements usuels",
            "contenus": [
              "Fonction développable en série entière au voisinage d'un point, sur $D(0, R)$ ou sur $]-r, r[$ ; lien avec la série de Taylor en $0$.",
              "Développements usuels dans le domaine complexe ($e^z$, $\\frac{1}{1-z}$) et réel : $e^{at}$ ($a\\in\\mathbb{C}$), $\\operatorname{sh} t$, $\\operatorname{ch} t$, $\\sin t$, $\\cos t$, $\\arctan t$, $\\ln(1+t)$, $(1+t)^\\alpha$ ($\\alpha\\in\\mathbb{R}$)."
            ],
            "capacites": [
              "Connaître par cœur les développements en série entière usuels avec leur rayon de convergence.",
              "Déterminer un développement en série entière à l'aide d'une équation différentielle ou par opérations."
            ]
          }
        ]
      },
      {
        "id": "mp-euclidien",
        "period": "Seconde période",
        "titre": "Endomorphismes d'un espace euclidien",
        "cat": "geometrie",
        "keywords": [
          "espace prehilbertien",
          "espace euclidien",
          "projection orthogonale",
          "gram-schmidt",
          "bessel",
          "adjoint",
          "matrices orthogonales",
          "isometries vectorielles",
          "rotation",
          "reflexion",
          "groupe orthogonal",
          "o(e)",
          "so(e)",
          "endomorphismes autoadjoints",
          "matrices symetriques",
          "theoreme spectral",
          "autoadjoint positif",
          "defini positif"
        ],
        "resume": "Consolider les acquis sur les espaces préhilbertiens réels et étudier la réduction des isométries vectorielles et des endomorphismes autoadjoints d'un espace euclidien, y compris les endomorphismes autoadjoints positifs et définis positifs en vue de l'optimisation.",
        "horsProgramme": [
          "Toute notion sur les espaces préhilbertiens complexes",
          "Pratique du calcul des éléments géométriques caractéristiques d'un élément de $SO_3(\\mathbb{R})$ (hors attendu)"
        ],
        "parties": [
          {
            "titre": "Rappels et compléments sur les espaces préhilbertiens réels",
            "contenus": [
              "Projection orthogonale sur un sous-espace de dimension finie, expression en base orthonormale et caractérisation métrique (minimisation de distance).",
              "Suites orthogonales et orthonormales ; procédé d'orthogonalisation de Gram-Schmidt et exemples de polynômes orthogonaux.",
              "Inégalité de Bessel : pour $(e_n)_{n\\in\\mathbb{N}}$ orthonormale, $\\sum_{n\\in\\mathbb{N}} \\langle x, e_n\\rangle^2 \\leqslant \\|x\\|^2$."
            ],
            "capacites": [
              "Mettre en œuvre Gram-Schmidt pour orthogonaliser une famille libre et exprimer un projeté orthogonal."
            ]
          },
          {
            "titre": "Formes linéaires d'un espace euclidien, adjoint d'un endomorphisme",
            "contenus": [
              "Théorème de représentation de Riesz des formes linéaires sur un espace euclidien $E$ (isomorphisme canonique avec $E$).",
              "Existence et unicité de l'adjoint $u^*$ d'un endomorphisme $u \\in \\mathcal{L}(E)$ : $\\forall x, y \\in E, \\langle u(x), y\\rangle = \\langle x, u^*(y)\\rangle$.",
              "Propriétés : $\\ker u^* = (\\operatorname{Im} u)^\\perp$, $\\operatorname{Im} u^* = (\\ker u)^\\perp$, $\\operatorname{rg}(u^*) = \\operatorname{rg}(u)$, linéarité, $(v \\circ u)^* = u^* \\circ v^*$, $(u^*)^* = u$.",
              "Matrice de $u^*$ dans une base orthonormée ($^t A$) ; stabilité de $F^\\perp$ par $u^*$ lorsque $F$ est stable par $u$."
            ],
            "capacites": [
              "Traduire matriciellement l'adjoint en base orthonormée et utiliser la stabilité de l'orthogonal."
            ]
          },
          {
            "titre": "Matrices orthogonales",
            "contenus": [
              "Matrice orthogonale ($^t A A = I_n$) ; caractérisation par le caractère orthonormal des colonnes ou des lignes.",
              "Interprétation comme matrice de changement de base orthonormée ; matrices orthogonalement semblables.",
              "Groupe orthogonal $O_n(\\mathbb{R})$ ; déterminant $\\pm 1$, matrices orthogonales directes/indirectes et groupe spécial orthogonal $SO_n(\\mathbb{R})$.",
              "Orientation d'un espace vectoriel réel de dimension finie et bases orthonormées directes (b.o.n.d.)."
            ],
            "capacites": [
              "Reconnaître une matrice orthogonale et distinguer isométries directes et indirectes via le déterminant."
            ]
          },
          {
            "titre": "Isométries vectorielles d'un espace euclidien",
            "contenus": [
              "Définition d'une isométrie vectorielle (conservation linéaire des normes) ; exemples des symétries orthogonales et réflexions.",
              "Caractérisations : conservation du produit scalaire, image d'une base orthonormée, relation $u^* u = \\mathrm{id}_E$, matrice orthogonale en base orthonormée.",
              "Groupe orthogonal $O(E)$ et groupe spécial orthogonal $SO(E)$ ; déterminant d'une isométrie et d'une réflexion ; caractérisation d'une rotation par l'image d'une b.o.n.d."
            ],
            "capacites": [
              "Passer aisément du point de vue géométrique (isométrie) au point de vue matriciel en base orthonormée."
            ]
          },
          {
            "titre": "Isométries vectorielles en dimension 2",
            "contenus": [
              "Description complète de $O_2(\\mathbb{R})$ et $SO_2(\\mathbb{R})$ ; matrice de rotation $R(\\theta)$ et morphisme canonique surjectif $\\theta \\mapsto R(\\theta)$ de $\\mathbb{R}$ sur $SO_2(\\mathbb{R})$ (isomorphisme $\\mathbb{U} \\simeq SO_2(\\mathbb{R})$) ; commutativité de $SO_2(\\mathbb{R})$.",
              "Rotation vectorielle d'un plan euclidien orienté : indépendance de la matrice de $R(\\theta)$ par rapport à la b.o.n.d., mesure de l'angle d'une rotation.",
              "Classification des isométries d'un plan euclidien (rotation ou réflexion) et décomposition d'une rotation en produit de deux réflexions."
            ],
            "capacites": [
              "Classifier et caractériser toute isométrie vectorielle du plan euclidien."
            ]
          },
          {
            "titre": "Réduction des isométries vectorielles",
            "contenus": [
              "Stabilité de $F^\\perp$ par une isométrie lorsque $F$ est stable.",
              "Réduction en base orthonormée d'une isométrie vectorielle quelconque (blocs de taille $1$ égaux à $\\pm 1$ et blocs de rotation de taille $2$) et traduction matricielle.",
              "Cas particulier de dimension $3$ : réduction d'une isométrie directe de $SO(E)$ (axe et angle de rotation)."
            ],
            "capacites": [
              "Connaître la forme réduite d'une isométrie en dimension quelconque et en dimension $3$ (le calcul systématique des éléments caractéristiques dans $SO_3(\\mathbb{R})$ n'est pas un attendu)."
            ]
          },
          {
            "titre": "Endomorphismes autoadjoints d'un espace euclidien",
            "contenus": [
              "Endomorphisme autoadjoint ($u^* = u$, ensemble $\\mathcal{S}(E)$) ; stabilité de l'orthogonal d'un sous-espace stable.",
              "Caractérisation en base orthonormée par une matrice symétrique réelle ; les projecteurs orthogonaux sont exactement les projecteurs autoadjoints.",
              "Théorème spectral : $u$ est autoadjoint si et seulement s'il est diagonalisable en base orthonormée, ou si et seulement si $E$ est somme orthogonale de ses sous-espaces propres ($\\chi_u$ est scindé sur $\\mathbb{R}$).",
              "Traduction matricielle : toute matrice symétrique réelle est orthogonalement diagonalisable."
            ],
            "capacites": [
              "Diagonaliser une matrice symétrique réelle dans une base orthonormée et reconnaître un projecteur orthogonal."
            ]
          },
          {
            "titre": "Endomorphismes autoadjoints positifs, définis positifs",
            "contenus": [
              "Définition d'un endomorphisme autoadjoint positif ($\\mathcal{S}^+(E)$) ou défini positif ($\\mathcal{S}^{++}(E)$) via le signe de $\\langle u(x), x\\rangle$.",
              "Caractérisation spectrale : positivité (resp. stricte positivité) de toutes les valeurs propres.",
              "Matrices symétriques positives $\\mathcal{S}_n^+(\\mathbb{R})$ et définies positives $\\mathcal{S}_n^{++}(\\mathbb{R})$ et caractérisation spectrale."
            ],
            "capacites": [
              "Tester le caractère positif ou défini positif d'une matrice symétrique via ses valeurs propres (en lien avec l'optimisation d'ordre 2)."
            ]
          }
        ]
      },
      {
        "id": "mp-integrales-parametre",
        "period": "Seconde période",
        "titre": "Intégrales dépendant d'un paramètre",
        "cat": "analyse",
        "keywords": [
          "integrales a parametre",
          "convergence dominee",
          "tcd",
          "integration terme a terme",
          "continuite sous l'integrale",
          "derivation sous l'integrale",
          "leibniz",
          "euleriennes",
          "gamma",
          "laplace",
          "fourier"
        ],
        "resume": "Énoncer et exploiter le théorème de convergence dominée et les théorèmes d'intégration terme à terme, puis les appliquer à l'étude de la continuité, de la dérivabilité et du comportement asymptotique d'intégrales dépendant d'un paramètre.",
        "horsProgramme": [
          "Démonstration du théorème de convergence dominée",
          "Démonstration des théorèmes d'intégration terme à terme"
        ],
        "parties": [
          {
            "titre": "Passage à la limite sous l'intégrale",
            "contenus": [
              "Théorème de convergence dominée (TCD) pour une suite $(f_n)$ de fonctions continues par morceaux sur $I$ à valeurs complexes, avec hypothèse de domination $|f_n| \\leqslant \\varphi$ intégrable ; extension à une famille $(f_\\lambda)_{\\lambda \\in J}$ à paramètre continu.",
              "Théorème d'intégration terme à terme d'une série de fonctions positives continues par morceaux et intégrables sur $I$ (égalité dans $[0, +\\infty]$).",
              "Théorème d'intégration terme à terme d'une série de fonctions complexes sous convergence simple vers une fonction continue par morceaux et convergence de $\\sum \\int_I |f_n|$."
            ],
            "capacites": [
              "Vérifier en priorité les hypothèses de convergence simple, de domination et d'intégrabilité/sommabilité (sans excès de formalisme sur la continuité par morceaux en $t$).",
              "Savoir recourir au TCD sur les sommes partielles lorsque $\\sum \\int_I |f_n|$ diverge."
            ]
          },
          {
            "titre": "Régularité d'une fonction définie par une intégrale dépendant d'un paramètre",
            "contenus": [
              "Théorème de continuité sous le signe $\\int$ pour $g(x) = \\int_I f(x, t)\\,\\mathrm{d}t$ (domination globale ou locale, notamment sur tout segment).",
              "Théorème de dérivation sous le signe $\\int$ (classe $\\mathcal{C}^1$) et formule de Leibniz $g'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x,t)\\,\\mathrm{d}t$ sous hypothèse de domination globale ou locale sur tout segment.",
              "Extension à la classe $\\mathcal{C}^k$ sous hypothèses d'intégrabilité des dérivées partielles jusqu'à l'ordre $k-1$ et de domination locale de $\\frac{\\partial^k f}{\\partial x^k}$."
            ],
            "capacites": [
              "Utiliser la localisation sur tout segment $[a, b] \\subset J$ lorsque la domination globale sur $J \\times I$ n'est pas satisfaite."
            ]
          },
          {
            "titre": "Exemples d'applications",
            "contenus": [
              "Mise en œuvre du TCD et de l'intégration terme à terme pour le calcul de limites et de sommes.",
              "Étude de régularité et comportement asymptotique d'intégrales à paramètre significatives : intégrales eulériennes, transformées de Fourier et transformées de Laplace."
            ],
            "capacites": [
              "Manipuler les propriétés classiques des transformées intégrales (facteur d'échelle, retard, amortissement, valeurs initiale et finale)."
            ]
          }
        ]
      },
      {
        "id": "mp-probabilites",
        "period": "Seconde période",
        "titre": "Probabilités",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "espace probabilise",
          "tribu",
          "sigma-additivite",
          "continuite monotone",
          "conditionnement",
          "bayes",
          "independance",
          "variable aleatoire",
          "fonction de repartition",
          "lois discretes",
          "lois a densite",
          "poisson",
          "geometrique",
          "exponentielle",
          "gamma",
          "gaussienne",
          "normale",
          "convolution",
          "esperance",
          "transfert",
          "variance",
          "covariance",
          "correlation",
          "fonction generatrice",
          "markov",
          "bienayme-tchebychev",
          "jensen",
          "convergence en probabilite",
          "convergence en loi",
          "loi faible des grands nombres",
          "theoreme limite central"
        ],
        "resume": "Mettre en place le cadre général des espaces probabilisés $(\\Omega, \\mathcal{A}, P)$ pour étudier les variables aléatoires discrètes infinies et à densité, les moments, les fonctions génératrices, les inégalités de concentration et les théorèmes limites (loi des grands nombres, théorème limite centré).",
        "horsProgramme": [
          "Résultats théoriques concernant la tribu borélienne sur $\\mathbb{R}$",
          "Réciproque caractérisant les fonctions de répartition (existence d'une VAR de FX donnée)",
          "Résultats théoriques pour les fonctions de répartition à plusieurs variables",
          "Résultat théorique général pour la loi de g(X) ou g(X1,...,Xk)",
          "Théorème de transfert à deux variables dans le cas continu (à densité)",
          "Résultats sur les transformées de Laplace-Fourier",
          "Applications statistiques du théorème de la limite centrée"
        ],
        "parties": [
          {
            "titre": "Espaces probabilisés",
            "contenus": [
              "Tribu $\\mathcal{A}$ sur $\\Omega$, espace probabilisable $(\\Omega, \\mathcal{A})$, événements ; système complet fini ou dénombrable d'événements et tribu engendrée.",
              "Probabilité $\\sigma$-additive sur $(\\Omega, \\mathcal{A}, P)$ ; continuité monotone séquentielle croissante et décroissante ; sous-additivité dénombrable.",
              "Événements négligeables et presque sûrs (stabilité par réunion/intersection dénombrable).",
              "Probabilité conditionnelle $P_A$, formules des probabilités composées, des probabilités totales (système complet dénombrable) et de Bayes.",
              "Indépendance mutuelle d'une famille d'événements (distinction avec l'indépendance deux à deux) et indépendance des complémentaires."
            ],
            "capacites": [
              "Manipuler la continuité monotone et la formule des probabilités totales dans le cadre dénombrable."
            ]
          },
          {
            "titre": "Variables aléatoires et lois de variables aléatoires",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$ ($\\forall x\\in\\mathbb{R}, (X \\leqslant x)\\in\\mathcal{A}$) ; stabilité par composition par une fonction continue de $\\mathbb{R}^k$ dans $\\mathbb{R}$, par une fonction monotone (ou monotone par morceaux) et par limite simple.",
              "Loi d'une variable aléatoire et d'une famille finie ; fonction de répartition $F_X(t) = P(X \\leqslant t)$ (croissance, continuité à droite, limites $0$ et $1$, caractérisation de la loi et saut $P(X=t)$).",
              "Variables aléatoires discrètes (ensemble au plus dénombrable de valeurs possibles) et lois discrètes usuelles (Bernoulli, binomiale, géométrique, Poisson...).",
              "Variables aléatoires à densité ($F_X$ continue sur $\\mathbb{R}$ et $\\mathcal{C}^1$ hors d'un ensemble fini) et lois continues usuelles : uniforme sur $[a,b]$, exponentielle, gamma, gaussiennes.",
              "Loi de $g(X)$ sur des exemples simples ; indépendance mutuelle d'une famille de variables aléatoires et lemme des coalitions ; loi conditionnelle.",
              "Loi de la somme de deux variables indépendantes : convolution discrète, mélange discret-continu et produit de convolution des densités (stabilité des lois de Poisson et gaussiennes)."
            ],
            "capacites": [
              "Déterminer la densité d'une variable aléatoire à partir de sa fonction de répartition et calculer des lois de sommes par convolution."
            ]
          },
          {
            "titre": "Espérance, moments",
            "contenus": [
              "Espérance d'une variable discrète (via la sommabilité de $(x_k p_k)$) ou à densité (via l'intégrabilité de $t f_X(t)$) ; espérances des lois usuelles.",
              "Théorème de transfert à une variable (discret et continu) et à deux variables dans le cas discret uniquement ; comparaison $|X|\\leqslant Y$.",
              "Propriétés de l'espérance : linéarité, positivité, croissance, inégalité triangulaire, espérance du produit de variables indépendantes.",
              "Moments d'ordre $k$, variance $V(X)$, écart-type $\\sigma(X)$ ; inégalité de Cauchy-Schwarz ; covariance $C(X,Y)$, $V(X+Y)$, corrélation linéaire $\\rho(X,Y) \\in [-1, 1]$ ; variable centrée et centrée réduite."
            ],
            "capacites": [
              "Justifier l'existence de l'espérance ou des moments avant le calcul et exploiter l'indépendance ou la covariance."
            ]
          },
          {
            "titre": "Fonctions génératrices",
            "contenus": [
              "Fonction génératrice $G_X(t) = \\mathbb{E}(t^X) = \\sum_{k=0}^{+\\infty} P(X=k) t^k$ pour $X$ à valeurs dans $\\mathbb{N}$ ($R \\geqslant 1$, convergence normale sur $[-1,1]$, classe $\\mathcal{C}^\\infty$ sur $]-1,1[$).",
              "Caractérisation de la loi de $X$ par $G_X$.",
              "Lien avec l'espérance et le moment d'ordre $2$ via dérivabilité en $1$ : $\\mathbb{E}(X)=G'_X(1)$ et $\\mathbb{E}(X(X-1))=G''_X(1)$.",
              "Fonction génératrice d'une somme finie de variables indépendantes à valeurs dans $\\mathbb{N}$."
            ],
            "capacites": [
              "Calculer les fonctions génératrices des lois usuelles (Bernoulli, binomiale, géométrique, Poisson) et les utiliser pour retrouver loi, espérance et variance."
            ]
          },
          {
            "titre": "Inégalités, notions de convergence et théorèmes limites",
            "contenus": [
              "Inégalités de Markov, de Bienaymé-Tchebychev et de Jensen (démonstration exigée uniquement dans le cas discret).",
              "Convergence en probabilité et convergence en loi (caractérisation pour des variables à valeurs dans $\\mathbb{N}$, approximation d'une loi binomiale par une loi de Poisson) ; la convergence en probabilité implique la convergence en loi.",
              "Loi faible des grands nombres (pour des variables i.i.d. admettant un moment d'ordre $2$).",
              "Théorème de la limite centrée (vitesse de convergence en $\\sigma/\\sqrt{n}$ vers la loi gaussienne standard $\\mathcal{N}(0,1)$)."
            ],
            "capacites": [
              "Utiliser Markov, Bienaymé-Tchebychev, la loi faible des grands nombres et le théorème de la limite centrée pour obtenir des estimations probabilistes."
            ]
          }
        ]
      },
      {
        "id": "mp-equadiff",
        "period": "Seconde période",
        "titre": "Équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "equations differentielles lineaires",
          "cauchy lineaire",
          "probleme de cauchy",
          "systeme differentiel",
          "coefficients constants",
          "exponentielle de matrice",
          "variation des constantes",
          "systeme fondamental",
          "wronskien",
          "raccordement",
          "serie entiere"
        ],
        "resume": "Étudier les équations différentielles linéaires vectorielles et scalaires (théorème de Cauchy linéaire, structure de l'espace des solutions), résoudre les systèmes à coefficients constants via l'exponentielle d'endomorphisme ou de matrice, et appliquer la méthode de variation des constantes.",
        "horsProgramme": [
          "Résolution explicite systématique de systèmes linéaires à coefficients constants en dehors du cas diagonalisable ou de dimension <= 3",
          "Démonstration du théorème de Cauchy linéaire (non exigible)"
        ],
        "parties": [
          {
            "titre": "Généralités sur les équations différentielles linéaires",
            "contenus": [
              "Équation différentielle linéaire $x'(t) = a(t)(x(t)) + b(t)$ dans un espace normé de dimension finie $F$ ($a \\in \\mathcal{C}(I, \\mathcal{L}(F))$, $b \\in \\mathcal{C}(I, F)$) et forme matricielle $X' = AX + B(t)$.",
              "Équation homogène associée, solution globale, principe de superposition.",
              "Problème de Cauchy et mise sous forme intégrale.",
              "Équation différentielle linéaire scalaire d'ordre $n$ et représentation comme système différentiel linéaire d'ordre $1$."
            ],
            "capacites": [
              "Traduire une équation scalaire d'ordre $n$ en un système différentiel du premier ordre."
            ]
          },
          {
            "titre": "Solutions d'une équation différentielle linéaire",
            "contenus": [
              "Théorème de Cauchy linéaire : existence et unicité de la solution globale (et unicité locale) d'un problème de Cauchy ; adaptation aux systèmes et aux équations scalaires d'ordre $n$.",
              "Structure de l'espace vectoriel des solutions de l'équation homogène (isomorphisme $x \\mapsto x(t_0)$ sur $F$, dimension égale à $\\dim F$ ou à l'ordre $n$) et structure affine pour l'équation avec second membre.",
              "Équations scalaires d'ordre $1$ ou $2$ non normalisées en $y'$ ou $y''$ : recherche de solutions développables en série entière et problèmes de raccordement."
            ],
            "capacites": [
              "Traiter les problèmes de raccordement aux points où le coefficient dominant s'annule et rechercher des solutions en série entière."
            ]
          },
          {
            "titre": "Systèmes différentiels linéaires homogènes à coefficients constants",
            "contenus": [
              "Système homogène à coefficients constants $x'(t) = a(x(t))$ (ou $X' = AX$).",
              "Solution globale du problème de Cauchy $x(t_0) = x_0$ donnée par $t \\mapsto \\exp((t-t_0)a)(x_0)$.",
              "Calculs explicites dans les deux cas : $a$ (ou $A$) diagonalisable ou $\\dim F \\leqslant 3$ (réduction à une forme diagonale ou triangulaire) ; comportement qualitatif selon les parties réelles des valeurs propres et tracé de courbes intégrales dans le plan."
            ],
            "capacites": [
              "Résoudre $X' = AX$ par réduction lorsque $A$ est diagonalisable ou de taille $\\leqslant 3$, et analyser qualitativement les trajectoires."
            ]
          },
          {
            "titre": "Méthode de variation des constantes",
            "contenus": [
              "Système fondamental de solutions d'une équation vectorielle homogène et résolution de $x'(t) = a(t)(x(t)) + b(t)$ par variation des constantes.",
              "Cas particulier des systèmes à coefficients constants : expression intégrale des solutions de $X' = AX + B(t)$.",
              "Système fondamental et wronskien d'une équation scalaire homogène d'ordre $2$ résolue ; méthode d'abaissement d'ordre connaissant une solution ne s'annulant pas.",
              "Adaptation de la méthode de variation des constantes aux équations scalaires du second ordre (expression intégrale)."
            ],
            "capacites": [
              "En dimension supérieure à $1$, la pratique de la variation des constantes se limite à la dimension $2$ (ou aux équations scalaires d'ordre $2$)."
            ]
          }
        ]
      },
      {
        "id": "mp-calcul-differentiel",
        "period": "Seconde période",
        "titre": "Calcul différentiel et optimisation",
        "cat": "analyse",
        "keywords": [
          "calcul differentiel",
          "derivee directionnelle",
          "derivees partielles",
          "differentielle",
          "jacobienne",
          "gradient",
          "regle de la chaine",
          "classe c1",
          "vecteurs tangents",
          "plan tangent",
          "lignes de niveau",
          "optimisation",
          "point critique",
          "extremum",
          "sous contrainte",
          "classe ck",
          "schwarz",
          "edp",
          "hessienne",
          "taylor-young",
          "monge",
          "point selle"
        ],
        "resume": "Généraliser le calcul différentiel aux applications définies sur un ouvert d'un espace vectoriel normé de dimension finie $E$ à valeurs dans $F$, et introduire l'étude géométrique des surfaces et l'optimisation libre (au premier et second ordre) et sous contrainte.",
        "horsProgramme": [
          "Théorème des fonctions implicites",
          "Notion de différentielle seconde",
          "Démonstrations du critère C1 par les dérivées partielles, du théorème de Schwarz, des opérations/composition Ck et de Taylor-Young à l'ordre 2 (non exigibles)"
        ],
        "parties": [
          {
            "titre": "Dérivée selon un vecteur, dérivées partielles, différentielle",
            "contenus": [
              "Dérivée $D_v f(a)$ selon un vecteur non nul $v$ et dérivées partielles $\\frac{\\partial f}{\\partial x_i}(a) = \\partial_i f(a)$ dans une base.",
              "Différentiabilité en $a$ (développement limité à l'ordre $1$), unicité de la différentielle $\\mathrm{d}f(a) \\in \\mathcal{L}(E, F)$, continuité et existence de $D_v f(a) = \\mathrm{d}f(a)\\cdot v$ ; caractérisation coordonnée par coordonnée.",
              "Matrice jacobienne en $a$ dans les bases canoniques ; lien avec $f'(a)$ en dimension $1$.",
              "Gradient $\\nabla f(a)$ dans un espace euclidien : $D_v f(a) = \\langle \\nabla f(a), v \\rangle$ et direction de plus grande pente."
            ],
            "capacites": [
              "Démontrer la différentiabilité en un point via le DL à l'ordre $1$ et calculer différentielle, matrice jacobienne et gradient."
            ]
          },
          {
            "titre": "Opérations sur les applications différentiables",
            "contenus": [
              "Différentiabilité et différentielle d'une combinaison linéaire et d'une application multilinéaire $M(f_1,\\dots,f_p)$.",
              "Règle de la chaîne (chain rule) : différentielle d'une composée $g \\circ f$.",
              "Dérivation le long d'un arc $(f \\circ \\gamma)'(t) = \\mathrm{d}f(\\gamma(t))\\cdot \\gamma'(t)$ et calcul des dérivées partielles d'une fonction composée."
            ],
            "capacites": [
              "Appliquer la règle de la chaîne pour calculer les dérivées partielles composées (notamment en coordonnées polaires ou affines)."
            ]
          },
          {
            "titre": "Applications de classe C1",
            "contenus": [
              "Définition de la classe $\\mathcal{C}^1$ sur un ouvert $U$ ($\\mathrm{d}f$ continue) et caractérisation par l'existence et la continuité des dérivées partielles.",
              "Opérations algébriques et formule $f(\\gamma(\\beta)) - f(\\gamma(\\alpha)) = \\int_\\alpha^\\beta \\mathrm{d}f(\\gamma(t))\\cdot\\gamma'(t)\\,\\mathrm{d}t$.",
              "Caractérisation des applications constantes sur un ouvert connexe par arcs ($\\mathrm{d}f = 0$)."
            ],
            "capacites": [
              "Savoir démontrer la caractérisation des fonctions constantes dans le cas d'un ouvert convexe.",
              "Calculer la circulation d'un champ de vecteurs dérivant d'un potentiel."
            ]
          },
          {
            "titre": "Vecteurs tangents à une partie d'un espace normé de dimension finie",
            "contenus": [
              "Vecteur tangent à une partie $A$ en $a$ ($v = \\gamma'(0)$ avec $\\gamma$ dérivable à valeurs dans $A$, ensemble $T_a A$) ; exemples du sous-espace affine et de la sphère.",
              "Cas du graphe $z = \\varphi(x,y)$ d'une fonction différentiable : plan affine tangent.",
              "Ligne ou surface de niveau $A = \\{x \\in U ; f(x) = c\\}$ pour $f$ de classe $\\mathcal{C}^1$ avec $\\mathrm{d}f(a) \\neq 0$ : $T_a A = \\ker \\mathrm{d}f(a) = (\\nabla f(a))^\\perp$ et équation du plan tangent à $f(x,y,z)=c$."
            ],
            "capacites": [
              "Déterminer l'équation cartésienne du plan tangent à une surface définie par $z = \\varphi(x,y)$ ou $f(x,y,z) = c$."
            ]
          },
          {
            "titre": "Optimisation : étude au premier ordre",
            "contenus": [
              "Point critique d'une application différentiable ($\\mathrm{d}f(a) = 0$) ; condition nécessaire d'extremum local en un point intérieur à l'ouvert.",
              "Extremum local sur une partie $A$ : $\\mathrm{d}f(a)$ s'annule sur $T_a A$.",
              "Théorème d'optimisation sous une contrainte $g(x)=0$ ($f,g$ de classe $\\mathcal{C}^1$, $\\mathrm{d}g(a)\\neq 0$) : colinéarité de $\\mathrm{d}f(a)$ et $\\mathrm{d}g(a)$ (ou de $\\nabla f(a)$ et $\\nabla g(a)$)."
            ],
            "capacites": [
              "Rechercher des extremums globaux (en combinant points critiques, bord et compacité) et résoudre des problèmes d'extremums sous contrainte."
            ]
          },
          {
            "titre": "Applications de classe Ck",
            "contenus": [
              "Dérivées partielles d'ordre $k$ sur un ouvert de $\\mathbb{R}^n$ et définition de la classe $\\mathcal{C}^k$.",
              "Théorème de Schwarz (symétrie des dérivées partielles croisées).",
              "Opérations algébriques et composition des applications de classe $\\mathcal{C}^k$.",
              "Exemples simples d'équations aux dérivées partielles (EDP) d'ordre $1$ et $2$ résolues par changement de variables."
            ],
            "capacites": [
              "Résoudre des EDP simples par transformations affines ou passage en coordonnées polaires."
            ]
          },
          {
            "titre": "Optimisation : étude au second ordre",
            "contenus": [
              "Matrice hessienne $H_f(a) \\in \\mathcal{S}_n(\\mathbb{R})$ d'une fonction de classe $\\mathcal{C}^2$ et formule de Taylor-Young à l'ordre $2$ : $f(a+h) = f(a) + \\langle \\nabla f(a), h\\rangle + \\frac{1}{2}\\langle H_f(a)h, h\\rangle + o(\\|h\\|^2)$.",
              "Condition nécessaire du second ordre d'un minimum local en $a$ : $a$ critique et $H_f(a) \\in \\mathcal{S}_n^+(\\mathbb{R})$ (adaptation au maximum).",
              "Condition suffisante du second ordre : $a$ critique et $H_f(a) \\in \\mathcal{S}_n^{++}(\\mathbb{R}) \\implies$ minimum local strict (adaptation au maximum)."
            ],
            "capacites": [
              "Pour $n=2$, exploiter la trace et le déterminant de $H_f(a)$ et les notations de Monge ($r,s,t$) : extremum local si $rt - s^2 > 0$, point-col (ou point-selle) si $rt - s^2 < 0$."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1aOq6Tl0eivicSwJiAHGNzbJ4GwUBhRZz/view?usp=sharing"
  },
  "psi": {
    "officialTitle": "Programme officiel de Mathématiques — Classe PSI (Maroc)",
    "sections": [
      {
        "id": "psi-complements-algebre",
        "period": "Première période",
        "titre": "Rappels et compléments sur les espaces vectoriels, les endomorphismes et les matrices",
        "cat": "algebre",
        "keywords": [
          "espaces vectoriels",
          "produit",
          "somme directe",
          "base adaptee",
          "projecteurs",
          "matrices par blocs",
          "determinant par blocs",
          "sous-espaces stables",
          "trace",
          "polynomes d'endomorphismes",
          "polynome annulateur",
          "interpolation de lagrange",
          "vandermonde"
        ],
        "resume": "Consolider l'algèbre linéaire de PCSI (notamment en dimension finie sur $\\mathbb{R}$ ou $\\mathbb{C}$) et introduire les sommes directes finies, les matrices par blocs, les sous-espaces stables, la trace, les polynômes d'endomorphismes/matrices et l'interpolation de Lagrange.",
        "horsProgramme": [
          "Démonstration de la formule du produit matriciel par blocs (non exigible)"
        ],
        "parties": [
          {
            "titre": "Produit et somme d'espaces vectoriels",
            "contenus": [
              "Produit fini d'espaces vectoriels et dimension en dimension finie.",
              "Somme et somme directe d'une famille finie de sous-espaces vectoriels ; caractérisation par l'unicité de la décomposition du vecteur nul et par la dimension ($\\dim \\sum F_i \\leqslant \\sum \\dim F_i$).",
              "Base adaptée à une décomposition $E = F_1 \\oplus \\dots \\oplus F_r$, projecteurs associés et unicité du recollement linéaire sur chaque $E_i$."
            ],
            "capacites": [
              "Construire une base adaptée par partition d'une base et manipuler la famille des projecteurs associés."
            ]
          },
          {
            "titre": "Matrices par blocs et sous-espaces stables",
            "contenus": [
              "Matrices par blocs et opérations par blocs de tailles compatibles (combinaison linéaire, produit, transposition).",
              "Rappels sur les déterminants et calcul du déterminant d'une matrice triangulaire par blocs.",
              "Sous-espace $F$ stable par $u$, endomorphisme induit $u_F$ ; si $u$ et $v$ commutent, $\\ker u$ et $\\operatorname{Im} u$ sont stables par $v$."
            ],
            "capacites": [
              "Calculer le déterminant d'une matrice triangulaire par blocs.",
              "Traduire la stabilité de sous-espaces en termes de matrices triangulaires ou diagonales par blocs."
            ]
          },
          {
            "titre": "Trace d'une matrice, d'un endomorphisme",
            "contenus": [
              "Trace d'une matrice carrée : linéarité, $\\mathrm{Tr}(^t A) = \\mathrm{Tr}(A)$, relation $\\mathrm{Tr}(AB) = \\mathrm{Tr}(BA)$ et invariance par similitude.",
              "Trace d'un endomorphisme en dimension finie : linéarité, $\\mathrm{Tr}(uv) = \\mathrm{Tr}(vu)$.",
              "La trace d'un projecteur est égale à son rang."
            ],
            "capacites": [
              "Utiliser $\\mathrm{Tr}(AB)=\\mathrm{Tr}(BA)$ et $\\mathrm{Tr}(p) = \\operatorname{rg}(p)$ pour les projecteurs."
            ]
          },
          {
            "titre": "Polynômes d'endomorphismes et de matrices carrées",
            "contenus": [
              "Définition de $P(u)$ et $P(A)$ ; morphisme $(PQ)(u) = P(u) \\circ Q(u)$ et commutation de deux polynômes d'un même endomorphisme.",
              "Polynôme annulateur et applications au calcul des puissances et de l'inverse.",
              "Stabilité de $\\ker P(u)$ et $\\operatorname{Im} P(u)$ par $u$ ; adaptation aux matrices carrées."
            ],
            "capacites": [
              "Calculer $A^{-1}$ et $A^k$ à l'aide d'un polynôme annulateur ou par division euclidienne."
            ]
          },
          {
            "titre": "Interpolation de Lagrange",
            "contenus": [
              "Base de $\\mathbb{K}_n[X]$ formée par les polynômes interpolateurs de Lagrange en $n+1$ points distincts ; décomposition d'un polynôme dans cette base et somme égale à $1$.",
              "Déterminant de Vandermonde et lien avec le problème d'interpolation de Lagrange."
            ],
            "capacites": [
              "Connaître par cœur l'expression du déterminant de Vandermonde et savoir l'appliquer."
            ]
          }
        ]
      },
      {
        "id": "psi-reduction",
        "period": "Première période",
        "titre": "Réduction des endomorphismes et des matrices carrées",
        "cat": "algebre",
        "keywords": [
          "reduction",
          "endomorphismes",
          "matrices",
          "valeurs propres",
          "vecteurs propres",
          "spectre",
          "polynome caracteristique",
          "cayley-hamilton",
          "diagonalisation",
          "polynome annulateur",
          "trigonalisation",
          "recurrence lineaire",
          "systeme differentiel"
        ],
        "resume": "Étudier la réduction des endomorphismes et matrices carrées en dimension finie sur $\\mathbb{R}$ ou $\\mathbb{C}$ par les sous-espaces propres et les polynômes annulateurs, en vue d'applications aux récurrences linéaires, aux systèmes différentiels et à la géométrie euclidienne.",
        "horsProgramme": [
          "Étude des classes de similitude",
          "Notion de polynôme minimal",
          "Notion de valeur spectrale",
          "Lemme de décomposition des noyaux",
          "Technique générale de trigonalisation effective",
          "Démonstrations de Cayley-Hamilton, du critère de diagonalisabilité par polynôme annulateur et du critère de trigonalisabilité (non exigibles)"
        ],
        "parties": [
          {
            "titre": "Éléments propres d'un endomorphisme, d'une matrice carrée",
            "contenus": [
              "Équation aux éléments propres $u(x) = \\lambda x$ (vecteur propre non nul), droite stable, sous-espace propre et spectre $\\mathrm{Sp}(u)$.",
              "Stabilité des sous-espaces propres de $u$ par tout endomorphisme $v$ qui commute avec $u$.",
              "Somme directe des sous-espaces propres, liberté d'une famille de vecteurs propres associés à des valeurs propres distinctes, $|\\mathrm{Sp}(u)| \\leqslant n$.",
              "Si $u(x) = \\lambda x$, $P(u)(x) = P(\\lambda)x$ et toute valeur propre est racine de tout polynôme annulateur.",
              "Éléments propres d'une matrice carrée ($MX = \\lambda X$) et invariance du spectre par similitude."
            ],
            "capacites": [
              "Déterminer éléments propres et spectre d'un endomorphisme ou d'une matrice."
            ]
          },
          {
            "titre": "Polynôme caractéristique",
            "contenus": [
              "Polynôme caractéristique $\\chi_A$, $\\chi_u$ (convention unitaire), coefficients de degrés $0$ et $n-1$ ; racines dans $\\mathbb{K}$ égales aux valeurs propres (spectre complexe d'une matrice réelle).",
              "Multiplicité d'une valeur propre et majoration $\\dim E_\\lambda \\leqslant m(\\lambda)$.",
              "Lorsque $\\chi_u$ est scindé, somme des valeurs propres égale à $\\mathrm{Tr}(u)$ et produit égal à $\\det(u)$ ; invariance par transposition et par similitude.",
              "Théorème de Cayley-Hamilton : $\\chi_u(u) = 0$ et $\\chi_A(A) = 0$."
            ],
            "capacites": [
              "Utiliser $\\chi_A$ et le théorème de Cayley-Hamilton (démonstration non exigible)."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées diagonalisables",
            "contenus": [
              "Définition d'un endomorphisme diagonalisable et d'une matrice diagonalisable (similitude à une matrice diagonale) ; cas des projecteurs et des symétries.",
              "Caractérisations : $E = \\bigoplus E_\\lambda$, $\\sum \\dim E_\\lambda = \\dim E$, ou $\\chi_u$ scindé sur $\\mathbb{K}$ avec $\\dim E_\\lambda = m(\\lambda)$ pour tout $\\lambda \\in \\mathrm{Sp}(u)$.",
              "Condition suffisante : $n$ valeurs propres distinctes en dimension $n$ ($\\chi_u$ scindé à racines simples)."
            ],
            "capacites": [
              "Diagonaliser pratiquement pour $n=2$ ou $n=3$ et appliquer au calcul de $A^k$, aux récurrences linéaires et aux systèmes différentiels à coefficients constants."
            ]
          },
          {
            "titre": "Application à la diagonalisabilité de la notion de polynôme annulateur",
            "contenus": [
              "Critère : $u$ est diagonalisable si et seulement s'il existe un polynôme annulateur scindé à racines simples, ou si et seulement si $\\prod_{\\lambda \\in \\mathrm{Sp}(u)} (X - \\lambda)$ est annulateur de $u$.",
              "Tout endomorphisme induit sur un sous-espace stable par un endomorphisme diagonalisable est diagonalisable."
            ],
            "capacites": [
              "Traduire ce critère sur les matrices (démonstration non exigible ; le lemme de décomposition des noyaux est hors programme)."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées trigonalisables",
            "contenus": [
              "Définition d'un endomorphisme ou d'une matrice trigonalisable.",
              "Critère : $u$ est trigonalisable si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$ (en particulier toute matrice de $\\mathcal{M}_n(\\mathbb{C})$ est trigonalisable).",
              "Expression de la trace et du déterminant à l'aide des valeurs propres comptées avec multiplicité."
            ],
            "capacites": [
              "La technique générale de trigonalisation n'est pas au programme (exemples simples avec indication en petite dimension)."
            ]
          }
        ]
      },
      {
        "id": "psi-topologie",
        "period": "Première période",
        "titre": "Topologie des espaces normés",
        "cat": "analyse",
        "keywords": [
          "topologie",
          "norme",
          "espaces vectoriels normes",
          "normes usuelles",
          "convergence uniforme",
          "convergence en moyenne",
          "suites",
          "normes equivalentes",
          "ouvert",
          "ferme",
          "interieur",
          "adherence",
          "frontiere",
          "densite",
          "continuite",
          "lipschitzienne",
          "dimension finie",
          "bornes atteintes",
          "ferme borne"
        ],
        "resume": "Introduire la topologie des espaces vectoriels normés en se ramenant en dimension finie à $\\mathbb{K}^p$ par équivalence des normes, tout en introduisant des normes sur des espaces de matrices et de fonctions en vue de l'étude des suites/séries de fonctions et du calcul différentiel.",
        "horsProgramme": [
          "Notions générales de compacité (Bolzano-Weierstrass, Borel-Lebesgue) et de connexité par arcs",
          "Notion de norme subordonnée (norme d'opérateur)",
          "Comparaison effective systématique de deux normes (hors objectif)",
          "Démonstration du théorème d'équivalence des normes en dimension finie"
        ],
        "parties": [
          {
            "titre": "Normes et espaces vectoriels normés",
            "contenus": [
              "Norme sur un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$), vecteur unitaire ; norme associée à un produit scalaire réel ; norme produit.",
              "Normes usuelles $\\|\\cdot\\|_1$, $\\|\\cdot\\|_2$, $\\|\\cdot\\|_\\infty$ sur $\\mathbb{K}^n$ et $\\mathcal{M}_{n,p}(\\mathbb{K})$ ; norme uniforme sur $\\mathcal{B}(X, \\mathbb{K})$ ; normes en moyenne et moyenne quadratique sur $\\mathcal{C}([a,b], \\mathbb{K})$.",
              "Distance associée, inégalité triangulaire, distance à une partie, boules ouvertes, boules fermées, sphères, parties convexes (convexité des boules), parties/suites/fonctions bornées."
            ],
            "capacites": [
              "Maîtriser les normes usuelles sur $\\mathbb{K}^n$, $\\mathcal{M}_{n,p}(\\mathbb{K})$ et les espaces fonctionnels."
            ]
          },
          {
            "titre": "Suites d'éléments d'un espace vectoriel normé",
            "contenus": [
              "Suite convergente, divergente, unicité de la limite.",
              "Opérations algébriques sur les suites convergentes, caractère borné d'une suite convergente et convergence de toute suite extraite."
            ],
            "capacites": [
              "Étudier des exemples de suites de matrices et de suites dans des espaces de fonctions."
            ]
          },
          {
            "titre": "Comparaison de normes",
            "contenus": [
              "Définition de deux normes équivalentes ($N \\leqslant \\alpha N'$ et $N' \\leqslant \\beta N$).",
              "Invariance du caractère borné et de la convergence d'une suite par passage à une norme équivalente."
            ],
            "capacites": [
              "Utiliser des suites pour prouver que deux normes fonctionnelles ne sont pas équivalentes."
            ]
          },
          {
            "titre": "Topologie d'un espace vectoriel normé",
            "contenus": [
              "Ouverts (stabilité par réunion quelconque, intersection finie) et fermés (stabilité par intersection quelconque, réunion finie) ; boules ouvertes/fermées et sphères.",
              "Point intérieur, point adhérent ; intérieur, adhérence, frontière.",
              "Caractérisation séquentielle des points adhérents et des fermés ; partie dense (exemples dans $\\mathbb{K}^p$ et $\\mathcal{M}_{n,p}(\\mathbb{K})$) ; invariance par norme équivalente."
            ],
            "capacites": [
              "Illustrer géométriquement intérieur, adhérence et frontière et utiliser la caractérisation séquentielle."
            ]
          },
          {
            "titre": "Étude locale, propriétés globales d'une application continue",
            "contenus": [
              "Limite en un point adhérent à une partie $A$ (caractérisation séquentielle), extensions ($\\|x\\|\\to+\\infty$, $x\\to\\pm\\infty$, limite infinie), opérations et composition.",
              "Continuité en un point (caractérisation séquentielle) et sur une partie ; opérations et composition.",
              "Égalité de deux applications continues coïncidant sur une partie dense ; image réciproque d'un ouvert ou d'un fermé (ensembles $f(x)>0$, $f(x)=0$, $f(x)\\geqslant 0$).",
              "Applications lipschitziennes et continuité (exemple de $x \\mapsto d(x, B)$)."
            ],
            "capacites": [
              "Reconnaître rapidement ouverts et fermés par image réciproque d'une application continue."
            ]
          },
          {
            "titre": "Espaces vectoriels normés de dimension finie",
            "contenus": [
              "Théorème d'équivalence des normes en dimension finie (ramenant l'étude topologique à $\\mathbb{K}^p$).",
              "Convergence d'une suite ou existence de limite d'une fonction équivalente à celle de ses coordonnées dans une base.",
              "Théorème des bornes atteintes : toute fonction réelle continue sur une partie non vide fermée et bornée en dimension finie est bornée et atteint ses bornes (extension à $x \\mapsto \\|f(x)\\|$).",
              "Continuité des applications linéaires, multilinéaires et polynomiales sur $\\mathbb{K}^n$ (déterminant, produit matriciel)."
            ],
            "capacites": [
              "Justifier l'existence d'extremums globaux à l'aide d'une partie fermée et bornée non vide en dimension finie."
            ]
          }
        ]
      },
      {
        "id": "psi-integration",
        "period": "Première période",
        "titre": "Intégration des fonctions continues par morceaux sur un intervalle",
        "cat": "analyse",
        "keywords": [
          "integration",
          "continue par morceaux",
          "integrale generalisee",
          "integrale impropre",
          "convergence",
          "integrabilite",
          "riemann",
          "comparaison",
          "chasles",
          "integration par parties",
          "changement de variable",
          "convergence absolue",
          "l1"
        ],
        "resume": "Définir, dans le cadre des fonctions continues par morceaux à valeurs réelles ou complexes sur un intervalle quelconque, les notions d'intégrale convergente et d'intégrabilité, et mettre en œuvre comparaisons, intégration par parties et changements de variable.",
        "horsProgramme": [
          "Construction de l'intégrale (non exigible)",
          "Étude des intégrales semi-convergentes (hors objectif du programme)"
        ],
        "parties": [
          {
            "titre": "Fonctions continues par morceaux",
            "contenus": [
              "Fonctions continues par morceaux sur un segment et sur un intervalle quelconque $I$ de $\\mathbb{R}$, opérations.",
              "Intégrale sur un segment d'une fonction continue par morceaux (brève extension des propriétés de PCSI)."
            ],
            "capacites": [
              "Maîtriser la linéarité, la positivité et la relation de Chasles sur un segment."
            ]
          },
          {
            "titre": "Intégrales généralisées sur un intervalle de la forme [a, +∞[, avec a ∈ R",
            "contenus": [
              "Intégrale généralisée convergente $\\int_a^{+\\infty} f(t)\\,\\mathrm{d}t = \\lim_{x\\to+\\infty} \\int_a^x f(t)\\,\\mathrm{d}t$ et dérivation de $x \\mapsto \\int_x^{+\\infty} f$.",
              "Pour $f \\geqslant 0$ : convergence équivalente à la majoration de $x \\mapsto \\int_a^x f$, et critère de comparaison $0 \\leqslant f \\leqslant g$ (ou $O$, $o$).",
              "Intégrales de référence : $\\int_1^{+\\infty} \\frac{\\mathrm{d}t}{t^\\alpha}$ (Riemann) et $\\int_0^{+\\infty} e^{-\\lambda t}\\,\\mathrm{d}t$."
            ],
            "capacites": [
              "Comparer une fonction positive aux intégrales de référence pour conclure sur la convergence ou la divergence."
            ]
          },
          {
            "titre": "Intégrabilité sur un intervalle de la forme [a, +∞[, avec a ∈ R",
            "contenus": [
              "Fonction intégrable sur $[a, +\\infty[$ (convergence de $\\int_a^{+\\infty} |f|$) ; pour $f$ de signe constant, convergence équivaut à intégrabilité ; l'intégrabilité implique la convergence.",
              "Théorèmes de comparaison par domination ($f = O(g)$ ou $o(g)$) et par équivalence ($|f| \\sim |g|$)."
            ],
            "capacites": [
              "Utiliser les équivalents et relations de domination en $+\\infty$ pour établir l'intégrabilité."
            ]
          },
          {
            "titre": "Intégrales généralisées sur un intervalle quelconque",
            "contenus": [
              "Intégrale généralisée sur un intervalle semi-ouvert ou ouvert d'extrémités $a, b \\in \\overline{\\mathbb{R}}$ : convergence en $b$, en $a$, linéarité, positivité et relation de Chasles.",
              "Intégration par parties sur un intervalle quelconque (existence de deux des trois termes) et exemples pour passer à une intégrale absolument convergente.",
              "Formule de changement de variable par une bijection $\\varphi : J \\to I$ de classe $\\mathcal{C}^1$ : même nature de $\\int_I f$ et $\\int_J (f\\circ\\varphi)|\\varphi'|$ et égalité en cas de convergence."
            ],
            "capacites": [
              "Appliquer sans excès de formalisme les intégrations par parties et changements de variable usuels (affines, puissances, $\\exp$, $\\ln$)."
            ]
          },
          {
            "titre": "Intégrales absolument convergentes et fonctions intégrables",
            "contenus": [
              "Intégrale absolument convergente (implique la convergence), espace vectoriel $L^1(I, \\mathbb{K})$ et inégalité triangulaire $\\left|\\int_I f\\right| \\leqslant \\int_I |f|$.",
              "Si $f \\geqslant 0$ est continue et intégrable sur $I$ et $\\int_I f = 0$, alors $f = 0$.",
              "Adaptation des critères de comparaison en $a^+$ et $b^-$ (translation $t \\mapsto f(a+t)$ ou $f(b-t)$) ; intégrales de Riemann $\\int_a^b \\frac{\\mathrm{d}x}{(x-a)^\\alpha}$, $\\int_a^b \\frac{\\mathrm{d}x}{(b-x)^\\alpha}$ et $x \\mapsto |\\ln x|$ sur $]0,1]$."
            ],
            "capacites": [
              "Analyser systématiquement le comportement local de $f$ à chaque borne ouverte ou infinie de l'intervalle d'intégration."
            ]
          }
        ]
      },
      {
        "id": "psi-fonctions-vectorielles-arcs",
        "period": "Première période",
        "titre": "Fonctions vectorielles d'une variable réelle, notions sur les arcs paramétrés",
        "cat": "analyse",
        "keywords": [
          "fonctions vectorielles",
          "derivation",
          "vitesse",
          "acceleration",
          "leibniz",
          "arcs parametres",
          "courbe",
          "parametre regulier",
          "tangente",
          "normale"
        ],
        "resume": "Étendre la dérivation aux fonctions d'une variable réelle à valeurs dans $\\mathbb{R}^n$ ($n \\geqslant 1$), préciser leurs interprétations géométriques et cinématiques et introduire les notions de base sur les arcs paramétrés (tangente et normale en un point régulier).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Dérivation",
            "contenus": [
              "Dérivabilité en un point (taux d'accroissement, DL à l'ordre $1$, dérivabilité à droite/gauche), composantes dans la base canonique ; interprétations géométrique et cinématique (vitesse instantanée).",
              "Opérations sur les fonctions dérivables : combinaison linéaire, $L \\circ f$, $B(f,g)$ ($B$ bilinéaire), $M(f_1,\\dots,f_p)$ ($M$ multilinéaire), produit scalaire canonique $(f|g)$, $\\|f\\|^2$, produit mixte, déterminant, et composée $f \\circ \\varphi$.",
              "Fonctions $k$ fois dérivables, classe $\\mathcal{C}^k$ et $\\mathcal{C}^\\infty$ (accélération) ; espaces $\\mathcal{C}^k(I, \\mathbb{R}^n)$ et $\\mathcal{C}^k(I)$ ; formule de Leibniz pour $B(f,g)$ et classe $\\mathcal{C}^k$ de $f \\circ \\varphi$."
            ],
            "capacites": [
              "Dériver des produits scalaires, normes au carré et déterminants dépendant d'un paramètre réel.",
              "Relier dérivée première et seconde aux vecteurs vitesse et accélération."
            ]
          },
          {
            "titre": "Notions sur les arcs paramétrés",
            "contenus": [
              "Arc paramétré de classe $\\mathcal{C}^k$ ($k \\in \\mathbb{N}^*$) à valeurs dans $\\mathbb{R}^n$, support de l'arc (courbe associée) et multiplicité d'un point du support.",
              "Paramètre régulier ($f'(t) \\neq 0$), tangente en un point associé à un paramètre régulier.",
              "Normale à un arc paramétré plan en un point associé à un paramètre régulier."
            ],
            "capacites": [
              "Déterminer les équations de la tangente et de la normale sur des exemples simples d'arcs paramétrés plans."
            ]
          }
        ]
      },
      {
        "id": "psi-series-fonctions",
        "period": "Première période",
        "titre": "Compléments sur les séries numériques - Suites et séries de fonctions",
        "cat": "analyse",
        "keywords": [
          "series numeriques",
          "series alternees",
          "sommation des relations de comparaison",
          "cesaro",
          "comparaison serie integrale",
          "stirling",
          "produit de cauchy",
          "suites de fonctions",
          "series de fonctions",
          "convergence simple",
          "convergence uniforme",
          "convergence normale",
          "double limite",
          "continuite",
          "integration sur un segment",
          "derivation terme a terme"
        ],
        "resume": "Approfondir les séries numériques de PCSI (comparaison série-intégrale, sommation de comparaisons, formule de Stirling, produit de Cauchy) puis étudier la convergence (simple, uniforme, normale) des suites et séries de fonctions et la transmission des propriétés par passage à la limite.",
        "horsProgramme": [
          "Semi-convergence des séries numériques (hors objectif du programme)",
          "Démonstrations de la formule de Stirling, du produit de Cauchy et du théorème d'interversion des limites (non exigibles)"
        ],
        "parties": [
          {
            "titre": "Compléments sur les séries numériques",
            "contenus": [
              "Révisions PCSI : séries à termes positifs, séries alternées (critère de Leibniz), séries absolument convergentes.",
              "Sommation des relations de comparaison ($O$, $o$, $\\sim$) avec suite de référence de signe constant, dans les cas convergent et divergent ; théorème de Cesàro.",
              "Comparaison entre $\\int_0^{+\\infty} f(t)\\,\\mathrm{d}t$ et $\\sum_{n\\geqslant 0} f(n)$ pour $f:[0,+\\infty[\\to\\mathbb{R}_+$ continue par morceaux et décroissante.",
              "Formule de Stirling ($n! \\sim \\sqrt{2\\pi n}\\,(n/e)^n$).",
              "Définition et somme du produit de Cauchy de deux séries absolument convergentes."
            ],
            "capacites": [
              "Utiliser la comparaison série-intégrale pour étudier la nature d'une série et estimer sommes partielles ou restes."
            ]
          },
          {
            "titre": "Modes de convergence d'une suite ou d'une série de fonctions",
            "contenus": [
              "Convergence simple d'une suite ou d'une série d'applications de $X$ dans un espace normé de dimension finie $F$.",
              "Convergence uniforme d'une suite ou d'une série (via sommes partielles, ou convergence uniforme des restes vers $0$) ; interprétation par la norme uniforme $\\|\\cdot\\|_\\infty$ dans $\\mathcal{B}(X, F)$.",
              "Convergence normale d'une série de fonctions ; implication convergence normale $\\implies$ convergence uniforme et convergence absolue en tout point."
            ],
            "capacites": [
              "Majorer $\\|f_n\\|_\\infty \\leqslant \\alpha_n$ par le terme général d'une série convergente pour prouver la convergence normale."
            ]
          },
          {
            "titre": "Stabilité des propriétés des fonctions par passage à la limite",
            "contenus": [
              "Théorème d'interversion des limites (double limite) pour les suites et les séries uniformément convergentes.",
              "Théorème de continuité en un point ou sur un domaine (y compris sous convergence uniforme sur tout segment ou tout intervalle adapté).",
              "Intégration d'une limite uniforme sur tout segment (et comparaison entre convergence uniforme et convergence en moyenne sur $\\mathcal{C}([a,b], \\mathbb{K})$) ; intégration terme à terme d'une série de fonctions continues.",
              "Dérivation d'une suite ou d'une série de fonctions de classe $\\mathcal{C}^1$, puis extension à la classe $\\mathcal{C}^k$ (convergence simple jusqu'à l'ordre $k-1$ et convergence uniforme de la dérivée $k$-ième sur tout segment)."
            ],
            "capacites": [
              "Savoir adapter la vérification de la convergence uniforme aux segments ou intervalles de type $[a, +\\infty[$ adaptés à la situation."
            ]
          }
        ]
      },
      {
        "id": "psi-series-entieres",
        "period": "Première période",
        "titre": "Séries entières",
        "cat": "analyse",
        "keywords": [
          "series entieres",
          "rayon de convergence",
          "lemme d'abel",
          "d'alembert",
          "produit de cauchy",
          "proprietes de la somme",
          "developpement en serie entiere",
          "dse",
          "taylor",
          "developpements usuels"
        ],
        "resume": "Étudier le rayon de convergence d'une série entière, la continuité et la régularité $\\mathcal{C}^\\infty$ de sa somme sur le disque/intervalle ouvert de convergence, ainsi que le développement en série entière au voisinage de $0$ des fonctions usuelles et solutions d'équations différentielles.",
        "horsProgramme": [
          "Théorème d'Abel radial (absent du programme PSI)",
          "Étude des propriétés de la somme au bord du disque ouvert de convergence (hors objectif)"
        ],
        "parties": [
          {
            "titre": "Rayon de convergence d'une série entière",
            "contenus": [
              "Série entière $\\sum_{n\\geqslant 0} a_n z^n$, lemme d'Abel et définition du rayon de convergence $R \\in [0,+\\infty]$ ; disque ouvert $D(0, R)$ et intervalle ouvert $]-R, R[$ de convergence.",
              "Comparaison des rayons ($|a_n| \\leqslant |b_n|$, $O$, $o$, $|a_n|\\sim|b_n|$) et invariance du rayon par dérivation ou multiplication par $n^\\alpha$.",
              "Règle de d'Alembert pour le calcul de $R$ ; somme et produit de Cauchy de deux séries entières."
            ],
            "capacites": [
              "Calculer le rayon de convergence dans des cas standard par comparaison, équivalence ou d'Alembert."
            ]
          },
          {
            "titre": "Propriétés de la somme",
            "contenus": [
              "Convergence normale sur tout disque fermé de rayon strictement inférieur à $R$ (et sur tout segment de $]-R,R[$ dans le cas réel).",
              "Continuité de la somme complexe sur $D(0, R)$.",
              "Primitivation terme à terme et dérivation terme à terme sur $]-R, R[$ : la somme est de classe $\\mathcal{C}^\\infty$ sur $]-R, R[$ et $a_k = \\frac{f^{(k)}(0)}{k!}$ ; unicité des coefficients sur un voisinage de $0$."
            ],
            "capacites": [
              "Dériver et primitiver terme à terme pour exprimer la somme d'une série entière."
            ]
          },
          {
            "titre": "Développement en série entière au voisinage de 0 d'une fonction",
            "contenus": [
              "Définition d'une fonction développable en série entière en $0$ (sur $D(0, R)$ ou $]-r, r[$), série de Taylor et unicité du développement.",
              "Développements usuels : $e^z$ sur $\\mathbb{C}$, $\\frac{1}{1-z}$ sur $D(0,1)$, et dans le domaine réel $e^{at}$ ($a\\in\\mathbb{C}$), $\\operatorname{sh} t$, $\\operatorname{ch} t$, $\\sin t$, $\\cos t$, $\\arctan t$, $\\ln(1+t)$, $(1+t)^\\alpha$ ($\\alpha\\in\\mathbb{R}$)."
            ],
            "capacites": [
              "Connaître les DSE usuels et déterminer un DSE à l'aide d'une équation différentielle."
            ]
          }
        ]
      },
      {
        "id": "psi-euclidien",
        "period": "Seconde période",
        "titre": "Espaces préhilbertiens réels. Endomorphismes d'un espace euclidien",
        "cat": "geometrie",
        "keywords": [
          "espaces prehilbertiens reels",
          "produit scalaire",
          "cauchy-schwarz",
          "orthogonalite",
          "gram-schmidt",
          "projection orthogonale",
          "bessel",
          "distance hyperplan",
          "formes lineaires",
          "matrices orthogonales",
          "isometries vectorielles",
          "plan euclidien",
          "dimension 3",
          "rotation",
          "reflexion",
          "endomorphismes autoadjoints",
          "matrices symetriques",
          "theoreme spectral",
          "positif",
          "defini positif"
        ],
        "resume": "Consolider et généraliser l'étude des espaces préhilbertiens réels (orthogonalité, Gram-Schmidt, projection orthogonale), étudier les isométries vectorielles (notamment en dimensions $2$ et $3$) et établir le théorème spectral pour les endomorphismes autoadjoints et les matrices symétriques réelles.",
        "horsProgramme": [
          "Toute notion sur les espaces préhilbertiens complexes",
          "Notion d'adjoint d'un endomorphisme",
          "Définition axiomatique des groupes",
          "Démonstration du théorème spectral (non exigible)"
        ],
        "parties": [
          {
            "titre": "Rappels sur les produits scalaires",
            "contenus": [
              "Espaces préhilbertiens réels et espaces euclidiens ; exemples de référence ($\\mathbb{R}^n$, $\\operatorname{Tr}(^t AB)$ sur $\\mathcal{M}_n(\\mathbb{R})$, produits scalaires intégraux sur les fonctions continues).",
              "Inégalité de Cauchy-Schwarz et cas d'égalité ; norme associée et cas d'égalité de l'inégalité triangulaire ; identités de polarisation et développement de $\\|u \\pm v\\|^2$."
            ],
            "capacites": [
              "Utiliser les produits scalaires usuels et les identités remarquables sur les normes."
            ]
          },
          {
            "titre": "Orthogonalité",
            "contenus": [
              "Vecteurs et sous-espaces orthogonaux, orthogonal d'une partie $X^\\perp$, liberté d'une famille orthogonale de vecteurs non nuls, théorème de Pythagore.",
              "Suites orthonormales, procédé d'orthonormalisation de Gram-Schmidt (applications aux polynômes orthogonaux), existence et théorème de la base orthonormale incomplète en dimension finie.",
              "Expression des coordonnées, du produit scalaire ($^t XY$), de la norme et des coefficients de la matrice d'un endomorphisme dans une base orthonormale."
            ],
            "capacites": [
              "Construire une base orthonormale par Gram-Schmidt et calculer les coefficients matriciels via le produit scalaire."
            ]
          },
          {
            "titre": "Projection orthogonale sur un sous-espace de dimension finie",
            "contenus": [
              "Supplémentaire orthogonal $F^\\perp$ d'un sous-espace de dimension finie (en dimension finie : $\\dim F^\\perp$, vecteur normal à un hyperplan).",
              "Projection orthogonale $p_F$ : calcul en base orthonormale de $F$ ou par système linéaire d'orthogonalité.",
              "Distance à $F$ et caractérisation métrique de $p_F(x)$ comme meilleure approximation ; inégalité de Bessel ; distance d'un vecteur à un hyperplan $\\mathrm{Vect}(u)^\\perp$ ou à une droite."
            ],
            "capacites": [
              "Résoudre des problèmes de meilleure approximation quadratique et calculer des distances à une droite ou un hyperplan."
            ]
          },
          {
            "titre": "Formes linéaires sur un espace euclidien",
            "contenus": [
              "Théorème de représentation : pour toute forme linéaire $\\varphi$ sur $E$, il existe un unique $x \\in E$ tel que $\\forall y \\in E, \\varphi(y) = \\langle x, y\\rangle$ (isomorphisme canonique)."
            ],
            "capacites": [
              "Identifier le vecteur représentant une forme linéaire sur un espace euclidien."
            ]
          },
          {
            "titre": "Matrices orthogonales",
            "contenus": [
              "Matrice orthogonale ($^t A A = I_n$), caractérisation par le caractère orthonormal des colonnes ou des lignes, matrices de changement de base orthonormée.",
              "Ensembles $O_n(\\mathbb{R})$ et $SO_n(\\mathbb{R})$ ; déterminant $\\pm 1$, matrices orthogonales directes/indirectes.",
              "Orientation d'un espace vectoriel réel de dimension finie et bases orthonormées directes (b.o.n.d.)."
            ],
            "capacites": [
              "On vérifie les propriétés de groupe de $O_n(\\mathbb{R})$ et $SO_n(\\mathbb{R})$, sans exposer la définition axiomatique des groupes."
            ]
          },
          {
            "titre": "Isométries vectorielles d'un espace euclidien",
            "contenus": [
              "Définition d'une isométrie vectorielle (linéarité et conservation des normes) ; symétrie orthogonale et réflexion.",
              "Caractérisations : conservation du produit scalaire, image d'une base orthonormée, matrice orthogonale en base orthonormée.",
              "Ensembles $O(E)$ et $SO(E)$, déterminant d'une isométrie et d'une réflexion, caractérisation d'une rotation par l'image d'une b.o.n.d. ; stabilité de $F^\\perp$ si $F$ est stable."
            ],
            "capacites": [
              "Relier isométries vectorielles de $\\mathbb{R}^n$ et matrices orthogonales."
            ]
          },
          {
            "titre": "Isométries vectorielles d'un plan euclidien",
            "contenus": [
              "Description de $O_2(\\mathbb{R})$ et $SO_2(\\mathbb{R})$ ; matrice de rotation $R(\\theta)$ ; commutativité de $SO_2(\\mathbb{R})$.",
              "Rotation vectorielle d'un plan euclidien orienté (matrice indépendante de la b.o.n.d., mesure de l'angle orienté).",
              "Classification : toute isométrie d'un plan euclidien est soit une réflexion soit une rotation ; décomposition d'une rotation en produit de deux réflexions."
            ],
            "capacites": [
              "Reconnaître et caractériser rotations et réflexions du plan euclidien."
            ]
          },
          {
            "titre": "Isométries d'un espace euclidien de dimension 3",
            "contenus": [
              "Description des matrices de $SO_3(\\mathbb{R})$.",
              "Rotation vectorielle d'un espace euclidien orienté de dimension $3$ : matrice réduite dans une base orthonormée adaptée à son axe (axe et mesure de l'angle)."
            ],
            "capacites": [
              "Déterminer l'axe et l'angle d'une rotation en dimension $3$ à partir de sa matrice."
            ]
          },
          {
            "titre": "Réduction des endomorphismes autoadjoints et des matrices symétriques réelles",
            "contenus": [
              "Endomorphisme autoadjoint ($\\mathcal{S}(E)$ : $\\forall x,y, \\langle u(x),y\\rangle = \\langle x, u(y)\\rangle$) ; stabilité de $F^\\perp$ si $F$ est stable ; matrice symétrique en base orthonormée ; projecteurs autoadjoints égaux aux projecteurs orthogonaux.",
              "Théorème spectral : $u$ autoadjoint $\\iff$ diagonalisable en base orthonormée $\\iff E$ somme orthogonale des sous-espaces propres ($\\chi_u$ scindé sur $\\mathbb{R}$) ; traduction matricielle sur les matrices symétriques réelles.",
              "Endomorphismes autoadjoints et matrices symétriques positifs ($\\mathcal{S}^+(E)$, $\\mathcal{S}_n^+(\\mathbb{R})$) et définis positifs ($\\mathcal{S}^{++}(E)$, $\\mathcal{S}_n^{++}(\\mathbb{R})$) : caractérisation spectrale par le signe des valeurs propres."
            ],
            "capacites": [
              "Diagonaliser orthogonalement une matrice symétrique réelle et caractériser sa positivité par ses valeurs propres."
            ]
          }
        ]
      },
      {
        "id": "psi-integrales-parametre",
        "period": "Seconde période",
        "titre": "Intégrales dépendant d'un paramètre",
        "cat": "analyse",
        "keywords": [
          "integrales a parametre",
          "convergence dominee",
          "tcd",
          "parametre continu",
          "integration terme a terme",
          "continuite sous l'integrale",
          "derivation sous l'integrale",
          "leibniz",
          "euleriennes",
          "laplace",
          "fourier"
        ],
        "resume": "Maîtriser le théorème de convergence dominée et l'intégration terme à terme, ainsi que les théorèmes de continuité et de dérivation sous le signe somme pour étudier des fonctions définies par des intégrales dépendant d'un paramètre.",
        "horsProgramme": [
          "Démonstration du théorème de convergence dominée",
          "Démonstration du théorème d'intégration terme à terme"
        ],
        "parties": [
          {
            "titre": "Passage à la limite sous l'intégrale",
            "contenus": [
              "Théorème de convergence dominée (TCD) pour une suite $(f_n)$ de fonctions continues par morceaux sur $I$ à valeurs complexes sous l'hypothèse $|f_n| \\leqslant \\varphi$ intégrable.",
              "Théorème d'intégration terme à terme d'une série de fonctions complexes continues par morceaux et intégrables sur $I$ sous convergence simple vers une fonction continue par morceaux et convergence de $\\sum \\int_I |f_n|$."
            ],
            "capacites": [
              "Mettre en avant la vérification de la convergence simple et de la domination (ou convergence de $\\sum \\int_I |f_n|$), et utiliser le TCD sur les sommes partielles si $\\sum \\int_I |f_n|$ diverge."
            ]
          },
          {
            "titre": "Continuité et dérivation d'une intégrale dépendant d'un paramètre",
            "contenus": [
              "Théorème de continuité de $g(x) = \\int_I f(x, t)\\,\\mathrm{d}t$ (domination globale ou locale sur tout segment).",
              "Théorème de convergence dominée à paramètre continu ($\\lim_{x\\to a} \\int_I f(x, t)\\,\\mathrm{d}t = \\int_I \\ell(t)\\,\\mathrm{d}t$).",
              "Théorème de dérivation sous le signe $\\int$ (classe $\\mathcal{C}^1$, formule de Leibniz) et extension à la classe $\\mathcal{C}^k$ avec domination locale sur tout segment."
            ],
            "capacites": [
              "Appliquer la domination locale sur tout segment contenu dans l'intervalle paramètre."
            ]
          },
          {
            "titre": "Exemples d'applications",
            "contenus": [
              "Emploi du TCD et de l'intégration terme à terme sur des exemples significatifs.",
              "Étude de régularité, comportement asymptotique et exploitation d'une équation différentielle élémentaire pour des intégrales à paramètre (intégrales eulériennes, transformées de Fourier et de Laplace)."
            ],
            "capacites": [
              "Calculer ou étudier une intégrale à paramètre en formant et résolvant une équation différentielle élémentaire."
            ]
          }
        ]
      },
      {
        "id": "psi-probabilites",
        "period": "Seconde période",
        "titre": "Probabilités",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "denombrable",
          "familles sommables",
          "fubini",
          "espace probabilise",
          "tribu",
          "continuite monotone",
          "bayes",
          "independance",
          "variable aleatoire",
          "fonction de repartition",
          "lois discretes",
          "lois a densite",
          "exponentielle",
          "gamma",
          "gaussienne",
          "convolution",
          "esperance",
          "transfert",
          "variance",
          "covariance",
          "correlation",
          "fonction generatrice",
          "markov",
          "bienayme-tchebychev",
          "jensen",
          "convergence en probabilite",
          "convergence en loi",
          "loi faible des grands nombres",
          "theoreme limite central"
        ],
        "resume": "Introduire les outils de dénombrabilité et de familles sommables strictement nécessaires aux probabilités, poser le cadre des espaces probabilisés $(\\Omega, \\mathcal{A}, P)$ et étudier les variables aléatoires discrètes infinies et à densité, leurs moments, fonctions génératrices, inégalités de concentration et théorèmes limites.",
        "horsProgramme": [
          "Évaluation spécifique sur la dénombrabilité et les familles sommables (usage strictement réservé au contexte probabiliste)",
          "Résultats théoriques sur la tribu borélienne sur $\\mathbb{R}$",
          "Réciproque caractérisant les fonctions de répartition",
          "Résultats théoriques sur les lois ou fonctions de répartition à plusieurs variables",
          "Transfert à deux variables dans le cas continu (à densité)",
          "Résultats sur les transformées de Laplace-Fourier",
          "Applications statistiques du théorème de la limite centrée"
        ],
        "parties": [
          {
            "titre": "Ensembles dénombrables, familles sommables",
            "contenus": [
              "Ensembles dénombrables et au plus dénombrables ($\\mathbb{Z}$, $\\mathbb{N}^p$, $\\mathbb{Q}$, parties infinies de $\\mathbb{N}$, produit fini, réunion dénombrable, partition).",
              "Familles sommables de réels positifs dans $[0, +\\infty]$ : somme $\\sum_{i\\in I} u_i$, invariance par bijection, comparaison, sommation par paquets et théorème de Fubini positif.",
              "Familles sommables de complexes ($\\ell^1(I)$) : définition via $\\sum |u_i| < +\\infty$, lien avec la convergence absolue pour $I = \\mathbb{N}$, invariance par permutation, comparaison, linéarité, sommation par paquets, Fubini et produit fini de familles sommables."
            ],
            "capacites": [
              "Notions posées pour être utilisées directement en probabilités (aucune évaluation spécifique hors contexte probabiliste)."
            ]
          },
          {
            "titre": "Espaces probabilisés",
            "contenus": [
              "Tribu $\\mathcal{A}$, espace probabilisable $(\\Omega, \\mathcal{A})$, système complet fini ou dénombrable d'événements et tribu engendrée.",
              "Probabilité $\\sigma$-additive sur $(\\Omega, \\mathcal{A}, P)$, continuité monotone séquentielle croissante et décroissante, sous-additivité dénombrable ; événements négligeables et presque sûrs.",
              "Probabilité conditionnelle $P_A$, formules des probabilités composées, des probabilités totales (système complet dénombrable) et de Bayes.",
              "Indépendance mutuelle d'une famille d'événements et stabilité par passage au complémentaire."
            ],
            "capacites": [
              "Distinguer indépendance deux à deux et indépendance mutuelle ; appliquer les formules conditionnelles au cas dénombrable."
            ]
          },
          {
            "titre": "Variables aléatoires et lois de variables aléatoires",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$ ; stabilité par fonction continue de $\\mathbb{R}^k \\to \\mathbb{R}$, par fonction monotone (ou monotone par morceaux) et par limite simple.",
              "Loi d'une VAR et d'une famille finie ; fonction de répartition $F_X$ (croissante, continue à droite, limites $0$ et $1$, saut $P(X=t)$).",
              "Lois discrètes (ensemble au plus dénombrable de valeurs possibles, lois de PCSI) et lois à densité ($F_X$ continue sur $\\mathbb{R}$ et $\\mathcal{C}^1$ hors d'un ensemble fini : uniforme sur $[a,b]$, exponentielle, gamma, gaussiennes).",
              "Loi de $g(X)$ sur des exemples simples ; indépendance mutuelle et lemme des coalitions ; loi conditionnelle.",
              "Loi de $X_1 + X_2$ pour $X_1, X_2$ indépendantes : convolution discrète, mélange discret-continu et produit de convolution des densités (stabilité des lois de Poisson et gaussiennes)."
            ],
            "capacites": [
              "Déterminer la loi d'une fonction de variable aléatoire ou d'une somme de variables indépendantes."
            ]
          },
          {
            "titre": "Espérance, moments",
            "contenus": [
              "Espérance d'une variable discrète ou à densité (sous réserve de sommabilité ou d'intégrabilité) ; espérances des lois usuelles.",
              "Propriété de transfert à une variable (discret et continu) et à deux variables (cas discret uniquement) ; dominance $|X| \\leqslant Y$.",
              "Propriétés : linéarité, positivité, croissance, inégalité triangulaire, espérance d'un produit de variables indépendantes.",
              "Moments d'ordre $k$, variance $V(X)$, écart-type $\\sigma(X)$, Cauchy-Schwarz, covariance $C(X,Y)$, $V(X+Y)$, corrélation linéaire $\\rho(X,Y) \\in [-1, 1]$, variable centrée et centrée réduite."
            ],
            "capacites": [
              "Calculer espérances, variances et covariances et savoir que covariance nulle n'implique pas indépendance."
            ]
          },
          {
            "titre": "Fonctions génératrices",
            "contenus": [
              "Fonction génératrice $G_X(t) = \\mathbb{E}(t^X) = \\sum_{k=0}^{+\\infty} P(X=k)t^k$ pour $X$ à valeurs dans $\\mathbb{N}$ ($R \\geqslant 1$, convergence normale sur $[-1,1]$, $\\mathcal{C}^\\infty$ sur $]-1,1[$).",
              "Caractérisation de la loi de $X$ par $G_X$.",
              "Lien avec l'espérance et la variance via la dérivabilité première et seconde en $1$ ; fonction génératrice d'une somme de variables indépendantes à valeurs dans $\\mathbb{N}$."
            ],
            "capacites": [
              "Calculer $G_X$ pour les lois de Bernoulli, binomiale, géométrique et de Poisson et en déduire espérance et variance."
            ]
          },
          {
            "titre": "Inégalités, notions de convergence et théorèmes limites",
            "contenus": [
              "Inégalités de Markov, de Bienaymé-Tchebychev et de Jensen (démonstration uniquement dans le cas discret).",
              "Convergence en probabilité et convergence en loi (caractérisation dans $\\mathbb{N}$, approximation binomiale-Poisson) ; convergence en probabilité $\\implies$ convergence en loi.",
              "Loi faible des grands nombres et théorème de la limite centrée (pour des variables i.i.d. admettant un moment d'ordre $2$)."
            ],
            "capacites": [
              "Appliquer les inégalités de concentration et les théorèmes limites à des estimations simples."
            ]
          }
        ]
      },
      {
        "id": "psi-equadiff",
        "period": "Seconde période",
        "titre": "Équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "equations differentielles lineaires",
          "ordre 1",
          "ordre 2",
          "variation de la constante",
          "cauchy lineaire",
          "abaissement de l'ordre",
          "raccordement",
          "serie entiere",
          "systemes differentiels",
          "coefficients constants",
          "ordre n"
        ],
        "resume": "Approfondir l'étude des équations différentielles linéaires scalaires d'ordre $1$ et $2$ (théorème de Cauchy linéaire, abaissement d'ordre, solutions en série entière, raccordements) et étudier les systèmes différentiels linéaires homogènes à coefficients constants $X' = AX$ en lien avec la réduction.",
        "horsProgramme": [
          "Résolution explicite générale des systèmes différentiels à coefficients constants hors matrices diagonalisables ou trigonalisables de taille <= 3",
          "Équations différentielles vectorielles générales à coefficients non constants",
          "Démonstration du théorème de Cauchy linéaire (non exigible)"
        ],
        "parties": [
          {
            "titre": "Équations différentielles linéaires scalaires d'ordre 1 ou 2",
            "contenus": [
              "Équations d'ordre $1$ résolues $y' + a(x)y = b(x)$ ($a, b$ continues) et méthode de variation de la constante.",
              "Équations d'ordre $2$ résolues $x'' + a(t)x' + b(t)x = c(t)$ ($a,b,c$ continues) : théorème de Cauchy linéaire (existence et unicité de la solution globale d'un problème de Cauchy), espace vectoriel des solutions homogènes (dimension $2$), structure affine des solutions.",
              "Recherche de solutions particulières polynomiales ou développables en série entière (avec indications) ; abaissement de l'ordre connaissant une solution homogène ne s'annulant pas sur $I$.",
              "Équations d'ordre $1$ et $2$ non résolues en $y'$ ou $y''$ ($a(t)x'+b(t)x=c(t)$, $a(t)x''+b(t)x'+c(t)x=d(t)$) : solutions développables en série entière et problèmes de raccordement."
            ],
            "capacites": [
              "Résoudre des équations d'ordre $1$ et $2$ et traiter des problèmes de raccordement ou de recherche de solutions en série entière."
            ]
          },
          {
            "titre": "Systèmes différentiels linéaires homogènes à coefficients constants",
            "contenus": [
              "Système homogène $X' = AX$ ($A \\in \\mathcal{M}_n(\\mathbb{K})$) ; théorème de Cauchy linéaire ; structure d'espace vectoriel de dimension $n$ des solutions.",
              "Résolution explicite dans les deux cas : $A$ diagonalisable ou $A$ trigonalisable avec $n \\leqslant 3$ ; étude du comportement asymptotique selon le spectre de $A$.",
              "Équation différentielle linéaire scalaire homogène d'ordre $n$ à coefficients constants : écriture sous forme matricielle $X' = AX$, problème de Cauchy et lien avec le cas $n = 2$ de PCSI."
            ],
            "capacites": [
              "Résoudre $X' = AX$ par réduction de $A$ et traduire une équation scalaire homogène d'ordre $n$ à coefficients constants en système du premier ordre."
            ]
          }
        ]
      },
      {
        "id": "psi-calcul-differentiel",
        "period": "Seconde période",
        "titre": "Calcul différentiel",
        "cat": "analyse",
        "keywords": [
          "calcul differentiel",
          "classe c1",
          "derivee directionnelle",
          "derivees partielles",
          "differentielle",
          "regle de la chaine",
          "coordonnees polaires",
          "gradient",
          "courbe de niveau",
          "surface",
          "plan tangent",
          "classe c2",
          "schwarz",
          "hessienne",
          "taylor-young",
          "edp",
          "transport",
          "diffusion",
          "propagation",
          "extremums",
          "point critique",
          "monge",
          "point selle"
        ],
        "resume": "Étendre les notions de PCSI aux fonctions numériques de classe $\\mathcal{C}^1$ et $\\mathcal{C}^2$ définies sur un ouvert de $\\mathbb{R}^n$ (en pratique $n \\leqslant 3$) et les appliquer à la géométrie des courbes et surfaces, aux équations aux dérivées partielles et à la recherche d'extremums.",
        "horsProgramme": [
          "Étude de la différentiabilité générale hors du cadre des fonctions de classe $\\mathcal{C}^1$ (et valeurs dans $\\mathbb{R}^p$)",
          "Notion de difféomorphisme",
          "Optimisation sous contrainte (théorème d'optimisation sous contrainte)",
          "Démonstrations du théorème de Schwarz et de la formule de Taylor-Young à l'ordre 2"
        ],
        "parties": [
          {
            "titre": "Fonctions de classe C1",
            "contenus": [
              "Dérivée selon un vecteur $D_v f(a)$ et dérivées partielles d'ordre $1$ d'une fonction réelle définie sur un ouvert $U \\subset \\mathbb{R}^n$.",
              "Fonction de classe $\\mathcal{C}^1$ sur $U$ (dérivées partielles d'ordre $1$ existantes et continues sur $U$) ; opérations algébriques ; existence d'un DL d'ordre $1$ et continuité sur $U$.",
              "Différentielle $\\mathrm{d}f(a) : h \\mapsto \\sum_{i=1}^n h_i \\partial_i f(a)$ ; différentielle d'une combinaison linéaire, du produit $(x,y) \\mapsto f(x)g(y)$, d'une constante et d'une application linéaire."
            ],
            "capacites": [
              "Vérifier qu'une fonction de $\\mathbb{R}^n$ dans $\\mathbb{R}$ est de classe $\\mathcal{C}^1$ et calculer sa différentielle."
            ]
          },
          {
            "titre": "Composition d'applications de classe C1 : Règle de la chaîne",
            "contenus": [
              "Dérivée le long d'un arc $\\gamma$ : $(f \\circ \\gamma)'(t) = \\mathrm{d}f(\\gamma(t))\\cdot \\gamma'(t)$ et interprétation géométrique en termes de tangentes.",
              "Règle de la chaîne pour les dérivées partielles d'une composée $F(u_1,\\dots,u_m) = f(x_1(u),\\dots,x_n(u))$ (en pratique $n \\leqslant 3$, $m \\leqslant 3$, notamment en coordonnées polaires)."
            ],
            "capacites": [
              "Appliquer sans erreur la règle de la chaîne pour $n, m \\leqslant 3$, en particulier en coordonnées polaires."
            ]
          },
          {
            "titre": "Vecteur gradient",
            "contenus": [
              "Gradient $\\nabla f(a)$ dans $\\mathbb{R}^n$ muni du produit scalaire canonique (défini par ses coordonnées) et relation $\\mathrm{d}f(a)\\cdot h = \\langle \\nabla f(a), h\\rangle$."
            ],
            "capacites": [
              "Exprimer $\\mathrm{d}f(a)\\cdot h$ et les dérivées directionnelles à l'aide du gradient."
            ]
          },
          {
            "titre": "Applications géométriques",
            "contenus": [
              "Courbe plane d'équation $f(x,y) = 0$ et lignes de niveau $f(x,y) = c$ : point régulier ($\\nabla f \\neq 0$), orthogonalité du gradient aux lignes de niveau et tangente en un point régulier.",
              "Surface d'équation $f(x,y,z) = 0$ : point régulier et équation cartésienne du plan tangent orthogonal au gradient.",
              "Courbes régulières de classe $\\mathcal{C}^1$ tracées sur une surface (dont les courbes coordonnées pour $z = g(x,y)$) : inclusion de la tangente à la courbe dans le plan tangent à la surface."
            ],
            "capacites": [
              "Déterminer les équations de tangente à une courbe de niveau et de plan tangent à une surface en un point régulier."
            ]
          },
          {
            "titre": "Applications de classe C2",
            "contenus": [
              "Dérivées partielles d'ordre $2$ et fonctions de classe $\\mathcal{C}^2$ sur un ouvert de $\\mathbb{R}^n$ ; théorème de Schwarz et opérations algébriques.",
              "Matrice hessienne $H_f(a) \\in \\mathcal{S}_n(\\mathbb{R})$ et formule de Taylor-Young à l'ordre $2$ : $f(a+h) = f(a) + \\langle \\nabla f(a), h\\rangle + \\frac{1}{2}\\langle H_f(a)h, h\\rangle + o(\\|h\\|^2)$.",
              "Exemples d'équations aux dérivées partielles (EDP) du premier et du second ordre : équation du transport, de la diffusion thermique et de propagation."
            ],
            "capacites": [
              "Résoudre des EDP simples par transformations affines ou passage en coordonnées polaires (sans exiger le retour aux variables initiales si la notion de difféomorphisme intervient)."
            ]
          },
          {
            "titre": "Extremums d'une fonction de Rn dans R",
            "contenus": [
              "Extremum local, global ; point critique d'une fonction de classe $\\mathcal{C}^1$ et condition nécessaire du premier ordre sur un ouvert.",
              "Condition nécessaire du second ordre pour un minimum local ($H_f(a) \\in \\mathcal{S}_n^+(\\mathbb{R})$) et condition suffisante ($H_f(a) \\in \\mathcal{S}_n^{++}(\\mathbb{R}) \\implies$ minimum local strict) ; adaptation au maximum local.",
              "Exemples de recherche d'extremums locaux et d'extremums globaux sur une partie fermée bornée de $\\mathbb{R}^n$."
            ],
            "capacites": [
              "Pour $n=2$, caractériser extremum local ($rt - s^2 > 0$) et point-col / point-selle ($rt - s^2 < 0$) à l'aide de la trace et du déterminant (notations de Monge)."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1HjJYpgVwy3c46H3x3RLPWjv2uDrfg4WM/view?usp=sharing"
  },
  "mpsi": {
    "officialTitle": "Programme officiel de Mathématiques — Classe MPSI (Maroc)",
    "sections": [
      {
        "id": "mpsi-logique-ensembles",
        "period": "Première période",
        "titre": "Vocabulaire ensembliste et éléments de logique",
        "cat": "algebre",
        "keywords": [
          "logique",
          "ensembles",
          "quantificateurs",
          "raisonnement",
          "recurrence",
          "relations",
          "equivalence",
          "ordre",
          "applications",
          "bijection",
          "injection",
          "surjection"
        ],
        "resume": "Fixer progressivement au cours de la première période le vocabulaire, les notations et les modes de raisonnement essentiels pour concevoir, argumenter et rédiger rigoureusement une démonstration mathématique.",
        "horsProgramme": [
          "Toute étude systématique de la logique ou de la théorie des ensembles",
          "Utilisation des quantificateurs et des symboles mathématiques en tant qu'abréviations",
          "Construction de $\\mathbb{N}$",
          "Notion d'ensemble-quotient"
        ],
        "parties": [
          {
            "titre": "Logique, quantificateurs et raisonnements",
            "contenus": [
              "Connecteurs ET et OU, implication, contraposition, équivalence, condition nécessaire et condition suffisante, négation d'un énoncé.",
              "Quantificateurs universel $\\forall$ et existentiel $\\exists$, repérage des quantifications implicites et négation d'énoncés quantifiés.",
              "Modes de raisonnement : disjonction des cas, contraposition, analyse-synthèse, absurde et utilisation de contre-exemples.",
              "Propriété fondamentale de $\\mathbb{N}$ (toute partie non vide admet un plus petit élément) et raisonnements par récurrence (simple, double et forte)."
            ],
            "capacites": [
              "Formuler avec précision des propositions mathématiques et leurs négations sans abréviations symboliques.",
              "Distinguer proposition directe, réciproque, contraposée et négation d'une implication.",
              "Utiliser le raisonnement par analyse-synthèse pour illustrer les notions de condition nécessaire et suffisante."
            ]
          },
          {
            "titre": "Ensembles, parties et opérations",
            "contenus": [
              "Ensembles, relation d'appartenance, parties d'un ensemble, inclusion, ensemble vide $\\emptyset$ et ensemble des parties $\\mathcal{P}(E)$.",
              "Opérations sur les parties : réunion, intersection, différence $A \\setminus B$, complémentaire $E \\setminus A$ (noté $\\overline{A}$, $A^c$ ou $\\complement_E A$).",
              "Recouvrement disjoint, partition d'un ensemble et produit cartésien d'un nombre fini d'ensembles."
            ],
            "capacites": [
              "Manipuler avec aisance les opérations ensemblistes et les lois associées.",
              "Identifier et justifier qu'une famille de parties forme une partition d'un ensemble."
            ]
          },
          {
            "titre": "Relations binaires : équivalence et ordre",
            "contenus": [
              "Relation binaire sur un ensemble $E$ ; relation d'équivalence et classes d'équivalence (formant une partition de $E$).",
              "Congruences dans $\\mathbb{R}$ et dans $\\mathbb{Z}$, notation $a \\equiv b\\ [c]$.",
              "Relation d'ordre, ordre partiel et ordre total ; pour une partie non vide d'un ensemble ordonné : majorant, minorant, maximum et minimum."
            ],
            "capacites": [
              "Reconnaître une relation d'équivalence et déterminer ses classes d'équivalence sans recourir à l'ensemble-quotient.",
              "Distinguer ordre partiel et ordre total et étudier l'existence d'un extremum dans une partie ordonnée."
            ]
          },
          {
            "titre": "Applications et bijections",
            "contenus": [
              "Application (ou fonction) d'un ensemble non vide $E$ dans $F$, notations $\\mathcal{F}(E, F)$ et $F^E$, graphe, restriction $f|_A$, prolongement et famille indexée.",
              "Fonction indicatrice $\\mathbf{1}_A$ d'une partie $A \\subset E$, image directe $f(A)$ et image réciproque $f^{-1}(B)$.",
              "Composition d'applications, injection, surjection, bijection et application réciproque $f^{-1}$.",
              "Composée de deux injections, de deux surjections, de deux bijections et réciproque de la composée $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$."
            ],
            "capacites": [
              "Insister sur l'existence et l'unicité de l'image de tout élément de l'ensemble de départ.",
              "Vérifier la cohérence des notations $f^{-1}(B)$ (image réciproque) et $f^{-1}$ (bijection réciproque)."
            ]
          }
        ]
      },
      {
        "id": "mpsi-nombres-complexes",
        "period": "Première période",
        "titre": "Nombres complexes : calculs algébriques et applications géométriques",
        "cat": "algebre",
        "keywords": [
          "complexes",
          "module",
          "argument",
          "trigonometrie",
          "euler",
          "moivre",
          "exponentielle complexe",
          "racines unite",
          "similitudes",
          "affixe"
        ],
        "resume": "Consolider et approfondir l'étude algébrique de $\\mathbb{C}$, l'exponentielle complexe et la trigonométrie, ainsi que l'interprétation géométrique des nombres complexes en géométrie plane.",
        "horsProgramme": [
          "Résultats théoriques sur la construction de $\\mathbb{C}$ à partir de $\\mathbb{R}^2$",
          "Étude générale des similitudes indirectes"
        ],
        "parties": [
          {
            "titre": "Nombres complexes, conjugaison et module",
            "contenus": [
              "Parties réelle $\\operatorname{Re}(z)$ et imaginaire $\\operatorname{Im}(z)$, conjugaison et compatibilité avec les opérations.",
              "Affixe d'un point et d'un vecteur du plan affine euclidien rapporté à un repère orthonormé direct.",
              "Module d'un nombre complexe ($|z|^2 = z\\overline{z}$), module d'un produit et d'un quotient, inégalité triangulaire et cas d'égalité."
            ],
            "capacites": [
              "Interpréter géométriquement $|z - z'|$ en termes de distance, de cercle et de disque.",
              "Résoudre des problèmes simples d'inégalités dans $\\mathbb{C}$ à l'aide de l'inégalité triangulaire."
            ]
          },
          {
            "titre": "Nombres complexes de module $1$ et trigonométrie",
            "contenus": [
              "Cercle trigonométrique $\\mathbb{U}$, paramétrisation par $\\cos$ et $\\sin$, définition de $e^{it}$ ($t \\in \\mathbb{R}$) et relation $e^{i(s+t)} = e^{is}e^{it}$.",
              "Trigonométrie circulaire : formules d'addition, de duplication, valeurs remarquables, expressions en fonction de $\\tan(\\theta/2)$, résolution d'équations et inéquations trigonométriques.",
              "Formules d'Euler et de Moivre, technique de l'angle moitié (factorisation de $1 \\pm e^{it}$ et $e^{is} \\pm e^{it}$)."
            ],
            "capacites": [
              "Retrouver rapidement les formules de transformation produit-somme et somme-produit.",
              "Linéariser des puissances de $\\cos$ et $\\sin$, exprimer $\\cos(nt)$ et $\\sin(nt)$ et calculer $\\sum_{k=0}^n \\cos(kt)$ et $\\sum_{k=0}^n \\sin(kt)$."
            ]
          },
          {
            "titre": "Forme trigonométrique, équations algébriques et racines de l'unité",
            "contenus": [
              "Forme trigonométrique $r e^{it}$ ($r > 0$), arguments, congruence modulo $2\\pi$ et transformation de $a\\cos t + b\\sin t$ en $A\\cos(t - \\varphi)$.",
              "Factorisation d'un polynôme complexe $P(z)$ par $z - a$ lorsque $P(a) = 0$, résolution des équations du second degré dans $\\mathbb{C}$ (somme et produit des racines) et racines carrées algébriques.",
              "Racines $n$-ièmes d'un complexe non nul sous forme trigonométrique et racines $n$-ièmes de l'unité $\\mathbb{U}_n$ (représentation géométrique)."
            ],
            "capacites": [
              "Calculer les racines carrées d'un nombre complexe donné sous forme algébrique.",
              "Résoudre des équations polynomiales simples dans $\\mathbb{C}$ et exploiter les propriétés géométriques de $\\mathbb{U}_n$."
            ]
          },
          {
            "titre": "Exponentielle complexe et interprétation géométrique",
            "contenus": [
              "Exponentielle complexe $\\exp(z) = e^z = e^{\\operatorname{Re}(z)} e^{i\\operatorname{Im}(z)}$, exponentielle d'une somme, caractérisation $\\exp(z) = \\exp(z') \\iff z - z' \\in 2i\\pi\\mathbb{Z}$ et résolution de $\\exp(z) = a$.",
              "Interprétation géométrique du module et de l'argument de $\\frac{c-a}{b-a}$ : alignement, orthogonalité et cocyclicité.",
              "Interprétation géométrique de $z \\mapsto az + b$ (similitudes directes : translations, homothéties, rotations, cas général) et de la conjugaison (réflexions du plan)."
            ],
            "capacites": [
              "Traduire des configurations géométriques planes (alignement, orthogonalité, cocyclicité) par des relations complexes.",
              "Identifier la nature et les éléments caractéristiques d'une similitude directe $z \\mapsto az + b$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-complements-calcul-algebrique",
        "period": "Première période",
        "titre": "Compléments de calcul algébrique",
        "cat": "algebre",
        "keywords": [
          "sommes",
          "produits",
          "telescopage",
          "binome",
          "pascal",
          "factorielle",
          "coefficients binomiaux",
          "pivot gauss",
          "systemes lineaires"
        ],
        "resume": "Maîtriser les techniques fondamentales de calcul de sommes et de produits finies (dont la formule du binôme) ainsi que la résolution des petits systèmes linéaires par la méthode du pivot de Gauss.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Sommes et produits de nombres complexes",
            "contenus": [
              "Somme $\\sum_{i \\in I} a_i$ et produit $\\prod_{i \\in I} a_i$ d'une famille finie de nombres réels ou complexes (y compris $I = \\emptyset$), télescopages, changements d'indices et regroupements.",
              "Sommes doubles, sommes triangulaires sur un sous-ensemble fini de $\\mathbb{N}^2$ ou $\\mathbb{Z}^2$ et produit de deux sommes finies.",
              "Rappels sur les suites arithmétiques et géométriques, sommes usuelles ($\\sum k$, $\\sum k^2$, $\\sum k^3$, $\\sum q^k$) et factorisation de $a^n - b^n$ par $a - b$.",
              "Factorielle $n!$, coefficients binomiaux $\\binom{n}{p}$ (convention $\\binom{n}{p}=0$ si $p<0$ ou $p>n$), symétrie, relation de Pascal et formule du binôme de Newton dans $\\mathbb{C}$."
            ],
            "capacites": [
              "Démontrer la formule du binôme par récurrence et manipuler la notation factorielle dans des identités combinatoires.",
              "Programmer en Python le calcul numérique des coefficients binomiaux à l'aide de la relation de Pascal."
            ]
          },
          {
            "titre": "Systèmes linéaires en petite dimension",
            "contenus": [
              "Système linéaire à coefficients réels ou complexes de deux ou trois équations à deux ou trois inconnues.",
              "Opérations élémentaires sur les lignes ($L_i \\leftrightarrow L_j$, $L_i \\leftarrow \\alpha L_i$ avec $\\alpha \\neq 0$, $L_i \\leftarrow L_i + \\lambda L_j$ avec $i \\neq j$) et résolution par l'algorithme du pivot de Gauss."
            ],
            "capacites": [
              "Résoudre efficacement tout système $2\\times 2$ ou $3\\times 3$ par le pivot de Gauss.",
              "Interpréter géométriquement l'ensemble des solutions comme intersection de droites dans $\\mathbb{R}^2$ ou de plans dans $\\mathbb{R}^3$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-nombres-reels",
        "period": "Première période",
        "titre": "Nombres réels",
        "cat": "analyse",
        "keywords": [
          "reels",
          "borne superieure",
          "borne inferieure",
          "valeur absolue",
          "partie entiere",
          "archimede",
          "densite",
          "rationnels",
          "intervalles",
          "droite achevee"
        ],
        "resume": "Rappeler les propriétés fondamentales de $\\mathbb{R}$ sans approche axiomatique, en mettant l'accent sur la maîtrise des inégalités, la caractérisation de la borne supérieure/inférieure et la densité.",
        "horsProgramme": [
          "Construction de $\\mathbb{R}$"
        ],
        "parties": [
          {
            "titre": "Corps ordonné $\\mathbb{R}$, valeur absolue et partie entière",
            "contenus": [
              "Nombres rationnels, réels et irrationnels ; structure de corps commutatif totalement ordonné de $\\mathbb{R}$.",
              "Majorations et minorations de sommes, produits et quotients, résolution d'inéquations, valeur absolue et inégalités triangulaires.",
              "Propriété d'Archimède, partie entière $\\lfloor x \\rfloor$ et approximations décimales d'un réel à $10^{-n}$ près par défaut et par excès."
            ],
            "capacites": [
              "Interpréter géométriquement sur la droite réelle les inégalités $|x - a| \\le \\varepsilon$ et $|x - a| < \\varepsilon$.",
              "Manipuler avec rigueur les encadrements, tableaux de signes et propriétés de la partie entière."
            ]
          },
          {
            "titre": "Intervalles, borne supérieure et densité",
            "contenus": [
              "Majorant, minorant, plus grand et plus petit élément d'une partie non vide ; caractérisation des intervalles et définition des segments $[a, b]$.",
              "Borne supérieure $\\sup X$ et borne inférieure $\\inf X$, axiome de la borne supérieure et caractérisation.",
              "Parties denses de $\\mathbb{R}$ (densité de $\\mathbb{Q}$ et de $\\mathbb{R} \\setminus \\mathbb{Q}$ dans $\\mathbb{R}$) et droite achevée $\\overline{\\mathbb{R}}$."
            ],
            "capacites": [
              "Maîtriser l'usage de la caractérisation de $\\sup X$ et $\\inf X$ à l'aide de quantificateurs et savoir en formuler les négations.",
              "Démontrer qu'une partie rencontre tout intervalle ouvert non vide pour établir sa densité."
            ]
          }
        ]
      },
      {
        "id": "mpsi-suites-numeriques",
        "period": "Première période",
        "titre": "Suites numériques",
        "cat": "analyse",
        "keywords": [
          "suites",
          "convergence",
          "limite",
          "monotone",
          "adjacentes",
          "extraites",
          "bolzano weierstrass",
          "arithmetico geometrique",
          "recurrentes lineaires"
        ],
        "resume": "Poser les fondements de l'analyse en étudiant les aspects qualitatifs (monotonie, convergence) et quantitatifs (encadrement, vitesse de convergence) des suites réelles et complexes.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités, limites et opérations",
            "contenus": [
              "Modes de définition d'une suite (explicite, implicite, par récurrence) ; suites majorées, minorées, bornées, stationnaires, monotones et strictement monotones.",
              "Limite finie ou infinie, unicité, toute suite convergente est bornée, opérations sur les limites, produit d'une suite bornée et d'une suite tendant vers $0$.",
              "Stabilité des inégalités larges par passage à la limite et signe au voisinage d'une limite non nulle."
            ],
            "capacites": [
              "Établir la convergence d'une suite par une majoration du type $|u_n - \\ell| \\le v_n$ avec $v_n \\to 0$.",
              "Lever des formes indéterminées élémentaires et traduire la convergence à l'aide de quantificateurs."
            ]
          },
          {
            "titre": "Théorèmes d'existence de limites, suites extraites et Bolzano-Weierstrass",
            "contenus": [
              "Théorème d'encadrement et théorèmes de divergence par minoration ou majoration ; théorème de la limite monotone et théorème des suites adjacentes.",
              "Suites extraites : conservation de la limite, divergence via deux suites extraites, critère $(u_{2n})$ et $(u_{2n+1})$.",
              "Théorème de Bolzano-Weierstrass (principe par dichotomie) et caractérisation séquentielle de la densité et de $\\sup X$ / $\\inf X$."
            ],
            "capacites": [
              "Utiliser la dichotomie pour justifier le théorème de Bolzano-Weierstrass.",
              "Construire des suites convergeant vers $\\sup X$ ou vers un réel donné par densité de $\\mathbb{Q}$ ou des décimaux."
            ]
          },
          {
            "titre": "Suites complexes et suites récurrentes linéaires",
            "contenus": [
              "Extension des notions de limite et du théorème de Bolzano-Weierstrass aux suites complexes (via parties réelle et imaginaire).",
              "Suites arithmétiques, géométriques et arithmético-géométriques ($u_{n+1} = a u_n + b$).",
              "Suites récurrentes linéaires homogènes d'ordre $2$ à coefficients constants ($u_{n+2} = \\alpha u_{n+1} + \\beta u_n$) : équation caractéristique, cas complexe et description des solutions réelles."
            ],
            "capacites": [
              "Déterminer le terme général d'une suite arithmético-géométrique en cherchant un point fixe.",
              "Résoudre toute récurrence linéaire homogène d'ordre $2$ à coefficients constants dans $\\mathbb{C}$ et dans $\\mathbb{R}$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-fonctions-limites-continuite",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, limites et continuité",
        "cat": "analyse",
        "keywords": [
          "fonctions",
          "limites",
          "continuite",
          "tvi",
          "valeurs intermediaires",
          "bornes atteintes",
          "bijection",
          "monotonie",
          "dichotomie"
        ],
        "resume": "Étudier finement à l'aide des $\\varepsilon$ et des $\\eta$ les propriétés locales (limite, continuité) et globales (TVI, théorème des bornes atteintes, continuité de la réciproque) des fonctions d'une variable réelle.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur les fonctions",
            "contenus": [
              "Ensemble de définition, graphe et transformations usuelles ($x \\mapsto f(x)+a$, $f(x+a)$, $f(a-x)$, $f(ax)$, $a f(x)$).",
              "Parité, imparité, périodicité et réduction du domaine d'étude.",
              "Opérations ($f+g$, $fg$, $g \\circ f$, $\\max(f,g)$, $\\min(f,g)$), monotonie (large et stricte), fonctions majorées, minorées et bornées."
            ],
            "capacites": [
              "Interpréter géométriquement parité, périodicité, monotonie et transformations de graphes.",
              "Réduire efficacement le domaine d'étude d'une fonction."
            ]
          },
          {
            "titre": "Limites et continuité",
            "contenus": [
              "Voisinage d'un point $a \\in \\overline{\\mathbb{R}}$, limite finie ou infinie en $a$, unicité, limite à droite et à gauche, extension au cas où $f$ est définie sur $I \\setminus \\{a\\}$.",
              "Caractérisation séquentielle de la limite, opérations algébriques, composition, conservation des inégalités larges, encadrement, minoration/majoration et limite monotone.",
              "Continuité en un point, à droite, à gauche, prolongement par continuité, caractérisation séquentielle, opérations et composition.",
              "Continuité sur un intervalle : théorème des valeurs intermédiaires (image d'un intervalle), algorithme de dichotomie, théorème des bornes atteintes sur un segment, lien entre injectivité et monotonie stricte, continuité de la réciproque et extension aux fonctions à valeurs complexes."
            ],
            "capacites": [
              "Démontrer le TVI par dichotomie et implémenter le calcul approché d'un zéro par dichotomie.",
              "Justifier l'existence et la continuité de la fonction réciproque d'une fonction continue strictement monotone."
            ]
          }
        ]
      },
      {
        "id": "mpsi-fonctions-derivation",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, dérivation",
        "cat": "analyse",
        "keywords": [
          "derivation",
          "derivee",
          "rolle",
          "accroissements finis",
          "lipschitzienne",
          "classe ck",
          "leibniz",
          "suites recurrentes",
          "newton",
          "euler"
        ],
        "resume": "Maîtriser les propriétés locales et globales des fonctions dérivables ou de classe $\\mathcal{C}^k$, les principaux théorèmes d'inégalités (Rolle, accroissements finis) et l'étude des suites récurrentes $u_{n+1}=f(u_n)$.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Fonctions dérivables",
            "contenus": [
              "Dérivabilité en un point (taux d'accroissement et DL à l'ordre $1$), dérivabilité à droite et à gauche, lien avec la continuité, interprétations géométrique (tangente) et cinématique (vitesse).",
              "Opérations sur les fonctions dérivables, dérivée d'une fonction composée et d'une fonction réciproque.",
              "Extremum local/global et point critique, théorème de Rolle, égalité et inégalité des accroissements finis (fonctions $k$-lipschitziennes), caractérisation de la constance et de la monotonie.",
              "Théorème de la limite de la dérivée, dérivées d'ordre supérieur, fonctions de classe $\\mathcal{C}^k$ ($k \\in \\mathbb{N} \\cup \\{+\\infty\\}$), formule de Leibniz, théorème de classe $\\mathcal{C}^k$ par prolongement et extension aux fonctions complexes (dont IAF pour les fonctions $\\mathcal{C}^1$)."
            ],
            "capacites": [
              "Utiliser Rolle et les accroissements finis pour prouver l'existence de zéros ou établir des inégalités.",
              "Justifier la régularité $\\mathcal{C}^k$ d'une fonction prolongée en un point à l'aide du théorème de la limite des dérivées."
            ]
          },
          {
            "titre": "Suites récurrentes",
            "contenus": [
              "Intervalle stable par une fonction, point fixe et limite éventuelle d'une suite définie par $u_{n+1} = f(u_n)$.",
              "Étude des suites $u_{n+1} = f(u_n)$ lorsque $f$ est monotone ou lipschitzienne (signe de $f(x)-x$, variations de $f$).",
              "Notion de vitesse de convergence (lente, géométrique / lipschitzienne, quadratique), méthode de Newton sur des cas simples et introduction à la discrétisation via la méthode d'Euler."
            ],
            "capacites": [
              "Déterminer le comportement et la monotonie de $(u_n)$ selon le sens de variation de $f$ et la position par rapport à $y = x$.",
              "Estimer la vitesse de convergence (géométrique ou quadratique) et le nombre d'itérations pour une précision donnée."
            ]
          }
        ]
      },
      {
        "id": "mpsi-fonctions-usuelles-convexes",
        "period": "Première période",
        "titre": "Fonctions usuelles, fonctions convexes",
        "cat": "analyse",
        "keywords": [
          "fonctions usuelles",
          "exponentielle",
          "logarithme",
          "puissances",
          "hyperboliques",
          "arcsin",
          "arccos",
          "arctan",
          "convexite",
          "jensen",
          "young"
        ],
        "resume": "Connaître en détail les fonctions usuelles (circulaires, hyperboliques et leurs réciproques) ainsi que la convexité d'une fonction d'une variable réelle et son application à l'obtention d'inégalités.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur l'étude d'une fonction",
            "contenus": [
              "Réduction du domaine d'étude par symétries et périodicité.",
              "Tableau de variations, recherche d'extremums et obtention d'inégalités.",
              "Asymptotes, tracé du graphe et tracé du graphe d'une fonction réciproque."
            ],
            "capacites": [
              "Mener de façon complète et structurée l'étude qualitative et quantitative d'une fonction.",
              "Tracer avec précision une courbe représentative ainsi que celle de sa réciproque."
            ]
          },
          {
            "titre": "Fonctions usuelles",
            "contenus": [
              "Fonctions exponentielle, logarithme népérien (ainsi que décimal et en base $2$), fonctions puissances $x \\mapsto x^\\alpha$, relations fonctionnelles et croissances comparées.",
              "Fonctions circulaires ($\\sin, \\cos, \\tan, \\cot$) et fonctions hyperboliques ($\\sinh, \\cosh, \\tanh, \\coth$), fonction $\\theta \\mapsto e^{i\\theta}$.",
              "Fonctions réciproques $\\arcsin$, $\\arccos$, $\\arctan$, $\\operatorname{arcsinh}$, $\\operatorname{arccosh}$ et $\\operatorname{arctanh}$ (domaines, dérivées, variations et graphes)."
            ],
            "capacites": [
              "Maîtriser les identités algébriques, dérivées, limites et graphes des fonctions usuelles et de leurs réciproques.",
              "Manipuler les formules de trigonométrie circulaire et hyperbolique."
            ]
          },
          {
            "titre": "Fonctions convexes",
            "contenus": [
              "Notions minimales de barycentre et de partie convexe dans $\\mathbb{R}^2$.",
              "Fonctions convexes et concaves sur un intervalle $I$, inégalité de convexité et inégalité de Jensen.",
              "Caractérisations : convexité de l'épigraphe, position par rapport aux cordes, inégalité des pentes, caractérisations pour les fonctions dérivables ($f'$ croissante, position par rapport aux tangentes) et deux fois dérivables ($f'' \\ge 0$).",
              "Applications classiques : inégalités de Cauchy-Schwarz, de Young et arithmético-géométrique."
            ],
            "capacites": [
              "Illustrer géométriquement les propriétés de convexité (cordes, tangentes, épigraphe).",
              "Utiliser la convexité et l'inégalité de Jensen pour démontrer des inégalités analytiques et algébriques."
            ]
          }
        ]
      },
      {
        "id": "mpsi-primitives-equations-differentielles",
        "period": "Première période",
        "titre": "Primitives et équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "primitives",
          "integration par parties",
          "changement de variable",
          "equations differentielles",
          "cauchy",
          "variation des constantes",
          "second ordre",
          "raccordement"
        ],
        "resume": "Mettre en œuvre les techniques pratiques de calcul de primitives et d'intégrales (IPP, changement de variable) et résoudre les équations différentielles linéaires du premier ordre et du second ordre à coefficients constants.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Calcul de primitives",
            "contenus": [
              "Primitives d'une fonction sur un intervalle, existence admise pour toute fonction continue, dérivée de $x \\mapsto \\int_a^x f(t)\\,dt$ et lien intégrale-primitive.",
              "Primitives usuelles : puissances, trigonométriques, hyperboliques, exponentielle, logarithme, $x \\mapsto e^{ax}\\cos(bx)$, $x \\mapsto e^{ax}\\sin(bx)$ et $x \\mapsto \\frac{1}{ax^2+bx+c}$.",
              "Intégration par parties pour des fonctions de classe $\\mathcal{C}^1$ et formule de changement de variable."
            ],
            "capacites": [
              "Reconnaître des dérivées de fonctions composées et calculer des primitives et intégrales usuelles.",
              "Utiliser un changement de variable affine pour exploiter symétries et périodicité ou se ramener à $[0,1]$ ou $[-1,1]$."
            ]
          },
          {
            "titre": "Équations différentielles linéaires",
            "contenus": [
              "Équations différentielles linéaires d'ordre $1$ résolues $y' + a(x)y = b(x)$ (à valeurs dans $\\mathbb{R}$ ou $\\mathbb{C}$) : solution de l'équation homogène, variation de la constante, principe de superposition, problème de Cauchy (existence et unicité).",
              "Exemples simples d'équations non résolues $a(x)y' + b(x)y = c(x)$ avec annulation de $a$ (raccordement de solutions et solutions maximales).",
              "Équations différentielles linéaires d'ordre $2$ à coefficients constants $y'' + ay' + by = f(x)$ : équation caractéristique (cas réel et complexe), système fondamental de solutions de l'équation homogène.",
              "Solutions particulières pour $P(x)e^{\\lambda x}$, $\\beta\\cos(\\omega x)$ ou $\\beta\\sin(\\omega x)$, méthode de variation des constantes (Lagrange) et problème de Cauchy."
            ],
            "capacites": [
              "Résoudre explicitement les problèmes de Cauchy d'ordre $1$ et d'ordre $2$ à coefficients constants.",
              "Étudier les raccords de solutions lorsque le coefficient dominant s'annule et appliquer la méthode de variation des constantes."
            ]
          }
        ]
      },
      {
        "id": "mpsi-arithmetique-entiers",
        "period": "Première période",
        "titre": "Arithmétique des entiers",
        "cat": "algebre",
        "keywords": [
          "arithmetique",
          "divisibilite",
          "division euclidienne",
          "pgcd",
          "ppcm",
          "euclide",
          "bezout",
          "gauss",
          "nombres premiers",
          "valuation p adique",
          "congruences",
          "fermat"
        ],
        "resume": "Étudier de façon élémentaire (sans langage des structures algébriques) la divisibilité dans $\\mathbb{Z}$, l'algorithme d'Euclide, la décomposition en facteurs premiers et les congruences.",
        "horsProgramme": [
          "Étude des anneaux $\\mathbb{Z}/n\\mathbb{Z}$",
          "Appel au langage des structures algébriques"
        ],
        "parties": [
          {
            "titre": "Divisibilité, PGCD, PPCM et théorème de Bézout",
            "contenus": [
              "Multiples et diviseurs dans $\\mathbb{Z}$, entiers inversibles, association et théorème de la division euclidienne.",
              "PGCD ($a \\wedge b$), algorithme d'Euclide, relation de Bézout, PPCM ($a \\vee b$) et lien avec le PGCD.",
              "Entiers premiers entre eux (et premiers entre eux dans leur ensemble ou deux à deux), forme irréductible d'un rationnel, théorème de Bézout, lemmes d'Euclide et de Gauss, PGCD d'un nombre fini d'entiers."
            ],
            "capacites": [
              "Mettre en œuvre l'algorithme d'Euclide pour déterminer un PGCD et une relation de Bézout.",
              "Utiliser les théorèmes de Bézout et de Gauss pour résoudre des équations diophantiennes linéaires."
            ]
          },
          {
            "titre": "Nombres premiers et valuations $p$-adiques",
            "contenus": [
              "Nombres premiers et théorème d'Euclide (infinité de l'ensemble des nombres premiers).",
              "Théorème fondamental de l'arithmétique (existence et unicité de la décomposition en produit de facteurs premiers).",
              "Valuation $p$-adique $v_p(n)$ : valuation d'un produit, caractérisation de la divisibilité et expressions du PGCD et du PPCM."
            ],
            "capacites": [
              "Caractériser la divisibilité et calculer PGCD et PPCM à l'aide des valuations $p$-adiques.",
              "Exploiter la décomposition en facteurs premiers dans des raisonnements arithmétiques."
            ]
          },
          {
            "titre": "Congruences dans $\\mathbb{Z}$",
            "contenus": [
              "Relation de congruence modulo $n$ ($a \\equiv b\\ [n]$) et compatibilité avec l'addition et la multiplication.",
              "Inverses modulo $n$ et résolution de congruences linéaires modulo $n$.",
              "Petit théorème de Fermat."
            ],
            "capacites": [
              "Déterminer l'inverse d'un entier modulo $n$ lorsqu'il est premier avec $n$ et résoudre des systèmes ou équations de congruences.",
              "Appliquer le petit théorème de Fermat à des calculs de restes et de divisibilité."
            ]
          }
        ]
      },
      {
        "id": "mpsi-structures-algebriques",
        "period": "Première période",
        "titre": "Vocabulaire relatif aux structures algébriques usuelles",
        "cat": "algebre",
        "keywords": [
          "structures algebriques",
          "loi interne",
          "groupe",
          "sous groupe",
          "morphisme",
          "anneau",
          "corps",
          "integre",
          "permutations"
        ],
        "resume": "Introduire strictement le vocabulaire des structures algébriques (lois internes, groupes, anneaux, corps) afin d'unifier l'étude des exemples usuels rencontrés dans le programme.",
        "horsProgramme": [
          "Étude de lois artificielles"
        ],
        "parties": [
          {
            "titre": "Loi de composition interne",
            "contenus": [
              "Loi de composition interne sur un ensemble, associativité, commutativité, élément neutre, inversibilité et distributivité.",
              "Inversibilité et inverse du produit de deux éléments inversibles ; partie stable par une loi."
            ],
            "capacites": [
              "Vérifier les propriétés algébriques d'une loi interne usuelle et manipuler les inverses d'un produit."
            ]
          },
          {
            "titre": "Structure de groupe",
            "contenus": [
              "Groupe (notations $x^n$ en multiplicatif, $nx$ en additif), exemples usuels ($\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, $\\mathbb{Q}^*_+, \\mathbb{Q}^*, \\mathbb{R}^*_+, \\mathbb{R}^*, \\mathbb{C}^*, \\mathbb{U}, \\mathbb{U}_n$), groupe des permutations $\\mathfrak{S}_E$ et groupe produit.",
              "Sous-groupes (définition, caractérisation) ; morphismes de groupes, image et image réciproque d'un sous-groupe.",
              "Image $\\operatorname{Im} f$ et noyau $\\operatorname{Ker} f$ d'un morphisme, condition d'injectivité et isomorphisme de groupes."
            ],
            "capacites": [
              "Caractériser un sous-groupe et déterminer le noyau et l'image d'un morphisme de groupes.",
              "Établir l'injectivité d'un morphisme de groupes en montrant que son noyau est réduit au neutre."
            ]
          },
          {
            "titre": "Structures d'anneau et de corps",
            "contenus": [
              "Anneau (unitaire par convention), anneau intègre, corps (commutatif par convention) ; exemples usuels ($\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$).",
              "Calcul dans un anneau : factorisation de $a^n - b^n$ et formule du binôme lorsque $a$ et $b$ commutent.",
              "Groupe des inversibles d'un anneau, sous-anneau, morphisme et isomorphisme d'anneaux."
            ],
            "capacites": [
              "Identifier les éléments inversibles d'un anneau usuel et manipuler les règles de calcul en prenant garde à l'éventuelle non-commutativité."
            ]
          }
        ]
      },
      {
        "id": "mpsi-calcul-matriciel-systemes",
        "period": "Première période",
        "titre": "Calcul matriciel et systèmes d'équations linéaires",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "produit matriciel",
          "transposee",
          "matrices elementaires",
          "matrice inversible",
          "pivot gauss",
          "systemes lineaires",
          "nilpotente"
        ],
        "resume": "Initier au calcul matriciel (dont l'anneau $\\mathcal{M}_n(\\mathbb{K})$) et généraliser la résolution des systèmes linéaires et l'inversion de matrices carrées par la méthode du pivot de Gauss et les opérations élémentaires.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Calcul matriciel",
            "contenus": [
              "Ensemble $\\mathcal{M}_{n,p}(\\mathbb{K})$ ($\\mathbb{K}=\\mathbb{R}$ ou $\\mathbb{C}$) : combinaison linéaire, matrices élémentaires, produit matriciel (bilinéarité, associativité), combinaison linéaire de colonnes $AX$ et symbole de Kronecker $\\delta_{i,j}$.",
              "Transposée (${}^t A$ ou $A^T$) et opérations sur la transposition ; opérations élémentaires sur les lignes et colonnes interprétées comme produits par des matrices élémentaires.",
              "Anneau $\\mathcal{M}_n(\\mathbb{K})$ : matrice identité $I_n$, matrices scalaires, non-commutativité ($n \\ge 2$), diviseurs de zéro, matrices nilpotentes, diagonales, triangulaires, symétriques ($\\mathcal{S}_n(\\mathbb{K})$) et antisymétriques ($\\mathcal{A}_n(\\mathbb{K})$), binôme de Newton.",
              "Matrices inversibles, groupe linéaire $GL_n(\\mathbb{K})$, inversibilité et inverse des matrices diagonales et triangulaires, calcul de l'inverse par opérations élémentaires."
            ],
            "capacites": [
              "Calculer des puissances de matrices (matrices nilpotentes, binôme de Newton lorsque deux matrices commutent).",
              "Inverser une matrice carrée par opérations élémentaires sur les lignes."
            ]
          },
          {
            "titre": "Systèmes d'équations linéaires",
            "contenus": [
              "Système linéaire de $n$ équations à $p$ inconnues ($AX = B$, matrice augmentée $T$), système homogène $AX = 0$ et stabilité par combinaisons linéaires.",
              "Système compatible, condition de compatibilité ($B$ combinaison linéaire des colonnes de $A$) et description des solutions sous la forme $X_0 + Y$.",
              "Opérations élémentaires ($L_i \\leftrightarrow L_j$, $L_i \\leftarrow \\alpha L_i$, $L_i \\leftarrow L_i + \\lambda L_j$), algorithme du pivot de Gauss vers un système échelonné, résolution de $AX = Y$ pour inverser une matrice et applications géométriques."
            ],
            "capacites": [
              "Résoudre un système linéaire général par mise sous forme échelonnée au moyen du pivot de Gauss.",
              "Comprendre sur un exemple l'instabilité numérique due aux erreurs d'arrondi et utiliser l'outil informatique pour $n > 3$ ou $p > 3$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-polynomes-fractions-rationnelles",
        "period": "Première période",
        "titre": "Polynômes et fractions rationnelles",
        "cat": "algebre",
        "keywords": [
          "polynomes",
          "division euclidienne",
          "racines",
          "multiplicite",
          "alembert gauss",
          "lagrange",
          "fractions rationnelles",
          "elements simples",
          "horner",
          "viete"
        ],
        "resume": "Développer l'arithmétique de $\\mathbb{K}[X]$ ($\\mathbb{K}=\\mathbb{R}$ ou $\\mathbb{C}$) sur le modèle de $\\mathbb{Z}$, étudier les racines et la factorisation des polynômes et maîtriser la décomposition en éléments simples des fractions rationnelles.",
        "horsProgramme": [
          "Démonstration du théorème de d'Alembert-Gauss",
          "Démonstration du théorème d'existence et d'unicité de la décomposition en éléments simples",
          "Division selon les puissances croissantes",
          "Connaissances spécifiques sur le calcul général des fonctions symétriques des racines",
          "Construction exigible du corps $\\mathbb{K}(X)$"
        ],
        "parties": [
          {
            "titre": "Anneau $\\mathbb{K}[X]$ et arithmétique des polynômes",
            "contenus": [
              "Anneau intègre $\\mathbb{K}[X]$, degré ($\\deg(0)=-\\infty$), coefficient dominant, polynôme unitaire, sous-espace $\\mathbb{K}_n[X]$, opérations sur les degrés et composition.",
              "Divisibilité dans $\\mathbb{K}[X]$, division euclidienne, PGCD $P \\wedge Q$, PPCM $P \\vee Q$, algorithme d'Euclide et relation de Bézout.",
              "Polynômes premiers entre eux (dans leur ensemble ou deux à deux), théorème de Bézout et lemmes d'Euclide et de Gauss."
            ],
            "capacites": [
              "Effectuer des divisions euclidiennes et appliquer l'algorithme d'Euclide pour calculer un PGCD et une relation de Bézout."
            ]
          },
          {
            "titre": "Racines, dérivation, factorisation et interpolation",
            "contenus": [
              "Fonction polynomiale associée, algorithme de Horner, détermination d'un polynôme par sa fonction polynomiale, racines et multiplicité, polynôme scindé et relations de Viète.",
              "Polynômes irréductibles de $\\mathbb{C}[X]$ et $\\mathbb{R}[X]$, théorème de d'Alembert-Gauss et décomposition en facteurs irréductibles dans $\\mathbb{C}[X]$ et $\\mathbb{R}[X]$ (factorisation de $X^n - 1$).",
              "Dérivée formelle, formule de Leibniz, formule de Taylor polynomiale, caractérisation de la multiplicité d'une racine par les dérivées successives et théorème d'interpolation de Lagrange."
            ],
            "capacites": [
              "Caractériser la divisibilité dans $\\mathbb{C}[X]$ par les racines et multiplicités et factoriser des polynômes dans $\\mathbb{C}[X]$ et $\\mathbb{R}[X]$.",
              "Déterminer le polynôme interpolateur de Lagrange et décrire tous les polynômes prenant des valeurs imposées en $n$ points."
            ]
          },
          {
            "titre": "Fractions rationnelles et décomposition en éléments simples",
            "contenus": [
              "Corps $\\mathbb{K}(X)$, forme irréductible, fonction rationnelle, degré, partie entière, zéros, pôles et multiplicités.",
              "Existence et unicité de la décomposition en éléments simples sur $\\mathbb{C}$ et sur $\\mathbb{R}$, coefficient associé à un pôle simple et décomposition de $P'/P$."
            ],
            "capacites": [
              "Décomposer en éléments simples une fraction rationnelle simple sur $\\mathbb{C}$ et sur $\\mathbb{R}$.",
              "Appliquer la décomposition en éléments simples au calcul de primitives, de dérivées $n$-ièmes et de sommes."
            ]
          }
        ]
      },
      {
        "id": "mpsi-developpements-limites",
        "period": "Seconde période",
        "titre": "Développements limités, calcul asymptotique",
        "cat": "analyse",
        "keywords": [
          "developpements limites",
          "taylor young",
          "equivalents",
          "negligeabilite",
          "domination",
          "stirling",
          "calcul asymptotique",
          "asymptotes"
        ],
        "resume": "Maîtriser les relations de comparaison pour les suites et les fonctions, le calcul des développements limités via Taylor-Young et les opérations usuelles, ainsi que leurs applications au calcul asymptotique.",
        "horsProgramme": [
          "Division selon les puissances croissantes",
          "Notion générale d'échelle de comparaison",
          "Exigibilité de la démonstration de la formule de Stirling"
        ],
        "parties": [
          {
            "titre": "Relations de comparaison (suites et fonctions)",
            "contenus": [
              "Domination $O$, négligeabilité $o$ et équivalence $\\sim$ pour les suites puis pour les fonctions ; lien $u_n \\sim v_n \\iff u_n - v_n = o(v_n)$.",
              "Traduction en termes de $o$ des croissances comparées de $\\ln^\\beta(n), n^\\alpha, e^{\\gamma n}$ et de $\\ln^\\beta(x), x^\\alpha, e^{\\gamma x}$ en $+\\infty$ et $0$.",
              "Règles de manipulation, opérations algébriques sur les équivalents, obtention d'un équivalent par encadrement et propriétés conservées par équivalence (signe, limite)."
            ],
            "capacites": [
              "Calculer des limites et trouver des équivalents de suites et de fonctions avec rigueur (attention aux sommes d'équivalents)."
            ]
          },
          {
            "titre": "Développements limités et formule de Taylor-Young",
            "contenus": [
              "Définition d'un DL en un point (et translation en $0$ via $h \\mapsto f(a+h)$), unicité, règle de troncature, parité et imparité, forme normalisée $h^p(a_0 + \\dots + a_n h^n + o(h^n))$.",
              "Opérations sur les DL : combinaison linéaire, produit, quotient (via forme normalisée), composition sur des exemples simples et primitivation d'un DL.",
              "Formule de Taylor-Young pour une fonction de classe $\\mathcal{C}^n$ et DL usuels en $0$ à tout ordre ($\\exp, \\sin, \\cos, \\sinh, \\cosh, \\ln(1+x), \\frac{1}{1+x}, (1+x)^\\alpha$) et à l'ordre $3$ ($\\tan, \\arctan$)."
            ],
            "capacites": [
              "Prévoir l'ordre nécessaire d'un développement limité à l'aide de la forme normalisée.",
              "Connaître et combiner les développements limités usuels."
            ]
          },
          {
            "titre": "Applications et développements asymptotiques",
            "contenus": [
              "Étude locale d'une fonction et allure d'une courbe : équivalents, limites, position relative par rapport à la tangente, asymptotes et conditions nécessaire et suffisante à l'ordre $2$ pour un extremum local.",
              "Exemples simples de développements asymptotiques (fonctions réciproques, équations à paramètre, suites récurrentes, suites d'intégrales).",
              "Formule de Stirling et son écriture comme développement asymptotique de $\\ln(n!)$."
            ],
            "capacites": [
              "Déterminer des asymptotes et étudier la position relative d'une courbe et de sa tangente ou asymptote.",
              "Obtenir les premiers termes d'un développement asymptotique discret ou continu."
            ]
          }
        ]
      },
      {
        "id": "mpsi-espaces-vectoriels",
        "period": "Seconde période",
        "titre": "Espaces vectoriels",
        "cat": "algebre",
        "keywords": [
          "espaces vectoriels",
          "sous espace vectoriel",
          "vect",
          "famille libre",
          "generatrice",
          "base",
          "dimension",
          "somme directe",
          "grassmann",
          "base incomplete"
        ],
        "resume": "Introduire les espaces vectoriels sur $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$, les familles libres, génératrices et bases, et étudier la dimension finie (théorèmes de la base extraite, de la base incomplète et formule de Grassmann).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur les espaces vectoriels",
            "contenus": [
              "Structure de $\\mathbb{K}$-espace vectoriel, produit fini d'espaces vectoriels, exemples usuels ($\\mathbb{K}^n, \\mathbb{K}[X], E^A, \\mathbb{K}^A, \\mathbb{K}^{\\mathbb{N}}$) et combinaisons linéaires (famille à support fini).",
              "Sous-espaces vectoriels, intersection, sous-espace engendré $\\operatorname{Vect}(X)$ et solutions d'un système linéaire homogène.",
              "Familles génératrices, libres, liées, bases, coordonnées, bases canoniques et polynômes de degrés échelonnés.",
              "Somme $F+G$, somme directe $F \\oplus G$ (caractérisation par l'unicité et l'intersection) et sous-espaces supplémentaires."
            ],
            "capacites": [
              "Représenter géométriquement droites, plans et sous-espaces supplémentaires en dimension $2$ et $3$.",
              "Vérifier qu'une famille est libre, génératrice ou une base."
            ]
          },
          {
            "titre": "Espaces vectoriels de dimension finie",
            "contenus": [
              "Espaces de dimension finie, théorème de la base extraite et théorème de la base incomplète.",
              "Invariance du cardinal des bases, dimension de $\\mathbb{K}^n$, $\\mathbb{K}_n[X]$, $\\mathcal{M}_{n,p}(\\mathbb{K})$, d'un produit fini et d'espaces de solutions d'équations différentielles ou de récurrences linéaires homogènes.",
              "Caractérisation des bases en dimension $n$ (famille libre ou génératrice de $n$ vecteurs) et rang d'une famille finie de vecteurs.",
              "Dimension d'un sous-espace (cas d'égalité), existence et dimension commune des supplémentaires, formule de Grassmann et base adaptée à un sous-espace ou à une somme directe."
            ],
            "capacites": [
              "Utiliser l'algorithme du pivot de Gauss pour extraire une base d'une famille génératrice et compléter une famille libre en une base.",
              "Calculer des dimensions via la paramétrisation, des équations linéaires ou la formule de Grassmann."
            ]
          }
        ]
      },
      {
        "id": "mpsi-applications-lineaires",
        "period": "Seconde période",
        "titre": "Applications linéaires",
        "cat": "algebre",
        "keywords": [
          "applications lineaires",
          "noyau",
          "image",
          "isomorphisme",
          "endomorphisme",
          "projecteur",
          "symetrie",
          "theoreme du rang",
          "forme lineaire",
          "hyperplan"
        ],
        "resume": "Étudier les applications linéaires, les projecteurs et symétries, les conséquences de la dimension finie (théorème du rang, classification à isomorphisme près) ainsi que les formes linéaires et hyperplans.",
        "horsProgramme": [
          "Étude de la dualité"
        ],
        "parties": [
          {
            "titre": "Généralités sur les applications linéaires",
            "contenus": [
              "Espace vectoriel $\\mathcal{L}(E, F)$, composition (bilinéarité), isomorphismes et réciproque.",
              "Image directe et réciproque d'un sous-espace, image $\\operatorname{Im} u$, noyau $\\operatorname{Ker} u$ et caractérisation de l'injectivité et de la surjectivité.",
              "Anneau $(\\mathcal{L}(E), +, \\circ)$, automorphismes et groupe linéaire $GL(E)$, homothéties, projecteurs ($p^2 = p$) et symétries ($s^2 = \\operatorname{id}_E$)."
            ],
            "capacites": [
              "Déterminer le noyau et l'image d'une application linéaire et reconnaître géométriquement projections et symétries.",
              "Caractériser projecteurs et symétries à l'aide de la composition et des sous-espaces associés."
            ]
          },
          {
            "titre": "Applications linéaires et dimension finie",
            "contenus": [
              "Rang d'une application linéaire $\\operatorname{rg}(u)$, inégalité $\\operatorname{rg}(v \\circ u) \\le \\min(\\operatorname{rg}(u), \\operatorname{rg}(v))$ et invariance par isomorphisme.",
              "Détermination d'une application linéaire sur une base ou sur des sous-espaces supplémentaires ; classification des espaces par la dimension et $\\dim \\mathcal{L}(E, F) = \\dim E \\times \\dim F$.",
              "Équivalence injectivité / surjectivité / bijectivité entre espaces de même dimension finie et inversibilité à gauche / droite en dimension finie.",
              "Forme géométrique du théorème du rang et formule $\\dim E = \\dim \\operatorname{Ker} u + \\operatorname{rg}(u)$."
            ],
            "capacites": [
              "Maîtriser le théorème du rang sous ses formes géométrique et dimensionnelle.",
              "Construire une application linéaire en prescrivant les images d'une base ou ses restrictions à deux supplémentaires."
            ]
          },
          {
            "titre": "Notions sur les formes linéaires et les hyperplans",
            "contenus": [
              "Forme linéaire et formes coordonnées relativement à une base ; hyperplan (noyau d'une forme linéaire non nulle).",
              "Équations d'un hyperplan en dimension finie (dimension $n-1$), caractérisation par $E = H \\oplus D$ pour toute droite $D \\not\\subset H$ et comparaison de deux équations d'un même hyperplan.",
              "Intersection de $m$ hyperplans (dimension au moins $n-m$) et description réciproque de tout sous-espace de dimension $n-m$."
            ],
            "capacites": [
              "Passer de la représentation paramétrique d'un sous-espace vectoriel à un système d'équations linéaires et réciproquement."
            ]
          }
        ]
      },
      {
        "id": "mpsi-sous-espaces-affines",
        "period": "Seconde période",
        "titre": "Sous-espaces affines d'un espace vectoriel",
        "cat": "geometrie",
        "keywords": [
          "affine",
          "sous espace affine",
          "direction",
          "translation",
          "barycentre",
          "repere affine",
          "hyperplan affine",
          "equations lineaires"
        ],
        "resume": "Présenter les notions de géométrie affine en dimension finie pour unifier la description géométrique des ensembles de solutions d'équations linéaires $u(x)=a$.",
        "horsProgramme": [
          "Notion d'application affine",
          "Étude en dimension infinie"
        ],
        "parties": [
          {
            "titre": "Structure affine, sous-espaces affines et barycentres",
            "contenus": [
              "Présentation informelle des points, vecteurs et translations ($B = A + \\vec{u} \\iff \\overrightarrow{AB} = \\vec{u}$) en dimension finie.",
              "Sous-espace affine, direction, hyperplan affine et intersection de sous-espaces affines (cas particuliers de $\\mathbb{R}^2$ et $\\mathbb{R}^3$).",
              "Barycentres, famille affinement indépendante de points, repère affine et coordonnées."
            ],
            "capacites": [
              "Visualiser les sous-espaces affines en dimensions $1, 2, 3$ et déterminer leur direction et leurs intersections."
            ]
          },
          {
            "titre": "Équations linéaires $u(x) = a$",
            "contenus": [
              "Structure de l'ensemble des solutions de $u(x) = a$ ($u \\in \\mathcal{L}(E, F)$) : vide ou sous-espace affine dirigé par $\\operatorname{Ker} u$.",
              "Unification des situations antérieures : systèmes linéaires, équations différentielles linéaires, suites arithmético-géométriques et polynômes interpolateurs."
            ],
            "capacites": [
              "Modéliser un problème affine sous la forme $u(x) = a$ et décrire ses solutions via une solution particulière et $\\operatorname{Ker} u$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-matrices",
        "period": "Seconde période",
        "titre": "Matrices",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "matrice passage",
          "changement de base",
          "rang",
          "matrices equivalentes",
          "matrices semblables",
          "trace",
          "cramer",
          "extraction"
        ],
        "resume": "Établir les liens entre applications linéaires et matrices, étudier l'effet des changements de bases, caractériser le rang par l'équivalence matricielle et introduire la similitude et la trace.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Matrice d'une application linéaire dans des bases",
            "contenus": [
              "Matrice d'une famille de vecteurs, d'une application linéaire $\\operatorname{Mat}_{e,f}(u)$ et d'un endomorphisme $\\operatorname{Mat}_e(v)$.",
              "Isomorphisme d'espaces vectoriels $\\mathcal{L}(E, F) \\simeq \\mathcal{M}_{n,p}(\\mathbb{K})$ et d'anneaux $\\mathcal{L}(E) \\simeq \\mathcal{M}_n(\\mathbb{K})$.",
              "Coordonnées de l'image d'un vecteur, matrice d'une composée et correspondance entre matrices inversibles et isomorphismes."
            ],
            "capacites": [
              "Passer fluidement du cadre géométrique (applications linéaires) au cadre matriciel et réciproquement."
            ]
          },
          {
            "titre": "Application linéaire canoniquement associée à une matrice",
            "contenus": [
              "Noyau, image et rang d'une matrice ; caractérisations d'une matrice carrée inversible (noyau nul, colonnes génératrices, rang $n$, inversibilité à gauche ou à droite).",
              "Condition d'inversibilité et inverse d'une matrice triangulaire.",
              "Retour sur les systèmes linéaires : espace des solutions homogènes, compatibilité ($B \\in \\operatorname{Im} A$) et systèmes de Cramer."
            ],
            "capacites": [
              "Identifier le noyau (via les lignes) et l'image (via les colonnes) d'une matrice et caractériser les systèmes de Cramer."
            ]
          },
          {
            "titre": "Changements de bases, équivalence et similitude",
            "contenus": [
              "Matrice de passage $P_e^{e'}$, inversibilité et formules de changement de base pour les coordonnées, les applications linéaires ($B = Q^{-1}AP$) et les endomorphismes ($B = P^{-1}AP$).",
              "Matrices équivalentes, forme réduite $J_r$, classification des matrices équivalentes par le rang, invariance du rang par transposition et opérations élémentaires, caractérisation par les matrices carrées extraites.",
              "Matrices semblables, interprétation géométrique, recherche de matrices simples semblables ou équivalentes, trace d'une matrice carrée et d'un endomorphisme ($\\operatorname{Tr}(AB)=\\operatorname{Tr}(BA)$, trace d'un projecteur)."
            ],
            "capacites": [
              "Calculer le rang d'une matrice ou d'une application linéaire par opérations élémentaires.",
              "Utiliser la trace et les formules de changement de base pour réduire ou comparer des endomorphismes et matrices."
            ]
          }
        ]
      },
      {
        "id": "mpsi-groupe-symetrique-determinants",
        "period": "Seconde période",
        "titre": "Groupe symétrique et déterminants",
        "cat": "algebre",
        "keywords": [
          "groupe symetrique",
          "permutations",
          "cycles",
          "transpositions",
          "signature",
          "determinant",
          "laplace",
          "comatrice",
          "vandermonde"
        ],
        "resume": "Étudier le groupe symétrique $\\mathfrak{S}_n$ (cycles, transpositions, signature) puis construire la théorie des déterminants (familles de vecteurs, endomorphismes, matrices) et les méthodes de calcul.",
        "horsProgramme": [
          "Exigibilité des démonstrations de l'unicité de la décomposition en cycles disjoints, de l'existence du morphisme signature et de l'existence de $\\det_e$"
        ],
        "parties": [
          {
            "titre": "Groupe symétrique",
            "contenus": [
              "Groupe des permutations $\\mathfrak{S}_n$, cycles et transpositions.",
              "Décomposition en produit de cycles à supports disjoints (commutativité, existence et unicité admise) et décomposition en produit de transpositions.",
              "Signature d'une permutation et d'un cycle (unique morphisme de $\\mathfrak{S}_n$ sur $\\{-1, 1\\}$ valant $-1$ sur les transpositions)."
            ],
            "capacites": [
              "Décomposer pratiquement une permutation en produit de cycles à supports disjoints et en déduire sa signature."
            ]
          },
          {
            "titre": "Déterminants",
            "contenus": [
              "Formes $n$-linéaires alternées sur $E$ (antisymétrie, nullité sur une famille liée) ; déterminant d'une famille de vecteurs dans une base $\\det_e$ (aire/volume orienté en dimensions $2$ et $3$, formule de changement de base, caractérisation des bases, orientation, formule de Leibniz).",
              "Déterminant d'un endomorphisme, multiplicativité et caractérisation des automorphismes.",
              "Déterminant d'une matrice carrée ($n$-linéarité alternée par rapport aux lignes et aux colonnes, $\\det(AB)$, $\\det(\\lambda A)=\\lambda^n\\det(A)$, $\\det({}^t A)=\\det(A)$, caractérisation de l'inversibilité).",
              "Calculs : opérations élémentaires, cofacteurs et développement de Laplace, matrices triangulaires, déterminant de Vandermonde (lien avec Lagrange), comatrice $\\operatorname{Com}(A)$ et formule de l'inverse."
            ],
            "capacites": [
              "Calculer efficacement un déterminant en combinant opérations élémentaires et développement de Laplace.",
              "Utiliser le déterminant pour tester la liberté d'une famille, l'inversibilité d'une matrice ou exprimer son inverse via la comatrice."
            ]
          }
        ]
      },
      {
        "id": "mpsi-espaces-prehilbertiens",
        "period": "Seconde période",
        "titre": "Espaces préhilbertiens réels",
        "cat": "geometrie",
        "keywords": [
          "prehilbertien",
          "euclidien",
          "produit scalaire",
          "cauchy schwarz",
          "gram schmidt",
          "orthogonalite",
          "projection orthogonale",
          "bessel",
          "produit vectoriel",
          "geometrie euclidienne"
        ],
        "resume": "Généraliser le produit scalaire aux espaces vectoriels réels quelconques, étudier l'orthogonalité, l'algorithme de Gram-Schmidt et la projection orthogonale en lien avec la géométrie euclidienne du plan et de l'espace.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Produit scalaire, norme associée",
            "contenus": [
              "Produit scalaire sur un $\\mathbb{R}$-espace vectoriel, espaces préhilbertiens et euclidiens.",
              "Exemples : produits scalaires canoniques sur $\\mathbb{R}^n$ et $\\mathcal{M}_{n,p}(\\mathbb{R})$ ($\\operatorname{Tr}({}^t AB)$), et produits scalaires intégraux sur $\\mathcal{C}([a,b],\\mathbb{R})$, $\\mathbb{R}[X]$ et $\\mathcal{C}_{2\\pi}(\\mathbb{R},\\mathbb{R})$.",
              "Norme associée, distance, inégalité de Cauchy-Schwarz et inégalité triangulaire (avec cas d'égalité), identités de polarisation et du parallélogramme."
            ],
            "capacites": [
              "Appliquer l'inégalité de Cauchy-Schwarz aux produits scalaires finis et intégraux.",
              "Maîtriser les identités reliant norme et produit scalaire."
            ]
          },
          {
            "titre": "Orthogonalité ; base orthogonale, orthonormale",
            "contenus": [
              "Vecteurs et sous-espaces orthogonaux, orthogonal $X^\\perp$, liberté de toute famille orthogonale de vecteurs non nuls et théorème de Pythagore.",
              "Algorithme d'orthonormalisation de Gram-Schmidt, existence de bases orthonormales en dimension finie (théorème de la base orthonormale incomplète) et expression des coordonnées, du produit scalaire et de la norme.",
              "En dimension $n$ orientée : déterminant dans une BON directe, produit mixte et produit vectoriel de $n-1$ vecteurs ; en dimension $3$, produit vectoriel $u \\wedge v$ et coordonnées."
            ],
            "capacites": [
              "Orthonormaliser une famille libre par l'algorithme de Gram-Schmidt (vecteurs de $\\mathbb{R}^n$ ou polynômes orthogonaux).",
              "Calculer produits mixtes et produits vectoriels dans un espace euclidien orienté de dimension $3$."
            ]
          },
          {
            "titre": "Projection orthogonale sur un sous-espace vectoriel de dimension finie",
            "contenus": [
              "Supplémentaire orthogonal $F^\\perp$ (dimension en dimension finie, vecteur normal à un hyperplan).",
              "Projection orthogonale $p_F$ sur un sous-espace $F$ de dimension finie : expression dans une BON de $F$ ou par résolution d'un système linéaire.",
              "Distance $d(x, F)$ caractérisée par $\\|x - p_F(x)\\| = \\min_{y \\in F} \\|x - y\\|$, cas d'un hyperplan $\\operatorname{Vect}(u)^\\perp$ et inégalité de Bessel $\\|p_F(x)\\| \\le \\|x\\|$."
            ],
            "capacites": [
              "Déterminer le projeté orthogonal sur $F$ avec ou sans base orthonormale de $F$.",
              "Résoudre des problèmes de minimisation de distance à un sous-espace vectoriel."
            ]
          },
          {
            "titre": "Un peu de géométrie affine euclidienne",
            "contenus": [
              "Vecteur normal à un hyperplan affine d'un espace euclidien et orientation d'un hyperplan par un vecteur normal.",
              "Équations d'un hyperplan affine dans un repère orthonormal et lignes de niveau de $M \\mapsto \\overrightarrow{AM}\\cdot \\vec{n}$.",
              "Distance d'un point $M$ à un hyperplan affine dirigé par un vecteur normal unitaire $\\vec{n}$ ($|\\overrightarrow{AM}\\cdot \\vec{n}|$), cas particuliers du plan et de l'espace."
            ],
            "capacites": [
              "Calculer des distances entre points, droites et plans dans $\\mathbb{R}^2$ et $\\mathbb{R}^3$."
            ]
          }
        ]
      },
      {
        "id": "mpsi-integration-segment",
        "period": "Seconde période",
        "titre": "Intégration des fonctions continues par morceaux sur un segment",
        "cat": "analyse",
        "keywords": [
          "integration",
          "segment",
          "fonctions en escalier",
          "continues par morceaux",
          "sommes de riemann",
          "taylor lagrange",
          "taylor reste integral",
          "trapezes",
          "wallis"
        ],
        "resume": "Construire rigoureusement l'intégrale des fonctions continues par morceaux sur un segment via l'approximation par des fonctions en escalier (et l'axiome de la borne supérieure), puis approfondir les théorèmes et méthodes de calcul.",
        "horsProgramme": [
          "Notion de continuité uniforme"
        ],
        "parties": [
          {
            "titre": "Fonctions en escalier et fonctions continues par morceaux sur un segment",
            "contenus": [
              "Subdivision d'un segment, pas, espaces $\\mathcal{E}([a,b],\\mathbb{K})$, $\\mathcal{CM}([a,b],\\mathbb{K})$ et $\\mathcal{CM}^1([a,b],\\mathbb{K})$ (stabilité par combinaisons linéaires, produit et module).",
              "Théorème d'approximation uniforme d'une fonction continue par morceaux sur $[a,b]$ par une fonction en escalier (établi grâce à l'axiome de la borne supérieure)."
            ],
            "capacites": [
              "Comprendre l'encadrement à $\\varepsilon$ près d'une fonction réelle continue par morceaux par deux fonctions en escalier."
            ]
          },
          {
            "titre": "Intégrale d'une fonction continue par morceaux sur un segment",
            "contenus": [
              "Intégrale d'une fonction en escalier puis définition de l'intégrale d'une fonction $f \\in \\mathcal{CM}([a,b],\\mathbb{K})$ par passage à la limite.",
              "Propriétés : linéarité, additivité, positivité, valeur moyenne, inégalité triangulaire, nullité d'une fonction continue de signe constant d'intégrale nulle, relation de Chasles et cas $b \\le a$.",
              "Sommes de Riemann et convergence vers $\\int_a^b f(t)\\,dt$ (démonstration dans le cas $\\mathcal{C}^1$ ou lipschitzien)."
            ],
            "capacites": [
              "Calculer la limite de sommes en les reconnaissant comme des sommes de Riemann.",
              "Appliquer les propriétés de positivité, d'inégalité triangulaire et la relation de Chasles."
            ]
          },
          {
            "titre": "Intégrale fonction de sa borne supérieure et applications",
            "contenus": [
              "Dérivation de $x \\mapsto \\int_a^x f(t)\\,dt$ pour $f$ continue (et continuité lipschitzienne / dérivabilité aux points de continuité pour $f$ continue par morceaux), théorème fondamental du calcul intégral.",
              "Fonctions continues par morceaux sur un intervalle quelconque et définition de leurs primitives.",
              "Inégalité des accroissements finis pour les fonctions continues et $\\mathcal{C}^1$ par morceaux, intégration par parties, formule de Taylor avec reste intégral et inégalité de Taylor-Lagrange.",
              "Changement de variable, intégrales de fonctions paires, impaires ou périodiques, primitivation des fractions rationnelles, polynômes trigonométriques, paramétrage rationnel de $\\mathbb{U} \\setminus \\{-1\\}$ et intégrales de Wallis."
            ],
            "capacites": [
              "Distinguer formule de Taylor-Young (locale) et formules de Taylor globales (reste intégral, Taylor-Lagrange).",
              "Calculer des intégrales et primitives usuelles (fractions rationnelles, fractions trigonométriques, Wallis)."
            ]
          },
          {
            "titre": "Calcul approché d'intégrales",
            "contenus": [
              "Intégration numérique : étude et comparaison des méthodes des rectangles et des trapèzes.",
              "Algorithme de la méthode des trapèzes avec subdivisions dichotomiques et estimation admise de l'erreur en $O(1/n^2)$ pour une fonction $\\mathcal{C}^1$."
            ],
            "capacites": [
              "Programmer en Python la méthode des trapèzes en exploitant les subdivisions dichotomiques."
            ]
          }
        ]
      },
      {
        "id": "mpsi-integration-intervalle",
        "period": "Seconde période",
        "titre": "Intégration des fonctions continues par morceaux sur un intervalle",
        "cat": "analyse",
        "keywords": [
          "integrales generalisees",
          "integrales impropres",
          "integrabilite",
          "convergence absolue",
          "riemann",
          "comparaison",
          "changement de variable",
          "L1"
        ],
        "resume": "Définir la convergence d'intégrales généralisées et l'intégrabilité ($L^1$) des fonctions continues par morceaux sur un intervalle quelconque, en privilégiant les théorèmes de comparaison aux bornes.",
        "horsProgramme": [
          "Étude spécifique des intégrales semi-convergentes comme objectif du programme"
        ],
        "parties": [
          {
            "titre": "Intégrales généralisées sur $[a, +\\infty[$",
            "contenus": [
              "Définition de la convergence d'une intégrale impropre sur $[a, +\\infty[$ et dérivation de $x \\mapsto \\int_x^{+\\infty} f$ si $f$ est continue.",
              "Caractérisation pour $f \\ge 0$ (majoration de $x \\mapsto \\int_a^x f$), théorème de comparaison ($0 \\le f \\le g$, $O$, $o$).",
              "Intégrales de référence sur $[1,+\\infty[$ et $[0,+\\infty[$ : intégrales de Riemann $\\int_1^{+\\infty} t^{-\\alpha}\\,dt$ et exponentielles $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt$."
            ],
            "capacites": [
              "Déterminer la nature d'une intégrale d'une fonction positive sur $[a,+\\infty[$ par comparaison aux fonctions de référence."
            ]
          },
          {
            "titre": "Intégrabilité sur $[a, +\\infty[$",
            "contenus": [
              "Définition de l'intégrabilité sur $[a, +\\infty[$ (convergence absolue $\\int_a^{+\\infty} |f| < +\\infty$) et implication vers la convergence.",
              "Théorèmes de comparaison pour l'intégrabilité ($f = O(g)$, $f = o(g)$, $|f| \\sim |g|$)."
            ],
            "capacites": [
              "Justifier l'intégrabilité d'une fonction en $+\\infty$ à l'aide de dominations ou d'équivalents."
            ]
          },
          {
            "titre": "Intégrales généralisées sur un intervalle quelconque",
            "contenus": [
              "Convergence en une borne $a$ ou $b$ d'un intervalle semi-ouvert ou ouvert, linéarité, positivité et relation de Chasles.",
              "Intégration par parties sur un intervalle quelconque (existence de deux des trois termes).",
              "Formule de changement de variable par une bijection $\\varphi$ de classe $\\mathcal{C}^1$ entre intervalles."
            ],
            "capacites": [
              "Utiliser l'IPP et les changements de variable usuels pour étudier la nature ou calculer la valeur d'une intégrale généralisée."
            ]
          },
          {
            "titre": "Intégrales absolument convergentes et fonctions intégrables",
            "contenus": [
              "Espace vectoriel $L^1(I, \\mathbb{K})$ des fonctions intégrables sur $I$, inégalité triangulaire et propriété des fonctions continues positives intégrables d'intégrale nulle.",
              "Adaptation des théorèmes de comparaison en une borne quelconque et intégrales de référence sur $]0, 1]$ ($t \\mapsto t^\\alpha$, $|\\ln t|$) et sur $]a, b]$ / $[a, b[$ ($\\frac{1}{(x-a)^\\alpha}$)."
            ],
            "capacites": [
              "Étudier l'intégrabilité d'une fonction en chaque borne de son intervalle de définition par translation ou comparaison."
            ]
          },
          {
            "titre": "Intégration des relations de comparaison",
            "contenus": [
              "Intégration des relations de comparaison ($O$, $o$, $\\sim$) pour les intégrales partielles ou les restes (avec une fonction de référence réelle de signe constant)."
            ],
            "capacites": [
              "Obtenir un équivalent d'une intégrale partielle divergente ou d'un reste d'intégrale convergente."
            ]
          }
        ]
      },
      {
        "id": "mpsi-series-numeriques",
        "period": "Seconde période",
        "titre": "Séries numériques",
        "cat": "analyse",
        "keywords": [
          "series",
          "convergence",
          "series geometriques",
          "riemann",
          "dalembert",
          "leibniz",
          "convergence absolue",
          "comparaison serie integrale",
          "developpement decimal",
          "sommation par parties"
        ],
        "resume": "Prolonger l'étude des suites par les séries numériques à termes réels ou complexes, en mettant l'accent sur les séries à termes positifs, la convergence absolue, la comparaison série-intégrale et les développements décimaux.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Convergence et divergence",
            "contenus": [
              "Sommes partielles, convergence, divergence, somme $\\sum_{k=0}^{+\\infty} u_k$ et restes d'une série convergente.",
              "Condition nécessaire $u_n \\to 0$ (divergence grossière), espace vectoriel des séries convergentes et linéarité de la somme.",
              "Séries géométriques ($|z| < 1$) et lien suite-série via les séries télescopiques."
            ],
            "capacites": [
              "Identifier une divergence grossière, sommer des séries géométriques ou télescopiques et passer d'une suite à une série."
            ]
          },
          {
            "titre": "Cas des séries à termes positifs",
            "contenus": [
              "Caractérisation de la convergence par majoration des sommes partielles et invariance par permutation pour une série convergente à termes positifs.",
              "Critères de comparaison : comparaison terme à terme, comparaison logarithmique, règle de d'Alembert, domination $O$, négligeabilité $o$ et équivalence $\\sim$.",
              "Séries de Riemann et comparaison série-intégrale pour une fonction positive, continue par morceaux et décroissante sur $[0,+\\infty[$ (encadrement des sommes partielles et des restes)."
            ],
            "capacites": [
              "Utiliser la comparaison série-intégrale pour déterminer la nature d'une série et estimer ses sommes partielles ou ses restes."
            ]
          },
          {
            "titre": "Séries à termes quelconques",
            "contenus": [
              "Séries alternées et critère spécial de Leibniz (signe et majoration du reste).",
              "Convergence absolue (implique la convergence, réciproque fausse), inégalité triangulaire, série exponentielle $e^z = \\sum_{n=0}^{+\\infty} \\frac{z^n}{n!}$, invariance de la somme par permutation (admis) et comparaison avec $u_n = O(v_n)$.",
              "Sommation des relations de comparaison, formule de sommation par parties (transformation d'Abel), développement décimal propre d'un réel et valeurs approchées de la somme d'une série."
            ],
            "capacites": [
              "Établir la convergence par convergence absolue, critère de Leibniz ou sommation par parties.",
              "Encadrer le reste d'une série convergente pour obtenir une valeur approchée de sa somme."
            ]
          }
        ]
      },
      {
        "id": "mpsi-fonctions-deux-variables",
        "period": "Seconde période",
        "titre": "Fonctions de deux variables",
        "cat": "analyse",
        "keywords": [
          "arcs parametres",
          "fonctions vectorielles",
          "derivees partielles",
          "gradient",
          "regle de la chaine",
          "chain rule",
          "plan tangent",
          "extremums",
          "point critique",
          "ouverts"
        ],
        "resume": "Familiariser les élèves de manière pratique avec les fonctions à valeurs dans $\\mathbb{R}^2$, les arcs paramétrés plans et le calcul différentiel de classe $\\mathcal{C}^1$ sur les fonctions de deux variables (dérivées partielles, gradient, règle de la chaîne).",
        "horsProgramme": [
          "Notion de fonction différentiable",
          "Développements théoriques supplémentaires sur la continuité des fonctions de deux variables",
          "Pratique systématique du tracé complet d'arcs paramétrés"
        ],
        "parties": [
          {
            "titre": "Fonctions d'une variable réelle à valeurs dans $\\mathbb{R}^2$",
            "contenus": [
              "Dérivabilité (à droite, à gauche, sur un intervalle), caractérisation par les fonctions coordonnées, interprétation cinématique (vitesse, accélération).",
              "Dérivation d'une combinaison linéaire, de $L \\circ f$ ($L$ endomorphisme), de $B(f,g)$ ($B$ bilinéaire, cas du produit scalaire et de $\\|f\\|^2$) et de $f \\circ \\varphi$.",
              "Fonctions $n$ fois dérivables et de classe $\\mathcal{C}^n$, formule de Leibniz pour $B(f,g)$, composition $\\mathcal{C}^k$, développements limités et formule de Taylor-Young."
            ],
            "capacites": [
              "Dériver des expressions vectorielles (norme, produit scalaire, composée) et écrire la formule de Taylor-Young dans $\\mathbb{R}^2$."
            ]
          },
          {
            "titre": "Notions sur les arcs paramétrés plans",
            "contenus": [
              "Arc paramétré de classe $\\mathcal{C}^k$ dans $\\mathbb{R}^2$, arc simple et support de l'arc.",
              "Points réguliers, singuliers et biréguliers ; tangente et normale en un point régulier.",
              "Étude locale et allure de la courbe en un point birégulier, régulier ou singulier à l'aide des développements limités."
            ],
            "capacites": [
              "Déterminer tangente, normale et allure locale d'un arc paramétré plan ; utiliser Python pour les tracés."
            ]
          },
          {
            "titre": "Fonctions de deux variables",
            "contenus": [
              "Boules (ouvertes/fermées) pour la norme euclidienne de $\\mathbb{R}^2$, ouverts de $\\mathbb{R}^2$ et continuité sur un ouvert.",
              "Dérivées partielles $\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}$, fonctions de classe $\\mathcal{C}^1$, dérivée directionnelle $D_v f$, DL d'ordre $1$ (plan tangent à $z=f(x,y)$) et gradient $\\nabla f$ (direction de plus grande pente).",
              "Règle de la chaîne (chain rule) pour $t \\mapsto f(x(t),y(t))$ et $(u,v) \\mapsto f(\\varphi(u,v),\\psi(u,v))$, orthogonalité du gradient aux lignes de niveau.",
              "Extremums locaux/globaux, points critiques et condition nécessaire d'extremum local sur un ouvert pour une fonction $\\mathcal{C}^1$."
            ],
            "capacites": [
              "Calculer dérivées partielles, gradient, équation du plan tangent et dérivées de fonctions composées par la règle de la chaîne.",
              "Rechercher les points critiques d'une fonction de deux variables sur un ouvert."
            ]
          }
        ]
      },
      {
        "id": "mpsi-denombrement",
        "period": "Seconde période",
        "titre": "Dénombrement",
        "cat": "probabilites",
        "keywords": [
          "denombrement",
          "cardinal",
          "combinatoire",
          "p listes",
          "permutations",
          "combinaisons",
          "pascal",
          "binome"
        ],
        "resume": "Consolider les techniques élémentaires de combinatoire finie sans formalisme excessif afin de préparer l'étude des probabilités sur un univers fini.",
        "horsProgramme": [
          "Tout fondement théorique des notions d'entier naturel et de cardinal",
          "Formule du crible (en dénombrement)",
          "Utilisation systématique de bijections dans les problèmes de dénombrement"
        ],
        "parties": [
          {
            "titre": "Cardinal d'un ensemble fini",
            "contenus": [
              "Cardinal $|A|$ ou $\\operatorname{Card}(A)$, cardinal d'une partie et cas d'égalité.",
              "Pour une application entre deux ensembles finis de même cardinal, équivalence entre injectivité, surjectivité et bijectivité.",
              "Cardinal d'une réunion disjointe ou quelconque de deux ensembles finis, d'une différence, d'un complémentaire et d'un produit fini."
            ],
            "capacites": [
              "Dénombrer par décomposition en réunions disjointes, passage au complémentaire ou produit cartésien."
            ]
          },
          {
            "titre": "Dénombrements usuels",
            "contenus": [
              "Cardinal de l'ensemble des applications $F^E$ et de l'ensemble des parties $\\mathcal{P}(E)$.",
              "Nombre de $p$-listes (avec ou sans éléments distincts), nombre d'applications injectives, nombre de permutations ($n!$) et nombre de $p$-combinaisons $\\binom{n}{p}$.",
              "Démonstrations combinatoires des formules de Pascal et du binôme de Newton."
            ],
            "capacites": [
              "Modéliser un tirage ou une configuration à l'aide de $p$-uplets, d'arrangements, de permutations ou de combinaisons."
            ]
          }
        ]
      },
      {
        "id": "mpsi-probabilites-univers-fini",
        "period": "Seconde période",
        "titre": "Probabilité sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "univers fini",
          "evenements",
          "conditionnelle",
          "bayes",
          "independance",
          "variable aleatoire",
          "esperance",
          "variance",
          "bernoulli",
          "binomiale",
          "uniforme"
        ],
        "resume": "Mettre en place le cadre formalisé des probabilités sur un univers fini $(\\Omega, \\mathcal{P}(\\Omega), P)$, la modélisation d'expériences aléatoires et l'étude des variables aléatoires finies usuelles.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Espace probabilisable fini",
            "contenus": [
              "Expérience aléatoire, issues, univers fini $\\Omega$, événements $\\mathcal{P}(\\Omega)$ et espace probabilisable $(\\Omega, \\mathcal{P}(\\Omega))$.",
              "Opérations sur les événements (contraire, intersection, réunion, certain, impossible), lien avec les connecteurs logiques, événements incompatibles et incompatibles deux à deux.",
              "Système complet d'événements (partition finie de $\\Omega$)."
            ],
            "capacites": [
              "Modéliser des situations aléatoires simples (marches aléatoires, chaînes de Markov finies, permutations aléatoires)."
            ]
          },
          {
            "titre": "Espace probabilisé fini",
            "contenus": [
              "Probabilité $P : \\mathcal{P}(\\Omega) \\to [0,1]$ additive avec $P(\\Omega)=1$, espace probabilisé $(\\Omega, \\mathcal{P}(\\Omega), P)$.",
              "Détermination d'une probabilité par les $(P(\\{\\omega\\}))_{\\omega \\in \\Omega}$, cas de l'équiprobabilité.",
              "Formule du crible de Poincaré (pour deux ou trois événements)."
            ],
            "capacites": [
              "Calculer des probabilités d'événements dans le cadre équiprobable ou général et appliquer la formule de Poincaré."
            ]
          },
          {
            "titre": "Probabilité conditionnelle, indépendance",
            "contenus": [
              "Probabilité conditionnelle $P_B(A) = P(A \\cap B)/P(B)$ (et notation $P(A|B)$), probabilité $P_B$ sur $\\mathcal{P}(\\Omega)$.",
              "Formule des probabilités composées, formule des probabilités totales et formule de Bayes.",
              "Indépendance de deux événements et indépendance mutuelle d'une famille finie d'événements (passage aux complémentaires, distinction avec l'indépendance deux à deux)."
            ],
            "capacites": [
              "Choisir un système complet d'événements pertinent pour appliquer les formules des probabilités totales et de Bayes."
            ]
          },
          {
            "titre": "Variables aléatoires réelles",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$, système complet associé, loi $P_X$, fonction de répartition $F_X$ (fonction en escalier), somme et composée $Y = f(X)$.",
              "Espérance $E(X)$ (linéarité, positivité, croissance, théorème de transfert, $E(XY)=E(X)E(Y)$ si $X,Y$ indépendantes), variable centrée $\\widetilde{X}$.",
              "Variance $V(X)$, formule de König-Huygens, écart-type $\\sigma(X)$, transformation affine ($V(aX+b)=a^2 V(X)$), variable centrée réduite $X^*$.",
              "Lois usuelles : loi certaine, loi de Bernoulli $\\mathcal{B}(p)$, loi binomiale $\\mathcal{B}(n,p)$ et loi uniforme $\\mathcal{U}(\\llbracket a,b\\rrbracket)$."
            ],
            "capacites": [
              "Déterminer la loi, l'espérance et la variance d'une variable aléatoire finie et simuler des expériences aléatoires en Python."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1CyaLhFmVqa8afSTe2iRrUJfcbOXDtXwm/view?usp=sharing"
  },
  "pcsi": {
    "officialTitle": "Programme officiel de Mathématiques — Classe PCSI (Maroc)",
    "sections": [
      {
        "id": "pcsi-logique-ensembles",
        "period": "Première période",
        "titre": "Vocabulaire ensembliste et éléments de logique",
        "cat": "algebre",
        "keywords": [
          "logique",
          "ensembles",
          "quantificateurs",
          "raisonnement",
          "recurrence",
          "applications",
          "bijection",
          "injection",
          "surjection"
        ],
        "resume": "Fixer progressivement durant la première période les notations ensemblistes, les connecteurs, les quantificateurs et les modes de raisonnement indispensables à la rédaction mathématique.",
        "horsProgramme": [
          "Toute étude systématique de la logique ou de la théorie des ensembles",
          "Utilisation des quantificateurs et des symboles mathématiques en tant qu'abréviations",
          "Construction de $\\mathbb{N}$"
        ],
        "parties": [
          {
            "titre": "Logique, quantificateurs et raisonnements",
            "contenus": [
              "Implication, contraposition, équivalence, condition nécessaire, condition suffisante, connecteurs ET et OU, négation d'un énoncé.",
              "Quantificateurs universel $\\forall$ et existentiel $\\exists$, repérage des quantifications implicites et formulation des négations.",
              "Raisonnement par disjonction des cas, contraposition, analyse-synthèse, absurde et utilisation de contre-exemples.",
              "Propriété fondamentale de $\\mathbb{N}$ (plus petit élément de toute partie non vide) et raisonnements par récurrence (simple, double et forte)."
            ],
            "capacites": [
              "Rédiger avec précision des énoncés mathématiques et leurs négations sans employer de symboles comme abréviations.",
              "Distinguer proposition directe, réciproque, contraposée et négation."
            ]
          },
          {
            "titre": "Ensembles, parties et opérations",
            "contenus": [
              "Ensembles, appartenance, parties, inclusion, ensemble vide $\\emptyset$ et ensemble des parties $\\mathcal{P}(E)$.",
              "Opérations : réunion, intersection, différence $A \\setminus B$ et complémentaire $E \\setminus A$ (noté $\\overline{A}$, $A^c$ ou $\\complement_E A$).",
              "Recouvrement disjoint, partition d'un ensemble et produit cartésien fini d'ensembles."
            ],
            "capacites": [
              "Manipuler les opérations sur les parties et caractériser une partition d'un ensemble."
            ]
          },
          {
            "titre": "Applications et bijections",
            "contenus": [
              "Application (ou fonction) d'un ensemble non vide $E$ dans $F$, notations $\\mathcal{F}(E, F)$ et $F^E$, graphe, restriction $f|_A$, prolongement et famille indexée.",
              "Indicatrice $\\mathbf{1}_A$, image directe $f(A)$ et image réciproque $f^{-1}(B)$.",
              "Composition, injection, surjection, bijection, application réciproque $f^{-1}$, composées et réciproque d'une composée."
            ],
            "capacites": [
              "Insister sur l'existence et l'unicité de l'image de tout élément de $E$ et sur la cohérence des notations $f^{-1}(B)$ et $f^{-1}$."
            ]
          }
        ]
      },
      {
        "id": "pcsi-nombres-complexes",
        "period": "Première période",
        "titre": "Nombres complexes : calculs algébriques et applications géométriques",
        "cat": "algebre",
        "keywords": [
          "complexes",
          "module",
          "argument",
          "trigonometrie",
          "euler",
          "moivre",
          "exponentielle complexe",
          "racines unite",
          "similitudes",
          "affixe"
        ],
        "resume": "Consolider et approfondir le calcul algébrique dans $\\mathbb{C}$, l'exponentielle complexe, la trigonométrie et les applications géométriques des nombres complexes dans le plan.",
        "horsProgramme": [
          "Résultats théoriques sur la construction de $\\mathbb{C}$ à partir de $\\mathbb{R}^2$",
          "Étude générale des similitudes indirectes"
        ],
        "parties": [
          {
            "titre": "Nombres complexes, conjugaison et module",
            "contenus": [
              "Parties réelle $\\operatorname{Re}(z)$ et imaginaire $\\operatorname{Im}(z)$, conjugaison et compatibilité avec les opérations.",
              "Affixe d'un point et d'un vecteur dans le plan affine euclidien identifié à $\\mathbb{C}$.",
              "Module ($|z|^2 = z\\overline{z}$), module d'un produit et d'un quotient, inégalité triangulaire et cas d'égalité."
            ],
            "capacites": [
              "Interpréter géométriquement $|z - z'|$ en termes de distance, de cercle et de disque."
            ]
          },
          {
            "titre": "Nombres complexes de module $1$ et trigonométrie",
            "contenus": [
              "Cercle trigonométrique $\\mathbb{U}$, définition de $e^{it}$ et relation $e^{i(s+t)} = e^{is}e^{it}$.",
              "Formules d'addition, de duplication, valeurs usuelles, expressions de $\\cos\\theta$ et $\\sin\\theta$ en fonction de $\\tan(\\theta/2)$, résolution d'équations et d'inéquations trigonométriques.",
              "Formules d'Euler et de Moivre, technique de l'angle moitié ($1 \\pm e^{it}$, $e^{is} \\pm e^{it}$)."
            ],
            "capacites": [
              "Retrouver les formules produit-somme et somme-produit, linéariser des puissances trigonométriques et calculer $\\sum_{k=0}^n \\cos(kt)$ et $\\sum_{k=0}^n \\sin(kt)$."
            ]
          },
          {
            "titre": "Forme trigonométrique, équations algébriques et racines de l'unité",
            "contenus": [
              "Forme trigonométrique $r e^{it}$ ($r > 0$), arguments, congruence modulo $2\\pi$ et transformation de $a\\cos t + b\\sin t$ en $A\\cos(t - \\varphi)$.",
              "Factorisation d'une fonction polynomiale par $z - a$, résolution des équations du second degré dans $\\mathbb{C}$ et calcul des racines carrées algébriques.",
              "Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un nombre complexe non nul sous forme trigonométrique."
            ],
            "capacites": [
              "Calculer les racines carrées sous forme algébrique et représenter géométriquement les racines $n$-ièmes."
            ]
          },
          {
            "titre": "Exponentielle complexe et interprétation géométrique",
            "contenus": [
              "Exponentielle complexe $e^z = e^{\\operatorname{Re}(z)} e^{i\\operatorname{Im}(z)}$, exponentielle d'une somme, $\\exp(z) = \\exp(z') \\iff z - z' \\in 2i\\pi\\mathbb{Z}$ et résolution de $\\exp(z) = a$.",
              "Interprétation géométrique du module et de l'argument de $\\frac{c-a}{b-a}$ (alignement, orthogonalité, cocyclicité).",
              "Similitudes directes $z \\mapsto az + b$ (translations, homothéties, rotations) et réflexions via la conjugaison."
            ],
            "capacites": [
              "Traduire des configurations géométriques planes par des relations complexes et caractériser $z \\mapsto az + b$."
            ]
          }
        ]
      },
      {
        "id": "pcsi-complements-calcul-algebrique",
        "period": "Première période",
        "titre": "Compléments de calcul algébrique",
        "cat": "algebre",
        "keywords": [
          "sommes",
          "produits",
          "telescopage",
          "binome",
          "pascal",
          "factorielle",
          "coefficients binomiaux",
          "pivot gauss",
          "systemes lineaires"
        ],
        "resume": "Maîtriser les calculs de sommes et de produits finies (dont la formule du binôme de Newton) ainsi que la résolution des systèmes linéaires en petite dimension par le pivot de Gauss.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Sommes et produits de nombres complexes",
            "contenus": [
              "Somme $\\sum_{i \\in I} a_i$ et produit $\\prod_{i \\in I} a_i$ (dont le cas $I=\\emptyset$), télescopages, changements d'indices et regroupements.",
              "Sommes doubles et triangulaires sur un sous-ensemble fini de $\\mathbb{N}^2$ ou $\\mathbb{Z}^2$, produit de deux sommes finies.",
              "Suites arithmétiques et géométriques, sommes usuelles ($\\sum k$, $\\sum k^2$, $\\sum k^3$, $\\sum q^k$) et factorisation de $a^n - b^n$.",
              "Factorielle $n!$, coefficients binomiaux $\\binom{n}{p}$, relation de Pascal et formule du binôme de Newton dans $\\mathbb{C}$."
            ],
            "capacites": [
              "Démontrer la formule du binôme par récurrence et programmer en Python le calcul des coefficients binomiaux via la relation de Pascal."
            ]
          },
          {
            "titre": "Systèmes linéaires en petite dimension",
            "contenus": [
              "Système linéaire réel ou complexe de $2$ ou $3$ équations à $2$ ou $3$ inconnues.",
              "Opérations élémentaires sur les lignes ($L_i \\leftrightarrow L_j$, $L_i \\leftarrow \\alpha L_i$, $L_i \\leftarrow L_i + \\lambda L_j$) et algorithme du pivot de Gauss."
            ],
            "capacites": [
              "Résoudre des systèmes $2\\times 2$ ou $3\\times 3$ et interpréter géométriquement les solutions dans $\\mathbb{R}^2$ et $\\mathbb{R}^3$."
            ]
          }
        ]
      },
      {
        "id": "pcsi-entiers-rationnels-reels",
        "period": "Première période",
        "titre": "Nombres entiers, rationnels et réels",
        "cat": "analyse",
        "keywords": [
          "entiers",
          "divisibilite",
          "division euclidienne",
          "pgcd",
          "ppcm",
          "nombres premiers",
          "valuation p adique",
          "reels",
          "borne superieure",
          "borne inferieure",
          "partie entiere",
          "densite"
        ],
        "resume": "Introduire les notions essentielles de divisibilité sur les entiers (division euclidienne, PGCD, décomposition en facteurs premiers, valuations $p$-adiques) puis consolider les propriétés de $\\mathbb{R}$ centrées sur la borne supérieure/inférieure.",
        "horsProgramme": [
          "Démonstration du théorème fondamental de l'arithmétique",
          "Construction de $\\mathbb{R}$"
        ],
        "parties": [
          {
            "titre": "Nombres entiers et rationnels",
            "contenus": [
              "Multiples et diviseurs dans $\\mathbb{Z}$ ($\\mathcal{D}(a)$), théorème de la division euclidienne, PGCD $a \\wedge b$ et algorithme d'Euclide.",
              "Entiers premiers entre eux, forme irréductible d'un rationnel et PPCM $a \\vee b$.",
              "Nombres premiers, théorème d'Euclide (infinité des nombres premiers), théorème fondamental de l'arithmétique (admis).",
              "Valuation $p$-adique $v_p(n)$, valuation d'un produit, caractérisation de la divisibilité et expressions du PGCD et du PPCM."
            ],
            "capacites": [
              "Déterminer un PGCD par l'algorithme d'Euclide et calculer PGCD et PPCM à l'aide des valuations $p$-adiques."
            ]
          },
          {
            "titre": "Nombres réels",
            "contenus": [
              "Rationnels, réels, irrationnels ; structure de corps commutatif totalement ordonné de $\\mathbb{R}$ ; majorations, minorations, tableaux de signes, valeur absolue et inégalités triangulaires.",
              "Propriété d'Archimède, partie entière $\\lfloor x \\rfloor$ et valeurs décimales approchées à $10^{-n}$ près.",
              "Majorant, minorant, extremum, caractérisation des intervalles et définition des segments ; borne supérieure $\\sup X$ et inférieure $\\inf X$ (axiome de la borne supérieure).",
              "Parties denses de $\\mathbb{R}$ (densité de $\\mathbb{Q}$ et de $\\mathbb{R} \\setminus \\mathbb{Q}$) et droite achevée $\\overline{\\mathbb{R}}$."
            ],
            "capacites": [
              "Maîtriser les encadrements, inégalités et la caractérisation de $\\sup X$ et $\\inf X$ à l'aide des quantificateurs."
            ]
          }
        ]
      },
      {
        "id": "pcsi-suites-numeriques",
        "period": "Première période",
        "titre": "Suites numériques",
        "cat": "analyse",
        "keywords": [
          "suites",
          "convergence",
          "limite",
          "monotone",
          "adjacentes",
          "extraites",
          "arithmetico geometrique",
          "recurrentes lineaires"
        ],
        "resume": "Poser avec la section précédente les fondements de l'analyse en étudiant les aspects qualitatifs (monotonie, convergence) et quantitatifs (majoration, encadrement) des suites réelles et complexes.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités, convergence et théorèmes d'existence",
            "contenus": [
              "Modes de définition (explicite, implicite, récurrence) ; suites majorées, minorées, bornées, stationnaires, monotones et strictement monotones.",
              "Limite finie ou infinie, unicité, toute suite convergente est bornée, opérations sur les limites, produit d'une suite bornée par une suite tendant vers $0$, stabilité des inégalités larges et signe pour $\\ell > 0$.",
              "Théorème d'encadrement, théorèmes de divergence par minoration/majoration, théorème de la limite monotone et théorème des suites adjacentes."
            ],
            "capacites": [
              "Utiliser une majoration $|u_n - \\ell| \\le v_n$ avec $v_n \\to 0$ et lever des formes indéterminées usuelles."
            ]
          },
          {
            "titre": "Suites extraites, densité et suites particulières",
            "contenus": [
              "Suites extraites : conservation de la limite, divergence via suites extraites, critère $(u_{2n})$ et $(u_{2n+1})$.",
              "Caractérisation séquentielle de la densité (densité de $\\mathbb{Q}$ et des décimaux) et caractérisation séquentielle de $\\sup X$ et $\\inf X$ ; brève extension aux suites complexes.",
              "Suites arithmétiques, géométriques, arithmético-géométriques ($u_{n+1} = a u_n + b$) et suites récurrentes linéaires homogènes d'ordre $2$ à coefficients constants (cas complexe et cas réel)."
            ],
            "capacites": [
              "Utiliser des suites extraites pour prouver la divergence d'une suite.",
              "Déterminer explicitement les suites arithmético-géométriques et récurrentes linéaires d'ordre $2$."
            ]
          }
        ]
      },
      {
        "id": "pcsi-fonctions-limites-continuite",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, limites et continuité",
        "cat": "analyse",
        "keywords": [
          "fonctions",
          "limites",
          "continuite",
          "tvi",
          "valeurs intermediaires",
          "bornes atteintes",
          "bijection",
          "monotonie",
          "dichotomie"
        ],
        "resume": "Maîtriser les propriétés locales (limites, continuité étudiées avec $\\varepsilon$ et $\\eta$) et globales (TVI, théorème des bornes atteintes, bijection continue) des fonctions réelles ou complexes d'une variable réelle.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur les fonctions",
            "contenus": [
              "Ensemble de définition, graphe et transformations géométriques ($f(x)+a$, $f(x+a)$, $f(a-x)$, $f(ax)$, $a f(x)$).",
              "Parité, imparité, périodicité et réduction du domaine d'étude.",
              "Opérations ($f+g$, $fg$, $g \\circ f$, $\\max(f,g)$, $\\min(f,g)$), monotonie, fonctions majorées, minorées et bornées."
            ],
            "capacites": [
              "Visualiser graphiquement les symétries, périodicités et opérations sur les fonctions."
            ]
          },
          {
            "titre": "Limites et continuité",
            "contenus": [
              "Voisinage de $a \\in \\overline{\\mathbb{R}}$, limite finie ou infinie, unicité, limite à droite et à gauche, extension sur $I \\setminus \\{a\\}$.",
              "Caractérisation séquentielle, opérations algébriques, composition, conservation des inégalités larges, théorèmes d'encadrement/minoration/majoration et limite monotone.",
              "Continuité, prolongement par continuité, caractérisation séquentielle, opérations et composition.",
              "Théorème des valeurs intermédiaires (image d'un intervalle), dichotomie, théorème des bornes atteintes sur un segment, équivalence injectivité/monotonie stricte pour une fonction continue, continuité de la réciproque et extension aux fonctions complexes."
            ],
            "capacites": [
              "Appliquer le TVI et l'algorithme de dichotomie pour approcher un zéro d'une fonction continue.",
              "Justifier l'existence et la continuité de la fonction réciproque."
            ]
          }
        ]
      },
      {
        "id": "pcsi-fonctions-derivation",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, dérivation",
        "cat": "analyse",
        "keywords": [
          "derivation",
          "derivee",
          "rolle",
          "accroissements finis",
          "lipschitzienne",
          "classe ck",
          "leibniz",
          "suites recurrentes"
        ],
        "resume": "Maîtriser les propriétés locales et globales des fonctions dérivables et de classe $\\mathcal{C}^k$, les inégalités des accroissements finis et l'étude des suites récurrentes $u_{n+1}=f(u_n)$.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Fonctions dérivables",
            "contenus": [
              "Dérivabilité en un point (taux d'accroissement et DL d'ordre $1$), dérivabilité à gauche/droite, continuité, tangente au graphe et vitesse instantanée.",
              "Opérations sur les fonctions dérivables, dérivée d'une composée et d'une fonction réciproque.",
              "Extremum local/global et point critique, théorème de Rolle, égalité et inégalité des accroissements finis ($f$ $k$-lipschitzienne), caractérisation de la constance et de la monotonie.",
              "Théorème de la limite de la dérivée, dérivées d'ordre supérieur, classe $\\mathcal{C}^k$, formule de Leibniz, extension aux fonctions complexes et IAF pour une fonction complexe $\\mathcal{C}^1$."
            ],
            "capacites": [
              "Démontrer les propriétés fondamentales de dérivation et appliquer le théorème de Rolle et les accroissements finis.",
              "Tracer la tangente au graphe d'une fonction et de sa réciproque."
            ]
          },
          {
            "titre": "Suites récurrentes",
            "contenus": [
              "Intervalle stable, point fixe et limite éventuelle d'une suite $u_{n+1} = f(u_n)$.",
              "Étude des suites $u_{n+1} = f(u_n)$ lorsque $f$ est monotone ou lipschitzienne (signe de $f(x)-x$, croissance éventuelle de $f$).",
              "Vitesse de convergence (lente, géométrique / lipschitzienne, quadratique) et estimation du nombre d'itérations pour une précision donnée."
            ],
            "capacites": [
              "Étudier la monotonie et la convergence de $(u_n)$ selon les variations de $f$ et la position de $f(x)$ par rapport à $x$.",
              "Exploiter une majoration lipschitzienne ou quadratique pour quantifier la vitesse de convergence."
            ]
          }
        ]
      },
      {
        "id": "pcsi-fonctions-usuelles-convexes",
        "period": "Première période",
        "titre": "Fonctions usuelles, fonctions convexes",
        "cat": "analyse",
        "keywords": [
          "fonctions usuelles",
          "exponentielle",
          "logarithme",
          "puissances",
          "hyperboliques",
          "arcsin",
          "arccos",
          "arctan",
          "convexite",
          "jensen",
          "young"
        ],
        "resume": "Connaître les propriétés, dérivées et graphes des fonctions usuelles et de leurs réciproques, ainsi que les caractérisations des fonctions convexes et les inégalités associées.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur l'étude d'une fonction",
            "contenus": [
              "Détermination des symétries et périodicités pour réduire le domaine d'étude.",
              "Tableau de variations, extremums, obtention d'inégalités, asymptotes, tracé du graphe et graphe d'une réciproque."
            ],
            "capacites": [
              "Conduire une étude complète de fonction et en représenter le graphe et celui de sa réciproque."
            ]
          },
          {
            "titre": "Fonctions usuelles",
            "contenus": [
              "Fonctions exponentielle, logarithme népérien (décimal et base $2$), fonctions puissances $x \\mapsto x^\\alpha$, relations fonctionnelles et croissances comparées.",
              "Fonctions circulaires ($\\sin, \\cos, \\tan, \\cot$), hyperboliques ($\\sinh, \\cosh, \\tanh, \\coth$) et $\\theta \\mapsto e^{i\\theta}$.",
              "Fonctions réciproques $\\arcsin, \\arccos, \\arctan, \\operatorname{arcsinh}, \\operatorname{arccosh}, \\operatorname{arctanh}$."
            ],
            "capacites": [
              "Connaître dérivées, variations, limites, formules d'addition et graphes de toutes les fonctions usuelles."
            ]
          },
          {
            "titre": "Fonctions convexes",
            "contenus": [
              "Fonctions convexes et concaves sur un intervalle $I$ (inégalité de convexité et interprétation géométrique), inégalité de Jensen.",
              "Caractérisations : position relative aux cordes, inégalité des pentes, fonctions convexes dérivables (position par rapport aux tangentes) et deux fois dérivables.",
              "Applications : inégalités de Cauchy-Schwarz, de Young et arithmético-géométrique."
            ],
            "capacites": [
              "Utiliser la convexité (dérivée seconde positive, cordes, tangentes, Jensen) pour établir des inégalités."
            ]
          }
        ]
      },
      {
        "id": "pcsi-primitives-equations-differentielles",
        "period": "Première période",
        "titre": "Primitives et équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "primitives",
          "integration par parties",
          "changement de variable",
          "equations differentielles",
          "cauchy",
          "variation de la constante",
          "second ordre",
          "rc",
          "rl",
          "rlc"
        ],
        "resume": "Mettre en œuvre les techniques pratiques de calcul de primitives et résoudre les équations différentielles linéaires d'ordre $1$ et d'ordre $2$ à coefficients constants, avec applications aux circuits électriques et systèmes mécaniques.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Calcul de primitives",
            "contenus": [
              "Primitives d'une fonction sur un intervalle, existence admise pour toute fonction continue, dérivée de $x \\mapsto \\int_a^x f(t)\\,dt$ et calcul d'intégrales via primitives.",
              "Primitives usuelles (puissances, circulaires, hyperboliques, $\\exp$, $\\ln$, $e^{ax}\\cos(bx)$, $e^{ax}\\sin(bx)$, $\\frac{1}{ax^2+bx+c}$).",
              "Intégration par parties pour des fonctions $\\mathcal{C}^1$ et formule de changement de variable."
            ],
            "capacites": [
              "Calculer des primitives et des intégrales par IPP et changement de variable (dont les changements de variable affines)."
            ]
          },
          {
            "titre": "Équations différentielles linéaires",
            "contenus": [
              "Équation linéaire d'ordre $1$ résolue $y' + a(x)y = b(x)$ : solution homogène, variation de la constante, superposition, problème de Cauchy (existence et unicité) et raccordements de solutions pour $a(x)y'+b(x)y=c(x)$.",
              "Équation linéaire d'ordre $2$ à coefficients constants $y'' + ay' + by = f(x)$ : équation caractéristique (cas réel et complexe), système fondamental de solutions homogènes, solutions particulières pour $P(x)e^{\\lambda x}$, $\\beta\\cos(\\omega x)$ ou $\\beta\\sin(\\omega x)$, problème de Cauchy (existence et unicité admises).",
              "Applications à la modélisation des circuits électriques $RC, RL, LC, RLC$ et des systèmes mécaniques linéaires."
            ],
            "capacites": [
              "Résoudre des problèmes de Cauchy d'ordre $1$ et $2$, étudier des recollements de solutions et modéliser des systèmes physiques."
            ]
          }
        ]
      },
      {
        "id": "pcsi-calcul-matriciel-systemes",
        "period": "Première période",
        "titre": "Calcul matriciel et systèmes d'équations linéaires",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "produit matriciel",
          "transposee",
          "matrices elementaires",
          "matrice inversible",
          "pivot gauss",
          "systemes lineaires",
          "nilpotente"
        ],
        "resume": "Initier au calcul matriciel (opérations, transposition, matrices remarquables, inversibilité) et résoudre des systèmes linéaires généraux à coefficients réels ou complexes par le pivot de Gauss.",
        "horsProgramme": [
          "Définition axiomatique des groupes (notamment à propos de $GL_n(\\mathbb{K})$)"
        ],
        "parties": [
          {
            "titre": "Calcul matriciel",
            "contenus": [
              "Ensemble $\\mathcal{M}_{n,p}(\\mathbb{K})$ : combinaisons linéaires, matrices élémentaires, produit matriciel (bilinéarité, associativité), combinaison des colonnes $AX$, symbole de Kronecker $\\delta_{i,j}$ et transposée.",
              "Opérations élémentaires sur les lignes et colonnes interprétées par produit matriciel.",
              "Ensemble $\\mathcal{M}_n(\\mathbb{K})$ : $I_n$, matrices scalaires, non-commutativité ($n \\ge 2$), diviseurs de zéro, matrices nilpotentes, diagonales, triangulaires, symétriques ($\\mathcal{S}_n(\\mathbb{K})$), antisymétriques ($\\mathcal{A}_n(\\mathbb{K})$) et binôme de Newton.",
              "Matrices inversibles, $GL_n(\\mathbb{K})$, inversibilité et inverse des matrices diagonales et triangulaires, calcul de l'inverse par opérations élémentaires."
            ],
            "capacites": [
              "Calculer des puissances de matrices et inverser une matrice carrée au moyen des opérations élémentaires."
            ]
          },
          {
            "titre": "Systèmes d'équations linéaires",
            "contenus": [
              "Système linéaire de $n$ équations à $p$ inconnues ($AX = B$, matrice augmentée $T$), système homogène $AX = 0$ et stabilité par combinaisons linéaires.",
              "Compatibilité ($B$ combinaison linéaire des colonnes de $A$) et structure des solutions ($X_0 + Y$).",
              "Opérations élémentaires sur les lignes, algorithme du pivot de Gauss vers un système échelonné, résolution de $AX = Y$ pour inverser une matrice et problèmes d'intersection."
            ],
            "capacites": [
              "Résoudre des systèmes linéaires par échelonnement et repérer l'instabilité numérique sur des exemples informatiques ($n>3$ ou $p>3$)."
            ]
          }
        ]
      },
      {
        "id": "pcsi-polynomes-fractions-rationnelles",
        "period": "Première période",
        "titre": "Polynômes et fractions rationnelles",
        "cat": "algebre",
        "keywords": [
          "polynomes",
          "division euclidienne",
          "racines",
          "multiplicite",
          "alembert gauss",
          "fractions rationnelles",
          "elements simples",
          "horner",
          "taylor"
        ],
        "resume": "Étudier les polynômes sur $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$ (degré, division euclidienne, racines, dérivation, factorisation irréductible) et la décomposition en éléments simples des fractions rationnelles dans des cas simples.",
        "horsProgramme": [
          "Construction de $\\mathbb{K}[X]$",
          "Fonctions symétriques élémentaires",
          "Démonstration du théorème de d'Alembert-Gauss",
          "Démonstration de la décomposition en éléments simples (forme fournie si pôle multiple ou facteur irréductible de degré $2$)"
        ],
        "parties": [
          {
            "titre": "Polynômes : opérations, divisibilité et racines",
            "contenus": [
              "Ensemble $\\mathbb{K}[X]$ ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$), degré ($\\deg(0)=-\\infty$), $\\mathbb{K}_n[X]$, formule du binôme, composition, intégrité ($PQ=0 \\implies P=0$ ou $Q=0$).",
              "Divisibilité et algorithme de la division euclidienne.",
              "Fonction polynomiale associée, algorithme de Horner, racines, multiplicité, polynôme scindé, somme et produit des racines."
            ],
            "capacites": [
              "Effectuer une division euclidienne dans $\\mathbb{K}[X]$ et relier racines, divisibilité et multiplicités."
            ]
          },
          {
            "titre": "Dérivation formelle et factorisation",
            "contenus": [
              "Dérivée formelle, lien avec la dérivation réelle, formule de Leibniz, formule de Taylor polynomiale et caractérisation de la multiplicité par les dérivées successives.",
              "Théorème de d'Alembert-Gauss (admis), polynômes irréductibles et factorisation dans $\\mathbb{C}[X]$ (dont $X^n-1$) et dans $\\mathbb{R}[X]$ (racines conjuguées de même multiplicité)."
            ],
            "capacites": [
              "Factoriser des polynômes dans $\\mathbb{C}[X]$ et $\\mathbb{R}[X]$ et caractériser les racines multiples via les polynômes dérivés."
            ]
          },
          {
            "titre": "Fractions rationnelles et éléments simples",
            "contenus": [
              "Fractions rationnelles à coefficients dans $\\mathbb{K}$, degré, partie entière, zéros, pôles et multiplicités.",
              "Décomposition en éléments simples sur $\\mathbb{C}$ et $\\mathbb{R}$ des fractions rationnelles à pôles simples (forme fournie en cas de pôle multiple ou de facteur quadratique irréductible)."
            ],
            "capacites": [
              "Décomposer en éléments simples des fractions rationnelles simples pour calculer des primitives et dérivées successives."
            ]
          }
        ]
      },
      {
        "id": "pcsi-denombrement",
        "period": "Première période",
        "titre": "Dénombrement",
        "cat": "probabilites",
        "keywords": [
          "denombrement",
          "cardinal",
          "combinatoire",
          "p listes",
          "permutations",
          "combinaisons",
          "pascal",
          "binome"
        ],
        "resume": "Consolider les techniques élémentaires de combinatoire finie sans formalisme excessif, avec une brève mention de la notion de dénombrabilité sur des exemples.",
        "horsProgramme": [
          "Tout fondement théorique des notions d'entier naturel et de cardinal",
          "Formule du crible (en dénombrement)",
          "Utilisation systématique de bijections dans les problèmes de dénombrement"
        ],
        "parties": [
          {
            "titre": "Cardinal d'un ensemble fini",
            "contenus": [
              "Cardinal $|A|$ ou $\\operatorname{Card}(A)$, cardinal d'une partie et cas d'égalité.",
              "Équivalence entre injectivité, surjectivité et bijectivité entre deux ensembles finis de même cardinal.",
              "Cardinal de la réunion disjointe ou quelconque de deux ensembles finis, d'une différence, d'un complémentaire et d'un produit fini ; notion de dénombrabilité."
            ],
            "capacites": [
              "Dénombrer par partition, passage au complémentaire ou produit cartésien."
            ]
          },
          {
            "titre": "Dénombrements usuels",
            "contenus": [
              "Cardinal de l'ensemble des applications et de l'ensemble des parties.",
              "Nombre de $p$-listes (d'éléments distincts ou non), d'applications injectives, de permutations ($n!$) et de $p$-combinaisons $\\binom{n}{p}$.",
              "Démonstrations combinatoires des formules de Pascal et du binôme."
            ],
            "capacites": [
              "Modéliser des situations de dénombrement par listes, permutations ou combinaisons."
            ]
          }
        ]
      },
      {
        "id": "pcsi-probabilites-univers-fini",
        "period": "Première période",
        "titre": "Probabilité sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "univers fini",
          "evenements",
          "conditionnelle",
          "bayes",
          "independance",
          "variable aleatoire",
          "esperance",
          "variance",
          "bernoulli",
          "binomiale",
          "uniforme"
        ],
        "resume": "Consolider les acquis du lycée et formaliser les probabilités et variables aléatoires réelles sur un univers fini $(\\Omega, \\mathcal{P}(\\Omega), P)$ en vue d'applications concrètes.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Espace probabilisable fini",
            "contenus": [
              "Expérience aléatoire, issues, univers fini $\\Omega$, événements $\\mathcal{P}(\\Omega)$ et espace probabilisable $(\\Omega, \\mathcal{P}(\\Omega))$.",
              "Opérations sur les événements (contraire, intersection, réunion, certain, impossible), lien avec les connecteurs logiques, événements incompatibles et incompatibles deux à deux.",
              "Système complet d'événements (partition finie de $\\Omega$)."
            ],
            "capacites": [
              "Modéliser des expériences aléatoires simples et identifier des systèmes complets d'événements."
            ]
          },
          {
            "titre": "Espace probabilisé fini",
            "contenus": [
              "Probabilité $P$ sur $(\\Omega, \\mathcal{P}(\\Omega))$, espace probabilisé $(\\Omega, \\mathcal{P}(\\Omega), P)$ et détermination par $(P(\\{\\omega\\}))_{\\omega \\in \\Omega}$.",
              "Cas de l'équiprobabilité et formule du crible de Poincaré (deux ou trois événements)."
            ],
            "capacites": [
              "Calculer des probabilités dans un univers fini et appliquer la formule du crible."
            ]
          },
          {
            "titre": "Probabilité conditionnelle, indépendance",
            "contenus": [
              "Probabilité conditionnelle $P_B(A) = P(A \\cap B)/P(B)$ (ou $P(A|B)$), probabilité $P_B$.",
              "Formule des probabilités composées, formule des probabilités totales et formule de Bayes.",
              "Indépendance de deux événements et indépendance mutuelle d'une famille finie d'événements."
            ],
            "capacites": [
              "Mettre en œuvre les formules des probabilités composées, totales et de Bayes sur des situations concrètes."
            ]
          },
          {
            "titre": "Variables aléatoires réelles",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$, système complet associé, loi $P_X$, fonction de répartition $F_X$ (en escalier), somme et transformation $Y = f(X)$.",
              "Espérance $E(X)$ (linéarité, positivité, croissance, théorème de transfert, $E(XY)=E(X)E(Y)$ si $X,Y$ indépendantes), variable centrée $\\widetilde{X}$.",
              "Variance $V(X)$, formule de König-Huygens, écart-type $\\sigma(X)$, $V(aX+b)=a^2 V(X)$ et variable centrée réduite $X^*$.",
              "Lois usuelles : certaine, Bernoulli $\\mathcal{B}(p)$, binomiale $\\mathcal{B}(n,p)$ et uniforme $\\mathcal{U}(\\llbracket a,b\\rrbracket)$."
            ],
            "capacites": [
              "Calculer loi, espérance et variance et expérimenter des simulations en Python."
            ]
          }
        ]
      },
      {
        "id": "pcsi-developpements-limites",
        "period": "Seconde période",
        "titre": "Développements limités, calcul asymptotique",
        "cat": "analyse",
        "keywords": [
          "developpements limites",
          "taylor young",
          "equivalents",
          "negligeabilite",
          "domination",
          "stirling",
          "calcul asymptotique",
          "asymptotes"
        ],
        "resume": "Familiariser les élèves avec les techniques asymptotiques de base (relations de comparaison, développements limités via Taylor-Young) dans les cadres discret et continu.",
        "horsProgramme": [
          "Division selon les puissances croissantes",
          "Notion générale d'échelle de comparaison",
          "Exigibilité de la démonstration de la formule de Stirling"
        ],
        "parties": [
          {
            "titre": "Relations de comparaison (suites et fonctions)",
            "contenus": [
              "Domination $O$, négligeabilité $o$ et équivalence $\\sim$ pour les suites et les fonctions ; lien $u_n \\sim v_n \\iff u_n - v_n = o(v_n)$.",
              "Croissances comparées traduites avec $o$, opérations algébriques sur les équivalents, obtention par encadrement et conservation du signe et de la limite."
            ],
            "capacites": [
              "Manipuler avec rigueur les équivalents et négligeabilités pour calculer des limites."
            ]
          },
          {
            "titre": "Développements limités et formule de Taylor-Young",
            "contenus": [
              "Unicité des coefficients, troncature, parité/imparité, forme normalisée $h^p(a_0 + \\dots + a_n h^n + o(h^n))$.",
              "Opérations sur les DL (combinaison linéaire, produit, quotient, composition sur exemples simples, primitivation).",
              "Formule de Taylor-Young et DL usuels en $0$ ($\\exp, \\sin, \\cos, \\sinh, \\cosh, \\ln(1+x), \\frac{1}{1+x}, (1+x)^\\alpha$ à tout ordre ; $\\tan, \\arctan$ à l'ordre $3$)."
            ],
            "capacites": [
              "Prévoir l'ordre d'un DL par sa forme normalisée et combiner les développements limités usuels."
            ]
          },
          {
            "titre": "Applications locales et développements asymptotiques",
            "contenus": [
              "Étude locale d'une fonction (prolongement par continuité, dérivabilité d'un prolongement, tangente, position relative, asymptotes, extremum local à l'ordre $2$).",
              "Exemples simples de développements asymptotiques et formule de Stirling (écrite pour $\\ln(n!)$)."
            ],
            "capacites": [
              "Déterminer l'allure locale d'une courbe, ses asymptotes et ses extremums locaux à l'aide des DL."
            ]
          }
        ]
      },
      {
        "id": "pcsi-espaces-vectoriels-applications-lineaires",
        "period": "Seconde période",
        "titre": "Espaces vectoriels et applications linéaires",
        "cat": "algebre",
        "keywords": [
          "espaces vectoriels",
          "dimension",
          "base",
          "applications lineaires",
          "noyau",
          "image",
          "theoreme du rang",
          "projecteur",
          "symetrie",
          "hyperplan",
          "grassmann"
        ],
        "resume": "Étudier les espaces vectoriels sur $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$, la dimension finie, les applications linéaires (noyau, image, théorème du rang) ainsi que les formes linéaires et hyperplans.",
        "horsProgramme": [
          "Notion de sous-espace affine d'un espace vectoriel",
          "Définition axiomatique des groupes (à propos de $GL(E)$)"
        ],
        "parties": [
          {
            "titre": "Généralités sur les espaces vectoriels",
            "contenus": [
              "Structure de $\\mathbb{K}$-espace vectoriel ($\\mathbb{K}^n, \\mathbb{K}[X], \\mathcal{M}_{n,p}(\\mathbb{K}), E^A, \\mathbb{K}^A, \\mathbb{K}^{\\mathbb{N}}$) et combinaisons linéaires finies.",
              "Sous-espaces vectoriels, intersection, $\\operatorname{Vect}(x_i)_{i\\in I}$ (famille finie) et solutions d'un système homogène.",
              "Familles finies génératrices, libres, liées, bases canoniques (et polynômes de degrés échelonnés dans $\\mathbb{K}_n[X]$), somme, somme directe et supplémentaires."
            ],
            "capacites": [
              "Visualiser des sous-espaces et supplémentaires en dimensions $2$ et $3$ et tester liberté ou générativité."
            ]
          },
          {
            "titre": "Espaces vectoriels de dimension finie",
            "contenus": [
              "Existence de bases, théorème de la base extraite, théorème de la base incomplète et dimension finie ($\\mathbb{K}^n$, $\\mathbb{K}_n[X]$, $\\mathcal{M}_{n,p}(\\mathbb{K})$, solutions d'équations différentielles ou de récurrences linéaires).",
              "Caractérisation des bases de $n$ vecteurs, rang d'une famille finie, dimension d'un sous-espace, formule de Grassmann, existence de supplémentaires et bases adaptées."
            ],
            "capacites": [
              "Utiliser le pivot de Gauss pour extraire une base ou compléter une famille libre en une base."
            ]
          },
          {
            "titre": "Applications linéaires",
            "contenus": [
              "Espace $\\mathcal{L}(E, F)$, composition, isomorphismes, image directe/réciproque d'un sous-espace, $\\operatorname{Im} u$, $\\operatorname{Ker} u$, anneau des endomorphismes $\\mathcal{L}(E)$, projecteurs ($p^2=p$), symétries ($s^2=\\operatorname{Id}_E$) et $GL(E)$.",
              "Dimension finie : $\\operatorname{rg}(u)$, détermination sur une base ou sur des supplémentaires, $\\dim\\mathcal{L}(E,F)=\\dim E\\times\\dim F$, équivalence injectivité/surjectivité/bijectivité en même dimension, théorème du rang et équation linéaire $u(x)=a$ ($x_0 + \\operatorname{Ker} u$).",
              "Formes linéaires, hyperplans ($\\dim H = n-1$, équations cartésiennes, $E = H \\oplus D$)."
            ],
            "capacites": [
              "Maîtriser le théorème du rang sous ses différentes formulations et passer de l'expression géométrique aux équations linéaires."
            ]
          }
        ]
      },
      {
        "id": "pcsi-matrices-determinants",
        "period": "Seconde période",
        "titre": "Matrices et déterminants",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "changement de base",
          "matrice de passage",
          "rang",
          "matrices semblables",
          "determinant",
          "laplace",
          "comatrice",
          "vandermonde",
          "cramer"
        ],
        "resume": "Relier applications linéaires et matrices (changements de bases, similitude, rang) et introduire récursivement les déterminants des matrices carrées, des familles de vecteurs et des endomorphismes.",
        "horsProgramme": [
          "Introduction par le groupe symétrique et la signature"
        ],
        "parties": [
          {
            "titre": "Matrices et applications linéaires",
            "contenus": [
              "Matrice $\\operatorname{Mat}_{e,f}(u)$ et $\\operatorname{Mat}_e(v)$, isomorphismes $\\mathcal{L}(E,F) \\simeq \\mathcal{M}_{n,p}(\\mathbb{K})$ et $\\mathcal{L}(E) \\simeq \\mathcal{M}_n(\\mathbb{K})$, matrice d'une composée et inversibilité.",
              "Application canoniquement associée à une matrice, noyau, image, rang, caractérisation de l'inversibilité, retour sur les systèmes linéaires (Cramer, compatibilité, invariance du rang par opérations élémentaires et transposition).",
              "Matrice de passage $P_e^{e'}$, formules de changement de base et matrices semblables."
            ],
            "capacites": [
              "Calculer le rang d'une matrice ou d'une application linéaire par opérations élémentaires et exploiter les formules de changement de base."
            ]
          },
          {
            "titre": "Déterminants",
            "contenus": [
              "Existence et unicité admises du déterminant d'une matrice carrée ($n$-linéaire en les lignes, nul si $\\operatorname{rg}(A)<n$, $\\det(I_n)=1$), motivation géométrique (aire, volume orientés).",
              "Effet des opérations élémentaires, développement de Laplace suivant une ligne ou une colonne, déterminant d'un produit et d'une transposée, caractérisation des matrices inversibles, comatrice, formules de Cramer et déterminant de Vandermonde.",
              "Déterminant $\\det_e(x_1,\\dots,x_n)$ d'une famille de vecteurs (caractérisation des bases, changement de base) et déterminant d'un endomorphisme (caractérisation des automorphismes)."
            ],
            "capacites": [
              "Calculer un déterminant par opérations élémentaires et développement de Laplace et exprimer l'inverse d'une matrice via sa comatrice."
            ]
          }
        ]
      },
      {
        "id": "pcsi-espaces-prehilbertiens",
        "period": "Seconde période",
        "titre": "Espaces préhilbertiens réels",
        "cat": "geometrie",
        "keywords": [
          "prehilbertien",
          "euclidien",
          "produit scalaire",
          "cauchy schwarz",
          "gram schmidt",
          "orthogonalite",
          "projection orthogonale",
          "bessel",
          "produit vectoriel"
        ],
        "resume": "Généraliser le produit scalaire aux espaces vectoriels réels, étudier l'orthogonalité et le procédé de Gram-Schmidt, et résoudre des problèmes de distance via la projection orthogonale.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Produit scalaire, norme associée",
            "contenus": [
              "Produit scalaire sur un $\\mathbb{R}$-espace vectoriel, espaces préhilbertiens et euclidiens.",
              "Exemples : produit scalaire canonique sur $\\mathbb{R}^n$ et produits scalaires intégraux sur $\\mathcal{C}([a,b],\\mathbb{R})$, $\\mathbb{R}[X]$ et $\\mathcal{C}_{2\\pi}(\\mathbb{R},\\mathbb{R})$.",
              "Norme associée, distance, inégalité de Cauchy-Schwarz et inégalité triangulaire (cas d'égalité), identités de polarisation et du parallélogramme."
            ],
            "capacites": [
              "Appliquer l'inégalité de Cauchy-Schwarz et les identités de polarisation aux produits scalaires finis ou intégraux."
            ]
          },
          {
            "titre": "Orthogonalité ; base orthogonale, orthonormale",
            "contenus": [
              "Orthogonalité de vecteurs et sous-espaces, $X^\\perp$, liberté d'une famille orthogonale de vecteurs non nuls et théorème de Pythagore.",
              "Algorithme d'orthonormalisation de Gram-Schmidt, existence de bases orthonormales en dimension finie (théorème de la base orthonormale incomplète), coordonnées, produit scalaire et norme dans une BON.",
              "Dans un espace euclidien orienté de dimension $3$ : déterminant en BON directe, produit mixte et produit vectoriel $u \\wedge v$ (coordonnées en BON directe)."
            ],
            "capacites": [
              "Orthonormaliser une famille libre par Gram-Schmidt et manipuler produit mixte et produit vectoriel en dimension $3$."
            ]
          },
          {
            "titre": "Projection orthogonale sur un sous-espace vectoriel de dimension finie",
            "contenus": [
              "Supplémentaire orthogonal $F^\\perp$ (dimension, vecteur normal à un hyperplan).",
              "Projection orthogonale $p_F$ sur un sous-espace $F$ de dimension finie (expression en BON ou par résolution d'un système linéaire d'orthogonalité).",
              "Distance $d(x,F) = \\|x - p_F(x)\\| = \\min_{y\\in F}\\|x-y\\|$, distance à l'hyperplan $\\operatorname{Vect}(u)^\\perp$ et inégalité de Bessel $\\|p_F(x)\\| \\le \\|x\\|$."
            ],
            "capacites": [
              "Calculer un projeté orthogonal et une distance à un sous-espace vectoriel en reliant point de vue géométrique et matriciel."
            ]
          }
        ]
      },
      {
        "id": "pcsi-integration-segment",
        "period": "Seconde période",
        "titre": "Intégration des fonctions continues sur un segment",
        "cat": "analyse",
        "keywords": [
          "integration",
          "segment",
          "fonctions en escalier",
          "sommes de riemann",
          "taylor lagrange",
          "taylor reste integral",
          "trapezes",
          "wallis"
        ],
        "resume": "Construire rigoureusement l'intégrale des fonctions continues sur un segment par encadrement avec des fonctions en escalier, établir le théorème fondamental et approfondir les méthodes de calcul et d'approximation.",
        "horsProgramme": [
          "Notion de continuité uniforme"
        ],
        "parties": [
          {
            "titre": "Fonctions en escalier et construction de l'intégrale",
            "contenus": [
              "Subdivision d'un segment, pas, espaces $\\mathcal{E}([a,b],\\mathbb{K})$ et $\\mathcal{C}([a,b],\\mathbb{K})$ (stabilité par combinaisons linéaires, produit et module).",
              "Approximation uniforme d'une fonction continue sur $[a,b]$ par une fonction en escalier (via la borne supérieure) ; encadrement par deux fonctions en escalier réelles.",
              "Intégrale d'une fonction en escalier puis intégrale d'une fonction continue réelle (par $\\sup$/$\\inf$) et extension au cas complexe."
            ],
            "capacites": [
              "Illustrer graphiquement l'encadrement d'une fonction continue par des fonctions en escalier et son lien avec l'aire."
            ]
          },
          {
            "titre": "Propriétés, sommes de Riemann et théorème fondamental",
            "contenus": [
              "Linéarité, additivité, positivité, valeur moyenne, nullité d'une fonction continue de signe constant d'intégrale nulle, relation de Chasles, cas $b \\le a$ et inégalité triangulaire.",
              "Sommes de Riemann pour $f \\in \\mathcal{C}([a,b],\\mathbb{K})$ (démonstration dans le cas $\\mathcal{C}^1$).",
              "Dérivabilité de $x \\mapsto \\int_a^x f(t)\\,dt$ et théorème fondamental du calcul intégral."
            ],
            "capacites": [
              "Reconnaître des sommes de Riemann pour calculer des limites de suites."
            ]
          },
          {
            "titre": "Formules intégrales, techniques de calcul et intégration numérique",
            "contenus": [
              "Inégalité des accroissements finis pour une fonction $\\mathcal{C}^1$, intégration par parties, formule de Taylor avec reste intégral et inégalité de Taylor-Lagrange.",
              "Changement de variable, intégrale de fonctions paires/impaires/périodiques, primitives de fonctions rationnelles simples, polynômes trigonométriques, paramétrage rationnel de $\\mathbb{U}\\setminus\\{-1\\}$ et intégrales de Wallis.",
              "Intégration numérique : méthodes des rectangles et des trapèzes (subdivisions dichotomiques, erreur admise en $O(1/n^2)$ pour une fonction $\\mathcal{C}^1$)."
            ],
            "capacites": [
              "Distinguer Taylor-Young (local) et Taylor global (reste intégral, Taylor-Lagrange) et programmer en Python la méthode des trapèzes."
            ]
          }
        ]
      },
      {
        "id": "pcsi-series-numeriques",
        "period": "Seconde période",
        "titre": "Séries numériques",
        "cat": "analyse",
        "keywords": [
          "series",
          "convergence",
          "series geometriques",
          "riemann",
          "dalembert",
          "leibniz",
          "convergence absolue",
          "developpement decimal",
          "sommation par parties"
        ],
        "resume": "Prolonger l'étude des suites par les séries numériques, en visant la maîtrise des séries à termes positifs, de la convergence absolue et des applications aux développements décimaux et aux probabilités discrètes.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Convergence et divergence",
            "contenus": [
              "Sommes partielles, convergence, divergence, somme et restes d'une série convergente.",
              "Terme général tendant vers $0$ (divergence grossière), espace vectoriel des séries convergentes et linéarité de la somme.",
              "Séries géométriques ($|z| < 1$) et lien suite-série via les séries télescopiques."
            ],
            "capacites": [
              "Identifier une divergence grossière et calculer la somme des séries géométriques et télescopiques."
            ]
          },
          {
            "titre": "Cas des séries à termes positifs",
            "contenus": [
              "Convergence par majoration des sommes partielles et invariance par permutation pour une série convergente à termes positifs.",
              "Critères de comparaison : comparaison terme à terme, logarithmique, règle de d'Alembert, domination $O$ et équivalence $\\sim$.",
              "Séries de Riemann et encadrement par des intégrales des sommes partielles de $\\sum f(k)$ pour $f$ monotone sur $\\mathbb{R}_+$."
            ],
            "capacites": [
              "Déterminer la nature d'une série à termes positifs et estimer ses sommes partielles ou restes à l'aide d'intégrales."
            ]
          },
          {
            "titre": "Séries à termes quelconques",
            "contenus": [
              "Séries alternées et critère spécial de Leibniz (signe et majoration des restes).",
              "Convergence absolue (implique la convergence), inégalité triangulaire, série exponentielle $e^z = \\sum_{n=0}^{+\\infty} \\frac{z^n}{n!}$, invariance par permutation (admis) et comparaison $u_n = O(v_n)$.",
              "Sommation des relations de comparaison, formule de sommation par parties, développement décimal propre d'un réel et approximation numérique de la somme d'une série."
            ],
            "capacites": [
              "Utiliser la convergence absolue, le critère de Leibniz ou la sommation par parties et encadrer le reste d'une série."
            ]
          }
        ]
      },
      {
        "id": "pcsi-fonctions-deux-variables",
        "period": "Seconde période",
        "titre": "Fonctions de deux variables",
        "cat": "analyse",
        "keywords": [
          "arcs parametres",
          "fonctions vectorielles",
          "derivees partielles",
          "gradient",
          "regle de la chaine",
          "chain rule",
          "plan tangent",
          "extremums",
          "point critique",
          "ouverts"
        ],
        "resume": "Introduire de manière pratique les fonctions d'une variable réelle à valeurs dans $\\mathbb{R}^2$, les arcs paramétrés plans et le calcul différentiel de classe $\\mathcal{C}^1$ sur les fonctions de deux variables.",
        "horsProgramme": [
          "Notion de fonction différentiable",
          "Développements théoriques supplémentaires sur la continuité sur $\\mathbb{R}^2$",
          "Pratique systématique du tracé d'arcs paramétrés"
        ],
        "parties": [
          {
            "titre": "Fonctions d'une variable réelle à valeurs dans $\\mathbb{R}^2$",
            "contenus": [
              "Dérivabilité, dérivée via les fonctions coordonnées, interprétation cinématique (vitesse, accélération).",
              "Linéarité de la dérivation, dérivée de $L \\circ f$, de $B(f,g)$ (produit scalaire et $\\|f\\|^2$) et de $f \\circ \\varphi$.",
              "Applications $n$ fois dérivables et de classe $\\mathcal{C}^n$, formule de Leibniz pour $B(f,g)$, composition $\\mathcal{C}^k$, développements limités et formule de Taylor-Young."
            ],
            "capacites": [
              "Dériver des applications à valeurs dans $\\mathbb{R}^2$ et appliquer la formule de Taylor-Young."
            ]
          },
          {
            "titre": "Notions sur les arcs paramétrés plans",
            "contenus": [
              "Arc paramétré de classe $\\mathcal{C}^k$ dans $\\mathbb{R}^2$, arc simple et support de l'arc.",
              "Points réguliers, singuliers et biréguliers ; tangente et normale en un point régulier.",
              "Étude locale et allure d'un arc paramétré en un point birégulier."
            ],
            "capacites": [
              "Étudier localement un arc paramétré en un point birégulier et réaliser des tracés avec Python."
            ]
          },
          {
            "titre": "Fonctions de deux variables",
            "contenus": [
              "Boules (ouvertes/fermées) pour la norme euclidienne de $\\mathbb{R}^2$, ouverts et continuité sur un ouvert.",
              "Dérivées partielles, classe $\\mathcal{C}^1$, dérivée directionnelle $D_v f$, DL d'ordre $1$ (plan tangent à $z=f(x,y)$) et gradient $\\nabla f$ (direction de plus grande pente).",
              "Règle de la chaîne (chain rule) pour $f(x(t),y(t))$ et $f(\\varphi(u,v),\\psi(u,v))$, orthogonalité du gradient aux lignes de niveau.",
              "Maximums/minimums locaux et globaux, points critiques d'une fonction $\\mathcal{C}^1$ sur un ouvert."
            ],
            "capacites": [
              "Calculer dérivées partielles, gradient, plan tangent, dérivées composées et rechercher des points critiques."
            ]
          }
        ]
      },
      {
        "id": "pcsi-probabilites-univers-quelconque",
        "period": "Seconde période",
        "titre": "Probabilités sur un univers quelconque, variables aléatoires discrètes",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "tribu",
          "sigma additivite",
          "variable aleatoire discrete",
          "geometrique",
          "poisson",
          "couple",
          "markov",
          "bienayme tchebychev",
          "loi faible grands nombres"
        ],
        "resume": "Introduire en seconde période le cadre général des espaces probabilisés $(\\Omega, \\mathcal{A}, P)$ et l'étude des variables aléatoires discrètes infinies, des couples de variables discrètes et des inégalités de convergence.",
        "horsProgramme": [
          "Définition générale de la convergence en probabilité",
          "Définition générale de la convergence en loi",
          "Problèmes théoriques sous-jacents à l'axiomatisation de $(\\Omega, \\mathcal{A}, P)$"
        ],
        "parties": [
          {
            "titre": "Espace probabilisé",
            "contenus": [
              "Ensembles dénombrables et au plus dénombrables (exemples : $\\mathbb{Z}$, parties infinies de $\\mathbb{N}$), tribu ($\\sigma$-algèbre) $\\mathcal{A}$, système complet fini ou dénombrable et tribu engendrée.",
              "Espace probabilisé $(\\Omega, \\mathcal{A}, P)$ ($\\sigma$-additivité), événements presque sûrs et négligeables, propriétés de limite monotone.",
              "Probabilité conditionnelle $P_A$, formules des probabilités composées et totales (système complet fini ou dénombrable) et indépendance mutuelle d'une famille d'événements."
            ],
            "capacites": [
              "Calculer des probabilités d'événements limites par continuité monotone et appliquer les probabilités totales dans le cas dénombrable."
            ]
          },
          {
            "titre": "Variables aléatoires, généralités",
            "contenus": [
              "Définition d'une variable aléatoire réelle $X$ sur $(\\Omega, \\mathcal{A})$, fonction de répartition $F_X$ et ses trois propriétés essentielles, loi $P_X$ (caractérisée par $F_X$).",
              "Indépendance mutuelle de variables aléatoires $X_1, \\dots, X_n$."
            ],
            "capacites": [
              "Manipuler la fonction de répartition et caractériser l'indépendance de variables aléatoires."
            ]
          },
          {
            "titre": "Variables aléatoires réelles discrètes",
            "contenus": [
              "Variables aléatoires de loi discrète ($X(\\Omega)$ fini ou dénombrable), système complet $(\\{X=x\\})_{x\\in X(\\Omega)}$, tribu engendrée $\\mathcal{A}_X$ et caractérisation de la loi par les $P(X=x)$.",
              "Variable aléatoire composée $Y = f(X)$."
            ],
            "capacites": [
              "Déterminer la loi d'une variable discrète et d'une fonction simple $f(X)$."
            ]
          },
          {
            "titre": "Espérance et variance dans le cas discret",
            "contenus": [
              "Espérance (par convergence absolue de $\\sum x_j P(X=x_j)$), linéarité, positivité, croissance, existence par domination, théorème de transfert et transformation affine.",
              "Variance $V(X)$ (convergence de $\\sum x_j^2 P(X=x_j)$), écart-type, formule de König-Huygens, $V(aX+b)=a^2V(X)$ et variable centrée réduite $X^*$."
            ],
            "capacites": [
              "Justifier l'existence et calculer l'espérance et la variance de variables discrètes infinies."
            ]
          },
          {
            "titre": "Lois discrètes infinies usuelles",
            "contenus": [
              "Retour sur les lois finies (certaine, Bernoulli, binomiale) et leurs fonctions de répartition.",
              "Loi géométrique $\\mathcal{G}(p)$ ($p \\in ]0,1[$, temps d'attente d'un premier succès), espérance et variance.",
              "Loi de Poisson $\\mathcal{P}(\\lambda)$ ($\\lambda > 0$), espérance et variance."
            ],
            "capacites": [
              "Modéliser des situations concrètes par des lois géométriques ou de Poisson et les simuler en Python."
            ]
          },
          {
            "titre": "Couples de variables aléatoires réelles discrètes",
            "contenus": [
              "Loi d'un couple $(X,Y)$ et indépendance de deux variables discrètes.",
              "Stabilité par somme indépendante des lois binomiales ($\\mathcal{B}(n_1,p)+\\mathcal{B}(n_2,p)$) et des lois de Poisson ($\\mathcal{P}(\\lambda_1)+\\mathcal{P}(\\lambda_2)$).",
              "Loi de $Z = g(X,Y)$ (cas simples : $\\min, \\max, X+Y$), théorème de transfert et espérance d'un produit de deux variables discrètes indépendantes."
            ],
            "capacites": [
              "Déterminer la loi d'un couple, lois marginales, somme ou extremums de deux variables discrètes."
            ]
          },
          {
            "titre": "Convergence et approximations",
            "contenus": [
              "Inégalité de Markov et inégalité de Bienaymé-Tchebychev.",
              "Loi faible des grands nombres (et cas de la loi binomiale).",
              "Approximation d'une loi binomiale $\\mathcal{B}(n, \\lambda/n)$ par une loi de Poisson $\\mathcal{P}(\\lambda)$."
            ],
            "capacites": [
              "Majorer des probabilités de déviation par Markov et Bienaymé-Tchebychev et justifier l'approximation de Poisson."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1sJhRebJ9-DE3jiqSA9x3AHT-FdnM-V7V/view?usp=sharing"
  },
  "tsi1": {
    "officialTitle": "Programme officiel de Mathématiques — Classe TSI 1 (Maroc)",
    "sections": [
      {
        "id": "tsi1-vocabulaire-ensembliste",
        "period": "Première période",
        "titre": "Vocabulaire ensembliste et méthodes de raisonnement",
        "cat": "algebre",
        "keywords": [
          "logique",
          "raisonnement",
          "quantificateurs",
          "implication",
          "equivalence",
          "recurrence",
          "absurde",
          "analyse-synthese",
          "ensembles",
          "applications",
          "injection",
          "surjection",
          "bijection"
        ],
        "resume": "Fixer progressivement le vocabulaire, les notations et les méthodes de raisonnement (connecteurs, quantificateurs, récurrence, ensembles et applications) nécessaires à l'argumentation et à la rédaction mathématique.",
        "horsProgramme": [
          "Toute étude systématique de la logique ou de la théorie des ensembles est hors programme.",
          "L'utilisation des quantificateurs et des symboles mathématiques en tant qu'abréviations est exclue.",
          "On ne construit pas $\\mathbb{N}$, on rappelle et utilise ses propriétés."
        ],
        "parties": [
          {
            "titre": "Logique, quantificateurs et modes de raisonnement",
            "contenus": [
              "Connecteurs logiques ET, OU ; implication, contraposition, équivalence, condition nécessaire, condition suffisante ; négation d'un énoncé.",
              "Quantificateurs universel $\\forall$ et existentiel $\\exists$ ; repérage des quantifications implicites.",
              "Raisonnement par disjonction des cas, par contraposition, par analyse-synthèse, par l'absurde ; utilisation d'un contre-exemple.",
              "Ensemble $\\mathbb{N}$ : toute partie non vide admet un plus petit élément, toute partie non vide majorée admet un plus grand élément ; raisonnements par récurrence (simple, double)."
            ],
            "capacites": [
              "Formuler la négation d'une proposition et distinguer directe, réciproque, contraposée et négation d'une implication.",
              "Rédiger avec rigueur sans utiliser les quantificateurs comme des abréviations.",
              "Utiliser l'analyse-synthèse pour mettre en évidence les notions de condition nécessaire et de condition suffisante."
            ]
          },
          {
            "titre": "Ensembles et applications",
            "contenus": [
              "Ensembles, appartenance, inclusion, ensemble vide $\\emptyset$, ensemble des parties $\\mathcal{P}(E)$.",
              "Opérations sur les parties : réunion, intersection, différence $A \\setminus B$, complémentaire $E \\setminus A$ (ou $\\overline{A}$, $A^c$, $\\complement_E A$) ; recouvrement disjoint, partition, produit cartésien fini.",
              "Application $f : E \\to F$, graphe, restriction $f|_A$, prolongement ; notations $\\mathcal{F}(E, F)$ et $F^E$ ; famille indexée par un ensemble non vide ; indicatrice $\\mathbf{1}_A$.",
              "Image directe $f(A)$, image réciproque $f^{-1}(B)$, composition ; injection, surjection, bijection, réciproque $f^{-1}$ ; composées d'injections, de surjections, de bijections et réciproque de la composée."
            ],
            "capacites": [
              "Distinguer appartenance et inclusion et manipuler les opérations ensemblistes.",
              "Vérifier l'existence et l'unicité de l'image de tout élément de l'ensemble de départ.",
              "Maîtriser la cohérence des notations $f^{-1}(B)$ et $f^{-1}$ pour une bijection."
            ]
          }
        ]
      },
      {
        "id": "tsi1-nombres-complexes",
        "period": "Première période",
        "titre": "Nombres complexes : calculs algébriques et applications géométriques",
        "cat": "algebre",
        "keywords": [
          "nombres complexes",
          "conjugue",
          "module",
          "argument",
          "trigonometrie",
          "euler",
          "moivre",
          "exponentielle complexe",
          "racines n-iemes",
          "equation second degre",
          "similitudes directes",
          "affixe"
        ],
        "resume": "Consolider et approfondir l'étude algébrique de $\\mathbb{C}$, l'exponentielle complexe et la trigonométrie, ainsi que l'interprétation géométrique des complexes pour résoudre des problèmes de géométrie plane.",
        "horsProgramme": [
          "Aucun résultat théorique sur la construction de $\\mathbb{C}$ à partir de $\\mathbb{R}^2$.",
          "L'étude générale des similitudes indirectes est hors programme."
        ],
        "parties": [
          {
            "titre": "Nombres complexes, conjugaison et module",
            "contenus": [
              "Parties réelle $\\operatorname{Re}(z)$ et imaginaire $\\operatorname{Im}(z)$ ; opérations et propriétés.",
              "Conjugaison, compatibilité avec les opérations, interprétation géométrique ; affixe d'un point et d'un vecteur du plan identifié à $\\mathbb{C}$.",
              "Module : $|z|^2 = z\\overline{z}$, module d'un produit et d'un quotient, inégalité triangulaire et cas d'égalité."
            ],
            "capacites": [
              "Interpréter géométriquement $|z - z'|$ comme une distance (cercle, disque).",
              "Utiliser l'identification du plan affine euclidien muni d'un repère orthonormé direct à $\\mathbb{C}$."
            ]
          },
          {
            "titre": "Nombres complexes de module 1 et trigonométrie",
            "contenus": [
              "Cercle trigonométrique $\\mathbb{U}$, définition de $e^{it} = \\cos t + i\\sin t$ et relation $e^{i(s+t)} = e^{is}e^{it}$.",
              "Formules d'addition $\\cos(a \\pm b)$, $\\sin(a \\pm b)$, $\\tan(a \\pm b)$ et de duplication ; formules avec $\\pi \\pm \\theta$, $\\frac{\\pi}{2} \\pm \\theta$ et angles usuels.",
              "Équations et inéquations trigonométriques simples.",
              "Formules d'Euler, technique de l'angle moitié ($1 \\pm e^{it}$, $e^{is} \\pm e^{it}$) et formule de Moivre."
            ],
            "capacites": [
              "Retrouver rapidement les formules produit-somme et somme-produit, ainsi que $\\cos\\theta$ et $\\sin\\theta$ en fonction de $\\tan(\\theta/2)$.",
              "Linéariser des puissances de fonctions circulaires et exprimer $\\cos(nt)$, $\\sin(nt)$, $\\sum_{k=0}^n \\cos(kt)$ et $\\sum_{k=0}^n \\sin(kt)$."
            ]
          },
          {
            "titre": "Forme trigonométrique, équations algébriques et exponentielle complexe",
            "contenus": [
              "Forme trigonométrique $re^{it}$ ($r > 0$), arguments, arguments d'un produit et d'un quotient, coordonnées polaires, congruence modulo $2\\pi$ ; transformation de $a\\cos t + b\\sin t$ en $A\\cos(t - \\varphi)$.",
              "Factorisation d'un polynôme complexe par $z - a$ ; équations du second degré dans $\\mathbb{C}$ (somme et produit des racines, racines carrées sous forme algébrique).",
              "Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un complexe non nul, représentation géométrique.",
              "Exponentielle complexe $e^z = e^{\\operatorname{Re}(z)}e^{i\\operatorname{Im}(z)}$, $e^{z+z'} = e^z e^{z'}$, résolution de $\\exp(z) = a$."
            ],
            "capacites": [
              "Interpréter géométriquement la multiplication par $e^{i\\theta}$.",
              "Déterminer le module et les arguments de $e^z$ et résoudre $\\exp(z) = \\exp(z')$."
            ]
          },
          {
            "titre": "Interprétation géométrique des nombres complexes",
            "contenus": [
              "Interprétation géométrique du module et de l'argument de $\\frac{c - a}{b - a}$ ($a, b, c \\in \\mathbb{C}$, $b \\neq a$, $c \\neq a$).",
              "Applications $z \\mapsto az + b$ : similitudes directes (translations, homothéties, rotations, cas général).",
              "Interprétation géométrique de la conjugaison : réflexions du plan."
            ],
            "capacites": [
              "Traduire alignement, orthogonalité et cocyclicité à l'aide des nombres complexes.",
              "Reconnaître les transformations planes associées à $z \\mapsto az + b$ et à la conjugaison."
            ]
          }
        ]
      },
      {
        "id": "tsi1-complements-calcul-algebrique",
        "period": "Première période",
        "titre": "Compléments de calcul algébrique",
        "cat": "algebre",
        "keywords": [
          "sommes",
          "produits",
          "telescopage",
          "sommes doubles",
          "factorielle",
          "coefficients binomiaux",
          "pascal",
          "binome de newton",
          "systemes lineaires",
          "pivot de gauss"
        ],
        "resume": "Acquérir une aisance dans la manipulation des sommes et produits finis (dont la formule du binôme) et maîtriser la résolution de systèmes linéaires en petite dimension par l'algorithme du pivot de Gauss.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Sommes et produits de nombres complexes",
            "contenus": [
              "Somme $\\sum_{i \\in I} a_i$ et produit $\\prod_{i \\in I} a_i$ d'une famille finie (y compris $I = \\emptyset$), télescopage, changement d'indices, regroupement de termes.",
              "Sommes doubles et sommes triangulaires sur un sous-ensemble fini de $\\mathbb{N}^2$ ; produit de deux sommes finies.",
              "Suites arithmétiques et géométriques, sommes usuelles $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$, $\\sum_{k=0}^n q^k$ et factorisation de $a^n - b^n$.",
              "Factorielle $n!$, coefficients binomiaux $\\binom{n}{p}$, symétrie, relation de Pascal et formule du binôme de Newton dans $\\mathbb{C}$."
            ],
            "capacites": [
              "Manipuler les symboles $\\sum$ et $\\prod$ avec des changements d'indices et sommes doubles.",
              "Démontrer la formule du binôme par récurrence et programmer le calcul des coefficients binomiaux via la relation de Pascal en Python."
            ]
          },
          {
            "titre": "Systèmes linéaires en petite dimension",
            "contenus": [
              "Système linéaire à coefficients réels ou complexes de 2 ou 3 équations à 2 ou 3 inconnues.",
              "Algorithme du pivot de Gauss et opérations élémentaires sur les lignes ($L_i \\leftrightarrow L_j$, $L_i \\leftarrow \\alpha L_i$ avec $\\alpha \\neq 0$, $L_i \\leftarrow L_i + \\lambda L_j$ avec $i \\neq j$)."
            ],
            "capacites": [
              "Interpréter géométriquement un système linéaire comme intersection de droites dans $\\mathbb{R}^2$ ou de plans dans $\\mathbb{R}^3$.",
              "Résoudre efficacement tout système $2\\times 2$ ou $3\\times 3$ par la méthode du pivot."
            ]
          }
        ]
      },
      {
        "id": "tsi1-geometrie-plan-espace",
        "period": "Première période",
        "titre": "Géométrie élémentaire du plan et de l'espace",
        "cat": "geometrie",
        "keywords": [
          "geometrie",
          "plan",
          "espace",
          "repere",
          "coordonnees polaires",
          "barycentre",
          "produit scalaire",
          "determinant",
          "produit vectoriel",
          "produit mixte",
          "droite",
          "cercle",
          "sphere",
          "projection orthogonale",
          "distance"
        ],
        "resume": "Formaliser les outils vectoriels et métriques du plan et de l'espace euclidiens (repères, barycentre, produit scalaire, déterminant, produit vectoriel et produit mixte) en liaison avec les sciences physiques et industrielles.",
        "horsProgramme": [
          "Toute théorie générale sur la notion d'espace vectoriel est exclue à ce stade."
        ],
        "parties": [
          {
            "titre": "Cas du plan",
            "contenus": [
              "Repère cartésien, orthonormé, orthonormé direct, changement de repère ; repère polaire $(\\vec{u}(\\theta), \\vec{v}(\\theta))$ et coordonnées polaires dans $\\mathbb{R}^2$.",
              "Vocabulaire linéaire préparatoire (famille libre/liée, colinéarité) ; systèmes de points pondérés et barycentre (jusqu'à 4 points, isobarycentre).",
              "Produit scalaire : définition géométrique, bilinéarité, symétrie, expression en base orthonormale, projection orthogonale ; déterminant $[\\vec{u}, \\vec{v}]$ en base orthonormée directe, bilinéarité, antisymétrie, colinéarité et aire orientée.",
              "Droite (vecteur directeur/normal, équations cartésienne et paramétrique, intersection, distance d'un point à une droite), cercle (équation cartésienne, paramétrique) et transformations affines (translation, rotation, homothétie, réflexion)."
            ],
            "capacites": [
              "Passer des coordonnées polaires aux coordonnées cartésiennes et mesurer un angle non orienté.",
              "Déterminer le centre et le rayon d'un cercle, calculer la distance d'un point à une droite et représenter analytiquement les transformations affines usuelles."
            ]
          },
          {
            "titre": "Cas de l'espace",
            "contenus": [
              "Orientation de l'espace, repère cartésien, orthonormé, orthonormé direct, changement de repère ; vecteurs colinéaires et coplanaires.",
              "Produit scalaire : définition géométrique, bilinéarité, symétrie, expression en base orthonormale.",
              "Produit vectoriel $\\vec{u} \\wedge \\vec{v}$ : définition géométrique, bilinéarité, antisymétrie, expression en b.o.n.d. ; produit mixte $[\\vec{u}, \\vec{v}, \\vec{w}] = (\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w}$, trilinéarité, antisymétrie, volume du parallélépipède.",
              "Plan et droite de l'espace (équations cartésiennes et paramétriques, intersection de deux plans), projeté orthogonal et distance à un plan ou une droite ; sphère et intersection sphère-plan."
            ],
            "capacites": [
              "Tester la colinéarité via le produit vectoriel et la coplanarité via le produit mixte.",
              "Obtenir un vecteur directeur d'une droite définie par deux plans, calculer la distance d'un point à un plan ou une droite et étudier l'intersection sphère-plan."
            ]
          }
        ]
      },
      {
        "id": "tsi1-reels-suites",
        "period": "Première période",
        "titre": "Nombres réels et suites numériques",
        "cat": "analyse",
        "keywords": [
          "nombres reels",
          "valeur absolue",
          "partie entiere",
          "borne superieure",
          "borne inferieure",
          "intervalle",
          "suites numeriques",
          "limite",
          "suite monotone",
          "suites adjacentes",
          "suite extraite",
          "suites arithmetico-geometriques",
          "recurrence lineaire ordre 2"
        ],
        "resume": "Énoncer les propriétés fondamentales de $\\mathbb{R}$ (notamment l'axiome de la borne supérieure) et étudier les propriétés qualitatives et quantitatives des suites numériques réelles et complexes.",
        "horsProgramme": [
          "La définition axiomatique des corps et la construction de $\\mathbb{R}$ sont hors programme."
        ],
        "parties": [
          {
            "titre": "Nombres réels",
            "contenus": [
              "Entiers relatifs, rationnels, réels, irrationnels ; $\\mathbb{R}$ corps commutatif totalement ordonné ; majorations/minorations et inéquations.",
              "Valeur absolue, inégalités triangulaires, propriété d'Archimède, partie entière $\\lfloor x \\rfloor$ et approximations décimales à $10^{-n}$.",
              "Majorant, minorant, maximum, minimum ; caractérisation des intervalles et segments $[a, b]$.",
              "Borne supérieure $\\sup X$ et borne inférieure $\\inf X$ : caractérisation et axiome de la borne supérieure."
            ],
            "capacites": [
              "Maîtriser les encadrements, tableaux de signes et inégalités avec valeurs absolues.",
              "Utiliser la caractérisation de $\\sup X$ et $\\inf X$ à l'aide de $\\varepsilon$."
            ]
          },
          {
            "titre": "Suites numériques",
            "contenus": [
              "Modes de définition, opérations, suites bornées, monotones ; limite finie ou infinie, unicité, opérations sur les limites et formes indéterminées.",
              "Stabilité des inégalités larges, convergence par encadrement, divergence par minoration/majoration, théorème de la limite monotone, théorème des suites adjacentes et dichotomie.",
              "Suites extraites : caractérisation séquentielle de $\\sup X$ et convergence simultanée de $(u_{2n})$ et $(u_{2n+1})$ ; brève extension aux suites complexes.",
              "Suites arithmétiques, géométriques, arithmético-géométriques ($u_{n+1} = a u_n + b$) et récurrentes linéaires homogènes d'ordre 2 à coefficients constants (équation caractéristique, cas complexe et réel)."
            ],
            "capacites": [
              "Utiliser les suites extraites pour démontrer la divergence d'une suite.",
              "Déterminer le terme général d'une suite arithmético-géométrique ou récurrente linéaire homogène d'ordre 2."
            ]
          }
        ]
      },
      {
        "id": "tsi1-limites-continuite",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, limites et continuité",
        "cat": "analyse",
        "keywords": [
          "fonctions",
          "graphe",
          "parite",
          "periodicite",
          "limites",
          "continuite",
          "prolongement par continuite",
          "tvi",
          "valeurs intermediaires",
          "bornes atteintes",
          "monotonie",
          "bijection",
          "dichotomie"
        ],
        "resume": "Maîtriser les propriétés locales (limites, caractérisation séquentielle, prolongement) et globales (TVI, théorème des bornes atteintes, bijection continue monotone) des fonctions continues d'une variable réelle.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur les fonctions",
            "contenus": [
              "Ensemble de définition, représentation graphique, transformations simples du graphe ($f(x)+a$, $f(x+a)$, $f(a-x)$, $f(ax)$, $af(x)$).",
              "Parité, imparité, périodicité et réduction du domaine d'étude.",
              "Opérations ($f+g$, $fg$, $g \\circ f$, $\\max(f,g)$, $\\min(f,g)$), monotonie et fonctions bornées."
            ],
            "capacites": [
              "Interpréter géométriquement parité, périodicité, monotonie et caractère borné sur le graphe."
            ]
          },
          {
            "titre": "Limites et continuité",
            "contenus": [
              "Limite finie ou infinie en un point $a \\in \\overline{\\mathbb{R}}$, unicité, limites à droite et à gauche, limite sur $I \\setminus \\{a\\}$.",
              "Caractérisation séquentielle de la limite, opérations algébriques, composition, conservation des inégalités larges, encadrement et théorème de la limite monotone.",
              "Continuité en un point, à droite, à gauche, prolongement par continuité, opérations et composition ; extension aux fonctions à valeurs complexes.",
              "Continuité sur un intervalle : théorème des valeurs intermédiaires (et dichotomie), théorème des bornes atteintes (image d'un segment), continuité et stricte monotonie (bijection réciproque continue)."
            ],
            "capacites": [
              "Utiliser les $\\varepsilon$ et $\\eta$ ainsi que la caractérisation séquentielle pour établir des propriétés locales.",
              "Résoudre numériquement $f(x) = 0$ par dichotomie et justifier l'existence et la continuité d'une réciproque."
            ]
          }
        ]
      },
      {
        "id": "tsi1-derivation-suites-recurrentes",
        "period": "Première période",
        "titre": "Fonctions de la variable réelle, dérivation",
        "cat": "analyse",
        "keywords": [
          "derivation",
          "derivee",
          "tangente",
          "extremum",
          "rolle",
          "accroissements finis",
          "lipschitzienne",
          "classe ck",
          "leibniz",
          "suites recurrentes",
          "point fixe",
          "vitesse de convergence",
          "newton"
        ],
        "resume": "Maîtriser les théorèmes fondamentaux de la dérivation (Rolle, égalité et inégalité des accroissements finis, classe $\\mathcal{C}^k$) et les appliquer à l'étude des fonctions et des suites récurrentes $u_{n+1} = f(u_n)$.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Fonctions dérivables",
            "contenus": [
              "Dérivabilité en un point, à gauche, à droite ; lien avec la continuité et développement limité d'ordre 1 ; tangente et vitesse instantanée.",
              "Opérations sur les dérivées (somme, produit, quotient, composée, réciproque) ; extremum local et point critique ; théorème de Rolle et égalité des accroissements finis.",
              "Inégalité des accroissements finis et fonctions $k$-lipschitziennes ; caractérisation des fonctions constantes, monotones et strictement monotones.",
              "Dérivées d'ordre supérieur, classe $\\mathcal{C}^k$ ($k \\in \\mathbb{N} \\cup \\{+\\infty\\}$), formule de Leibniz ; extension aux fonctions complexes (IAF pour les fonctions de classe $\\mathcal{C}^1$)."
            ],
            "capacites": [
              "Démontrer les propriétés des fonctions dérivables et appliquer le théorème de Rolle à l'existence de zéros.",
              "Maîtriser les inégalités des accroissements finis dans le cas réel et complexe."
            ]
          },
          {
            "titre": "Suites récurrentes",
            "contenus": [
              "Intervalle stable par $f$, point fixe, suite définie par $u_{n+1} = f(u_n)$ : si $(u_n)$ converge vers $a$ et $f$ est continue en $a$, alors $f(a) = a$.",
              "Étude de convergence lorsque $f$ est monotone (signe de $f(x)-x$) ou contractante ($k$-lipschitzienne avec $0 \\leqslant k < 1$).",
              "Vitesse de convergence (lente, géométrique, quadratique) et mise en pratique de la méthode de Newton dans des cas simples."
            ],
            "capacites": [
              "Déterminer la monotonie de $(u_n)$ à l'aide des variations de $f$ et du signe de $f(x)-x$.",
              "Estimer le nombre d'itérations nécessaires pour une précision donnée et programmer la recherche de point fixe."
            ]
          }
        ]
      },
      {
        "id": "tsi1-fonctions-usuelles-convexes",
        "period": "Première période",
        "titre": "Fonctions usuelles, fonctions convexes",
        "cat": "analyse",
        "keywords": [
          "fonctions usuelles",
          "exponentielle",
          "logarithme",
          "puissances",
          "croissances comparees",
          "trigonometrie",
          "hyperboliques",
          "arcsin",
          "arccos",
          "arctan",
          "argsinh",
          "argcosh",
          "argtanh",
          "convexite",
          "jensen",
          "inegalites"
        ],
        "resume": "Mener l'étude complète d'une fonction, maîtriser les fonctions usuelles (exponentielles, logarithmes, puissances, circulaires, hyperboliques et leurs réciproques) ainsi que les fonctions convexes et les inégalités associées.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur l'étude d'une fonction",
            "contenus": [
              "Réduction du domaine d'étude (symétries, périodicités), tableau de variations, recherche d'extremums et obtention d'inégalités.",
              "Asymptotes, tracé du graphe et tracé du graphe de la fonction réciproque."
            ],
            "capacites": [
              "Mener de façon autonome le plan complet d'étude et de représentation graphique d'une fonction."
            ]
          },
          {
            "titre": "Fonctions usuelles",
            "contenus": [
              "Fonctions $\\exp$, $\\ln$, $\\log_{10}$, $\\log_2$ et fonctions puissances $x \\mapsto x^\\alpha$ sur $]0, +\\infty[$ (et entières sur $\\mathbb{R}^*$), relations fonctionnelles et croissances comparées.",
              "Fonctions trigonométriques circulaires ($\\sin, \\cos, \\tan$) et hyperboliques ($\\sinh, \\cosh, \\tanh$), fonction $\\theta \\mapsto e^{i\\theta}$.",
              "Fonctions réciproques : $\\arcsin, \\arccos, \\arctan$ et $\\operatorname{arcsinh}, \\operatorname{arccosh}, \\operatorname{arctanh}$ (notations internationales standard)."
            ],
            "capacites": [
              "Connaître dérivées, variations, limites, formules d'addition et graphes des fonctions usuelles et de leurs réciproques."
            ]
          },
          {
            "titre": "Fonctions convexes",
            "contenus": [
              "Définition d'une fonction convexe ou concave sur un intervalle $I$, interprétation géométrique et inégalité de Jensen.",
              "Caractérisations : position par rapport aux cordes, inégalité des pentes, caractérisation des fonctions convexes dérivables (position par rapport aux tangentes) et deux fois dérivables.",
              "Applications : inégalités de Cauchy-Schwarz, de Young et inégalité arithmético-géométrique."
            ],
            "capacites": [
              "Utiliser la convexité et l'inégalité de Jensen pour établir des inégalités classiques."
            ]
          }
        ]
      },
      {
        "id": "tsi1-primitives-edl",
        "period": "Première période",
        "titre": "Primitives et équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "primitives",
          "integration par parties",
          "changement de variable",
          "equations differentielles",
          "premier ordre",
          "variation de la constante",
          "second ordre",
          "coefficients constants",
          "cauchy",
          "raccordement",
          "rc",
          "rl",
          "rlc"
        ],
        "resume": "Mettre en œuvre les techniques pratiques de calcul de primitives et d'intégrales, et résoudre les équations différentielles linéaires du premier ordre et du second ordre à coefficients constants en lien avec la physique et les SII.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Calcul de primitives",
            "contenus": [
              "Primitives d'une fonction continue sur un intervalle, description de l'ensemble des primitives ; lien $\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)$ et dérivée de $x \\mapsto \\int_a^x f(t)\\,\\mathrm{d}t$.",
              "Primitives usuelles : puissances, exponentielle, logarithme, circulaires, hyperboliques, $x \\mapsto e^{ax}\\cos(bx)$, $x \\mapsto e^{ax}\\sin(bx)$ et $x \\mapsto \\frac{1}{ax^2+bx+c}$.",
              "Intégration par parties (fonctions de classe $\\mathcal{C}^1$) et changement de variable ($\\varphi$ de classe $\\mathcal{C}^1$)."
            ],
            "capacites": [
              "Reconnaître les dérivées de fonctions composées et utiliser les complexes pour primitiver $e^{ax}\\cos(bx)$ et $e^{ax}\\sin(bx)$.",
              "Utiliser un changement de variable affine pour exploiter symétries, périodicité ou se ramener à $[0, 1]$ ou $[-1, 1]$."
            ]
          },
          {
            "titre": "Équations différentielles linéaires",
            "contenus": [
              "Équation linéaire du premier ordre $y' + a(x)y = b(x)$ ($a, b$ continues sur $I$ à valeurs dans $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$) : équation homogène, principe de superposition, méthode de variation de la constante, expression intégrale, problème de Cauchy (existence et unicité).",
              "Cas des équations non résolues $a(x)y' + b(x)y = c(x)$ avec annulation éventuelle de $a$ : recollement/raccordement de solutions et solutions maximales.",
              "Équation linéaire du second ordre à coefficients constants $y'' + ay' + by = f(x)$ : équation caractéristique (cas réel et complexe), second membre $\\alpha e^{\\lambda x}$, $\\beta\\cos(\\omega x)$, $\\beta\\sin(\\omega x)$ ou $P(x)e^{\\lambda x}$, problème de Cauchy (existence et unicité admises).",
              "Équations $y'' \\pm \\omega^2 y = 0$ ($\\omega > 0$) et modélisation des circuits RC, RL, LC, RLC et systèmes mécaniques linéaires."
            ],
            "capacites": [
              "Déterminer rapidement une solution particulière pour des seconds membres exponentiels, trigonométriques ou polynôme-exponentielle.",
              "Traiter des exemples de raccordement de solutions et interpréter régime libre/forcé, transitoire/établi."
            ]
          }
        ]
      },
      {
        "id": "tsi1-calcul-matriciel-systemes",
        "period": "Première période",
        "titre": "Calcul matriciel et systèmes d'équations linéaires",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "produit matriciel",
          "transposee",
          "matrices elementaires",
          "inversible",
          "groupe lineaire",
          "symetrique",
          "antisymetrique",
          "diagonale",
          "triangulaire",
          "pivot de gauss-jordan",
          "matrice echelonnee",
          "rang",
          "systemes lineaires",
          "famille libre",
          "famille generatrice"
        ],
        "resume": "Introduire le calcul matriciel dans $\\mathcal{M}_{n,p}(\\mathbb{K})$ et $\\mathcal{M}_n(\\mathbb{K})$ et résoudre les systèmes linéaires généraux par l'algorithme de Gauss-Jordan en articulant les registres matriciel, algébrique et vectoriel dans $\\mathbb{K}^n$.",
        "horsProgramme": [
          "La définition axiomatique des groupes (pour $\\mathrm{GL}_n(\\mathbb{K})$) est hors programme.",
          "L'équivalence formelle générale des caractérisations de liberté/génération dans un cadre abstrait n'est pas un attendu à ce stade."
        ],
        "parties": [
          {
            "titre": "Calcul matriciel",
            "contenus": [
              "Ensemble $\\mathcal{M}_{n,p}(\\mathbb{K})$ ($K = \\mathbb{R}$ ou $\\mathbb{C}$), combinaisons linéaires, matrices élémentaires, symbole de Kronecker $\\delta_{i,j}$, produit matriciel (bilinéarité, associativité, interprétation par lignes/colonnes).",
              "Transposée $^tA$ (ou $A^T$), opérations sur les transposées ; opérations élémentaires sur les lignes et colonnes interprétées en produits de matrices élémentaires.",
              "Matrices carrées $\\mathcal{M}_n(\\mathbb{K})$ : identité $I_n$, matrices scalaires, diviseurs de zéro, nilpotentes, diagonales, triangulaires supérieures/inférieures, symétriques $\\mathcal{S}_n(\\mathbb{K})$, antisymétriques $\\mathcal{A}_n(\\mathbb{K})$, binôme de Newton pour deux matrices qui commutent.",
              "Matrices inversibles et groupe linéaire $\\mathrm{GL}_n(\\mathbb{K})$, inverse d'un produit, d'une transposée, d'une matrice diagonale ou triangulaire ; calcul de $A^{-1}$ par opérations élémentaires."
            ],
            "capacites": [
              "Calculer des puissances de matrices (binôme de Newton, nilpotence) et reconnaître l'effet matriciel des opérations élémentaires.",
              "Inverser une matrice carrée par la méthode de Gauss-Jordan sur $(A \\mid I_n)$ ou par résolution de $AX = Y$."
            ]
          },
          {
            "titre": "Systèmes d'équations linéaires et familles de vecteurs de Kn",
            "contenus": [
              "Traduction matricielle $AX = B$, matrice augmentée $(A \\mid B)$, système homogène $AX = 0$, condition de compatibilité et structure des solutions ($X_0 + Y$).",
              "Opérations élémentaires, matrices équivalentes par lignes ($A \\sim_L A'$), matrice échelonnée et échelonnée réduite par lignes (unicité admise), formulation matricielle de l'algorithme de Gauss-Jordan.",
              "Inconnues principales et paramètres, nombre de pivots et rang $\\operatorname{rg}(A)$, cas des systèmes carrés ; instabilité numérique liée aux erreurs d'arrondis.",
              "Application à $\\mathbb{K}^n$ : $\\operatorname{Vect}(u_1, \\dots, u_p)$, familles libres/liées et génératrices caractérisées via $AX = 0$, $AX = B$ et $\\operatorname{rg}(A)$."
            ],
            "capacites": [
              "Échelonner et réduire une matrice par lignes pour déterminer son rang, résoudre un système ou inverser une matrice.",
              "Déterminer un système d'équations linéaires de $\\operatorname{Vect}(u_1, \\dots, u_p)$ et interpréter géométriquement dans $\\mathbb{R}^2$ et $\\mathbb{R}^3$."
            ]
          }
        ]
      },
      {
        "id": "tsi1-polynomes-fractions",
        "period": "Seconde période",
        "titre": "Polynômes et fractions rationnelles",
        "cat": "algebre",
        "keywords": [
          "polynomes",
          "degre",
          "division euclidienne",
          "horner",
          "racine",
          "multiplicite",
          "polynome scinde",
          "derivee formelle",
          "taylor",
          "d'alembert-gauss",
          "irreductible",
          "fractions rationnelles",
          "elements simples"
        ],
        "resume": "Étudier les propriétés algébriques et analytiques des polynômes de $\\mathbb{K}[X]$ ainsi que la décomposition en éléments simples des fractions rationnelles dans des situations simples pour le calcul d'intégrales, de dérivées ou de sommes.",
        "horsProgramme": [
          "La construction formelle de $\\mathbb{K}[X]$ est hors programme.",
          "Les fonctions symétriques élémentaires sont hors programme.",
          "Les démonstrations du théorème de d'Alembert-Gauss et de la décomposition en éléments simples sont hors programme."
        ],
        "parties": [
          {
            "titre": "Polynômes à coefficients dans K",
            "contenus": [
              "Ensemble $\\mathbb{K}[X]$ ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$), $\\mathbb{K}_n[X]$, degré ($\\deg(0) = -\\infty$), coefficient dominant, polynôme unitaire, opérations sur les degrés et composition.",
              "Divisibilité, théorème et algorithme de la division euclidienne ; fonction polynomiale associée, algorithme de Horner, détermination d'un polynôme par sa fonction polynomiale.",
              "Racines, caractérisation par divisibilité, majoration du nombre de racines par le degré, multiplicité, polynôme scindé, relations somme et produit des racines.",
              "Dérivée formelle, formule de Leibniz, formule de Taylor polynomiale, caractérisation de la multiplicité par les dérivées successives.",
              "Théorème de d'Alembert-Gauss, polynômes irréductibles et décomposition en facteurs irréductibles dans $\\mathbb{C}[X]$ (dont $X^n - 1$) et dans $\\mathbb{R}[X]$ (conjugaison des racines complexes)."
            ],
            "capacites": [
              "Effectuer une division euclidienne et évaluer efficacement un polynôme par l'algorithme de Horner.",
              "Factoriser un polynôme dans $\\mathbb{C}[X]$ et $\\mathbb{R}[X]$ et utiliser les dérivées successives pour déterminer la multiplicité d'une racine."
            ]
          },
          {
            "titre": "Fractions rationnelles et décomposition en éléments simples",
            "contenus": [
              "Fractions rationnelles à coefficients dans $\\mathbb{K}$, fonction rationnelle associée.",
              "Degré, partie entière, zéros, pôles et leurs multiplicités.",
              "Décomposition en éléments simples sur $\\mathbb{C}$ et sur $\\mathbb{R}$ dans le cas de pôles simples (la forme est fournie en cas de pôle multiple ou facteur quadratique irréductible)."
            ],
            "capacites": [
              "Décomposer en éléments simples des fractions rationnelles simples pour calculer des primitives ou des dérivées $n$-ièmes."
            ]
          }
        ]
      },
      {
        "id": "tsi1-developpements-limites",
        "period": "Seconde période",
        "titre": "Développements limités, calcul asymptotique",
        "cat": "analyse",
        "keywords": [
          "developpements limites",
          "calcul asymptotique",
          "negligeabilite",
          "domination",
          "equivalence",
          "petit o",
          "grand o",
          "taylor-young",
          "forme indeterminee",
          "asymptote",
          "position relative",
          "extremum local",
          "developpement asymptotique"
        ],
        "resume": "Maîtriser les relations de comparaison pour les suites et les fonctions ainsi que le calcul des développements limités afin de lever des formes indéterminées, étudier localement fonctions et courbes, et obtenir des développements asymptotiques simples.",
        "horsProgramme": [
          "La division selon les puissances croissantes est hors programme.",
          "La notion d'échelle de comparaison est hors programme.",
          "Aucun résultat général n'est exigible sur le développement limité d'une composée."
        ],
        "parties": [
          {
            "titre": "Relations de comparaison pour les suites et les fonctions",
            "contenus": [
              "Domination $O$, négligeabilité $o$ et équivalence $\\sim$ pour les suites et les fonctions en $a \\in \\overline{\\mathbb{R}}$ ; équivalence avec $u_n - v_n = o(v_n)$.",
              "Croissances comparées des suites ($\\ln^\\beta(n), n^\\alpha, e^{\\gamma n}$) et des fonctions ($\\ln^\\beta(x), x^\\alpha, e^{\\gamma x}$ en $+\\infty$ et en $0$).",
              "Règles de manipulation, opérations algébriques sur les équivalents (produit, quotient, puissances), obtention par encadrement, propriétés conservées (signe, limite)."
            ],
            "capacites": [
              "Déterminer des équivalents simples pour calculer des limites ou étudier des signes.",
              "Ramener l'étude locale en $a \\neq 0$ à l'étude en $0$ via $h \\mapsto f(a+h)$."
            ]
          },
          {
            "titre": "Développements limités et calcul asymptotique",
            "contenus": [
              "Développement limité (DL) à l'ordre $n$, unicité des coefficients, troncature, parité/imparité, forme normalisée, DL d'ordre 1 et dérivabilité.",
              "Opérations sur les DL : combinaison linéaire, produit, quotient, composée sur des exemples simples, primitivation ; formule de Taylor-Young pour les fonctions de classe $\\mathcal{C}^n$.",
              "DL usuels en $0$ à tout ordre de $\\exp, \\sin, \\cos, \\sinh, \\cosh, \\ln(1+x), \\frac{1}{1+x}, (1+x)^\\alpha$, et à l'ordre $3$ de $\\tan$ et $\\arctan$.",
              "Applications : levée de formes indéterminées, prolongement $\\mathcal{C}^1$, position relative courbe-tangente, asymptotes, condition nécessaire et suffisante d'extremum local à l'ordre $2$, exemples de développements asymptotiques (réciproques, équations à paramètre, suites)."
            ],
            "capacites": [
              "Prévoir l'ordre d'un DL à l'aide de la forme normalisée et éviter les erreurs de troncature.",
              "Exploiter les DL pour déterminer tangentes, points d'inflexion, branches asymptotiques et extremums locaux."
            ]
          }
        ]
      },
      {
        "id": "tsi1-espaces-vectoriels",
        "period": "Seconde période",
        "titre": "Espaces vectoriels",
        "cat": "algebre",
        "keywords": [
          "espaces vectoriels",
          "sous-espace vectoriel",
          "vect",
          "somme directe",
          "supplementaires",
          "famille libre",
          "famille generatrice",
          "base",
          "coordonnees",
          "dimension finie",
          "base extraite",
          "base incomplete",
          "grassmann",
          "rang"
        ],
        "resume": "Généraliser les notions géométriques du plan et de l'espace aux espaces vectoriels sur $\\mathbb{R}$ ou $\\mathbb{C}$, définir la dimension finie via le théorème de la base incomplète et calculer des dimensions par paramétrisation ou équations.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Généralités sur les espaces vectoriels",
            "contenus": [
              "Structure de $\\mathbb{K}$-espace vectoriel ; espaces de référence $\\mathbb{K}^n$, $\\mathbb{K}[X]$, $\\mathcal{M}_{n,p}(\\mathbb{K})$, $E^A$ (dont $\\mathbb{K}^A, \\mathbb{K}^{\\mathbb{N}}$) et produit fini d'espaces vectoriels.",
              "Sous-espaces vectoriels (caractérisation, intersection, $\\operatorname{Vect}(x_1, \\dots, x_p)$, solutions d'un système linéaire homogène, droites et plans de $\\mathbb{R}^2, \\mathbb{R}^3$, $\\mathbb{K}_n[X]$).",
              "Somme de deux sous-espaces $F + G$, somme directe $F \\oplus G$ (unicité de l'écriture) et sous-espaces supplémentaires.",
              "Familles finies libres, liées, génératrices ; bases canoniques de $\\mathbb{K}^n, \\mathcal{M}_{n,p}(\\mathbb{K}), \\mathbb{K}_n[X]$, bases de polynômes à degrés échelonnés, coordonnées $\\operatorname{Mat}_\\mathcal{B}(x)$ et base adaptée à $F \\oplus G$."
            ],
            "capacites": [
              "Passer du registre géométrique (sous-espaces, supplémentaires) au registre algébrique (équations, paramétrisations).",
              "Justifier la liberté d'une famille de polynômes de degrés échelonnés."
            ]
          },
          {
            "titre": "Espaces vectoriels de dimension finie",
            "contenus": [
              "Existence de bases pour un espace de dimension finie : théorème de la base extraite et théorème de la base incomplète.",
              "Dimension d'un espace de dimension finie ; dimensions de $\\mathbb{K}^n, \\mathbb{K}_n[X], \\mathcal{M}_{n,p}(\\mathbb{K})$ et des espaces de solutions d'équations différentielles ou récurrences linéaires homogènes.",
              "Dans un espace de dimension $n$, caractérisation d'une base comme famille libre ou génératrice de $n$ vecteurs.",
              "Dimension d'un sous-espace vectoriel (cas d'égalité), formule de Grassmann, existence d'un supplémentaire et caractérisation dimensionnelle, rang d'une famille finie $\\operatorname{rg}(x_1, \\dots, x_n)$."
            ],
            "capacites": [
              "Utiliser l'algorithme de Gauss pour calculer un rang, extraire une base ou compléter une famille libre en une base.",
              "Majorer ou minorer un rang et utiliser la formule de Grassmann pour démontrer la supplémentarité."
            ]
          }
        ]
      },
      {
        "id": "tsi1-applications-lineaires",
        "period": "Seconde période",
        "titre": "Applications linéaires",
        "cat": "algebre",
        "keywords": [
          "applications lineaires",
          "noyau",
          "image",
          "isomorphisme",
          "endomorphisme",
          "automorphisme",
          "projecteur",
          "symetrie",
          "theoreme du rang",
          "equation lineaire"
        ],
        "resume": "Fournir le cadre algébrique et géométrique des applications linéaires entre $\\mathbb{K}$-espaces vectoriels et maîtriser le théorème du rang sous toutes ses formes ainsi que la structure des solutions d'une équation linéaire.",
        "horsProgramme": [
          "La définition axiomatique des groupes (pour $\\mathrm{GL}(E)$) est hors programme.",
          "La notion de sous-espace affine d'un espace vectoriel est hors programme en TSI 1."
        ],
        "parties": [
          {
            "titre": "Généralités sur les applications linéaires",
            "contenus": [
              "Applications linéaires, espace vectoriel $\\mathcal{L}(E, F)$, composition (bilinéarité), détermination sur une base ; isomorphismes et caractérisation par l'image d'une base.",
              "Image directe et réciproque d'un sous-espace, noyau $\\operatorname{Ker} u$ et image $\\operatorname{Im} u$, caractérisations de l'injectivité et de la surjectivité.",
              "Endomorphismes $\\mathcal{L}(E)$, homothéties $\\lambda\\,\\mathrm{id}_E$, automorphismes et groupe linéaire $\\mathrm{GL}(E)$.",
              "Projecteurs et symétries : définitions géométriques et caractérisations par $p^2 = p$ et $s^2 = \\mathrm{id}_E$."
            ],
            "capacites": [
              "Représenter géométriquement projecteurs et symétries en dimension 2 et 3.",
              "Déterminer $\\operatorname{Ker} u$ et $\\operatorname{Im} u$ à partir d'une famille génératrice de $E$."
            ]
          },
          {
            "titre": "Applications linéaires et dimension finie",
            "contenus": [
              "Applications linéaires de rang fini $\\operatorname{rg}(u)$, inégalité $\\operatorname{rg}(v \\circ u) \\leqslant \\min(\\operatorname{rg}(u), \\operatorname{rg}(v))$, invariance par isomorphisme.",
              "Classification par la dimension : $\\dim \\mathcal{L}(E, F) = \\dim E \\times \\dim F$ ; équivalence injectivité / surjectivité / bijectivité lorsque $\\dim E = \\dim F$ ; inversibilité à gauche/droite d'un endomorphisme.",
              "Détermination d'une application linéaire sur une décomposition $E = E_1 \\oplus E_2$.",
              "Théorème du rang (forme géométrique via un supplémentaire de $\\operatorname{Ker} u$ et $\\dim E = \\dim \\operatorname{Ker} u + \\operatorname{rg}(u)$) et équation linéaire $u(x) = a$."
            ],
            "capacites": [
              "Appliquer le théorème du rang sous ses formes dimensionnelle et géométrique.",
              "Décrire les solutions de $u(x) = a$ sous la forme $x_0 + \\operatorname{Ker} u$ en lien avec les systèmes, EDL et suites."
            ]
          }
        ]
      },
      {
        "id": "tsi1-representations-matricielles",
        "period": "Seconde période",
        "titre": "Représentations matricielles",
        "cat": "algebre",
        "keywords": [
          "matrice d'une application lineaire",
          "rang d'une matrice",
          "noyau d'une matrice",
          "image d'une matrice",
          "matrice de passage",
          "changement de base",
          "matrices semblables",
          "systeme de cramer"
        ],
        "resume": "Établir les correspondances entre applications linéaires et matrices dans des bases choisies, relier le rang d'une matrice à celui de l'application canoniquement associée et exploiter les formules de changement de base.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Matrice d'une application linéaire dans des bases",
            "contenus": [
              "Matrice d'une famille de vecteurs dans une base, matrice $\\operatorname{Mat}_{e,f}(u)$ d'une application linéaire et $\\operatorname{Mat}_e(v)$ d'un endomorphisme.",
              "Coordonnées de $u(x)$ via le produit matriciel ; isomorphismes $\\mathcal{L}(E, F) \\simeq \\mathcal{M}_{n,p}(\\mathbb{K})$ et $\\mathcal{L}(E) \\simeq \\mathcal{M}_n(\\mathbb{K})$.",
              "Matrice d'une composée, lien entre matrices inversibles et isomorphismes, matrice de la réciproque."
            ],
            "capacites": [
              "Traduire une application linéaire en matrice (ex. similitude $z \\mapsto (a+ib)z$ dans la base $(1, i)$ de $\\mathbb{C}$ sur $\\mathbb{R}$) et réciproquement."
            ]
          },
          {
            "titre": "Application linéaire canoniquement associée à une matrice ; rang d'une matrice",
            "contenus": [
              "Application linéaire canoniquement associée à $A \\in \\mathcal{M}_{n,p}(\\mathbb{K})$ (identification $\\mathcal{M}_{n,1}(\\mathbb{K}) \\simeq \\mathbb{K}^n$).",
              "Noyau $\\operatorname{Ker}(A)$ et image $\\operatorname{Im}(A)$ (engendrée par les colonnes, équations de $\\operatorname{Im}(A)$ par échelonnement, équations de $\\operatorname{Ker}(A)$ via les lignes).",
              "Caractérisations de l'inversibilité d'une matrice carrée ($\\operatorname{Ker}(A)=\\{0\\}$, $\\operatorname{Im}(A)=\\mathbb{K}^n$, $\\operatorname{rg}(A)=n$, inversibilité à gauche ou à droite)."
            ],
            "capacites": [
              "Déterminer des équations de $\\operatorname{Im}(A)$ et une base de $\\operatorname{Ker}(A)$ par échelonnement."
            ]
          },
          {
            "titre": "Retour sur les systèmes linéaires",
            "contenus": [
              "Système homogène vu comme noyau de $A$ ($\\dim \\operatorname{Ker}(A) = p - r$) ; compatibilité de $AX = B$ ($B \\in \\operatorname{Im}(A)$) et systèmes de Cramer.",
              "Invariance du rang par opérations élémentaires et égalité entre rang des colonnes, rang des lignes ($\\operatorname{rg}(A) = \\operatorname{rg}(^tA)$ admis), nombre de pivots et rang de l'application canonique."
            ],
            "capacites": [
              "Calculer le rang d'une matrice ou d'une application linéaire par l'algorithme de Gauss."
            ]
          },
          {
            "titre": "Changements de bases",
            "contenus": [
              "Matrice de passage $P_e^{e'}$ d'une base $e$ à une base $e'$, inversibilité et inverse $P_{e'}^e$.",
              "Effet d'un changement de base sur les coordonnées d'un vecteur ($X = P X'$), sur la matrice d'une application linéaire ($B = Q^{-1} A P$) et d'un endomorphisme ($B = P^{-1} A P$).",
              "Matrices semblables et interprétation géométrique."
            ],
            "capacites": [
              "Choisir un couple de bases ou une base adaptée pour obtenir une représentation matricielle simple d'une application linéaire ou d'un endomorphisme."
            ]
          }
        ]
      },
      {
        "id": "tsi1-integration-segment",
        "period": "Seconde période",
        "titre": "Intégration des fonctions continues sur un segment",
        "cat": "analyse",
        "keywords": [
          "integration",
          "integrale",
          "subdivision",
          "fonction en escalier",
          "sommes de riemann",
          "theoreme fondamental",
          "primitive",
          "integration par parties",
          "changement de variable",
          "taylor reste integral",
          "taylor-lagrange",
          "wallis",
          "trapezes",
          "rectangles"
        ],
        "resume": "Construire rigoureusement l'intégrale d'une fonction continue sur un segment via l'approximation par des fonctions en escalier, établir le théorème fondamental et approfondir les méthodes de calcul exact et approché.",
        "horsProgramme": [
          "La notion de continuité uniforme est hors programme (l'approximation par des fonctions en escalier utilise l'axiome de la borne supérieure)."
        ],
        "parties": [
          {
            "titre": "Construction de l'intégrale et propriétés",
            "contenus": [
              "Subdivision d'un segment, pas, espaces $\\mathcal{E}([a,b], \\mathbb{K})$ et $\\mathcal{C}([a,b], \\mathbb{K})$ ; théorème d'approximation uniforme à $\\varepsilon$ près par des fonctions en escalier.",
              "Intégrale d'une fonction en escalier puis d'une fonction continue (cas réel puis extension complexe) ; linéarité, additivité, positivité, stricte positivité pour une fonction continue positive non nulle, valeur moyenne.",
              "Relation de Chasles, extension à $b \\leqslant a$, inégalité triangulaire et sommes de Riemann."
            ],
            "capacites": [
              "Interpréter géométriquement l'intégrale et les sommes de Riemann et utiliser ces dernières pour calculer des limites de sommes."
            ]
          },
          {
            "titre": "Théorème fondamental, formules de Taylor et calcul intégral",
            "contenus": [
              "Dérivabilité de $x \\mapsto \\int_a^x f(t)\\,\\mathrm{d}t$, théorème fondamental du calcul intégral, inégalité des accroissements finis.",
              "Intégration par parties, formule de Taylor avec reste intégral à l'ordre $n$ et inégalité de Taylor-Lagrange.",
              "Changement de variable (parité, imparité, périodicité), décomposition en éléments simples, linéarisation trigonométrique, paramétrage rationnel de $\\mathbb{U} \\setminus \\{-1\\}$, intégrales de Wallis.",
              "Intégration numérique : méthodes des rectangles et des trapèzes (erreur en $O(1/n^2)$ admise pour la classe $\\mathcal{C}^1$)."
            ],
            "capacites": [
              "Distinguer formule de Taylor-Young (locale) et formules de Taylor globales (reste intégral, Taylor-Lagrange).",
              "Programmer la méthode des trapèzes en Python avec subdivisions dichotomiques."
            ]
          }
        ]
      },
      {
        "id": "tsi1-denombrement",
        "period": "Seconde période",
        "titre": "Dénombrement",
        "cat": "probabilites",
        "keywords": [
          "denombrement",
          "cardinal",
          "ensemble fini",
          "p-listes",
          "arrangements",
          "permutations",
          "combinaisons",
          "coefficients binomiaux",
          "pascal",
          "binome"
        ],
        "resume": "Présenter les notions de base du dénombrement des ensembles finis et initier aux techniques élémentaires de la combinatoire en préparation au calcul des probabilités.",
        "horsProgramme": [
          "Tout fondement théorique des notions d'entier naturel et de cardinal est hors programme.",
          "L'utilisation systématique de bijections n'est pas un attendu du programme.",
          "La formule du crible est hors programme dans cette section."
        ],
        "parties": [
          {
            "titre": "Cardinal d'un ensemble fini et dénombrements usuels",
            "contenus": [
              "Cardinal d'un ensemble fini ($|A|, \\operatorname{Card}(A), \\#A$), cardinal d'une partie, caractérisation des bijections entre ensembles finis de même cardinal.",
              "Cardinal d'une réunion disjointe ou quelconque de deux ensembles finis, d'une différence, du complémentaire, d'un produit fini, de l'ensemble des applications $F^E$ et de $\\mathcal{P}(E)$.",
              "Nombre de $p$-listes (ou $p$-uplets), de $p$-uplets d'éléments distincts (injections), de permutations ($n!$) et de $p$-combinaisons $\\binom{n}{p}$.",
              "Interprétation combinatoire de $\\binom{n}{p} = \\binom{n}{n-p}$, $\\sum_{k=0}^n \\binom{n}{k} = 2^n$ et démonstrations combinatoires des formules de Pascal et du binôme."
            ],
            "capacites": [
              "Modéliser une situation de comptage en reconnaissant $p$-listes, injections, permutations ou combinaisons."
            ]
          }
        ]
      },
      {
        "id": "tsi1-probabilites-univers-fini",
        "period": "Seconde période",
        "titre": "Probabilité sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "univers fini",
          "evenement",
          "systeme complet",
          "equiprobabilite",
          "poincare",
          "probabilite conditionnelle",
          "probabilites totales",
          "bayes",
          "independance",
          "variable aleatoire",
          "fonction de repartition",
          "esperance",
          "variance",
          "ecart-type",
          "koenig-huygens",
          "bernoulli",
          "binomiale",
          "loi uniforme"
        ],
        "resume": "Formaliser les probabilités sur un univers fini $(\\Omega, \\mathcal{P}(\\Omega), \\mathbb{P})$, maîtriser le conditionnement et l'indépendance, et étudier les variables aléatoires finies ainsi que les lois usuelles.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Espace probabilisable fini",
            "contenus": [
              "Expérience aléatoire, issues, univers fini $\\Omega$, événements $\\mathcal{P}(\\Omega)$, espace probabilisable $(\\Omega, \\mathcal{P}(\\Omega))$.",
              "Opérations sur les événements (contraire, intersection, réunion, certain, impossible), lien avec les connecteurs logiques.",
              "Événements incompatibles, incompatibles deux à deux, système complet d'événements (partition finie de $\\Omega$)."
            ],
            "capacites": [
              "Modéliser une expérience aléatoire simple et traduire des assertions en événements."
            ]
          },
          {
            "titre": "Espace probabilisé fini",
            "contenus": [
              "Probabilité $\\mathbb{P} : \\mathcal{P}(\\Omega) \\to [0, 1]$ additive avec $\\mathbb{P}(\\Omega) = 1$, espace probabilisé $(\\Omega, \\mathcal{P}(\\Omega), \\mathbb{P})$.",
              "Détermination par $(\\mathbb{P}(\\{\\omega\\}))_{\\omega \\in \\Omega}$, cas de l'équiprobabilité.",
              "Formule du crible de Poincaré (limitée au cas de 2 ou 3 événements)."
            ],
            "capacites": [
              "Calculer la probabilité d'un événement dans un cadre équiprobable ou à l'aide de la formule du crible."
            ]
          },
          {
            "titre": "Probabilité conditionnelle, indépendance",
            "contenus": [
              "Probabilité conditionnelle $\\mathbb{P}_B(A) = \\frac{\\mathbb{P}(A \\cap B)}{\\mathbb{P}(B)}$ (avec $\\mathbb{P}(B) > 0$), qui définit une probabilité sur $\\mathcal{P}(\\Omega)$.",
              "Formule des probabilités composées, formule des probabilités totales et formule de Bayes.",
              "Indépendance de deux événements ; indépendance mutuelle d'une famille finie d'événements (distinction avec l'indépendance deux à deux) et stabilité par passage au complémentaire."
            ],
            "capacites": [
              "Choisir un système complet d'événements pertinent pour appliquer les formules des probabilités totales ou de Bayes."
            ]
          },
          {
            "titre": "Variables aléatoires réelles",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$, système complet associé, loi $\\mathbb{P}_X$, fonction de répartition $F_X$ (fonction en escalier caractérisant la loi), somme et composée $f(X)$.",
              "Espérance $\\mathbb{E}(X)$ (linéarité, positivité, croissance, $\\mathbb{E}(XY) = \\mathbb{E}(X)\\mathbb{E}(Y)$ si indépendance), théorème de transfert, variable centrée.",
              "Variance $V(X)$, formule de Koenig-Huygens $V(X) = \\mathbb{E}(X^2) - (\\mathbb{E}(X))^2$, écart-type $\\sigma(X)$, $V(aX+b) = a^2V(X)$, variable centrée réduite $X^*$.",
              "Lois usuelles : loi certaine, loi de Bernoulli $\\mathcal{B}(p)$, loi binomiale $\\mathcal{B}(n, p)$, loi uniforme discrète $\\mathcal{U}(\\llbracket a, b \\rrbracket)$ (espérance et variance)."
            ],
            "capacites": [
              "Déterminer la loi, l'espérance et la variance d'une variable aléatoire et reconnaître les lois de Bernoulli, binomiale et uniforme.",
              "Utiliser Python pour simuler des variables aléatoires et expérimenter sur des modèles probabilistes simples."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1IAEiLOr1m2_w1B-7fDaxdYoic6yxUK7Z/view?usp=sharing"
  },
  "tsi2": {
    "officialTitle": "Programme officiel de Mathématiques — Classe TSI 2 (Maroc)",
    "sections": [
      {
        "id": "tsi2-rappels-complements-algebre",
        "period": "Première période",
        "titre": "Rappels et compléments sur les espaces vectoriels, les endomorphismes et les matrices",
        "cat": "algebre",
        "keywords": [
          "algebre lineaire",
          "famille denombrable",
          "polynomes echelonnes",
          "somme directe",
          "hyperplan",
          "projecteur",
          "symetrie",
          "matrice symetrique",
          "matrice antisymetrique",
          "matrices semblables",
          "trace",
          "matrices par blocs",
          "sous-espace stable",
          "polynome annulateur"
        ],
        "resume": "Consolider l'algèbre linéaire de TSI 1, introduire les sommes finies de sous-espaces, projecteurs, symétries, hyperplans, trace, matrices par blocs, sous-espaces stables et polynômes de matrices en articulant points de vue géométrique et matriciel.",
        "horsProgramme": [
          "Pour $r \\geqslant 3$, toute caractérisation d'une somme directe autre que l'unicité de la décomposition est hors programme.",
          "La notion de matrices équivalentes et l'étude des classes de similitude sont hors programme.",
          "La démonstration concernant le produit de matrices par blocs n'est pas exigible."
        ],
        "parties": [
          {
            "titre": "Familles dénombrables de vecteurs",
            "contenus": [
              "Combinaison linéaire d'une famille indexée par un ensemble dénombrable $I$, famille libre, génératrice, base.",
              "Base canonique de $\\mathbb{K}[X]$ ; liberté et base formée par une famille de polynômes de degrés échelonnés $(\\deg P_k = k)_{k \\in \\mathbb{N}}$."
            ],
            "capacites": [
              "Étendre les résultats de TSI 1 sur les familles finies au cas des familles dénombrables, notamment dans $\\mathbb{K}[X]$."
            ]
          },
          {
            "titre": "Produit et somme d'espaces vectoriels",
            "contenus": [
              "Produit fini d'espaces vectoriels et dimension en dimension finie.",
              "Somme d'une famille finie $F_1 + \\dots + F_r$ de sous-espaces, somme directe $F_1 \\oplus \\dots \\oplus F_r$ (unicité de la décomposition, caractérisation par la décomposition du vecteur nul), base adaptée.",
              "Hyperplan en dimension finie $n$ (sous-espace de dimension $n - 1$, équations, caractérisation par supplémentaire de dimension $1$)."
            ],
            "capacites": [
              "Obtenir une décomposition en somme directe par fractionnement d'une base et interpréter les hyperplans en dimension 2 et 3."
            ]
          },
          {
            "titre": "Projecteurs et symétries",
            "contenus": [
              "Projecteurs et symétries associés à deux sous-espaces supplémentaires, matrice dans une base adaptée.",
              "Caractérisations algébriques par $p \\circ p = p$ et $s \\circ s = \\mathrm{id}_E$."
            ],
            "capacites": [
              "Déterminer les éléments caractéristiques (image, noyau ou sous-espaces propres) d'un projecteur ou d'une symétrie."
            ]
          },
          {
            "titre": "Matrices et endomorphismes",
            "contenus": [
              "Décomposition $\\mathcal{M}_n(\\mathbb{K}) = \\mathcal{S}_n(\\mathbb{K}) \\oplus \\mathcal{A}_n(\\mathbb{K})$ ; matrices semblables, puissances de matrices semblables.",
              "Trace d'une matrice carrée ($\\operatorname{Tr}(^tA) = \\operatorname{Tr}(A)$, $\\operatorname{Tr}(AB) = \\operatorname{Tr}(BA)$, invariance par similitude) et d'un endomorphisme (trace d'un projecteur égale à son rang).",
              "Opérations sur les matrices par blocs de tailles compatibles (combinaison linéaire, produit, transposition).",
              "Sous-espace stable par un endomorphisme $u$, endomorphisme induit $u_F$, traduction matricielle triangulaire/diagonale par blocs ; stabilité de $\\operatorname{Ker} u$ et $\\operatorname{Im} u$ par $v$ si $uv = vu$ ; polynôme de matrice et utilisation d'un polynôme annulateur pour l'inversibilité."
            ],
            "capacites": [
              "Interpréter une matrice triangulaire ou diagonale par blocs en termes de sous-espaces stables et réciproquement.",
              "Exploiter un polynôme annulateur pour décider de l'inversibilité d'une matrice et calculer son inverse."
            ]
          }
        ]
      },
      {
        "id": "tsi2-determinants",
        "period": "Première période",
        "titre": "Déterminants",
        "cat": "algebre",
        "keywords": [
          "determinant",
          "laplace",
          "operations elementaires",
          "cramer",
          "inversibilite",
          "determinant d'un endomorphisme",
          "aire orientee",
          "volume oriente"
        ],
        "resume": "Introduire le déterminant d'une matrice carrée de façon récursive, puis celui d'une famille de vecteurs et d'un endomorphisme, en reliant caractérisation de l'inversibilité, opérations élémentaires et interprétation géométrique.",
        "horsProgramme": [
          "L'existence et l'unicité de l'application déterminant sont admises pour $n \\geqslant 4$."
        ],
        "parties": [
          {
            "titre": "Déterminants d'une matrice carrée",
            "contenus": [
              "Existence et caractérisation du déterminant $\\det(A)$ (multilinéarité par rapport aux lignes, nullité si $\\operatorname{rg}(A) < n$, $\\det(I_n) = 1$) et $\\det(\\lambda A) = \\lambda^n \\det(A)$.",
              "Effet des opérations élémentaires sur les lignes (échange, dilatation, transvection) et sur les colonnes.",
              "Développement de Laplace suivant une colonne ou une ligne ; déterminants d'ordre $2$ et $3$, et des matrices triangulaires.",
              "Multiplicativité $\\det(AB) = \\det(A)\\det(B)$, invariance par transposition $\\det(^tA) = \\det(A)$, caractérisation de l'inversibilité ($\\det(A) \\neq 0$), déterminant de $A^{-1}$ et formules de Cramer."
            ],
            "capacites": [
              "Calculer un déterminant efficacement en combinant opérations élémentaires et développement de Laplace."
            ]
          },
          {
            "titre": "Déterminants d'une famille de vecteurs, d'un endomorphisme",
            "contenus": [
              "Déterminant $\\det_e(x_1, \\dots, x_n)$ dans une base $e$ : caractérisation des bases ($\\det_e(x_1, \\dots, x_n) \\neq 0$) et interprétation en aire orientée ($\\mathbb{R}^2$) ou volume orienté ($\\mathbb{R}^3$).",
              "Déterminant d'un endomorphisme $\\det(u)$ (indépendance de la base), $\\det(v \\circ u) = \\det(v)\\det(u)$ et caractérisation des automorphismes."
            ],
            "capacites": [
              "Tester si une famille de $n$ vecteurs est une base et si un endomorphisme est un automorphisme à l'aide du déterminant."
            ]
          }
        ]
      },
      {
        "id": "tsi2-reduction",
        "period": "Première période",
        "titre": "Réduction des endomorphismes et des matrices carrées",
        "cat": "algebre",
        "keywords": [
          "reduction",
          "valeur propre",
          "vecteur propre",
          "sous-espace propre",
          "spectre",
          "polynome caracteristique",
          "multiplicite",
          "diagonalisation",
          "diagonalisable",
          "trigonalisation",
          "trigonalisable",
          "puissance de matrice",
          "recurrence lineaire"
        ],
        "resume": "Acquérir les concepts de la réduction en dimension finie (éléments propres, polynôme caractéristique, critères de diagonalisation et de trigonalisation) pour résoudre des problèmes d'algèbre, d'analyse et de géométrie.",
        "horsProgramme": [
          "Tout développement sur les polynômes d'endomorphisme ou de matrice est hors programme.",
          "Le théorème de Cayley-Hamilton est hors programme.",
          "La notion de valeur spectrale est hors programme.",
          "La technique générale de trigonalisation et la démonstration de la caractérisation par polynôme caractéristique scindé sont hors programme."
        ],
        "parties": [
          {
            "titre": "Éléments propres d'un endomorphisme, d'une matrice carrée",
            "contenus": [
              "Droite stable, valeur propre, vecteur propre (non nul), sous-espace propre, spectre $\\operatorname{Sp}(u)$ (cardinal au plus $n$) ; stabilité des sous-espaces propres par un endomorphisme commutant avec $u$.",
              "Somme directe de sous-espaces propres associés à des valeurs propres distinctes ; liberté d'une famille de vecteurs propres associés à des valeurs propres distinctes.",
              "Toute valeur propre d'un polynôme annulateur $P(u) = 0$ est racine de $P$ ; cas des projecteurs et symétries.",
              "Extension aux matrices ($MX = \\lambda X$), lien avec l'endomorphisme canonique, invariance du spectre par similitude."
            ],
            "capacites": [
              "Déterminer les éléments propres d'une matrice carrée ou d'un endomorphisme et exploiter un polynôme annulateur."
            ]
          },
          {
            "titre": "Polynôme caractéristique",
            "contenus": [
              "Polynôme caractéristique $\\chi_u(\\lambda) = \\det(\\lambda\\,\\mathrm{id}_E - u)$ et $\\chi_A(\\lambda) = \\det(\\lambda I_n - A)$, coefficients de degrés $0$ et $n - 1$, invariance par transposition et par similitude.",
              "Les valeurs propres sont les racines de $\\chi_u$ dans $\\mathbb{K}$ ; multiplicité d'une valeur propre et majoration $1 \\leqslant \\dim E_\\lambda(u) \\leqslant m(\\lambda)$."
            ],
            "capacites": [
              "Calculer $\\chi_A$, identifier ses termes extrêmes via la trace et le déterminant, et en déduire les valeurs propres avec leurs multiplicités."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées diagonalisables",
            "contenus": [
              "Définition d'un endomorphisme diagonalisable et d'une matrice diagonalisable (semblable à une matrice diagonale) ; lien entre les deux.",
              "Critères : $\\bigoplus_{\\lambda \\in \\operatorname{Sp}(u)} E_\\lambda(u) = E$ ; $\\chi_u$ scindé sur $\\mathbb{K}$ et $\\dim E_\\lambda(u) = m(\\lambda)$ pour tout $\\lambda \\in \\operatorname{Sp}(u)$.",
              "Condition suffisante : $n$ valeurs propres distinctes en dimension $n$ ; cas des projecteurs et symétries."
            ],
            "capacites": [
              "Étudier la diagonalisabilité et diagonaliser effectivement une matrice ou un endomorphisme (en pratique pour $n = 2$ ou $3$)."
            ]
          },
          {
            "titre": "Endomorphismes et matrices carrées trigonalisables",
            "contenus": [
              "Définition d'un endomorphisme et d'une matrice trigonalisable.",
              "Critère (admis) : trigonalisable sur $\\mathbb{K}$ si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$ ; toute matrice de $\\mathcal{M}_n(\\mathbb{C})$ est trigonalisable.",
              "Expression de la trace et du déterminant comme somme et produit des valeurs propres comptées avec multiplicité lorsque $\\chi_u$ est scindé."
            ],
            "capacites": [
              "Trigonaliser des exemples simples en petite dimension avec indication."
            ]
          },
          {
            "titre": "Application de la réduction",
            "contenus": [
              "Calcul des puissances $A^n = P B^n P^{-1}$ d'une matrice diagonalisable.",
              "Résolution de systèmes récurrents $X_{n+1} = A X_n$ ($X_n = A^n X_0$) et des récurrences linéaires homogènes à coefficients constants (dont l'ordre $2$ via l'équation caractéristique)."
            ],
            "capacites": [
              "Traduire matriciellement une récurrence linéaire et utiliser la réduction pour calculer $A^n$ et $X_n$."
            ]
          }
        ]
      },
      {
        "id": "tsi2-fonctions-vectorielles-arcs",
        "period": "Première période",
        "titre": "Fonctions vectorielles d'une variable réelle, arcs paramétrés",
        "cat": "geometrie",
        "keywords": [
          "fonctions vectorielles",
          "derivee vectorielle",
          "bilineaire",
          "leibniz",
          "taylor-young",
          "arcs parametres",
          "courbe parametree",
          "tangente",
          "normale",
          "point regulier",
          "point stationnaire",
          "inflexion",
          "rebroussement",
          "biregulier",
          "longueur d'arc",
          "branches infinies"
        ],
        "resume": "Étendre la dérivation et la formule de Taylor-Young aux fonctions à valeurs dans $\\mathbb{R}^2$ ou $\\mathbb{R}^3$, formaliser l'étude locale et globale des arcs paramétrés (tangente, normale, branches infinies, longueur) et leur interprétation cinématique.",
        "horsProgramme": [
          "L'étude locale en un point où tous les vecteurs dérivés successifs sont nuls est hors programme.",
          "Les notions d'abscisse curviligne et de paramétrage admissible sont hors programme."
        ],
        "parties": [
          {
            "titre": "Dérivation d'une fonction d'une variable réelle à valeurs dans R² ou R³",
            "contenus": [
              "Continuité, dérivabilité en un point (à droite, à gauche), dérivation composante par composante ; vitesse et accélération.",
              "Linéarité, dérivée de $L \\circ f$ ($L$ linéaire), dérivée de $B(f, g)$ ($B$ bilinéaire : produit scalaire, norme au carré, déterminant, produit vectoriel, produit mixte) et de $f \\circ \\varphi$.",
              "Fonctions de classe $\\mathcal{C}^k$ ($1 \\leqslant k \\leqslant +\\infty$), formule de Leibniz, formule de Taylor-Young et développements limités."
            ],
            "capacites": [
              "Dériver efficacement produits scalaires, produits vectoriels, déterminants et composées, et développer une fonction vectorielle par Taylor-Young."
            ]
          },
          {
            "titre": "Arcs paramétrés",
            "contenus": [
              "Arc paramétré de classe $\\mathcal{C}^k$ ($k \\in \\mathbb{N}^*$), support, multiplicité d'un point ; tangente comme limite des sécantes et caractérisation par le premier vecteur dérivé non nul.",
              "Paramètre régulier, tangente et normale (dans le plan) en un point régulier ; point stationnaire, point d'inflexion, point de rebroussement, point birégulier et position locale par rapport à la tangente.",
              "Construction d'arcs plans (réduction par symétries et périodicité, DL locaux, branches infinies) et longueur d'un arc paramétré de classe $\\mathcal{C}^1$."
            ],
            "capacites": [
              "Étudier et tracer un arc paramétré plan en exploitant symétries, développements limités et asymptotiques.",
              "Calculer la tangente, la normale et la longueur d'un arc de classe $\\mathcal{C}^1$."
            ]
          }
        ]
      },
      {
        "id": "tsi2-integration-intervalle",
        "period": "Première période",
        "titre": "Intégration des fonctions continues sur un intervalle",
        "cat": "analyse",
        "keywords": [
          "integrale generalisee",
          "integrale impropre",
          "convergence",
          "integrabilite",
          "convergence absolue",
          "riemann",
          "comparaison",
          "chasles",
          "integration par parties",
          "changement de variable",
          "l1"
        ],
        "resume": "Définir dans le cadre des fonctions continues les intégrales généralisées convergentes et l'intégrabilité sur un intervalle quelconque, et maîtriser les critères de comparaison aux fonctions de référence ainsi que les techniques de calcul.",
        "horsProgramme": [
          "L'étude des intégrales semi-convergentes n'est pas un objectif du programme."
        ],
        "parties": [
          {
            "titre": "Intégrales généralisées sur [a, +∞[",
            "contenus": [
              "Intégrale $\\int_a^{+\\infty} f(t)\\,\\mathrm{d}t$ convergente (existence de $\\lim_{x \\to +\\infty} \\int_a^x f$), dérivation de $x \\mapsto \\int_x^{+\\infty} f$.",
              "Cas des fonctions positives : convergence équivalente à la majoration de $x \\mapsto \\int_a^x f$, théorèmes de comparaison ($0 \\leqslant f \\leqslant g$, $f = O(g)$, $f = o(g)$).",
              "Intégrales de référence : $\\int_1^{+\\infty} \\frac{\\mathrm{d}t}{t^\\alpha}$ (Riemann) et $\\int_0^{+\\infty} e^{-\\lambda t}\\,\\mathrm{d}t$."
            ],
            "capacites": [
              "Établir la nature d'une intégrale d'une fonction positive sur $[a, +\\infty[$ par comparaison aux intégrales de référence."
            ]
          },
          {
            "titre": "Intégrabilité sur [a, +∞[",
            "contenus": [
              "Fonction intégrable sur $[a, +\\infty[$ (convergence de $\\int_a^{+\\infty} |f|$) ; équivalence avec la convergence lorsque $f$ est de signe constant ; l'intégrabilité entraîne la convergence.",
              "Théorèmes de comparaison pour l'intégrabilité : si $f = O(g)$ (ou $f = o(g)$), l'intégrabilité de $g$ entraîne celle de $f$ ; si $|f| \\sim |g|$, équivalence d'intégrabilité."
            ],
            "capacites": [
              "Utiliser les équivalents et relations de domination pour prouver l'intégrabilité en $+\\infty$."
            ]
          },
          {
            "titre": "Intégrales généralisées sur un intervalle quelconque",
            "contenus": [
              "Intégrale généralisée sur un intervalle ouvert ou semi-ouvert d'extrémités $a, b \\in \\overline{\\mathbb{R}}$, convergence en $a$ et en $b$, linéarité, positivité, croissance, relation de Chasles.",
              "Intégration par parties sur un intervalle quelconque (existence de deux des trois termes).",
              "Changement de variable par $\\varphi : J \\to I$ bijective de classe $\\mathcal{C}^1$ : $\\int_I f$ et $\\int_J (f \\circ \\varphi)|\\varphi'|$ sont de même nature et égales en cas de convergence."
            ],
            "capacites": [
              "Appliquer intégration par parties et changements de variable usuels sur un intervalle quelconque pour étudier ou calculer une intégrale."
            ]
          },
          {
            "titre": "Intégrales absolument convergentes et fonctions intégrables",
            "contenus": [
              "Convergence absolue implique convergence ; espace vectoriel $L^1(I, \\mathbb{K})$ des fonctions continues intégrables sur $I$, relation de Chasles, inégalité triangulaire, stricte positivité.",
              "Adaptation des théorèmes de comparaison en une borne quelconque (translation en $0^+$) et intégrales de référence sur $]0, 1]$ ($x \\mapsto x^{-\\alpha}$, $x \\mapsto |\\ln x|$)."
            ],
            "capacites": [
              "Étudier l'intégrabilité en une borne finie en se ramenant aux fonctions de référence $t^{-\\alpha}$ et $|\\ln t|$."
            ]
          }
        ]
      },
      {
        "id": "tsi2-series-numeriques",
        "period": "Première période",
        "titre": "Séries numériques",
        "cat": "analyse",
        "keywords": [
          "series numeriques",
          "sommes partielles",
          "reste",
          "serie geometrique",
          "serie telescopique",
          "termes positifs",
          "riemann",
          "d'alembert",
          "comparaison serie-integrale",
          "serie alternee",
          "leibniz",
          "convergence absolue",
          "sommabilite"
        ],
        "resume": "Prolonger l'étude des suites par celle des séries numériques (séries à termes positifs, comparaison série-intégrale, séries alternées, convergence absolue) en vue des séries entières, des séries de Fourier et des probabilités discrètes.",
        "horsProgramme": [
          "Toute règle de comparaison autre que la comparaison à une série géométrique et la règle de d'Alembert est hors programme."
        ],
        "parties": [
          {
            "titre": "Convergence et divergence",
            "contenus": [
              "Sommes partielles, convergence, divergence, somme et restes ; condition nécessaire $u_n \\to 0$ (divergence grossière).",
              "Séries géométriques $\\sum z^n$ ($|z| < 1$), espace vectoriel des séries convergentes, linéarité de la somme, lien suite-série et séries télescopiques."
            ],
            "capacites": [
              "Reconnaître une divergence grossière, sommer une série géométrique ou télescopique et relier suite et série."
            ]
          },
          {
            "titre": "Cas des séries à termes positifs",
            "contenus": [
              "Convergence équivalente à la majoration des sommes partielles ; invariance par permutation des termes.",
              "Théorèmes de comparaison : inégalité $0 \\leqslant u_n \\leqslant v_n$, domination $O$, négligeabilité $o$, équivalence $u_n \\sim v_n$.",
              "Comparaison à une série géométrique, règle de d'Alembert, comparaison série-intégrale pour une fonction positive continue décroissante, et séries de Riemann $\\sum n^{-\\alpha}$."
            ],
            "capacites": [
              "Comparer une série à termes positifs aux séries de Riemann ou géométriques.",
              "Utiliser la comparaison série-intégrale pour établir une nature ou estimer sommes partielles et restes."
            ]
          },
          {
            "titre": "Séries à termes quelconques",
            "contenus": [
              "Séries alternées et critère spécial de Leibniz : convergence, signe et majoration du reste.",
              "Convergence absolue (sommabilité de $(u_n)$) : implication vers la convergence, inégalité triangulaire, invariance par permutation (admis), critère par $u_n = O(v_n)$ avec $\\sum v_n$ convergente et convergence de $\\sum \\frac{z^n}{n!} = e^z$."
            ],
            "capacites": [
              "Démontrer la convergence absolue par majoration ou $O(v_n)$ et appliquer le critère de Leibniz pour majorer un reste."
            ]
          }
        ]
      },
      {
        "id": "tsi2-series-entieres",
        "period": "Seconde période",
        "titre": "Séries entières",
        "cat": "analyse",
        "keywords": [
          "series entieres",
          "rayon de convergence",
          "lemme d'abel",
          "disque de convergence",
          "derivation terme a terme",
          "integration terme a terme",
          "developpable en serie entiere",
          "dse",
          "serie de taylor",
          "equation differentielle"
        ],
        "resume": "Étudier la convergence d'une série entière complexe via son rayon de convergence, les propriétés de régularité de sa somme réelle et les développements en série entière usuels, notamment pour résoudre des équations différentielles.",
        "horsProgramme": [
          "Toute étude systématique de la convergence sur le cercle de convergence est exclue.",
          "La règle de d'Alembert relative aux séries entières est hors programme.",
          "Les démonstrations de la dérivation et de l'intégration terme à terme sont hors programme."
        ],
        "parties": [
          {
            "titre": "Rayon de convergence d'une série entière",
            "contenus": [
              "Série entière $\\sum_{n \\geqslant 0} a_n z^n$, lemme d'Abel, définition du rayon de convergence $R \\in \\mathbb{R}_+ \\cup \\{+\\infty\\}$, disque ouvert $D(0, R)$ et intervalle ouvert $]-R, R[$ de convergence.",
              "Convergence absolue pour $|z| < R$ et divergence grossière pour $|z| > R$.",
              "Comparaison des rayons ($|a_n| \\leqslant |b_n|$, $a_n = O(b_n)$, $|a_n| \\sim |b_n|$), utilisation de la règle de d'Alembert numérique et égalité des rayons de $\\sum a_n z^n$ et $\\sum n^\\alpha a_n z^n$."
            ],
            "capacites": [
              "Déterminer le rayon de convergence d'une série entière par la règle de d'Alembert numérique ou par comparaison."
            ]
          },
          {
            "titre": "Somme d'une série entière d'une variable réelle",
            "contenus": [
              "La somme $f(t) = \\sum_{n=0}^{+\\infty} a_n t^n$ est de classe $\\mathcal{C}^\\infty$ sur $]-R, R[$ et se dérive terme à terme à tout ordre.",
              "Unicité des coefficients et formule $a_k = \\frac{f^{(k)}(0)}{k!}$.",
              "Primitivation terme à terme sur $]-R, R[$ et intégration terme à terme sur tout segment inclus dans $]-R, R[$."
            ],
            "capacites": [
              "Dériver et intégrer terme à terme une série entière pour calculer sa somme ou obtenir des relations différentielles."
            ]
          },
          {
            "titre": "Fonctions développables en série entière",
            "contenus": [
              "Fonction développable en série entière sur $]-r, r[$ ($r > 0$), série de Taylor, unicité du DSE.",
              "Développements usuels en $0$ : $e^z$ sur $\\mathbb{C}$, $\\frac{1}{1-z}$ sur $D(0,1)$, $e^{at}$ ($a \\in \\mathbb{C}$), $\\sin t, \\cos t, \\arctan t, \\ln(1+t), (1+t)^\\alpha$ ($α \\in \\mathbb{R}$)."
            ],
            "capacites": [
              "Exploiter les DSE usuels pour sommer des séries numériques et déterminer des solutions d'équations différentielles via l'unicité de Cauchy."
            ]
          }
        ]
      },
      {
        "id": "tsi2-probabilites-discretes",
        "period": "Seconde période",
        "titre": "Espaces probabilisés ; variables aléatoires réelles ; cas discret",
        "cat": "probabilites",
        "keywords": [
          "tribu",
          "sigma-additivite",
          "espace probabilise",
          "evenement negligeable",
          "presque sur",
          "variable aleatoire discrete",
          "fonction de repartition",
          "bernoulli",
          "binomiale",
          "geometrique",
          "poisson",
          "convolution",
          "esperance",
          "transfert",
          "moments",
          "variance",
          "covariance",
          "correlation",
          "fonction generatrice",
          "markov",
          "bienayme-tchebychev",
          "jensen",
          "convergence en probabilite",
          "convergence en loi",
          "loi faible des grands nombres"
        ],
        "resume": "Généraliser les probabilités aux espaces probabilisés quelconques et étudier les variables aléatoires discrètes (lois usuelles, convolution, moments, covariance, fonctions génératrices, inégalités de concentration et théorèmes limites).",
        "horsProgramme": [
          "La réciproque caractérisant une fonction de répartition n'est pas au programme.",
          "Aucun résultat théorique général pour les fonctions de répartition ou lois de composées de plusieurs variables.",
          "Démonstrations hors programme : $f(X_1, \\dots, X_k)$ variable aléatoire ($f$ continue), théorèmes de transfert et implication convergence en probabilité $\\implies$ convergence en loi."
        ],
        "parties": [
          {
            "titre": "Révisions et compléments sur les espaces probabilisés",
            "contenus": [
              "Tribu $\\mathcal{A}$, espace probabilisable $(\\Omega, \\mathcal{A})$, système complet fini ou dénombrable d'événements et tribu engendrée.",
              "Probabilité $\\sigma$-additive, continuité monotone séquentielle, sous-additivité dénombrable, événements négligeables et presque sûrs.",
              "Probabilité conditionnelle $\\mathbb{P}_A$, probabilités composées, probabilités totales (système complet fini ou dénombrable), Bayes et indépendance mutuelle."
            ],
            "capacites": [
              "Manipuler la $\\sigma$-additivité et la continuité monotone sur des suites infinies d'expériences aléatoires."
            ]
          },
          {
            "titre": "Variables aléatoires et lois de variables aléatoires",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$ ($X^{-1}(]-\\infty, x]) \\in \\mathcal{A}$), stabilité par composition continue, monotone (ou par morceaux) et limite simple.",
              "Loi de $X$ et d'une famille finie, fonction de répartition $F_X$ (croissante, continue à droite, limites $0$ et $1$ en $\\mp\\infty$, caractérisant la loi), calcul de $\\mathbb{P}(X \\in I)$ et $\\mathbb{P}(X = a)$.",
              "Loi d'une composée $g(X)$ sur des cas simples ; indépendance d'une famille de variables aléatoires et lemme des coalitions (indépendance héritée)."
            ],
            "capacites": [
              "Calculer la probabilité de tout intervalle et des points à partir de $F_X$."
            ]
          },
          {
            "titre": "Variables aléatoires discrètes",
            "contenus": [
              "Loi discrète (valeurs possibles dénombrables), loi conditionnelle sachant un événement non négligeable.",
              "Lois discrètes usuelles : Bernoulli, binomiale, géométrique, Poisson ; modélisation du jeu de Pile-Face répété.",
              "Loi de la somme de deux variables aléatoires discrètes indépendantes par produit de convolution discret ; stabilité de la loi de Poisson."
            ],
            "capacites": [
              "Reconnaître les situations de modélisation par les lois usuelles et calculer la loi d'une somme par convolution."
            ]
          },
          {
            "titre": "Espérance, moments",
            "contenus": [
              "Espérance $\\mathbb{E}(X) = \\sum_k x_k p_k$ sous réserve de sommabilité ; théorèmes de transfert à une et deux variables, comparaison $|X| \\leqslant Y$.",
              "Linéarité, positivité, croissance, inégalité triangulaire, $\\mathbb{E}(XY) = \\mathbb{E}(X)\\mathbb{E}(Y)$ sous indépendance.",
              "Moments d'ordre $k$, variance $V(X)$, écart-type $\\sigma(X)$, inégalité de Cauchy-Schwarz, covariance $C(X, Y)$, $V(X+Y) = V(X) + V(Y) + 2C(X, Y)$, corrélation linéaire $\\rho(X, Y) \\in [-1, 1]$, variables centrées et centrées réduites."
            ],
            "capacites": [
              "Justifier l'existence de l'espérance et des moments et calculer espérance, variance et covariance."
            ]
          },
          {
            "titre": "Fonctions génératrices",
            "contenus": [
              "Fonction génératrice $G_X(t) = \\mathbb{E}(t^X) = \\sum_{k=0}^{+\\infty} t^k \\mathbb{P}(X = k)$ pour $X$ à valeurs dans $\\mathbb{N}$ ($R \\geqslant 1$, $G_X$ caractérise la loi).",
              "Lien avec les moments : existence de $\\mathbb{E}(X) = G_X'(1)$ et $\\mathbb{E}(X(X-1)) = G_X''(1)$.",
              "Fonction génératrice d'une somme finie de variables indépendantes à valeurs dans $\\mathbb{N}$."
            ],
            "capacites": [
              "Calculer $G_X$ pour les lois de Bernoulli, binomiale, géométrique et de Poisson, et en déduire espérance, variance ou loi d'une somme."
            ]
          },
          {
            "titre": "Inégalités, notions de convergence et théorèmes limites",
            "contenus": [
              "Inégalités de Markov, de Bienaymé-Tchebychev et de Jensen.",
              "Convergence en probabilité et convergence en loi (caractérisation pour des variables à valeurs dans $\\mathbb{N}$, approximation d'une loi binomiale par une loi de Poisson et d'une loi hypergéométrique par une loi binomiale).",
              "Loi faible des grands nombres (moment d'ordre 2)."
            ],
            "capacites": [
              "Appliquer les inégalités de concentration et la loi faible des grands nombres pour estimer des paramètres ou justifier l'interprétation fréquentiste."
            ]
          }
        ]
      },
      {
        "id": "tsi2-espaces-prehilbertiens-euclidiens",
        "period": "Seconde période",
        "titre": "Espaces préhilbertiens réels. Endomorphismes des espaces euclidiens",
        "cat": "algebre",
        "keywords": [
          "prehilbertien",
          "euclidien",
          "produit scalaire",
          "cauchy-schwarz",
          "orthogonalite",
          "gram-schmidt",
          "base orthonormale",
          "projection orthogonale",
          "distance",
          "matrices orthogonales",
          "isometrie vectorielle",
          "rotation",
          "reflexion",
          "demi-tour",
          "matrices symetriques reelles",
          "theoreme spectral"
        ],
        "resume": "Généraliser la géométrie euclidienne aux espaces préhilbertiens réels (Cauchy-Schwarz, Gram-Schmidt, projection orthogonale) et étudier les isométries vectorielles (notamment en dimensions 2 et 3) ainsi que la réduction des matrices symétriques réelles.",
        "horsProgramme": [
          "Toute notion sur les espaces préhilbertiens complexes est hors programme.",
          "La définition axiomatique des groupes (pour $O_n(\\mathbb{R})$ et $O(E)$) est hors programme.",
          "La notion d'endomorphisme symétrique et la démonstration du théorème spectral sont hors programme."
        ],
        "parties": [
          {
            "titre": "Rappels sur les produits scalaires",
            "contenus": [
              "Produit scalaire réel, espaces préhilbertiens réels et espaces euclidiens ; exemples de référence ($\\mathbb{R}^n$, $\\operatorname{Tr}(^tAB)$ sur $\\mathcal{M}_n(\\mathbb{R})$, produits scalaires intégraux sur $\\mathcal{C}([a,b], \\mathbb{R})$ et $\\mathcal{C}_{2\\pi}(\\mathbb{R}, \\mathbb{R})$).",
              "Inégalité de Cauchy-Schwarz et cas d'égalité, norme euclidienne, inégalité triangulaire et cas d'égalité, identités de polarisation et du parallélogramme."
            ],
            "capacites": [
              "Manipuler les identités remarquables sur les normes et utiliser Cauchy-Schwarz avec son cas d'égalité."
            ]
          },
          {
            "titre": "Orthogonalité",
            "contenus": [
              "Vecteurs et sous-espaces orthogonaux, orthogonal $X^\\perp$ d'une partie, familles orthogonales et orthonormales (liberté), théorème de Pythagore.",
              "Algorithme d'orthonormalisation de Gram-Schmidt, théorème de la base orthonormale incomplète, existence de bases orthonormales en dimension finie.",
              "Coordonnées, produit scalaire ($^tXY$), norme et coefficients matriciels d'un endomorphisme en base orthonormale."
            ],
            "capacites": [
              "Orthonormaliser une famille libre par Gram-Schmidt (notamment pour des polynômes) et calculer des coordonnées en base orthonormale."
            ]
          },
          {
            "titre": "Projection orthogonale sur un sous-espace de dimension finie",
            "contenus": [
              "Supplémentarité $F \\oplus F^\\perp$ si $\\dim F < +\\infty$, dimension de $F^\\perp$ en dimension finie.",
              "Projecteur orthogonal $p_F$ : expression dans une base orthonormale de $F$ ou par système d'orthogonalité.",
              "Distance $d(x, F) = \\|x - p_F(x)\\| = \\min_{y \\in F}\\|x - y\\|$ (meilleure approximation quadratique) ; distance à un hyperplan $\\operatorname{Vect}(u)^\\perp$ ou à une droite."
            ],
            "capacites": [
              "Calculer un projeté orthogonal et la distance à un sous-espace (hyperplan, droite, approximation polynomiale en moyenne quadratique)."
            ]
          },
          {
            "titre": "Matrices orthogonales",
            "contenus": [
              "Définition $^tAA = I_n$, caractérisation par les colonnes ou les lignes orthonormales, matrices de passage entre bases orthonormales, matrices orthogonalement semblables.",
              "Groupe orthogonal $O_n(\\mathbb{R})$, déterminant $\\pm 1$, groupe spécial orthogonal $SO_n(\\mathbb{R})$."
            ],
            "capacites": [
              "Reconnaître une matrice orthogonale directe ou indirecte et l'interpréter comme changement de base orthonormale."
            ]
          },
          {
            "titre": "Isométries vectorielles d'un espace euclidien",
            "contenus": [
              "Isométrie vectorielle (conservation de la norme), caractérisations (conservation du produit scalaire, image d'une b.o.n., matrice orthogonale en b.o.n.).",
              "Groupe $O(E)$, déterminant $\\pm 1$, isométries directes $SO(E)$ et indirectes ; stabilité de $F^\\perp$ si $F$ est stable."
            ],
            "capacites": [
              "Utiliser la stabilité de l'orthogonal d'un sous-espace stable pour réduire une isométrie."
            ]
          },
          {
            "titre": "Isométries vectorielles d'un plan euclidien",
            "contenus": [
              "Description de $O_2(\\mathbb{R})$ et $SO_2(\\mathbb{R}) = \\{R(\\theta), \\theta \\in \\mathbb{R}\\}$ (commutativité de $SO_2(\\mathbb{R})$).",
              "Rotations (angle orienté, matrice indépendante de la b.o.n.d.) et réflexions ; classification en dimension 2 et décomposition d'une rotation en deux réflexions."
            ],
            "capacites": [
              "Identifier la nature (rotation d'angle $\\theta$ ou réflexion d'axe à déterminer) d'une isométrie plane."
            ]
          },
          {
            "titre": "Isométries d'un espace euclidien de dimension 3",
            "contenus": [
              "Classification par les éléments propres ($\\emptyset \\neq \\operatorname{Sp}(u) \\subset \\{-1, 1\\}$) et formes matricielles réduites en b.o.n.",
              "Isométries directes ($SO_3(\\mathbb{R})$) : identité, demi-tour, rotation d'axe et d'angle ; isométries indirectes : $-I_3$, réflexion, composée commutative d'une rotation et d'une réflexion."
            ],
            "capacites": [
              "Déterminer les caractéristiques géométriques (axe, angle, plan de réflexion) d'une isométrie de dimension 3."
            ]
          },
          {
            "titre": "Matrices symétriques réelles",
            "contenus": [
              "Les valeurs propres d'une matrice symétrique réelle sont réelles (démonstration non exigible) et les sous-espaces propres sont deux à deux orthogonaux.",
              "Théorème spectral : toute matrice symétrique réelle $A$ est orthogonalement diagonalisable ($A = PD\\,^tP$ avec $P$ orthogonale et $D$ diagonale)."
            ],
            "capacites": [
              "Diagonaliser une matrice symétrique réelle dans une base orthonormée."
            ]
          }
        ]
      },
      {
        "id": "tsi2-series-de-fourier",
        "period": "Seconde période",
        "titre": "Séries de Fourier",
        "cat": "analyse",
        "keywords": [
          "series de fourier",
          "continue par morceaux",
          "periodique",
          "coefficients de fourier",
          "parseval",
          "dirichlet",
          "regularisee",
          "harmoniques",
          "moyenne quadratique"
        ],
        "resume": "Étudier les séries de Fourier des fonctions réelles $T$-périodiques et continues par morceaux (coefficients trigonométriques, interprétation en projection orthogonale, théorèmes de Parseval et de Dirichlet) en lien avec la physique et les SII.",
        "horsProgramme": [
          "Aucune construction de l'intégrale des fonctions continues par morceaux n'est exigible.",
          "Les démonstrations des théorèmes de Parseval et de Dirichlet sont hors programme."
        ],
        "parties": [
          {
            "titre": "Fonctions définies par morceaux",
            "contenus": [
              "Fonctions continues par morceaux et de classe $\\mathcal{C}^1$ par morceaux sur un segment (subdivision adaptée) et sur un intervalle.",
              "Fonctions $T$-périodiques continues (ou $\\mathcal{C}^1$) par morceaux sur $\\mathbb{R}$, espace vectoriel associé, intégrale sur une période."
            ],
            "capacites": [
              "Vérifier qu'une fonction périodique est continue ou $\\mathcal{C}^1$ par morceaux et calculer son intégrale sur une période."
            ]
          },
          {
            "titre": "Coefficients et séries de Fourier",
            "contenus": [
              "Coefficients de Fourier trigonométriques $a_k(f)$ et $b_k(f)$ ($a_0$ valeur moyenne sur une période) ; simplification pour fonctions paires, impaires ou vérifiant $f(x + T/2) = -f(x)$.",
              "Sommes partielles $S_n(f)(t) = a_0 + \\sum_{k=1}^n (a_k\\cos(k\\omega t) + b_k\\sin(k\\omega t))$ avec $\\omega = \\frac{2\\pi}{T}$, interprétées (dans le cas continu) comme projection orthogonale pour $\\langle\\varphi, \\psi\\rangle = \\frac{1}{T}\\int_0^T \\varphi(t)\\psi(t)\\,\\mathrm{d}t$."
            ],
            "capacites": [
              "Calculer les coefficients de Fourier d'un signal périodique en exploitant parité et symétries de glissement."
            ]
          },
          {
            "titre": "Théorèmes de convergence",
            "contenus": [
              "Théorème de Parseval : $\\frac{1}{T}\\int_0^T |f(t)|^2\\,\\mathrm{d}t = a_0^2 + \\frac{1}{2}\\sum_{n=1}^{+\\infty}(a_n^2 + b_n^2)$, interprétation géométrique et physique (puissance, valeur efficace).",
              "Théorème de Dirichlet (si $f$ est $\\mathcal{C}^1$ par morceaux) : convergence en tout point vers la régularisée $\\frac{1}{2}(f(t^+) + f(t^-))$ ; cas où $f$ est continue et $\\mathcal{C}^1$ par morceaux."
            ],
            "capacites": [
              "Appliquer les théorèmes de Dirichlet et de Parseval pour calculer les sommes exactes de certaines séries numériques."
            ]
          }
        ]
      },
      {
        "id": "tsi2-equations-differentielles",
        "period": "Seconde période",
        "titre": "Équations différentielles linéaires",
        "cat": "analyse",
        "keywords": [
          "equations differentielles",
          "ordre 2",
          "cauchy lineaire",
          "abaissement de l'ordre",
          "raccordement",
          "systemes differentiels",
          "coefficients constants",
          "ordre n",
          "reduction"
        ],
        "resume": "Approfondir l'étude des équations différentielles linéaires scalaires d'ordre 2 (structure, Cauchy linéaire, abaissement de l'ordre, séries entières, raccordements) et aborder les systèmes différentiels linéaires homogènes à coefficients constants via la réduction.",
        "horsProgramme": [
          "La démonstration du théorème de Cauchy linéaire est hors programme.",
          "La résolution explicite générale des systèmes différentiels linéaires à coefficients constants n'est pas un objectif (pratique guidée limitée à $A$ diagonalisable ou trigonalisable en dimension $\\leqslant 3$)."
        ],
        "parties": [
          {
            "titre": "Équations différentielles linéaires scalaires d'ordre 2, solutions, structures",
            "contenus": [
              "Rappels sur l'ordre 1 ; équation d'ordre 2 $y'' + a(t)y' + b(t)y = c(t)$ ($a, b, c$ continues sur $I$), équation homogène (sous-espace vectoriel de dimension $2$), principe de superposition, théorème de Cauchy linéaire.",
              "Résolution par abaissement de l'ordre si une solution homogène ne s'annulant pas est connue ; recherche de solutions particulières polynomiales ou développables en série entière.",
              "Équations non résolues $a(t)x'' + b(t)x' + c(t)x = d(t)$ (raccordements de solutions) et changements de variable (avec indications)."
            ],
            "capacites": [
              "Chercher des solutions développables en série entière, appliquer l'abaissement de l'ordre et traiter des problèmes de raccordement."
            ]
          },
          {
            "titre": "Systèmes différentiels linéaires homogènes à coefficients constants",
            "contenus": [
              "Système $X' = AX$ ($A \\in \\mathcal{M}_n(\\mathbb{K})$), théorème de Cauchy linéaire, espace vectoriel des solutions de dimension $n$.",
              "Résolution guidée lorsque $A$ est diagonalisable (ou trigonalisable avec $n \\leqslant 3$) et étude du comportement asymptotique selon le spectre de $A$.",
              "Équation scalaire homogène d'ordre $n$ à coefficients constants ramenée à un système $X' = AX$."
            ],
            "capacites": [
              "Traduire une équation différentielle d'ordre $n$ en un système $X' = AX$ et résoudre un système par réduction."
            ]
          }
        ]
      },
      {
        "id": "tsi2-fonctions-plusieurs-variables",
        "period": "Seconde période",
        "titre": "Fonctions de plusieurs variables",
        "cat": "analyse",
        "keywords": [
          "fonctions de plusieurs variables",
          "topologie",
          "ouvert",
          "ferme",
          "borne",
          "derivees partielles",
          "gradient",
          "classe c1",
          "classe c2",
          "regle de la chaine",
          "schwarz",
          "edp",
          "extremum",
          "point critique",
          "plan tangent",
          "lignes de niveau"
        ],
        "resume": "Introduire les notions topologiques de base dans $\\mathbb{R}^n$ ($n \\leqslant 3$) et le calcul différentiel d'ordre 1 et 2 pour les fonctions de plusieurs variables en vue de résoudre des EDP simples, rechercher des extremums et étudier courbes et surfaces.",
        "horsProgramme": [
          "Tout développement sur les normes non euclidiennes et les caractérisations séquentielles topologiques est hors programme.",
          "L'étude de la continuité d'une fonction de plusieurs variables n'est pas un attendu du programme.",
          "La notion de différentielle en un point est hors programme.",
          "Démonstrations hors programme : classe $\\mathcal{C}^1 \\implies$ continuité, théorème de Schwarz, orthogonalité du gradient aux lignes de niveau."
        ],
        "parties": [
          {
            "titre": "Introduction à la topologie de Rn",
            "contenus": [
              "Norme et distance euclidienne dans $\\mathbb{R}^n$, boules ouvertes/fermées, sphères, parties bornées.",
              "Parties ouvertes (stabilité par réunion quelconque, intersection finie) et fermées (stabilité par intersection quelconque, réunion finie).",
              "Point intérieur, extérieur, adhérent ; intérieur et frontière (bord) d'une partie."
            ],
            "capacites": [
              "Illustrer géométriquement ouverts, fermés, intérieur et bord dans $\\mathbb{R}^2$ et $\\mathbb{R}^3$."
            ]
          },
          {
            "titre": "Limite et continuité",
            "contenus": [
              "Limite en un point adhérent, continuité en un point et sur une partie, opérations.",
              "Théorème admis : toute fonction réelle continue sur une partie fermée bornée de $\\mathbb{R}^n$ est bornée et atteint ses bornes."
            ],
            "capacites": [
              "Utiliser la compacité (fermé borné) pour justifier l'existence d'extremums globaux."
            ]
          },
          {
            "titre": "Dérivées partielles, applications de classe Ck (k = 1 ou 2)",
            "contenus": [
              "Dérivées partielles d'ordre 1 $\\partial_j f(a) = \\frac{\\partial f}{\\partial x_j}(a)$, classe $\\mathcal{C}^1$ sur un ouvert $U$ ($\\mathcal{C}^1 \\implies$ continue), gradient $\\nabla f(a)$, DL à l'ordre 1.",
              "Dérivée le long d'un arc $(f \\circ \\gamma)'(t) = \\langle \\nabla f(\\gamma(t)) \\mid \\gamma'(t) \\rangle$ et règle de la chaîne (2 et 3 variables, cas des coordonnées polaires).",
              "Dérivées partielles d'ordre 2, fonctions de classe $\\mathcal{C}^2$ et théorème de Schwarz ($\\partial_i \\partial_j f = \\partial_j \\partial_i f$)."
            ],
            "capacites": [
              "Calculer gradient, dérivées partielles d'ordre 1 et 2 et appliquer la règle de la chaîne (notamment en coordonnées polaires)."
            ]
          },
          {
            "titre": "Équations aux dérivées partielles",
            "contenus": [
              "Exemples de résolution d'EDP du premier et du second ordre par changement de variables (transformations affines, coordonnées polaires).",
              "Liens avec la physique : équation du transport, de la diffusion thermique et de propagation."
            ],
            "capacites": [
              "Transformer une EDP simple à l'aide d'un changement de variables donné (l'expression finale dans les variables initiales n'est pas exigée)."
            ]
          },
          {
            "titre": "Extremums d'une fonction de deux variables",
            "contenus": [
              "Point critique, extremum local et global.",
              "Condition nécessaire d'extremum local en un point d'un ouvert pour une fonction $\\mathcal{C}^1$ ; recherche d'extremums globaux sur un fermé borné."
            ],
            "capacites": [
              "Déterminer les points critiques et rechercher des extremums locaux ou globaux sur un domaine fermé borné."
            ]
          },
          {
            "titre": "Applications géométriques des notions précédentes",
            "contenus": [
              "Courbe plane $f(x, y) = 0$ ($f$ de classe $\\mathcal{C}^1$), point régulier, tangente orthogonale au gradient ; orientation du gradient normal aux lignes de niveau.",
              "Surface $f(x, y, z) = 0$ et cas particulier $z = g(x, y)$ : point régulier, équation du plan tangent et position relative locale entre $z = g(x, y)$ et son plan tangent."
            ],
            "capacites": [
              "Déterminer la tangente à une courbe implicite, le plan tangent à une surface et étudier la position relative locale."
            ]
          }
        ]
      },
      {
        "id": "tsi2-variables-aleatoires-densite",
        "period": "Seconde période",
        "titre": "Variables aléatoires à densité",
        "cat": "probabilites",
        "keywords": [
          "variables aleatoires a densite",
          "densite",
          "fonction de repartition",
          "loi uniforme",
          "loi exponentielle",
          "loi gamma",
          "loi gaussienne",
          "loi normale",
          "convolution",
          "esperance",
          "transfert",
          "moments",
          "variance",
          "covariance",
          "correlation",
          "markov",
          "bienayme-tchebychev",
          "jensen",
          "convergence en probabilite",
          "convergence en loi",
          "loi faible des grands nombres",
          "theoreme de la limite centree"
        ],
        "resume": "Compléter l'étude des variables aléatoires par les lois à densité (uniforme, exponentielle, gamma, gaussienne, convolution), leurs moments et les théorèmes limites dont le théorème de la limite centrée.",
        "horsProgramme": [
          "Les applications statistiques du théorème de la limite centrée ne sont pas au programme.",
          "La démonstration de l'inégalité de Jensen n'est exigible que dans le cas discret."
        ],
        "parties": [
          {
            "titre": "Variables aléatoires à densité",
            "contenus": [
              "Définition via la fonction de répartition ($F_X$ continue sur $\\mathbb{R}$ et $\\mathcal{C}^1$ sur $\\mathbb{R} \\setminus F$ avec $F$ fini) et densité $f_X$ (positive, continue sur $\\mathbb{R}\\setminus F$, d'intégrale $1$ sur $\\mathbb{R}$).",
              "Lois continues usuelles : loi uniforme sur $[a, b]$, loi exponentielle de paramètre $\\lambda > 0$, loi gamma de paramètre $(\\alpha, \\lambda)$, lois gaussiennes (normales).",
              "Somme de variables indépendantes : densité de $X_1 + X_2$ (cas discret + continu, et cas continu + continu par produit de convolution $(f_1 * f_2)(s) = \\int_{-\\infty}^{+\\infty} f_1(u)f_2(s-u)\\,\\mathrm{d}u$) ; stabilité des lois gaussiennes."
            ],
            "capacites": [
              "Déterminer la densité à partir de la fonction de répartition, reconnaître les lois usuelles et calculer la loi d'une somme par convolution."
            ]
          },
          {
            "titre": "Espérance, moments",
            "contenus": [
              "Espérance $\\mathbb{E}(X) = \\int_{-\\infty}^{+\\infty} t f_X(t)\\,\\mathrm{d}t$ (sous réserve d'intégrabilité), propriété de transfert, comparaison $|X| \\leqslant Y$, linéarité, positivité, croissance, $\\mathbb{E}(XY) = \\mathbb{E}(X)\\mathbb{E}(Y)$ sous indépendance.",
              "Moments d'ordre $k$, variance $V(X)$, écart-type $\\sigma(X)$, Cauchy-Schwarz, covariance $C(X, Y)$, corrélation linéaire $\\rho(X, Y) \\in [-1, 1]$, variables centrées et centrées réduites."
            ],
            "capacites": [
              "Justifier l'existence et calculer espérance, moments, variance et covariance pour des lois à densité."
            ]
          },
          {
            "titre": "Inégalités, notions de convergence et théorèmes limites",
            "contenus": [
              "Inégalités de Markov, de Bienaymé-Tchebychev et de Jensen.",
              "Convergence en probabilité et convergence en loi (la première implique la seconde, résultat admis).",
              "Loi faible des grands nombres et théorème de la limite centrée (convergence en loi de $\\frac{1}{\\sigma\\sqrt{n}}(\\sum_{k=1}^n X_k - n\\mu)$ vers la loi gaussienne standard)."
            ],
            "capacites": [
              "Appliquer les inégalités de concentration, la loi faible des grands nombres et le théorème de la limite centrée pour estimer des probabilités ou paramètres."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/13DFlDHMC16AudtKNBjP4sbcDldOxwhZM/view?usp=sharing"
  },
  "ecs1": {
    "officialTitle": "Programme officiel de Mathématiques — Classe ECS 1 (Maroc)",
    "sections": [
      {
        "id": "ecs1-logique-ensembles",
        "period": "Première période",
        "titre": "Raisonnements, notions d'ensemble et d'application",
        "cat": "algebre",
        "keywords": [
          "logique",
          "raisonnement",
          "quantificateurs",
          "ensembles",
          "applications",
          "bijection",
          "injection",
          "surjection",
          "recurrence",
          "contraposee",
          "absurde"
        ],
        "resume": "Introduction progressive du vocabulaire, des notations et des modes de raisonnement nécessaires à l'argumentation et à la rédaction mathématique, ainsi que des bases sur les ensembles et les applications.",
        "horsProgramme": [
          "Étude exhaustive bloquée de la logique ou des ensembles en début d'année",
          "Présentations trop formelles et utilisation des quantificateurs comme abréviations"
        ],
        "parties": [
          {
            "titre": "Éléments de logique et raisonnements",
            "contenus": [
              "Notion d'énoncé mathématique, négation d'un énoncé et connecteurs logiques « et », « ou » et « non ».",
              "Implication, équivalence logique, condition nécessaire et condition suffisante ; distinction entre proposition directe, réciproque, contraposée et négation.",
              "Quantificateurs universel ($\\forall$) et existentiel ($\\exists$) : formulation précise d'énoncés, négation et repérage des quantifications implicites.",
              "Modes de raisonnement : utilisation d'un contre-exemple, raisonnement par contraposition, par disjonction des cas et par l'absurde."
            ],
            "capacites": [
              "Introduire ces notions progressivement à partir d'exemples simples issus du lycée en algèbre et en analyse.",
              "Savoir formuler avec précision la négation d'une proposition quantifiée ou conditionnelle sans utiliser les symboles comme abréviations."
            ]
          },
          {
            "titre": "Notion d'ensemble et notion d'application",
            "contenus": [
              "Ensembles, relation d'appartenance ($\\in$), parties et relation d'inclusion ($\\subset$), ensemble vide ($\\emptyset$) et ensemble des parties $\\mathcal{P}(E)$.",
              "Opérations sur les parties : réunion ($\\cup$), intersection ($\\cap$), différence ($A \\setminus B$), complémentaire ($E \\setminus A$, $\\complement_E A$ ou $\\overline{A}$), distributivité, lois de Morgan et partition d'un ensemble.",
              "Produit cartésien $E \\times F$, $E^2$, $E^n$ ($n \\ge 2$) ; notions de couple, triplet, $n$-uplet et famille indexée par un ensemble non vide.",
              "Application de $E$ vers $F$ (ensembles $\\mathcal{F}(E, F)$ et $F^E$), existence et unicité de l'image, restriction ($f_{|A}$), prolongement et fonction indicatrice $\\mathbf{1}_A$.",
              "Image directe $f(A)$ et image réciproque $f^{-1}(B)$ ; applications injectives, surjectives, bijectives, application réciproque $f^{-1}$ et composition (composées et réciproque d'une composée)."
            ],
            "capacites": [
              "Distinguer nettement les symboles $\\in$ et $\\subset$, et relier connecteurs logiques et opérations ensemblistes.",
              "Illustrer $\\mathcal{P}(E)$ et les applications sur des exemples finis et des fonctions du lycée pour préparer l'algèbre linéaire et les probabilités."
            ]
          }
        ]
      },
      {
        "id": "ecs1-recurrence-combinatoire",
        "period": "Première période",
        "titre": "Raisonnement par récurrence, calculs algébriques et combinatoire élémentaire",
        "cat": "algebre",
        "keywords": [
          "recurrence",
          "entiers",
          "sommes",
          "produits",
          "telescopage",
          "combinatoire",
          "binomiaux",
          "newton",
          "cardinal",
          "denombrement",
          "factorielle"
        ],
        "resume": "Consolidation des acquis du secondaire sur les calculs algébriques sur les réels, le raisonnement par récurrence et les techniques élémentaires de dénombrement.",
        "horsProgramme": [
          "Construction de $\\mathbb{N}$ et exposé théorique sur le raisonnement par récurrence",
          "Tout fondement théorique de la notion de cardinal"
        ],
        "parties": [
          {
            "titre": "Entiers naturels ; raisonnement par récurrence",
            "contenus": [
              "Ensemble $\\mathbb{N}$ des entiers naturels : opérations, ordre usuel et propriété que toute partie non vide de $\\mathbb{N}$ admet un plus petit élément.",
              "Principe et mise en œuvre du raisonnement par récurrence (récurrence simple, récurrence double et récurrence forte)."
            ],
            "capacites": [
              "Rappeler et utiliser les propriétés de $\\mathbb{N}$ sans construction théorique.",
              "Choisir et rédiger efficacement une récurrence simple, double ou forte selon la situation."
            ]
          },
          {
            "titre": "Calculs algébriques sur les réels",
            "contenus": [
              "Somme et produit d'une famille finie de nombres réels : notations $\\sum_{i=1}^n x_i$, $\\prod_{i=1}^n x_i$, $\\sum_{\\omega \\in \\Omega} x_\\omega$ et $\\prod_{\\omega \\in \\Omega} x_\\omega$ pour $\\Omega$ fini.",
              "Suites arithmétiques et géométriques : terme général, sommes de termes consécutifs et formules usuelles $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$ et $\\sum_{k=0}^n q^k$.",
              "Changements d'indices, regroupements de termes, sommes télescopiques, sommes doubles et triangulaires sur un sous-ensemble fini de $\\mathbb{N}^2$ ou $\\mathbb{Z}^2$, produit de deux sommes finies et factorisation de $a^n - b^n$."
            ],
            "capacites": [
              "Maîtriser les manipulations d'indices, les sommes télescopiques et l'inversion de l'ordre de sommation dans les sommes doubles ou triangulaires.",
              "Connaître et savoir retrouver les sommes usuelles des entiers, de leurs carrés, de leurs cubes et des suites géométriques."
            ]
          },
          {
            "titre": "Combinatoire élémentaire",
            "contenus": [
              "Factorielle $n!$, parties à $p$ éléments d'un ensemble à $n$ éléments et coefficients binomiaux $\\binom{n}{p}$ : expression factorielle, symétrie $\\binom{n}{p} = \\binom{n}{n-p}$ et relation de Pascal.",
              "Formule du binôme de Newton : pour $n \\in \\mathbb{N}^*$ et $a, b \\in \\mathbb{R}$, $(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k}$.",
              "Ensembles finis et cardinal ($|A|$, $\\mathrm{Card}(A)$, $\\#A$) : cardinal d'une partie et cas d'égalité, de la réunion et du produit de deux ensembles finis, conservation par bijection.",
              "Cardinal de $\\mathcal{P}(E)$ et de l'ensemble des applications entre ensembles finis ; nombre de permutations et nombre de $k$-listes d'un ensemble de cardinal $n$."
            ],
            "capacites": [
              "Démontrer la formule du binôme de Newton par récurrence et interpréter $\\binom{n}{p}$ sur un arbre binaire ou via des tirages.",
              "Programmer en Python le calcul des coefficients binomiaux à l'aide de la relation de Pascal."
            ]
          }
        ]
      },
      {
        "id": "ecs1-reels-polynomes",
        "period": "Première période",
        "titre": "Compléments sur les nombres réels ; polynômes",
        "cat": "algebre",
        "keywords": [
          "reels",
          "ordre",
          "inegalites",
          "valeur absolue",
          "borne superieure",
          "borne inferieure",
          "partie entiere",
          "intervalle",
          "segment",
          "polynomes",
          "racines",
          "division euclidienne",
          "multiplicite"
        ],
        "resume": "Maîtrise du vocabulaire et des automatismes sur les inégalités dans $\\mathbb{R}$, de la borne supérieure et des propriétés algébriques et arithmétiques de base des polynômes à coefficients réels.",
        "horsProgramme": [
          "Construction axiomatique de $\\mathbb{R}$",
          "Construction formelle des polynômes (identification avec les fonctions polynomiales)"
        ],
        "parties": [
          {
            "titre": "Compléments sur les nombres réels",
            "contenus": [
              "Opérations et relation d'ordre sur $\\mathbb{R}$, propriété d'Archimède, partie entière $\\lfloor x \\rfloor$ et partie fractionnaire $\\{x\\} = x - \\lfloor x \\rfloor$.",
              "Inégalités dans $\\mathbb{R}$, valeur absolue, inégalité triangulaire et interprétation géométrique de $|x - a| \\le \\alpha$ et $|x - a| < \\alpha$ ($\\alpha > 0$).",
              "Majorant, minorant, maximum, minimum, borne supérieure ($\\sup A$) et borne inférieure ($\\inf A$) d'une partie non vide ; axiome de la borne supérieure/inférieure (admis).",
              "Caractérisation des intervalles de $\\mathbb{R}$ ($\\forall a, b \\in X, a \\le b \\implies [a, b] \\subset X$) et notion de segment $[a, b]$."
            ],
            "capacites": [
              "Utiliser les quantificateurs pour formuler les propriétés liées à l'ordre et à la borne supérieure ainsi que leurs négations.",
              "Manipuler avec aisance les majorations, minorations, valeurs absolues et parties entières."
            ]
          },
          {
            "titre": "Polynômes à coefficients réels",
            "contenus": [
              "Ensemble $\\mathbb{R}[x]$ des polynômes à coefficients réels et sous-ensemble $\\mathbb{R}_n[x]$ des polynômes de degré au plus $n$.",
              "Opérations algébriques (addition, multiplication, produit par un réel), degré (avec $\\deg(0) = -\\infty$, degré d'une somme, d'un produit, du polynôme dérivé) et dérivation formelle.",
              "Division euclidienne, multiples, diviseurs, racine et ordre de multiplicité d'une racine (caractérisation par factorisation à l'aide d'une puissance de $x - a$).",
              "Racines, discriminant et signe d'un polynôme de degré 1 ou 2 (somme et produit des racines), formule de Taylor pour un polynôme et exemples simples de factorisation dans $\\mathbb{R}[x]$."
            ],
            "capacites": [
              "Effectuer une division euclidienne de polynômes et factoriser un polynôme à l'aide de ses racines et de leurs ordres de multiplicité.",
              "Les démonstrations des résultats généraux sur les polynômes ne sont pas exigibles."
            ]
          }
        ]
      },
      {
        "id": "ecs1-algebre-lineaire",
        "period": "Première période",
        "titre": "Éléments d'algèbre linéaire",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "calcul matriciel",
          "transposee",
          "inversible",
          "systemes lineaires",
          "gauss",
          "gauss-jordan",
          "cramer",
          "espace vectoriel",
          "sous-espace",
          "famille libre",
          "generatrice",
          "base",
          "application lineaire"
        ],
        "resume": "Mise en place progressive de l'outil vectoriel dès la première période via le calcul matriciel, la résolution des systèmes linéaires par la méthode du pivot de Gauss et les notions fondamentales d'espace vectoriel et d'application linéaire.",
        "horsProgramme": [
          "Notions de corps, d'algèbre et de groupe"
        ],
        "parties": [
          {
            "titre": "Calcul matriciel",
            "contenus": [
              "Matrices rectangulaires $\\mathcal{M}_{n,p}(\\mathbb{R})$ : multiplication par un scalaire, somme et produit de deux matrices, lien entre le produit $AB$ et les colonnes de $B$.",
              "Transposition d'une matrice ($^t M$) et matrice transposée d'un produit $AB$.",
              "Matrices carrées $\\mathcal{M}_n(\\mathbb{R})$ : matrice identité $I_n$, diagonale $\\mathrm{diag}(\\alpha_1, \\dots, \\alpha_n)$, triangulaire, symétrique et antisymétrique (caractérisation par la transposée).",
              "Matrices inversibles (un inverse à gauche ou à droite est l'inverse, admis), inverse d'un produit et d'une transposée ; critère d'inversibilité et inverse d'une matrice d'ordre 2 ($ad - bc \\ne 0$), critère d'inversibilité des matrices diagonales et triangulaires."
            ],
            "capacites": [
              "Maîtriser le calcul matriciel et l'implémentation d'opérations matricielles en Python.",
              "Déterminer rapidement l'inversibilité et l'inverse éventuel d'une matrice d'ordre 2, diagonale ou triangulaire."
            ]
          },
          {
            "titre": "Systèmes d'équations linéaires",
            "contenus": [
              "Systèmes linéaires en petite dimension ($n, p \\le 3$) et interprétation géométrique (intersection de droites dans $\\mathbb{R}^2$, de plans dans $\\mathbb{R}^3$).",
              "Systèmes linéaires généraux de $n$ équations à $p$ inconnues : tableau augmenté, ensemble des solutions $\\Sigma(S) \\subset \\mathbb{R}^p$, systèmes équivalents, systèmes homogènes, systèmes triangulaires et systèmes de Cramer.",
              "Opérations élémentaires sur les lignes ($L_i \\leftrightarrow L_j$, $L_i \\leftarrow \\alpha L_i$ avec $\\alpha \\ne 0$, $L_i \\leftarrow L_i + \\lambda L_j$) et méthode du pivot de Gauss.",
              "Structure de l'ensemble des solutions (aucune, unique ou infinité de solutions), écriture matricielle $MX = Y$, calcul de l'inverse d'une matrice par résolution de $MX = Y$ et par méthode de Gauss-Jordan."
            ],
            "capacites": [
              "Résoudre efficacement un système linéaire par l'algorithme du pivot de Gauss, notamment pour $n, p \\le 3$.",
              "Étudier l'inversibilité d'une matrice et calculer son inverse par la méthode de Gauss-Jordan."
            ]
          },
          {
            "titre": "Notion d'espace vectoriel, notion d'application linéaire",
            "contenus": [
              "Espaces vectoriels réels de référence : $\\mathbb{R}^n$, $\\mathbb{R}[x]$, $\\mathbb{R}_n[x]$, $\\mathcal{M}_{n,p}(\\mathbb{R})$ et $\\mathbb{R}^A$.",
              "Combinaisons linéaires (de familles finies), sous-espaces vectoriels, intersection de sous-espaces vectoriels et structure de sous-espace vectoriel des solutions d'un système linéaire homogène.",
              "Famille génératrice, famille libre, famille liée, bases (de cardinal fini), sous-espace engendré par une famille finie, bases canoniques de $\\mathbb{R}^n$, $\\mathbb{R}_n[x]$ et $\\mathcal{M}_{n,1}(\\mathbb{R})$, matrice colonne des coordonnées.",
              "Applications linéaires entre espaces vectoriels, combinaisons linéaires et composées d'applications linéaires (exemples matriciels $X \\mapsto AX$, polynômes, suites, fonctions)."
            ],
            "capacites": [
              "Reconnaître un sous-espace vectoriel et montrer qu'une famille finie est libre, génératrice ou une base.",
              "Vérifier la linéarité d'une application sur des exemples issus des matrices, des polynômes, des suites ou des fonctions."
            ]
          }
        ]
      },
      {
        "id": "ecs1-theorie-graphes",
        "period": "Première période",
        "titre": "Éléments de la théorie des graphes",
        "cat": "algebre",
        "keywords": [
          "graphes",
          "sommets",
          "aretes",
          "matrice d adjacence",
          "chemin",
          "chaine",
          "connexe",
          "euler",
          "degre",
          "reseaux sociaux"
        ],
        "resume": "Initiation à la théorie des graphes finis comme outil de modélisation (réseaux sociaux, web, évolution) en lien avec le calcul matriciel et la programmation Python.",
        "horsProgramme": [
          "Les mesures d'analyse des réseaux sociaux (degré de centralité, degré d'intermédiarité) ne sont pas exigibles"
        ],
        "parties": [
          {
            "titre": "Graphes finis, matrices d'adjacence et réseaux",
            "contenus": [
              "Graphes orientés et non orientés : sommets, sommets adjacents, arêtes, degré d'un sommet et formule d'Euler (dite des poignées de main).",
              "Matrice d'adjacence $A$ d'un graphe (symétrique si le graphe est non orienté) et exemples classiques (graphe complet, graphe eulérien, etc.).",
              "Chaîne ou chemin et longueur ; le $(i, j)$-ième coefficient de $A^d$ donne le nombre de chemins de longueur $d$ du sommet $i$ au sommet $j$.",
              "Graphe connexe : un graphe orienté à $n$ sommets de matrice d'adjacence $A$ est connexe si et seulement si $I_n + A + \\dots + A^{n-1}$ a tous ses coefficients strictement positifs.",
              "Introduction illustrative à l'analyse des réseaux sociaux et du web (degré de centralité, degré d'intermédiarité) en lien avec Python."
            ],
            "capacites": [
              "Traduire un graphe fini par sa matrice d'adjacence et interpréter les puissances $A^d$ en termes de chemins.",
              "Tester la connexité et modéliser des graphes simples à l'aide de Python."
            ]
          }
        ]
      },
      {
        "id": "ecs1-analyse-elementaire",
        "period": "Première période",
        "titre": "Analyse réelle élémentaire",
        "cat": "analyse",
        "keywords": [
          "suites",
          "convergence",
          "limite",
          "monotone",
          "adjacentes",
          "recurrence",
          "fonctions",
          "continuite",
          "tvi",
          "bijection",
          "trigonometrie",
          "derivation",
          "rolle",
          "accroissements finis",
          "integration",
          "primitives",
          "riemann",
          "ipp"
        ],
        "resume": "Étude qualitative et quantitative des suites et des fonctions réelles d'une variable réelle : limites, continuité, théorèmes globaux, dérivation et intégration sur un segment, en mettant l'accent sur les méthodes efficaces et la pratique des inégalités.",
        "horsProgramme": [
          "Caractérisation séquentielle de la limite et de la continuité",
          "Exposé théorique sur les suites récurrentes générales $u_{n+1} = f(u_n)$",
          "Changements de variable non affines non indiqués dans les sujets",
          "Exigibilité des démonstrations des théorèmes d'analyse (sauf convergence des sommes de Riemann pour une fonction $\\mathcal{C}^1$)"
        ],
        "parties": [
          {
            "titre": "Suites de nombres réels",
            "contenus": [
              "Suites réelles : définitions (explicite, récursive, restriction d'une fonction), suites majorées, minorées, bornées, stationnaires, monotones, strictement monotones.",
              "Formes explicites des suites usuelles : arithmétiques, géométriques, arithmético-géométriques ($u_{n+1} = a u_n + b$) et récurrentes linéaires homogènes d'ordre 2 à équation caractéristique admettant des solutions réelles.",
              "Convergence et divergence (limite finie ou infinie, traduction quantifiée en $\\varepsilon$ et $n_0$, unicité de la limite, toute suite convergente est bornée).",
              "Opérations sur les limites, formes indéterminées, stabilité des inégalités larges, encadrement, divergence par minoration/majoration, limite monotone, suites adjacentes, sous-suites $(u_{2n})$ et $(u_{2n+1})$, et croissances comparées de $(n!)$, $(q^n)$, $(n^a)$ et $(\\ln^b n)$."
            ],
            "capacites": [
              "Déterminer l'expression explicite d'une suite arithmético-géométrique ou récurrente linéaire d'ordre 2 à racines réelles.",
              "Étudier la convergence d'une suite monotone et illustrer ou conjecturer son comportement avec Python."
            ]
          },
          {
            "titre": "Fonctions réelles d'une variable réelle : limite et continuité en un point",
            "contenus": [
              "Notion de limite finie ou infinie en un point $a$ ou en $\\pm\\infty$ (définition quantifiée), unicité, limite à gauche ($x \\to a^-$) et limite à droite ($x \\to a^+$).",
              "Opérations algébriques sur les limites, compatibilité avec l'ordre, théorème d'encadrement, limite d'une composée et image d'une suite convergente par une fonction ayant une limite.",
              "Théorèmes de limite par monotonie sur $]a, b[$ (existence de limites à gauche et à droite en tout point et aux bornes).",
              "Continuité en un point ($\\lim_{x \\to a} f(x) = f(a)$), opérations algébriques, composition et prolongement par continuité en un point."
            ],
            "capacites": [
              "Calculer des limites à l'aide des opérations algébriques, de la composition et des encadrements.",
              "Étudier la continuité en un point et déterminer un éventuel prolongement par continuité."
            ]
          },
          {
            "titre": "Propriétés globales des fonctions de la variable réelle",
            "contenus": [
              "Trigonométrie circulaire (formules d'addition, duplication, angles associés, équations et inéquations simples), parité/imparité (parties paire et impaire), monotonie, périodicité et fonctions bornées (structures d'espace vectoriel).",
              "Continuité sur un domaine et application aux suites récurrentes $u_{n+1} = f(u_n)$ (la limite dans $I$ est un point fixe de $f$).",
              "Théorème des valeurs intermédiaires, image d'un intervalle et d'un segment par une fonction continue (existence et atteinte de $\\max_{[a,b]} f$ et $\\min_{[a,b]} f$).",
              "Théorème de la bijection (continuité et stricte monotonie, bijection réciproque, méthode de dichotomie), étude globale et représentations graphiques.",
              "Fonctions de référence ($\\exp$, $\\ln$, $x^\\alpha$, $\\cos$, $\\sin$, $\\tan$, $\\arctan$, $|\\cdot|$, $\\lfloor \\cdot \\rfloor$), croissances comparées ($x^a \\ln^b x$, $|x|^a e^{bx}$) et fonctions du type $x \\mapsto u(x)^{v(x)}$."
            ],
            "capacites": [
              "Résoudre des équations $f(x) = \\alpha$ par le théorème de la bijection et la méthode de dichotomie.",
              "Tracer avec précision le graphe d'une fonction et celui de sa bijection réciproque."
            ]
          },
          {
            "titre": "Fonctions réelles d'une variable réelle : dérivation, intégration",
            "contenus": [
              "Dérivée à gauche, à droite, en un point, lien avec la continuité, opérations algébriques, dérivation d'une composée et d'une bijection réciproque, dérivées usuelles et fonctions de classe $\\mathcal{C}^1$.",
              "Théorème de Rolle, théorème et inégalité des accroissements finis (application sur des exemples de suites $u_{n+1} = f(u_n)$), caractérisation des fonctions constantes et monotones, et théorème du prolongement de la dérivée.",
              "Intégrale d'une fonction continue sur un segment $[a, b]$, sommes de Riemann (convergence démontrée pour $f$ de classe $\\mathcal{C}^1$), propriétés (linéarité, positivité, croissance, Chasles, inégalité triangulaire, fonction continue positive d'intégrale nulle).",
              "Primitives d'une fonction sur un intervalle (unicité à constante près, existence pour $f$ continue via $x \\mapsto \\int_a^x f(t)\\,\\mathrm{d}t$), intégration par parties et changement de variable ($\\mathcal{C}^1$ strictement monotone)."
            ],
            "capacites": [
              "Appliquer l'inégalité des accroissements finis et le théorème du prolongement $\\mathcal{C}^1$.",
              "Calculer des primitives et des intégrales par intégration par parties ou changement de variable, et illustrer la méthode des rectangles en Python."
            ]
          }
        ]
      },
      {
        "id": "ecs1-probabilites-fini",
        "period": "Première période",
        "titre": "Probabilité sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "univers fini",
          "evenements",
          "systeme complet",
          "conditionnelle",
          "bayes",
          "independance",
          "variable aleatoire",
          "esperance",
          "variance",
          "bernoulli",
          "binomiale",
          "uniforme"
        ],
        "resume": "Mise en place du cadre formalisé des probabilités sur un univers fini $\\Omega$ muni de $\\mathcal{P}(\\Omega)$, des formules de conditionnement, de l'indépendance et des premières variables aléatoires et lois usuelles.",
        "horsProgramme": [
          "Usage avancé de la combinatoire dans les exercices de première période"
        ],
        "parties": [
          {
            "titre": "Espace probabilisable fini",
            "contenus": [
              "Expérience aléatoire, issues, univers fini non vide $\\Omega$, événements et espace probabilisable $(\\Omega, \\mathcal{P}(\\Omega))$.",
              "Opérations sur les événements (contraire $\\overline{A}$, $A \\cap B$, $A \\cup B$, événement certain et impossible) et lien avec les connecteurs logiques.",
              "Événements incompatibles, incompatibles deux à deux et système complet d'événements (partition finie de $\\Omega$)."
            ],
            "capacites": [
              "Modéliser une expérience aléatoire simple à l'aide d'un espace probabilisable fini.",
              "Distinguer « incompatibles » et « incompatibles deux à deux » et identifier un système complet d'événements."
            ]
          },
          {
            "titre": "Espace probabilisé fini",
            "contenus": [
              "Probabilité $P : \\mathcal{P}(\\Omega) \\to [0, 1]$ additive vérifiant $P(\\Omega) = 1$, et espace probabilisé $(\\Omega, \\mathcal{P}(\\Omega), P)$.",
              "Détermination de $P$ par la famille $(P(\\{\\omega\\}))_{\\omega \\in \\Omega}$ ; cas particulier de l'équiprobabilité.",
              "Formule du crible de Poincaré (notamment pour deux ou trois événements)."
            ],
            "capacites": [
              "Calculer la probabilité d'une réunion d'événements à l'aide de l'additivité ou de la formule de Poincaré."
            ]
          },
          {
            "titre": "Probabilité conditionnelle, indépendance",
            "contenus": [
              "Probabilité conditionnelle $P_B(A) = P(A \\cap B)/P(B)$ pour $P(B) > 0$ (notation $P(A \\mid B)$) ; l'application $P_B$ est une probabilité sur $\\mathcal{P}(\\Omega)$.",
              "Formule des probabilités composées, formule des probabilités totales et formule de Bayes pour un système complet d'événements.",
              "Indépendance de deux événements ($P_B(A) = P(A)$ si $P(B) > 0$) et indépendance mutuelle d'une famille finie d'événements (stabilité par passage au contraire)."
            ],
            "capacites": [
              "Mettre en œuvre les formules des probabilités composées, totales et de Bayes sur des situations concrètes.",
              "Distinguer l'indépendance mutuelle de l'indépendance deux à deux."
            ]
          },
          {
            "titre": "Variables aléatoires réelles",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$, notations $\\{X = x\\}$, $\\{X \\le x\\}$, système complet d'événements associé, loi $P_X$ et fonction de répartition $F_X$ (fonction en escalier caractérisant la loi).",
              "Somme de deux variables aléatoires et composée $Y = f(X)$ dans des cas simples ($ax + b$, $x^2$, etc.).",
              "Espérance $E(X)$, positivité, linéarité, croissance, théorème de transfert, $E(aX+b) = aE(X)+b$, espérance d'un produit de deux variables indépendantes et variable centrée $\\tilde{X}$.",
              "Variance $V(X)$, écart-type $\\sigma(X) = \\sqrt{V(X)}$, formule de Koenig-Huygens, $V(aX+b) = a^2 V(X)$ et variable centrée réduite $X^*$.",
              "Lois usuelles finies : loi certaine, loi de Bernoulli $\\mathcal{B}(p)$ (lien avec l'indicatrice), loi binomiale $\\mathcal{B}(n, p)$ et loi uniforme $\\mathcal{U}(\\llbracket a, b \\rrbracket)$ (espérance et variance)."
            ],
            "capacites": [
              "Déterminer la loi, la fonction de répartition, l'espérance et la variance d'une variable aléatoire sur un univers fini.",
              "Reconnaître et utiliser les lois de Bernoulli, binomiale et uniforme discrète."
            ]
          }
        ]
      },
      {
        "id": "ecs1-complements-algebre",
        "period": "Seconde période",
        "titre": "Complément d'algèbre linéaire",
        "cat": "algebre",
        "keywords": [
          "dimension finie",
          "base incomplete",
          "rang",
          "somme directe",
          "supplementaire",
          "grassmann",
          "applications lineaires",
          "noyau",
          "image",
          "theoreme du rang",
          "projecteur",
          "symetrie",
          "hyperplan",
          "matrice de passage",
          "polynome annulateur"
        ],
        "resume": "Approfondissement de l'algèbre linéaire sur $\\mathbb{R}$ en dimension finie : théorie de la dimension, sommes directes, théorème du rang, représentations matricielles, changements de bases et polynômes annulateurs.",
        "horsProgramme": [
          "Tout résultat théorique général sur l'ensemble des polynômes annulateurs d'un endomorphisme ou d'une matrice"
        ],
        "parties": [
          {
            "titre": "Espace vectoriel de dimension finie",
            "contenus": [
              "Espaces admettant une famille génératrice finie, famille génératrice minimale, existence de bases et théorème de la base incomplète.",
              "Dimension $\\dim E$ : en dimension $n$, toute famille libre ou génératrice de cardinal $n$ est une base (le cardinal d'une famille libre est inférieur ou égal à celui d'une famille génératrice).",
              "Dimension d'un sous-espace vectoriel ($F \\subset E$ et $\\dim F = \\dim E \\implies F = E$) et rang d'une famille de vecteurs."
            ],
            "capacites": [
              "Montrer qu'une famille est une base en dimension $n$ par un argument de cardinal et de liberté (ou de caractère générateur).",
              "Calculer la dimension d'un sous-espace vectoriel et le rang d'une famille finie de vecteurs."
            ]
          },
          {
            "titre": "Somme de sous-espaces vectoriels",
            "contenus": [
              "Somme $F + G$ et somme directe $F \\oplus G$ de deux sous-espaces vectoriels (unicité de la décomposition) ; base adaptée à une somme directe.",
              "Sous-espaces vectoriels supplémentaires et existence d'un supplémentaire en dimension finie.",
              "Formule des dimensions $\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)$ et caractérisations d'une somme directe ou de la supplémentarité $E = F \\oplus G$ par la dimension et l'intersection."
            ],
            "capacites": [
              "Vérifier que deux sous-espaces sont en somme directe ou supplémentaires à l'aide des dimensions et de $F \\cap G = \\{0\\}$.",
              "Construire une base adaptée à une décomposition en somme directe."
            ]
          },
          {
            "titre": "Applications linéaires",
            "contenus": [
              "Espace vectoriel $\\mathcal{L}(E, F)$, composition, isomorphismes ($E$ de dimension $n$ ssi isomorphe à $\\mathbb{R}^n$ ou $\\mathcal{M}_{n,1}(\\mathbb{R})$), endomorphismes $\\mathcal{L}(E)$, automorphismes, puissances et formule du binôme sous hypothèse de commutation.",
              "Noyau $\\ker u$, image $\\operatorname{Im} u$ (lien avec les systèmes linéaires), projecteurs ($p^2 = p$) et symétries ($s^2 = \\mathrm{id}$) associés à deux supplémentaires.",
              "Rang d'une application linéaire et théorème du rang ($\\dim E = \\dim(\\ker u) + \\operatorname{rg}(u)$) ; caractérisation des isomorphismes et automorphismes en dimension finie (injectif $\\iff$ surjectif).",
              "Formes linéaires et hyperplans (noyau d'une forme linéaire non nulle, de dimension $n - 1$ en dimension $n$)."
            ],
            "capacites": [
              "Déterminer le noyau, l'image et le rang d'une application linéaire à l'aide du théorème du rang.",
              "Caractériser géométriquement et algébriquement un projecteur ou une symétrie."
            ]
          },
          {
            "titre": "Représentations matricielles",
            "contenus": [
              "Matrice colonne $\\mathrm{Mat}_{\\mathcal{B}}(x)$, matrice d'une famille finie $\\mathrm{Mat}_{\\mathcal{B}}(v_1, \\dots, v_p)$, matrice de passage $P_{\\mathcal{B}, \\mathcal{B}'}$ ($P_{\\mathcal{B}, \\mathcal{B}'}^{-1} = P_{\\mathcal{B}', \\mathcal{B}}$) et formule de changement de base.",
              "Rang d'une matrice $M \\in \\mathcal{M}_{n,p}(\\mathbb{R})$, structure des solutions de $MX = Y$ en lien avec $\\operatorname{rg}(M)$ et égalité $\\operatorname{rg}(M) = \\operatorname{rg}(^t M)$ (admise).",
              "Matrice $\\mathrm{Mat}_{\\mathcal{B}_F, \\mathcal{B}_E}(u)$ d'une application linéaire, action sur un vecteur, matrice d'une composée, matrice $\\mathrm{Mat}_{\\mathcal{B}}(u)$ d'un endomorphisme, changement de base, égalité $\\operatorname{rg}(u) = \\operatorname{rg}(\\mathrm{Mat}_{\\mathcal{B}_F, \\mathcal{B}_E}(u))$ et lien matrices inversibles / automorphismes.",
              "Polynôme d'endomorphisme et de matrice carrée, polynômes annulateurs et utilisation pour le calcul de puissances entières ou d'un inverse."
            ],
            "capacites": [
              "Traduire matriciellement une application linéaire, sa composée et un changement de bases.",
              "Utiliser la formule du binôme (sous commutation) ou un polynôme annulateur pour calculer les puissances ou l'inverse d'une matrice."
            ]
          }
        ]
      },
      {
        "id": "ecs1-complements-analyse",
        "period": "Seconde période",
        "titre": "Compléments d'analyse",
        "cat": "analyse",
        "keywords": [
          "asymptotique",
          "negligeable",
          "equivalent",
          "series numeriques",
          "convergence absolue",
          "riemann",
          "integrales generalisees",
          "taylor",
          "taylor-young",
          "taylor-lagrange",
          "developpements limites",
          "extrema",
          "convexite",
          "concavite",
          "inflexion",
          "asymptote"
        ],
        "resume": "Approfondissement du programme d'analyse de première période centré sur les comparaisons asymptotiques, les séries numériques, les intégrales généralisées, les formules de Taylor, les développements limités, l'étude des extrema et la convexité.",
        "horsProgramme": [
          "Propriété de Cauchy pour les suites et séries, produit de Cauchy de séries",
          "Composition de développements limités",
          "Recherche d'hypothèses minimales dans les théorèmes d'analyse (ex. Taylor-Lagrange énoncé pour une fonction $\\mathcal{C}^{n+1}$)",
          "Branches paraboliques lors de l'étude des graphes de fonctions"
        ],
        "parties": [
          {
            "titre": "Comparaison asymptotique de suites",
            "contenus": [
              "Suite négligeable devant une autre ($u_n = o(v_n)$), transitivité et rappel des croissances comparées de $(n!)$, $(q^n)$, $(n^a)$ et $(\\ln^b n)$.",
              "Suite équivalente ($u_n \\sim v_n \\iff u_n = v_n + o(v_n)$), symétrie, transitivité et compatibilité avec le produit, le quotient et l'élévation à une puissance."
            ],
            "capacites": [
              "Déterminer un équivalent simple d'une suite et l'utiliser pour calculer une limite."
            ]
          },
          {
            "titre": "Comparaison locale ou asymptotique de fonctions",
            "contenus": [
              "Fonction négligeable au voisinage de $a$ ($f(x) = o_{x \\to a}(g(x))$), transitivité et extension à $\\pm\\infty$.",
              "Fonction équivalente au voisinage de $a$ ($f \\sim_a g \\iff f = g + o_a(g)$), symétrie, transitivité, compatibilité avec le produit, le quotient et l'élévation à une puissance.",
              "Croissances comparées des exponentielles, puissances et logarithmes au voisinage de $+\\infty$, $0^+$ et $\\pm\\infty$, et utilisation de changements de variable."
            ],
            "capacites": [
              "Utiliser les équivalents et négligeabilités pour lever des indéterminations au voisinage d'un point ou de $\\pm\\infty$."
            ]
          },
          {
            "titre": "Séries numériques",
            "contenus": [
              "Série $\\sum u_n$, sommes partielles $S_p$, convergence, divergence, somme $\\sum_{k=0}^{+\\infty} u_k$, restes, divergence grossière et espace vectoriel des séries convergentes (linéarité de la somme).",
              "Séries à termes positifs : convergence par majoration des sommes partielles et comparaison ($u_n \\le v_n$, $u_n = o(v_n)$, $u_n \\sim v_n$).",
              "Convergence absolue (implique la convergence, décomposition $u_k = u_k^+ - u_k^-$, inégalité triangulaire, critère $u_n = o(v_n)$ avec $\\sum v_n$ convergente à termes positifs).",
              "Séries de référence : géométriques et leurs deux premières dérivées (avec formules de sommation), séries de Riemann, série exponentielle $\\sum_{k=0}^{+\\infty} \\frac{x^k}{k!} = e^x$ ; lien entre $(u_n)$ et la série télescopique $\\sum (u_{k+1} - u_k)$."
            ],
            "capacites": [
              "Établir la nature d'une série standard par comparaison aux séries de référence et calculer les sommes des séries géométriques, dérivées et exponentielles.",
              "Utiliser Python pour conjecturer la nature d'une série."
            ]
          },
          {
            "titre": "Intégration sur un intervalle quelconque (Intégrales généralisées)",
            "contenus": [
              "Convergence et divergence de l'intégrale d'une fonction continue sur $[a, b[$ ($-\\infty < a < b \\le +\\infty$) et propriétés des intégrales convergentes (linéarité, Chasles, positivité, cas d'une fonction positive d'intégrale nulle).",
              "Intégrales de fonctions positives : convergence par majoration de $\\int_a^x f(t)\\,\\mathrm{d}t$ et comparaison ($f \\le g$, $f = o_b(g)$, $f \\sim_b g$).",
              "Convergence absolue (implique la convergence, décomposition $f = f^+ - f^-$, critère $f = o_b(g)$) et extension à $]a, b]$ ou aux réunions finies d'intervalles ouverts.",
              "Intégrales de référence ($\\int_1^{+\\infty} t^{-\\alpha}\\mathrm{d}t$, $\\int_0^1 t^{-\\alpha}\\mathrm{d}t$, $\\int_a^b (t-a)^{-\\alpha}\\mathrm{d}t$, $\\int_a^b (b-t)^{-\\beta}\\mathrm{d}t$, $\\int_0^{+\\infty} e^{-\\gamma t}\\mathrm{d}t$), intégration par parties et changement de variable $\\mathcal{C}^1$ bijectif par passage à la limite."
            ],
            "capacites": [
              "Établir la convergence ou la divergence d'une intégrale généralisée par comparaison aux intégrales de référence.",
              "Calculer une intégrale généralisée convergente par IPP ou changement de variable sur un segment puis passage à la limite."
            ]
          },
          {
            "titre": "Dérivées successives, formules de Taylor",
            "contenus": [
              "Fonction $p$ fois dérivable ($f^{(p)}(a)$, $\\frac{\\mathrm{d}^p f}{\\mathrm{d}t^p}(a)$), fonctions de classe $\\mathcal{C}^p$ et $\\mathcal{C}^\\infty$, opérations algébriques, formule de Leibniz, composition et dérivée $k$-ième d'un polynôme.",
              "Formule de Taylor avec reste intégral et inégalité de Taylor-Lagrange à l'ordre $n$ pour une fonction de classe $\\mathcal{C}^{n+1}$ (ou $\\mathcal{C}^\\infty$), formule de Taylor-Young pour une fonction de classe $\\mathcal{C}^n$.",
              "Caractérisation de l'ordre de multiplicité d'une racine d'un polynôme par l'annulation des dérivées successives."
            ],
            "capacites": [
              "Calculer des dérivées successives (formule de Leibniz) et appliquer les formules de Taylor pour majorer une erreur ou obtenir un développement local."
            ]
          },
          {
            "titre": "Développements limités",
            "contenus": [
              "Définition et unicité du développement limité à l'ordre $n$ en $a$ (reste $x^n \\varepsilon(x)$ ou $o(x^n)$) et lien entre le DL à l'ordre 1 et la dérivée.",
              "Somme et produit de développements limités en $a$ ; obtention de DL à l'aide de la formule de Taylor-Young.",
              "Développements limités usuels en $0$ : $e^x$, $\\ln(1+x)$, $(1+x)^\\alpha$, $\\sin x$ et $\\cos x$ ; allure locale d'un graphe à partir du premier terme non linéaire ($k = 2$, $k = 3$)."
            ],
            "capacites": [
              "Connaître les DL usuels en $0$ et calculer les DL de sommes et produits sur des exemples sans technicité excessive.",
              "Utiliser les DL pour calculer des limites et étudier la position locale d'une courbe par rapport à sa tangente."
            ]
          },
          {
            "titre": "Extrema de fonctions à valeurs réelles",
            "contenus": [
              "Extremum local, extremum global et théorème des bornes atteintes (toute fonction continue sur un segment admet un maximum et un minimum globaux).",
              "Point critique ($f'(x) = 0$) et condition nécessaire d'extremum local pour une fonction dérivable sur un intervalle ouvert.",
              "Condition suffisante d'extremum local en un point critique pour une fonction de classe $\\mathcal{C}^2$ sur un ouvert ($f''(a) \\ne 0$)."
            ],
            "capacites": [
              "Distinguer la recherche d'extrema sur un segment de celle sur un intervalle ouvert.",
              "Déterminer la nature d'un point critique à l'aide du signe de $f''(a)$ (via Taylor-Young à l'ordre 2)."
            ]
          },
          {
            "titre": "Convexité et concavité de fonctions réelles de la variable réelle",
            "contenus": [
              "Fonctions convexes et concaves, inégalité de convexité et généralisation à $n$ points ($\\sum_{i=1}^n \\lambda_i = 1$, $\\lambda_i \\ge 0$) ; interprétation géométrique (position par rapport aux cordes, inégalité des pentes).",
              "Caractérisation pour une fonction de classe $\\mathcal{C}^1$ (croissance de $f'$, position par rapport aux tangentes) et de classe $\\mathcal{C}^2$ ($f'' \\ge 0$).",
              "Condition suffisante de minimum global en un point critique d'une fonction convexe sur un intervalle ouvert ; point d'inflexion et interprétation géométrique."
            ],
            "capacites": [
              "Démontrer des inégalités par convexité/concavité et identifier les points d'inflexion d'une courbe."
            ]
          },
          {
            "titre": "Application aux graphes de fonctions",
            "contenus": [
              "Synthèse des outils précédents pour l'étude graphique d'une fonction : allure locale et tangentes, convexité, points d'inflexion, asymptotes éventuelles (dont asymptotes obliques et position relative), recherche d'extrema et preuve d'inégalités."
            ],
            "capacites": [
              "Mener une étude complète et tracer avec précision la courbe représentative d'une fonction."
            ]
          }
        ]
      },
      {
        "id": "ecs1-probabilites-quelconque",
        "period": "Seconde période",
        "titre": "Probabilités sur un univers quelconque",
        "cat": "probabilites",
        "keywords": [
          "tribu",
          "sigma-algebre",
          "espace probabilise",
          "limite monotone",
          "presque sure",
          "negligeable",
          "variable aleatoire discrete",
          "esperance",
          "variance",
          "geometrique",
          "poisson",
          "couple",
          "transfert",
          "markov",
          "bienayme-tchebychev",
          "loi faible des grands nombres",
          "approximation"
        ],
        "resume": "Extension du calcul des probabilités à un univers quelconque $(\\Omega, \\mathcal{A}, P)$ pour traiter les expériences infinies, les variables aléatoires discrètes infinies, les couples de variables discrètes et les premiers résultats de convergence.",
        "horsProgramme": [
          "Étude des problèmes théoriques sous-jacents à l'axiomatisation par tribus",
          "Définition générale de la convergence en probabilité et de la convergence en loi"
        ],
        "parties": [
          {
            "titre": "Espace probabilisé",
            "contenus": [
              "Tribu ($\\sigma$-algèbre) $\\mathcal{A}$ sur $\\Omega$, système complet fini ou dénombrable d'événements et tribu engendrée par un système complet.",
              "Espace probabilisé $(\\Omega, \\mathcal{A}, P)$ avec $P$ $\\sigma$-additive, propriétés presque sûre (quasi-certaine) et événement négligeable.",
              "Propriétés de limite monotone pour les suites croissantes ou décroissantes d'événements.",
              "Probabilité conditionnelle $P_A$ (nouvel espace probabilisé $(\\Omega, \\mathcal{A}, P_A)$), formules des probabilités composées et totales (cas dénombrable), et indépendance mutuelle d'une famille quelconque d'événements."
            ],
            "capacites": [
              "Utiliser la $\\sigma$-additivité, la continuité monotone et la formule des probabilités totales dans un cadre dénombrable.",
              "Distinguer indépendance deux à deux et indépendance mutuelle."
            ]
          },
          {
            "titre": "Variables aléatoires, généralités",
            "contenus": [
              "Définition d'une variable aléatoire réelle ($\\{X \\le a\\} \\in \\mathcal{A}$ pour tout $a \\in \\mathbb{R}$) et notations usuelles.",
              "Fonction de répartition $F_X(x) = P(\\{X \\le x\\})$ : croissance et continuité à droite, limites $0$ en $-\\infty$ et $1$ en $+\\infty$, $P(\\{X = a\\}) = F_X(a) - \\lim_{x \\to a^-} F_X(x)$, et caractérisation de la loi $P_X$ par $F_X$ (admise).",
              "Indépendance mutuelle de $n$ variables aléatoires réelles (caractérisation par les fonctions de répartition ou par les intervalles)."
            ],
            "capacites": [
              "Utiliser les propriétés caractéristiques de la fonction de répartition pour calculer des probabilités d'intervalles ou de points."
            ]
          },
          {
            "titre": "Variables aléatoires réelles discrètes",
            "contenus": [
              "Variable aléatoire discrète ($P(\\{X \\in S\\}) = 1$ avec $S$ fini ou dénombrable), système complet $(\\{X = x\\})_{x \\in X(\\Omega)}$ et tribu engendrée $\\mathcal{A}_X$.",
              "Caractérisation de la loi par la donnée des $P(\\{X = x\\})$ ($\\sum_{x \\in X(\\Omega)} P(\\{X = x\\}) = 1$) et loi d'une variable composée $Y = f(X)$."
            ],
            "capacites": [
              "Déterminer la loi d'une variable aléatoire discrète et celle d'une fonction $f(X)$."
            ]
          },
          {
            "titre": "Espérance et variance dans le cas discret",
            "contenus": [
              "Espérance d'une variable discrète infinie par convergence absolue de $\\sum x_j P(\\{X = x_j\\})$ (indépendante de l'indexation).",
              "Propriétés de $E$ (positivité, linéarité, croissance), existence par domination ($0 \\le |X| \\le Y$), théorème de transfert, transformation affine $E(aX+b)$ et variable centrée $\\tilde{X}$.",
              "Variance $V(X) = E((X - E(X))^2)$ (existence par convergence de $\\sum x_j^2 P(\\{X = x_j\\})$), écart-type $\\sigma(X)$, formule de Koenig-Huygens, $V(aX+b) = a^2 V(X)$ et variable centrée réduite $X^*$."
            ],
            "capacites": [
              "Justifier l'existence et calculer l'espérance et la variance d'une variable discrète infinie à l'aide des séries."
            ]
          },
          {
            "titre": "Lois discrètes infinies usuelles",
            "contenus": [
              "Retour sur les lois finies (certaine, Bernoulli, binomiale) et leurs fonctions de répartition.",
              "Loi géométrique $\\mathcal{G}(p)$ ($p \\in ]0, 1[$) : loi $P(X = k) = p(1-p)^{k-1}$ ($k \\ge 1$), temps d'attente d'un premier succès, espérance et variance.",
              "Loi de Poisson $\\mathcal{P}(\\lambda)$ ($\\lambda > 0$) : loi $P(X = k) = \\frac{\\lambda^k}{k!} e^{-\\lambda}$ ($k \\in \\mathbb{N}$), modélisation, espérance et variance."
            ],
            "capacites": [
              "Modéliser une situation aléatoire par une loi géométrique ou de Poisson et simuler des lois discrètes en Python."
            ]
          },
          {
            "titre": "Couples de variables aléatoires réelles discrètes",
            "contenus": [
              "Loi d'un couple $(X, Y)$ discret caractérisée par les $P([X=x] \\cap [Y=y])$ et indépendance de deux variables aléatoires discrètes.",
              "Stabilité par somme de variables indépendantes pour la loi binomiale (de même paramètre $p$) et pour la loi de Poisson.",
              "Loi de $Z = g(X, Y)$ dans des cas simples ($\\min(X, Y)$, $\\max(X, Y)$, $X + Y$), théorème de transfert pour un couple et espérance d'un produit de variables indépendantes ($E(XY) = E(X)E(Y)$)."
            ],
            "capacites": [
              "Déterminer la loi conjointe, les lois marginales et la loi d'une fonction simple d'un couple discret."
            ]
          },
          {
            "titre": "Convergence et approximations",
            "contenus": [
              "Inégalité de Markov ($P(X \\ge \\lambda) \\le \\frac{E(X)}{\\lambda}$ pour $X \\ge 0$) et inégalité de Bienaymé-Tchebychev ($P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$).",
              "Loi faible des grands nombres : pour une suite $(X_n)$ i.i.d. d'espérance $m$ et admettant une variance, $P(|\\overline{X}_n - m| \\ge \\varepsilon) \\to 0$ (et cas particulier de la loi binomiale).",
              "Approximation d'une loi binomiale $\\mathcal{B}(n, \\lambda/n)$ par une loi de Poisson $\\mathcal{P}(\\lambda)$ ($\\lambda > 0$)."
            ],
            "capacites": [
              "Appliquer les inégalités de Markov et de Bienaymé-Tchebychev et interpréter la loi faible des grands nombres (sans définir formellement la convergence en probabilité ou en loi)."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1XIAN52i2QWFhIVLV9ca7WiTCVdlGu42m/view?usp=sharing"
  },
  "ecs2": {
    "officialTitle": "Programme officiel de Mathématiques — Classe ECS 2 (Maroc)",
    "sections": [
      {
        "id": "ecs2-algebre-lineaire-bilineaire",
        "period": "Première période",
        "titre": "Algèbre linéaire et bilinéaire",
        "cat": "algebre",
        "keywords": [
          "somme directe",
          "changement de base",
          "matrices semblables",
          "trace",
          "valeurs propres",
          "vecteurs propres",
          "sous-espaces propres",
          "spectre",
          "diagonalisation",
          "reduction",
          "polynome annulateur",
          "produit scalaire",
          "cauchy-schwarz",
          "orthogonalite",
          "euclidien",
          "base orthonormee",
          "matrice orthogonale"
        ],
        "resume": "Compléments d'algèbre linéaire en dimension finie sur $\\mathbb{R}$, réduction des endomorphismes et des matrices carrées (diagonalisation), et introduction aux espaces euclidiens et au produit scalaire.",
        "horsProgramme": [
          "Toute propriété de la trace autre que la linéarité, $\\mathrm{tr}(AB)=\\mathrm{tr}(BA)$ et l'invariance par similitude",
          "Toute connaissance supplémentaire sur les polynômes annulateurs",
          "Exigibilité de la méthode d'orthonormalisation de Schmidt",
          "Toute connaissance sur les matrices orthogonales autre que $P^{-1} = P^T$"
        ],
        "parties": [
          {
            "titre": "Compléments d'algèbre linéaire",
            "contenus": [
              "Somme et somme directe d'une famille finie de sous-espaces vectoriels (unicité de la décomposition du vecteur nul, concaténation de bases, base adaptée) et caractérisation dimensionnelle ($\\dim(\\sum_{i=1}^p F_i) \\le \\sum_{i=1}^p \\dim F_i$ avec égalité ssi somme directe).",
              "Changement de base : matrice d'un endomorphisme $\\mathrm{Mat}_{\\mathcal{B}}(f)$, matrice de passage $P_{\\mathcal{B}, \\mathcal{C}}$ ($P_{\\mathcal{B}, \\mathcal{C}}^{-1} = P_{\\mathcal{C}, \\mathcal{B}}$) et formules $X_{\\mathcal{B}} = P_{\\mathcal{B}, \\mathcal{C}} X_{\\mathcal{C}}$ et $\\mathrm{Mat}_{\\mathcal{B}}(f) = P_{\\mathcal{B}, \\mathcal{C}} \\mathrm{Mat}_{\\mathcal{C}}(f) P_{\\mathcal{B}, \\mathcal{C}}^{-1}$.",
              "Matrices semblables ($M = PNP^{-1}$) et trace d'une matrice carrée : linéarité, $\\mathrm{tr}(AB) = \\mathrm{tr}(BA)$ et invariance par changement de base."
            ],
            "capacites": [
              "Caractériser une somme directe de $p$ sous-espaces par la dimension et construire une base adaptée.",
              "Utiliser les formules de changement de base et l'invariance de la trace comme outil pour la recherche de valeurs propres."
            ]
          },
          {
            "titre": "Éléments propres des endomorphismes et des matrices carrées, réduction",
            "contenus": [
              "Valeurs propres, vecteurs propres, sous-espaces propres et spectre $\\mathrm{Sp}(f)$, $\\mathrm{Sp}(M)$ ; valeurs propres des matrices triangulaires ; éléments propres de $Q(f)$ et $Q(M)$.",
              "Polynômes annulateurs : tout endomorphisme en dimension finie (toute matrice carrée) admet un polynôme annulateur non nul ; toute valeur propre annule tout polynôme annulateur (exemples des homothéties, projecteurs et symétries).",
              "En dimension finie, somme directe des sous-espaces propres associés à des valeurs propres distinctes, liberté d'une concaténation de familles libres issues de sous-espaces propres distincts, au plus $n$ valeurs propres en dimension $n$.",
              "Diagonalisabilité : caractérisations ($E = \\bigoplus_{\\lambda \\in \\mathrm{Sp}(f)} \\ker(f - \\lambda \\mathrm{id}_E)$, $\\sum_{\\lambda \\in \\mathrm{Sp}(f)} \\dim \\ker(f - \\lambda \\mathrm{id}_E) = \\dim E$, existence d'une base de vecteurs propres, $P^{-1}MP$ diagonale), cas de $n$ valeurs propres distinctes et calcul des puissances."
            ],
            "capacites": [
              "Déterminer les valeurs propres et sous-espaces propres d'un endomorphisme ou d'une matrice carrée.",
              "Justifier la diagonalisabilité, effectuer la réduction et calculer $M^k$."
            ]
          },
          {
            "titre": "Algèbre bilinéaire",
            "contenus": [
              "Produit scalaire sur un $\\mathbb{R}$-espace vectoriel (forme bilinéaire symétrique définie positive), produit scalaire canonique sur $\\mathbb{R}^n$, autres exemples et norme euclidienne associée.",
              "Inégalité de Cauchy-Schwarz et cas d'égalité, vecteurs et sous-espaces orthogonaux, familles orthogonales et orthonormales (toute famille orthogonale sans vecteur nul est libre) et théorème de Pythagore.",
              "Espaces euclidiens : existence de bases orthonormées, complétion d'une famille orthonormée en base orthonormée, expression des coordonnées, de la norme ($\\|x\\|^2 = X^T X$) et du produit scalaire ($\\langle x, y \\rangle = X^T Y$) en base orthonormée.",
              "Changement de bases orthonormées (matrice orthogonale $P^{-1} = P^T$) et supplémentaire orthogonal $F^\\perp$."
            ],
            "capacites": [
              "Vérifier qu'une application définit un produit scalaire et appliquer l'inégalité de Cauchy-Schwarz.",
              "Manipuler les coordonnées, normes, produits scalaires et changements de base en base orthonormée."
            ]
          }
        ]
      },
      {
        "id": "ecs2-fonctions-rn",
        "period": "Première période",
        "titre": "Fonctions réelles définies sur $\\mathbb{R}^n$",
        "cat": "analyse",
        "keywords": [
          "fonctions de plusieurs variables",
          "rn",
          "graphe",
          "lignes de niveau",
          "continuite",
          "derivees partielles",
          "gradient",
          "classe c1",
          "classe c2",
          "developpement limite",
          "extremum",
          "point critique"
        ],
        "resume": "Introduction aux fonctions numériques de $n$ variables réelles définies sur tout $\\mathbb{R}^n$ (muni de sa structure euclidienne canonique) : continuité, calcul différentiel jusqu'à l'ordre 2, développement limité d'ordre 1 et condition nécessaire d'extremum.",
        "horsProgramme": [
          "Étude de la continuité d'une fonction en un point pathologique",
          "Étude des recollements de formules lorsque $f$ est définie par plusieurs formules sur $\\mathbb{R}^n$",
          "Détermination théorique de la classe d'une fonction"
        ],
        "parties": [
          {
            "titre": "Introduction aux fonctions définies sur $\\mathbb{R}^n$",
            "contenus": [
              "Fonctions définies sur $\\mathbb{R}^n$ à valeurs dans $\\mathbb{R}$ (exemples de 2, 3 ou $n$ variables, fonctions affines et polynomiales), équation du graphe et lignes de niveau pour deux variables.",
              "Continuité en un point $x_0 \\in \\mathbb{R}^n$ ($\\forall \\varepsilon > 0, \\exists \\alpha > 0, \\forall x \\in \\mathbb{R}^n, \\|x - x_0\\| \\le \\alpha \\implies |f(x) - f(x_0)| \\le \\varepsilon$) et continuité sur $\\mathbb{R}^n$.",
              "Opérations sur les fonctions continues (somme, produit, quotient, composition par une fonction continue d'une variable) et continuité des fonctions polynomiales de $n$ variables (admis)."
            ],
            "capacites": [
              "Illustrer les graphes et lignes de niveau à l'aide de `matplotlib.pyplot` en Python.",
              "Justifier la continuité sur $\\mathbb{R}^n$ par opérations algébriques et composition."
            ]
          },
          {
            "titre": "Calcul différentiel",
            "contenus": [
              "Fonctions partielles en un point, dérivées partielles d'ordre 1 ($\\partial_i f$), gradient $\\nabla f(a) = (\\partial_1 f(a), \\dots, \\partial_n f(a))$ et son interprétation géométrique, dérivées partielles d'ordre 2 ($\\partial_{i,j}^2 f = \\partial_i(\\partial_j f)$).",
              "Fonctions de classe $\\mathcal{C}^1$ et $\\mathcal{C}^2$ sur $\\mathbb{R}^n$, opérations (somme, produit, quotient, composition avec une fonction d'une variable) et cas des fonctions polynomiales.",
              "Développement limité à l'ordre 1 d'une fonction $\\mathcal{C}^1$ : $f(x+h) = f(x) + \\langle \\nabla f(x), h \\rangle + \\|h\\|\\varepsilon(h)$ (admis) et dérivation de $t \\mapsto g(t) = f(x+th)$ ($g'(t) = \\langle \\nabla f(x+th), h \\rangle$).",
              "Recherche d'extremum sur $\\mathbb{R}^n$ : définition d'extremum local/global, condition nécessaire du premier ordre ($\\nabla f(a) = 0$) et notion de point critique."
            ],
            "capacites": [
              "Calculer les dérivées partielles d'ordre 1 et 2 et le gradient d'une fonction de $n$ variables.",
              "Déterminer les points critiques d'une fonction de classe $\\mathcal{C}^1$ sur $\\mathbb{R}^n$."
            ]
          }
        ]
      },
      {
        "id": "ecs2-complements-probabilites",
        "period": "Première période",
        "titre": "Compléments de probabilités ; couples et $n$-uplets de variables aléatoires réelles",
        "cat": "probabilites",
        "keywords": [
          "esperance conditionnelle",
          "esperance totale",
          "variable a densite",
          "densite",
          "fonction de repartition",
          "transfert",
          "loi uniforme",
          "loi exponentielle",
          "loi normale",
          "gauss",
          "loi gamma",
          "variance",
          "vecteur aleatoire",
          "n-uplet",
          "independance mutuelle",
          "coalitions",
          "covariance",
          "correlation",
          "convolution"
        ],
        "resume": "Consolidation des variables discrètes (espérance conditionnelle et totale), introduction des variables aléatoires à densité et des lois continues usuelles, et extension des propriétés d'indépendance, d'espérance et de variance aux $n$-uplets de variables aléatoires.",
        "horsProgramme": [
          "Théorie des familles sommables",
          "Vérification qu'une fonction donnée est une variable aléatoire",
          "Définition générale de l'espérance ou des moments dans un cadre quelconque",
          "Étude pour $n > 2$ de $n$-uplets à composantes non indépendantes"
        ],
        "parties": [
          {
            "titre": "Compléments sur les variables aléatoires réelles",
            "contenus": [
              "Rappels sur $(\\Omega, \\mathcal{A}, P)$, variable aléatoire réelle, fonction de répartition et caractérisation de la loi (admise) ; stabilité par combinaison linéaire, produit, $\\min$ et $\\max$ d'une famille finie.",
              "Espérance conditionnelle $E(X \\mid A)$ (espérance de $X$ pour $P_A$ lorsque $P(A) \\ne 0$) et formule de l'espérance totale pour une variable discrète $X$ et un système complet dénombrable $(A_n)_{n \\in \\mathbb{N}}$ ($E(X) = \\sum_{n \\in \\mathbb{N}} E(X \\mid A_n)P(A_n)$ sous convergence absolue)."
            ],
            "capacites": [
              "Appliquer la formule de l'espérance totale après vérification de la convergence de $\\sum E(|X| \\mid A_n)P(A_n)$."
            ]
          },
          {
            "titre": "Introduction aux variables aléatoires à densité",
            "contenus": [
              "Densité de probabilité sur $\\mathbb{R}$ (continue sauf en un nombre fini de points, positive et $\\int_{-\\infty}^{+\\infty} f(t)\\,\\mathrm{d}t = 1$) et variable aléatoire à densité ($F_X$ continue sur $\\mathbb{R}$ et $\\mathcal{C}^1$ hors un ensemble fini de points, $F_X(x) = \\int_{-\\infty}^x f_X(t)\\,\\mathrm{d}t$).",
              "Caractérisation de la loi par une densité, existence d'une variable aléatoire de densité donnée (admise), transformation affine $aX+b$ ($a \\ne 0$) et calculs de loi de $X^2$ et $\\varphi(X)$ ($\\varphi$ de classe $\\mathcal{C}^1$ strictement monotone sur $X(\\Omega)$).",
              "Espérance $E(X) = \\int_{-\\infty}^{+\\infty} t f_X(t)\\,\\mathrm{d}t$ (sous convergence absolue), variables centrées, linéarité, croissance, existence par domination et théorème de transfert ($E(g(X)) = \\int_{-\\infty}^{+\\infty} g(t) f_X(t)\\,\\mathrm{d}t$)."
            ],
            "capacites": [
              "Déterminer la fonction de répartition et la densité de $aX+b$, $X^2$ ou $\\varphi(X)$.",
              "Justifier l'existence de l'espérance (ou de $E(g(X))$) par convergence absolue ou domination et la calculer."
            ]
          },
          {
            "titre": "Lois de variables aléatoires à densité usuelles",
            "contenus": [
              "Loi uniforme $\\mathcal{U}([a, b])$ sur un segment $[a, b]$ : densité, espérance et lien $X \\hookrightarrow \\mathcal{U}([0,1]) \\iff a + (b-a)X \\hookrightarrow \\mathcal{U}([a, b])$. ",
              "Loi exponentielle $\\mathcal{E}(\\lambda)$ ($\\lambda > 0$) : densité, espérance, caractérisation par l'absence de mémoire et lien $\\frac{1}{\\lambda}X \\hookrightarrow \\mathcal{E}(\\lambda)$ pour $X \\hookrightarrow \\mathcal{E}(1)$.",
              "Loi normale $\\mathcal{N}(\\mu, \\sigma^2)$ et centrée réduite $\\mathcal{N}(0, 1)$ : stabilité par transformation affine ($a \\ne 0$), propriété $\\Phi(-x) = 1 - \\Phi(x)$, table et tracé en Python.",
              "Lois $\\gamma(\\nu)$ ($\\nu > 0$) : densité $\\frac{1}{\\Gamma(\\nu)} t^{\\nu-1} e^{-t} \\mathbf{1}_{]0, +\\infty[}(t)$, relation $\\Gamma(\\nu+1) = \\nu \\Gamma(\\nu)$ ($\\Gamma(n+1) = n!$), espérance et calcul des moments."
            ],
            "capacites": [
              "Utiliser la fonction de répartition $\\Phi$ de $\\mathcal{N}(0, 1)$, la table de la loi normale et Python pour représenter les densités.",
              "Exploiter la caractérisation sans mémoire de la loi exponentielle et la relation fonctionnelle de $\\Gamma$."
            ]
          },
          {
            "titre": "Variances des variables aléatoires à densité",
            "contenus": [
              "Variance, écart-type, variables centrées et centrées réduites ; équivalence entre l'existence de l'espérance et de la variance et l'existence de $E(X^2)$ (admise).",
              "Variance des lois usuelles (uniforme sur un segment $[a, b]$, exponentielle, normale) et exemples de variables sans variance."
            ],
            "capacites": [
              "Connaître et savoir retrouver les variances des lois usuelles à densité."
            ]
          },
          {
            "titre": "n-uplets de variables aléatoires réelles ; généralisation des propriétés de l'espérance et de la variance",
            "contenus": [
              "Loi d'un vecteur aléatoire $(X_1, \\dots, X_n)$ via $F_{(X_1, \\dots, X_n)}$, lois marginales, caractérisation dans le cas discret et conservation de l'égalité en loi par une fonction continue $g : \\mathbb{R}^n \\to \\mathbb{R}$.",
              "Indépendance mutuelle de $n$ variables aléatoires (caractérisations par la fonction de répartition, par les intervalles et dans le cas discret) et lemme des coalitions.",
              "Cas du couple et généralisation de $E$ et $V$ : espérance d'un produit de variables indépendantes, covariance $\\mathrm{Cov}(X, Y)$ (bilinéarité, symétrie, positivité, formule de Huygens), $V(X+Y) = V(X) + V(Y) + 2\\mathrm{Cov}(X, Y)$ et coefficient de corrélation linéaire $\\rho(X, Y) \\in [-1, 1]$ (interprétation de $\\rho = \\pm 1$).",
              "Sommes de variables aléatoires indépendantes : densité de $X + Y$ par produit de convolution ($\\int_{-\\infty}^{+\\infty} f_X(t) f_Y(x-t)\\,\\mathrm{d}t$), stabilité de la loi gamma ($\\gamma(\\nu_1 + \\nu_2)$), somme de $n$ variables $\\mathcal{E}(1)$ ou $\\mathcal{E}(\\lambda)$ et stabilité de la loi normale."
            ],
            "capacites": [
              "Utiliser le lemme des coalitions, calculer une covariance et une corrélation linéaire.",
              "Déterminer la loi d'une somme de variables indépendantes par produit de convolution ou stabilité des lois gamma et normale."
            ]
          }
        ]
      },
      {
        "id": "ecs2-complements-algebre-bilineaire",
        "period": "Seconde période",
        "titre": "Compléments d'algèbre bilinéaire",
        "cat": "algebre",
        "keywords": [
          "endomorphisme symetrique",
          "matrice symetrique",
          "projection orthogonale",
          "moindres carres",
          "regression",
          "theoreme spectral",
          "diagonalisation orthogonale",
          "euclidien"
        ],
        "resume": "Étude des endomorphismes symétriques d'un espace euclidien, de la projection orthogonale (avec application aux moindres carrés) et théorème spectral de réduction des matrices symétriques réelles.",
        "horsProgramme": [
          "Exigibilité de la formule explicite donnant $X$ réalisant le minimum dans le problème des moindres carrés"
        ],
        "parties": [
          {
            "titre": "Endomorphismes symétriques d'un espace euclidien, matrices symétriques",
            "contenus": [
              "Endomorphisme symétrique d'un espace euclidien $E$ ($\\langle f(x), y \\rangle = \\langle x, f(y) \\rangle$) et caractérisation par la symétrie de sa matrice dans une base orthonormée.",
              "Stabilité de $F^\\perp$ par un endomorphisme symétrique $f$ lorsque $F$ est stable par $f$.",
              "Orthogonalité deux à deux des sous-espaces propres d'un endomorphisme symétrique (et orthogonalité des vecteurs propres associés à des valeurs propres distinctes)."
            ],
            "capacites": [
              "Reconnaître un endomorphisme symétrique à l'aide de sa matrice dans une base orthonormée.",
              "Exploiter la stabilité de l'orthogonal et l'orthogonalité des sous-espaces propres."
            ]
          },
          {
            "titre": "Projection orthogonale",
            "contenus": [
              "Projection orthogonale $p_F$ sur un sous-espace $F$ : pour une base orthonormée $(u_1, \\dots, u_k)$ de $F$, $p_F(x) = \\sum_{i=1}^k \\langle u_i, x \\rangle u_i$ et $\\mathrm{Mat}_{\\mathcal{B}}(p_F) = \\sum_{i=1}^k U_i U_i^T$ en base orthonormée $\\mathcal{B}$.",
              "Caractérisation du projeté orthogonal par minimisation de la distance ($y = p_F(x) \\iff \\|x - y\\| = \\min_{z \\in F} \\|x - z\\|$) ; application au problème des moindres carrés ($\\min \\|AX - B\\|$ avec $A \\in \\mathcal{M}_{n,p}(\\mathbb{R})$ de rang $p$) et à la droite de régression.",
              "Caractérisation : un projecteur $p$ est un projecteur orthogonal si et seulement si c'est un endomorphisme symétrique."
            ],
            "capacites": [
              "Calculer un projeté orthogonal et résoudre un problème simple de moindres carrés ou de droite de régression."
            ]
          },
          {
            "titre": "Réduction des endomorphismes et des matrices symétriques",
            "contenus": [
              "Tout endomorphisme symétrique d'un espace euclidien est diagonalisable dans une base orthonormée de vecteurs propres (résultat admis), avec sous-espaces propres orthogonaux.",
              "Toute matrice symétrique réelle $M$ est orthogonalement diagonalisable : il existe $P$ orthogonale et $D = \\mathrm{diag}(\\lambda_1, \\dots, \\lambda_n)$ telles que $M = PDP^{-1} = PDP^T$, et $M = \\sum_{i=1}^n \\lambda_i X_i X_i^T$."
            ],
            "capacites": [
              "Diagonaliser une matrice symétrique réelle dans une base orthonormée de vecteurs propres."
            ]
          }
        ]
      },
      {
        "id": "ecs2-extrema-rn",
        "period": "Seconde période",
        "titre": "Fonctions réelles de $n$ variables réelles définies sur un ouvert de $\\mathbb{R}^n$ ; recherche d'extrema",
        "cat": "analyse",
        "keywords": [
          "ouvert",
          "ferme",
          "borne",
          "schwarz",
          "hessienne",
          "forme quadratique",
          "developpement limite ordre 2",
          "extremum",
          "point critique",
          "point selle",
          "col",
          "convexe",
          "contraintes lineaires",
          "lagrange"
        ],
        "resume": "Extension des notions différentielles aux ouverts de $\\mathbb{R}^n$, théorème de Schwarz, matrice hessienne, développement limité à l'ordre 2 et démarche complète de recherche d'extrema (sur fermé borné, sur ouvert, cas convexe et sous contraintes d'égalités linéaires).",
        "horsProgramme": [
          "Détermination de la nature topologique d'un ensemble (toujours précisée dans les énoncés)",
          "Toute difficulté relative à la détermination de la classe d'une fonction",
          "Exigibilité des démonstrations des théorèmes d'extrema",
          "Vérification qu'un ouvert est convexe et théorie générale des formes quadratiques"
        ],
        "parties": [
          {
            "titre": "Fonctions réelles de $n$ variables réelles définies sur une partie de $\\mathbb{R}^n$",
            "contenus": [
              "Extension de la notion de continuité aux fonctions définies sur une partie de $\\mathbb{R}^n$.",
              "Extension des notions de classe $\\mathcal{C}^1$ et $\\mathcal{C}^2$, dérivées partielles d'ordre 1 et 2, gradient, DL d'ordre 1 et opérations aux fonctions définies sur un ouvert $U$ de $\\mathbb{R}^n$."
            ],
            "capacites": [
              "Transposer sans difficulté théorique les acquis de première période aux fonctions définies sur un ouvert $U$ de $\\mathbb{R}^n$."
            ]
          },
          {
            "titre": "Compléments sur les fonctions de classe $\\mathcal{C}^2$ sur un ouvert de $\\mathbb{R}^n$",
            "contenus": [
              "Théorème de Schwarz ($\\partial_{i,j}^2 f(x) = \\partial_{j,i}^2 f(x)$) et matrice hessienne $\\nabla^2 f(x) = (\\partial_{i,j}^2 f(x))_{1 \\le i, j \\le n}$ (matrice symétrique réelle).",
              "Forme quadratique $q_M(h) = H^T M H$ associée à une matrice symétrique réelle $M$ et réduction en base orthonormée ($q_M(h) = \\sum_{i=1}^n \\lambda_i h_i^2$).",
              "Développement limité à l'ordre 2 en $x \\in U$ pour $f$ de classe $\\mathcal{C}^2$ : $f(x+h) = f(x) + \\langle \\nabla f(x), h \\rangle + \\frac{1}{2} q_{f,x}(h) + \\|h\\|^2 \\varepsilon(h)$ (admis) et dérivée seconde de $g(t) = f(x+th)$ ($g''(0) = q_{f,x}(h)$)."
            ],
            "capacites": [
              "Calculer la matrice hessienne en tout point et exprimer la forme quadratique associée à l'ordre 2."
            ]
          },
          {
            "titre": "Recherche d'extrema",
            "contenus": [
              "Définition d'extremum local et global ; initiation aux notions d'ouvert, de fermé (ensembles définis par $\\varphi(x) \\le \\alpha$, $\\varphi(x) \\ge \\alpha$ ou $\\varphi(x) = \\alpha$) et d'ensemble borné ; existence d'un maximum et d'un minimum globaux pour une fonction continue sur un fermé borné (application à l'encadrement $\\alpha \\|h\\|^2 \\le q_M(h) \\le \\beta \\|h\\|^2$).",
              "Condition nécessaire du premier ordre sur un ouvert $U$ ($\\nabla f(x_0) = 0$) et points critiques.",
              "Condition du second ordre en un point critique $x_0$ pour $f$ de classe $\\mathcal{C}^2$ sur $U$ : $\\mathrm{Sp}(\\nabla^2 f(x_0)) \\subset \\mathbb{R}_+^*$ (minimum local), $\\subset \\mathbb{R}_-^*$ (maximum local), valeurs propres strictement positive et négative (pas d'extremum, point selle ou col) ; condition suffisante d'extremum global sur un ouvert convexe.",
              "Recherche d'extrema sous contrainte d'égalités linéaires $\\varphi_i(x) = c_i$ : condition nécessaire $\\nabla f(x_0) \\in \\mathrm{Vect}(\\nabla \\varphi_1(x_0), \\dots, \\nabla \\varphi_p(x_0)) = H^\\perp$ et existence de multiplicateurs $\\lambda_1, \\dots, \\lambda_p$ tels que $\\nabla f(x_0) = \\sum_{i=1}^p \\lambda_i \\nabla \\varphi_i(x_0)$."
            ],
            "capacites": [
              "Identifier les points critiques d'une fonction de $n$ variables et déterminer leur nature via le spectre de la hessienne.",
              "Résoudre des problèmes simples d'optimisation sous contraintes d'égalités linéaires."
            ]
          }
        ]
      },
      {
        "id": "ecs2-convergence-va",
        "period": "Seconde période",
        "titre": "Convergence d'une suite de variables aléatoires",
        "cat": "probabilites",
        "keywords": [
          "markov",
          "bienayme-tchebychev",
          "convergence en probabilite",
          "loi faible des grands nombres",
          "convergence en loi",
          "theoreme de la limite centree",
          "approximation gaussienne",
          "poisson"
        ],
        "resume": "Étude des inégalités de concentration (Markov, Bienaymé-Tchebychev), de la convergence en probabilité (loi faible des grands nombres) et de la convergence en loi (théorème de la limite centrée et approximations).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Inégalité de Markov, inégalité de Bienaymé-Tchebychev",
            "contenus": [
              "Inégalité de Markov : pour $X \\ge 0$ admettant une espérance et $a > 0$, $P(\\{X \\ge a\\}) \\le \\frac{E(X)}{a}$.",
              "Inégalité de Bienaymé-Tchebychev : pour $X$ admettant un moment d'ordre 2 et $\\varepsilon > 0$, $P(\\{|X - E(X)| \\ge \\varepsilon\\}) \\le \\frac{V(X)}{\\varepsilon^2}$."
            ],
            "capacites": [
              "Établir l'inégalité de Bienaymé-Tchebychev par application de l'inégalité de Markov à $(X - E(X))^2$ et l'utiliser pour majorer des probabilités d'écart."
            ]
          },
          {
            "titre": "Convergence en probabilité",
            "contenus": [
              "Définition de la convergence en probabilité ($X_n \\xrightarrow{P} X \\iff \\forall \\varepsilon > 0, P(\\{|X_n - X| \\ge \\varepsilon\\}) \\to 0$).",
              "Loi faible des grands nombres : la moyenne arithmétique $\\overline{X}_n = \\frac{1}{n} \\sum_{k=1}^n X_k$ d'une suite de variables indépendantes de même espérance $m$ et même variance converge en probabilité vers $m$.",
              "Stabilité par somme de suites convergeant en probabilité et par composition avec une fonction réelle continue sur $\\mathbb{R}$ (admis)."
            ],
            "capacites": [
              "Démontrer la convergence en probabilité d'une suite de variables aléatoires à l'aide de l'inégalité de Bienaymé-Tchebychev ou des propriétés opératoires."
            ]
          },
          {
            "titre": "Convergence en loi",
            "contenus": [
              "Définition de la convergence en loi ($X_n \\xrightarrow{\\mathcal{L}} X \\iff \\lim_{n \\to +\\infty} F_{X_n}(x) = F_X(x)$ en tout point de continuité de $F_X$) et caractérisation dans le cas de variables à valeurs dans $\\mathbb{N}$ ($\\forall k \\in \\mathbb{N}, P(X_n = k) \\to P(X = k)$).",
              "Exemples classiques (convergence de $\\mathcal{B}(n, p_n)$ avec $p_n \\sim \\frac{\\lambda}{n}$ vers $\\mathcal{P}(\\lambda)$) et composition par une fonction réelle continue sur $\\mathbb{R}$ (admis).",
              "Théorème de la limite centrée : pour une suite i.i.d. $(X_n)$ d'espérance $m$ et de variance $\\sigma^2 \\ne 0$, $X_n^* = \\sqrt{n}\\frac{\\overline{X}_n - m}{\\sigma} \\xrightarrow{\\mathcal{L}} \\mathcal{N}(0, 1)$, et approximations gaussiennes des lois binomiales et de Poisson."
            ],
            "capacites": [
              "Établir une convergence en loi à l'aide des fonctions de répartition ou des probabilités ponctuelles dans $\\mathbb{N}$.",
              "Appliquer le théorème de la limite centrée pour approcher des probabilités liées à une somme de variables i.i.d., à une loi binomiale ou de Poisson (selon les indications fournies)."
            ]
          }
        ]
      },
      {
        "id": "ecs2-estimation",
        "period": "Seconde période",
        "titre": "Estimation",
        "cat": "statistiques",
        "keywords": [
          "statistique inferentielle",
          "echantillon",
          "estimateur",
          "estimation ponctuelle",
          "moyenne empirique",
          "variance empirique",
          "intervalle de confiance",
          "asymptotique",
          "biais",
          "sans biais",
          "estimateur convergent"
        ],
        "resume": "Introduction à la statistique inférentielle paramétrique : estimation ponctuelle, construction d'intervalles de confiance exacts et asymptotiques, et critères de qualité d'un estimateur (biais et convergence).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Estimation ponctuelle",
            "contenus": [
              "Cadre paramétrique : famille de lois $(L_\\theta)_{\\theta \\in \\Theta}$ ($\\Theta$ intervalle ou produit de deux intervalles réels), $n$-échantillon $(X_1, \\dots, X_n)$ de variables i.i.d. de loi $L_\\theta$.",
              "Statistique et estimateur $Y = \\varphi(X_1, \\dots, X_n)$ de $\\theta$ ou $T_n = \\psi(X_1, \\dots, X_n)$ de $g(\\theta)$ ; estimation ponctuelle à partir de la réalisation $(x_1, \\dots, x_n)$.",
              "Exemples simples : moyenne empirique $\\overline{X}_n = \\frac{1}{n} \\sum_{i=1}^n X_i$, estimation du paramètre $p$ d'une loi de Bernoulli et du paramètre $\\lambda$ d'une loi de Poisson."
            ],
            "capacites": [
              "Distinguer un estimateur (variable aléatoire) de son estimation (valeur observée sur un échantillon)."
            ]
          },
          {
            "titre": "Estimation par intervalle de confiance",
            "contenus": [
              "Définition d'un intervalle de confiance $[U_n, V_n]$ de $g(\\theta)$ au niveau de confiance $1 - \\alpha$ ($P_\\theta(\\{U_n \\le g(\\theta) \\le V_n\\}) \\ge 1 - \\alpha$ pour tout $\\theta \\in \\Theta$, avec $U_n, V_n$ calculables à partir du seul échantillon).",
              "Intervalle de confiance du paramètre $p$ d'une loi de Bernoulli (via l'inégalité de Bienaymé-Tchebychev et la majoration $p(1-p) \\le \\frac{1}{4}$).",
              "Intervalle de confiance de la moyenne d'une loi normale dont l'écart-type est connu (et introduction de la variance empirique)."
            ],
            "capacites": [
              "Distinguer probabilité et niveau de confiance et éclairer ces notions par des simulations informatiques avec Python.",
              "Construire un intervalle de confiance pour une proportion de Bernoulli ou une moyenne gaussienne d'écart-type connu."
            ]
          },
          {
            "titre": "Estimation par intervalle de confiance asymptotique",
            "contenus": [
              "Définition d'un intervalle de confiance asymptotique $([U_n, V_n])_{n \\ge 1}$ de $g(\\theta)$ au niveau de confiance $1 - \\alpha$ (suite $\\alpha_n \\to \\alpha$ telle que $P_\\theta(\\{U_n \\le g(\\theta) \\le V_n\\}) \\ge 1 - \\alpha_n$).",
              "Obtention d'intervalles de confiance asymptotiques à l'aide du théorème de la limite centrée (exemple du paramètre $p$ d'une loi de Bernoulli)."
            ],
            "capacites": [
              "Construire un intervalle de confiance asymptotique par le théorème de la limite centrée et le comparer à l'intervalle issu de Bienaymé-Tchebychev."
            ]
          },
          {
            "titre": "Comparaison d'estimateurs",
            "contenus": [
              "Biais d'un estimateur $b_\\theta(T_n) = E(T_n) - g(\\theta)$ et estimateur sans biais ($E(T_n) = g(\\theta)$ pour tout $\\theta \\in \\Theta$).",
              "Estimateur convergent : suite $(T_n)_{n \\ge 1}$ convergeant en probabilité vers $g(\\theta)$ pour tout $\\theta \\in \\Theta$.",
              "Composition par une fonction continue sur $\\Theta$ ($f(T_n) \\xrightarrow{P} f(g(\\theta))$) et condition suffisante de convergence."
            ],
            "capacites": [
              "Calculer le biais d'un estimateur, vérifier s'il est sans biais et établir sa convergence en probabilité."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1xLljjnN8cnlDWSqroPRCQ2IiaQB5aIN-/view?usp=sharing"
  },
  "ect1": {
    "officialTitle": "Programme officiel de Mathématiques — Classe ECT 1 (Maroc)",
    "sections": [
      {
        "id": "ect1-raisonnements-ensembles-applications",
        "period": "Première période",
        "titre": "Raisonnements, notions d'ensemble et d'application",
        "cat": "algebre",
        "keywords": [
          "logique",
          "raisonnements",
          "quantificateurs",
          "recurrence",
          "contraposee",
          "absurde",
          "ensembles",
          "applications",
          "bijection",
          "injection",
          "surjection",
          "cardinal"
        ],
        "resume": "Acquisition progressive du vocabulaire, des notations et des modes de raisonnement (connecteurs logiques, quantificateurs, récurrence, contraposition, absurde) ainsi que des notions élémentaires sur les ensembles finis et les applications, au service de la rédaction mathématique.",
        "horsProgramme": [
          "Exposés théoriques et étude exhaustive bloquée en début d'année sur la logique et les ensembles",
          "Construction axiomatique de $\\mathbb{N}$ et exposé théorique sur le raisonnement par récurrence",
          "Tout exercice de dénombrement pur (le cardinal n'est introduit que pour les probabilités en situation d'équiprobabilité)"
        ],
        "parties": [
          {
            "titre": "Éléments de logique et raisonnements",
            "contenus": [
              "Notion d'énoncé mathématique, négation d'un énoncé et connecteurs logiques « et », « ou », « non ».",
              "Implication, équivalence logique, condition nécessaire, condition suffisante ; distinction entre proposition directe, réciproque, contraposée et négation.",
              "Quantificateurs universel $\\forall$ et existentiel $\\exists$, repérage des quantifications implicites et formulation des négations.",
              "Types de raisonnement : par contre-exemple, par disjonction des cas, par contraposition, par l'absurde.",
              "Ensemble $\\mathbb{N}$ des entiers naturels : propriétés usuelles, opérations, ordre ; toute partie non vide de $\\mathbb{N}$ admet un plus petit élément.",
              "Raisonnement par récurrence (récurrence simple) : principe et exemples d'utilisation."
            ],
            "capacites": [
              "Savoir formuler avec précision des énoncés mathématiques et leurs négations à l'aide des quantificateurs (sans les utiliser comme abréviations).",
              "Utiliser un contre-exemple pour infirmer une proposition universelle et choisir le mode de raisonnement adapté.",
              "Mettre en œuvre le raisonnement par récurrence simple sur des exemples élémentaires issus du lycée et des chapitres étudiés."
            ]
          },
          {
            "titre": "Notion d'ensemble et notion d'application",
            "contenus": [
              "Ensembles, éléments, appartenance ($\\in$), inclusion ($\\subset$), ensemble vide $\\emptyset$ et ensemble des parties $\\mathcal{P}(E)$.",
              "Opérations sur les parties d'un ensemble : réunion ($\\cup$), intersection ($\\cap$), différence ($A \\setminus B$), complémentaire ($E \\setminus A$, $\\complement_E A$ ou $\\overline{A}$), ensembles disjoints et partition d'un ensemble.",
              "Propriétés usuelles des opérations ensemblistes : distributivité et lois de Morgan, en lien avec les connecteurs logiques.",
              "Produit cartésien $E \\times F$, $E^2$ et $E^n$ ($n \\ge 2$) : notions de couple, triplet et $n$-uplet.",
              "Cardinal d'un ensemble fini : $\\operatorname{Card}(A \\cup B) = \\operatorname{Card}(A) + \\operatorname{Card}(B)$ si $A$ et $B$ sont disjoints, formule de Poincaré pour deux ensembles, $\\operatorname{Card}(A \\times B) = \\operatorname{Card}(A) \\times \\operatorname{Card}(B)$.",
              "Application de $E$ vers $F$ ($\\mathcal{F}(E,F)$ ou $F^E$) : image, antécédent, prolongement et restriction $f_{|A}$ ; famille indexée par un ensemble non vide.",
              "Indicatrice $\\mathbf{1}_A$ d'une partie $A \\subset E$ ($1$ si $x \\in A$, $0$ si $x \\in E \\setminus A$) ; image directe $f(A)$ et image réciproque $f^{-1}(B)$.",
              "Application injective, surjective, bijective ; application réciproque $f^{-1}$ d'une bijection ; composition et composées d'injections, de surjections et de bijections."
            ],
            "capacites": [
              "Distinguer clairement les symboles $\\in$ et $\\subset$ et illustrer $\\mathcal{P}(E)$ sur des ensembles finis concrets (en vue des probabilités).",
              "Insister sur l'existence et l'unicité de l'image de tout élément de $E$ par une application et exploiter les acquis d'analyse du lycée.",
              "Relier opérations ensemblistes et connecteurs logiques et s'appuyer sur des représentations graphiques."
            ]
          }
        ]
      },
      {
        "id": "ect1-calculs-algebriques",
        "period": "Première période",
        "titre": "Calculs algébriques dans $\\mathbb{R}$",
        "cat": "algebre",
        "keywords": [
          "reels",
          "calculs algebriques",
          "inegalites",
          "valeur absolue",
          "partie entiere",
          "borne superieure",
          "intervalles",
          "equations",
          "inequations",
          "systemes lineaires",
          "gauss"
        ],
        "resume": "Consolidation des automatismes de calcul sur les nombres réels, du maniement des égalités et inégalités (valeur absolue, partie entière, bornes, intervalles) et de la résolution d'équations, d'inéquations et de systèmes linéaires $2\\times 2$ par la méthode de Gauss.",
        "horsProgramme": [
          "Point de vue axiomatique sur la construction des nombres réels"
        ],
        "parties": [
          {
            "titre": "Nombres réels, opérations algébriques et inégalités",
            "contenus": [
              "Ensembles $\\mathbb{Z}$, $\\mathbb{Q}$ et $\\mathbb{R}$ ; opérations algébriques et présentation possible des réels par développement décimal illimité.",
              "Puissances entières d'un réel et règles sur les exposants ; développement, factorisation d'expressions algébriques et manipulation de quotients.",
              "Racine carrée d'un réel positif et ses propriétés ; identités remarquables $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ et $a^2 - b^2 = (a-b)(a+b)$.",
              "Inégalités dans $\\mathbb{R}$ et compatibilité avec les opérations : majoration et minoration de sommes, produits et quotients, tableaux de signes et résolution d'inéquations."
            ],
            "capacites": [
              "Maîtriser les automatismes de calcul algébrique et le traitement des inégalités.",
              "Utiliser les quantificateurs pour formuler des propriétés d'ordre dans $\\mathbb{R}$ et leurs négations."
            ]
          },
          {
            "titre": "Valeur absolue, partie entière, bornes et intervalles",
            "contenus": [
              "Valeur absolue : définition, propriétés, inégalité triangulaire, représentation graphique, lien avec la distance dans $\\mathbb{R}$ et interprétation de $|x-a| \\le \\alpha$ ou $|x-a| < \\alpha$ ($\\alpha > 0$).",
              "Propriété d'Archimède ; parties entière $\\lfloor x \\rfloor$ et fractionnaire $\\{x\\} = x - \\lfloor x \\rfloor$ d'un réel.",
              "Majorant, minorant, maximum ($\\max A$), minimum ($\\min A$), borne supérieure ($\\sup A$) et borne inférieure ($\\inf A$) d'une partie non vide $A$ de $\\mathbb{R}$.",
              "Axiome de la borne supérieure/inférieure (admis) : toute partie non vide et majorée de $\\mathbb{R}$ admet un plus petit majorant.",
              "Notion d'intervalle (ouvert, fermé, semi-ouvert) caractérisée par la propriété $[a, b] \\subset X$ pour $a \\le b$ dans $X$ ; notion de segment."
            ],
            "capacites": [
              "Interpréter géométriquement les inégalités avec valeur absolue sur la droite réelle.",
              "Savoir que lorsqu'il existe, le maximum d'une partie coïncide avec sa borne supérieure."
            ]
          },
          {
            "titre": "Équations, inéquations et systèmes linéaires $2\\times 2$",
            "contenus": [
              "Résolution d'équations et d'inéquations simples issues des classes antérieures et pratiquées en gestion.",
              "Système linéaire à coefficients réels de deux équations à deux inconnues et solution d'un tel système.",
              "Résolution par la méthode d'élimination de Gauss avec opérations élémentaires sur les lignes : $L_1 \\leftrightarrow L_2$, $L_i \\leftarrow \\alpha L_i$ ($\\alpha \\neq 0$) et $L_i \\leftarrow L_i + \\lambda L_j$ ($\\lambda \\in \\mathbb{R}$, $i \\neq j$)."
            ],
            "capacites": [
              "Interpréter géométriquement un système linéaire de deux équations à deux inconnues comme une intersection de droites dans $\\mathbb{R}^2$.",
              "Mettre en œuvre rigoureusement les opérations élémentaires de Gauss pour résoudre un système $2 \\times 2$."
            ]
          }
        ]
      },
      {
        "id": "ect1-suites-polynomes",
        "period": "Première période",
        "titre": "Exemples de suites réelles, polynômes",
        "cat": "algebre",
        "keywords": [
          "somme",
          "produit",
          "somme telescopique",
          "suites",
          "suites arithmetiques",
          "suites geometriques",
          "suites arithmetico-geometriques",
          "polynomes",
          "trinome",
          "discriminant",
          "division euclidienne",
          "racines"
        ],
        "resume": "Maîtrise du calcul de sommes et de produits finis, étude des formes explicites des suites usuelles (dont des modèles économiques et financiers) et manipulation des polynômes à coefficients réels.",
        "horsProgramme": [
          "Notions de comportement asymptotique et de limite de suites (reportées en seconde période)",
          "Construction des polynômes formels (on identifie polynômes et fonctions polynomiales)"
        ],
        "parties": [
          {
            "titre": "Somme et produit de réels, exemples de suites réelles",
            "contenus": [
              "Somme et produit d'une famille finie de réels : notations $\\sum_{i=1}^n x_i$, $\\prod_{i=1}^n x_i$, $\\sum_{i \\in A} x_i$ et $\\prod_{i \\in A} x_i$ ($A \\subset \\mathbb{N}$ fini), linéarité de la somme.",
              "Changements d'indices simples, regroupements de termes et sommes télescopiques.",
              "Notion de suite de nombres réels, terme général ; suites arithmétiques et géométriques, calcul du $n$-ième terme et recherche du terme général d'autres suites à l'aide des suites usuelles.",
              "Sommes usuelles pour $n \\in \\mathbb{N}^*$ et $q \\in \\mathbb{R}$ : $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$ et $\\sum_{k=0}^n q^k$ (somme des termes d'une suite arithmétique ou géométrique).",
              "Suites arithmético-géométriques vérifiant $u_{n+1} = a u_n + b$ ($a \\in \\mathbb{R} \\setminus \\{1\\}$, $b \\in \\mathbb{R}$) : recherche d'une solution constante puis résolution par passage à une suite géométrique."
            ],
            "capacites": [
              "Illustrer le raisonnement par récurrence sur les calculs de sommes et l'expression du terme général de suites.",
              "Modéliser des situations économiques simples (capital, taux d'intérêt, emprunt à annuités constantes) et faire les premiers pas en programmation avec Python."
            ]
          },
          {
            "titre": "Notions sur les polynômes à coefficients réels",
            "contenus": [
              "Racines, signe, discriminant et factorisation d'un polynôme du premier ou du second degré ; somme et produit des racines d'un trinôme.",
              "Fonctions polynomiales (identifiées aux polynômes), monôme, monôme de plus haut degré, degré d'un polynôme (avec $\\deg(0) = -\\infty$) et opérations algébriques (somme et produit).",
              "Racine d'un polynôme et factorisation de $P(x)$ par $(x-a)$ lorsque $a$ est racine de $P$.",
              "Pratique sur des exemples de la division euclidienne de polynômes et application à l'étude d'équations et d'inéquations."
            ],
            "capacites": [
              "Savoir factoriser un polynôme à l'aide d'une racine évidente ou d'une division euclidienne sur des exemples.",
              "Relier étude algébrique du signe et des racines d'un polynôme à son illustration graphique."
            ]
          }
        ]
      },
      {
        "id": "ect1-fonctions-limites-continuite",
        "period": "Première période",
        "titre": "Fonctions réelles d'une variable réelle : limites, continuité",
        "cat": "analyse",
        "keywords": [
          "fonctions",
          "parite",
          "monotonie",
          "bijection",
          "limites",
          "asymptotes",
          "continuite",
          "polynomes",
          "rationnelles",
          "racine carree",
          "valeur absolue"
        ],
        "resume": "Mise en place des notions fondamentales sur les fonctions réelles d'une variable réelle (propriétés qualitatives, limites, asymptotes et continuité ponctuelle ou sur un intervalle) à partir des fonctions de référence hors logarithme et exponentielle, en privilégiant l'intuition graphique.",
        "horsProgramme": [
          "Fonctions logarithme et exponentielle (reportées en seconde période)",
          "Définition formelle d'une limite et toute étude théorique sur les limites",
          "Notion de prolongement par continuité"
        ],
        "parties": [
          {
            "titre": "Généralités",
            "contenus": [
              "Ensemble de définition, image, antécédent et représentation graphique ; illustration sur les fonctions carré, cube, inverse, racine carrée et valeur absolue.",
              "Fonctions paires et impaires ; parties paire et impaire d'une fonction définie sur un domaine symétrique de $\\mathbb{R}$.",
              "Fonctions monotones, strictement monotones, majorées, minorées et bornées.",
              "Somme, produit, quotient et composée de fonctions ; fonction bijective et fonction réciproque (lien avec l'équation $f(x) = c$)."
            ],
            "capacites": [
              "Étudier les symétries, la monotonie et les bornes d'une fonction déduite simplement des fonctions usuelles.",
              "S'appuyer sur le graphe de la fonction pour guider et éclairer les démarches qualitatives."
            ]
          },
          {
            "titre": "Limites",
            "contenus": [
              "Notion de limite en un point $a$ (élément ou extrémité de l'intervalle $I$), unicité de la limite ($\\lim_{x\\to a} f(x) = b$), limite à gauche et limite à droite ($\\lim_{x\\to a^-} f(x)$, $\\lim_{x\\to a^+} f(x)$).",
              "Extension aux limites en $+\\infty$ et $-\\infty$ et aux limites infinies en $a$, $+\\infty$ ou $-\\infty$.",
              "Opérations algébriques sur les limites (somme, produit, quotient) et limite d'une fonction composée.",
              "Limites des fonctions polynomiales et rationnelles en $+\\infty$ et $-\\infty$ données par les monômes de plus haut degré ou leur quotient.",
              "Interprétation graphique des limites : courbes ou droites asymptotes, asymptotes parallèles aux axes et directions asymptotiques."
            ],
            "capacites": [
              "Calculer les limites de fonctions usuelles (polynomiales, rationnelles, racine carrée, valeur absolue) sans démonstration théorique.",
              "Interpréter graphiquement les limites en termes d'asymptotes et réaliser des tracés de courbes avec Python."
            ]
          },
          {
            "titre": "Continuité",
            "contenus": [
              "Continuité en un point $a$ d'un intervalle $I$ : $\\lim_{x\\to a} f(x) = f(a)$.",
              "Opérations algébriques sur les fonctions continues (somme, produit, quotient) et composition de deux fonctions continues.",
              "Continuité sur un intervalle ou un domaine $D$ ; cas de la fonction valeur absolue continue sur $\\mathbb{R}$."
            ],
            "capacites": [
              "Justifier la continuité d'une fonction construite par opérations algébriques ou composition de fonctions usuelles.",
              "Se ramener aux résultats établis sur les intervalles pour les fonctions définies sur une réunion d'intervalles."
            ]
          }
        ]
      },
      {
        "id": "ect1-derivabilite-convexite",
        "period": "Première période",
        "titre": "Fonctions réelles d'une variable réelle : dérivabilité, convexité",
        "cat": "analyse",
        "keywords": [
          "derivabilite",
          "nombre derive",
          "tangente",
          "monotonie",
          "extremum",
          "derivees successives",
          "convexite",
          "concavite",
          "point d'inflexion"
        ],
        "resume": "Maîtrise du calcul différentiel (dérivabilité, dérivée d'une composée et d'une réciproque, liens avec la monotonie et les extrema) et introduction de la convexité via les inégalités de cordes, les tangentes et la dérivée seconde pour préciser les études graphiques et modéliser des coûts économiques.",
        "horsProgramme": [
          "Notion de fonction de classe $\\mathcal{C}^p$ ou $\\mathcal{C}^\\infty$"
        ],
        "parties": [
          {
            "titre": "Dérivabilité",
            "contenus": [
              "Dérivabilité à gauche, à droite et en un point $a$ ; notations $f'_g(a)$, $f'_d(a)$, $f'(a)$, $\\frac{df}{dx}(a)$.",
              "Équation de la tangente en un point, approximation affine au voisinage d'un point et interprétation graphique ; exemple de la valeur absolue (dérivable sur $\\mathbb{R}\\setminus\\{0\\}$, dérivable à gauche et à droite en $0$).",
              "Dérivabilité sur un intervalle, fonction dérivée $f'$ ; lien entre dérivabilité et continuité (réciproque fausse).",
              "Dérivée d'une somme, d'un produit, d'un quotient, d'une composée et dérivabilité et dérivée d'une fonction réciproque.",
              "Dérivation et monotonie (admis) : caractérisation des fonctions constantes et monotones ; principe de Lagrange (si $f' \\ge 0$ et $f'$ ne s'annule qu'en un nombre fini de points, alors $f$ est strictement croissante).",
              "Extremum local d'une fonction dérivable sur un intervalle ouvert : annulation avec changement de signe de $f'$ ; dérivées successives $f''$, $f^{(p)}$ ($p \\ge 3$)."
            ],
            "capacites": [
              "Dresser un tableau de variations, tracer la courbe représentative d'une fonction et de sa réciproque.",
              "Appliquer l'étude des variations à la résolution d'équations, d'inéquations et à l'obtention de majorations ou minorations."
            ]
          },
          {
            "titre": "Convexité",
            "contenus": [
              "Définition d'une fonction convexe ou concave sur un intervalle $I$ : $f((1-\\lambda)x + \\lambda y) \\le (1-\\lambda)f(x) + \\lambda f(y)$ pour tous $x, y \\in I$ et $\\lambda \\in [0, 1]$ (tous les résultats sont admis).",
              "Interprétation géométrique : position relative de la courbe par rapport à ses cordes (en dessous pour convexe, au-dessus pour concave) et par rapport aux tangentes.",
              "Caractérisation des fonctions convexes dérivables ($f'$ croissante sur $I$) et deux fois dérivables ($f'' \\ge 0$ sur $I$) ; si $f'$ s'annule en un point d'un intervalle ouvert pour une fonction convexe de classe $\\mathcal{C}^2$, $f$ y admet un minimum.",
              "Point d'inflexion et caractérisation par l'annulation avec changement de signe de la dérivée seconde $f''$."
            ],
            "capacites": [
              "Étudier la convexité, la concavité et les points d'inflexion d'une fonction deux fois dérivable.",
              "Utiliser la convexité (illustrée par des exemples simples comme une fonction de coût) pour préciser l'allure locale et globale d'un graphe."
            ]
          }
        ]
      },
      {
        "id": "ect1-probabilites-univers-fini",
        "period": "Première période",
        "titre": "Probabilité sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "probabilites",
          "univers fini",
          "evenements",
          "systeme complet",
          "poincare",
          "conditionnelle",
          "bayes",
          "independance",
          "variable aleatoire",
          "fonction de repartition",
          "esperance",
          "transfert",
          "variance",
          "koenig-huygens"
        ],
        "resume": "Formalisation rigoureuse du calcul des probabilités sur un univers fini $\\Omega$ : événements, probabilités conditionnelles, formules des probabilités composées, totales et de Bayes, indépendance, et introduction des variables aléatoires réelles finies (loi, fonction de répartition, espérance et variance).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Espace probabilisable fini",
            "contenus": [
              "Expérience aléatoire, issues, univers fini non vide $\\Omega$ et ensemble des événements $\\mathcal{P}(\\Omega)$.",
              "Événement contraire $\\overline{A}$, conjonction $A \\cap B$, disjonction $A \\cup B$, événement certain et événement impossible.",
              "Événements incompatibles ($A \\cap B = \\emptyset$), distinction entre incompatibles et incompatibles deux à deux, système complet d'événements $(A_1, \\dots, A_n)$."
            ],
            "capacites": [
              "Modéliser mathématiquement des situations aléatoires simples en identifiant univers et événements.",
              "Traduire les relations logiques entre événements à l'aide des opérations ensemblistes."
            ]
          },
          {
            "titre": "Espace probabilisé fini",
            "contenus": [
              "Définition d'une probabilité $P : \\mathcal{P}(\\Omega) \\to \\mathbb{R}_+$ additive avec $P(\\Omega)=1$, et d'un espace probabilisé $(\\Omega, \\mathcal{P}(\\Omega), P)$.",
              "Détermination d'une probabilité par la famille $(P(\\{\\omega\\}))_{\\omega\\in\\Omega}$ de somme $1$ ($P(A) = \\sum_{\\omega\\in A} P(\\{\\omega\\})$) et cas de l'équiprobabilité.",
              "Formule du crible de Poincaré limitée au cas de deux ou trois événements."
            ],
            "capacites": [
              "Calculer la probabilité d'un événement dans le cadre général fini ou en situation d'équiprobabilité.",
              "Utiliser l'additivité et la formule du crible de Poincaré pour deux ou trois événements."
            ]
          },
          {
            "titre": "Probabilité conditionnelle, indépendance",
            "contenus": [
              "Probabilité conditionnelle $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$ (ou $P(A \\mid B)$) pour $P(B) > 0$, et propriété que $P_B$ est une probabilité sur $(\\Omega, \\mathcal{P}(\\Omega))$.",
              "Formule des probabilités composées, formule des probabilités totales pour un système complet d'événements $(A_i)_{1\\le i\\le n}$ et formule de Bayes.",
              "Indépendance de deux événements ($P(A \\cap B) = P(A)P(B)$, équivalent à $P_A(B)=P(B)$ si $P(A) \\neq 0$).",
              "Indépendance mutuelle de $n$ événements $A_1, \\dots, A_n$ et conservation par passage aux contraires ($B_i = A_i$ ou $\\overline{A_i}$)."
            ],
            "capacites": [
              "Faire le lien entre probabilités conditionnelles, formules des probabilités composées/totales et arbres pondérés.",
              "Distinguer l'indépendance mutuelle de l'indépendance deux à deux (la réciproque étant fausse)."
            ]
          },
          {
            "titre": "Variables aléatoires réelles",
            "contenus": [
              "Variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$, système complet associé à $X$, loi de probabilité $P_X$ déterminée par $X(\\Omega)$ et les $P([X=x])$, et fonction de répartition $F_X(x) = P([X \\le x])$ (fonction en escalier caractérisant la loi).",
              "Espérance $E(X) = \\sum_{x \\in X(\\Omega)} x P([X=x]) = \\sum_{\\omega\\in\\Omega} X(\\omega)P(\\{\\omega\\})$ ; positivité, linéarité et croissance.",
              "Somme de deux variables aléatoires, composée $f(X)$ et théorème de transfert $E(f(X)) = \\sum_{x \\in X(\\Omega)} f(x) P([X=x])$.",
              "Variance $V(X)$, écart-type $\\sigma(X)$, propriété $V(aX+b) = a^2 V(X)$ et formule de Kœnig-Huygens $V(X) = E(X^2) - (E(X))^2$.",
              "Variable aléatoire centrée associée $\\widetilde{X} = X - E(X)$ et variable centrée réduite associée $X^* = \\frac{X - E(X)}{\\sigma(X)}$ (si $V(X) \\neq 0$)."
            ],
            "capacites": [
              "Déterminer la loi et tracer ou exploiter la fonction de répartition en escalier d'une variable aléatoire finie.",
              "Calculer espérance, variance et moments à l'aide de la linéarité, du théorème de transfert et de la formule de Kœnig-Huygens."
            ]
          }
        ]
      },
      {
        "id": "ect1-statistique-univariee",
        "period": "Première période",
        "titre": "Statistique descriptive univariée",
        "cat": "statistiques",
        "keywords": [
          "statistique descriptive",
          "univariee",
          "population",
          "echantillon",
          "effectifs",
          "frequences",
          "moyenne",
          "mediane",
          "variance",
          "ecart-type",
          "quartiles",
          "deciles",
          "histogramme"
        ],
        "resume": "Introduction du vocabulaire statistique de base, des représentations graphiques et des principaux indicateurs de position et de dispersion pour décrire un caractère sur un échantillon observé, en soulignant leurs intérêts et limites à l'aide de Python.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Statistique descriptive univariée",
            "contenus": [
              "Notions de population, d'individus et d'échantillon observé (identifié à la population si exhaustif) ; caractère (ou variable statistique) qualitatif ou quantitatif.",
              "Série statistique associée à un échantillon : effectifs, fréquences, effectifs cumulés et fréquences cumulées.",
              "Représentations graphiques : diagrammes en bâtons et histogrammes.",
              "Analyse d'un caractère quantitatif : indicateurs de position centrale (moyenne, médiane), modes, et indicateurs de dispersion (variance, écart-type, quartiles, déciles)."
            ],
            "capacites": [
              "Comparer sur des exemples concrets les avantages et limites des indicateurs euclidiens (moyenne, écart-type) et des indicateurs d'ordre (médiane, quantiles).",
              "Construire des graphiques et calculer les résumés statistiques d'un échantillon à l'aide de Python."
            ]
          }
        ]
      },
      {
        "id": "ect1-systemes-matrices",
        "period": "Seconde période",
        "titre": "Systèmes d'équations linéaires et introduction au calcul matriciel",
        "cat": "algebre",
        "keywords": [
          "systemes lineaires",
          "pivot de gauss",
          "cramer",
          "triangulaire",
          "matrices",
          "operations matricielles",
          "transposee",
          "symetrique",
          "diagonale",
          "inversible",
          "inverse"
        ],
        "resume": "Généralisation de la résolution des systèmes linéaires réels à $n$ équations et $p$ inconnues par l'algorithme du pivot de Gauss et introduction aux matrices réelles, à leurs opérations et à l'inversibilité en vue des approfondissements de deuxième année.",
        "horsProgramme": [
          "Toute notion de structure algébrique et tout développement théorique sur les matrices",
          "Notion de déterminant au-delà des matrices carrées d'ordre 2"
        ],
        "parties": [
          {
            "titre": "Systèmes d'équations linéaires",
            "contenus": [
              "Systèmes linéaires en petite dimension ($2$ ou $3$ équations et inconnues) et interprétation géométrique dans $\\mathbb{R}^2$ (droites) et $\\mathbb{R}^3$ (plans).",
              "Systèmes linéaires généraux de $n$ équations à $p$ inconnues à coefficients réels, tableau augmenté, ensemble des solutions $\\Sigma(S) \\subset \\mathbb{R}^p$ et systèmes équivalents.",
              "Système linéaire homogène ($b_i=0$) : $\\Sigma(S) \\neq \\emptyset$ et stabilité par combinaison linéaire.",
              "Système triangulaire ($n=p$ et $a_{i,j}=0$ pour $j < i$), systèmes de Cramer et résolution d'un système de Cramer triangulaire.",
              "Opérations élémentaires sur les lignes (échange $L_i \\leftrightarrow L_j$, dilatation $L_i \\leftarrow \\alpha L_i$ avec $\\alpha \\neq 0$, transvection $L_i \\leftarrow L_i + \\lambda L_j$) et algorithme du pivot de Gauss."
            ],
            "capacites": [
              "Résoudre explicitement tout système d'équations linéaires par le pivot de Gauss, notamment pour $n, p \\le 3$.",
              "Isoler les inconnues principales et auxiliaires pour décrire l'ensemble des solutions."
            ]
          },
          {
            "titre": "Calcul matriciel",
            "contenus": [
              "Matrice à $n$ lignes et $p$ colonnes dans $\\mathcal{M}_{n,p}(\\mathbb{R})$ ; opérations : multiplication par un scalaire, somme et produit de deux matrices (propriétés admises).",
              "Transposée ${}^t A$ d'une matrice ; matrices carrées d'ordre $n$ dans $\\mathcal{M}_n(\\mathbb{R})$.",
              "Matrices carrées particulières : matrice identité, matrices triangulaires, diagonales et symétriques (caractérisées par ${}^t A = A$).",
              "Matrices carrées inversibles et inverse d'une matrice ; critère d'inversibilité et inverse d'une matrice d'ordre $2$ via $\\det(A) = ad - bc \\neq 0$ ; critère d'inversibilité et inverse d'une matrice diagonale.",
              "Écriture matricielle d'un système d'équations linéaires."
            ],
            "capacites": [
              "Effectuer correctement les opérations matricielles (somme, produit, transposition) sur des exemples numériques.",
              "Traduire un système linéaire sous forme matricielle et inverser une matrice d'ordre $2$ ou diagonale."
            ]
          }
        ]
      },
      {
        "id": "ect1-complements-analyse",
        "period": "Seconde période",
        "titre": "Compléments d'analyse",
        "cat": "analyse",
        "keywords": [
          "suites",
          "convergence",
          "divergence",
          "encadrement",
          "limite monotone",
          "limites fonctions",
          "tvi",
          "valeurs intermediaires",
          "bijection",
          "dichotomie",
          "logarithme",
          "exponentielle",
          "puissances",
          "croissances comparees"
        ],
        "resume": "Étude qualitative et quantitative des suites réelles (convergence, théorèmes d'encadrement et de limite monotone), approfondissement des limites et de la continuité sur un intervalle (TVI, théorème de la bijection, dichotomie) et étude complète des fonctions logarithme, exponentielle et puissances.",
        "horsProgramme": [
          "Toute étude théorique sur les limites de suites ou de fonctions",
          "Théorème de composition de la limite d'une suite convergente par une fonction continue",
          "Fonctions hyperboliques"
        ],
        "parties": [
          {
            "titre": "Suites réelles",
            "contenus": [
              "Suites majorées, minorées, bornées ($|u_n|$ majorée), stationnaires, monotones et strictement monotones.",
              "Limite finie d'une suite ($u_n \\to \\ell$), unicité de la limite, généralisation aux limites infinies et suites divergentes ; toute suite convergente est bornée.",
              "Opérations sur les limites (combinaison linéaire, produit, quotient, produit d'une suite bornée par une suite de limite nulle) et formes indéterminées.",
              "Compatibilité avec l'ordre (stabilité des inégalités larges ; si $u_n \\to \\ell > 0$, alors $u_n > 0$ à partir d'un certain rang) et majoration $|u_n - \\ell| \\le v_n$ avec $v_n \\to 0$.",
              "Théorèmes d'existence par encadrement (limite finie), minoration ($+\\infty$), majoration ($-\\infty$) et théorème de la limite monotone (admis)."
            ],
            "capacites": [
              "Étudier la monotonie et la convergence de suites (dont des suites issues de situations économiques ou financières) avec l'appui du raisonnement par récurrence.",
              "Utiliser les représentations graphiques et Python pour conjecturer le comportement d'une suite."
            ]
          },
          {
            "titre": "Limites de fonctions",
            "contenus": [
              "Compatibilité du passage à la limite avec la relation d'ordre : conservation des inégalités larges (résultats admis).",
              "Théorèmes d'existence d'une limite par encadrement, minoration ($+\\infty$) et majoration ($-\\infty$).",
              "Théorème de la limite monotone pour une fonction monotone sur un intervalle $]a, b[$ (cas fini ou infini aux bornes)."
            ],
            "capacites": [
              "Déterminer des limites de fonctions par encadrement ou comparaison.",
              "Illustrer graphiquement et numériquement (avec Python) les propriétés asymptotiques."
            ]
          },
          {
            "titre": "Continuité sur un intervalle",
            "contenus": [
              "Rappels sur la continuité sur un intervalle, opérations algébriques (combinaison linéaire, produit, quotient) et composition (tous résultats admis).",
              "Théorème des valeurs intermédiaires (TVI) : l'image d'un intervalle par une fonction continue est un intervalle.",
              "Théorème de la bijection : si $f$ est continue et strictement monotone sur $I$, $f$ est bijective de $I$ sur $f(I)$ et $f^{-1}$ est continue, strictement monotone de même sens sur $f(I)$.",
              "Existence et unicité d'une solution de $f(x) = 0$ sur $[a, b]$ si $f(a)f(b) < 0$ (extension aux autres intervalles via les limites aux bornes) ; toute fonction continue sur un segment est bornée et atteint ses bornes.",
              "Calcul approché des zéros d'une fonction par l'algorithme de dichotomie."
            ],
            "capacites": [
              "Justifier l'existence et l'unicité de solutions d'équations du type $f(x)=c$ ou $f(x)=0$ sur un intervalle.",
              "Programmer l'algorithme de dichotomie en Python sur des exemples concrets."
            ]
          },
          {
            "titre": "Fonctions logarithme et exponentielle",
            "contenus": [
              "Fonction logarithme népérien $\\ln$ (introduite comme primitive de $x \\mapsto 1/x$ sur $\\mathbb{R}_+^*$) : dérivée, limites, graphe et relation $\\ln(ab) = \\ln a + \\ln b$.",
              "Fonction exponentielle $\\exp$ (introduite comme réciproque de $\\ln$) : dérivée, limites, graphe et relation $e^{a+b} = e^a e^b$.",
              "Fonctions puissances $x \\mapsto x^\\alpha$ (exposant réel) et relations fonctionnelles : $(xy)^\\alpha = x^\\alpha y^\\alpha$, $x^{\\alpha+\\beta} = x^\\alpha x^\\beta$, $(x^\\alpha)^\\beta = x^{\\alpha\\beta}$.",
              "Croissances comparées pour $\\alpha > 0$ et $n \\in \\mathbb{N}^*$ : $\\lim_{x\\to+\\infty}\\frac{e^x}{x^\\alpha}$, $\\lim_{x\\to+\\infty}\\frac{x^\\alpha}{\\ln x}$, $\\lim_{x\\to 0^+} x^\\alpha \\ln x$ et $\\lim_{x\\to-\\infty} x^n e^x$."
            ],
            "capacites": [
              "Calculer des limites et des dérivées de fonctions obtenues par composition et opérations algébriques sur les fonctions de référence (polynômes, rationnelles, $\\ln$, $\\exp$, puissances).",
              "Lever les formes indéterminées à l'aide des croissances comparées."
            ]
          }
        ]
      },
      {
        "id": "ect1-complements-probabilites",
        "period": "Seconde période",
        "titre": "Compléments de probabilités sur un univers fini",
        "cat": "probabilites",
        "keywords": [
          "factorielle",
          "coefficients binomiaux",
          "pascal",
          "tirages",
          "lois usuelles",
          "loi certaine",
          "loi uniforme",
          "bernoulli",
          "binomiale",
          "binome de newton"
        ],
        "resume": "Introduction de la combinatoire élémentaire (factorielle, coefficients binomiaux, formule de Pascal et binôme de Newton) et étude des lois discrètes usuelles finies (certaine, uniforme, Bernoulli, binomiale) avec simulation sous Python.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Coefficients binomiaux",
            "contenus": [
              "Factorielle $n!$ et interprétation comme nombre de permutations d'un ensemble à $n$ éléments.",
              "Nombre de parties à $p$ éléments d'un ensemble à $n$ éléments : coefficients binomiaux $\\binom{n}{p} = \\frac{n!}{p!(n-p)!}$ et lien avec les chemins d'un arbre binaire réalisant $p$ succès pour $n$ répétitions.",
              "Symétrie $\\binom{n}{p} = \\binom{n}{n-p}$ et relation (ou triangle) de Pascal : $\\binom{n+1}{p} = \\binom{n}{p} + \\binom{n}{p-1}$."
            ],
            "capacites": [
              "Dénombrer des ensembles simples à l'aide des modèles classiques de tirages sans technicité excessive.",
              "Programmer en Python le calcul numérique des coefficients binomiaux via la relation de Pascal."
            ]
          },
          {
            "titre": "Variables aléatoires réelles, lois usuelles finies",
            "contenus": [
              "Loi certaine : espérance et variance.",
              "Loi uniforme sur $\\llbracket 1, n \\rrbracket$ ($X \\hookrightarrow \\mathcal{U}(\\llbracket 1, n \\rrbracket)$) : espérance et variance.",
              "Loi de Bernoulli de paramètre $p \\in [0, 1]$ ($X \\hookrightarrow \\mathcal{B}(p)$) : espérance, variance, interprétation (succès/échec) et lien avec la fonction indicatrice d'un événement.",
              "Loi binomiale de paramètres $n \\in \\mathbb{N}^*$ et $p \\in [0, 1]$ ($X \\hookrightarrow \\mathcal{B}(n, p)$) : nombre de succès lors de $n$ répétitions indépendantes d'une épreuve de Bernoulli, espérance et variance.",
              "Application à la formule du binôme de Newton $(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k}$ (lien probabiliste avec $p = \\frac{a}{a+b}$ pour $a,b > 0$, et démonstration générale par récurrence)."
            ],
            "capacites": [
              "Reconnaître et modéliser une situation concrète par une loi usuelle finie et connaître son espérance et sa variance.",
              "Simuler des expériences aléatoires élémentaires conduisant aux lois usuelles avec Python (`random`)."
            ]
          }
        ]
      },
      {
        "id": "ect1-primitives-integration",
        "period": "Seconde période",
        "titre": "Fonctions de la variable réelle : primitives et intégration",
        "cat": "analyse",
        "keywords": [
          "primitives",
          "integrale",
          "chasles",
          "linearite",
          "integration par parties",
          "aire sous la courbe",
          "methode des rectangles",
          "loi uniforme"
        ],
        "resume": "Calcul pratique de primitives et d'intégrales sur un segment (propriétés algébriques, intégration par parties, aire sous la courbe et méthode des rectangles), avec une première ouverture vers les variables aléatoires à densité via la loi uniforme sur un segment.",
        "horsProgramme": [
          "Les changements de variable sont hors programme"
        ],
        "parties": [
          {
            "titre": "Primitives, intégrale et introduction à la loi uniforme",
            "contenus": [
              "Aire sous la courbe d'une fonction positive (constatation sur une fonction affine positive que cette fonction aire admet $f$ pour dérivée).",
              "Primitives d'une fonction définie sur un intervalle : unicité à une constante additive près ; toute fonction continue sur un intervalle admet des primitives (admis).",
              "Primitives des fonctions usuelles (puissances, exponentielle, logarithme) et de fractions rationnelles simples.",
              "Intégrale $\\int_a^b f(t)\\,dt = F(b) - F(a)$ d'une fonction continue sur un intervalle $I$ (indépendante du choix de la primitive $F$).",
              "Propriétés des intégrales : relation de Chasles, linéarité et technique d'intégration par parties.",
              "Interprétation géométrique en termes d'aire sous la courbe et introduction de la notion de variable aléatoire à densité par l'exemple de la loi uniforme sur un segment."
            ],
            "capacites": [
              "Calculer des primitives usuelles et mettre en œuvre l'intégration par parties sur des exemples simples.",
              "Mettre en œuvre la méthode des rectangles et simuler la loi uniforme sur un segment à l'aide de Python."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1YIfmGukVjLIxkRnr9-cMAQ9BxMUwSwle/view?usp=sharing"
  },
  "ect2": {
    "officialTitle": "Programme officiel de Mathématiques — Classe ECT 2 (Maroc)",
    "sections": [
      {
        "id": "ect2-matrices",
        "period": "Première période",
        "titre": "Matrices",
        "cat": "algebre",
        "keywords": [
          "matrices",
          "matrices carrees",
          "inversibilite",
          "inverse",
          "pivot de gauss",
          "puissances",
          "binome de newton",
          "nilpotente",
          "systemes lineaires"
        ],
        "resume": "Approfondissement de l'étude des matrices carrées réelles dans $\\mathcal{M}_n(\\mathbb{R})$ : critères d'inversibilité, calcul d'inverses par la méthode de Gauss ou résolution de $AX=Y$ (en dimension $\\le 3$) et calcul de puissances $n$-ièmes.",
        "horsProgramme": [
          "Toute notion de structure algébrique",
          "Matrices à coefficients complexes (seul le cas réel est traité)",
          "Notion de déterminant (la notation $\\det(A)$ est limitée aux matrices carrées d'ordre 2)"
        ],
        "parties": [
          {
            "titre": "Matrices carrées, inversibilité et puissances",
            "contenus": [
              "Matrices carrées d'ordre $n$ dans $\\mathcal{M}_n(\\mathbb{R})$ : matrice identité, matrices triangulaires, diagonales et symétriques (caractérisées par la transposée).",
              "Matrices carrées inversibles et inverse : critère d'inversibilité d'une matrice triangulaire (admis), critère et expression de l'inverse en ordre $2$ via $ad - bc \\neq 0$.",
              "Calcul des puissances $n$-ièmes d'une matrice : cas d'une matrice diagonale et formule du binôme de Newton pour deux matrices qui commutent (exemples en petite dimension ou avec matrice nilpotente).",
              "Écriture matricielle d'un système d'équations linéaires ; calcul de l'inverse d'une matrice d'ordre $\\le 3$ par le pivot de Gauss ou par résolution du système $AX = Y$."
            ],
            "capacites": [
              "Déterminer si une matrice carrée est inversible et calculer son inverse (en ordre $2$ par formule ou en ordre $\\le 3$ par Gauss / résolution de $AX=Y$).",
              "Calculer les puissances $n$-ièmes d'une matrice simple en utilisant la diagonalité ou le binôme de Newton."
            ]
          }
        ]
      },
      {
        "id": "ect2-complements-integration",
        "period": "Première période",
        "titre": "Compléments d'intégration : propriétés de l'intégrale",
        "cat": "analyse",
        "keywords": [
          "integration",
          "integrale",
          "linearite",
          "integration par parties",
          "positivite",
          "comparaison d'integrales"
        ],
        "resume": "Consolidation des techniques de calcul intégral vues en première année et étude des propriétés fondamentales de l'intégrale sur un segment : linéarité, intégration par parties, positivité et comparaison.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Propriétés de l'intégrale",
            "contenus": [
              "Linéarité de l'intégrale sur un segment $[a, b]$.",
              "Formule d'intégration par parties : pour $u, v, u', v'$ continues sur $[a, b]$, $\\int_a^b u(t)v'(t)\\,dt = [u(t)v(t)]_a^b - \\int_a^b u'(t)v(t)\\,dt$.",
              "Positivité de l'intégrale et comparaison d'intégrales."
            ],
            "capacites": [
              "Maîtriser le calcul d'intégrales par intégration par parties.",
              "Utiliser la positivité et la comparaison d'intégrales pour encadrer ou majorer une intégrale."
            ]
          }
        ]
      },
      {
        "id": "ect2-sommes-series",
        "period": "Première période",
        "titre": "Rappels sur les sommes finies de réels ; séries numériques",
        "cat": "analyse",
        "keywords": [
          "sommes finies",
          "produits",
          "series numeriques",
          "sommes partielles",
          "serie geometrique",
          "serie exponentielle",
          "convergence absolue"
        ],
        "resume": "Réactivation des calculs de sommes et produits finis et introduction des séries numériques (convergence, somme, restes, convergence absolue, séries géométrique et exponentielle) en vue de l'étude des variables aléatoires discrètes infinies.",
        "horsProgramme": [
          "Les séries dérivées des séries géométriques ne font pas partie des attendus du programme"
        ],
        "parties": [
          {
            "titre": "Rappels sur les sommes finies de réels",
            "contenus": [
              "Somme et produit d'une famille finie de réels : notations $\\sum_{i=1}^n x_i$, $\\prod_{i=1}^n x_i$, $\\sum_{i\\in A} x_i$, $\\prod_{i\\in A} x_i$ et linéarité $\\sum_{i=1}^n (u_i+v_i)$, $\\sum_{i=1}^n a u_i$.",
              "Expressions simplifiées des sommes usuelles $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$ et $\\sum_{k=0}^n q^k$.",
              "Sommes télescopiques, regroupements simples de termes et décalages d'indice simples de type $k' = k + 1$."
            ],
            "capacites": [
              "Manipuler avec aisance les symboles $\\sum$ et $\\prod$ ainsi que les sommes usuelles.",
              "Simplifier une somme finie par télescopage ou décalage d'indice $k'=k+1$."
            ]
          },
          {
            "titre": "Séries numériques",
            "contenus": [
              "Série de terme général $u_n$, sommes partielles, convergence, divergence, somme $\\sum_{k=0}^{+\\infty} u_k$ et restes en cas de convergence.",
              "Condition nécessaire de convergence : si la série converge, alors son terme général tend vers $0$.",
              "Série géométrique : $\\sum_{n\\ge 0} x^n$ converge si et seulement si $|x| < 1$, et $\\sum_{n=0}^{+\\infty} x^n = \\frac{1}{1-x}$.",
              "Série exponentielle (admis) : pour tout $x \\in \\mathbb{R}$, $\\sum_{n\\ge 0} \\frac{x^n}{n!}$ converge et $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$.",
              "Convergence absolue et résultat admis : toute série absolument convergente est convergente."
            ],
            "capacites": [
              "Reconnaître et justifier la convergence d'une série géométrique ou exponentielle et en calculer la somme.",
              "Utiliser la divergence grossière ($u_n \\not\\to 0$) ou la convergence absolue sur des exemples simples."
            ]
          }
        ]
      },
      {
        "id": "ect2-couples-va-finies",
        "period": "Première période",
        "titre": "Couples de variables aléatoires discrètes finies",
        "cat": "probabilites",
        "keywords": [
          "couples",
          "lois marginales",
          "lois conditionnelles",
          "independance",
          "covariance",
          "correlation lineaire",
          "koenig-huygens",
          "variance somme"
        ],
        "resume": "Étude conjointe de deux variables aléatoires discrètes finies : loi du couple, lois marginales et conditionnelles, indépendance, espérance du produit, covariance, variance d'une somme et coefficient de corrélation linéaire.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Couples de variables aléatoires discrètes finies",
            "contenus": [
              "Loi de probabilité d'un couple $(X, Y)$ caractérisée par $X(\\Omega)$, $Y(\\Omega)$ et les $P([X=x] \\cap [Y=y])$ ; lois marginales et lois conditionnelles.",
              "Indépendance de deux variables aléatoires ($[X \\in I]$ et $[Y \\in J]$ indépendants pour tous intervalles $I, J$) ; cas d'une variable aléatoire constante.",
              "Espérance d'une somme (linéarité) et espérance du produit $E(XY) = \\sum_{(x,y)} xy\\,P([X=x]\\cap[Y=y])$ (admis) ; si $X$ et $Y$ sont indépendantes, $E(XY) = E(X)E(Y)$ (réciproque fausse).",
              "Covariance $\\operatorname{Cov}(X,Y)$ : bilinéarité, symétrie, $\\operatorname{Cov}(X,a)=0$, $\\operatorname{Cov}(X,X)=V(X)$, formule de Kœnig-Huygens $\\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y)$ et nullité en cas d'indépendance.",
              "Variance de la somme de deux variables aléatoires.",
              "Coefficient de corrélation linéaire $\\rho(X,Y) = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma(X)\\sigma(Y)}$ (si $\\sigma(X)\\sigma(Y) \\neq 0$) : propriété $|\\rho(X,Y)| \\le 1$ et interprétation lorsque $\\rho(X,Y) = \\pm 1$."
            ],
            "capacites": [
              "Déterminer les lois marginales et conditionnelles à partir de la loi conjointe d'un couple.",
              "Calculer covariance, variance d'une somme et coefficient de corrélation linéaire, tout en distinguant indépendance et covariance nulle."
            ]
          }
        ]
      },
      {
        "id": "ect2-va-discretes-infinies",
        "period": "Première période",
        "titre": "Variables aléatoires discrètes infinies",
        "cat": "probabilites",
        "keywords": [
          "tribu",
          "espace probabilise",
          "denombrable",
          "limite monotone",
          "presque sur",
          "negligeable",
          "fonction de repartition",
          "esperance",
          "variance",
          "moment",
          "loi geometrique",
          "loi de poisson"
        ],
        "resume": "Extension du cadre probabiliste aux univers quelconques $(\\Omega, \\mathcal{A}, P)$ et aux variables aléatoires discrètes infinies positives indexées par $\\mathbb{N}$ : tribus, $\\sigma$-additivité, fonction de répartition, espérance, variance, moments et lois usuelles (géométrique et Poisson).",
        "horsProgramme": [
          "Problèmes théoriques sous-jacents à l'axiomatisation des espaces probabilisés",
          "Variables aléatoires discrètes infinies non indexées par $\\mathbb{N}$ (on se limite aux variables positives indexées par $\\mathbb{N}$)"
        ],
        "parties": [
          {
            "titre": "Probabilités sur un univers quelconque",
            "contenus": [
              "Ensembles dénombrables (en bijection avec $\\mathbb{N}$) ; tribu $\\mathcal{A}$ d'événements sur $\\Omega$ (fermeture par réunion et intersection dénombrables).",
              "Système complet fini ou dénombrable d'événements et tribu engendrée (existence admise).",
              "Espace probabilisé $(\\Omega, \\mathcal{A}, P)$ où $P : \\mathcal{A} \\to \\mathbb{R}_+$ est $\\sigma$-additive avec $P(\\Omega)=1$ ; propriétés presque sûres (quasi-certaines) et événements négligeables ($P(A)=0$).",
              "Propriétés de limite monotone pour une suite croissante ou décroissante d'événements ; formules des probabilités composées et totales (système complet fini ou dénombrable).",
              "Indépendance d'une famille $(A_i)_{i \\in I}$ d'événements (toute sous-famille finie vérifie le produit des probabilités)."
            ],
            "capacites": [
              "Appliquer les propriétés de limite monotone et la formule des probabilités totales dans le cas dénombrable.",
              "Distinguer indépendance d'une famille et indépendance deux à deux."
            ]
          },
          {
            "titre": "Variables aléatoires réelles : généralités",
            "contenus": [
              "Définition d'une variable aléatoire réelle $X : \\Omega \\to \\mathbb{R}$ ($\\{X \\le a\\} \\in \\mathcal{A}$ pour tout $a \\in \\mathbb{R}$) et notations $\\{X \\le a\\}$, $\\{X \\in I\\}$.",
              "Fonction de répartition $F_X(x) = P(\\{X \\le x\\})$ et ses trois propriétés essentielles : croissance et continuité à droite, limites $0$ en $-\\infty$ et $1$ en $+\\infty$, et $P(\\{X=a\\}) = F_X(a) - \\lim_{x\\to a^-} F_X(x)$.",
              "Loi de probabilité $P_X$ définie sur les intervalles et caractérisation de la loi par la fonction de répartition (admis).",
              "Indépendance mutuelle de $n$ variables aléatoires $X_1, \\dots, X_n$ via les fonctions de répartition ou les intervalles."
            ],
            "capacites": [
              "Exploiter les propriétés de la fonction de répartition pour caractériser la loi et calculer des probabilités ponctuelles ou d'intervalles.",
              "Vérifier ou utiliser l'indépendance mutuelle de variables aléatoires."
            ]
          },
          {
            "titre": "Variables aléatoires réelles discrètes",
            "contenus": [
              "Variable aléatoire de loi discrète ($P(\\{X \\in S\\}) = 1$ avec $S$ fini ou dénombrable) et réduction à $S = X(\\Omega)$ tel que $P(\\{X=s\\}) > 0$ pour tout $s \\in S$.",
              "Système complet d'événements $(\\{X=x\\})_{x \\in X(\\Omega)}$ et tribu engendrée $\\mathcal{A}_X$.",
              "Caractérisation de la loi par les $P(\\{X=x\\})$ de somme $1$ (série convergente de somme $1$ dans le cas dénombrable).",
              "Variable aléatoire composée $Y = f \\circ X = f(X)$."
            ],
            "capacites": [
              "Déterminer la loi d'une variable aléatoire discrète infinie et vérifier que la somme des probabilités vaut $1$.",
              "Déterminer la loi d'une variable composée $Y = f(X)$."
            ]
          },
          {
            "titre": "Espérance et variance d'une variable aléatoire discrète infinie",
            "contenus": [
              "Existence de l'espérance par convergence absolue de $\\sum x_k P(\\{X=x_k\\})$ et indépendance vis-à-vis de l'indexation (admise) : $E(X) = \\sum_{k=0}^{+\\infty} x_k P(\\{X=x_k\\})$.",
              "Propriétés de l'espérance (positivité, linéarité, croissance), théorème de transfert $E(f(X)) = \\sum_{k=0}^{+\\infty} f(x_k) P(\\{X=x_k\\})$ (admis) et transformation affine $E(aX+b) = aE(X)+b$.",
              "Variance $V(X) = E((X-E(X))^2)$ existant si et seulement si $\\sum x_k^2 P(\\{X=x_k\\})$ converge, écart-type $\\sigma(X) = \\sqrt{V(X)}$, formule de Kœnig-Huygens et $V(aX+b) = a^2 V(X)$.",
              "Variable centrée $\\widetilde{X}$, variable centrée réduite $X^* = \\frac{X-E(X)}{\\sigma(X)}$ et moment d'ordre $r \\in \\mathbb{N}^*$, $m_r(X) = E(X^r)$."
            ],
            "capacites": [
              "Justifier l'existence de l'espérance et de la variance d'une variable discrète infinie à l'aide des séries numériques.",
              "Calculer l'espérance, la variance et les moments par le théorème de transfert et Kœnig-Huygens."
            ]
          },
          {
            "titre": "Lois discrètes infinies usuelles",
            "contenus": [
              "Loi géométrique de paramètre $p \\in ]0, 1[$ ($X \\hookrightarrow \\mathcal{G}(p)$) : $P(\\{X=k\\}) = p(1-p)^{k-1}$ pour $k \\in \\mathbb{N}^*$, modèle du temps d'attente du premier succès, espérance et variance (admises).",
              "Loi de Poisson de paramètre $\\lambda > 0$ ($X \\hookrightarrow \\mathcal{P}(\\lambda)$) : $P(\\{X=k\\}) = \\frac{\\lambda^k}{k!} e^{-\\lambda}$ pour $k \\in \\mathbb{N}$, modèle du nombre d'arrivées, espérance et variance (admises)."
            ],
            "capacites": [
              "Identifier une situation modélisée par une loi géométrique ou une loi de Poisson et en connaître la loi, l'espérance et la variance.",
              "Simuler des lois discrètes infinies et expérimenter avec Python."
            ]
          }
        ]
      },
      {
        "id": "ect2-statistiques-bivariees",
        "period": "Première période",
        "titre": "Statistiques bivariées",
        "cat": "statistiques",
        "keywords": [
          "statistiques bivariees",
          "frequences marginales",
          "frequences conditionnelles",
          "covariance empirique",
          "correlation empirique",
          "moindres carres",
          "regression",
          "ajustement affine"
        ],
        "resume": "Analyse descriptive conjointe de deux caractères statistiques (qualitatifs via les fréquences marginales et conditionnelles, quantitatifs via la covariance empirique, la corrélation et l'ajustement affine par moindres carrés), en liaison avec les TP Python.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Statistiques bivariées",
            "contenus": [
              "Analyse de deux caractères qualitatifs : fréquences marginales et fréquences conditionnelles.",
              "Analyse de deux caractères quantitatifs : covariance empirique et corrélation linéaire empirique.",
              "Ajustement affine par la méthode des moindres carrés et droites de régression.",
              "Changements de variables permettant de se ramener à un ajustement affine."
            ],
            "capacites": [
              "Utiliser des représentations graphiques (nuages de points) pour apprécier la pertinence et les limites des indicateurs bivariés.",
              "Déterminer une droite de régression (directement ou après changement de variable) et la mettre en œuvre sous Python."
            ]
          }
        ]
      },
      {
        "id": "ect2-reduction-matrices",
        "period": "Seconde période",
        "titre": "Réduction des matrices carrées",
        "cat": "algebre",
        "keywords": [
          "reduction",
          "diagonalisation",
          "polynome annulateur",
          "valeurs propres",
          "vecteurs propres",
          "puissances de matrices",
          "suites recurrentes"
        ],
        "resume": "Introduction des polynômes annulateurs, des valeurs propres, des vecteurs propres et de la diagonalisation des matrices carrées d'ordre inférieur ou égal à $3$, avec application au calcul d'inverses, de puissances matricielles et à l'étude de suites récurrentes.",
        "horsProgramme": [
          "Notion de polynôme minimal",
          "Résolution générale des systèmes $AX = \\lambda X$ et résolution de systèmes à paramètres",
          "Toute théorie générale sur la réduction",
          "Méthode générale de résolution des suites récurrentes linéaires d'ordre 2 et des systèmes de suites récurrentes"
        ],
        "parties": [
          {
            "titre": "Polynômes annulateurs, éléments propres et diagonalisation",
            "contenus": [
              "Polynôme d'une matrice et polynôme annulateur ; utilisation d'un polynôme annulateur (toutes indications données) pour déterminer l'inverse d'une matrice carrée ; cas de $\\mathcal{M}_2(\\mathbb{R})$ avec $X^2 - (a+d)X + (ad-bc)$.",
              "Matrices carrées diagonalisables ($D = P^{-1}AP$ avec $D$ diagonale et $P$ inversible), valeur propre et vecteur propre d'une matrice carrée.",
              "Lien avec un polynôme annulateur $Q$ : toute valeur propre de $A$ est racine de $Q$ (admis).",
              "Recherche de valeurs propres via un polynôme annulateur ; recherche de vecteurs propres limitée aux valeurs propres de multiplicité $1$ (sinon vecteurs propres donnés).",
              "Diagonalisation sur des exemples d'ordre $\\le 3$ (cas des matrices triangulaires, ou matrices admettant un polynôme annulateur de degré $2$ ou $3$ scindé à racines simples sur $\\mathbb{R}$ via $AP = PD$).",
              "Application au calcul des puissances d'une matrice carrée et à l'étude sur des exemples de suites récurrentes linéaires d'ordre $2$ ou de systèmes de suites récurrentes."
            ],
            "capacites": [
              "Exploiter un polynôme annulateur fourni pour inverser une matrice ou identifier ses valeurs propres possibles.",
              "Diagonaliser une matrice d'ordre $\\le 3$ à partir d'éléments propres simples ou fournis afin d'en calculer les puissances $A^n$."
            ]
          }
        ]
      },
      {
        "id": "ect2-integrales-generalisees",
        "period": "Seconde période",
        "titre": "Compléments d'analyse : Intégrales généralisées",
        "cat": "analyse",
        "keywords": [
          "integrales generalisees",
          "integrales impropres",
          "continues par morceaux",
          "convergence",
          "fonctions positives",
          "chasles"
        ],
        "resume": "Extension de l'intégrale aux fonctions continues par morceaux et définition des intégrales généralisées en $\\pm\\infty$ à l'aide de primitives, de la relation de Chasles et de passages à la limite, exclusivement en vue des applications aux probabilités.",
        "horsProgramme": [
          "Les intégrales généralisées en un point réel sont hors programme"
        ],
        "parties": [
          {
            "titre": "Intégrales généralisées en $\\pm\\infty$",
            "contenus": [
              "Extension de l'intégrale sur un segment aux fonctions continues par morceaux (continues sauf en un nombre fini de points).",
              "Convergence et valeur de $\\int_a^{+\\infty} f(t)\\,dt = \\lim_{x\\to+\\infty} \\int_a^x f(t)\\,dt$ pour $f$ continue sur $[a, +\\infty[$ ($a \\in \\mathbb{R}$), et cas analogue $\\int_{-\\infty}^b f(t)\\,dt$.",
              "Extension aux intégrales sur $\\mathbb{R}$ entier $\\int_{-\\infty}^{+\\infty} f(t)\\,dt$.",
              "Critère de convergence des intégrales de fonctions continues et positives sur $[a, +\\infty[$ (ou $]-\\infty, a]$) : convergence équivalente à la majoration de $x \\mapsto \\int_a^x f(t)\\,dt$.",
              "Extension aux intégrales généralisées de fonctions continues par morceaux sur $\\mathbb{R}$ ayant un nombre fini de points de discontinuité."
            ],
            "capacites": [
              "Calculer une intégrale généralisée en $\\pm\\infty$ par recherche de primitive, relation de Chasles et passage à la limite.",
              "Justifier la convergence d'une intégrale d'une fonction positive par majoration."
            ]
          }
        ]
      },
      {
        "id": "ect2-va-densite",
        "period": "Seconde période",
        "titre": "Variables aléatoires à densité",
        "cat": "probabilites",
        "keywords": [
          "variable aleatoire a densite",
          "densite",
          "fonction de repartition",
          "esperance",
          "variance",
          "loi uniforme",
          "loi exponentielle",
          "loi normale",
          "laplace-gauss"
        ],
        "resume": "Généralisation de l'exemple de la loi uniforme aux variables aléatoires à densité continue par morceaux (densité, fonction de répartition intégrale, espérance, variance, transformations simples) et étude des lois usuelles (uniforme, exponentielle, normale).",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Variables aléatoires à densité continue par morceaux",
            "contenus": [
              "Densité de probabilité : fonction $f$ définie sur $\\mathbb{R}$, positive, continue par morceaux (nombre fini de discontinuités) et vérifiant $\\int_{-\\infty}^{+\\infty} f(t)\\,dt = 1$.",
              "Variable aléatoire à densité $X$ dont la fonction de répartition est $F_X(x) = \\int_{-\\infty}^x f(t)\\,dt$ ; calculs de $P(\\{X \\in I\\})$ pour un intervalle $I$.",
              "Détermination sur des exemples d'une densité de $aX+b$ ou de $X^2$ en fonction de celle de $X$.",
              "Espérance, variance et écart-type d'une variable aléatoire à densité."
            ],
            "capacites": [
              "Vérifier qu'une fonction donnée est une densité, déterminer $F_X$ et calculer des probabilités d'intervalles.",
              "Déterminer une densité de $aX+b$ ou $X^2$ et calculer espérance et variance sur des exemples."
            ]
          },
          {
            "titre": "Variables aléatoires à densité usuelles",
            "contenus": [
              "Loi uniforme sur $[a, b]$ ($X \\hookrightarrow \\mathcal{U}([a, b])$) : densité, fonction de répartition, espérance et variance.",
              "Loi exponentielle de paramètre $\\lambda > 0$ ($X \\hookrightarrow \\mathcal{E}(\\lambda)$) : densité, fonction de répartition, espérance et variance.",
              "Loi normale (ou de Laplace-Gauss) de paramètres $m$ et $\\sigma^2$ ($\\sigma > 0$, $X \\hookrightarrow \\mathcal{N}(m, \\sigma^2)$) : espérance et variance (admises).",
              "Loi normale centrée réduite $\\mathcal{N}(0, 1)$ : densité, lien $X \\hookrightarrow \\mathcal{N}(m, \\sigma^2) \\iff X^* = \\frac{X-m}{\\sigma} \\hookrightarrow \\mathcal{N}(0, 1)$ et propriétés de sa fonction de répartition $\\Phi$ (dont $\\Phi(-x) = 1 - \\Phi(x)$)."
            ],
            "capacites": [
              "Illustrer chaque loi usuelle à densité par une situation concrète qu'elle modélise.",
              "Utiliser la fonction de répartition $\\Phi$ de la loi normale centrée réduite et la standardisation $\\frac{X-m}{\\sigma}$."
            ]
          }
        ]
      },
      {
        "id": "ect2-convergences-approximations",
        "period": "Seconde période",
        "titre": "Convergences et approximations",
        "cat": "probabilites",
        "keywords": [
          "markov",
          "bienayme-tchebychev",
          "independance mutuelle",
          "suite de variables aleatoires",
          "somme de variables",
          "loi faible des grands nombres"
        ],
        "resume": "Mise en place des inégalités probabilistes (Markov et Bienaymé-Tchebychev), de l'indépendance mutuelle d'une suite de variables aléatoires et de la loi faible des grands nombres.",
        "horsProgramme": [],
        "parties": [
          {
            "titre": "Inégalité de Markov, inégalité de Bienaymé-Tchebychev",
            "contenus": [
              "Inégalité de Markov : si $X \\ge 0$ admet une espérance, alors pour tout $a > 0$, $P(\\{X \\ge a\\}) \\le \\frac{E(X)}{a}$.",
              "Inégalité de Bienaymé-Tchebychev : si $X$ admet un moment d'ordre $2$, alors pour tout $\\varepsilon > 0$, $P(\\{|X - E(X)| \\ge \\varepsilon\\}) \\le \\frac{V(X)}{\\varepsilon^2}$."
            ],
            "capacites": [
              "Savoir démontrer les inégalités de Markov et de Bienaymé-Tchebychev dans le cas d'une variable discrète ou à densité.",
              "Appliquer ces inégalités pour majorer la probabilité de déviations."
            ]
          },
          {
            "titre": "Suites de variables aléatoires discrètes finies",
            "contenus": [
              "Indépendance mutuelle de $n$ variables aléatoires ($\\{X_1 \\in I_1\\}, \\dots, \\{X_n \\in I_n\\}$ mutuellement indépendants) et indépendance mutuelle d'une suite $(X_n)_{n \\in \\mathbb{N}}$.",
              "Espérance de la somme de $n$ variables aléatoires et variance d'une somme finie de variables aléatoires indépendantes (application à la somme de $n$ variables de Bernoulli indépendantes)."
            ],
            "capacites": [
              "Calculer l'espérance et la variance d'une somme de variables aléatoires indépendantes.",
              "Retrouver la loi, l'espérance et la variance d'une loi binomiale comme somme de $n$ variables de Bernoulli indépendantes."
            ]
          },
          {
            "titre": "Loi faible des grands nombres",
            "contenus": [
              "Indépendance mutuelle d'une suite de variables aléatoires (cas général).",
              "Loi faible des grands nombres : pour une suite $(X_n)_{n \\in \\mathbb{N}^*}$ de variables aléatoires mutuellement indépendantes de même espérance $m$ et de même variance, la moyenne arithmétique $\\overline{X}_n = \\frac{1}{n}\\sum_{k=1}^n X_k$ vérifie $\\forall \\varepsilon > 0,\\; \\lim_{n\\to+\\infty} P(\\{|\\overline{X}_n - m| \\ge \\varepsilon\\}) = 0$."
            ],
            "capacites": [
              "Énoncer et interpréter la loi faible des grands nombres.",
              "Illustrer la convergence en probabilité de $\\overline{X}_n$ vers $m$ à l'aide de Python."
            ]
          }
        ]
      },
      {
        "id": "ect2-estimation",
        "period": "Seconde période",
        "titre": "Estimation",
        "cat": "statistiques",
        "keywords": [
          "estimation",
          "estimation ponctuelle",
          "estimateur",
          "echantillon",
          "moyenne empirique",
          "intervalle de confiance",
          "niveau de confiance",
          "bernoulli",
          "poisson",
          "loi normale"
        ],
        "resume": "Introduction de la problématique de l'estimation statistique à partir d'un échantillon $i.i.d.$ via l'approche fréquentiste de la loi des grands nombres : estimation ponctuelle (Bernoulli, Poisson) et vocabulaire des intervalles de confiance.",
        "horsProgramme": [
          "Théorie générale des estimateurs (la notion d'estimateur n'est pas un attendu exigible)",
          "Démonstration de l'intervalle de confiance par l'inégalité de Bienaymé-Tchebychev et toute connaissance autre que le vocabulaire sur les intervalles de confiance"
        ],
        "parties": [
          {
            "titre": "Estimation ponctuelle",
            "contenus": [
              "Modélisation statistique par un échantillon $(X_1, \\dots, X_n)$ de variables aléatoires $P_\\theta$-indépendantes et de même loi qu'une variable $X$ dépendant d'un paramètre inconnu $\\theta$.",
              "Justification par la loi faible des grands nombres de l'utilisation de $\\overline{X}_n = \\frac{X_1 + \\dots + X_n}{n}$ pour estimer l'espérance commune $E(X)$.",
              "Estimation ponctuelle : réalisation de $\\overline{X}_n$ observée sur l'échantillon $(x_1, \\dots, x_n)$ ; cas du paramètre $p$ d'une loi de Bernoulli et du paramètre $\\lambda$ d'une loi de Poisson."
            ],
            "capacites": [
              "Relier l'estimation ponctuelle par la moyenne empirique à la loi faible des grands nombres.",
              "Estimer ponctuellement le paramètre d'une loi de Bernoulli ou de Poisson sur un échantillon observé."
            ]
          },
          {
            "titre": "Estimation par intervalle de confiance",
            "contenus": [
              "Vocabulaire de l'intervalle de confiance : l'intervalle aléatoire $\\left[\\overline{X}_n - \\sqrt{\\frac{V(X)}{na}},\\, \\overline{X}_n + \\sqrt{\\frac{V(X)}{na}}\\right]$ (issu de Bienaymé-Tchebychev) contient $E(X)$ avec une probabilité supérieure à $1-a$ ($a \\in ]0,1[$ incertitude, $1-a$ niveau de confiance).",
              "Cas d'une variable de Bernoulli : majoration $p(1-p) \\le \\frac{1}{4}$ lorsque la variance est inconnue et application numérique aux seuils de confiance de $90\\%$ et $95\\%$.",
              "Intervalle de confiance de la moyenne d'une loi normale dont l'écart-type est connu (et remarque sur le recours à l'écart-type empirique si inconnu)."
            ],
            "capacites": [
              "Comprendre la signification d'un intervalle de confiance et le rôle de la taille de l'échantillon $n$ sur sa précision.",
              "Lire et interpréter un intervalle de confiance au seuil de $90\\%$ ou $95\\%$ dans le cadre d'exercices ou de travaux pratiques."
            ]
          }
        ]
      }
    ],
    "pdfUrl": "https://drive.google.com/file/d/1Sl9NqM10tfHJoqbQeA9RXjvcTrnX7NCH/view?usp=sharing"
  }
};
export default PROGRAMMES_OFFICIELS;

