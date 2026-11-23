/*
  LA LISTE DU SITE : c'est le seul fichier à modifier pour ajouter une activité.

  Pour ajouter un jeu ou un exercice :
    1. Déposez votre fichier .html dans le dossier « activites ».
    2. Copiez le modèle ci-dessous et collez-le dans la liste ACTIVITES, à l'endroit voulu.
    3. Remplissez-le, puis enregistrez.

    {
      titre: "Le nom affiché",
      description: "Une phrase qui dit ce qu'on y fait.",
      icone: "🔢",                        // un emoji (touche Windows + point pour les choisir)
      rubrique: "jeux",                   // cours, exercices, jeux ou evaluations
      theme: "Numération",                // un mot, utilisé aussi par la recherche
      groupe: "Les jeux",                 // facultatif : le sous-titre dans la rubrique
      fichier: "nom-du-fichier.html"      // sans espace ni accent
    },

  Attention : gardez les guillemets et la virgule après l'accolade fermante.
*/

// Durée de conservation : les données d'un poste sont effacées après ce nombre de mois sans utilisation.
const CONSERVATION_MOIS = 12;

// Le code que le stagiaire tape en arrivant : EV, le dispositif, puis 3 chiffres (EV-MAN-001, EV-OPTIM-001, EV-SAMA-001…).
// Pour un autre format, changez le motif et l'exemple.
const CODE_STAGIAIRE = { motif: /^EV-[A-Z]+-\d{3}$/, exemple: "EV-MAN-001" };

// horsParcours : la rubrique n'est ni comptée dans la progression, ni tirée par le dé.
// Chaque thème du Cahier de calcul est un groupe : il s'ouvre sur une grande tuile.
const RUBRIQUES = [
  { id: "cours",       titre: "Cours",        icone: "📚", couleur: "#0b7285", intro: "Pour découvrir et revoir les notions.", groupes: {
    "Numération": { icone: "🔢", intro: "Lire, écrire, comparer, arrondir, puis les quatre opérations, les priorités et les problèmes." },
    "Proportionnalité": { icone: "⚖️", intro: "Reconnaître un tableau proportionnel, trouver le coefficient et la valeur manquante." },
    "Pourcentage": { icone: "💯", intro: "Calculer un pourcentage, augmenter, réduire, retrouver un taux ; TVA, remises et escomptes." },
    "Mesurer le temps": { icone: "⏱️", intro: "Heures, minutes, secondes : convertir et calculer avec des durées." },
    "Conversion": { icone: "📏", intro: "Longueurs, poids, capacités, aires et volumes ; périmètres et problèmes." },
    "Fraction": { icone: "🍕", intro: "Diviseurs, nombres premiers, PGCD, simplifier, puis calculer avec des fractions." }
  } },
  { id: "exercices",   titre: "Exercices",    icone: "🛠️", couleur: "#b45309", intro: "Des séries corrigées, à faire à son rythme.", groupes: {
    "Numération": { icone: "🔢", intro: "11 modules, 68 séries corrigées." },
    "Proportionnalité": { icone: "⚖️", intro: "1 module, 6 séries corrigées." },
    "Pourcentage": { icone: "💯", intro: "2 modules, 11 séries corrigées." },
    "Mesurer le temps": { icone: "⏱️", intro: "1 module, 10 séries corrigées." },
    "Conversion": { icone: "📏", intro: "5 modules, 13 séries corrigées." },
    "Fraction": { icone: "🍕", intro: "3 modules, 15 séries corrigées." }
  } },
  { id: "jeux",        titre: "Jeux et quiz", icone: "🎮", couleur: "#a21caf", intro: "Le positionnement, les tests, des jeux de raisonnement et des jeux avec les chiffres.", groupes: {
    "Par où commencer": { icone: "🧭", intro: "Le quiz de positionnement : quels cours survoler, lesquels travailler." },
    "Les tests": { icone: "🏁", intro: "Un test par thème, validé à 80 %." },
    "Raisonnement": { icone: "🧠", intro: "Suites logiques, énigmes, cible, nombre mystère, formes géométriques." },
    "Jeux de chiffres": { icone: "🎲", intro: "Sudomaths, memory, bataille de fractions, conversions, calcul éclair…" },
    "Au quotidien": { icone: "🛒", intro: "Faire ses courses, rendre la monnaie, aménager une pièce : les maths de tous les jours." }
  } },
  { id: "evaluations", titre: "Évaluations", icone: "📝", couleur: "#4338ca", intro: "À faire à la demande du formateur : une évaluation par thème, au quotidien et au travail.", horsParcours: true }
];

// Les pages cours-…, exercices-… et quiz-… sont toutes construites à partir de activites/numeration/donnees.js.
const ACTIVITES = [
  // ---------- COURS ----------
  { titre: "Lire et écrire un nombre", description: "Module A : chiffre et nombre de, tableau de numération, zéros inutiles.", icone: "🔢", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-a.html" },
  { titre: "Écriture en lettres", description: "Module B : vingt, cent, mille, million et les décimaux en lettres.", icone: "✍️", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-b.html" },
  { titre: "Classer des nombres", description: "Module C : les signes < et >, ordre croissant et décroissant.", icone: "📶", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-c.html" },
  { titre: "Encadrer des nombres", description: "Module D : à l'unité, au dixième, au centième et à la dizaine près.", icone: "📐", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-d.html" },
  { titre: "Arrondir un nombre", description: "Module E : arrondir un nombre, les montants en euros.", icone: "🎯", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-e.html" },
  { titre: "L’addition", description: "Module G : poser une addition, ordre de grandeur.", icone: "➕", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-g.html" },
  { titre: "La soustraction", description: "Module H : poser une soustraction.", icone: "➖", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-h.html" },
  { titre: "La multiplication", description: "Module I : les tables de multiplication, multiplier des nombres entiers, multiplier des décimaux.", icone: "✖️", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-i.html" },
  { titre: "La division", description: "Module J : les mots de la division, continuer avec des décimales, diviseur décimal.", icone: "➗", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-j.html" },
  { titre: "Priorité des calculs", description: "Module K : dans quel ordre calculer ?, traduire une phrase.", icone: "🧮", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-k.html" },
  { titre: "Problèmes arithmétiques", description: "Module M : choisir l’opération, méthode.", icone: "🧩", rubrique: "cours", groupe: "Numération", theme: "Numération", fichier: "cours-num-m.html" },
  { titre: "La proportionnalité", description: "Module A : une situation proportionnelle, trouver une valeur manquante, recettes.", icone: "⚖️", rubrique: "cours", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "cours-prop-a.html" },
  { titre: "Échelles, plans et cartes", description: "Module B : lire un plan ou une carte, passer du plan à la réalité, agrandir et réduire.", icone: "🗺️", rubrique: "cours", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "cours-prop-b.html" },
  { titre: "Vitesse, distance et durée", description: "Module C : vitesse moyenne, distance, durée de trajet, heure d'arrivée.", icone: "🚗", rubrique: "cours", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "cours-prop-c.html" },
  { titre: "Prix unitaire et taux de change", description: "Module D : prix au kilo et au litre, promotions, taux de change, devis.", icone: "🏷️", rubrique: "cours", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "cours-prop-d.html" },
  { titre: "Calculer avec des pourcentages", description: "Module A : prendre un pourcentage, le coefficient multiplicateur, calculer un taux.", icone: "💯", rubrique: "cours", groupe: "Pourcentage", theme: "Pourcentage", fichier: "cours-pct-a.html" },
  { titre: "Pourcentages commerciaux", description: "Module B : la TVA, remises et escomptes.", icone: "💯", rubrique: "cours", groupe: "Pourcentage", theme: "Pourcentage", fichier: "cours-pct-b.html" },
  { titre: "Salaire et fiche de paie", description: "Module C : brut et net, heures supplémentaires, congés payés, primes.", icone: "💶", rubrique: "cours", groupe: "Pourcentage", theme: "Pourcentage", fichier: "cours-pct-c.html" },
  { titre: "Épargne, intérêts et crédit", description: "Module D : intérêts simples et composés, coût d'un crédit, paiement en plusieurs fois.", icone: "🏦", rubrique: "cours", groupe: "Pourcentage", theme: "Pourcentage", fichier: "cours-pct-d.html" },
  { titre: "Mesurer le temps", description: "Module A : les unités de temps, convertir, calculer avec des durées.", icone: "⏱️", rubrique: "cours", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "cours-tps-a.html" },
  { titre: "Horaires et plannings", description: "Module B : lire une fiche horaire, plannings de travail, postes de nuit.", icone: "🚌", rubrique: "cours", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "cours-tps-b.html" },
  { titre: "Dates et calendrier", description: "Module C : mois et années bissextiles, durées entre deux dates, âge, jours ouvrés.", icone: "📅", rubrique: "cours", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "cours-tps-c.html" },
  { titre: "Longueurs et périmètres", description: "Module A : les unités de longueur, périmètres.", icone: "📏", rubrique: "cours", groupe: "Conversion", theme: "Conversion", fichier: "cours-conv-a.html" },
  { titre: "Unités de poids", description: "Module B : les unités de poids.", icone: "📏", rubrique: "cours", groupe: "Conversion", theme: "Conversion", fichier: "cours-conv-b.html" },
  { titre: "Unités de capacité", description: "Module C : les unités de capacité.", icone: "📏", rubrique: "cours", groupe: "Conversion", theme: "Conversion", fichier: "cours-conv-c.html" },
  { titre: "Unités d’aire", description: "Module D : les unités d’aire, les mesures agraires, formules.", icone: "📏", rubrique: "cours", groupe: "Conversion", theme: "Conversion", fichier: "cours-conv-d.html" },
  { titre: "Unités de volume", description: "Module E : les unités de volume, formules.", icone: "📏", rubrique: "cours", groupe: "Conversion", theme: "Conversion", fichier: "cours-conv-e.html" },
  { titre: "Divisibilité, PGCD et simplification", description: "Module A : critères de divisibilité, nombres premiers et facteurs premiers, le PGCD.", icone: "🍕", rubrique: "cours", groupe: "Fraction", theme: "Fraction", fichier: "cours-fra-a.html" },
  { titre: "Calculs sur les fractions", description: "Module B : additionner et soustraire, multiplier, diviser.", icone: "🍕", rubrique: "cours", groupe: "Fraction", theme: "Fraction", fichier: "cours-fra-b.html" },
  { titre: "Les fractions simples", description: "Module C : les fractions avec de petits nombres, fraction et nombre décimal.", icone: "🍕", rubrique: "cours", groupe: "Fraction", theme: "Fraction", fichier: "cours-fra-c.html" },

  // ---------- EXERCICES ----------
  { titre: "Lire et écrire un nombre", description: "Module A : 9 séries corrigées, dont 2 en situation (quotidien et travail).", icone: "🔢", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-a.html" },
  { titre: "Écriture en lettres", description: "Module B : 9 séries, dont les montants en euros, les chèques et les factures.", icone: "✍️", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-b.html" },
  { titre: "Classer des nombres", description: "Module C : 8 séries, comparer puis ranger, dont des prix et des devis.", icone: "📶", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-c.html" },
  { titre: "Encadrer des nombres", description: "Module D : 7 séries, de l'unité à la dizaine près, dont 2 en situation.", icone: "📐", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-d.html" },
  { titre: "Arrondir un nombre", description: "Module E : 4 séries corrigées, 45 questions.", icone: "🎯", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-e.html" },
  { titre: "L’addition", description: "Module G : 4 séries corrigées, 36 questions.", icone: "➕", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-g.html" },
  { titre: "La soustraction", description: "Module H : 4 séries corrigées, 51 questions.", icone: "➖", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-h.html" },
  { titre: "La multiplication", description: "Module I : 7 séries corrigées, 83 questions.", icone: "✖️", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-i.html" },
  { titre: "La division", description: "Module J : 6 séries corrigées, 67 questions.", icone: "➗", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-j.html" },
  { titre: "Priorité des calculs", description: "Module K : 6 séries corrigées, 50 questions.", icone: "🧮", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-k.html" },
  { titre: "Problèmes arithmétiques", description: "Module M : 4 séries corrigées, 27 questions.", icone: "🧩", rubrique: "exercices", groupe: "Numération", theme: "Numération", fichier: "exercices-num-m.html" },
  { titre: "La proportionnalité", description: "Module A : 6 séries corrigées, 51 questions.", icone: "⚖️", rubrique: "exercices", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "exercices-prop-a.html" },
  { titre: "Échelles, plans et cartes", description: "Module B : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "🗺️", rubrique: "exercices", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "exercices-prop-b.html" },
  { titre: "Vitesse, distance et durée", description: "Module C : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "🚗", rubrique: "exercices", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "exercices-prop-c.html" },
  { titre: "Prix unitaire et taux de change", description: "Module D : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "🏷️", rubrique: "exercices", groupe: "Proportionnalité", theme: "Proportionnalité", fichier: "exercices-prop-d.html" },
  { titre: "Calculer avec des pourcentages", description: "Module A : 7 séries corrigées, 63 questions.", icone: "💯", rubrique: "exercices", groupe: "Pourcentage", theme: "Pourcentage", fichier: "exercices-pct-a.html" },
  { titre: "Pourcentages commerciaux", description: "Module B : 4 séries corrigées, 28 questions.", icone: "💯", rubrique: "exercices", groupe: "Pourcentage", theme: "Pourcentage", fichier: "exercices-pct-b.html" },
  { titre: "Salaire et fiche de paie", description: "Module C : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "💶", rubrique: "exercices", groupe: "Pourcentage", theme: "Pourcentage", fichier: "exercices-pct-c.html" },
  { titre: "Épargne, intérêts et crédit", description: "Module D : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "🏦", rubrique: "exercices", groupe: "Pourcentage", theme: "Pourcentage", fichier: "exercices-pct-d.html" },
  { titre: "Mesurer le temps", description: "Module A : 10 séries corrigées, 86 questions.", icone: "⏱️", rubrique: "exercices", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "exercices-tps-a.html" },
  { titre: "Horaires et plannings", description: "Module B : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "🚌", rubrique: "exercices", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "exercices-tps-b.html" },
  { titre: "Dates et calendrier", description: "Module C : 3 séries corrigées, 24 questions, au quotidien et au travail.", icone: "📅", rubrique: "exercices", groupe: "Mesurer le temps", theme: "Mesurer le temps", fichier: "exercices-tps-c.html" },
  { titre: "Longueurs et périmètres", description: "Module A : 3 séries corrigées, 26 questions.", icone: "📏", rubrique: "exercices", groupe: "Conversion", theme: "Conversion", fichier: "exercices-conv-a.html" },
  { titre: "Unités de poids", description: "Module B : 2 séries corrigées, 17 questions.", icone: "📏", rubrique: "exercices", groupe: "Conversion", theme: "Conversion", fichier: "exercices-conv-b.html" },
  { titre: "Unités de capacité", description: "Module C : 2 séries corrigées, 15 questions.", icone: "📏", rubrique: "exercices", groupe: "Conversion", theme: "Conversion", fichier: "exercices-conv-c.html" },
  { titre: "Unités d’aire", description: "Module D : 3 séries corrigées, 26 questions.", icone: "📏", rubrique: "exercices", groupe: "Conversion", theme: "Conversion", fichier: "exercices-conv-d.html" },
  { titre: "Unités de volume", description: "Module E : 3 séries corrigées, 28 questions.", icone: "📏", rubrique: "exercices", groupe: "Conversion", theme: "Conversion", fichier: "exercices-conv-e.html" },
  { titre: "Divisibilité, PGCD et simplification", description: "Module A : 6 séries corrigées, 44 questions.", icone: "🍕", rubrique: "exercices", groupe: "Fraction", theme: "Fraction", fichier: "exercices-fra-a.html" },
  { titre: "Calculs sur les fractions", description: "Module B : 5 séries corrigées, 40 questions.", icone: "🍕", rubrique: "exercices", groupe: "Fraction", theme: "Fraction", fichier: "exercices-fra-b.html" },
  { titre: "Les fractions simples", description: "Module C : 4 séries corrigées, 28 questions.", icone: "🍕", rubrique: "exercices", groupe: "Fraction", theme: "Fraction", fichier: "exercices-fra-c.html" },

  // ---------- JEUX ET QUIZ ----------
  { titre: "Quiz de positionnement", description: "2 questions par cours : pour chaque cours, savoir s'il est acquis, à survoler ou à travailler.", icone: "🧭", rubrique: "jeux", groupe: "Par où commencer", theme: "Positionnement", fichier: "quiz-positionnement.html" },
  { titre: "Test 1 – Nombres et arrondis", description: "27 questions. Comparer, écrire en chiffres et en lettres, classer, encadrer, arrondir. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Numération", fichier: "quiz-num-1.html" },
  { titre: "Test 2 – Opérations", description: "10 questions. Soustractions, divisions, additions, multiplications et parenthèses. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Numération", fichier: "quiz-num-2.html" },
  { titre: "Test 3 – Problèmes", description: "4 questions. Quatre problèmes de la vie courante : quelle opération, puis le calcul. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Numération", fichier: "quiz-num-3.html" },
  { titre: "Test 4 – Conversions", description: "18 questions. Convertir longueurs, poids, capacités, volumes ; calculs de mesures. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Conversion", fichier: "quiz-conv-1.html" },
  { titre: "Test 5 – Calcul du temps", description: "8 questions. Conversions et opérations sur les durées. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Mesurer le temps", fichier: "quiz-tps-1.html" },
  { titre: "Test 6 – Proportionnalité", description: "7 questions. Tableaux à compléter, produit en croix, problèmes. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Proportionnalité", fichier: "quiz-prop-1.html" },
  { titre: "Test 7 – Fractions", description: "12 questions. Simplifier, réduire au même dénominateur, effectuer des opérations. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Fraction", fichier: "quiz-fra-1.html" },
  { titre: "Test 8 – Pourcentages", description: "10 questions. Appliquer un pourcentage, augmenter, réduire, calculer un taux. Validé à 80 %.", icone: "🏁", rubrique: "jeux", groupe: "Les tests", theme: "Pourcentage", fichier: "quiz-pct-1.html" },

  { titre: "Suites logiques", description: "Trouver le nombre qui manque dans une suite, avec la règle expliquée.", icone: "🔁", rubrique: "jeux", groupe: "Raisonnement", theme: "Raisonnement", fichier: "jeu-suites.html" },
  { titre: "Énigmes", description: "Des problèmes de logique à résoudre, avec un indice si on bloque.", icone: "🕵️", rubrique: "jeux", groupe: "Raisonnement", theme: "Raisonnement", fichier: "jeu-enigmes.html" },
  { titre: "Atteins la cible", description: "Combiner des nombres avec + − × ÷ pour obtenir le résultat demandé.", icone: "🎯", rubrique: "jeux", groupe: "Raisonnement", theme: "Raisonnement", fichier: "jeu-cible.html" },
  { titre: "Sudomaths", description: "Le sudoku en 4 × 4, 6 × 6 et 9 × 9 : chaque chiffre une seule fois.", icone: "🔢", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Logique", fichier: "jeu-sudomaths.html" },
  { titre: "Sudomaths des opérations", description: "Une grille où chaque zone donne un résultat : somme, différence, produit ou quotient.", icone: "➗", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Calcul", fichier: "jeu-sudomaths-operations.html" },
  { titre: "Carrés magiques", description: "Compléter un carré où toutes les lignes, colonnes et diagonales ont la même somme.", icone: "✨", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Calcul", fichier: "jeu-carres-magiques.html" },
  { titre: "Pyramides de nombres", description: "Chaque brique est la somme des deux du dessous : additions et soustractions.", icone: "🔺", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Calcul", fichier: "jeu-pyramides.html" },
  { titre: "Calcul éclair", description: "Une minute de calcul mental : additions, tables, divisions et astuces.", icone: "⚡", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Calcul mental", fichier: "jeu-calcul-eclair.html" },
  { titre: "Le nombre mystère", description: "Deviner un nombre grâce à « plus grand » ou « plus petit » : encadrer et choisir le milieu.", icone: "🔍", rubrique: "jeux", groupe: "Raisonnement", theme: "Numération", fichier: "jeu-nombre-mystere.html" },
  { titre: "Memory des équivalences", description: "Retrouver les paires : ½ et 0,5, 25 % et ¼, 1 h 30 et 1,5 h, 1 l et 1 dm³…", icone: "🃏", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Fractions, pourcentages, mesures", fichier: "jeu-memory.html" },
  { titre: "Bataille de fractions", description: "Deux nombres s’affrontent : touche le plus grand. Décimaux, fractions et pourcentages.", icone: "⚔️", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Fraction", fichier: "jeu-bataille-fractions.html" },
  { titre: "Convertis vite", description: "Une minute de conversions : longueurs, masses, capacités, aires, volumes et durées.", icone: "⏱️", rubrique: "jeux", groupe: "Jeux de chiffres", theme: "Conversion", fichier: "jeu-convertis-vite.html" },
  { titre: "Le bon prix", description: "Soldes, prix au kilo, promotions, rendu de monnaie : trouver le bon prix ou la meilleure affaire.", icone: "🏷️", rubrique: "jeux", groupe: "Au quotidien", theme: "Pourcentage", fichier: "jeu-bon-prix.html" },
  { titre: "Aménage la pièce", description: "Placer des meubles à l’échelle : largeur, profondeur, murs et porte. Puis calculer la surface libre.", icone: "🛋️", rubrique: "jeux", groupe: "Au quotidien", theme: "Mesures", fichier: "jeu-amenage-piece.html" },
  { titre: "Rendu de monnaie", description: "En caisse : lire le ticket, puis rendre la monnaie avec les pièces et les billets du tiroir.", icone: "💶", rubrique: "jeux", groupe: "Au quotidien", theme: "Numération", fichier: "jeu-rendu-monnaie.html" },
  { titre: "Devine la forme", description: "Une devinette décrit une forme : carré, losange, octogone, cylindre, pyramide… Touche la bonne.", icone: "🔷", rubrique: "jeux", groupe: "Raisonnement", theme: "Géométrie", fichier: "jeu-formes.html" },

  // ---------- ÉVALUATIONS ----------
  { titre: "Évaluation – Numération et calcul", description: "16 questions. Situations de la vie courante et du travail : écrire, comparer, arrondir, calculer, résoudre.", icone: "🔢", rubrique: "evaluations", theme: "Numération", fichier: "eval-num.html" },
  { titre: "Évaluation – Proportionnalité", description: "14 questions. Recettes, consommation, prix au kilo, rythme de travail et tarifs.", icone: "⚖️", rubrique: "evaluations", theme: "Proportionnalité", fichier: "eval-prop.html" },
  { titre: "Évaluation – Pourcentages", description: "14 questions. Soldes, loyer, épargne, TVA, marges, remises et salaires.", icone: "💯", rubrique: "evaluations", theme: "Pourcentage", fichier: "eval-pct.html" },
  { titre: "Évaluation – Mesurer le temps", description: "14 questions. Horaires, trajets, cuisine, journée de travail, heures décimales et cadences.", icone: "⏱️", rubrique: "evaluations", theme: "Mesurer le temps", fichier: "eval-tps.html" },
  { titre: "Évaluation – Conversions et mesures", description: "14 questions. Courses, jardin, aquarium, médicaments, chargement, carrelage et terrains.", icone: "📏", rubrique: "evaluations", theme: "Conversion", fichier: "eval-conv.html" },
  { titre: "Évaluation – Fractions", description: "14 questions. Parts de pizza, budget, réservoir, équipes, commandes et stocks.", icone: "🍕", rubrique: "evaluations", theme: "Fraction", fichier: "eval-fra.html" }
];
