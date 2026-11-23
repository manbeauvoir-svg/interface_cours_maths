/*
  LES QUESTIONS DU CAHIER DE CALCUL : une question par ligne.
  Rangement : thèmes > modules > séries > questions. Chaque thème a aussi ses tests et son évaluation (« evaluations »).

  Types de questions (champ t) :
    text   : réponse tapée. a = réponses acceptées ; k = "num" (nombre, espaces libres), "exact", "spaced" (espaces contrôlés),
             "fact" (produit de facteurs, ex. 2² × 3) ou "words" (en lettres) ; u = unité affichée après la case.
    choice : choix. o = propositions ; c = numéros des bonnes (0 = la première) ; multi = plusieurs réponses.
    multi  : plusieurs cases. f = les cases ({l: étiquette, a: réponse}) ; layout = "row", "dur" (durée) ou "frac" (fraction) ;
             show = la réponse affichée ; z = une case vide compte pour 0.
    sym    : signe entre deux nombres. l et r = les nombres ; set = signes proposés ; a = le bon signe.
    order  : classer. items = nombres ; a = le bon ordre ; dir = "asc" (croissant) ou "desc".
    pick   : toucher un chiffre. n = le nombre ; a = rang du bon chiffre (0 = le premier chiffre à gauche).
    brk    : encadrer. n = le nombre ; lo et hi = les bonnes réponses ; loS et hiS = leur affichage.
  p = la consigne (facultative pour sym et order) ; tbl = un tableau affiché sous la consigne ; why = l'explication après la réponse.
  Dans un texte, {3/4} s'affiche comme une fraction.
  Attention : gardez les guillemets, les virgules et les crochets.
*/
const DATA = {
"themes": [
 {"id": "num", "title": "Numération", "letter": "N", "desc": "Lire, écrire, comparer, arrondir, puis les quatre opérations, les priorités et les problèmes.", "modules": [
  {"id": "num-a", "letter": "A", "title": "Lire et écrire un nombre", "series": [
   {"id": "num-a-1", "title": "Chiffre ou nombre de… ?", "intro": "Le chiffre est un seul symbole. Le nombre de… se lit en entier, jusqu’au rang demandé.", "q": [
    {"t": "text", "p": "Dans 47 856, quel est le chiffre des unités ?", "a": ["6"], "k": "num", "why": "Le chiffre des unités est le dernier chiffre à droite.", "hint": ""},
    {"t": "text", "p": "Dans 47 856, quel est le nombre d’unités ?", "a": ["47856"], "k": "num", "why": "Le nombre d’unités, c’est le nombre en entier : 47 856 unités.", "hint": ""},
    {"t": "text", "p": "Dans 47 856, quel est le chiffre des dizaines de mille ?", "a": ["4"], "k": "num", "why": "4 est à la 5e place en partant de la droite : dizaines de mille.", "hint": ""},
    {"t": "text", "p": "Dans 47 856, quel est le nombre de dizaines de mille ?", "a": ["4"], "k": "num", "why": "Il y a 4 dizaines de mille (40 000) dans 47 856.", "hint": ""},
    {"t": "text", "p": "Dans 3 005, quel est le nombre de dizaines ?", "a": ["300"], "k": "num", "why": "On enlève les chiffres à droite du rang des dizaines : il reste 300.", "hint": ""},
    {"t": "text", "p": "Dans 2 569, quel est le nombre d’unités ?", "a": ["2569"], "k": "num", "why": "On enlève les chiffres à droite du rang des unités : il reste 2 569.", "hint": ""},
    {"t": "text", "p": "Dans 12 672, quel est le chiffre des unités ?", "a": ["2"], "k": "num", "why": "Le chiffre des unités est 2.", "hint": ""},
    {"t": "text", "p": "Dans 34 519, quel est le chiffre des unités de mille ?", "a": ["4"], "k": "num", "why": "Le chiffre des unités de mille est 4.", "hint": ""},
    {"t": "text", "p": "Dans 54 693, quel est le nombre d’unités de mille ?", "a": ["54"], "k": "num", "why": "On enlève les chiffres à droite du rang des unités de mille : il reste 54.", "hint": ""},
    {"t": "text", "p": "Dans 6 702, quel est le nombre de centaines ?", "a": ["67"], "k": "num", "why": "On enlève les chiffres à droite du rang des centaines : il reste 67.", "hint": ""},
    {"t": "text", "p": "Dans 8 903, quel est le chiffre des centaines ?", "a": ["9"], "k": "num", "why": "Le chiffre des centaines est 9.", "hint": ""},
    {"t": "text", "p": "Dans 2 015, quel est le chiffre des dizaines ?", "a": ["1"], "k": "num", "why": "Le chiffre des dizaines est 1.", "hint": ""},
    {"t": "text", "p": "Dans 26 589, quel est le nombre de dizaines ?", "a": ["2658"], "k": "num", "why": "On enlève les chiffres à droite du rang des dizaines : il reste 2 658.", "hint": ""},
    {"t": "text", "p": "Dans 5 963, quel est le nombre de centaines ?", "a": ["59"], "k": "num", "why": "On enlève les chiffres à droite du rang des centaines : il reste 59.", "hint": ""},
    {"t": "choice", "p": "Quels nombres contiennent 45 centaines ? (plusieurs réponses)", "o": ["4 556", "3 445", "54 500", "345", "5 498", "34 500", "4 597"], "c": [0, 6], "multi": true, "why": "Le nombre de centaines, c’est ce qu’il reste quand on retire les 2 derniers chiffres : 4 556 → 45 ; 4 597 → 45."}
   ]},
   {"id": "num-a-2", "title": "Que représente ce chiffre ?", "intro": "Choisis le bon rang. Compte les places en partant de la droite.", "q": [
    {"t": "choice", "p": "Dans 32 000, à quoi correspond le chiffre 2 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [3], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des unités de mille."},
    {"t": "choice", "p": "Dans 21 005, à quoi correspond le chiffre 2 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [4], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des dizaines de mille."},
    {"t": "choice", "p": "Dans 4 782, à quoi correspond le chiffre 2 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [0], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des unités."},
    {"t": "choice", "p": "Dans 1 278, à quoi correspond le chiffre 2 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [2], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des centaines."},
    {"t": "choice", "p": "Dans 25 608 039, à quoi correspond le chiffre 6 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [5], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des centaines de mille."},
    {"t": "choice", "p": "Dans 25 608 039, à quoi correspond le chiffre 3 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [1], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des dizaines."},
    {"t": "choice", "p": "Dans 25 608 039, à quoi correspond le chiffre 5 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [6], "multi": false, "why": "En partant de la droite, ce chiffre est au rang des unités de million."}
   ]},
   {"id": "num-a-3", "title": "Touche le bon chiffre", "intro": "Touche le chiffre demandé dans le nombre. Les chiffres à gauche de la virgule sont les entiers, ceux de droite sont les décimales.", "q": [
    {"t": "pick", "p": "Touche le chiffre des dizaines.", "n": "346 527,82", "a": 4, "why": "Dans 346 527,82, le chiffre des dizaines est 2."},
    {"t": "pick", "p": "Touche le chiffre des centaines de mille.", "n": "346 527,82", "a": 0, "why": "Dans 346 527,82, le chiffre des centaines de mille est 3."},
    {"t": "pick", "p": "Touche le chiffre des dixièmes.", "n": "346 527,82", "a": 6, "why": "Dans 346 527,82, le chiffre des dixièmes est 8."},
    {"t": "pick", "p": "Touche le chiffre des dizaines.", "n": "4 739,5", "a": 2, "why": "Dans 4 739,5, le chiffre des dizaines est 3."},
    {"t": "pick", "p": "Touche le chiffre des dixièmes.", "n": "4 739,5", "a": 4, "why": "Dans 4 739,5, le chiffre des dixièmes est 5."},
    {"t": "pick", "p": "Touche le chiffre des centièmes.", "n": "8,39", "a": 2, "why": "Dans 8,39, le chiffre des centièmes est 9."},
    {"t": "pick", "p": "Touche le chiffre des centaines de mille.", "n": "3 426 510", "a": 1, "why": "Dans 3 426 510, le chiffre des centaines de mille est 4."},
    {"t": "pick", "p": "Touche le chiffre des dizaines.", "n": "79 552,15", "a": 3, "why": "Dans 79 552,15, le chiffre des dizaines est 5."},
    {"t": "pick", "p": "Touche le chiffre des millièmes.", "n": "806,703", "a": 5, "why": "Dans 806,703, le chiffre des millièmes est 3."},
    {"t": "pick", "p": "Touche le chiffre des centaines.", "n": "806,703", "a": 0, "why": "Dans 806,703, le chiffre des centaines est 8."},
    {"t": "pick", "p": "Touche le chiffre des dixièmes.", "n": "984,731", "a": 3, "why": "Dans 984,731, le chiffre des dixièmes est 7."},
    {"t": "pick", "p": "Touche le chiffre des centaines.", "n": "1 052,934", "a": 1, "why": "Dans 1 052,934, le chiffre des centaines est 0."}
   ]},
   {"id": "num-a-4", "title": "Qui suis-je ?", "intro": "Reconstitue chaque nombre. Tu peux écrire les espaces ou non.", "q": [
    {"t": "text", "p": "Je contiens 48 dizaines et 8 unités. Qui suis-je ?", "a": ["488"], "k": "num", "why": "48 dizaines = 480, plus 8 unités = 488.", "hint": ""},
    {"t": "text", "p": "Je contiens 5 unités, 4 unités de mille et 7 dizaines. Qui suis-je ?", "a": ["4075"], "k": "num", "why": "4 000 + 70 + 5 = 4 075. Aucune centaine : on écrit 0.", "hint": ""},
    {"t": "text", "p": "Je contiens 18 unités, 5 centaines et 3 unités de mille. Qui suis-je ?", "a": ["3518"], "k": "num", "why": "3 000 + 500 + 18 = 3 518.", "hint": ""},
    {"t": "text", "p": "Je contiens 14 centaines, 47 dizaines et 8 unités. Qui suis-je ?", "a": ["1878"], "k": "num", "why": "1 400 + 470 + 8 = 1 878.", "hint": ""},
    {"t": "text", "p": "Mon nombre de milliers est 572. Mon chiffre des centaines est le même que celui des dizaines de mille. Mon chiffre des dizaines est le même que celui des milliers. Qui suis-je ?", "a": ["572720"], "k": "num", "why": "572 milliers = 572 000. Les dizaines de mille sont 7, donc les centaines aussi : 7. Les milliers sont 2, donc les dizaines aussi : 2. Résultat : 572 720.", "hint": ""}
   ]},
   {"id": "num-a-5", "title": "Égal ou différent ?", "intro": "Deux écritures peuvent représenter le même nombre. Des zéros à la fin de la partie décimale ne changent pas la valeur.", "q": [
    {"t": "sym", "l": "31", "r": "31,0", "set": ["=", "≠"], "a": "="},
    {"t": "sym", "l": "105", "r": "10,5", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "9,01", "r": "9,1", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "98,7", "r": "98,70", "set": ["=", "≠"], "a": "="},
    {"t": "sym", "l": "0,003", "r": "3 000", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "8,3", "r": "8,31", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "8 000", "r": "8,000", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "0,61", "r": "61,0", "set": ["=", "≠"], "a": "≠"},
    {"t": "sym", "l": "9,000", "r": "9", "set": ["=", "≠"], "a": "="},
    {"t": "sym", "l": "02,6", "r": "26,0", "set": ["=", "≠"], "a": "≠"}
   ]},
   {"id": "num-a-6", "title": "Les zéros inutiles", "intro": "Zéros devant un nombre entier : inutiles. Zéros derrière un nombre décimal : inutiles. Zéros à la fin d’un entier : utiles.", "q": [
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0054,320", "a": ["54,32"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0009,60", "a": ["9,6"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 03,125000", "a": ["3,125"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 200,31200", "a": ["200,312"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0860", "a": ["860"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 34,00", "a": ["34"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 001,90", "a": ["1,9"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 438 000", "a": ["438000", "438 000"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0075", "a": ["75"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0103,127400", "a": ["103,1274"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 5,230", "a": ["5,23"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 0037,500", "a": ["37,5"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 006000", "a": ["6000"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."},
    {"t": "text", "p": "Réécris sans les zéros inutiles : 900,00", "a": ["900"], "k": "exact", "why": "Les zéros au début d’un entier sont inutiles. Les zéros à la fin de la partie décimale aussi. Les zéros à la fin d’un entier sont utiles : ils comptent.", "hint": "Si aucun zéro n’est inutile, recopie le nombre."}
   ]},
   {"id": "num-a-7", "title": "Écrire plus lisiblement", "intro": "Groupe les chiffres par 3 en partant de la virgule. Tape une espace entre chaque groupe.", "q": [
    {"t": "text", "p": "Écris plus lisiblement : 135874220", "a": ["135 874 220"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 425689,34", "a": ["425 689,34"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 87653200", "a": ["87 653 200"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 5000000000", "a": ["5 000 000 000"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 125804", "a": ["125 804"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 2005000", "a": ["2 005 000"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 380070500", "a": ["380 070 500"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 125430,3689", "a": ["125 430,3689"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 578000", "a": ["578 000"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."},
    {"t": "text", "p": "Écris plus lisiblement : 5705780003", "a": ["5 705 780 003"], "k": "spaced", "why": "On groupe les chiffres de la partie entière par 3, en partant de la droite, avec un espace entre les groupes.", "hint": "Groupes de 3 chiffres en partant de la droite, séparés par une espace."}
   ]},
   {"id": "num-a-8", "title": "Au quotidien", "intro": "Des nombres de tous les jours : tickets de caisse, loyer, compteur, factures.", "q": [
    {"t": "text", "p": "Sur ton ticket de caisse, le total est de 127,45 €. Quel est le chiffre des dizaines d’euros ?", "a": ["2"], "k": "num", "why": "127,45 € : 1 centaine, 2 dizaines, 7 unités d’euros. Les chiffres après la virgule sont les centimes.", "hint": ""},
    {"t": "text", "p": "Ton loyer est de 685 €. Combien de billets de 10 € peux-tu donner au maximum pour le payer ?", "a": ["68"], "k": "num", "why": "Le nombre de dizaines de 685 est 68 : 68 billets de 10 € font 680 €, il reste 5 € à payer en pièces.", "hint": ""},
    {"t": "pick", "p": "Le plein d’essence coûte 72,38 €. Touche le chiffre des dixièmes (les dizaines de centimes).", "n": "72,38", "a": 2, "why": "Le premier chiffre après la virgule est celui des dixièmes : 3, soit 30 centimes."},
    {"t": "choice", "p": "Le compteur de la voiture affiche 125 400 km. Que représente le chiffre 5 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [3], "multi": false, "why": "En partant de la droite : 0 unités, 0 dizaines, 4 centaines, 5 unités de mille."},
    {"t": "text", "p": "Pour louer un appartement, on te demande 3 450 € de frais. Combien de centaines d’euros cela fait-il ?", "a": ["34"], "k": "num", "why": "On enlève les chiffres à droite du rang des centaines : 3 450 contient 34 centaines (3 400 €).", "hint": ""},
    {"t": "sym", "p": "Sur l’étiquette : 2,50 €. À la caisse : 2,5 €. Est-ce le même prix ?", "l": "2,50", "r": "2,5", "set": ["=", "≠"], "a": "=", "why": "Un zéro à la fin de la partie décimale ne change rien : 2,50 = 2,5."},
    {"t": "sym", "p": "Le prix affiché est 1,05 €, on te fait payer 1,5 €. Est-ce le même prix ?", "l": "1,05", "r": "1,5", "set": ["=", "≠"], "a": "≠", "why": "1,05 €, c’est 1 € et 5 centimes ; 1,5 €, c’est 1 € et 50 centimes."},
    {"t": "text", "p": "Écris plus lisiblement le prix de cette voiture : 18500", "a": ["18 500"], "k": "spaced", "why": "On groupe les chiffres par 3 en partant de la droite : 18 500.", "hint": ""},
    {"t": "text", "p": "Je suis le montant d’une facture : 3 centaines d’euros, 4 dizaines, 9 unités et 50 centimes. Qui suis-je ?", "a": ["349,5"], "k": "num", "why": "300 + 40 + 9 + 0,50 = 349,50 €.", "hint": ""},
    {"t": "choice", "p": "Une baguette coûte 1,20 €. Que représente le chiffre 2 ?", "o": ["2 euros", "20 centimes", "2 centimes"], "c": [1], "multi": false, "why": "Le 2 est le chiffre des dixièmes : 2 dixièmes d’euro, c’est 20 centimes."}
   ]},
   {"id": "num-a-9", "title": "Au travail", "intro": "Fiche de paie, stock, livraison, chiffre d’affaires : les mêmes règles au travail.", "q": [
    {"t": "text", "p": "Ta fiche de paie indique un salaire net de 1 426,73 €. Quel est le chiffre des centaines ?", "a": ["4"], "k": "num", "why": "1 426,73 : 1 unité de mille, 4 centaines, 2 dizaines, 6 unités.", "hint": ""},
    {"t": "text", "p": "Le magasin a 2 375 vis en stock, rangées par boîtes de 100. Combien de boîtes sont pleines ?", "a": ["23"], "k": "num", "why": "Le nombre de centaines de 2 375 est 23 : 23 boîtes pleines, et 75 vis dans une boîte entamée.", "hint": ""},
    {"t": "text", "p": "Une palette contient 1 248 bouteilles, en cartons de 10. Combien de cartons sont pleins ?", "a": ["124"], "k": "num", "why": "Le nombre de dizaines de 1 248 est 124 : 124 cartons pleins, et 8 bouteilles en plus.", "hint": ""},
    {"t": "pick", "p": "Sur le bon de livraison, le poids est de 1 254,375 kg. Touche le chiffre des centièmes.", "n": "1 254,375", "a": 5, "why": "Après la virgule : 3 dixièmes, 7 centièmes, 5 millièmes."},
    {"t": "choice", "p": "Le chiffre d’affaires de l’entreprise est de 2 450 000 €. Que représente le chiffre 2 ?", "o": ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de million"], "c": [6], "multi": false, "why": "2 450 000 : le 2 est à la 7e place en partant de la droite, celle des unités de million."},
    {"t": "text", "p": "Écris lisiblement le budget annuel de l’atelier : 1250000", "a": ["1 250 000"], "k": "spaced", "why": "Par groupes de 3 en partant de la droite : 1 250 000 (un million deux-cent-cinquante-mille).", "hint": ""},
    {"t": "text", "p": "Le logiciel de caisse affiche 0012,500. Réécris ce nombre sans les zéros inutiles.", "a": ["12,5"], "k": "exact", "why": "Les zéros devant la partie entière et à la fin de la partie décimale sont inutiles : 12,5.", "hint": ""},
    {"t": "sym", "p": "Un colis pèse 12,500 kg sur la balance et 12,5 kg sur l’étiquette. Est-ce le même poids ?", "l": "12,500", "r": "12,5", "set": ["=", "≠"], "a": "=", "why": "12,500 = 12,5 : les zéros à la fin de la partie décimale ne changent rien."},
    {"t": "text", "p": "Je suis le nombre d’heures travaillées en un an : 1 unité de mille, 6 centaines et 7 unités. Qui suis-je ?", "a": ["1607"], "k": "num", "why": "1 000 + 600 + 7 = 1 607 heures. Aucune dizaine : on écrit un 0 à sa place.", "hint": ""},
    {"t": "choice", "p": "Sur deux devis, tu lis 4 050 € et 4 500 €. Lequel contient 45 centaines d’euros ?", "o": ["4 050 €", "4 500 €", "Les deux"], "c": [1], "multi": false, "why": "4 500 contient 45 centaines. 4 050 n’en contient que 40."}
   ]}
  ]},
  {"id": "num-b", "letter": "B", "title": "Écriture en lettres", "series": [
   {"id": "num-b-1", "title": "Les règles d’écriture", "intro": "Vingt et cent, mille, million et milliard, et les tirets : les règles à retenir.", "q": [
    {"t": "choice", "p": "Comment écrit-on 80 ?", "o": ["quatre-vingts", "quatre-vingt", "quatre vingts"], "c": [0], "multi": false, "why": "Vingt prend un s quand il est multiplié et termine le nombre : quatre-vingts. Et un tiret entre les mots."},
    {"t": "choice", "p": "Comment écrit-on 82 ?", "o": ["quatre-vingts-deux", "quatre-vingt-deux", "quatre vingt deux"], "c": [1], "multi": false, "why": "Suivi d’un autre nombre, quatre-vingt ne prend pas de s. Un tiret entre chaque mot : quatre-vingt-deux."},
    {"t": "choice", "p": "Comment écrit-on 21 ?", "o": ["vingt-et-un", "vingt-un", "vingts-et-un"], "c": [0], "multi": false, "why": "Pour 21, 31, 41, 51, 61 et 71, on dit « et », relié par des tirets : vingt-et-un, trente-et-un…"},
    {"t": "choice", "p": "Comment écrit-on 71 ?", "o": ["soixante-et-onze", "soixante-onze", "soixante et onze"], "c": [0], "multi": false, "why": "71 se dit « soixante et onze », et avec la règle de 1990 on met des tirets partout : soixante-et-onze."},
    {"t": "choice", "p": "Comment écrit-on 81 ?", "o": ["quatre-vingt-et-un", "quatre-vingt-un", "quatre-vingts-un"], "c": [1], "multi": false, "why": "Pour 81, pas de « et » : quatre-vingt-un."},
    {"t": "choice", "p": "Comment écrit-on 400 ?", "o": ["quatre-cent", "quatre-cents", "quatres-cents"], "c": [1], "multi": false, "why": "Cent prend un s quand il est multiplié et termine le nombre : quatre-cents."},
    {"t": "choice", "p": "Comment écrit-on 415 ?", "o": ["quatre-cent-quinze", "quatre-cents-quinze", "quatre cent quinze"], "c": [0], "multi": false, "why": "Cent est suivi de « quinze » : pas de s. Et des tirets entre tous les mots : quatre-cent-quinze."},
    {"t": "choice", "p": "Comment écrit-on 3 000 ?", "o": ["trois-milles", "trois-mille", "trois mille"], "c": [1], "multi": false, "why": "Mille ne prend jamais de s, et on le relie par un tiret : trois-mille."},
    {"t": "choice", "p": "Comment écrit-on 200 000 ?", "o": ["deux-cents-mille", "deux-cent-mille", "deux-cent-milles"], "c": [1], "multi": false, "why": "Cent est suivi de « mille » : pas de s ; mille est invariable. Des tirets partout : deux-cent-mille."},
    {"t": "choice", "p": "Comment écrit-on 3 000 000 ?", "o": ["trois-millions", "trois millions", "trois million"], "c": [1], "multi": false, "why": "Million et milliard sont des noms : ils prennent un s au pluriel, et on ne met pas de tiret autour."},
    {"t": "choice", "p": "Comment écrit-on 10 000 000 000 ?", "o": ["dix-milliards", "dix milliards", "dix milliard"], "c": [1], "multi": false, "why": "Milliard est un nom : un s au pluriel, et pas de tiret autour."},
    {"t": "choice", "p": "Comment écrit-on 1 250 000 ?", "o": ["un million deux-cent-cinquante-mille", "un-million-deux-cent-cinquante-mille", "un million deux cent cinquante mille"], "c": [0], "multi": false, "why": "Des tirets entre les mots de « deux-cent-cinquante-mille », mais pas autour de « million », qui est un nom."}
   ]},
   {"id": "num-b-2", "title": "Écrire en lettres", "intro": "Tape le nombre en lettres. Les accents et les majuscules ne sont pas contrôlés. Les tirets le sont : un tiret entre tous les mots du nombre, « et » compris, mais pas autour de million et milliard.", "q": [
    {"t": "text", "p": "Écris en lettres : 60 809", "a": ["soixante-mille-huit-cent-neuf"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 540 000", "a": ["cinq-cent-quarante-mille"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 4 251 030", "a": ["quatre millions deux-cent-cinquante-et-un-mille-trente"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 18 025", "a": ["dix-huit-mille-vingt-cinq"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 175 039", "a": ["cent-soixante-quinze-mille-trente-neuf"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 12 005 402", "a": ["douze millions cinq-mille-quatre-cent-deux"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 2 043", "a": ["deux-mille-quarante-trois"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 14 105", "a": ["quatorze-mille-cent-cinq"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 5 380", "a": ["cinq-mille-trois-cent-quatre-vingts"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 1 259", "a": ["mille-deux-cent-cinquante-neuf"], "k": "words", "euro": false, "why": "", "hint": ""}
   ]},
   {"id": "num-b-3", "title": "Les montants en euros", "intro": "Écris chaque montant en lettres. Tu peux ajouter « euros » ou non.", "q": [
    {"t": "text", "p": "Gants – écris le montant en lettres : 48 €", "a": ["quarante-huit"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Écharpe – écris le montant en lettres : 35 €", "a": ["trente-cinq"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Chaussures – écris le montant en lettres : 128 €", "a": ["cent-vingt-huit"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Manteau – écris le montant en lettres : 224 €", "a": ["deux-cent-vingt-quatre"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Pull – écris le montant en lettres : 61 €", "a": ["soixante-et-un"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Robe – écris le montant en lettres : 136 €", "a": ["cent-trente-six"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Un loyer – écris le montant en lettres : 8 430 €", "a": ["huit-mille-quatre-cent-trente"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Un prêt – écris le montant en lettres : 125 000 €", "a": ["cent-vingt-cinq-mille"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Un appartement – écris le montant en lettres : 3 640 500 €", "a": ["trois millions six-cent-quarante-mille-cinq-cents"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Une facture – écris le montant en lettres : 29 085 €", "a": ["vingt-neuf-mille-quatre-vingt-cinq"], "k": "words", "euro": true, "why": "", "hint": ""},
    {"t": "text", "p": "Un salaire annuel – écris le montant en lettres : 200 080 €", "a": ["deux-cent-mille-quatre-vingts"], "k": "words", "euro": true, "why": "", "hint": ""}
   ]},
   {"id": "num-b-4", "title": "Écrire en chiffres", "intro": "Tu peux taper les espaces ou non. Pense aux zéros qui tiennent la place.", "q": [
    {"t": "text", "p": "Écris en chiffres : quatre-vingt-onze", "a": ["91"], "k": "num", "why": "quatre-vingt-onze s’écrit 91.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : trente-et-un", "a": ["31"], "k": "num", "why": "trente-et-un s’écrit 31.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : cent-vingt-cinq", "a": ["125"], "k": "num", "why": "cent-vingt-cinq s’écrit 125.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : deux-cent-trente-deux", "a": ["232"], "k": "num", "why": "deux-cent-trente-deux s’écrit 232.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : un million cinq-cent-mille", "a": ["1500000"], "k": "num", "why": "un million cinq-cent-mille s’écrit 1 500 000.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : cinq-mille-trois-cent-quatre-vingts", "a": ["5380"], "k": "num", "why": "cinq-mille-trois-cent-quatre-vingts s’écrit 5 380.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : deux-mille-trois-cent-quatre", "a": ["2304"], "k": "num", "why": "deux-mille-trois-cent-quatre s’écrit 2 304.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : quatorze-mille-cent-cinq", "a": ["14105"], "k": "num", "why": "quatorze-mille-cent-cinq s’écrit 14 105.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : deux-mille-quarante-trois", "a": ["2043"], "k": "num", "why": "deux-mille-quarante-trois s’écrit 2 043.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : deux milliards neuf-cents millions trois-cent-quatre-vingts", "a": ["2900000380"], "k": "num", "why": "deux milliards neuf-cents millions trois-cent-quatre-vingts s’écrit 2 900 000 380.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : vingt-huit unités et douze millièmes", "a": ["28,012"], "k": "num", "why": "vingt-huit unités et douze millièmes s’écrit 28,012.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : cent-deux unités et un dixième", "a": ["102,1"], "k": "num", "why": "cent-deux unités et un dixième s’écrit 102,1.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : huit-cent-dix virgule zéro neuf", "a": ["810,09"], "k": "num", "why": "huit-cent-dix virgule zéro neuf s’écrit 810,09.", "hint": ""},
    {"t": "text", "p": "Écris en chiffres : sept millièmes", "a": ["0,007"], "k": "num", "why": "sept millièmes s’écrit 0,007.", "hint": ""}
   ]},
   {"id": "num-b-5", "title": "Les décimaux en lettres", "intro": "Deux façons de lire 0,831 : « zéro virgule huit-cent-trente-et-un » ou « huit-cent-trente-et-un millièmes ». Attention aux zéros : 28,012 se lit « vingt-huit virgule zéro douze ».", "q": [
    {"t": "text", "p": "Écris en lettres : 0,831 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["zéro virgule huit-cent-trente-et-un", "zéro unité et huit-cent-trente-et-un millièmes", "huit-cent-trente-et-un millièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 92,358 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["quatre-vingt-douze virgule trois-cent-cinquante-huit", "quatre-vingt-douze unités et trois-cent-cinquante-huit millièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 145,365 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["cent-quarante-cinq virgule trois-cent-soixante-cinq", "cent-quarante-cinq unités et trois-cent-soixante-cinq millièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 63,98 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["soixante-trois virgule quatre-vingt-dix-huit", "soixante-trois unités et quatre-vingt-dix-huit centièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 1 060,15 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["mille-soixante virgule quinze", "mille-soixante unités et quinze centièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 28,012 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["vingt-huit virgule zéro douze", "vingt-huit unités et douze millièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 810,09 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["huit-cent-dix virgule zéro neuf", "huit-cent-dix unités et neuf centièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Écris en lettres : 0,007 (dis « virgule » ou lis la partie décimale avec son rang)", "a": ["zéro virgule zéro zéro sept", "zéro unité et sept millièmes", "sept millièmes"], "k": "words", "euro": false, "why": "", "hint": ""}
   ]},
   {"id": "num-b-6", "title": "Qui suis-je ? en lettres", "intro": "Retrouve le nombre, puis écris-le en lettres.", "q": [
    {"t": "choice", "p": "Trente-cinq millions sept-cent-soixante-quinze-mille-huit-cent-quatre-vingt-douze s’écrit :", "o": ["35 765 892", "35 775 882", "35 775 892"], "c": [2], "multi": false, "why": "35 millions, 775 mille, 892."},
    {"t": "choice", "p": "102 458 602 s’écrit :", "o": ["cent-douze millions quatre-cent-cinquante-huit-mille-six-cent-deux", "cent-deux millions quatre-cent-cinquante-huit-mille-six-cent-deux", "cent-deux millions quatre-cent-cinquante-huit-mille-soixante-deux"], "c": [1], "multi": false, "why": "102 millions, 458 mille, 602."},
    {"t": "text", "p": "Mon nombre de milliers est 274. Mon chiffre des centaines est le même que celui des dizaines de mille. Mon chiffre des dizaines est le même que celui des milliers. Écris-moi en lettres.", "a": ["deux-cent-soixante-quatorze-mille-sept-cent-quarante"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Je contiens 87 dizaines et 4 unités. Écris-moi en lettres.", "a": ["huit-cent-soixante-quatorze"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Je contiens 5 unités, 9 unités de mille et 6 dizaines. Écris-moi en lettres.", "a": ["neuf-mille-soixante-cinq"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Je contiens 18 unités, 5 centaines et 3 unités de mille. Écris-moi en lettres.", "a": ["trois-mille-cinq-cent-dix-huit"], "k": "words", "euro": false, "why": "", "hint": ""},
    {"t": "text", "p": "Je contiens 25 centaines de mille, 47 dizaines et 8 unités. Écris-moi en lettres.", "a": ["deux millions cinq-cent-mille-quatre-cent-soixante-dix-huit"], "k": "words", "euro": false, "why": "", "hint": ""}
   ]},
   {"id": "num-b-7", "title": "Chasse aux fautes", "intro": "Chaque nombre est écrit avec des fautes. Choisis la version correcte.", "q": [
    {"t": "choice", "p": "Quelle est la bonne écriture de « trois milles douze unités » ?", "o": ["trois-mille-douze unités", "trois-milles-douze unités", "trois mille douze unités"], "c": [0], "multi": false, "why": "Mille est invariable, et les mots du nombre sont reliés par des tirets (pas avant « unités »)."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « mille deux cents neuf unités et vingt trois centièmes » ?", "o": ["mille-deux-cent-neuf unités et vingt-trois centièmes", "mille-deux-cents-neuf unités et vingt-trois centièmes", "mille deux cent neuf unités et vingt-trois centièmes"], "c": [0], "multi": false, "why": "Cent suivi d’un nombre reste invariable, et des tirets relient tous les mots de chaque nombre."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « deux milles neuf cents seize » ?", "o": ["deux-mille-neuf-cent-seize", "deux-milles-neuf-cent-seize", "deux-mille-neuf-cents-seize"], "c": [0], "multi": false, "why": "Mille ne prend jamais de s, et cent suivi de seize reste invariable."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « neuf milles trois cent deus unités et huit millième » ?", "o": ["neuf-mille-trois-cent-deux unités et huit millièmes", "neuf-milles-trois-cent-deux unités et huit millièmes", "neuf-mille-trois-cent-deux unités et huit millième"], "c": [0], "multi": false, "why": "Mille invariable, « deux » s’écrit avec un x, et huit millièmes prend un s."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « cent quatre-vingt millième » ?", "o": ["cent-quatre-vingts millièmes", "cent-quatre-vingt millièmes", "cent quatre-vingts millièmes"], "c": [0], "multi": false, "why": "Quatre-vingts termine le nombre : il prend un s. Des tirets entre tous les mots, et millièmes au pluriel."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « onse unités et cinquante deux centième » ?", "o": ["onze unités et cinquante-deux centièmes", "onse unités et cinquante-deux centièmes", "onze unités et cinquante-deux centième"], "c": [0], "multi": false, "why": "Onze s’écrit avec un z. Cinquante-deux prend un tiret et centièmes un s."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « quatre-vingt unité et six centièmes » ?", "o": ["quatre-vingts unités et six centièmes", "quatre-vingt unités et six centièmes", "quatre-vingts unité et six centièmes"], "c": [0], "multi": false, "why": "Quatre-vingts prend un s, et 80 unités se met au pluriel."},
    {"t": "choice", "p": "Quelle est la bonne écriture de « deux cents quatre-vingt dix neuf dixième » ?", "o": ["deux-cent-quatre-vingt-dix-neuf dixièmes", "deux-cents-quatre-vingt-dix-neuf dixièmes", "deux cent quatre-vingt-dix-neuf dixièmes"], "c": [0], "multi": false, "why": "Cent suivi d’un nombre est invariable. Des tirets entre tous les mots, et dixièmes prend un s."}
   ]},
   {"id": "num-b-8", "title": "Au quotidien", "intro": "Remplir un chèque, comprendre un prix annoncé à voix haute. Attention aux tirets : un tiret entre tous les mots du nombre, « et » compris, mais pas autour de million et milliard.", "q": [
    {"t": "text", "p": "Tu remplis un chèque pour le loyer : 650 €. Écris le montant en lettres.", "a": ["six-cent-cinquante"], "k": "words", "euro": true, "why": "six-cent-cinquante : « cent » ne prend pas de s quand il est suivi d’un autre nombre.", "hint": ""},
    {"t": "text", "p": "Chèque pour la cantine : 80 €. Écris le montant en lettres.", "a": ["quatre-vingts"], "k": "words", "euro": true, "why": "quatre-vingts prend un s quand il termine le nombre.", "hint": ""},
    {"t": "text", "p": "Chèque pour le garage : 1 200 €. Écris le montant en lettres.", "a": ["mille-deux-cents"], "k": "words", "euro": true, "why": "« mille » ne prend jamais de s ; « deux-cents » en prend un car il termine le nombre.", "hint": ""},
    {"t": "text", "p": "Facture de 271 €. Écris le montant en lettres.", "a": ["deux-cent-soixante-et-onze"], "k": "words", "euro": true, "why": "deux-cent-soixante-et-onze : on écrit « et » pour 21, 31, 41, 51, 61 et 71.", "hint": ""},
    {"t": "text", "p": "Au téléphone, on t’annonce « deux-mille-trois-cent-cinq euros ». Écris le montant en chiffres.", "a": ["2305"], "k": "num", "why": "2 000 + 300 + 5 = 2 305 €. Pas de dizaine : on écrit un 0.", "hint": ""},
    {"t": "text", "p": "La pharmacienne dit : « dix-sept euros quatre-vingt-dix ». Écris le montant en chiffres.", "a": ["17,9"], "k": "num", "why": "17 euros et 90 centimes : 17,90 €.", "hint": ""},
    {"t": "choice", "p": "Quel chèque est bien rempli pour 300 € ?", "o": ["trois-cent euros", "trois-cents euros", "trente-cents euros"], "c": [1], "multi": false, "why": "trois-cents : « cent » prend un s quand il est multiplié et termine le nombre."},
    {"t": "choice", "p": "Quel chèque est bien rempli pour 80 € ?", "o": ["quatre-vingt euros", "quatre-vingts euros", "huitante euros"], "c": [1], "multi": false, "why": "quatre-vingts prend un s quand il termine le nombre. « Huitante » se dit en Suisse, pas en France."},
    {"t": "text", "p": "Une annonce immobilière indique « cent-quatre-vingt-cinq-mille euros ». Écris le prix en chiffres.", "a": ["185000"], "k": "num", "why": "185 milliers : 185 000 €.", "hint": ""},
    {"t": "text", "p": "Amende de stationnement : 135 €. Écris le montant en lettres.", "a": ["cent-trente-cinq"], "k": "words", "euro": true, "why": "On écrit « cent » et non « un cent ».", "hint": ""}
   ]},
   {"id": "num-b-9", "title": "Au travail", "intro": "Factures, devis, prix dictés au téléphone : écrire juste, sans erreur de montant.", "q": [
    {"t": "text", "p": "Tu établis une facture de 3 480 €. Écris le montant en lettres.", "a": ["trois-mille-quatre-cent-quatre-vingts"], "k": "words", "euro": true, "why": "quatre-vingts termine le nombre : il prend un s. « cent » est suivi d’un nombre : pas de s.", "hint": ""},
    {"t": "text", "p": "Le devis s’élève à 2 000 €. Écris le montant en lettres.", "a": ["deux-mille"], "k": "words", "euro": true, "why": "« mille » ne prend jamais de s.", "hint": ""},
    {"t": "text", "p": "Prime de fin d’année : 500 €. Écris le montant en lettres.", "a": ["cinq-cents"], "k": "words", "euro": true, "why": "cinq-cents : « cent » est multiplié et termine le nombre, il prend un s.", "hint": ""},
    {"t": "text", "p": "Un client dicte au téléphone « mille-huit-cent-soixante-quinze euros ». Écris le montant en chiffres.", "a": ["1875"], "k": "num", "why": "1 000 + 800 + 75 = 1 875 €.", "hint": ""},
    {"t": "text", "p": "Le fournisseur annonce « douze-mille-quarante euros ». Écris le montant en chiffres.", "a": ["12040"], "k": "num", "why": "12 milliers et 40 : 12 040 €. Pas de centaine : on écrit un 0.", "hint": ""},
    {"t": "text", "p": "Ta responsable dit « trois-cent-huit euros cinquante ». Écris le montant en chiffres.", "a": ["308,5"], "k": "num", "why": "308 euros et 50 centimes : 308,50 €.", "hint": ""},
    {"t": "choice", "p": "Sur une facture de 1 000 000 €, quelle mention est correcte ?", "o": ["un million d’euros", "un millions d’euros", "un-million d’euros"], "c": [0], "multi": false, "why": "« million » est un nom : il prend un s seulement à partir de deux millions, et on ne met pas de tiret autour."},
    {"t": "choice", "p": "Pour 200 €, quelle écriture est correcte ?", "o": ["deux-cent euros", "deux-cents euros"], "c": [1], "multi": false, "why": "deux-cents : « cent » est multiplié et termine le nombre."},
    {"t": "text", "p": "Salaire brut : 1 980 €. Écris le montant en lettres.", "a": ["mille-neuf-cent-quatre-vingts"], "k": "words", "euro": true, "why": "mille-neuf-cent-quatre-vingts : « cent » est suivi d’un nombre, « quatre-vingts » termine le nombre.", "hint": ""},
    {"t": "text", "p": "Acompte demandé au client : 4 600 €. Écris le montant en lettres.", "a": ["quatre-mille-six-cents"], "k": "words", "euro": true, "why": "« mille » reste invariable ; « six-cents » termine le nombre.", "hint": ""}
   ]}
  ]},
  {"id": "num-c", "letter": "C", "title": "Classer des nombres", "series": [
   {"id": "num-c-1", "title": "Plus petit ou plus grand ?", "intro": "Le côté ouvert du signe regarde le plus grand nombre. Compare d’abord les parties entières, puis les dixièmes, centièmes…", "q": [
    {"t": "sym", "l": "36 542", "r": "36 539", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "74 587", "r": "74 597", "set": ["<", ">"], "a": "<"},
    {"t": "sym", "l": "12,56", "r": "12,506", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "788 898", "r": "788 892", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "456 900", "r": "456 987", "set": ["<", ">"], "a": "<"},
    {"t": "sym", "l": "679 859", "r": "679 895", "set": ["<", ">"], "a": "<"},
    {"t": "sym", "l": "125,38", "r": "112,434", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "14,53", "r": "14,57", "set": ["<", ">"], "a": "<"},
    {"t": "sym", "l": "7,6", "r": "7,61", "set": ["<", ">"], "a": "<"},
    {"t": "sym", "l": "5,8", "r": "5,668", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "0,9", "r": "0,89", "set": ["<", ">"], "a": ">"},
    {"t": "sym", "l": "3,4", "r": "3,399", "set": ["<", ">"], "a": ">"}
   ]},
   {"id": "num-c-2", "title": "Classer – série 1", "intro": "Touche les nombres dans l’ordre demandé.", "q": [
    {"t": "order", "items": ["2,1", "2,213", "6,4", "2,69"], "dir": "asc", "a": ["2,1", "2,213", "2,69", "6,4"]},
    {"t": "order", "items": ["3,3", "8,853", "8,65", "8,9"], "dir": "desc", "a": ["8,9", "8,853", "8,65", "3,3"]},
    {"t": "order", "items": ["6,7", "7,9", "7,44", "7,122"], "dir": "asc", "a": ["6,7", "7,122", "7,44", "7,9"]},
    {"t": "order", "items": ["0,25", "0,9", "0,828", "9,4"], "dir": "desc", "a": ["9,4", "0,9", "0,828", "0,25"]},
    {"t": "order", "items": ["2,13", "2,2", "2,456", "2,6"], "dir": "desc", "a": ["2,6", "2,456", "2,2", "2,13"]},
    {"t": "order", "items": ["2,2", "4,857", "4,93", "4,3"], "dir": "asc", "a": ["2,2", "4,3", "4,857", "4,93"]}
   ]},
   {"id": "num-c-3", "title": "Classer – série 2", "intro": "Touche les nombres dans l’ordre demandé.", "q": [
    {"t": "order", "items": ["1,7", "1,55", "1,683", "6,4"], "dir": "asc", "a": ["1,55", "1,683", "1,7", "6,4"]},
    {"t": "order", "items": ["2,2", "2,88", "2,238", "1,2"], "dir": "desc", "a": ["2,88", "2,238", "2,2", "1,2"]},
    {"t": "order", "items": ["5,8", "5,668", "2,2", "5,26"], "dir": "desc", "a": ["5,8", "5,668", "5,26", "2,2"]},
    {"t": "order", "items": ["7,6", "7,877", "5,8", "7,61"], "dir": "desc", "a": ["7,877", "7,61", "7,6", "5,8"]},
    {"t": "order", "items": ["3,4", "2,5", "3,97", "3,829"], "dir": "desc", "a": ["3,97", "3,829", "3,4", "2,5"]},
    {"t": "order", "items": ["4,82", "4,2", "4,7", "4,328"], "dir": "asc", "a": ["4,2", "4,328", "4,7", "4,82"]}
   ]},
   {"id": "num-c-4", "title": "Classer – série 3", "intro": "Touche les nombres dans l’ordre demandé.", "q": [
    {"t": "order", "items": ["1,89", "9,4", "1,674", "1,6"], "dir": "asc", "a": ["1,6", "1,674", "1,89", "9,4"]},
    {"t": "order", "items": ["4,932", "4,79", "4,9", "9,33"], "dir": "desc", "a": ["9,33", "4,932", "4,9", "4,79"]},
    {"t": "order", "items": ["5,5", "8,9", "8,488", "8,67"], "dir": "desc", "a": ["8,9", "8,67", "8,488", "5,5"]},
    {"t": "order", "items": ["3,4", "3,113", "9", "3,77"], "dir": "asc", "a": ["3,113", "3,4", "3,77", "9"]},
    {"t": "order", "items": ["4,949", "4,23", "4,2", "8,5"], "dir": "asc", "a": ["4,2", "4,23", "4,949", "8,5"]},
    {"t": "order", "items": ["3,36", "3,175", "3,1", "7"], "dir": "desc", "a": ["7", "3,36", "3,175", "3,1"]}
   ]},
   {"id": "num-c-5", "title": "Classer – série 4", "intro": "Touche les nombres dans l’ordre demandé.", "q": [
    {"t": "order", "items": ["2,5", "0", "2,963", "2,63"], "dir": "asc", "a": ["0", "2,5", "2,63", "2,963"]},
    {"t": "order", "items": ["3,420", "3,5", "3,97", "5,3"], "dir": "desc", "a": ["5,3", "3,97", "3,5", "3,420"]},
    {"t": "order", "items": ["9,6", "8,2", "8,56", "8,348"], "dir": "desc", "a": ["9,6", "8,56", "8,348", "8,2"]},
    {"t": "order", "items": ["1,7", "6,6", "6,41", "6,794"], "dir": "desc", "a": ["6,794", "6,6", "6,41", "1,7"]},
    {"t": "order", "items": ["3,324", "6,9", "3,22", "2,1"], "dir": "asc", "a": ["2,1", "3,22", "3,324", "6,9"]},
    {"t": "order", "items": ["1,2", "5,9", "5,28", "5,119"], "dir": "desc", "a": ["5,9", "5,28", "5,119", "1,2"]}
   ]},
   {"id": "num-c-6", "title": "Grandes listes", "intro": "Plus de nombres, des entiers et des décimaux mélangés.", "q": [
    {"t": "order", "items": ["75128", "710258", "75218", "71125", "7812", "72851", "71052,5", "852", "72158", "701258"], "dir": "asc", "a": ["852", "7812", "71052,5", "71125", "72158", "72851", "75128", "75218", "701258", "710258"]},
    {"t": "order", "items": ["525", "0,252", "5,25", "0,522", "5,255", "55,22"], "dir": "asc", "a": ["0,252", "0,522", "5,25", "5,255", "55,22", "525"]},
    {"t": "order", "items": ["40 832", "4 823", "43 082", "348 032", "40 382", "48 023", "43 028", "4 328"], "dir": "desc", "a": ["348 032", "48 023", "43 082", "43 028", "40 832", "40 382", "4 823", "4 328"]},
    {"t": "order", "items": ["3,25", "24,36", "0,29", "0,039", "1", "0,48", "0", "0,007"], "dir": "desc", "a": ["24,36", "3,25", "1", "0,48", "0,29", "0,039", "0,007", "0"]},
    {"t": "choice", "p": "Cette liste est classée par ordre décroissant : 0,838 ; 0,3803 ; 0,38 ; 0,03008 ; 0,083 ; 0,038 ; 0,0308 ; 0,00803. Quel nombre est mal placé ?", "o": ["0,3803", "0,03008", "0,083", "0,0308"], "c": [1], "multi": false, "why": "Bien classée : 0,838 > 0,3803 > 0,38 > 0,083 > 0,038 > 0,0308 > 0,03008 > 0,00803. 0,03008 doit passer après 0,0308."}
   ]},
   {"id": "num-c-7", "title": "Au quotidien", "intro": "Comparer des prix, des distances, des températures : pour choisir sans se tromper.", "q": [
    {"t": "sym", "p": "Deux paquets de café coûtent 4,59 € et 4,6 €. Compare les deux prix.", "l": "4,59", "r": "4,6", "set": ["<", ">"], "a": "<", "why": "Mêmes unités : on compare les dixièmes. 5 < 6, donc 4,59 < 4,60."},
    {"t": "sym", "p": "Deux chambres mesurent 12,5 m² et 12,45 m². Compare les surfaces.", "l": "12,5", "r": "12,45", "set": ["<", ">"], "a": ">", "why": "12,50 et 12,45 : 5 dixièmes contre 4 dixièmes, donc 12,5 > 12,45."},
    {"t": "order", "p": "Range ces prix de pantalons du moins cher au plus cher (en €).", "items": ["29,99", "24,5", "29,9", "35"], "dir": "asc", "a": ["24,5", "29,9", "29,99", "35"], "why": "29,90 € est moins cher que 29,99 € : on compare les centièmes."},
    {"t": "order", "p": "Range ces forfaits de téléphone du plus cher au moins cher (en € par mois).", "items": ["9,99", "15", "5,99", "12,9", "10"], "dir": "desc", "a": ["15", "12,9", "10", "9,99", "5,99"], "why": "On compare d’abord les parties entières : 15, 12, 10, 9, 5."},
    {"t": "choice", "p": "Trois bouteilles de lait coûtent 1,05 € ; 0,98 € et 1,1 €. Laquelle est la moins chère ?", "o": ["1,05 €", "0,98 €", "1,1 €"], "c": [1], "multi": false, "why": "0,98 € est le seul prix sous 1 €."},
    {"t": "choice", "p": "Les températures de la semaine : 18,5 ; 18,15 et 18,05 °C. Quelle est la plus élevée ?", "o": ["18,5 °C", "18,15 °C", "18,05 °C"], "c": [0], "multi": false, "why": "18,50 > 18,15 > 18,05 : on compare les dixièmes, 5 > 1 > 0."},
    {"t": "sym", "p": "Pour aller au travail : 8,9 km par la route A, 8,85 km par la route B. Compare les distances.", "l": "8,9", "r": "8,85", "set": ["<", ">"], "a": ">", "why": "8,90 > 8,85 : la route B est la plus courte."},
    {"t": "order", "p": "Range les tailles de ces enfants du plus petit au plus grand (en m).", "items": ["1,2", "1,05", "1,15", "0,98"], "dir": "asc", "a": ["0,98", "1,05", "1,15", "1,2"], "why": "0,98 m est sous 1 m ; puis 1,05 < 1,15 < 1,20."},
    {"t": "choice", "p": "Deux magasins vendent le même frigo à 349 € et 394 €. Lequel est le moins cher ?", "o": ["349 €", "394 €"], "c": [0], "multi": false, "why": "Mêmes centaines : 4 dizaines contre 9 dizaines. 349 < 394."},
    {"t": "sym", "p": "Il te reste 105,50 € sur ton compte et la facture est de 105,05 €. Compare les deux montants.", "l": "105,5", "r": "105,05", "set": ["<", ">"], "a": ">", "why": "105,50 > 105,05 : tu peux payer, il te restera 0,45 €."}
   ]},
   {"id": "num-c-8", "title": "Au travail", "intro": "Ventes, colis, devis, objectifs : classer pour décider.", "q": [
    {"t": "order", "p": "Classe le chiffre d’affaires des quatre magasins, du plus grand au plus petit (en €).", "items": ["12 450", "12 045", "9 980", "12 504"], "dir": "desc", "a": ["12 504", "12 450", "12 045", "9 980"], "why": "9 980 n’a que 4 chiffres : c’est le plus petit. Pour les autres, on compare les centaines."},
    {"t": "order", "p": "Range ces colis du plus léger au plus lourd (en kg).", "items": ["2,5", "2,05", "2,45", "2,405"], "dir": "asc", "a": ["2,05", "2,405", "2,45", "2,5"], "why": "On écrit autant de décimales partout : 2,050 < 2,405 < 2,450 < 2,500."},
    {"t": "sym", "p": "Le fournisseur A propose 1 250 €, le fournisseur B 1 205 €. Compare les deux devis.", "l": "1 250", "r": "1 205", "set": ["<", ">"], "a": ">", "why": "5 dizaines contre 0 dizaine : 1 250 > 1 205. Le fournisseur B est moins cher."},
    {"t": "choice", "p": "Trois devis : 2 349 € ; 2 394 € et 2 339 €. Lequel coûte le moins ?", "o": ["2 349 €", "2 394 €", "2 339 €"], "c": [2], "multi": false, "why": "Mêmes milliers et centaines : on compare les dizaines, 3 < 4 < 9."},
    {"t": "sym", "p": "L’objectif de ventes est de 15 000 €. L’équipe a vendu pour 14 980 €. Compare les ventes à l’objectif.", "l": "14 980", "r": "15 000", "set": ["<", ">"], "a": "<", "why": "14 980 < 15 000 : l’objectif n’est pas atteint, il manque 20 €."},
    {"t": "order", "p": "Range les heures supplémentaires de l’équipe, de la plus petite à la plus grande (en heures).", "items": ["3,5", "3,25", "4", "3,75"], "dir": "asc", "a": ["3,25", "3,5", "3,75", "4"], "why": "3,25 < 3,50 < 3,75 < 4,00."},
    {"t": "choice", "p": "Quelle remise est la plus forte ?", "o": ["15 %", "12,5 %", "15,5 %"], "c": [2], "multi": false, "why": "15,5 > 15 > 12,5."},
    {"t": "sym", "p": "La machine 1 fabrique une pièce en 2,75 min, la machine 2 en 2,8 min. Compare les deux temps.", "l": "2,75", "r": "2,8", "set": ["<", ">"], "a": "<", "why": "2,75 < 2,80 : la machine 1 est la plus rapide."},
    {"t": "order", "p": "Classe ces commandes de la plus grosse à la plus petite (en €).", "items": ["850,5", "805,5", "850,05", "1 005"], "dir": "desc", "a": ["1 005", "850,5", "850,05", "805,5"], "why": "1 005 a 4 chiffres avant la virgule. Ensuite 850,50 > 850,05 > 805,50."},
    {"t": "choice", "p": "Le budget est de 5 000 €. Quel devis le dépasse ?", "o": ["4 999 €", "5 000 €", "5 010 €"], "c": [2], "multi": false, "why": "5 010 > 5 000. Un devis de 5 000 € est égal au budget : il ne le dépasse pas."}
   ]}
  ]},
  {"id": "num-d", "letter": "D", "title": "Encadrer des nombres", "series": [
   {"id": "num-d-1", "title": "À l’unité près", "intro": "Entier : on enlève 1 et on ajoute 1. Décimal : on garde la partie entière, puis on ajoute 1.", "q": [
    {"t": "brk", "p": "Encadre 246,29 à l’unité près.", "n": "246,29", "lo": "246", "hi": "247", "loS": "246", "hiS": "247"},
    {"t": "brk", "p": "Encadre 340,45 à l’unité près.", "n": "340,45", "lo": "340", "hi": "341", "loS": "340", "hiS": "341"},
    {"t": "brk", "p": "Encadre 78 à l’unité près.", "n": "78", "lo": "77", "hi": "79", "loS": "77", "hiS": "79"},
    {"t": "brk", "p": "Encadre 47,15 à l’unité près.", "n": "47,15", "lo": "47", "hi": "48", "loS": "47", "hiS": "48"},
    {"t": "brk", "p": "Encadre 29 à l’unité près.", "n": "29", "lo": "28", "hi": "30", "loS": "28", "hiS": "30"},
    {"t": "brk", "p": "Encadre 4 991,398 à l’unité près.", "n": "4 991,398", "lo": "4991", "hi": "4992", "loS": "4 991", "hiS": "4 992"},
    {"t": "brk", "p": "Encadre 1001 à l’unité près.", "n": "1001", "lo": "1000", "hi": "1002", "loS": "1 000", "hiS": "1 002"},
    {"t": "brk", "p": "Encadre 2036 à l’unité près.", "n": "2036", "lo": "2035", "hi": "2037", "loS": "2 035", "hiS": "2 037"},
    {"t": "brk", "p": "Encadre 125,3 à l’unité près.", "n": "125,3", "lo": "125", "hi": "126", "loS": "125", "hiS": "126"},
    {"t": "brk", "p": "Encadre 4058,7 à l’unité près.", "n": "4058,7", "lo": "4058", "hi": "4059", "loS": "4 058", "hiS": "4 059"},
    {"t": "brk", "p": "Encadre 815,9 à l’unité près.", "n": "815,9", "lo": "815", "hi": "816", "loS": "815", "hiS": "816"},
    {"t": "brk", "p": "Encadre 75,6 à l’unité près.", "n": "75,6", "lo": "75", "hi": "76", "loS": "75", "hiS": "76"}
   ]},
   {"id": "num-d-2", "title": "Entiers les plus proches", "intro": "Trouve les deux entiers qui entourent le nombre.", "q": [
    {"t": "brk", "p": "Encadre 204,4 à l’unité près.", "n": "204,4", "lo": "204", "hi": "205", "loS": "204", "hiS": "205"},
    {"t": "brk", "p": "Encadre 2006,9 à l’unité près.", "n": "2006,9", "lo": "2006", "hi": "2007", "loS": "2 006", "hiS": "2 007"},
    {"t": "brk", "p": "Encadre 175,8 à l’unité près.", "n": "175,8", "lo": "175", "hi": "176", "loS": "175", "hiS": "176"},
    {"t": "brk", "p": "Encadre 6580 à l’unité près.", "n": "6580", "lo": "6579", "hi": "6581", "loS": "6 579", "hiS": "6 581"},
    {"t": "brk", "p": "Encadre 9005 à l’unité près.", "n": "9005", "lo": "9004", "hi": "9006", "loS": "9 004", "hiS": "9 006"},
    {"t": "brk", "p": "Encadre 7581 à l’unité près.", "n": "7581", "lo": "7580", "hi": "7582", "loS": "7 580", "hiS": "7 582"},
    {"t": "brk", "p": "Encadre 605,1 à l’unité près.", "n": "605,1", "lo": "605", "hi": "606", "loS": "605", "hiS": "606"},
    {"t": "brk", "p": "Encadre 326,2 à l’unité près.", "n": "326,2", "lo": "326", "hi": "327", "loS": "326", "hiS": "327"},
    {"t": "brk", "p": "Encadre 254 à l’unité près.", "n": "254", "lo": "253", "hi": "255", "loS": "253", "hiS": "255"},
    {"t": "brk", "p": "Encadre 357,86 à l’unité près.", "n": "357,86", "lo": "357", "hi": "358", "loS": "357", "hiS": "358"}
   ]},
   {"id": "num-d-3", "title": "Au dixième près", "intro": "On garde un chiffre après la virgule, puis on ajoute 1 à ce chiffre.", "q": [
    {"t": "brk", "p": "Encadre 1 540,451 au dixième près.", "n": "1 540,451", "lo": "1540,4", "hi": "1540,5", "loS": "1 540,4", "hiS": "1 540,5"},
    {"t": "brk", "p": "Encadre 200,467 au dixième près.", "n": "200,467", "lo": "200,4", "hi": "200,5", "loS": "200,4", "hiS": "200,5"},
    {"t": "brk", "p": "Encadre 459,786 au dixième près.", "n": "459,786", "lo": "459,7", "hi": "459,8", "loS": "459,7", "hiS": "459,8"},
    {"t": "brk", "p": "Encadre 48,896 au dixième près.", "n": "48,896", "lo": "48,8", "hi": "48,9", "loS": "48,8", "hiS": "48,9"},
    {"t": "brk", "p": "Encadre 29,732 au dixième près.", "n": "29,732", "lo": "29,7", "hi": "29,8", "loS": "29,7", "hiS": "29,8"},
    {"t": "brk", "p": "Encadre 69,784 au dixième près.", "n": "69,784", "lo": "69,7", "hi": "69,8", "loS": "69,7", "hiS": "69,8"},
    {"t": "brk", "p": "Encadre 1 256,384 au dixième près.", "n": "1 256,384", "lo": "1256,3", "hi": "1256,4", "loS": "1 256,3", "hiS": "1 256,4"},
    {"t": "brk", "p": "Encadre 4 536,4555 au dixième près.", "n": "4 536,4555", "lo": "4536,4", "hi": "4536,5", "loS": "4 536,4", "hiS": "4 536,5"},
    {"t": "brk", "p": "Encadre 235,33333 au dixième près.", "n": "235,33333", "lo": "235,3", "hi": "235,4", "loS": "235,3", "hiS": "235,4"},
    {"t": "brk", "p": "Encadre 789,214 au dixième près.", "n": "789,214", "lo": "789,2", "hi": "789,3", "loS": "789,2", "hiS": "789,3"},
    {"t": "brk", "p": "Encadre 697,25 au dixième près.", "n": "697,25", "lo": "697,2", "hi": "697,3", "loS": "697,2", "hiS": "697,3"}
   ]},
   {"id": "num-d-4", "title": "Au centième près", "intro": "On garde deux chiffres après la virgule, puis on ajoute 1 au deuxième.", "q": [
    {"t": "brk", "p": "Encadre 1 540,451 au centième près.", "n": "1 540,451", "lo": "1540,45", "hi": "1540,46", "loS": "1 540,45", "hiS": "1 540,46"},
    {"t": "brk", "p": "Encadre 200,467 au centième près.", "n": "200,467", "lo": "200,46", "hi": "200,47", "loS": "200,46", "hiS": "200,47"},
    {"t": "brk", "p": "Encadre 459,786 au centième près.", "n": "459,786", "lo": "459,78", "hi": "459,79", "loS": "459,78", "hiS": "459,79"},
    {"t": "brk", "p": "Encadre 48,896 au centième près.", "n": "48,896", "lo": "48,89", "hi": "48,9", "loS": "48,89", "hiS": "48,9"},
    {"t": "brk", "p": "Encadre 29,732 au centième près.", "n": "29,732", "lo": "29,73", "hi": "29,74", "loS": "29,73", "hiS": "29,74"},
    {"t": "brk", "p": "Encadre 69,784 au centième près.", "n": "69,784", "lo": "69,78", "hi": "69,79", "loS": "69,78", "hiS": "69,79"},
    {"t": "brk", "p": "Encadre 1 256,384 au centième près.", "n": "1 256,384", "lo": "1256,38", "hi": "1256,39", "loS": "1 256,38", "hiS": "1 256,39"},
    {"t": "brk", "p": "Encadre 4 536,4555 au centième près.", "n": "4 536,4555", "lo": "4536,45", "hi": "4536,46", "loS": "4 536,45", "hiS": "4 536,46"},
    {"t": "brk", "p": "Encadre 235,33333 au centième près.", "n": "235,33333", "lo": "235,33", "hi": "235,34", "loS": "235,33", "hiS": "235,34"},
    {"t": "brk", "p": "Encadre 789,214 au centième près.", "n": "789,214", "lo": "789,21", "hi": "789,22", "loS": "789,21", "hiS": "789,22"},
    {"t": "brk", "p": "Encadre 697,251 au centième près.", "n": "697,251", "lo": "697,25", "hi": "697,26", "loS": "697,25", "hiS": "697,26"}
   ]},
   {"id": "num-d-5", "title": "À la dizaine près", "intro": "Les deux multiples de 10 qui entourent le nombre.", "q": [
    {"t": "brk", "p": "Encadre 5233 à la dizaine près.", "n": "5233", "lo": "5230", "hi": "5240", "loS": "5 230", "hiS": "5 240"},
    {"t": "brk", "p": "Encadre 2549 à la dizaine près.", "n": "2549", "lo": "2540", "hi": "2550", "loS": "2 540", "hiS": "2 550"},
    {"t": "brk", "p": "Encadre 112,36 à la dizaine près.", "n": "112,36", "lo": "110", "hi": "120", "loS": "110", "hiS": "120"},
    {"t": "brk", "p": "Encadre 4402,29 à la dizaine près.", "n": "4402,29", "lo": "4400", "hi": "4410", "loS": "4 400", "hiS": "4 410"},
    {"t": "brk", "p": "Encadre 109,7 à la dizaine près.", "n": "109,7", "lo": "100", "hi": "110", "loS": "100", "hiS": "110"},
    {"t": "brk", "p": "Encadre 2001,75 à la dizaine près.", "n": "2001,75", "lo": "2000", "hi": "2010", "loS": "2 000", "hiS": "2 010"},
    {"t": "brk", "p": "Encadre 6502,41 à la dizaine près.", "n": "6502,41", "lo": "6500", "hi": "6510", "loS": "6 500", "hiS": "6 510"},
    {"t": "brk", "p": "Encadre 2064 à la dizaine près.", "n": "2064", "lo": "2060", "hi": "2070", "loS": "2 060", "hiS": "2 070"},
    {"t": "brk", "p": "Encadre 3665 à la dizaine près.", "n": "3665", "lo": "3660", "hi": "3670", "loS": "3 660", "hiS": "3 670"},
    {"t": "brk", "p": "Encadre 2037,5 à la dizaine près.", "n": "2037,5", "lo": "2030", "hi": "2040", "loS": "2 030", "hiS": "2 040"},
    {"t": "brk", "p": "Encadre 425,93 à la dizaine près.", "n": "425,93", "lo": "420", "hi": "430", "loS": "420", "hiS": "430"},
    {"t": "brk", "p": "Encadre 4067,8 à la dizaine près.", "n": "4067,8", "lo": "4060", "hi": "4070", "loS": "4 060", "hiS": "4 070"}
   ]},
   {"id": "num-d-6", "title": "Au quotidien", "intro": "Encadrer, c’est savoir entre quels nombres ronds se trouve un prix ou une mesure.", "q": [
    {"t": "brk", "p": "Tes courses coûtent 47,85 €. Encadre ce prix à l’unité près.", "n": "47,85", "lo": "47", "hi": "48", "loS": "47", "hiS": "48", "why": "47,85 € est entre 47 € et 48 €."},
    {"t": "brk", "p": "Ton trajet fait 12,6 km. Encadre cette distance à l’unité près.", "n": "12,6", "lo": "12", "hi": "13", "loS": "12", "hiS": "13", "why": "On garde la partie entière, 12, puis on ajoute 1 : 13."},
    {"t": "brk", "p": "La facture d’eau est de 63,47 €. Encadre ce montant au dixième près.", "n": "63,47", "lo": "63,4", "hi": "63,5", "loS": "63,4", "hiS": "63,5", "why": "On garde un chiffre après la virgule, 63,4, puis on ajoute 1 dixième : 63,5."},
    {"t": "brk", "p": "Tu as mesuré 1,684 m de tissu. Encadre cette longueur au centième près.", "n": "1,684", "lo": "1,68", "hi": "1,69", "loS": "1,68", "hiS": "1,69", "why": "On garde deux chiffres après la virgule, 1,68, puis on ajoute 1 centième : 1,69."},
    {"t": "brk", "p": "Ton loyer est de 735 €. Encadre-le à la dizaine près.", "n": "735", "lo": "730", "hi": "740", "loS": "730", "hiS": "740", "why": "Les deux multiples de 10 qui entourent 735 sont 730 et 740."},
    {"t": "brk", "p": "Un billet de train coûte 28,90 €. Encadre ce prix à la dizaine près.", "n": "28,9", "lo": "20", "hi": "30", "loS": "20", "hiS": "30", "why": "28,90 € est entre 20 € et 30 €."},
    {"t": "brk", "p": "Ton enfant pèse 23,4 kg. Encadre ce poids à l’unité près.", "n": "23,4", "lo": "23", "hi": "24", "loS": "23", "hiS": "24", "why": "23,4 kg est entre 23 kg et 24 kg."},
    {"t": "brk", "p": "Le thermomètre indique 37,8 °C. Encadre cette température à l’unité près.", "n": "37,8", "lo": "37", "hi": "38", "loS": "37", "hiS": "38", "why": "37,8 °C est entre 37 °C et 38 °C."},
    {"t": "brk", "p": "Un plein coûte 81,26 €. Encadre ce prix au dixième près.", "n": "81,26", "lo": "81,2", "hi": "81,3", "loS": "81,2", "hiS": "81,3", "why": "81,26 est entre 81,2 et 81,3."},
    {"t": "brk", "p": "Une télévision coûte 449 €. Encadre ce prix à la dizaine près.", "n": "449", "lo": "440", "hi": "450", "loS": "440", "hiS": "450", "why": "449 est entre 440 et 450."}
   ]},
   {"id": "num-d-7", "title": "Au travail", "intro": "Poids, salaires, mesures, chiffre d’affaires : encadrer pour estimer vite.", "q": [
    {"t": "brk", "p": "Une commande pèse 152,37 kg. Encadre ce poids à l’unité près.", "n": "152,37", "lo": "152", "hi": "153", "loS": "152", "hiS": "153", "why": "152,37 kg est entre 152 kg et 153 kg."},
    {"t": "brk", "p": "Le salaire horaire est de 11,88 €. Encadre-le au dixième près.", "n": "11,88", "lo": "11,8", "hi": "11,9", "loS": "11,8", "hiS": "11,9", "why": "On garde 11,8, puis on ajoute 1 dixième : 11,9."},
    {"t": "brk", "p": "Une vis coûte 0,137 €. Encadre ce prix au centième près.", "n": "0,137", "lo": "0,13", "hi": "0,14", "loS": "0,13", "hiS": "0,14", "why": "On garde 0,13, puis on ajoute 1 centième : 0,14."},
    {"t": "brk", "p": "Une salle de réunion mesure 48,6 m². Encadre cette surface à la dizaine près.", "n": "48,6", "lo": "40", "hi": "50", "loS": "40", "hiS": "50", "why": "48,6 m² est entre 40 m² et 50 m²."},
    {"t": "brk", "p": "Le chiffre d’affaires du jour est de 2 873 €. Encadre-le à la dizaine près.", "n": "2873", "lo": "2870", "hi": "2880", "loS": "2 870", "hiS": "2 880", "why": "2 873 est entre 2 870 et 2 880."},
    {"t": "brk", "p": "Un livreur a parcouru 186,4 km. Encadre cette distance à l’unité près.", "n": "186,4", "lo": "186", "hi": "187", "loS": "186", "hiS": "187", "why": "186,4 km est entre 186 km et 187 km."},
    {"t": "brk", "p": "Le taux de TVA réduit est de 5,5 %. Encadre-le à l’unité près.", "n": "5,5", "lo": "5", "hi": "6", "loS": "5", "hiS": "6", "why": "5,5 est entre 5 et 6."},
    {"t": "brk", "p": "Une pièce usinée mesure 12,348 mm. Encadre cette mesure au centième près.", "n": "12,348", "lo": "12,34", "hi": "12,35", "loS": "12,34", "hiS": "12,35", "why": "On garde 12,34, puis on ajoute 1 centième : 12,35."},
    {"t": "brk", "p": "L’équipe a travaillé 35,75 heures cette semaine. Encadre au dixième près.", "n": "35,75", "lo": "35,7", "hi": "35,8", "loS": "35,7", "hiS": "35,8", "why": "35,75 est entre 35,7 et 35,8."},
    {"t": "brk", "p": "Une facture s’élève à 1 247 €. Encadre-la à la dizaine près.", "n": "1247", "lo": "1240", "hi": "1250", "loS": "1 240", "hiS": "1 250", "why": "1 247 est entre 1 240 et 1 250."}
   ]}
  ]},
  {"id": "num-e", "letter": "E", "title": "Arrondir un nombre", "series": [
   {"id": "num-e-1", "title": "À l’unité", "intro": "Si le chiffre des dixièmes est 5 ou plus, on ajoute 1 à l’unité.", "q": [
    {"t": "text", "p": "Arrondis 346,85 à l’unité.", "a": ["347"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 347.", "hint": ""},
    {"t": "text", "p": "Arrondis 338,69 à l’unité.", "a": ["339"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 339.", "hint": ""},
    {"t": "text", "p": "Arrondis 1203,5 à l’unité.", "a": ["1 204"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 1 204.", "hint": ""},
    {"t": "text", "p": "Arrondis 456,48 à l’unité.", "a": ["456"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 456.", "hint": ""},
    {"t": "text", "p": "Arrondis 1400,7 à l’unité.", "a": ["1 401"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 1 401.", "hint": ""},
    {"t": "text", "p": "Arrondis 4990,398 à l’unité.", "a": ["4 990"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 4 990.", "hint": ""},
    {"t": "text", "p": "Arrondis 20,654 à l’unité.", "a": ["21"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 21.", "hint": ""},
    {"t": "text", "p": "Arrondis 60,529 à l’unité.", "a": ["61"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 61.", "hint": ""},
    {"t": "text", "p": "Arrondis 70,634 à l’unité.", "a": ["71"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 71.", "hint": ""},
    {"t": "text", "p": "Arrondis 90,328 à l’unité.", "a": ["90"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 90.", "hint": ""},
    {"t": "text", "p": "Arrondis 80,952 à l’unité.", "a": ["81"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 81.", "hint": ""},
    {"t": "text", "p": "Arrondis 10,768 à l’unité.", "a": ["11"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 11.", "hint": ""}
   ]},
   {"id": "num-e-2", "title": "Au dixième", "intro": "Regarde le chiffre des centièmes.", "q": [
    {"t": "text", "p": "Arrondis 0,83 au dixième.", "a": ["0,8"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 0,8.", "hint": ""},
    {"t": "text", "p": "Arrondis 15,869 au dixième.", "a": ["15,9"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 15,9.", "hint": ""},
    {"t": "text", "p": "Arrondis 3,66 au dixième.", "a": ["3,7"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 3,7.", "hint": ""},
    {"t": "text", "p": "Arrondis 50,78 au dixième.", "a": ["50,8"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 50,8.", "hint": ""},
    {"t": "text", "p": "Arrondis 8,21 au dixième.", "a": ["8,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 8,2.", "hint": ""},
    {"t": "text", "p": "Arrondis 106,95 au dixième.", "a": ["107,0"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 107,0.", "hint": ""},
    {"t": "text", "p": "Arrondis 78,219 au dixième.", "a": ["78,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 78,2.", "hint": ""},
    {"t": "text", "p": "Arrondis 9,524 au dixième.", "a": ["9,5"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 9,5.", "hint": ""},
    {"t": "text", "p": "Arrondis 2,184 au dixième.", "a": ["2,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 2,2.", "hint": ""},
    {"t": "text", "p": "Arrondis 63,746 au dixième.", "a": ["63,7"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 63,7.", "hint": ""},
    {"t": "text", "p": "Arrondis 8,377 au dixième.", "a": ["8,4"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 8,4.", "hint": ""},
    {"t": "text", "p": "Arrondis 8,264 au dixième.", "a": ["8,3"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 8,3.", "hint": ""},
    {"t": "text", "p": "Arrondis 46,649 au dixième.", "a": ["46,6"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 46,6.", "hint": ""},
    {"t": "text", "p": "Arrondis 8,175 au dixième.", "a": ["8,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 8,2.", "hint": ""}
   ]},
   {"id": "num-e-3", "title": "Au dixième – suite", "intro": "Même règle, d’autres nombres.", "q": [
    {"t": "text", "p": "Arrondis 9,885 au dixième.", "a": ["9,9"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 9,9.", "hint": ""},
    {"t": "text", "p": "Arrondis 45,666 au dixième.", "a": ["45,7"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 45,7.", "hint": ""},
    {"t": "text", "p": "Arrondis 9,328 au dixième.", "a": ["9,3"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 9,3.", "hint": ""},
    {"t": "text", "p": "Arrondis 7,129 au dixième.", "a": ["7,1"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 7,1.", "hint": ""},
    {"t": "text", "p": "Arrondis 49,892 au dixième.", "a": ["49,9"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 49,9.", "hint": ""},
    {"t": "text", "p": "Arrondis 5,317 au dixième.", "a": ["5,3"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 5,3.", "hint": ""},
    {"t": "text", "p": "Arrondis 7,578 au dixième.", "a": ["7,6"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 7,6.", "hint": ""},
    {"t": "text", "p": "Arrondis 43,973 au dixième.", "a": ["44,0"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 44,0.", "hint": ""},
    {"t": "text", "p": "Arrondis 7,857 au dixième.", "a": ["7,9"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 7,9.", "hint": ""},
    {"t": "text", "p": "Arrondis 7,491 au dixième.", "a": ["7,5"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 7,5.", "hint": ""},
    {"t": "text", "p": "Arrondis 38,154 au dixième.", "a": ["38,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 38,2.", "hint": ""},
    {"t": "text", "p": "Arrondis 26,548 au dixième.", "a": ["26,5"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 26,5.", "hint": ""},
    {"t": "text", "p": "Arrondis 8,183 au dixième.", "a": ["8,2"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 8,2.", "hint": ""}
   ]},
   {"id": "num-e-4", "title": "Au centième : les montants", "intro": "Deux chiffres après la virgule. Regarde le chiffre des millièmes.", "q": [
    {"t": "text", "p": "Arrondis 5426,394 € au centième.", "a": ["5 426,39"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 5 426,39.", "hint": ""},
    {"t": "text", "p": "Arrondis 421,253 € au centième.", "a": ["421,25"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 421,25.", "hint": ""},
    {"t": "text", "p": "Arrondis 655,957 € au centième.", "a": ["655,96"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 655,96.", "hint": ""},
    {"t": "text", "p": "Arrondis 2034,7183 € au centième.", "a": ["2 034,72"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 2 034,72.", "hint": ""},
    {"t": "text", "p": "Arrondis 15,9965 € au centième.", "a": ["16,00"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 16,00.", "hint": ""},
    {"t": "text", "p": "Arrondis 218,4617 € au centième.", "a": ["218,46"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 218,46.", "hint": ""}
   ]}
  ]},
  {"id": "num-g", "letter": "G", "title": "L’addition", "series": [
   {"id": "num-g-1", "title": "Additions de deux nombres", "intro": "Aligne les unités, additionne colonne par colonne en notant les retenues.", "q": [
    {"t": "text", "p": "Calcule : 27 + 33", "a": ["60"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 47 + 50", "a": ["97"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 62 + 46", "a": ["108"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 78 + 68", "a": ["146"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 89 + 94", "a": ["183"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 83 + 49", "a": ["132"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 75 + 95", "a": ["170"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 115 + 88", "a": ["203"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 357 + 119", "a": ["476"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 888 + 652", "a": ["1 540"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 1 003 + 343", "a": ["1 346"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 7 464 + 8 521", "a": ["15 985"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 434 864 + 6 734 357", "a": ["11 169 221"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""}
   ]},
   {"id": "num-g-2", "title": "Trois nombres ou plus", "intro": "Même méthode, avec plusieurs lignes.", "q": [
    {"t": "text", "p": "Calcule : 523 + 47 + 256", "a": ["826"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 123 + 8 + 49", "a": ["180"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 424 + 373 + 654", "a": ["1 451"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 59 + 78 + 264 + 1 003", "a": ["1 404"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 236 + 895 + 4 566 + 7 896", "a": ["13 593"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 968 + 854 + 788 + 569 + 895 + 123", "a": ["4 197"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""}
   ]},
   {"id": "num-g-3", "title": "Additions de décimaux", "intro": "Aligne les virgules.", "q": [
    {"t": "text", "p": "Calcule : 3,7 + 4,3", "a": ["8"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 48,6 + 78,9", "a": ["127,5"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 2,035 + 13,23", "a": ["15,265"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 5,55957 + 123,029", "a": ["128,58857"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 89,2 + 65 + 786,23 + 4,021", "a": ["944,451"], "k": "num", "why": "Pose l’opération en alignant les virgules ou les unités.", "hint": ""},
    {"t": "text", "p": "Calcule : 56,7 + 39,8", "a": ["96,5"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2,546 + 529", "a": ["531,546"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 601 + 254,3", "a": ["855,3"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 256,03 + 25,45", "a": ["281,48"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1 245,3 + 2 549,1", "a": ["3 794,4"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-g-4", "title": "Décimaux : suite", "intro": "Complète avec des zéros si besoin pour aligner.", "q": [
    {"t": "text", "p": "Calcule : 65,22 + 384,78", "a": ["450"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 75,4 + 0,2 + 178", "a": ["253,6"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 578 + 39,25 + 7", "a": ["624,25"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 17 + 0,356 + 497,6", "a": ["514,956"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 6,37 + 28 + 0,9", "a": ["35,27"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 0,37 + 12 + 5,473", "a": ["17,843"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 543,85 + 699 + 25,45", "a": ["1 268,3"], "k": "num", "why": "", "hint": ""}
   ]}
  ]},
  {"id": "num-h", "letter": "H", "title": "La soustraction", "series": [
   {"id": "num-h-1", "title": "Soustractions d’entiers", "intro": "Le plus grand nombre est en haut. Si le chiffre du bas est plus grand, on emprunte.", "q": [
    {"t": "text", "p": "Calcule : 9 – 3", "a": ["6"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 5 – 2", "a": ["3"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 8 – 1", "a": ["7"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 – 4", "a": ["3"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 18 – 9", "a": ["9"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 58 – 4", "a": ["54"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 71 – 7", "a": ["64"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 47 – 9", "a": ["38"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 78 – 24", "a": ["54"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 42 – 33", "a": ["9"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 81 – 27", "a": ["54"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 153 – 85", "a": ["68"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 278 – 126", "a": ["152"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1 598 – 789", "a": ["809"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 48 280 – 31 845", "a": ["16 435"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-h-2", "title": "Soustractions de décimaux", "intro": "Aligne les virgules. Complète avec des zéros.", "q": [
    {"t": "text", "p": "Calcule : 78 – 13,4", "a": ["64,6"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 22,22 – 13,45", "a": ["8,77"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 29,3 – 7,059", "a": ["22,241"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 19,09 – 0,896", "a": ["18,194"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 789,453 – 540,89", "a": ["248,563"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 26,5 – 4,59", "a": ["21,91"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 265 – 42,34", "a": ["222,66"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 548,26 – 259", "a": ["289,26"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 45,38 – 9,7", "a": ["35,68"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 700 – 0,68", "a": ["699,32"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-h-3", "title": "Supplément : décimaux", "intro": "Calcule chaque différence.", "q": [
    {"t": "text", "p": "Calcule : 145,8 – 87,63", "a": ["58,17"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 609,4 – 578,82", "a": ["30,58"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 122,7 – 108,24", "a": ["14,46"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 428,2 – 95,77", "a": ["332,43"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 407,9 – 121,95", "a": ["285,95"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 785,1 – 397,89", "a": ["387,21"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 328,3 – 270,84", "a": ["57,46"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 620,5 – 412,97", "a": ["207,53"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 35 – 8,91", "a": ["26,09"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 12,52 – 7,37", "a": ["5,15"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 40 – 15,25", "a": ["24,75"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 100 – 28,48", "a": ["71,52"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 225 – 113,95", "a": ["111,05"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-h-4", "title": "Supplément : suite", "intro": "Encore des différences à calculer.", "q": [
    {"t": "text", "p": "Calcule : 17 – 0,83", "a": ["16,17"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 4 – 0,75", "a": ["3,25"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 50 – 0,68", "a": ["49,32"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 32 – 0,89", "a": ["31,11"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 25 – 0,71", "a": ["24,29"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 223,5 – 68,12", "a": ["155,38"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 709,4 – 428,32", "a": ["281,08"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 184,8 – 154,25", "a": ["30,55"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 412,5 – 17,74", "a": ["394,76"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 433,33 – 133,48", "a": ["299,85"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 722,6 – 341,14", "a": ["381,46"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 307,1 – 250,52", "a": ["56,58"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 630,9 – 212,77", "a": ["418,13"], "k": "num", "why": "", "hint": ""}
   ]}
  ]},
  {"id": "num-i", "letter": "I", "title": "La multiplication", "series": [
   {"id": "num-i-1", "title": "Les tables", "intro": "Réponds de tête.", "q": [
    {"t": "text", "p": "Calcule : 3 × 4", "a": ["12"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 × 6", "a": ["24"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 3 × 6", "a": ["18"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 5 × 9", "a": ["45"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 8 × 4", "a": ["32"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 8 × 9", "a": ["72"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 × 5", "a": ["20"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 9 × 2", "a": ["18"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 7 × 5", "a": ["35"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 7 × 7", "a": ["49"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 2 × 2", "a": ["4"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 × 7", "a": ["28"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 2 × 3", "a": ["6"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 × 2", "a": ["8"], "k": "num", "why": "Les tables de multiplication se retiennent par cœur.", "hint": ""}
   ]},
   {"id": "num-i-2", "title": "Multiplications posées – série 1", "intro": "Pose l’opération, décale chaque ligne d’un rang.", "q": [
    {"t": "text", "p": "Calcule : 17 × 2", "a": ["34"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 694 × 7", "a": ["4 858"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 54 × 18", "a": ["972"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 14 × 39", "a": ["546"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 43 × 73", "a": ["3 139"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2 153 × 32", "a": ["68 896"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1 056 × 13", "a": ["13 728"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2 973 × 57", "a": ["169 461"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 9 610 × 71", "a": ["682 310"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 539 × 73", "a": ["39 347"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 8 691 × 35", "a": ["304 185"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 391 × 92", "a": ["679 972"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-i-3", "title": "Multiplications posées – série 2", "intro": "Même méthode, nombres plus grands.", "q": [
    {"t": "text", "p": "Calcule : 8 006 × 19", "a": ["152 114"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 935 × 66", "a": ["61 710"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 78 × 128", "a": ["9 984"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 5 508 × 509", "a": ["2 803 572"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 706 × 273", "a": ["192 738"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2 025 × 483", "a": ["978 075"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1 009 × 633", "a": ["638 697"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 8 909 × 35", "a": ["311 815"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 8 367 × 501", "a": ["4 191 867"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2 003 × 70", "a": ["140 210"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 9 530 × 33", "a": ["314 490"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 3 655 × 245", "a": ["895 475"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-i-4", "title": "Multiplications de décimaux", "intro": "Compte les décimales des deux facteurs.", "q": [
    {"t": "text", "p": "Calcule : 452 × 0,5", "a": ["226"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 736 × 7,3", "a": ["5 372,8"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 4,9 × 7,7", "a": ["37,73"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 94,2 × 0,74", "a": ["69,708"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 5,48 × 3,9", "a": ["21,372"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 6,02 × 5,7", "a": ["34,314"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 6,84 × 0,78", "a": ["5,3352"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 9,6 × 5,6", "a": ["53,76"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 2,9 × 6,3", "a": ["18,27"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 4,75 × 2,7", "a": ["12,825"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""}
   ]},
   {"id": "num-i-5", "title": "Décimaux : suite", "intro": "Pense à supprimer les zéros inutiles.", "q": [
    {"t": "text", "p": "Calcule : 6,8 × 6,4", "a": ["43,52"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 9,02 × 4,08", "a": ["36,8016"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 6,38 × 5,08", "a": ["32,4104"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 9,78 × 3,9", "a": ["38,142"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 6,72 × 0,85", "a": ["5,712"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 9,15 × 8,9", "a": ["81,435"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 7,75 × 0,81", "a": ["6,2775"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 3,51 × 48", "a": ["168,48"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""},
    {"t": "text", "p": "Calcule : 7,05 × 4,6", "a": ["32,43"], "k": "num", "why": "Multiplie sans les virgules, puis place la virgule : autant de décimales que dans les deux facteurs réunis.", "hint": ""}
   ]},
   {"id": "num-i-6", "title": "Par 10, 100, 1 000…", "intro": "Décale la virgule vers la droite.", "q": [
    {"t": "text", "p": "Calcule : 58 × 10", "a": ["580"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 52,3 × 100", "a": ["5 230"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 4 501 × 1 000", "a": ["4 501 000"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 7,83 × 100", "a": ["783"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 36,75 × 100", "a": ["3 675"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,012 × 100", "a": ["1,2"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 100 × 5,03", "a": ["503"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 6,004 × 1 000", "a": ["6 004"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 73 × 100", "a": ["7 300"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 68,01 × 10", "a": ["680,1"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 6 941 × 10", "a": ["69 410"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 78 × 1 000", "a": ["78 000"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 30 × 10 000", "a": ["300 000"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""}
   ]},
   {"id": "num-i-7", "title": "Par 10, 100, 1 000 : suite", "intro": "Complète par des zéros si besoin.", "q": [
    {"t": "text", "p": "Calcule : 69 × 100 000", "a": ["6 900 000"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 10 × 0,001", "a": ["0,01"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 879,6 × 100", "a": ["87 960"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 10 × 0,01", "a": ["0,1"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 10 × 0,221", "a": ["2,21"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 4,65 × 10", "a": ["46,5"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 3,654 × 100", "a": ["365,4"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 2,7315 × 1 000", "a": ["2 731,5"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,735 × 100", "a": ["73,5"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,2725 × 1 000", "a": ["272,5"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 25,734 × 10", "a": ["257,34"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,9 × 100", "a": ["90"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,5 × 1 000", "a": ["500"], "k": "num", "why": "Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la droite.", "hint": ""}
   ]}
  ]},
  {"id": "num-j", "letter": "J", "title": "La division", "series": [
   {"id": "num-j-1", "title": "Divisions exactes", "intro": "Combien de fois le diviseur tient-il dans le dividende ?", "q": [
    {"t": "text", "p": "Calcule : 699 : 3", "a": ["233"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 792 : 9", "a": ["88"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 8 950 : 25", "a": ["358"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 824 : 4", "a": ["206"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 194 : 11", "a": ["654"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 4 485 : 69", "a": ["65"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-j-2", "title": "Quotient et reste", "intro": "Une division peut avoir un reste.", "q": [
    {"t": "multi", "p": "Division euclidienne : 257 : 8. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "32"}, {"l": "reste", "a": "1"}], "layout": "row", "show": "quotient 32, reste 1", "why": "257 = 8 × 32 + 1.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 245 : 18. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "13"}, {"l": "reste", "a": "11"}], "layout": "row", "show": "quotient 13, reste 11", "why": "245 = 18 × 13 + 11.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 580 : 36. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "16"}, {"l": "reste", "a": "4"}], "layout": "row", "show": "quotient 16, reste 4", "why": "580 = 36 × 16 + 4.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 1 443 : 15. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "96"}, {"l": "reste", "a": "3"}], "layout": "row", "show": "quotient 96, reste 3", "why": "1443 = 15 × 96 + 3.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 5 698 : 26. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "219"}, {"l": "reste", "a": "4"}], "layout": "row", "show": "quotient 219, reste 4", "why": "5698 = 26 × 219 + 4.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 317 : 12. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "26"}, {"l": "reste", "a": "5"}], "layout": "row", "show": "quotient 26, reste 5", "why": "317 = 12 × 26 + 5.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 1 000 : 7. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "142"}, {"l": "reste", "a": "6"}], "layout": "row", "show": "quotient 142, reste 6", "why": "1000 = 7 × 142 + 6.", "z": false},
    {"t": "multi", "p": "Division euclidienne : 95 : 25. Donne le quotient entier et le reste.", "f": [{"l": "quotient", "a": "3"}, {"l": "reste", "a": "20"}], "layout": "row", "show": "quotient 3, reste 20", "why": "95 = 25 × 3 + 20.", "z": false}
   ]},
   {"id": "num-j-3", "title": "Quotient à deux décimales – entiers", "intro": "Continue la division en abaissant des zéros. Arrondis au centième.", "q": [
    {"t": "text", "p": "Calcule : 41 205 : 21  (arrondi au centième)", "a": ["1 962,14"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 87 544 : 35  (arrondi au centième)", "a": ["2 501,26"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 65 999 : 54  (arrondi au centième)", "a": ["1 222,2"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 55 844 : 62  (arrondi au centième)", "a": ["900,71"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 40 120 : 29  (arrondi au centième)", "a": ["1 383,45"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 55 876 : 37  (arrondi au centième)", "a": ["1 510,16"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 50 058 : 46  (arrondi au centième)", "a": ["1 088,22"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 985 : 83  (arrondi au centième)", "a": ["11,87"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 785 : 93  (arrondi au centième)", "a": ["83,71"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 085 : 75  (arrondi au centième)", "a": ["94,47"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 9 927 : 39  (arrondi au centième)", "a": ["254,54"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 85 996 : 51  (arrondi au centième)", "a": ["1 686,2"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 582 : 23  (arrondi au centième)", "a": ["25,3"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-j-4", "title": "Diviseur décimal", "intro": "Multiplie le dividende et le diviseur par 10 ou 100 pour rendre le diviseur entier.", "q": [
    {"t": "text", "p": "Calcule : 122,5 : 4,1  (arrondi au centième)", "a": ["29,88"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1,26 : 0,65  (arrondi au centième)", "a": ["1,94"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 14,5 : 5,6  (arrondi au centième)", "a": ["2,59"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 68,52 : 1,1  (arrondi au centième)", "a": ["62,29"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 556,8 : 4,1  (arrondi au centième)", "a": ["135,8"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 36,25 : 1,13  (arrondi au centième)", "a": ["32,08"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 965 : 3,7  (arrondi au centième)", "a": ["260,81"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 9 : 4,52  (arrondi au centième)", "a": ["1,99"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 10,08 : 0,25  (arrondi au centième)", "a": ["40,32"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 46,56 : 1,2  (arrondi au centième)", "a": ["38,8"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 66,09 : 1,01  (arrondi au centième)", "a": ["65,44"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1,1 : 0,23  (arrondi au centième)", "a": ["4,78"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 10,04 : 6,7  (arrondi au centième)", "a": ["1,5"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 93,2 : 10,5  (arrondi au centième)", "a": ["8,88"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-j-5", "title": "Divisions mélangées", "intro": "Dividende ou diviseur décimal. Arrondis au centième.", "q": [
    {"t": "text", "p": "Calcule : 1,45 : 1,3  (arrondi au centième)", "a": ["1,12"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 3,25 : 81  (arrondi au centième)", "a": ["0,04"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 2,5 : 5,3  (arrondi au centième)", "a": ["0,47"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 862,9 : 0,32  (arrondi au centième)", "a": ["2 696,56"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 0,43 : 12  (arrondi au centième)", "a": ["0,04"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7 307 : 5,8  (arrondi au centième)", "a": ["1 259,83"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 23,01 : 51  (arrondi au centième)", "a": ["0,45"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 12,03 : 45,1  (arrondi au centième)", "a": ["0,27"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 7,8 : 101  (arrondi au centième)", "a": ["0,08"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 256,04 : 1,02  (arrondi au centième)", "a": ["251,02"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 3,005 : 15,3  (arrondi au centième)", "a": ["0,2"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 14,001 : 1,01  (arrondi au centième)", "a": ["13,86"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1,3 : 1,7  (arrondi au centième)", "a": ["0,76"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 1,7 : 3,1  (arrondi au centième)", "a": ["0,55"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 5,3 : 0,79  (arrondi au centième)", "a": ["6,71"], "k": "num", "why": "", "hint": ""},
    {"t": "text", "p": "Calcule : 230,5 : 0,37  (arrondi au centième)", "a": ["622,97"], "k": "num", "why": "", "hint": ""}
   ]},
   {"id": "num-j-6", "title": "Par 10, 100, 1 000", "intro": "Décale la virgule vers la gauche.", "q": [
    {"t": "text", "p": "Calcule : 352 : 10", "a": ["35,2"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 163 : 100", "a": ["1,63"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 86 : 1 000", "a": ["0,086"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 4,5 : 10", "a": ["0,45"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 72,8 : 100", "a": ["0,728"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 5 : 1 000", "a": ["0,005"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 1 250 : 10", "a": ["125"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 0,9 : 10", "a": ["0,09"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 36 : 100", "a": ["0,36"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""},
    {"t": "text", "p": "Calcule : 640 : 1 000", "a": ["0,64"], "k": "num", "why": "Diviser par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la gauche.", "hint": ""}
   ]}
  ]},
  {"id": "num-k", "letter": "K", "title": "Priorité des calculs", "series": [
   {"id": "num-k-1", "title": "Sans parenthèses", "intro": "Multiplications et divisions d’abord.", "q": [
    {"t": "text", "p": "A = 7 + 4 × 8", "a": ["39"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "B = 3 × 11 – 7 × 4", "a": ["5"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "C = 37 – 6 × 5", "a": ["7"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "D = 9 – 4 : 4", "a": ["8"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "E = 32 : 4 – 2 + 7 × 3", "a": ["27"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "F = 9 × 4 : 2 – 5 × 2", "a": ["8"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "x = 132 – 11 × 10 + 4 × 2,5", "a": ["32"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "y = 12,5 – 2 – 5,1 + 15 – 1,2", "a": ["19,2"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "z = 120 – 4 × 5 – 7 × 8 + 54 : 9", "a": ["50"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "t = 22 + 3 × 1,5 – 1,5", "a": ["25"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "B = 23 – 4 × 5", "a": ["3"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""}
   ]},
   {"id": "num-k-2", "title": "Avec parenthèses", "intro": "Les parenthèses sont prioritaires.", "q": [
    {"t": "text", "p": "M = (6 + 2) × 7", "a": ["56"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "N = 17 × (15 – 11)", "a": ["68"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "O = (3,5 + 6,5) × (14 – 9,5)", "a": ["45"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "P = (18 – 11) × (5 + 9)", "a": ["98"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "A = 6 × (3 + 7)", "a": ["60"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "C = (3 + 5) × (9 – 7)", "a": ["16"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "D = (13 – 7) : 2", "a": ["3"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "E = 5 – (4 – (2 + 1))", "a": ["4"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""},
    {"t": "text", "p": "F = (3 + 5 × 7) : 2 + 1", "a": ["20"], "k": "num", "why": "Les multiplications et divisions d’abord, puis les additions et soustractions, de gauche à droite. Les parenthèses passent en premier.", "hint": ""}
   ]},
   {"id": "num-k-3", "title": "Expressions à rallonge", "intro": "Arrondis au centième quand la division ne tombe pas juste.", "q": [
    {"t": "text", "p": "A = 12 – (6 : 5)", "a": ["10,8"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "B = (12 – 6) : 5", "a": ["1,2"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "C = (12 – 6) – (2 : 3)  (arrondi au centième)", "a": ["5,33"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "D = 12 – (6 : 2 : 3)", "a": ["11"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "E = (5 × 4) – 3", "a": ["17"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "F = 5 × (4 – 3)", "a": ["5"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "G = (5 × 4) – (3 × 6)", "a": ["2"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "H = 5 × (4 – 3) × 6", "a": ["30"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "I = 6 : (4 × 2) : 7  (arrondi au centième)", "a": ["0,11"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "J = (6 : 4) × (2 : 7)  (arrondi au centième)", "a": ["0,43"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""}
   ]},
   {"id": "num-k-4", "title": "Expressions à rallonge : suite", "intro": "Même règle.", "q": [
    {"t": "text", "p": "K = 14,5 × (2 : 3,5)  (arrondi au centième)", "a": ["8,29"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "L = (14,5 × 2) : 3,5  (arrondi au centième)", "a": ["8,29"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "M = 6 : (4 × (2 : 7))", "a": ["5,25"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "N = ((14,5 × 2) : 3,5) × 2  (arrondi au centième)", "a": ["16,57"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "O = (12 : 4) : 2", "a": ["1,5"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "P = 12 : (4 : 2)", "a": ["6"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "Q = 12 : (4 : (2 × 4))", "a": ["24"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "R = 24 : (6 : 2)", "a": ["8"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "S = (24 : 6) : 2", "a": ["2"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""},
    {"t": "text", "p": "T = (24 : 2) : (18 : 3)", "a": ["2"], "k": "num", "why": "Calcule d’abord les parenthèses, de l’intérieur vers l’extérieur.", "hint": ""}
   ]},
   {"id": "num-k-5", "title": "Placer les parenthèses", "intro": "Trouve où placer les parenthèses pour que l’égalité soit vraie.", "q": [
    {"t": "choice", "p": "On veut : 7 × 7 – 7 : 7 = 48. Quelle écriture avec parenthèses est exacte ?", "o": ["(7 × 7 – 7) : 7", "(7 × 7) – (7 : 7)", "7 × (7 – 7 : 7)", "7 × (7 – 7) : 7"], "c": [1], "multi": false, "why": "(7 × 7) – (7 : 7) = 48. Les autres propositions donnent un autre résultat."},
    {"t": "choice", "p": "On veut : 8 – 5 + 2 × 3 = 9. Quelle écriture avec parenthèses est exacte ?", "o": ["8 – (5 + 2) × 3", "(8 – 5 + 2) × 3", "8 – (5 + 2 × 3)", "8 – 5 + (2 × 3)"], "c": [3], "multi": false, "why": "8 – 5 + (2 × 3) = 9. Les autres propositions donnent un autre résultat."},
    {"t": "choice", "p": "On veut : 4 + 2 × 3 – 1 = 9. Quelle écriture avec parenthèses est exacte ?", "o": ["(4 + 2) × 3 – 1", "4 + 2 × (3 – 1)", "4 + (2 × 3) – 1"], "c": [2], "multi": false, "why": "4 + (2 × 3) – 1 = 9. Les autres propositions donnent un autre résultat."},
    {"t": "choice", "p": "On veut : 44 – 4 × 5 – 2 = 22. Quelle écriture avec parenthèses est exacte ?", "o": ["44 – (4 × 5) – 2", "(44 – 4) × 5 – 2", "44 – 4 × (5 – 2)", "44 – (4 × 5 – 2)"], "c": [0], "multi": false, "why": "44 – (4 × 5) – 2 = 22. Les autres propositions donnent un autre résultat."},
    {"t": "choice", "p": "On veut : 20 : 4 + 7 × 2 = 19. Quelle écriture avec parenthèses est exacte ?", "o": ["20 : (4 + 7) × 2", "(20 : 4) + (7 × 2)", "(20 : 4 + 7) × 2", "20 : (4 + 7 × 2)"], "c": [1], "multi": false, "why": "(20 : 4) + (7 × 2) = 19. Les autres propositions donnent un autre résultat."},
    {"t": "choice", "p": "On veut : 12 + 6 : 3 – 7 × 2 = 0. Quelle écriture avec parenthèses est exacte ?", "o": ["12 + (6 : 3 – 7) × 2", "(12 + 6 : 3 – 7) × 2", "12 + (6 : 3) – (7 × 2)", "(12 + 6) : 3 – 7 × 2"], "c": [2], "multi": false, "why": "12 + (6 : 3) – (7 × 2) = 0. Les autres propositions donnent un autre résultat."}
   ]},
   {"id": "num-k-6", "title": "De la phrase au calcul", "intro": "Traduis puis calcule.", "q": [
    {"t": "text", "p": "Calcule : le double de la somme de six et trois.", "a": ["18"], "k": "num", "why": "Traduis la phrase en calcul avec des parenthèses, puis calcule.", "hint": ""},
    {"t": "text", "p": "Calcule : le produit de la somme de cinq et quatre par la somme de huit et sept.", "a": ["135"], "k": "num", "why": "Traduis la phrase en calcul avec des parenthèses, puis calcule.", "hint": ""},
    {"t": "text", "p": "Calcule : le triple de la différence entre vingt et cinq.", "a": ["45"], "k": "num", "why": "Traduis la phrase en calcul avec des parenthèses, puis calcule.", "hint": ""},
    {"t": "text", "p": "Calcule : la différence entre le double de neuf et la somme de sept et deux.", "a": ["9"], "k": "num", "why": "Traduis la phrase en calcul avec des parenthèses, puis calcule.", "hint": ""}
   ]}
  ]},
  {"id": "num-m", "letter": "M", "title": "Problèmes arithmétiques", "series": [
   {"id": "num-m-1", "title": "Quelle opération ?", "intro": "Les mots du problème indiquent l’opération.", "q": [
    {"t": "choice", "p": "On ajoute, on met ensemble, on réunit. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [0], "multi": false, "why": "Ces mots annoncent une addition."},
    {"t": "choice", "p": "On enlève, on dépense, on perd. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [1], "multi": false, "why": "Ces mots annoncent une soustraction."},
    {"t": "choice", "p": "On répète le même nombre plusieurs fois. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [2], "multi": false, "why": "Ces mots annoncent une multiplication."},
    {"t": "choice", "p": "On partage en parts égales. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [3], "multi": false, "why": "Ces mots annoncent une division."},
    {"t": "choice", "p": "On cherche le total. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [0], "multi": false, "why": "Ces mots annoncent une addition."},
    {"t": "choice", "p": "On distribue la même quantité à chacun. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [3], "multi": false, "why": "Ces mots annoncent une division."},
    {"t": "choice", "p": "On retranche, on ôte. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [1], "multi": false, "why": "Ces mots annoncent une soustraction."},
    {"t": "choice", "p": "On augmente un nombre un certain nombre de fois. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [2], "multi": false, "why": "Ces mots annoncent une multiplication."},
    {"t": "choice", "p": "On fait la somme. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [0], "multi": false, "why": "Ces mots annoncent une addition."},
    {"t": "choice", "p": "On coupe en morceaux égaux. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [3], "multi": false, "why": "Ces mots annoncent une division."},
    {"t": "choice", "p": "On diminue un nombre. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [1], "multi": false, "why": "Ces mots annoncent une soustraction."},
    {"t": "choice", "p": "On cherche la valeur d’une part. Quelle opération faut-il faire ?", "o": ["Une addition", "Une soustraction", "Une multiplication", "Une division"], "c": [3], "multi": false, "why": "Ces mots annoncent une division."}
   ]},
   {"id": "num-m-2", "title": "Problèmes à une opération", "intro": "Lis bien, choisis l’opération, puis calcule.", "q": [
    {"t": "text", "p": "Un groupe de 45 adultes paie au total 315 € pour entrer au musée. Quel est le prix d’une place ?", "a": ["7"], "k": "num", "why": "315 : 45 = 7 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Les 18 matchs de championnat d’un club ont réuni 421 200 spectateurs au total. Combien de spectateurs en moyenne par match ?", "a": ["23 400"], "k": "num", "why": "421 200 : 18 = 23 400.", "hint": "", "u": "spectateurs"},
    {"t": "text", "p": "Combien de cassettes vidéo de 25 mm de large peut-on placer sur une étagère de 1 300 mm ?", "a": ["52"], "k": "num", "why": "1 300 : 25 = 52.", "hint": "", "u": "cassettes"},
    {"t": "multi", "p": "257 personnes sont assises sur des bancs de 8 places. Tous les bancs sauf un sont pleins. Combien de bancs pleins, et combien de personnes sur le dernier banc ?", "f": [{"l": "bancs pleins", "a": "32"}, {"l": "personne sur le dernier banc", "a": "1"}], "layout": "row", "show": "32 bancs pleins ; 1 personne sur le dernier banc", "why": "257 = 8 × 32 + 1.", "z": false}
   ]},
   {"id": "num-m-3", "title": "Problèmes à plusieurs étapes", "intro": "Il faut parfois plusieurs calculs.", "q": [
    {"t": "text", "p": "Pour transporter 245 supporters, un club dispose de minibus de 18 places, remplis au maximum. Combien de personnes dans le minibus qui n’est pas plein ?", "a": ["11"], "k": "num", "why": "245 : 18 = 13 minibus pleins. 13 × 18 = 234. 245 – 234 = 11.", "hint": "", "u": "supporters"},
    {"t": "text", "p": "Trois frères se partagent 250 kg de riz. Le plus jeune en aura 4 kg de plus que les autres. Combien en aura chacun des deux aînés ?", "a": ["82"], "k": "num", "why": "250 – 4 = 246, puis 246 : 3 = 82.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Un fleuriste achète des roses par bottes de 25. Il lui faut 95 roses. Combien de bottes doit-il acheter ?", "a": ["4"], "k": "num", "why": "95 : 25 = 3,8. On ne peut pas acheter 0,8 botte : il faut arrondir au nombre supérieur, 4.", "hint": "", "u": "bottes"},
    {"t": "text", "p": "Un livre de 150 feuilles a une épaisseur de 1,9 cm. La couverture (dessus et dessous) mesure 0,1 cm chacune. Quelle est l’épaisseur d’une feuille ? (arrondi au millième)", "a": ["0,011"], "k": "num", "why": "1,9 – 2 × 0,1 = 1,7 cm, puis 1,7 : 150 ≈ 0,011.", "hint": "", "u": "cm"}
   ]},
   {"id": "num-m-4", "title": "Problèmes – série 2", "intro": "Plusieurs étapes, des montants en euros.", "q": [
    {"t": "text", "p": "317 passagers sont au départ d’un train. Arrêt 1 : 85 descendent, 68 montent. Arrêt 2 : 43 descendent, 27 montent. Arrêt 3 : 12 descendent, 36 montent. Combien de passagers ont été transportés au total ?", "a": ["448"], "k": "num", "why": "Départ + tous ceux qui montent : 317 + 68 + 27 + 36.", "hint": "", "u": "passagers"},
    {"t": "text", "p": "Même train. Combien de personnes descendent au terminus (4e arrêt) ?", "a": ["308"], "k": "num", "why": "Tout le monde descend : on calcule le nombre de personnes restantes à chaque arrêt.", "hint": "", "u": "personnes"},
    {"t": "text", "p": "Un camion mesure 10,50 m. Avec une remorque de 7,80 m, l’ensemble mesure 2,70 m de plus qu’un autocar. Quelle est la longueur de l’autocar ?", "a": ["15,6"], "k": "num", "why": "10,50 + 7,80 = 18,30 m. 18,30 – 2,70 = 15,60 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Une cantine demande 3,27 € par repas et par élève. 328 élèves, 36 semaines, 4 repas par semaine. Quelle est la recette annuelle ?", "a": ["154 448,64"], "k": "num", "why": "3,27 × 328 × 4 × 36.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une salle compte 580 places. Tarif plein : 7,35 €. Tarif réduit : 3,20 €. La salle est pleine, 152 spectateurs ont le tarif réduit. Quelle est la recette ?", "a": ["3 632,2"], "k": "num", "why": "428 × 7,35 + 152 × 3,20.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un ordinateur coûte 759 €. Livraison et mise en service : 45 €. On paie 300 € comptant, le solde en 4 versements égaux. Quel est le montant d’un versement ?", "a": ["126"], "k": "num", "why": "(759 + 45 – 300) : 4 = 126.", "hint": "", "u": "€"},
    {"t": "text", "p": "15 € demandés à chacun des 78 élèves, 115 € offerts par l’établissement. Frais : car 266 €, 40 entrées à 5 €, 32 entrées à 2,50 €, 78 repas à 3 €. On garde 41 € en caisse. Quelle somme rendre à chaque élève ? (arrondi au centième)", "a": ["5,95"], "k": "num", "why": "Budget 1 285 €, frais 780 €, reste 505 €, moins 41 € : 464 €, puis 464 : 78.", "hint": "", "u": "€"}
   ]}
  ]}
  ],
  "tests": [
   {"id": "num-1", "title": "Test 1 – Nombres et arrondis", "desc": "Comparer, écrire en chiffres et en lettres, classer, encadrer, arrondir.", "sections": [
    {"id": "t1", "title": "Comparer", "module": "num-c", "q": [
     {"t": "sym", "l": "36 542", "r": "36 539", "set": ["<", ">"], "a": ">"},
     {"t": "sym", "l": "74 587", "r": "74 597", "set": ["<", ">"], "a": "<"},
     {"t": "sym", "l": "12,56", "r": "12,506", "set": ["<", ">"], "a": ">"},
     {"t": "sym", "l": "788 898", "r": "788 892", "set": ["<", ">"], "a": ">"},
     {"t": "sym", "l": "456 900", "r": "456 987", "set": ["<", ">"], "a": "<"},
     {"t": "sym", "l": "679 859", "r": "679 895", "set": ["<", ">"], "a": "<"}
    ]},
    {"id": "t2", "title": "Écrire en chiffres", "module": "num-b", "q": [
     {"t": "text", "p": "Écris en chiffres : trois-cent-cinquante-quatre", "a": ["354"], "k": "num", "why": "trois-cent-cinquante-quatre s’écrit 354.", "hint": ""},
     {"t": "text", "p": "Écris en chiffres : six-mille", "a": ["6000"], "k": "num", "why": "six-mille s’écrit 6 000.", "hint": ""},
     {"t": "text", "p": "Écris en chiffres : mille-sept-cents", "a": ["1700"], "k": "num", "why": "mille-sept-cents s’écrit 1 700.", "hint": ""},
     {"t": "text", "p": "Écris en chiffres : huit-mille-quatorze", "a": ["8014"], "k": "num", "why": "huit-mille-quatorze s’écrit 8 014.", "hint": ""},
     {"t": "text", "p": "Écris en chiffres : cinq-cent-soixante-dix-mille-neuf-cents", "a": ["570900"], "k": "num", "why": "cinq-cent-soixante-dix-mille-neuf-cents s’écrit 570 900.", "hint": ""}
    ]},
    {"id": "t3", "title": "Écrire en lettres", "module": "num-b", "q": [
     {"t": "text", "p": "Écris en lettres : 1 259", "a": ["mille-deux-cent-cinquante-neuf"], "k": "words", "euro": false, "why": "", "hint": ""},
     {"t": "text", "p": "Écris en lettres : 145,365", "a": ["cent-quarante-cinq virgule trois-cent-soixante-cinq", "cent-quarante-cinq unités et trois-cent-soixante-cinq millièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
     {"t": "text", "p": "Écris en lettres : 175 043", "a": ["cent-soixante-quinze-mille-quarante-trois"], "k": "words", "euro": false, "why": "", "hint": ""},
     {"t": "text", "p": "Écris en lettres : 1 060,15", "a": ["mille-soixante virgule quinze", "mille-soixante unités et quinze centièmes"], "k": "words", "euro": false, "why": "", "hint": ""},
     {"t": "text", "p": "Écris en lettres : 63,98", "a": ["soixante-trois virgule quatre-vingt-dix-huit", "soixante-trois unités et quatre-vingt-dix-huit centièmes"], "k": "words", "euro": false, "why": "", "hint": ""}
    ]},
    {"id": "t4", "title": "Classer", "module": "num-c", "q": [
     {"t": "order", "items": ["3,4", "2,9", "7,6", "9,45", "6,12"], "dir": "asc", "a": ["2,9", "3,4", "6,12", "7,6", "9,45"]},
     {"t": "order", "items": ["14 580", "1 080,45", "259", "4 502,4", "1 080,429"], "dir": "desc", "a": ["14 580", "4 502,4", "1 080,45", "1 080,429", "259"]}
    ]},
    {"id": "t5", "title": "Encadrer", "module": "num-d", "q": [
     {"t": "brk", "p": "Encadre 89,245 à l’unité près.", "n": "89,245", "lo": "89", "hi": "90", "loS": "89", "hiS": "90"},
     {"t": "brk", "p": "Encadre 12,936 au dixième près.", "n": "12,936", "lo": "12,9", "hi": "13", "loS": "12,9", "hiS": "13"},
     {"t": "brk", "p": "Encadre 8,253 au centième près.", "n": "8,253", "lo": "8,25", "hi": "8,26", "loS": "8,25", "hiS": "8,26"}
    ]},
    {"id": "t6", "title": "Arrondir", "module": "num-e", "q": [
     {"t": "text", "p": "Arrondis 346,85 à l’unité.", "a": ["347"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 347.", "hint": ""},
     {"t": "text", "p": "Arrondis 338,69 à l’unité.", "a": ["339"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 339.", "hint": ""},
     {"t": "text", "p": "Arrondis 0,83 au dixième.", "a": ["0,8"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 0,8.", "hint": ""},
     {"t": "text", "p": "Arrondis 15,869 au dixième.", "a": ["15,9"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 15,9.", "hint": ""},
     {"t": "text", "p": "Arrondis 5426,394 € au centième.", "a": ["5 426,39"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 5 426,39.", "hint": ""},
     {"t": "text", "p": "Arrondis 421,253 € au centième.", "a": ["421,25"], "k": "num", "why": "On regarde le chiffre juste après le rang demandé : s’il est 5 ou plus, on ajoute 1. Résultat : 421,25.", "hint": ""}
    ]}
   ]},
   {"id": "num-2", "title": "Test 2 – Opérations", "desc": "Soustractions, divisions, additions, multiplications et parenthèses.", "sections": [
    {"id": "u1", "title": "Calculs", "module": "num-j", "q": [
     {"t": "text", "p": "Calcule : 4 660,56 – 1 039,2", "a": ["3 621,36"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 862,9 – 329,15", "a": ["533,75"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 684,2 : 22  (arrondi au centième)", "a": ["31,1"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 730,7 : 5,8  (arrondi au centième)", "a": ["125,98"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 231,43 + 1 225", "a": ["1 456,43"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 9 104,5 + 56", "a": ["9 160,5"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 36,25 × 1,13", "a": ["40,9625"], "k": "num", "why": "", "hint": ""},
     {"t": "text", "p": "Calcule : 7 028 × 101", "a": ["709 828"], "k": "num", "why": "", "hint": ""}
    ]},
    {"id": "u2", "title": "Parenthèses", "module": "num-k", "q": [
     {"t": "choice", "p": "On veut : 25 × 3 + 9 : 3 = 78. Quelle écriture avec parenthèses est exacte ?", "o": ["25 × (3 + 9 : 3)", "25 × (3 + 9) : 3", "(25 × 3) + (9 : 3)", "(25 × 3 + 9) : 3"], "c": [2], "multi": false, "why": "(25 × 3) + (9 : 3) = 78. Les autres propositions donnent un autre résultat."},
     {"t": "choice", "p": "On veut : 29 – 16 + 3 × 12 = 49. Quelle écriture avec parenthèses est exacte ?", "o": ["(29 – 16 + 3) × 12", "29 – (16 + 3) × 12", "29 – (16 + 3 × 12)", "29 – 16 + (3 × 12)"], "c": [3], "multi": false, "why": "29 – 16 + (3 × 12) = 49. Les autres propositions donnent un autre résultat."}
    ]}
   ]},
   {"id": "num-3", "title": "Test 3 – Problèmes", "desc": "Quatre problèmes de la vie courante : quelle opération, puis le calcul.", "sections": [
    {"id": "p1", "title": "Problèmes", "module": "num-m", "q": [
     {"t": "text", "p": "M. Duval achète 4 croissants à 0,85 € pièce, 2 baguettes à 1 € pièce et un pain tranché à 2,65 €. Il donne un billet de 20 €. Combien lui rend-on ?", "a": ["11,95"], "k": "num", "why": "", "hint": "", "u": "€"},
     {"t": "text", "p": "Un téléviseur coûte 899 € en magasin. Mme Martin paie à crédit sur 14 mois, avec des mensualités de 78 €. Combien lui coûte le crédit ?", "a": ["193"], "k": "num", "why": "", "hint": "", "u": "€"},
     {"t": "text", "p": "M. Louvier achète en solde 2 pantalons à 33 € (au lieu de 49,90 €), 4 chemises à 21 € (au lieu de 34,90 €) et une veste à 60 € (au lieu de 99 €). Combien a-t-il économisé ?", "a": ["128,4"], "k": "num", "why": "", "hint": "", "u": "€"},
     {"t": "text", "p": "Mme Noëlle grave sur DVD 42 films de 1 Go. Un DVD fait 4 Go. De combien de DVD a-t-elle besoin au minimum ?", "a": ["11"], "k": "num", "why": "42 : 4 = 10,5. On ne peut pas utiliser un demi-DVD : 11.", "hint": "", "u": "DVD"}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-num", "title": "Évaluation – Numération et calcul", "desc": "Situations de la vie courante et du travail : écrire, comparer, arrondir, calculer, résoudre.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "num-m", "q": [
     {"t": "choice", "p": "Sur un chèque de 1 280 €, quelle écriture en lettres est correcte ?", "o": ["mille-deux-cent-quatre-vingts euros", "mille-deux-cents-quatre-vingt euros", "mille-deux-cent-quatre-vingt euros"], "c": [0], "multi": false, "why": "Cent suivi d’un autre nombre ne prend pas de s. Quatre-vingts prend un s quand rien ne le suit."},
     {"t": "text", "p": "Au supermarché, ton panier contient : 3,45 € + 12,90 € + 0,85 € + 7,30 €. Combien dois-tu payer ?", "a": ["24,5"], "k": "num", "why": "3,45 + 12,90 + 0,85 + 7,30 = 24,50 €. Aligne bien les virgules.", "hint": "", "u": "€"},
     {"t": "text", "p": "Tu paies ces 24,50 € avec un billet de 50 €. Combien te rend-on ?", "a": ["25,5"], "k": "num", "why": "50 − 24,50 = 25,50 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Un forfait de téléphone coûte 19,99 € par mois. Combien coûte-t-il pour un an ?", "a": ["239,88"], "k": "num", "why": "19,99 × 12 = 239,88 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Quatre amis partagent une addition de 86 € à parts égales. Combien paie chacun ?", "a": ["21,5"], "k": "num", "why": "86 : 4 = 21,50 €.", "hint": "", "u": "€"},
     {"t": "choice", "p": "Trois loyers sont proposés : 645,50 € ; 654,05 € ; 645,05 €. Lequel est le moins cher ?", "o": ["645,50 €", "654,05 €", "645,05 €"], "c": [2], "multi": false, "why": "Mêmes centaines et dizaines pour 645,50 et 645,05 ; on compare les dixièmes : 0 < 5, donc 645,05 € est le moins cher."},
     {"t": "text", "p": "Arrondis à l’euro près un plein d’essence de 67,48 €.", "a": ["67"], "k": "num", "why": "Le chiffre des dixièmes est 4 : on garde 67 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Tu achètes un magazine à 4 € et 3 cahiers à 5 €. Le calcul s’écrit 4 + 3 × 5. Combien paies-tu ?", "a": ["19"], "k": "num", "why": "On fait d’abord la multiplication : 3 × 5 = 15, puis 4 + 15 = 19 €.", "hint": "", "u": "€"}
    ]},
    {"id": "t", "title": "Au travail", "module": "num-m", "q": [
     {"t": "text", "p": "Un magasin a 1 250 articles en stock. Il en vend 387, puis reçoit une livraison de 540 articles. Combien d’articles y a-t-il en stock ?", "a": ["1403"], "k": "num", "why": "1 250 − 387 = 863, puis 863 + 540 = 1 403 articles.", "hint": "", "u": "articles"},
     {"t": "text", "p": "Un salarié est payé 11,88 € de l’heure. Combien gagne-t-il pour 35 heures ?", "a": ["415,8"], "k": "num", "why": "11,88 × 35 = 415,80 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Une palette contient 48 cartons de 24 bouteilles. Combien de bouteilles en tout ?", "a": ["1152"], "k": "num", "why": "48 × 24 = 1 152 bouteilles.", "hint": "", "u": "bouteilles"},
     {"t": "text", "p": "Il faut ranger 250 classeurs dans des boîtes de 12. Combien de boîtes faut-il au minimum ?", "a": ["21"], "k": "num", "why": "250 : 12 ≈ 20,8. Avec 20 boîtes, il resterait 10 classeurs : il faut une boîte de plus, donc 21.", "hint": "", "u": "boîtes"},
     {"t": "text", "p": "Chiffre d’affaires de la semaine : lundi 1 235 €, mardi 987 €, mercredi 1 410 €. Quel est le total ?", "a": ["3632"], "k": "num", "why": "1 235 + 987 + 1 410 = 3 632 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Une facture de 3 600 € est payée en 8 mensualités égales. Quel est le montant d’une mensualité ?", "a": ["450"], "k": "num", "why": "3 600 : 8 = 450 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Au téléphone, un client te dicte un montant : « douze-mille-quatre-cent-cinq euros ». Écris-le en chiffres.", "a": ["12405"], "k": "num", "why": "12 405 € : pas de centaines, on écrit un 0 à leur place.", "hint": "", "u": "€"},
     {"t": "choice", "p": "Pour vérifier le calcul 978 + 568 + 134, quel est le bon ordre de grandeur ?", "o": ["environ 1 700", "environ 17 000", "environ 170"], "c": [0], "multi": false, "why": "1 000 + 600 + 100 = 1 700. Le résultat exact est 1 680."}
    ]}
   ]}
  ]
 },
 {"id": "prop", "title": "Proportionnalité", "letter": "P", "desc": "Reconnaître un tableau proportionnel, trouver le coefficient et la valeur manquante.", "modules": [
  {"id": "prop-a", "letter": "A", "title": "La proportionnalité", "series": [
   {"id": "prop-a-1", "title": "Reconnaître la proportionnalité", "intro": "Un tableau est proportionnel si la ligne 2 s’obtient en multipliant la ligne 1 par un même nombre.", "q": [
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [0], "multi": false, "why": "Le rapport est toujours le même : 9,954.", "tbl": {"h": ["Longueur (m)", "5", "2", "10", "12"], "r": [["Prix (€)", "49,77", "19,908", "99,54", "119,448"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "Les rapports ligne 2 : ligne 1 ne sont pas tous égaux : ce n’est pas proportionnel.", "tbl": {"h": ["Âge (ans)", "2", "5", "10", "15"], "r": [["Taille (cm)", "92", "105", "125", "162"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "Les rapports ligne 2 : ligne 1 ne sont pas tous égaux : ce n’est pas proportionnel.", "tbl": {"h": ["Vitesse (km/h)", "40", "60", "80"], "r": [["Distance d’arrêt (m)", "20", "36", "57,5"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [0], "multi": false, "why": "Le rapport est toujours le même : 1,5.", "tbl": {"h": ["Ligne 1", "3", "12", "15,2", "24", "50"], "r": [["Ligne 2", "4,5", "18", "22,8", "36", "75"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "Les rapports ligne 2 : ligne 1 ne sont pas tous égaux : ce n’est pas proportionnel.", "tbl": {"h": ["Ligne 1", "16", "4,2", "5,8", "20", "50"], "r": [["Ligne 2", "6,4", "1,68", "2,1", "0,8", "20"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [0], "multi": false, "why": "Le rapport est toujours le même : 4,5.", "tbl": {"h": ["Ligne 1", "238", "1025", "3042", "5000", "12000"], "r": [["Ligne 2", "1071", "4 612,5", "13689", "22500", "54000"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [0], "multi": false, "why": "Le rapport est toujours le même : 4.", "tbl": {"h": ["Côté du carré (cm)", "1", "2", "3", "5", "6,5"], "r": [["Périmètre (cm)", "4", "8", "12", "20", "26"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [0], "multi": false, "why": "Le rapport est toujours le même : 12.", "tbl": {"h": ["Nombre de colis", "3", "6", "2", "4"], "r": [["Montant (€)", "36", "72", "24", "48"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "Les rapports ligne 2 : ligne 1 ne sont pas tous égaux : ce n’est pas proportionnel.", "tbl": {"h": ["Âge de Léa (ans)", "4", "8", "12"], "r": [["Poids (kg)", "16", "25", "40"]]}},
    {"t": "choice", "p": "Ce tableau est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "Les rapports ligne 2 : ligne 1 ne sont pas tous égaux : ce n’est pas proportionnel.", "tbl": {"h": ["Nombre de CD", "1", "2", "5", "10"], "r": [["Prix (€)", "12", "20", "50", "100"]]}}
   ]},
   {"id": "prop-a-2", "title": "Le coefficient", "intro": "Coefficient = nombre de la ligne 2 : nombre de la ligne 1.", "q": [
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["1,5"], "k": "num", "why": "4,5 : 3 = 1,5.", "hint": "", "tbl": {"h": ["Ligne 1", "3", "12", "24"], "r": [["Ligne 2", "4,5", "18", "36"]]}},
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["4,5"], "k": "num", "why": "1071 : 238 = 4,5.", "hint": "", "tbl": {"h": ["Ligne 1", "238", "1025"], "r": [["Ligne 2", "1071", "4 612,5"]]}},
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["12,5"], "k": "num", "why": "100 : 8 = 12,5.", "hint": "", "tbl": {"h": ["Ligne 1", "8", "4", "20"], "r": [["Ligne 2", "100", "50", "250"]]}},
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["27"], "k": "num", "why": "13,5 : 0,5 = 27.", "hint": "", "tbl": {"h": ["Ligne 1", "0,5", "1", "1,5"], "r": [["Ligne 2", "13,5", "27", "40,5"]]}},
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["9,954"], "k": "num", "why": "49,77 : 5 = 9,954.", "hint": "", "tbl": {"h": ["Ligne 1", "5", "10"], "r": [["Ligne 2", "49,77", "99,54"]]}},
    {"t": "text", "p": "Quel est le coefficient de proportionnalité (de la ligne 1 vers la ligne 2) ?", "a": ["0,035"], "k": "num", "why": "0,7 : 20 = 0,035.", "hint": "", "tbl": {"h": ["Ligne 1", "20", "30"], "r": [["Ligne 2", "0,7", "1,05"]]}}
   ]},
   {"id": "prop-a-3", "title": "La valeur manquante", "intro": "Produit en croix : on multiplie en diagonale et on divise par le dernier nombre.", "q": [
    {"t": "text", "p": "Des cerises coûtent 4,25 € les 2 kg. Combien coûtent 2,3 kg ? (arrondi au centième)", "a": ["4,89"], "k": "num", "why": "2,3 × 4,25 : 2 = 4,89.", "hint": "", "u": "€"},
    {"t": "text", "p": "Combien coûtent 5,3 kg de ces cerises ? (arrondi au centième)", "a": ["11,26"], "k": "num", "why": "5,3 × 4,25 : 2 = 11,26.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un train roule 250 km en 3 heures. Quelle distance parcourt-il en 4 heures ? (arrondi au centième)", "a": ["333,33"], "k": "num", "why": "4 × 250 : 3 = 333,33.", "hint": "", "u": "km"},
    {"t": "text", "p": "Même train : quelle distance en 6,5 heures ? (arrondi au centième)", "a": ["541,67"], "k": "num", "why": "6,5 × 250 : 3 = 541,67.", "hint": "", "u": "km"},
    {"t": "text", "p": "100 kg de pommes produisent 65 litres de cidre. Combien de litres avec 1 500 kg ?", "a": ["975"], "k": "num", "why": "1500 × 65 : 100 = 975.", "hint": "", "u": "L"},
    {"t": "text", "p": "100 kg de pommes produisent 65 litres de cidre. Combien de kg de pommes pour 2 600 litres ?", "a": ["4 000"], "k": "num", "why": "2600 × 100 : 65 = 4 000.", "hint": "", "u": "kg"},
    {"t": "text", "p": "16 € valent 2 128 ¥. Combien de yens pour 250 € ?", "a": ["33 250"], "k": "num", "why": "250 × 2128 : 16 = 33 250.", "hint": "", "u": "¥"},
    {"t": "text", "p": "Un paquet de 20 feuilles coûte 0,70 €. Combien coûte un paquet de 30 feuilles ?", "a": ["1,05"], "k": "num", "why": "30 × 0,70 : 20 = 1,05.", "hint": "", "u": "€"},
    {"t": "text", "p": "Pour 20 volumes de mortier, il faut 4 volumes de ciment. Combien de volumes de ciment pour 25 volumes de mortier ?", "a": ["5"], "k": "num", "why": "25 × 4 : 20 = 5.", "hint": "", "u": "volumes"},
    {"t": "text", "p": "Pour une recette : 325 g de farine pour 60 cl de lait. On a mis 500 g de farine. Combien de lait ? (arrondi au centième)", "a": ["92,31"], "k": "num", "why": "500 × 60 : 325 = 92,31.", "hint": "", "u": "cl"},
    {"t": "text", "p": "Une dinde de 1,5 kg cuit 150 minutes. Combien de minutes pour une dinde de 1,75 kg ?", "a": ["175"], "k": "num", "why": "1,75 × 150 : 1,5 = 175.", "hint": "", "u": "min"},
    {"t": "text", "p": "Une moto parcourt 153 km en 102 minutes. Quelle distance en 275 minutes ?", "a": ["412,5"], "k": "num", "why": "275 × 153 : 102 = 412,5.", "hint": "", "u": "km"}
   ]},
   {"id": "prop-a-4", "title": "Tableaux à compléter", "intro": "Utilise le coefficient pour compléter chaque case.", "q": [
    {"t": "multi", "p": "Tableau de proportionnalité. Complète les cases « ? ».", "f": [{"l": "pour 160", "a": "2 000"}, {"l": "pour 20", "a": "250"}, {"l": "pour 2", "a": "25"}], "layout": "row", "show": "2 000 pour 160 ; 250 pour 20 ; 25 pour 2", "why": "Coefficient : 12,5. On multiplie chaque nombre de la ligne 1 par 12,5.", "z": false, "tbl": {"h": ["Consommation (L)", "8", "160", "4", "20", "2"], "r": [["Distance (km)", "100", "?", "50", "?", "?"]]}},
    {"t": "multi", "p": "Complète les cases « ? ».", "f": [{"l": "pour 0,5", "a": "13,5"}, {"l": "pour 3", "a": "81"}, {"l": "pour 4", "a": "108"}], "layout": "row", "show": "13,5 pour 0,5 ; 81 pour 3 ; 108 pour 4", "why": "Coefficient : 27. On multiplie chaque nombre de la ligne 1 par 27.", "z": false, "tbl": {"h": ["Longueur (m)", "0,5", "1", "1,5", "3", "3,8", "4"], "r": [["Prix (€)", "?", "27", "40,5", "?", "102,6", "?"]]}},
    {"t": "multi", "p": "Les charges d’un immeuble sont proportionnelles à la surface (coefficient 2,8). Complète.", "f": [{"l": "pour 29,4", "a": "82,32"}, {"l": "pour 61,2", "a": "171,36"}, {"l": "pour 67,5", "a": "189"}, {"l": "pour 72,9", "a": "204,12"}], "layout": "row", "show": "82,32 pour 29,4 ; 171,36 pour 61,2 ; 189 pour 67,5 ; 204,12 pour 72,9", "why": "Coefficient : 2,8. On multiplie chaque nombre de la ligne 1 par 2,8.", "z": false, "tbl": {"h": ["Surface (m²)", "29,4", "61,2", "67,5", "72,9"], "r": [["Charges (€)", "?", "?", "?", "?"]]}},
    {"t": "multi", "p": "Complète le tableau (coefficient 1,5).", "f": [{"l": "pour 3", "a": "4,5"}, {"l": "pour 15,2", "a": "22,8"}, {"l": "pour 50", "a": "75"}], "layout": "row", "show": "4,5 pour 3 ; 22,8 pour 15,2 ; 75 pour 50", "why": "Coefficient : 1,5. On multiplie chaque nombre de la ligne 1 par 1,5.", "z": false, "tbl": {"h": ["Ligne 1", "3", "12", "15,2", "24", "50"], "r": [["Ligne 2", "?", "18", "?", "36", "?"]]}}
   ]},
   {"id": "prop-a-5", "title": "Recettes et mélanges", "intro": "Multiplie toutes les quantités par le même nombre.", "q": [
    {"t": "multi", "p": "Recette de crêpes pour 4 personnes : 4 œufs, 50 g de sucre, 40 g de beurre, 3 dl de lait, 130 g de farine. Quelle recette pour 8 personnes ?", "f": [{"l": "Œufs", "a": "8"}, {"l": "Sucre (g)", "a": "100"}, {"l": "Beurre (g)", "a": "80"}, {"l": "Lait (dl)", "a": "6"}, {"l": "Farine (g)", "a": "260"}], "layout": "row", "show": "8 Œufs ; 100 Sucre (g) ; 80 Beurre (g) ; 6 Lait (dl) ; 260 Farine (g)", "why": "On multiplie tout par 8/4 = 2.", "z": false},
    {"t": "multi", "p": "Recette de crêpes pour 4 personnes : 4 œufs, 50 g de sucre, 40 g de beurre, 3 dl de lait, 130 g de farine. Quelle recette pour 6 personnes ?", "f": [{"l": "Œufs", "a": "6"}, {"l": "Sucre (g)", "a": "75"}, {"l": "Beurre (g)", "a": "60"}, {"l": "Lait (dl)", "a": "4,5"}, {"l": "Farine (g)", "a": "195"}], "layout": "row", "show": "6 Œufs ; 75 Sucre (g) ; 60 Beurre (g) ; 4,5 Lait (dl) ; 195 Farine (g)", "why": "On multiplie tout par 6/4 = 1,5.", "z": false},
    {"t": "multi", "p": "Recette de crêpes pour 4 personnes : 4 œufs, 50 g de sucre, 40 g de beurre, 3 dl de lait, 130 g de farine. Quelle recette pour 18 personnes ?", "f": [{"l": "Œufs", "a": "18"}, {"l": "Sucre (g)", "a": "225"}, {"l": "Beurre (g)", "a": "180"}, {"l": "Lait (dl)", "a": "13,5"}, {"l": "Farine (g)", "a": "585"}], "layout": "row", "show": "18 Œufs ; 225 Sucre (g) ; 180 Beurre (g) ; 13,5 Lait (dl) ; 585 Farine (g)", "why": "On multiplie tout par 18/4 = 4,5.", "z": false},
    {"t": "text", "p": "Une fleuriste fait des bouquets : 3 roses pour 7 œillets. Combien de roses pour 28 œillets ?", "a": ["12"], "k": "num", "why": "28 : 7 = 4 ; 3 × 4 = 12.", "hint": "", "u": "roses"},
    {"t": "text", "p": "Même fleuriste : combien de fleurs dans un bouquet de 15 roses ?", "a": ["50"], "k": "num", "why": "15 roses → 35 œillets ; 15 + 35 = 50.", "hint": "", "u": "fleurs"},
    {"t": "text", "p": "Même fleuriste : combien d’œillets dans un bouquet de 30 fleurs ?", "a": ["21"], "k": "num", "why": "3 + 7 = 10 fleurs par « lot » ; 30 fleurs = 3 lots ; 3 × 7 = 21.", "hint": "", "u": "œillets"},
    {"t": "multi", "p": "Recette de gâteau : pour 5 œufs, 150 g de sucre semoule et 180 g d’amandes. Avec 12 œufs, quelles quantités ?", "f": [{"l": "sucre semoule (g)", "a": "360"}, {"l": "amandes (g)", "a": "432"}], "layout": "row", "show": "360 sucre semoule (g) ; 432 amandes (g)", "why": "12 : 5 = 2,4 ; 150 × 2,4 = 360 ; 180 × 2,4 = 432.", "z": false},
    {"t": "text", "p": "3 gâteaux pour 13 enfants. Combien de gâteaux pour 20 enfants ? On ne peut pas couper un gâteau en trop petits morceaux : arrondis au nombre entier supérieur.", "a": ["5"], "k": "num", "why": "20 × 3 : 13 ≈ 4,6 → 5 gâteaux.", "hint": "", "u": "gâteaux"}
   ]},
   {"id": "prop-a-6", "title": "Problèmes", "intro": "Fais un tableau de proportionnalité, puis le produit en croix.", "q": [
    {"t": "text", "p": "Une lessive est vendue en baril de 6 kg à 12 € ou en paquets de 750 g à 2,10 €. Combien de paquets faut-il pour 6 kg ?", "a": ["8"], "k": "num", "why": "6 000 : 750 = 8.", "hint": "", "u": "paquets"},
    {"t": "text", "p": "Même lessive : combien coûtent 6 kg en paquets ?", "a": ["16,8"], "k": "num", "why": "8 × 2,10 = 16,80 €. Le baril (12 €) est donc plus avantageux.", "hint": "", "u": "€"},
    {"t": "text", "p": "Avec un plein de 42 litres, un automobiliste a parcouru 525 km. Quelle est sa consommation aux 100 km ?", "a": ["8"], "k": "num", "why": "42 × 100 : 525 = 8 L.", "hint": "", "u": "L"},
    {"t": "text", "p": "Avec cette consommation, quelle quantité d’essence prévoir pour 780 km ?", "a": ["62,4"], "k": "num", "why": "8 × 780 : 100 = 62,4 L.", "hint": "", "u": "L"},
    {"t": "text", "p": "Un gigot de 2 kg a coûté 32,60 €. Ailleurs : 42 € les 3 kg. Quel est le prix au kilo dans la seconde boucherie ?", "a": ["14"], "k": "num", "why": "42 : 3 = 14 €/kg (contre 16,30 €/kg pour le premier).", "hint": "", "u": "€/kg"},
    {"t": "text", "p": "Une moto parcourt 153 km en 1 h 42 min. Quelle est sa vitesse en km/h ?", "a": ["90"], "k": "num", "why": "1 h 42 = 102 min ; 153 × 60 : 102 = 90.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un fabricant facture 350 chaises 5 600 €. Quel est le prix de 1 250 chaises ?", "a": ["20 000"], "k": "num", "why": "5 600 : 350 = 16 € la chaise ; 16 × 1 250 = 20 000.", "hint": "", "u": "€"},
    {"t": "text", "p": "Il faut 24 min pour remplir un seau de 15 litres. Combien de minutes pour un seau de 20 litres ?", "a": ["32"], "k": "num", "why": "24 × 20 : 15 = 32.", "hint": "", "u": "min"},
    {"t": "text", "p": "250 g de pâte à tartiner contiennent 35 g de noisettes. Combien dans un pot de 1,25 kg ?", "a": ["175"], "k": "num", "why": "1,25 kg = 1 250 g ; 35 × 5 = 175.", "hint": "", "u": "g"},
    {"t": "text", "p": "Un automobiliste parcourt 853 km avec une voiture qui consomme 7,2 L aux 100 km. Le litre coûte 1,32 €. Quel est le coût du carburant ? (arrondi au centième)", "a": ["81,07"], "k": "num", "why": "853 × 7,2 : 100 = 61,416 L ; 61,416 × 1,32 ≈ 81,07 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Sur une carte à l’échelle 1/100 000, deux villes sont à 4,5 cm. Quelle est la distance réelle en kilomètres ?", "a": ["4,5"], "k": "num", "why": "4,5 × 100 000 = 450 000 cm = 4 500 m = 4,5 km.", "hint": "", "u": "km"}
   ]}
  ]},
  {"id": "prop-b", "letter": "B", "title": "Échelles, plans et cartes", "series": [
   {"id": "prop-b-1", "title": "Du plan à la réalité", "intro": "Longueur réelle = longueur sur le plan × le nombre de l’échelle.", "q": [
    {"t": "text", "p": "Échelle 1/100 : sur le plan, 4,5 cm. Quelle est la longueur réelle en m ?", "a": ["4,5"], "k": "num", "why": "4,5 cm × 100 = 450 cm dans la réalité, soit 4,5 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Échelle 1/50 : sur le plan, 6 cm. Quelle est la longueur réelle en m ?", "a": ["3"], "k": "num", "why": "6 cm × 50 = 300 cm dans la réalité, soit 3 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Échelle 1/200 : sur le plan, 3,2 cm. Quelle est la longueur réelle en m ?", "a": ["6,4"], "k": "num", "why": "3,2 cm × 200 = 640 cm dans la réalité, soit 6,4 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Échelle 1/25 000 : sur le plan, 4 cm. Quelle est la longueur réelle en m ?", "a": ["1000"], "k": "num", "why": "4 cm × 25 000 = 100 000 cm dans la réalité, soit 1 000 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Échelle 1/100 000 : sur le plan, 7,5 cm. Quelle est la longueur réelle en km ?", "a": ["7,5"], "k": "num", "why": "7,5 cm × 100 000 = 750 000 cm dans la réalité, soit 7,5 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Échelle 1/250 000 : sur le plan, 12 cm. Quelle est la longueur réelle en km ?", "a": ["30"], "k": "num", "why": "12 cm × 250 000 = 3 000 000 cm dans la réalité, soit 30 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Échelle 1/20 : sur le plan, 15 cm. Quelle est la longueur réelle en m ?", "a": ["3"], "k": "num", "why": "15 cm × 20 = 300 cm dans la réalité, soit 3 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Échelle 1/1 000 : sur le plan, 8,4 cm. Quelle est la longueur réelle en m ?", "a": ["84"], "k": "num", "why": "8,4 cm × 1 000 = 8 400 cm dans la réalité, soit 84 m.", "hint": "", "u": "m"}
   ]},
   {"id": "prop-b-2", "title": "De la réalité au plan", "intro": "Longueur sur le plan = longueur réelle (en cm) : le nombre de l’échelle.", "q": [
    {"t": "text", "p": "Échelle 1/100 : une longueur réelle de 3,5 m. Combien de cm sur le plan ?", "a": ["3,5"], "k": "num", "why": "3,5 m = 350 cm ; 350 : 100 = 3,5 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/50 : une longueur réelle de 2 m. Combien de cm sur le plan ?", "a": ["4"], "k": "num", "why": "2 m = 200 cm ; 200 : 50 = 4 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/200 : une longueur réelle de 12 m. Combien de cm sur le plan ?", "a": ["6"], "k": "num", "why": "12 m = 1 200 cm ; 1 200 : 200 = 6 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/25 000 : une longueur réelle de 2 km. Combien de cm sur le plan ?", "a": ["8"], "k": "num", "why": "2 km = 200 000 cm ; 200 000 : 25 000 = 8 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/100 000 : une longueur réelle de 15 km. Combien de cm sur le plan ?", "a": ["15"], "k": "num", "why": "15 km = 1 500 000 cm ; 1 500 000 : 100 000 = 15 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/20 : une longueur réelle de 80 cm. Combien de cm sur le plan ?", "a": ["4"], "k": "num", "why": "80 cm = 80 cm ; 80 : 20 = 4 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/500 : une longueur réelle de 30 m. Combien de cm sur le plan ?", "a": ["6"], "k": "num", "why": "30 m = 3 000 cm ; 3 000 : 500 = 6 cm sur le plan.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Échelle 1/50 000 : une longueur réelle de 4 km. Combien de cm sur le plan ?", "a": ["8"], "k": "num", "why": "4 km = 400 000 cm ; 400 000 : 50 000 = 8 cm sur le plan.", "hint": "", "u": "cm"}
   ]},
   {"id": "prop-b-3", "title": "Trouver l’échelle, situations", "intro": "Mets les deux longueurs dans la même unité, puis divise.", "q": [
    {"t": "text", "p": "Sur un plan, 5 cm représentent 5 m. L’échelle est 1/… ? Écris le nombre qui manque.", "a": ["100"], "k": "num", "why": "5 m = 500 cm ; 500 : 5 = 100. L’échelle est 1/100.", "hint": ""},
    {"t": "text", "p": "Sur une carte, 2 cm représentent 1 km. L’échelle est 1/… ? Écris le nombre qui manque.", "a": ["50000"], "k": "num", "why": "1 km = 100 000 cm ; 100 000 : 2 = 50 000. L’échelle est 1/50 000.", "hint": ""},
    {"t": "text", "p": "Au quotidien : sur une carte de randonnée au 1/25 000, ton chemin mesure 18 cm. Quelle est sa longueur réelle ?", "a": ["4,5"], "k": "num", "why": "18 × 25 000 = 450 000 cm = 4,5 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Au quotidien : une voiture miniature au 1/43 mesure 10 cm. Quelle est la longueur de la vraie voiture ? (arrondi au centième)", "a": ["4,3"], "k": "num", "why": "10 × 43 = 430 cm = 4,3 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Au travail : sur un plan de cuisine au 1/20, le plan de travail mesure 12 cm. Quelle est sa longueur réelle ?", "a": ["2,4"], "k": "num", "why": "12 × 20 = 240 cm = 2,4 m.", "hint": "", "u": "m"},
    {"t": "multi", "p": "Au travail : un architecte dessine une pièce de 4,2 m sur 3,6 m, au 1/50. Quelles sont ses dimensions sur le plan, en cm ?", "layout": "row", "f": [{"l": "longueur (cm)", "a": "8,4"}, {"l": "largeur (cm)", "a": "7,2"}], "show": "8,4 ; 7,2", "why": "420 : 50 = 8,4 cm et 360 : 50 = 7,2 cm."},
    {"t": "text", "p": "Au travail : un dessin de 8 cm est photocopié avec un agrandissement à 150 %. Combien mesure-t-il ?", "a": ["12"], "k": "num", "why": "150 % = × 1,5 ; 8 × 1,5 = 12 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Au travail : une affiche de 60 cm est réduite à 25 % pour un flyer. Combien mesure-t-elle ?", "a": ["15"], "k": "num", "why": "25 % = × 0,25 ; 60 × 0,25 = 15 cm.", "hint": "", "u": "cm"}
   ]}
  ]},
  {"id": "prop-c", "letter": "C", "title": "Vitesse, distance et durée", "series": [
   {"id": "prop-c-1", "title": "Calculer une vitesse", "intro": "Vitesse = distance : durée (la durée en heures).", "q": [
    {"t": "text", "p": "Un trajet de 120 km dure 2 h 00. Quelle est la vitesse moyenne ?", "a": ["60"], "k": "num", "why": "2 h 00 = 2 h ; 120 : 2 = 60 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 45 km dure 30 min. Quelle est la vitesse moyenne ?", "a": ["90"], "k": "num", "why": "30 min = 0,5 h ; 45 : 0,5 = 90 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 15 km dure 3 h 00. Quelle est la vitesse moyenne ?", "a": ["5"], "k": "num", "why": "3 h 00 = 3 h ; 15 : 3 = 5 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 200 km dure 2 h 30. Quelle est la vitesse moyenne ?", "a": ["80"], "k": "num", "why": "2 h 30 = 2,5 h ; 200 : 2,5 = 80 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 36 km dure 45 min. Quelle est la vitesse moyenne ?", "a": ["48"], "k": "num", "why": "45 min = 0,75 h ; 36 : 0,75 = 48 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 10 km dure 40 min. Quelle est la vitesse moyenne ?", "a": ["15"], "k": "num", "why": "40 min = 0,67 h ; 10 : 0,67 = 15 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 330 km dure 3 h 00. Quelle est la vitesse moyenne ?", "a": ["110"], "k": "num", "why": "3 h 00 = 3 h ; 330 : 3 = 110 km/h.", "hint": "", "u": "km/h"},
    {"t": "text", "p": "Un trajet de 9 km dure 1 h 30. Quelle est la vitesse moyenne ?", "a": ["6"], "k": "num", "why": "1 h 30 = 1,5 h ; 9 : 1,5 = 6 km/h.", "hint": "", "u": "km/h"}
   ]},
   {"id": "prop-c-2", "title": "Distance et durée", "intro": "Distance = vitesse × durée ; durée = distance : vitesse.", "q": [
    {"t": "text", "p": "On roule à 80 km/h pendant 3 h 00. Quelle distance parcourt-on ?", "a": ["240"], "k": "num", "why": "3 h 00 = 3 h ; 80 × 3 = 240 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "On roule à 50 km/h pendant 15 min. Quelle distance parcourt-on ?", "a": ["12,5"], "k": "num", "why": "15 min = 0,25 h ; 50 × 0,25 = 12,5 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "On roule à 4 km/h pendant 2 h 30. Quelle distance parcourt-on ?", "a": ["10"], "k": "num", "why": "2 h 30 = 2,5 h ; 4 × 2,5 = 10 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Un trajet de 120 km à 60 km/h de moyenne. Combien de minutes dure-t-il ?", "a": ["120"], "k": "num", "why": "120 : 60 = 2 h, soit 120 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Un trajet de 45 km à 90 km/h de moyenne. Combien de minutes dure-t-il ?", "a": ["30"], "k": "num", "why": "45 : 90 = 0,5 h, soit 30 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Un trajet de 20 km à 15 km/h de moyenne. Combien de minutes dure-t-il ?", "a": ["80"], "k": "num", "why": "20 : 15 = 1,3333 h, soit 80 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Un trajet de 300 km à 100 km/h de moyenne. Combien de minutes dure-t-il ?", "a": ["180"], "k": "num", "why": "300 : 100 = 3 h, soit 180 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Une vitesse de 36 km/h correspond à combien de mètres par seconde ?", "a": ["10"], "k": "num", "why": "On divise par 3,6 : 36 : 3,6 = 10 m/s.", "hint": "", "u": "m/s"}
   ]},
   {"id": "prop-c-3", "title": "Trajets du quotidien et du travail", "intro": "Convertis les minutes en heures avant de calculer.", "q": [
    {"t": "multi", "p": "Au quotidien : tu pars à 14 h pour 150 km, à 100 km/h de moyenne. À quelle heure arrives-tu ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "15"}, {"l": "min", "a": "30"}], "show": "15 h 30", "why": "150 : 100 = 1,5 h = 1 h 30 ; 14 h + 1 h 30 = 15 h 30."},
    {"t": "text", "p": "Au quotidien : tu fais 12 km à vélo, à 16 km/h. Combien de minutes dure le trajet ?", "a": ["45"], "k": "num", "why": "12 : 16 = 0,75 h = 45 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Au quotidien : une randonnée de 3 h à 4,5 km/h. Quelle distance parcours-tu ?", "a": ["13,5"], "k": "num", "why": "4,5 × 3 = 13,5 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Au travail : un livreur parcourt 84 km en 1 h 45. Quelle est sa vitesse moyenne ?", "a": ["48"], "k": "num", "why": "1 h 45 = 1,75 h ; 84 : 1,75 = 48 km/h.", "hint": "", "u": "km/h"},
    {"t": "multi", "p": "Au travail : un chauffeur doit faire 390 km à 78 km/h de moyenne. Combien de temps roule-t-il ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "5"}, {"l": "min", "a": "0"}], "show": "5 h 00", "why": "390 : 78 = 5 h."},
    {"t": "multi", "p": "Au travail : un convoi roule à 60 km/h. Il doit arriver à 17 h et il a 135 km à faire. À quelle heure doit-il partir ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "14"}, {"l": "min", "a": "45"}], "show": "14 h 45", "why": "135 : 60 = 2,25 h = 2 h 15 ; 17 h − 2 h 15 = 14 h 45."},
    {"t": "text", "p": "Au travail : un technicien fait 18 km, puis 25 km, puis 17 km, à 40 km/h de moyenne. Combien de minutes de route en tout ?", "a": ["90"], "k": "num", "why": "18 + 25 + 17 = 60 km ; 60 : 40 = 1,5 h = 90 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Au travail : un camion est limité à 90 km/h. Combien de km peut-il faire au maximum en 4 h 20 ?", "a": ["390"], "k": "num", "why": "4 h 20 = 260 min = 4,333… h ; 90 × 260 : 60 = 390 km.", "hint": "", "u": "km"}
   ]}
  ]},
  {"id": "prop-d", "letter": "D", "title": "Prix unitaire et taux de change", "series": [
   {"id": "prop-d-1", "title": "Le prix unitaire", "intro": "Prix unitaire = prix : quantité.", "q": [
    {"t": "text", "p": "2 kg coûtent 5,80 €. Quel est le prix au kg ?", "a": ["2,9"], "k": "num", "why": "5,80 : 2 = 2,90 € au kg.", "hint": "", "u": "€"},
    {"t": "text", "p": "750 g coûtent 4,50 €. Quel est le prix au kg ?", "a": ["6"], "k": "num", "why": "4,50 : 0,75 = 6,00 € au kg.", "hint": "", "u": "€"},
    {"t": "text", "p": "1,5 l coûtent 1,35 €. Quel est le prix au litre ?", "a": ["0,9"], "k": "num", "why": "1,35 : 1,5 = 0,90 € au litre.", "hint": "", "u": "€"},
    {"t": "text", "p": "33 cl coûtent 0,99 €. Quel est le prix au litre ?", "a": ["3"], "k": "num", "why": "0,99 : 0,33 = 3,00 € au litre.", "hint": "", "u": "€"},
    {"t": "text", "p": "6 œufs coûtent 2,10 €. Quel est le prix par œuf ?", "a": ["0,35"], "k": "num", "why": "2,10 : 6 = 0,35 € par œuf.", "hint": "", "u": "€"},
    {"t": "text", "p": "12 yaourts coûtent 3,60 €. Quel est le prix par yaourt ?", "a": ["0,3"], "k": "num", "why": "3,60 : 12 = 0,30 € par yaourt.", "hint": "", "u": "€"},
    {"t": "text", "p": "400 g coûtent 2,60 €. Quel est le prix au kg ?", "a": ["6,5"], "k": "num", "why": "2,60 : 0,4 = 6,50 € au kg.", "hint": "", "u": "€"},
    {"t": "text", "p": "25 cl coûtent 1,50 €. Quel est le prix au litre ?", "a": ["6"], "k": "num", "why": "1,50 : 0,25 = 6,00 € au litre.", "hint": "", "u": "€"}
   ]},
   {"id": "prop-d-2", "title": "Comparer et promotions", "intro": "Ramène tout au même prix unitaire avant de comparer.", "q": [
    {"t": "choice", "p": "Quel paquet de pâtes est le moins cher au kilo ?", "o": ["1 kg à 1,90 €", "500 g à 1,05 €", "le même prix"], "c": [0], "multi": false, "why": "500 g à 1,05 € : 2,10 € le kilo. Le paquet de 1 kg à 1,90 € est moins cher."},
    {"t": "choice", "p": "Quelle lessive est la moins chère au litre ?", "o": ["3 litres à 9,90 €", "2 litres à 6,80 €", "le même prix"], "c": [0], "multi": false, "why": "9,90 : 3 = 3,30 € le litre ; 6,80 : 2 = 3,40 € le litre."},
    {"t": "text", "p": "« 3 pour le prix de 2 » sur des boîtes à 4,50 €. Combien paies-tu 3 boîtes ?", "a": ["9"], "k": "num", "why": "Tu paies 2 boîtes : 2 × 4,50 = 9 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Avec l’offre « 3 pour le prix de 2 » à 4,50 € la boîte, combien coûte réellement une boîte ?", "a": ["3"], "k": "num", "why": "9 € : 3 boîtes = 3 € la boîte.", "hint": "", "u": "€"},
    {"t": "text", "p": "« Le 2e à − 50 % » sur un article à 8 €. Combien paies-tu les deux ?", "a": ["12"], "k": "num", "why": "8 + 4 = 12 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Avec « le 2e à − 50 % » sur un article à 8 €, quel est le prix moyen d’un article ?", "a": ["6"], "k": "num", "why": "12 € : 2 = 6 €, soit 25 % de moins par article.", "hint": "", "u": "€"},
    {"t": "choice", "p": "Un fromage à 18 € le kg. Un morceau de 350 g coûte :", "o": ["6,30 €", "5,30 €", "63 €"], "c": [0], "multi": false, "why": "0,350 × 18 = 6,30 €."},
    {"t": "text", "p": "Du jambon à 24 € le kg. Combien coûtent 150 g ?", "a": ["3,6"], "k": "num", "why": "0,15 × 24 = 3,60 €.", "hint": "", "u": "€"}
   ]},
   {"id": "prop-d-3", "title": "Taux de change et devis", "intro": "Euros → devise : × le taux. Devise → euros : : le taux.", "q": [
    {"t": "text", "p": "1 € = 1,08 $. Combien de dollars obtiens-tu pour 200 € ?", "a": ["216"], "k": "num", "why": "200 × 1,08 = 216 $.", "hint": ""},
    {"t": "text", "p": "1 € = 1,08 $. Combien d’euros valent 540 $ ?", "a": ["500"], "k": "num", "why": "540 : 1,08 = 500 €.", "hint": ""},
    {"t": "text", "p": "1 € = 0,85 £. Combien de livres pour 300 € ?", "a": ["255"], "k": "num", "why": "300 × 0,85 = 255 £.", "hint": ""},
    {"t": "text", "p": "1 € = 0,85 £. Combien d’euros valent 170 £ ?", "a": ["200"], "k": "num", "why": "170 : 0,85 = 200 €.", "hint": ""},
    {"t": "text", "p": "1 € = 655,957 francs CFA. Combien de francs CFA pour 50 € ? (arrondi au centième)", "a": ["32797,85"], "k": "num", "why": "50 × 655,957 = 32 797,85 francs CFA.", "hint": ""},
    {"t": "text", "p": "Au travail : un fournisseur américain facture 1 250 $. Avec 1 € = 1,25 $, combien cela fait-il en euros ?", "a": ["1000"], "k": "num", "why": "1 250 : 1,25 = 1 000 €.", "hint": ""},
    {"t": "text", "p": "Au travail : une nuit d’hôtel au Maroc coûte 540 dirhams, avec 1 € = 10,8 dirhams. Combien en euros ?", "a": ["50"], "k": "num", "why": "540 : 10,8 = 50 €.", "hint": ""},
    {"t": "text", "p": "Au travail : un devis de pose de clôture à 32 € le mètre, pour 45 m. Combien coûte la pose ?", "a": ["1440"], "k": "num", "why": "32 × 45 = 1 440 €.", "hint": ""}
   ]}
  ]}
  ],
  "tests": [
   {"id": "prop-1", "title": "Test 6 – Proportionnalité", "desc": "Tableaux à compléter, produit en croix, problèmes.", "sections": [
    {"id": "a", "title": "Tableaux", "module": "prop-a", "q": [
     {"t": "multi", "p": "Complète les cases « ? ».", "f": [{"l": "pour 160", "a": "2 000"}, {"l": "pour 20", "a": "250"}, {"l": "pour 2", "a": "25"}], "layout": "row", "show": "2 000 pour 160 ; 250 pour 20 ; 25 pour 2", "why": "Coefficient : 12,5. On multiplie chaque nombre de la ligne 1 par 12,5.", "z": false, "tbl": {"h": ["Consommation (L)", "8", "160", "4", "20", "2"], "r": [["Distance (km)", "100", "?", "50", "?", "?"]]}},
     {"t": "multi", "p": "Complète les cases « ? ».", "f": [{"l": "pour 0,5", "a": "13,5"}, {"l": "pour 3", "a": "81"}, {"l": "pour 4", "a": "108"}], "layout": "row", "show": "13,5 pour 0,5 ; 81 pour 3 ; 108 pour 4", "why": "Coefficient : 27. On multiplie chaque nombre de la ligne 1 par 27.", "z": false, "tbl": {"h": ["Longueur (m)", "0,5", "1", "1,5", "3", "3,8", "4"], "r": [["Prix (€)", "?", "27", "40,5", "?", "102,6", "?"]]}},
     {"t": "multi", "p": "Les charges d’un immeuble sont proportionnelles à la surface au sol (coefficient 2,8). Complète.", "f": [{"l": "pour 29,4", "a": "82,32"}, {"l": "pour 61,2", "a": "171,36"}, {"l": "pour 67,5", "a": "189"}, {"l": "pour 72,9", "a": "204,12"}], "layout": "row", "show": "82,32 pour 29,4 ; 171,36 pour 61,2 ; 189 pour 67,5 ; 204,12 pour 72,9", "why": "Coefficient : 2,8. On multiplie chaque nombre de la ligne 1 par 2,8.", "z": false, "tbl": {"h": ["Surface (m²)", "29,4", "61,2", "67,5", "72,9"], "r": [["Charges (€)", "?", "?", "?", "?"]]}}
    ]},
    {"id": "b", "title": "Valeur manquante", "module": "prop-a", "q": [
     {"t": "text", "p": "Un paquet de 20 feuilles coûte 0,70 €. Combien coûte un paquet de 30 feuilles ?", "a": ["1,05"], "k": "num", "why": "30 × 0,70 : 20 = 1,05.", "hint": "", "u": "€"},
     {"t": "text", "p": "Pour 20 volumes de mortier, je mélange 4 volumes de ciment, 7 de sable et 2 d’eau. Combien de volumes de ciment pour 25 volumes de mortier ?", "a": ["5"], "k": "num", "why": "25 × 4 : 20 = 5.", "hint": "", "u": "volumes"},
     {"t": "text", "p": "Pour une recette : 325 g de farine et 60 cl de lait. Un sac a craqué et 500 g sont tombés. Combien de lait ajouter ? (arrondi au centième)", "a": ["92,31"], "k": "num", "why": "500 × 60 : 325 = 92,31.", "hint": "", "u": "cl"},
     {"t": "text", "p": "Sur une carte, deux villes sont séparées par 4,5 cm. Échelle 1/100 000. Distance réelle en kilomètres ?", "a": ["4,5"], "k": "num", "why": "4,5 × 100 000 = 450 000 cm = 4,5 km.", "hint": "", "u": "km"}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-prop", "title": "Évaluation – Proportionnalité", "desc": "Recettes, consommation, prix au kilo, rythme de travail et tarifs.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "prop-a", "q": [
     {"t": "text", "p": "6 croissants coûtent 7,20 €. Combien coûtent 10 croissants ?", "a": ["12"], "k": "num", "why": "Un croissant coûte 7,20 : 6 = 1,20 €. 10 croissants : 12 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Ta voiture consomme 6,5 litres pour 100 km. Combien de litres pour 340 km ?", "a": ["22,1"], "k": "num", "why": "6,5 : 100 = 0,065 litre par km ; 340 × 0,065 = 22,1 litres.", "hint": "", "u": "litres"},
     {"t": "text", "p": "Une recette de gâteau pour 6 personnes demande 300 g de farine. Combien de farine pour 8 personnes ?", "a": ["400"], "k": "num", "why": "300 : 6 = 50 g par personne ; 8 × 50 = 400 g.", "hint": "", "u": "g"},
     {"t": "choice", "p": "Ce tableau des tarifs de cinéma est-il un tableau de proportionnalité ?", "o": ["Oui", "Non"], "c": [1], "multi": false, "why": "9 : 1 = 9 et 18 : 2 = 9, mais 32 : 4 = 8. Le quotient change : ce n’est pas proportionnel (il y a une réduction pour 4 places).", "tbl": {"h": ["Nombre de places", "1", "2", "4"], "r": [["Prix (€)", "9", "18", "32"]]}},
     {"t": "text", "p": "Un litre d’essence coûte 1,85 €. Combien de litres achètes-tu avec 50 € ? (arrondi au centième)", "a": ["27,03"], "k": "num", "why": "50 : 1,85 ≈ 27,03 litres.", "hint": "", "u": "litres"},
     {"t": "choice", "p": "Quel café est le moins cher au kilo ?", "o": ["le paquet de 250 g à 3,40 €", "le paquet de 1 kg à 12,80 €", "ils ont le même prix au kilo"], "c": [1], "multi": false, "why": "250 g à 3,40 € : 4 × 3,40 = 13,60 € le kilo. Le paquet de 1 kg à 12,80 € est moins cher."},
     {"t": "text", "p": "Sur une carte, 1 cm représente 1 km. Deux villes sont à 4,5 cm l’une de l’autre sur la carte. Quelle est la distance réelle ?", "a": ["4,5"], "k": "num", "why": "1 cm pour 1 km : 4,5 cm représentent 4,5 km.", "hint": "", "u": "km"}
    ]},
    {"id": "t", "title": "Au travail", "module": "prop-a", "q": [
     {"t": "text", "p": "Un ouvrier pose 12 m² de carrelage en 3 heures. Combien de m² pose-t-il en 7 heures, au même rythme ?", "a": ["28"], "k": "num", "why": "12 : 3 = 4 m² par heure ; 7 × 4 = 28 m².", "hint": "", "u": "m²"},
     {"t": "text", "p": "Une imprimante imprime 45 pages en 3 minutes. Combien de minutes faut-il pour 360 pages ?", "a": ["24"], "k": "num", "why": "45 : 3 = 15 pages par minute ; 360 : 15 = 24 minutes.", "hint": "", "u": "minutes"},
     {"t": "multi", "p": "La location d’une machine est proportionnelle au nombre de jours : 2 jours coûtent 70 €. Combien coûtent 5 jours, puis 8 jours ?", "layout": "row", "f": [{"l": "5 jours (€)", "a": "175"}, {"l": "8 jours (€)", "a": "280"}], "show": "175 € ; 280 €", "why": "Un jour coûte 70 : 2 = 35 €. 5 × 35 = 175 € et 8 × 35 = 280 €."},
     {"t": "text", "p": "Pour 5 litres de produit nettoyant, on mélange 0,25 litre de concentré. Combien de concentré pour 12 litres ?", "a": ["0,6"], "k": "num", "why": "0,25 : 5 = 0,05 litre par litre de produit ; 12 × 0,05 = 0,6 litre.", "hint": "", "u": "litre"},
     {"t": "text", "p": "Un livreur parcourt 180 km en 2 h 30 min, à vitesse régulière. Combien de km parcourt-il en 1 heure ?", "a": ["72"], "k": "num", "why": "2 h 30 min = 2,5 h ; 180 : 2,5 = 72 km par heure.", "hint": "", "u": "km"},
     {"t": "text", "p": "Une entreprise paie 1 260 € pour 14 heures de prestation. Quel est le prix d’une heure ?", "a": ["90"], "k": "num", "why": "1 260 : 14 = 90 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Un pot de peinture de 2,5 litres couvre 30 m². Combien de litres faut-il pour 84 m² ?", "a": ["7"], "k": "num", "why": "Produit en croix : 84 × 2,5 : 30 = 7 litres.", "hint": "", "u": "litres"}
    ]}
   ]}
  ]
 },
 {"id": "pct", "title": "Pourcentage", "letter": "%", "desc": "Calculer un pourcentage, augmenter, réduire, retrouver un taux ; TVA, remises et escomptes.", "modules": [
  {"id": "pct-a", "letter": "A", "title": "Calculer avec des pourcentages", "series": [
   {"id": "pct-a-1", "title": "Appliquer un pourcentage", "intro": "Pour prendre p % d’un nombre : on le multiplie par p et on divise par 100.", "q": [
    {"t": "text", "p": "Dans un collège de 590 élèves, 60 % sont demi-pensionnaires. Combien mangent à la cantine ?", "a": ["354"], "k": "num", "why": "590 × 60 : 100 = 354.", "hint": "", "u": "élèves"},
    {"t": "text", "p": "La Sécurité sociale rembourse 65 % des frais médicaux. Quelle somme pour une dépense de 54,60 € ?", "a": ["35,49"], "k": "num", "why": "54,60 × 65 : 100 = 35,49.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un train peut transporter 920 passagers. 85 % des places sont occupées. Combien de passagers ?", "a": ["782"], "k": "num", "why": "920 × 85 : 100 = 782.", "hint": "", "u": "passagers"},
    {"t": "multi", "p": "Une bibliothèque possède 35 400 livres : 15 % de BD et 12 % de livres pour enfants. Combien de chaque ?", "f": [{"l": "BD", "a": "5310"}, {"l": "livres pour enfants", "a": "4248"}], "layout": "row", "show": "5310 BD ; 4248 livres pour enfants", "why": "35 400 × 0,15 = 5 310 ; 35 400 × 0,12 = 4 248.", "z": false},
    {"t": "multi", "p": "Une moto coûte 5 400 €. On paie 55 % comptant. Quelle somme comptant, et quel reste à payer ?", "f": [{"l": "comptant (€)", "a": "2970"}, {"l": "reste (€)", "a": "2430"}], "layout": "row", "show": "2970 comptant (€) ; 2430 reste (€)", "why": "5 400 × 0,55 = 2 970 ; 5 400 – 2 970 = 2 430.", "z": false},
    {"t": "multi", "p": "Un arboriculteur récolte 5 620 kg. Il en vend 45 % à un grossiste, 40 % en supermarché, et le reste sur les marchés. Quelles quantités (kg) ?", "f": [{"l": "grossiste", "a": "2529"}, {"l": "supermarché", "a": "2248"}, {"l": "marché", "a": "843"}], "layout": "row", "show": "2529 grossiste ; 2248 supermarché ; 843 marché", "why": "Le reste : 100 – 45 – 40 = 15 %.", "z": false},
    {"t": "text", "p": "Une citerne de 8 700 L est remplie à 70 %. Combien de litres peut-elle encore recevoir ?", "a": ["2 610"], "k": "num", "why": "Il reste 30 % à remplir : 8 700 × 0,30 = 2 610.", "hint": "", "u": "L"},
    {"t": "text", "p": "Sur une tablette de 200 g de chocolat, il y a 15 % de noisettes. Quelle masse de noisettes ?", "a": ["30"], "k": "num", "why": "200 × 0,15 = 30.", "hint": "", "u": "g"},
    {"t": "text", "p": "Même tablette : 12 % de raisins secs. Quelle masse ?", "a": ["24"], "k": "num", "why": "200 × 0,12 = 24.", "hint": "", "u": "g"},
    {"t": "text", "p": "Même tablette : 32 % de cacao. Quelle masse ?", "a": ["64"], "k": "num", "why": "200 × 0,32 = 64.", "hint": "", "u": "g"}
   ]},
   {"id": "pct-a-2", "title": "Augmenter", "intro": "Augmenter de p % = multiplier par (1 + p/100).", "q": [
    {"t": "text", "p": "Un revendeur veut un bénéfice de 23 % sur le prix d’achat. Prix de vente d’une imprimante achetée 60 € ?", "a": ["73,80"], "k": "num", "why": "Coefficient 1,23 : 60 × 1,23 = 73,80.", "hint": "", "u": "€"},
    {"t": "text", "p": "Même revendeur : écran plat acheté 140 €. Prix de vente ?", "a": ["172,20"], "k": "num", "why": "Coefficient 1,23 : 140 × 1,23 = 172,20.", "hint": "", "u": "€"},
    {"t": "text", "p": "Même revendeur : disque dur acheté 58 €. Prix de vente ?", "a": ["71,34"], "k": "num", "why": "Coefficient 1,23 : 58 × 1,23 = 71,34.", "hint": "", "u": "€"},
    {"t": "text", "p": "Même revendeur : tablette achetée 122 €. Prix de vente ?", "a": ["150,06"], "k": "num", "why": "Coefficient 1,23 : 122 × 1,23 = 150,06.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaires augmentés de 2 %. Nouveau salaire pour 1 245 € ?", "a": ["1 269,90"], "k": "num", "why": "Coefficient 1,02 : 1245 × 1,02 = 1 269,90.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaires augmentés de 2 %. Nouveau salaire pour 1 750 € ?", "a": ["1 785,00"], "k": "num", "why": "Coefficient 1,02 : 1750 × 1,02 = 1 785,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Placement à 3,5 % par an. Somme obtenue avec 3 500 € ?", "a": ["3 622,50"], "k": "num", "why": "Coefficient 1,035 : 3500 × 1,035 = 3 622,50.", "hint": "", "u": "€"},
    {"t": "text", "p": "Placement à 3,5 % par an. Somme obtenue avec 9 500 € ?", "a": ["9 832,50"], "k": "num", "why": "Coefficient 1,035 : 9500 × 1,035 = 9 832,50.", "hint": "", "u": "€"},
    {"t": "text", "p": "Le chiffre d’affaires d’un commerçant (540 000 €) augmente de 6,5 %. Nouveau chiffre d’affaires ?", "a": ["575 100,00"], "k": "num", "why": "Coefficient 1,065 : 540000 × 1,065 = 575 100,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un meuble coûte 739 €. 2 % de frais de transport sont ajoutés. Coût de revient ?", "a": ["753,78"], "k": "num", "why": "Coefficient 1,02 : 739 × 1,02 = 753,78.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un four acheté 190 € est revendu avec une hausse de 153,5 %. Prix de vente ?", "a": ["481,65"], "k": "num", "why": "Coefficient 2,535 : 190 × 2,535 = 481,65.", "hint": "", "u": "€"},
    {"t": "text", "p": "Quelle somme retire-t-on un an après avoir déposé 6 500 € à 2,75 % ?", "a": ["6 678,75"], "k": "num", "why": "Coefficient 1,0275 : 6500 × 1,0275 = 6 678,75.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-a-3", "title": "Réduire", "intro": "Réduire de p % = multiplier par (1 – p/100).", "q": [
    {"t": "text", "p": "Un costume est affiché 250 €. Remise de 4 %. Prix payé ?", "a": ["240,00"], "k": "num", "why": "Coefficient 0,96 : 250 × 0,96 = 240,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une chaîne hifi vaut 830 €. Remise de 5 % si paiement comptant. Prix à payer ?", "a": ["788,50"], "k": "num", "why": "Coefficient 0,95 : 830 × 0,95 = 788,50.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une voiture neuve vaut 15 000 €. Elle perd 30 % de sa valeur la 1re année. Valeur après un an ?", "a": ["10 500,00"], "k": "num", "why": "Coefficient 0,7 : 15000 × 0,7 = 10 500,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une manifestation a eu 1 430 visiteurs. Cette année : 20 % de moins. Combien de visiteurs ?", "a": ["1 144"], "k": "num", "why": "Coefficient 0,8 : 1430 × 0,8 = 1 144.", "hint": "", "u": "visiteurs"},
    {"t": "text", "p": "Un article de 16 € est réduit de 5 %. Nouveau prix ?", "a": ["15,20"], "k": "num", "why": "Coefficient 0,95 : 16 × 0,95 = 15,20.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article de 75 € est réduit de 35 %. Nouveau prix ?", "a": ["48,75"], "k": "num", "why": "Coefficient 0,65 : 75 × 0,65 = 48,75.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article de 42 € est réduit de 16 %. Nouveau prix ?", "a": ["35,28"], "k": "num", "why": "Coefficient 0,84 : 42 × 0,84 = 35,28.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article de 1 440 € est soldé à –92 %. Nouveau prix ?", "a": ["115,20"], "k": "num", "why": "Coefficient 0,08 : 1440 × 0,08 = 115,20.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-a-4", "title": "Le coefficient multiplicateur", "intro": "Hausse de p % : 1 + p/100. Baisse de p % : 1 – p/100.", "q": [
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de +2 % ?", "a": ["1,02"], "k": "num", "why": "1 + 0,02 = 1,02.", "hint": ""},
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de –30 % ?", "a": ["0,70"], "k": "num", "why": "1 – 0,3 = 0,70.", "hint": ""},
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de +18 % ?", "a": ["1,18"], "k": "num", "why": "1 + 0,18 = 1,18.", "hint": ""},
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de –5 % ?", "a": ["0,95"], "k": "num", "why": "1 – 0,05 = 0,95.", "hint": ""},
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de +5,5 % ?", "a": ["1,055"], "k": "num", "why": "1 + 0,055 = 1,055.", "hint": ""},
    {"t": "text", "p": "Quel est le coefficient multiplicateur d’une variation de –12,5 % ?", "a": ["0,875"], "k": "num", "why": "1 – 0,125 = 0,875.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 1,45 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["45"], "k": "num", "why": "1,45 – 1 = 0,45 soit +45 %.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 0,80 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["-20"], "k": "num", "why": "0,80 – 1 = -0,2 soit –20 %.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 1,30 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["30"], "k": "num", "why": "1,30 – 1 = 0,3 soit +30 %.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 1,03 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["3"], "k": "num", "why": "1,03 – 1 = 0,03 soit +3 %.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 0,65 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["-35"], "k": "num", "why": "0,65 – 1 = -0,35 soit –35 %.", "hint": ""},
    {"t": "text", "p": "Un coefficient multiplicateur de 0,35 correspond à une variation de combien de % ? (écris le nombre ; mets – devant si c’est une baisse)", "a": ["-65"], "k": "num", "why": "0,35 – 1 = -0,65 soit –65 %.", "hint": ""}
   ]},
   {"id": "pct-a-5", "title": "Calculer un taux", "intro": "Taux = (partie : total) × 100.", "q": [
    {"t": "text", "p": "Une classe de 31 élèves compte 14 garçons. Quel pourcentage de garçons ? (arrondi au centième)", "a": ["45,16"], "k": "num", "why": "14 : 31 × 100 = 45,16 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Même classe : pourcentage de filles (17 filles) ? (arrondi au centième)", "a": ["54,84"], "k": "num", "why": "17 : 31 × 100 = 54,84 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Un élevage de 2 548 poules compte 637 poules malades. Quel pourcentage de poules malades ?", "a": ["25,00"], "k": "num", "why": "637 : 2548 × 100 = 25,00 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Une remise de 9,80 € sur un prix initial de 245 €. Quel pourcentage ?", "a": ["4,00"], "k": "num", "why": "9.8 : 245 × 100 = 4,00 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Un rabais de 43,80 € sur un prix initial de 365 €. Quel pourcentage ?", "a": ["12,00"], "k": "num", "why": "43.8 : 365 × 100 = 12,00 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Un escompte de 4,97 € sur un prix initial de 284 €. Quel pourcentage ?", "a": ["1,75"], "k": "num", "why": "4.97 : 284 × 100 = 1,75 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Au Louvre : 8 525 milliers de visiteurs sur 17 679 milliers en tout. Quel pourcentage ? (arrondi au centième)", "a": ["48,22"], "k": "num", "why": "8525 : 17679 × 100 = 48,22 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "À Orsay : 3 440 milliers de visiteurs sur 17 679. Quel pourcentage ? (arrondi au centième)", "a": ["19,46"], "k": "num", "why": "3440 : 17679 × 100 = 19,46 %.", "hint": "", "u": "%"}
   ]},
   {"id": "pct-a-6", "title": "Retrouver la valeur initiale", "intro": "Valeur initiale = valeur finale : coefficient.", "q": [
    {"t": "text", "p": "Une voiture coûte 12 800 € après une hausse de 2,4 %. Prix avant la hausse ?", "a": ["12 500"], "k": "num", "why": "Avant = après : 1,024. 12800 : 1,024 ≈ 12 500.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un impôt foncier augmenté de 20 % passe à 846 €. Montant avant l’augmentation ?", "a": ["705"], "k": "num", "why": "Avant = après : 1,2. 846 : 1,2 ≈ 705.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un ouvrier gagne 1 212 € après une augmentation de 3,5 %. Ancien salaire ? (arrondi au centième)", "a": ["1 171,01"], "k": "num", "why": "Avant = après : 1,035. 1212 : 1,035 ≈ 1 171,01.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un meuble est vendu 735 €, avec 57 % de majoration sur le prix d’achat. Prix d’achat ? (arrondi au centième)", "a": ["468,15"], "k": "num", "why": "Avant = après : 1,57. 735 : 1,57 ≈ 468,15.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un costume est vendu 290 € avec 40 % de bénéfice. Coût de revient ? (arrondi au centième)", "a": ["207,14"], "k": "num", "why": "Avant = après : 1,4. 290 : 1,4 ≈ 207,14.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un appartement coûte 169 990 € frais d’agence (8 %) inclus. Prix hors frais ? (arrondi au centième)", "a": ["157 398,15"], "k": "num", "why": "Avant = après : 1,08. 169990 : 1,08 ≈ 157 398,15.", "hint": "", "u": "€"},
    {"t": "text", "p": "Après une réduction de 20 %, un article coûte 48 €. Prix avant la réduction ?", "a": ["60"], "k": "num", "why": "Avant = après : 0,8. 48 : 0,8 ≈ 60.", "hint": "", "u": "€"},
    {"t": "text", "p": "Après une réduction de 15 %, un article coûte 85 €. Prix avant la réduction ?", "a": ["100"], "k": "num", "why": "Avant = après : 0,85. 85 : 0,85 ≈ 100.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-a-7", "title": "Problèmes mélangés", "intro": "Choisis le bon coefficient, étape par étape.", "q": [
    {"t": "text", "p": "On dispose de 5 000 €. Placement 1 : 2 000 € à 9 % et 3 000 € à 11 %. Quelle somme totale après un an ?", "a": ["5 510"], "k": "num", "why": "2 180 + 3 330 = 5 510 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Placement 2 : 5 000 € à 10 %. Quelle somme après un an ?", "a": ["5 500"], "k": "num", "why": "5 000 × 1,10 = 5 500 €. Le placement 1 est plus avantageux.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un prix augmente de 10 %, puis diminue de 10 %. Le prix de départ est 200 €. Quel est le prix final ?", "a": ["198"], "k": "num", "why": "200 × 1,1 × 0,9 = 198 € : on ne retrouve pas 200 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un prix de 80 € baisse de 25 %, puis augmente de 25 %. Prix final ?", "a": ["75"], "k": "num", "why": "80 × 0,75 × 1,25 = 75 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article perd 30 % de sa valeur la 1re année (15 000 €), puis 10 % la 2e année. Valeur après 2 ans ?", "a": ["9 450"], "k": "num", "why": "15 000 × 0,7 × 0,9 = 9 450 €.", "hint": "", "u": "€"}
   ]}
  ]},
  {"id": "pct-b", "letter": "B", "title": "Pourcentages commerciaux", "series": [
   {"id": "pct-b-1", "title": "La TVA : calculer", "intro": "TTC = HT × (1 + taux). TVA = HT × taux.", "q": [
    {"t": "multi", "p": "Montant HT : 1 200 €, TVA 20 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "240,00"}, {"l": "TTC (€)", "a": "1 440,00"}], "layout": "row", "show": "240,00 TVA (€) ; 1 440,00 TTC (€)", "why": "TVA = 1 200 × 20 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 1 500 €, TVA 10 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "150,00"}, {"l": "TTC (€)", "a": "1 650,00"}], "layout": "row", "show": "150,00 TVA (€) ; 1 650,00 TTC (€)", "why": "TVA = 1 500 × 10 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 250 €, TVA 20 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "50,00"}, {"l": "TTC (€)", "a": "300,00"}], "layout": "row", "show": "50,00 TVA (€) ; 300,00 TTC (€)", "why": "TVA = 250 × 20 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 750 €, TVA 10 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "75,00"}, {"l": "TTC (€)", "a": "825,00"}], "layout": "row", "show": "75,00 TVA (€) ; 825,00 TTC (€)", "why": "TVA = 750 × 10 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 840 €, TVA 20 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "168,00"}, {"l": "TTC (€)", "a": "1 008,00"}], "layout": "row", "show": "168,00 TVA (€) ; 1 008,00 TTC (€)", "why": "TVA = 840 × 20 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 650 €, TVA 20 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "130,00"}, {"l": "TTC (€)", "a": "780,00"}], "layout": "row", "show": "130,00 TVA (€) ; 780,00 TTC (€)", "why": "TVA = 650 × 20 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 845,45 €, TVA 10 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "84,55"}, {"l": "TTC (€)", "a": "930,00"}], "layout": "row", "show": "84,55 TVA (€) ; 930,00 TTC (€)", "why": "TVA = 845,45 × 10 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 950 €, TVA 20 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "190,00"}, {"l": "TTC (€)", "a": "1 140,00"}], "layout": "row", "show": "190,00 TVA (€) ; 1 140,00 TTC (€)", "why": "TVA = 950 × 20 : 100 ; TTC = HT + TVA.", "z": false},
    {"t": "multi", "p": "Montant HT : 400 €, TVA 5,5 %. Calcule le montant de la TVA et le TTC (arrondis au centime).", "f": [{"l": "TVA (€)", "a": "22,00"}, {"l": "TTC (€)", "a": "422,00"}], "layout": "row", "show": "22,00 TVA (€) ; 422,00 TTC (€)", "why": "TVA = 400 × 5,5 : 100 ; TTC = HT + TVA.", "z": false}
   ]},
   {"id": "pct-b-2", "title": "De TTC à HT", "intro": "HT = TTC : (1 + taux).", "q": [
    {"t": "text", "p": "Un article coûte 1 440 € TTC (TVA 20 %). Quel est son prix HT ? (arrondi au centime)", "a": ["1 200,00"], "k": "num", "why": "HT = TTC : 1,2 ≈ 1 200,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 1 650 € TTC (TVA 10 %). Quel est son prix HT ? (arrondi au centime)", "a": ["1 500,00"], "k": "num", "why": "HT = TTC : 1,1 ≈ 1 500,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 300 € TTC (TVA 20 %). Quel est son prix HT ? (arrondi au centime)", "a": ["250,00"], "k": "num", "why": "HT = TTC : 1,2 ≈ 250,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 930 € TTC (TVA 10 %). Quel est son prix HT ? (arrondi au centime)", "a": ["845,45"], "k": "num", "why": "HT = TTC : 1,1 ≈ 845,45.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 1 008 € TTC (TVA 20 %). Quel est son prix HT ? (arrondi au centime)", "a": ["840,00"], "k": "num", "why": "HT = TTC : 1,2 ≈ 840,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 1 140 € TTC (TVA 20 %). Quel est son prix HT ? (arrondi au centime)", "a": ["950,00"], "k": "num", "why": "HT = TTC : 1,2 ≈ 950,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 211 € TTC (TVA 5,5 %). Quel est son prix HT ? (arrondi au centime)", "a": ["200,00"], "k": "num", "why": "HT = TTC : 1,055 ≈ 200,00.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article coûte 120 € TTC (TVA 20 %). Quel est son prix HT ? (arrondi au centime)", "a": ["100,00"], "k": "num", "why": "HT = TTC : 1,2 ≈ 100,00.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-b-3", "title": "Une facture complète", "intro": "Calcule HT, TVA, TTC puis la remise.", "q": [
    {"t": "text", "p": "Facture : main-d’œuvre 8,50 h à 18,20 €/h et 8,50 h à 16,50 €/h. Total HT de la main-d’œuvre ?", "a": ["294,95"], "k": "num", "why": "154,70 + 140,25 = 294,95 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Matériaux : 800 briques à 0,15 € et 5 sacs de ciment à 8,20 €. Total HT des matériaux ?", "a": ["161,00"], "k": "num", "why": "120 + 41 = 161 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "TVA 20 % sur la main-d’œuvre (294,95 € HT). Montant de la TVA ?", "a": ["58,99"], "k": "num", "why": "294,95 × 0,20 = 58,99 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Total de la facture TTC (main-d’œuvre + matériaux, TVA 20 %) ?", "a": ["547,14"], "k": "num", "why": "(294,95 + 161) × 1,20 = 547,14 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une remise générale de 5 % s’applique sur 547,14 €. Net à payer ? (arrondi au centime)", "a": ["519,78"], "k": "num", "why": "547,14 × 0,95 ≈ 519,78 €.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-b-4", "title": "Remises et escomptes", "intro": "Les remises successives se multiplient.", "q": [
    {"t": "text", "p": "Un article à 200 € subit deux remises successives : 10 % puis 5 %. Prix final ?", "a": ["171"], "k": "num", "why": "200 × 0,9 × 0,95 = 171 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Remise de 20 % puis remise de 10 % sur un article à 150 €. Prix final ?", "a": ["108"], "k": "num", "why": "150 × 0,8 × 0,9 = 108 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Deux remises successives de 10 % et 10 % équivalent à une seule remise de combien de % ?", "a": ["19"], "k": "num", "why": "0,9 × 0,9 = 0,81 : soit –19 %, et non –20 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Un client paie 2 000 € HT avec un escompte de 2 % pour paiement comptant. Somme à payer ?", "a": ["1 960"], "k": "num", "why": "2 000 × 0,98 = 1 960 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un article à 80 € HT subit une remise de 15 % puis la TVA à 20 %. Prix TTC ?", "a": ["81,60"], "k": "num", "why": "80 × 0,85 × 1,2 = 81,60 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Prix de vente TTC : 360 €. Quel est le prix HT (TVA 20 %) ?", "a": ["300"], "k": "num", "why": "360 : 1,2 = 300 €.", "hint": "", "u": "€"}
   ]}
  ]},
  {"id": "pct-c", "letter": "C", "title": "Salaire et fiche de paie", "series": [
   {"id": "pct-c-1", "title": "Du brut au net", "intro": "Net = brut × (1 − taux de cotisations).", "q": [
    {"t": "text", "p": "Salaire brut : 2 000 €. Cotisations salariales : 22 % du brut. Quel est le salaire net ?", "a": ["1560"], "k": "num", "why": "2 000 × 0,78 = 1 560 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaire brut : 1 800 €. Cotisations : 23 %. Quel est le salaire net ?", "a": ["1386"], "k": "num", "why": "1 800 × 0,77 = 1 386 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaire net : 1 404 €, avec 22 % de cotisations. Quel était le brut ?", "a": ["1800"], "k": "num", "why": "On divise par 0,78 : 1 404 : 0,78 = 1 800 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire brut : 12 €, pour 151,67 heures par mois. Quel est le salaire brut mensuel ?", "a": ["1820,04"], "k": "num", "why": "12 × 151,67 = 1 820,04 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un salaire brut de 1 750 € augmente de 3 %. Quel est le nouveau brut ?", "a": ["1802,5"], "k": "num", "why": "1 750 × 1,03 = 1 802,50 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Brut 2 500 €, net 1 950 €. Quel pourcentage du brut représentent les cotisations ?", "a": ["22"], "k": "num", "why": "2 500 − 1 950 = 550 € ; 550 : 2 500 × 100 = 22 %.", "hint": "", "u": "%"},
    {"t": "text", "p": "Une prime de 150 € s’ajoute à un salaire de base de 1 850 € brut. Quel est le brut total ?", "a": ["2000"], "k": "num", "why": "1 850 + 150 = 2 000 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaire brut annuel : 25 200 €, sur 12 mois. Quel est le brut mensuel ?", "a": ["2100"], "k": "num", "why": "25 200 : 12 = 2 100 €.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-c-2", "title": "Heures supplémentaires et majorations", "intro": "Majoration de 25 % : × 1,25 ; de 50 % : × 1,5.", "q": [
    {"t": "text", "p": "Taux horaire : 12 €. Une heure supplémentaire est majorée de 25 %. Combien est-elle payée ?", "a": ["15"], "k": "num", "why": "12 × 1,25 = 15 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire : 12 €. Combien sont payées 4 heures supplémentaires majorées de 25 % ?", "a": ["60"], "k": "num", "why": "15 € × 4 = 60 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire : 14 €. Combien sont payées 3 heures majorées de 50 % ?", "a": ["63"], "k": "num", "why": "14 × 1,5 = 21 € ; 21 × 3 = 63 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire : 11,80 €. Une semaine de 39 h : les 4 heures au-delà de 35 h sont majorées de 25 %. Combien rapportent ces 4 heures ?", "a": ["59"], "k": "num", "why": "11,80 × 1,25 = 14,75 € ; 14,75 × 4 = 59 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire : 12 €. Une semaine de 45 h : 8 heures à + 25 %, puis 2 heures à + 50 %. Combien rapportent ces 10 heures supplémentaires ?", "a": ["156"], "k": "num", "why": "8 × 15 = 120 € et 2 × 18 = 36 € : 156 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Salaire brut mensuel : 1 820,04 € pour 151,67 heures. Quel est le taux horaire ?", "a": ["12"], "k": "num", "why": "1 820,04 : 151,67 = 12 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une heure de nuit est majorée de 20 %, sur un taux de 13 €. Combien est-elle payée ?", "a": ["15,6"], "k": "num", "why": "13 × 1,2 = 15,60 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Taux horaire : 12,50 €. 6 heures de dimanche majorées de 100 %. Combien sont-elles payées ?", "a": ["150"], "k": "num", "why": "+ 100 % = × 2 ; 12,50 × 2 × 6 = 150 €.", "hint": "", "u": "€"}
   ]},
   {"id": "pct-c-3", "title": "Congés et situations", "intro": "Compare toujours sur la même durée : le mois ou l’année.", "q": [
    {"t": "text", "p": "Un salarié acquiert 2,5 jours de congés payés par mois travaillé. Combien de jours après 6 mois ?", "a": ["15"], "k": "num", "why": "2,5 × 6 = 15 jours.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Avec 2,5 jours de congés par mois, combien de jours pour une année complète (12 mois) ?", "a": ["30"], "k": "num", "why": "2,5 × 12 = 30 jours ouvrables, soit 5 semaines.", "hint": "", "u": "jours"},
    {"t": "choice", "p": "Au quotidien : quelle offre rapporte le plus sur un an ? A : 1 900 € brut par mois. B : 1 750 € brut par mois, avec un 13e mois.", "o": ["l’offre A", "l’offre B", "elles sont égales"], "c": [0], "multi": false, "why": "A : 1 900 × 12 = 22 800 €. B : 1 750 × 13 = 22 750 €. L’offre A rapporte 50 € de plus."},
    {"t": "text", "p": "Au quotidien : ton salaire net est de 1 560 € et ton loyer de 520 €. Quel pourcentage du salaire part dans le loyer ? (arrondi au centième)", "a": ["33,33"], "k": "num", "why": "520 : 1 560 × 100 ≈ 33,33 %, un tiers du salaire.", "hint": "", "u": "%"},
    {"t": "text", "p": "Au travail : un employeur verse 2 000 € brut. Ses propres cotisations (charges patronales) représentent environ 42 % du brut. Combien coûte ce salarié par mois ?", "a": ["2840"], "k": "num", "why": "2 000 × 1,42 = 2 840 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Au travail : une prime d’objectif représente 5 % d’un chiffre d’affaires de 18 000 €. Quel est son montant ?", "a": ["900"], "k": "num", "why": "18 000 × 0,05 = 900 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Au travail : un intérimaire touche une indemnité de fin de mission de 10 % sur 3 200 € brut. Combien touche-t-il ?", "a": ["320"], "k": "num", "why": "3 200 × 0,10 = 320 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Au travail : un salaire passe de 1 900 € à 1 976 € brut. De quel pourcentage a-t-il augmenté ?", "a": ["4"], "k": "num", "why": "Hausse : 76 € ; 76 : 1 900 × 100 = 4 %.", "hint": "", "u": "%"}
   ]}
  ]},
  {"id": "pct-d", "letter": "D", "title": "Épargne, intérêts et crédit", "series": [
   {"id": "pct-d-1", "title": "Intérêts simples", "intro": "Intérêts = capital × taux : 100 × durée en années.", "q": [
    {"t": "text", "p": "Intérêts simples : 1 000 € placés à 3 % par an pendant un an. Combien d’intérêts ?", "a": ["30"], "k": "num", "why": "1 000 × 3 : 100 × 1 = 30,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts simples : 2 500 € placés à 2 % par an pendant un an. Combien d’intérêts ?", "a": ["50"], "k": "num", "why": "2 500 × 2 : 100 × 1 = 50,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts simples : 4 000 € placés à 1,5 % par an pendant 2 ans. Combien d’intérêts ?", "a": ["120"], "k": "num", "why": "4 000 × 1,5 : 100 × 2 = 120,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts simples : 800 € placés à 3 % par an pendant 6 mois. Combien d’intérêts ?", "a": ["12"], "k": "num", "why": "800 × 3 : 100 × 0,5 = 12,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts simples : 5 000 € placés à 2,5 % par an pendant 3 ans. Combien d’intérêts ?", "a": ["375"], "k": "num", "why": "5 000 × 2,5 : 100 × 3 = 375,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts simples : 1 200 € placés à 3 % par an pendant 9 mois. Combien d’intérêts ?", "a": ["27"], "k": "num", "why": "1 200 × 3 : 100 × 0,75 = 27,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "3 000 € placés à 4 % pendant un an, en intérêts simples. Quel est le capital à la fin ?", "a": ["3120"], "k": "num", "why": "Intérêts : 120 € ; 3 000 + 120 = 3 120 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un placement de 2 000 € a rapporté 60 € en un an. Quel était le taux ?", "a": ["3"], "k": "num", "why": "60 : 2 000 × 100 = 3 %.", "hint": "", "u": "%"}
   ]},
   {"id": "pct-d-2", "title": "Intérêts composés", "intro": "Chaque année, on multiplie par (1 + taux).", "q": [
    {"t": "text", "p": "Intérêts composés : 1 000 € placés à 5 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["1102,5"], "k": "num", "why": "Chaque année on multiplie par 1,05 : 1 000 × 1,05² ≈ 1 102,50 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 2 000 € placés à 3 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["2121,8"], "k": "num", "why": "Chaque année on multiplie par 1,03 : 2 000 × 1,03² ≈ 2 121,80 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 500 € placés à 10 % par an pendant 3 ans. Quel est le capital final ? (arrondi au centime)", "a": ["665,5"], "k": "num", "why": "Chaque année on multiplie par 1,1 : 500 × 1,1³ ≈ 665,50 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 10 000 € placés à 2 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["10404"], "k": "num", "why": "Chaque année on multiplie par 1,02 : 10 000 × 1,02² ≈ 10 404,00 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 1 500 € placés à 4 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["1622,4"], "k": "num", "why": "Chaque année on multiplie par 1,04 : 1 500 × 1,04² ≈ 1 622,40 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 3 000 € placés à 1 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["3060,3"], "k": "num", "why": "Chaque année on multiplie par 1,01 : 3 000 × 1,01² ≈ 3 060,30 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Intérêts composés : 4 000 € placés à 2,5 % par an pendant 2 ans. Quel est le capital final ? (arrondi au centime)", "a": ["4202,5"], "k": "num", "why": "Chaque année on multiplie par 1,025 : 4 000 × 1,025² ≈ 4 202,50 €.", "hint": "", "u": "€"},
    {"t": "choice", "p": "1 000 € à 5 % pendant 3 ans : quel placement rapporte le plus ?", "o": ["les intérêts composés", "les intérêts simples", "ils rapportent autant"], "c": [0], "multi": false, "why": "Simples : 1 000 + 3 × 50 = 1 150 €. Composés : 1 000 × 1,05³ ≈ 1 157,63 €. Les intérêts composés rapportent aussi des intérêts."}
   ]},
   {"id": "pct-d-3", "title": "Crédit et paiement en plusieurs fois", "intro": "Coût du crédit = total remboursé − somme empruntée.", "q": [
    {"t": "text", "p": "On emprunte 5 000 €, remboursés en 24 mensualités de 225 €. Combien coûte le crédit ?", "a": ["400"], "k": "num", "why": "24 × 225 = 5 400 € remboursés ; 5 400 − 5 000 = 400 € de coût.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un achat de 1 000 € est payé en 12 mensualités de 90 €. Combien coûte ce paiement à crédit ?", "a": ["80"], "k": "num", "why": "12 × 90 = 1 080 € ; 1 080 − 1 000 = 80 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un achat de 360 € en 4 fois sans frais. Montant de chaque versement ?", "a": ["90"], "k": "num", "why": "360 : 4 = 90 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un achat de 600 € en 3 fois, avec 1,5 % de frais sur le total. Montant de chaque versement ?", "a": ["203"], "k": "num", "why": "600 × 1,015 = 609 € ; 609 : 3 = 203 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Une voiture à 12 000 € : tu verses un apport de 20 %. Combien dois-tu emprunter ?", "a": ["9600"], "k": "num", "why": "12 000 × 0,80 = 9 600 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Au travail : une entreprise emprunte 20 000 €, remboursés en 60 mensualités de 360 €. Combien coûte le crédit ?", "a": ["1600"], "k": "num", "why": "60 × 360 = 21 600 € ; 21 600 − 20 000 = 1 600 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Au travail : louer un photocopieur coûte 48 mensualités de 85 €. L’acheter coûte 3 500 €. Combien la location coûte-t-elle de plus ?", "a": ["580"], "k": "num", "why": "48 × 85 = 4 080 € ; 4 080 − 3 500 = 580 €.", "hint": "", "u": "€"},
    {"t": "text", "p": "Un découvert de 300 € dure 10 jours, au taux de 18 % par an (sur 365 jours). Combien coûtent les agios ? (arrondi au centime)", "a": ["1,48"], "k": "num", "why": "300 × 0,18 × 10 : 365 ≈ 1,48 €.", "hint": "", "u": "€"}
   ]}
  ]}
  ],
  "tests": [
   {"id": "pct-1", "title": "Test 8 – Pourcentages", "desc": "Appliquer un pourcentage, augmenter, réduire, calculer un taux.", "sections": [
    {"id": "a", "title": "Appliquer un pourcentage", "module": "pct-a", "q": [
     {"t": "text", "p": "Sur une tablette de 200 g de chocolat : noisettes 15 %. Masse de noisettes ?", "a": ["30"], "k": "num", "why": "", "hint": "", "u": "g"},
     {"t": "text", "p": "Raisins secs : 12 %. Masse ?", "a": ["24"], "k": "num", "why": "", "hint": "", "u": "g"},
     {"t": "text", "p": "Cacao : 32 %. Masse ?", "a": ["64"], "k": "num", "why": "", "hint": "", "u": "g"}
    ]},
    {"id": "b", "title": "Augmenter et réduire", "module": "pct-a", "q": [
     {"t": "text", "p": "Un concessionnaire augmente de 4 % le prix d’une voiture à 9 500 €. Nouveau prix ?", "a": ["9 880,00"], "k": "num", "why": "Coefficient 1,04 : 9500 × 1,04 = 9 880,00.", "hint": "", "u": "€"},
     {"t": "text", "p": "Même augmentation de 4 % : voiture à 12 450 €. Nouveau prix ?", "a": ["12 948,00"], "k": "num", "why": "Coefficient 1,04 : 12450 × 1,04 = 12 948,00.", "hint": "", "u": "€"},
     {"t": "text", "p": "Même augmentation de 4 % : voiture à 13 800 €. Nouveau prix ?", "a": ["14 352,00"], "k": "num", "why": "Coefficient 1,04 : 13800 × 1,04 = 14 352,00.", "hint": "", "u": "€"},
     {"t": "text", "p": "Le nombre de visiteurs a diminué de 20 % par rapport à 1 430. Combien cette année ?", "a": ["1 144"], "k": "num", "why": "Coefficient 0,8 : 1430 × 0,8 = 1 144.", "hint": "", "u": "visiteurs"},
     {"t": "text", "p": "Une commande de 950 € est majorée de 3 % de frais de port. Montant total ?", "a": ["978,50"], "k": "num", "why": "Coefficient 1,03 : 950 × 1,03 = 978,50.", "hint": "", "u": "€"},
     {"t": "text", "p": "Un costume affiché 250 € bénéficie d’une remise de 4 %. Prix payé ?", "a": ["240,00"], "k": "num", "why": "Coefficient 0,96 : 250 × 0,96 = 240,00.", "hint": "", "u": "€"}
    ]},
    {"id": "c", "title": "Calculer un taux", "module": "pct-a", "q": [
     {"t": "text", "p": "Dans un élevage de 2 548 poules, 637 sont malades. Quel pourcentage ?", "a": ["25,00"], "k": "num", "why": "637 : 2548 × 100 = 25,00 %.", "hint": "", "u": "%"}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-pct", "title": "Évaluation – Pourcentages", "desc": "Soldes, loyer, épargne, TVA, marges, remises et salaires.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "pct-a", "q": [
     {"t": "text", "p": "Un jean à 60 € est soldé à − 30 %. Quel est son nouveau prix ?", "a": ["42"], "k": "num", "why": "60 × 0,70 = 42 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Ton loyer de 650 € augmente de 2 %. Quel est le nouveau loyer ?", "a": ["663"], "k": "num", "why": "650 × 1,02 = 663 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Sur 25 questions, tu as 20 bonnes réponses. Quel est ton pourcentage de réussite ?", "a": ["80"], "k": "num", "why": "20 : 25 × 100 = 80 %.", "hint": "", "u": "%"},
     {"t": "text", "p": "Un livret d’épargne rapporte 3 % par an. Combien rapportent 1 500 € en un an ?", "a": ["45"], "k": "num", "why": "1 500 × 3 : 100 = 45 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Après une remise de 20 %, un canapé coûte 480 €. Quel était son prix avant la remise ?", "a": ["600"], "k": "num", "why": "On divise par le coefficient : 480 : 0,80 = 600 €.", "hint": "", "u": "€"},
     {"t": "choice", "p": "Un prix augmente de 10 %, puis baisse de 10 %. Par rapport au prix de départ, il est :", "o": ["plus bas", "égal", "plus haut"], "c": [0], "multi": false, "why": "× 1,10 puis × 0,90 = × 0,99 : il a baissé de 1 %."},
     {"t": "text", "p": "Au restaurant, l’addition est de 55 € HT, avec une TVA de 10 %. Combien paies-tu TTC ?", "a": ["60,5"], "k": "num", "why": "55 × 1,10 = 60,50 €.", "hint": "", "u": "€"}
    ]},
    {"id": "t", "title": "Au travail", "module": "pct-b", "q": [
     {"t": "text", "p": "Un magasin achète un article 40 € HT et ajoute une marge de 35 %. Quel est le prix de vente HT ?", "a": ["54"], "k": "num", "why": "40 × 1,35 = 54 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Un ordinateur est vendu 1 800 € TTC, avec une TVA de 20 %. Quel est son prix HT ?", "a": ["1500"], "k": "num", "why": "1 800 : 1,20 = 1 500 €.", "hint": "", "u": "€"},
     {"t": "multi", "p": "Une facture s’élève à 850 € HT, avec une TVA de 20 %. Calcule la TVA et le montant TTC.", "layout": "row", "f": [{"l": "TVA (€)", "a": "170"}, {"l": "TTC (€)", "a": "1020"}], "show": "170 € ; 1 020 €", "why": "TVA = 850 × 0,20 = 170 €. TTC = 850 + 170 = 1 020 €."},
     {"t": "text", "p": "Sur une commande de 2 000 € HT, le fournisseur accorde une remise de 10 %, puis un escompte de 2 %. Quel est le montant net HT ?", "a": ["1764"], "k": "num", "why": "2 000 × 0,90 = 1 800 €, puis 1 800 × 0,98 = 1 764 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Le chiffre d’affaires passe de 25 000 € à 27 500 €. De quel pourcentage a-t-il augmenté ?", "a": ["10"], "k": "num", "why": "Hausse : 2 500 €. 2 500 : 25 000 × 100 = 10 %.", "hint": "", "u": "%"},
     {"t": "text", "p": "Dans une entreprise de 240 salariés, 15 % travaillent à temps partiel. Combien de salariés cela représente-t-il ?", "a": ["36"], "k": "num", "why": "240 × 15 : 100 = 36 salariés.", "hint": "", "u": "salariés"},
     {"t": "text", "p": "Un salaire brut est de 2 000 €. Les cotisations retenues représentent 22 % du brut. Quel est le salaire net ?", "a": ["1560"], "k": "num", "why": "2 000 × 0,78 = 1 560 €.", "hint": "", "u": "€"}
    ]}
   ]}
  ]
 },
 {"id": "tps", "title": "Mesurer le temps", "letter": "h", "desc": "Heures, minutes, secondes : convertir et calculer avec des durées.", "modules": [
  {"id": "tps-a", "letter": "A", "title": "Mesurer le temps", "series": [
   {"id": "tps-a-1", "title": "Heures, minutes → minutes ou secondes", "intro": "1 h = 60 min ; 1 min = 60 s ; 1 h = 3 600 s.", "q": [
    {"t": "text", "p": "Convertis 4 h 15 min en minutes.", "a": ["255"], "k": "num", "why": "4 h 15 min : 4 × 60 + 15 = 255 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Convertis 5 h 20 min en minutes.", "a": ["320"], "k": "num", "why": "5 h 20 min : 5 × 60 + 20 = 320 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Convertis 11 h 36 min en minutes.", "a": ["696"], "k": "num", "why": "11 h 36 min : 11 × 60 + 36 = 696 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Convertis 6 h 18 min en minutes.", "a": ["378"], "k": "num", "why": "6 h 18 min : 6 × 60 + 18 = 378 min.", "hint": "", "u": "min"},
    {"t": "text", "p": "Convertis 1 h 50 min 15 s en secondes.", "a": ["6 615"], "k": "num", "why": "1 h 50 min 15 s = 6615 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 25 min 30 s en secondes.", "a": ["1 530"], "k": "num", "why": "25 min 30 s = 1530 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 4 min 50 s en secondes.", "a": ["290"], "k": "num", "why": "4 min 50 s = 290 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 1 h 10 min en secondes.", "a": ["4 200"], "k": "num", "why": "1 h 10 min = 4200 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 2 h 15 min 30 s en secondes.", "a": ["8 130"], "k": "num", "why": "2 h 15 min 30 s = 8130 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 2 h 30 min 20 s en secondes.", "a": ["9 020"], "k": "num", "why": "2 h 30 min 20 s = 9020 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 3 h 45 s en secondes.", "a": ["10 845"], "k": "num", "why": "3 h 45 s = 10845 s.", "hint": "", "u": "s"},
    {"t": "text", "p": "Convertis 4 h 30 min en secondes.", "a": ["16 200"], "k": "num", "why": "4 h 30 min = 16200 s.", "hint": "", "u": "s"}
   ]},
   {"id": "tps-a-2", "title": "Secondes → h, min, s", "intro": "Divise par 3 600, puis par 60.", "q": [
    {"t": "multi", "p": "Convertis 7 322 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "2"}, {"l": "s", "a": "2"}], "layout": "dur", "show": "2 h 2 min 2 s", "why": "7322 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 32 623 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "9"}, {"l": "min", "a": "3"}, {"l": "s", "a": "43"}], "layout": "dur", "show": "9 h 3 min 43 s", "why": "32623 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 42 625 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "11"}, {"l": "min", "a": "50"}, {"l": "s", "a": "25"}], "layout": "dur", "show": "11 h 50 min 25 s", "why": "42625 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 51 429 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "14"}, {"l": "min", "a": "17"}, {"l": "s", "a": "9"}], "layout": "dur", "show": "14 h 17 min 9 s", "why": "51429 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 56 123 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "15"}, {"l": "min", "a": "35"}, {"l": "s", "a": "23"}], "layout": "dur", "show": "15 h 35 min 23 s", "why": "56123 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 3 000 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "50"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "0 h 50 min 0 s", "why": "3000 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 285 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "4"}, {"l": "s", "a": "45"}], "layout": "dur", "show": "0 h 4 min 45 s", "why": "285 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true},
    {"t": "multi", "p": "Convertis 100 secondes en heures, minutes, secondes.", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "1"}, {"l": "s", "a": "40"}], "layout": "dur", "show": "0 h 1 min 40 s", "why": "100 : 3 600 → heures ; le reste : 60 → minutes ; le dernier reste : secondes.", "z": true}
   ]},
   {"id": "tps-a-3", "title": "Jusqu’aux jours", "intro": "1 jour = 24 heures.", "q": [
    {"t": "multi", "p": "Convertis 9 322 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "0"}, {"l": "h", "a": "2"}, {"l": "min", "a": "35"}, {"l": "s", "a": "22"}], "layout": "dur", "show": "0 j 2 h 35 min 22 s", "why": "1 jour = 24 h = 86 400 s.", "z": true},
    {"t": "multi", "p": "Convertis 106 123 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "1"}, {"l": "h", "a": "5"}, {"l": "min", "a": "28"}, {"l": "s", "a": "43"}], "layout": "dur", "show": "1 j 5 h 28 min 43 s", "why": "1 jour = 24 h = 86 400 s.", "z": true},
    {"t": "multi", "p": "Convertis 62 200 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "0"}, {"l": "h", "a": "17"}, {"l": "min", "a": "16"}, {"l": "s", "a": "40"}], "layout": "dur", "show": "0 j 17 h 16 min 40 s", "why": "1 jour = 24 h = 86 400 s.", "z": true},
    {"t": "multi", "p": "Convertis 506 277 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "5"}, {"l": "h", "a": "20"}, {"l": "min", "a": "37"}, {"l": "s", "a": "57"}], "layout": "dur", "show": "5 j 20 h 37 min 57 s", "why": "1 jour = 24 h = 86 400 s.", "z": true},
    {"t": "multi", "p": "Convertis 70 278 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "0"}, {"l": "h", "a": "19"}, {"l": "min", "a": "31"}, {"l": "s", "a": "18"}], "layout": "dur", "show": "0 j 19 h 31 min 18 s", "why": "1 jour = 24 h = 86 400 s.", "z": true}
   ]},
   {"id": "tps-a-4", "title": "Additionner des durées", "intro": "Additionne unité par unité, puis convertis.", "q": [
    {"t": "multi", "p": "Calcule : 2 h 35 min + 3 h 15 min", "f": [{"l": "h", "a": "5"}, {"l": "min", "a": "50"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "5 h 50 min 0 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 4 h 55 min + 1 h 25 min", "f": [{"l": "h", "a": "6"}, {"l": "min", "a": "20"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "6 h 20 min 0 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 36 min 25 s + 12 min 45 s", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "49"}, {"l": "s", "a": "10"}], "layout": "dur", "show": "0 h 49 min 10 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 5 h 35 min 45 s + 2 h 50 min 40 s", "f": [{"l": "h", "a": "8"}, {"l": "min", "a": "26"}, {"l": "s", "a": "25"}], "layout": "dur", "show": "8 h 26 min 25 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 2 h 50 s + 1 h 40 min 35 s", "f": [{"l": "h", "a": "3"}, {"l": "min", "a": "41"}, {"l": "s", "a": "25"}], "layout": "dur", "show": "3 h 41 min 25 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 3 h 45 min + 2 h 35 min 45 s", "f": [{"l": "h", "a": "6"}, {"l": "min", "a": "20"}, {"l": "s", "a": "45"}], "layout": "dur", "show": "6 h 20 min 45 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 1 h 45 min 50 s + 50 min 45 s", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "36"}, {"l": "s", "a": "35"}], "layout": "dur", "show": "2 h 36 min 35 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 3 h 55 min 50 s + 50 min 40 s", "f": [{"l": "h", "a": "4"}, {"l": "min", "a": "46"}, {"l": "s", "a": "30"}], "layout": "dur", "show": "4 h 46 min 30 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 50 min + 45 min 45 s", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "35"}, {"l": "s", "a": "45"}], "layout": "dur", "show": "1 h 35 min 45 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true}
   ]},
   {"id": "tps-a-5", "title": "Soustraire des durées", "intro": "Emprunte à l’unité supérieure si besoin.", "q": [
    {"t": "multi", "p": "Calcule : 3 h 45 min 50 s – 1 h 25 min 25 s", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "20"}, {"l": "s", "a": "25"}], "layout": "dur", "show": "2 h 20 min 25 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 6 h 15 min – 2 h 50 min", "f": [{"l": "h", "a": "3"}, {"l": "min", "a": "25"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "3 h 25 min 0 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 5 h 20 s – 45 min", "f": [{"l": "h", "a": "4"}, {"l": "min", "a": "15"}, {"l": "s", "a": "20"}], "layout": "dur", "show": "4 h 15 min 20 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 3 h 35 s – 55 min 50 s", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "4"}, {"l": "s", "a": "45"}], "layout": "dur", "show": "2 h 4 min 45 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 4 h 20 min – 1 h 40 min 25 s", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "39"}, {"l": "s", "a": "35"}], "layout": "dur", "show": "2 h 39 min 35 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
    {"t": "multi", "p": "Calcule : 4 h 30 s – 1 h 35 min 40 s", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "24"}, {"l": "s", "a": "50"}], "layout": "dur", "show": "2 h 24 min 50 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true}
   ]},
   {"id": "tps-a-6", "title": "Multiplier une durée", "intro": "Multiplie chaque unité puis convertis.", "q": [
    {"t": "multi", "p": "Calcule : 1 h 15 min × 3", "f": [{"l": "h", "a": "3"}, {"l": "min", "a": "45"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "3 h 45 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 7 min 20 s × 5", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "36"}, {"l": "s", "a": "40"}], "layout": "dur", "show": "0 h 36 min 40 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 1 h 20 min 15 s × 4", "f": [{"l": "h", "a": "5"}, {"l": "min", "a": "21"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "5 h 21 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 15 s × 4", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "1"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "0 h 1 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 20 min × 4", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "20"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "1 h 20 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 2 h 12 min × 5", "f": [{"l": "h", "a": "11"}, {"l": "min", "a": "0"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "11 h 0 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
    {"t": "multi", "p": "Calcule : 2 h 24 min × 12", "f": [{"l": "h", "a": "28"}, {"l": "min", "a": "48"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "28 h 48 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true}
   ]},
   {"id": "tps-a-7", "title": "Diviser une durée", "intro": "Divise, convertis le reste dans l’unité suivante.", "q": [
    {"t": "multi", "p": "Calcule : 7 h 12 min 43 s : 3  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "24"}, {"l": "s", "a": "14"}], "layout": "dur", "show": "2 h 24 min 14 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true},
    {"t": "multi", "p": "Calcule : 9 h 41 min 33 s : 4  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "25"}, {"l": "s", "a": "23"}], "layout": "dur", "show": "2 h 25 min 23 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true},
    {"t": "multi", "p": "Calcule : 5 h 58 min 27 s : 2  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "59"}, {"l": "s", "a": "13"}], "layout": "dur", "show": "2 h 59 min 13 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true},
    {"t": "multi", "p": "Calcule : 7 h 37 min 45 s : 5  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "31"}, {"l": "s", "a": "33"}], "layout": "dur", "show": "1 h 31 min 33 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true},
    {"t": "multi", "p": "Calcule : 6 h 30 min : 6  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "5"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "1 h 5 min 0 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true}
   ]},
   {"id": "tps-a-8", "title": "Heures et centièmes d’heure", "intro": "1 min = 1/60 h. 15 min = 0,25 h.", "q": [
    {"t": "text", "p": "Convertis 9 h 45 min en heures décimales (arrondi au centième).", "a": ["9,75"], "k": "num", "why": "45 : 60 = 0,75 h, donc 9,75 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 10 h 50 min en heures décimales (arrondi au centième).", "a": ["10,83"], "k": "num", "why": "50 : 60 = 0,83 h, donc 10,83 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 6 h 30 min en heures décimales (arrondi au centième).", "a": ["6,50"], "k": "num", "why": "30 : 60 = 0,50 h, donc 6,50 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 2 h 20 min en heures décimales (arrondi au centième).", "a": ["2,33"], "k": "num", "why": "20 : 60 = 0,33 h, donc 2,33 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 4 h 3 min en heures décimales (arrondi au centième).", "a": ["4,05"], "k": "num", "why": "3 : 60 = 0,05 h, donc 4,05 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 11 h 22 min en heures décimales (arrondi au centième).", "a": ["11,37"], "k": "num", "why": "22 : 60 = 0,37 h, donc 11,37 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 1 h 28 min en heures décimales (arrondi au centième).", "a": ["1,47"], "k": "num", "why": "28 : 60 = 0,47 h, donc 1,47 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 5 h 15 min en heures décimales (arrondi au centième).", "a": ["5,25"], "k": "num", "why": "15 : 60 = 0,25 h, donc 5,25 h.", "hint": "", "u": "h"},
    {"t": "text", "p": "Convertis 8 h 10 min en heures décimales (arrondi au centième).", "a": ["8,17"], "k": "num", "why": "10 : 60 = 0,17 h, donc 8,17 h.", "hint": "", "u": "h"},
    {"t": "multi", "p": "Convertis 11,5 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "11"}, {"l": "min", "a": "30"}], "layout": "dur", "show": "11 h 30 min", "why": "0,5 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 3,25 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "3"}, {"l": "min", "a": "15"}], "layout": "dur", "show": "3 h 15 min", "why": "0,25 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 10,7 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "10"}, {"l": "min", "a": "42"}], "layout": "dur", "show": "10 h 42 min", "why": "0,7 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 4,68 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "4"}, {"l": "min", "a": "41"}], "layout": "dur", "show": "4 h 41 min", "why": "0,68 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 7,15 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "7"}, {"l": "min", "a": "9"}], "layout": "dur", "show": "7 h 9 min", "why": "0,15 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 4,8 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "4"}, {"l": "min", "a": "48"}], "layout": "dur", "show": "4 h 48 min", "why": "0,8 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 2,2 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "12"}], "layout": "dur", "show": "2 h 12 min", "why": "0,2 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 5,33 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "5"}, {"l": "min", "a": "20"}], "layout": "dur", "show": "5 h 20 min", "why": "0,33 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 9,42 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "9"}, {"l": "min", "a": "25"}], "layout": "dur", "show": "9 h 25 min", "why": "0,42 h × 60 = minutes.", "z": true},
    {"t": "multi", "p": "Convertis 5,3 h en heures et minutes (arrondi à la minute).", "f": [{"l": "h", "a": "5"}, {"l": "min", "a": "18"}], "layout": "dur", "show": "5 h 18 min", "why": "0,3 h × 60 = minutes.", "z": true}
   ]},
   {"id": "tps-a-9", "title": "Problèmes de durées", "intro": "Convertis, calcule, convertis.", "q": [
    {"t": "multi", "p": "Un ouvrier met 2 h 24 min pour une pièce. Combien de temps pour 12 pièces ?", "f": [{"l": "h", "a": "28"}, {"l": "min", "a": "48"}], "layout": "dur", "show": "28 h 48 min", "why": "2 h 24 min × 12 = 24 h + 288 min = 28 h 48 min.", "z": true},
    {"t": "multi", "p": "Un TGV part de Rouen à 8 h 15 et arrive à Lyon à 12 h 42. Durée du trajet ?", "f": [{"l": "h", "a": "4"}, {"l": "min", "a": "27"}], "layout": "dur", "show": "4 h 27 min", "why": "12 h 42 – 8 h 15 = 4 h 27 min.", "z": true},
    {"t": "multi", "p": "Ce TGV repart de Lyon à 12 h 53 pour Marseille (trajet de 2 h 18 min). À quelle heure arrive-t-il ? (réponds en h et min)", "f": [{"l": "h", "a": "15"}, {"l": "min", "a": "11"}], "layout": "dur", "show": "15 h 11 min", "why": "12 h 53 + 2 h 18 = 15 h 11.", "z": true},
    {"t": "multi", "p": "Le vainqueur d’une étape met 5 h 39 min 18 s. Le dernier met 6 h 17 min 09 s. Quel est son retard ?", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "37"}, {"l": "s", "a": "51"}], "layout": "dur", "show": "0 h 37 min 51 s", "why": "6 h 17 min 9 s – 5 h 39 min 18 s.", "z": true},
    {"t": "multi", "p": "Un pilote fait 4 étapes en 23 min 42 s, 17 min 32 s, 32 min 49 s et 42 min 12 s. Temps total ?", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "56"}, {"l": "s", "a": "15"}], "layout": "dur", "show": "1 h 56 min 15 s", "why": "Additionne les secondes, puis les minutes.", "z": true},
    {"t": "multi", "p": "Trois cyclistes partent à 8 h 05 et reviennent à 10 h 59, 11 h 13 et 11 h 37. Quel temps pour chacun ? (en minutes)", "f": [{"l": "1er", "a": "174"}, {"l": "2e", "a": "188"}, {"l": "3e", "a": "212"}], "layout": "row", "show": "174 1er ; 188 2e ; 212 3e", "why": "2 h 54 = 174 min ; 3 h 08 = 188 min ; 3 h 32 = 212 min.", "z": false},
    {"t": "multi", "p": "Même course : temps total des trois cyclistes (en h et min) ?", "f": [{"l": "h", "a": "9"}, {"l": "min", "a": "34"}], "layout": "dur", "show": "9 h 34 min", "why": "2 h 54 + 3 h 08 + 3 h 32 = 9 h 34.", "z": true}
   ]},
   {"id": "tps-a-10", "title": "Problèmes : une semaine de Nicolas", "intro": "Plusieurs étapes.", "q": [
    {"t": "multi", "p": "Pierre Duval a travaillé 129,35 h en avril et 22,30 h en mai (décimaux). Total en heures et minutes ? (151,65 h)", "f": [{"l": "h", "a": "151"}, {"l": "min", "a": "39"}], "layout": "dur", "show": "151 h 39 min", "why": "151,65 h : 0,65 h × 60 = 39 min → 151 h 39 min.", "z": true},
    {"t": "text", "p": "Nicolas nage 35 longueurs de 25 m, 4 jours par semaine. Combien de mètres en 1 semaine ?", "a": ["3 500"], "k": "num", "why": "35 × 25 = 875 m ; × 4 = 3 500 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Il reste 45 min à la piscine, 4 jours par semaine pendant 5 semaines. Temps total en heures ?", "a": ["15"], "k": "num", "why": "45 × 20 = 900 min = 15 h.", "hint": "", "u": "h"},
    {"t": "multi", "p": "Nicolas met 55 s par longueur. Temps pour 35 longueurs ?", "f": [{"l": "min", "a": "32"}, {"l": "s", "a": "5"}], "layout": "dur", "show": "32 min 5 s", "why": "55 × 35 = 1 925 s = 32 min 5 s.", "z": true},
    {"t": "text", "p": "Distance parcourue pendant les 5 semaines ?", "a": ["17 500"], "k": "num", "why": "3 500 × 5 = 17 500 m.", "hint": "", "u": "m"},
    {"t": "multi", "p": "Nicolas suit 23 cours de 55 min par semaine. Temps passé en cours (h et min) ?", "f": [{"l": "h", "a": "21"}, {"l": "min", "a": "5"}], "layout": "dur", "show": "21 h 5 min", "why": "23 × 55 = 1 265 min = 21 h 05 min.", "z": true},
    {"t": "multi", "p": "Devoirs : 3 quarts d’heure du lundi au vendredi, et 1 h 30 le samedi et le dimanche. Temps par semaine (h et min) ?", "f": [{"l": "h", "a": "6"}, {"l": "min", "a": "45"}], "layout": "dur", "show": "6 h 45 min", "why": "5 × 45 = 225 min ; 2 × 90 = 180 min ; total 405 min = 6 h 45 min.", "z": true},
    {"t": "multi", "p": "Cours + devoirs : temps de travail par semaine (h et min) ?", "f": [{"l": "h", "a": "27"}, {"l": "min", "a": "50"}], "layout": "dur", "show": "27 h 50 min", "why": "21 h 05 + 6 h 45 = 27 h 50 min.", "z": true}
   ]}
  ]},
  {"id": "tps-b", "letter": "B", "title": "Horaires et plannings", "series": [
   {"id": "tps-b-1", "title": "Lire des horaires", "intro": "Repère la ligne de l’arrêt, puis la colonne du bus.", "q": [
    {"t": "text", "p": "Combien de temps le bus met-il de la Gare à la Mairie ?", "a": ["23"], "k": "num", "why": "7 h 05 → 7 h 28 : 23 minutes.", "hint": "", "u": "min", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "text", "p": "Combien de temps entre l’Hôpital et la Mairie ?", "a": ["14"], "k": "num", "why": "7 h 14 → 7 h 28 : 14 minutes.", "hint": "", "u": "min", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "text", "p": "Tous les combien de minutes passe un bus ?", "a": ["30"], "k": "num", "why": "7 h 05, 7 h 35, 8 h 05 : toutes les 30 minutes.", "hint": "", "u": "min", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "text", "p": "Tu arrives à la Gare à 7 h 20. Combien de minutes attends-tu le prochain bus ?", "a": ["15"], "k": "num", "why": "Le prochain part à 7 h 35 : 15 minutes d’attente.", "hint": "", "u": "min", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "choice", "p": "Tu dois être à la Mairie avant 8 h 15. Quel est le dernier bus possible au départ de la Gare ?", "o": ["7 h 35", "8 h 05", "7 h 05"], "c": [0], "multi": false, "why": "Le bus de 7 h 35 arrive à 7 h 58. Celui de 8 h 05 arrive à 8 h 28 : trop tard.", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "multi", "p": "Tu prends le bus 3 à l’Hôpital, puis tu marches 12 minutes depuis la Mairie. À quelle heure arrives-tu ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "8"}, {"l": "min", "a": "40"}], "show": "8 h 40", "why": "Le bus 3 arrive à la Mairie à 8 h 28 ; + 12 min = 8 h 40.", "tbl": {"h": ["Arrêt", "Bus 1", "Bus 2", "Bus 3", "Bus 4"], "r": [["Gare", "7 h 05", "7 h 35", "8 h 05", "8 h 35"], ["Hôpital", "7 h 14", "7 h 44", "8 h 14", "8 h 44"], ["Mairie", "7 h 28", "7 h 58", "8 h 28", "8 h 58"]]}},
    {"t": "text", "p": "En anglais, « 3 p.m. » veut dire 3 heures de l’après-midi. Comment l’écrit-on en France ? (heures)", "a": ["15"], "k": "num", "why": "Après midi, on ajoute 12 : 3 + 12 = 15 h.", "hint": "", "u": "h"},
    {"t": "multi", "p": "Un train part à 22 h 40 et roule 3 h 35. À quelle heure arrive-t-il ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "15"}], "show": "2 h 15", "why": "22 h 40 + 3 h 35 = 26 h 15, soit 2 h 15 le lendemain."}
   ]},
   {"id": "tps-b-2", "title": "Plannings de travail", "intro": "Additionne les plages de travail ; les pauses ne comptent pas.", "q": [
    {"t": "multi", "p": "Lundi : 8 h 00 – 12 h 00, puis 13 h 00 – 17 h 00. Combien d’heures de travail ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "8"}, {"l": "min", "a": "0"}], "show": "8 h 00", "why": "4 h + 4 h = 8 h. La pause du midi ne compte pas."},
    {"t": "multi", "p": "Mardi : 9 h 30 – 12 h 30, puis 13 h 15 – 18 h 00. Combien de temps de travail ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "7"}, {"l": "min", "a": "45"}], "show": "7 h 45", "why": "3 h + 4 h 45 = 7 h 45."},
    {"t": "multi", "p": "Une semaine : 7 h 45 lundi, 8 h mardi, 7 h 30 mercredi, 8 h 15 jeudi, 7 h vendredi. Total ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "38"}, {"l": "min", "a": "30"}], "show": "38 h 30", "why": "7 h 45 + 8 h + 7 h 30 + 8 h 15 + 7 h = 38 h 30."},
    {"t": "multi", "p": "Contrat de 35 h, semaine réelle de 38 h 30. Combien d’heures supplémentaires ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "3"}, {"l": "min", "a": "30"}], "show": "3 h 30", "why": "38 h 30 − 35 h = 3 h 30."},
    {"t": "multi", "p": "Poste de nuit : 21 h 00 – 5 h 30, avec 30 minutes de pause. Combien de temps de travail ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "8"}, {"l": "min", "a": "0"}], "show": "8 h 00", "why": "21 h → 5 h 30 = 8 h 30 ; moins 30 min de pause = 8 h."},
    {"t": "text", "p": "Trois équipes se relaient sur 24 heures, à parts égales. Combien d’heures dure chaque poste ?", "a": ["8"], "k": "num", "why": "24 : 3 = 8 h.", "hint": "", "u": "h"},
    {"t": "multi", "p": "Un magasin ouvre de 9 h 30 à 19 h 00 sans fermer. Combien de temps est-il ouvert ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "9"}, {"l": "min", "a": "30"}], "show": "9 h 30", "why": "9 h 30 → 19 h = 9 h 30."},
    {"t": "text", "p": "Deux vendeurs se partagent l’ouverture de 9 h 30 à 19 h 00 à parts égales. Combien de minutes chacun ?", "a": ["285"], "k": "num", "why": "9 h 30 = 570 min ; 570 : 2 = 285 min = 4 h 45.", "hint": "", "u": "min"}
   ]},
   {"id": "tps-b-3", "title": "Situations", "intro": "Pour une heure de départ, on enlève la durée à l’heure d’arrivée.", "q": [
    {"t": "multi", "p": "Au quotidien : ton rendez-vous est à 14 h 30. Il faut 40 minutes de trajet et tu veux 10 minutes d’avance. À quelle heure partir ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "13"}, {"l": "min", "a": "40"}], "show": "13 h 40", "why": "14 h 30 − 50 min = 13 h 40."},
    {"t": "multi", "p": "Au quotidien : la machine à laver tourne 1 h 25. Tu la lances à 21 h 50. À quelle heure finit-elle ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "23"}, {"l": "min", "a": "15"}], "show": "23 h 15", "why": "21 h 50 + 1 h 25 = 23 h 15."},
    {"t": "text", "p": "Au quotidien : la crèche ouvre de 7 h 30 à 18 h 30. Combien d’heures est-elle ouverte ?", "a": ["11"], "k": "num", "why": "7 h 30 → 18 h 30 = 11 h.", "hint": "", "u": "h"},
    {"t": "multi", "p": "Au quotidien : ton enfant dort de 20 h 15 à 7 h 00. Combien de temps dort-il ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "10"}, {"l": "min", "a": "45"}], "show": "10 h 45", "why": "20 h 15 → minuit : 3 h 45 ; minuit → 7 h : 7 h. Total : 10 h 45."},
    {"t": "multi", "p": "Au travail : une livraison est prévue 2 h 45 après le départ de l’entrepôt à 10 h 20. À quelle heure arrive-t-elle ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "13"}, {"l": "min", "a": "5"}], "show": "13 h 05", "why": "10 h 20 + 2 h 45 = 13 h 05."},
    {"t": "text", "p": "Au travail : une réunion commence à 9 h 10 et finit à 10 h 25. Combien de minutes a-t-elle duré ?", "a": ["75"], "k": "num", "why": "9 h 10 → 10 h 25 = 1 h 15 = 75 min.", "hint": "", "u": "min"},
    {"t": "multi", "p": "Au travail : 6 rendez-vous de 25 minutes se suivent à partir de 14 h. À quelle heure finit le dernier ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "16"}, {"l": "min", "a": "30"}], "show": "16 h 30", "why": "6 × 25 = 150 min = 2 h 30 ; 14 h + 2 h 30 = 16 h 30."},
    {"t": "text", "p": "Au travail : 4 pauses de 15 minutes dans la journée. Combien de minutes de pause en tout ?", "a": ["60"], "k": "num", "why": "4 × 15 = 60 minutes, soit 1 heure.", "hint": "", "u": "min"}
   ]}
  ]},
  {"id": "tps-c", "letter": "C", "title": "Dates et calendrier", "series": [
   {"id": "tps-c-1", "title": "Le calendrier", "intro": "Mois de 31, 30 ou 28-29 jours ; une année bissextile tous les 4 ans.", "q": [
    {"t": "text", "p": "Combien de jours y a-t-il en avril ?", "a": ["30"], "k": "num", "why": "Avril a 30 jours. 31 jours : janvier, mars, mai, juillet, août, octobre, décembre.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Combien de jours y a-t-il en février 2028 ?", "a": ["29"], "k": "num", "why": "2028 est divisible par 4 : c’est une année bissextile, février a 29 jours.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Combien de jours y a-t-il dans l’année 2027 ?", "a": ["365"], "k": "num", "why": "2027 n’est pas divisible par 4 : 365 jours.", "hint": "", "u": "jours"},
    {"t": "choice", "p": "L’année 2100 sera-t-elle bissextile ?", "o": ["oui", "non"], "c": [1], "multi": false, "why": "2100 est divisible par 4, mais c’est un siècle qui n’est pas divisible par 400 : elle ne sera pas bissextile."},
    {"t": "text", "p": "Combien de semaines complètes dans 45 jours ?", "a": ["6"], "k": "num", "why": "45 = 6 × 7 + 3 : 6 semaines et 3 jours.", "hint": "", "u": "semaines"},
    {"t": "text", "p": "Combien de jours dans 3 semaines et 5 jours ?", "a": ["26"], "k": "num", "why": "3 × 7 + 5 = 26 jours.", "hint": "", "u": "jours"},
    {"t": "choice", "p": "Le 25 décembre 2026 est un vendredi. Quel jour de la semaine sera le 1er janvier 2027 ?", "o": ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], "c": [4], "multi": false, "why": "7 jours plus tard, c’est le même jour de la semaine."},
    {"t": "text", "p": "Combien de mois y a-t-il dans 2 ans et demi ?", "a": ["30"], "k": "num", "why": "2 × 12 + 6 = 30 mois.", "hint": "", "u": "mois"}
   ]},
   {"id": "tps-c-2", "title": "Durées entre deux dates", "intro": "Compte d’abord les jours jusqu’à la fin du mois, puis le mois suivant.", "q": [
    {"t": "text", "p": "Combien de jours entre le 10 mars 2027 et le 15 avril 2027 ? (on ne compte pas le premier jour)", "a": ["36"], "k": "num", "why": "Du 10 au 31 mars : 21 jours ; puis 15 jours d’avril : 36 jours.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Un séjour du 12 juillet 2027 au 26 juillet 2027. Combien de nuits ?", "a": ["14"], "k": "num", "why": "26 − 12 = 14 nuits.", "hint": "", "u": "nuits"},
    {"t": "text", "p": "Né le 15 septembre 1990, quel âge a-t-on le 13 novembre 2026 ?", "a": ["36"], "k": "num", "why": "2026 − 1990 = 36 ; l’anniversaire du 15 septembre est passé : 36 ans.", "hint": "", "u": "ans"},
    {"t": "text", "p": "Né le 20 décembre 1985, quel âge a-t-on le 13 novembre 2026 ?", "a": ["40"], "k": "num", "why": "2026 − 1985 = 41, mais l’anniversaire du 20 décembre n’est pas encore passé : 40 ans.", "hint": "", "u": "ans"},
    {"t": "choice", "p": "Une facture du 20 janvier 2027 est payable à 30 jours. Quelle est la date limite ?", "o": ["19 février 2027", "20 février 2027", "18 février 2027"], "c": [0], "multi": false, "why": "Janvier a 31 jours : 11 jours jusqu’au 31 janvier, puis 19 jours en février : le 19 février 2027."},
    {"t": "text", "p": "Un préavis de 30 jours commence le 15 mars 2027 (ce jour compte). Quel jour d’avril est le dernier jour du préavis ? (le numéro du jour)", "a": ["13"], "k": "num", "why": "Du 15 au 31 mars : 17 jours. Il en reste 13 en avril : le dernier jour est le 13 avril.", "hint": ""},
    {"t": "text", "p": "Combien de jours ouvrés (du lundi au vendredi) du lundi 1er mars 2027 au vendredi 26 mars 2027 inclus ?", "a": ["20"], "k": "num", "why": "4 semaines complètes de 5 jours : 20 jours ouvrés.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Un contrat de 18 mois commence le 1er janvier 2027. En quel mois de 2028 finit-il ? (numéro du mois)", "a": ["6"], "k": "num", "why": "12 mois mènent au 1er janvier 2028, puis 6 mois de plus : il se termine fin juin 2028 (mois 6).", "hint": ""}
   ]},
   {"id": "tps-c-3", "title": "Situations", "intro": "Jours ouvrés : du lundi au vendredi. Jours ouvrables : du lundi au samedi.", "q": [
    {"t": "text", "p": "Au quotidien : un abonnement de 52 semaines commence le 4 janvier 2027. Combien de jours dure-t-il ?", "a": ["364"], "k": "num", "why": "52 × 7 = 364 jours, un jour de moins qu’une année.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Au quotidien : un médicament se prend 1 comprimé par jour. Une boîte en contient 28. Pour combien de semaines dure-t-elle ?", "a": ["4"], "k": "num", "why": "28 : 7 = 4 semaines.", "hint": "", "u": "semaines"},
    {"t": "text", "p": "Au quotidien : ton bébé est né le 12 mai 2026. Combien de jours a-t-il le 12 juin 2026 ?", "a": ["31"], "k": "num", "why": "Mai a 31 jours : 31 jours.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Au travail : un salarié est en congé du lundi 2 août 2027 au vendredi 13 août 2027 inclus. Combien de jours ouvrés ?", "a": ["10"], "k": "num", "why": "Deux semaines de 5 jours : 10 jours ouvrés.", "hint": "", "u": "jours"},
    {"t": "text", "p": "Au travail : un chantier de 45 jours ouvrés, à raison de 5 jours par semaine. Combien de semaines dure-t-il ?", "a": ["9"], "k": "num", "why": "45 : 5 = 9 semaines.", "hint": "", "u": "semaines"},
    {"t": "text", "p": "Au travail : une période d’essai de 2 mois commence le 1er février 2027. Quel jour (numéro) de mars finit-elle ?", "a": ["31"], "k": "num", "why": "2 mois après le 1er février : elle se termine le 31 mars 2027 au soir.", "hint": ""},
    {"t": "text", "p": "Au travail : un stock dure 120 jours au rythme actuel. Combien de semaines complètes cela fait-il ?", "a": ["17"], "k": "num", "why": "120 = 17 × 7 + 1 : 17 semaines complètes.", "hint": "", "u": "semaines"},
    {"t": "choice", "p": "Au travail : une commande doit être livrée 10 jours ouvrés après le lundi 1er mars 2027. Quel jour arrive-t-elle ?", "o": ["le lundi 15 mars 2027", "le jeudi 11 mars 2027", "le vendredi 12 mars 2027"], "c": [0], "multi": false, "why": "Du mardi 2 au vendredi 5 mars : 4 jours. Du lundi 8 au vendredi 12 : 5 jours (9 en tout). Le 10e jour ouvré est le lundi 15 mars."}
   ]}
  ]}
  ],
  "tests": [
   {"id": "tps-1", "title": "Test 5 – Calcul du temps", "desc": "Conversions et opérations sur les durées.", "sections": [
    {"id": "a", "title": "Convertir", "module": "tps-a", "q": [
     {"t": "text", "p": "Transforme 5 h 26 min 30 s en secondes.", "a": ["19 590"], "k": "num", "why": "5 × 60 + 26 = 326 min ; 326 × 60 + 30 = 19 590 s.", "hint": "", "u": "s"},
     {"t": "text", "p": "Transforme 10 h 32 min 15 s en secondes.", "a": ["37 935"], "k": "num", "why": "632 min × 60 + 15 = 37 935 s.", "hint": "", "u": "s"},
     {"t": "multi", "p": "Transforme 283 578 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "3"}, {"l": "h", "a": "6"}, {"l": "min", "a": "46"}, {"l": "s", "a": "18"}], "layout": "dur", "show": "3 j 6 h 46 min 18 s", "why": "", "z": true},
     {"t": "multi", "p": "Transforme 562 189 secondes en jours, heures, minutes, secondes.", "f": [{"l": "j", "a": "6"}, {"l": "h", "a": "12"}, {"l": "min", "a": "9"}, {"l": "s", "a": "49"}], "layout": "dur", "show": "6 j 12 h 9 min 49 s", "why": "", "z": true}
    ]},
    {"id": "b", "title": "Opérations sur les durées", "module": "tps-a", "q": [
     {"t": "multi", "p": "Calcule : 2 h 32 min 41 s + 4 h 16 min 20 s", "f": [{"l": "h", "a": "6"}, {"l": "min", "a": "49"}, {"l": "s", "a": "1"}], "layout": "dur", "show": "6 h 49 min 1 s", "why": "Additionne chaque unité ; si 60 s ou 60 min sont dépassés, convertis en unité supérieure.", "z": true},
     {"t": "multi", "p": "Calcule : 5 h 11 min 23 s – 4 h 52 min 39 s", "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "18"}, {"l": "s", "a": "44"}], "layout": "dur", "show": "0 h 18 min 44 s", "why": "Si une unité est trop petite, « emprunte » 1 h (= 60 min) ou 1 min (= 60 s) à l’unité supérieure.", "z": true},
     {"t": "multi", "p": "Calcule : 2 h 12 min × 5", "f": [{"l": "h", "a": "11"}, {"l": "min", "a": "0"}, {"l": "s", "a": "0"}], "layout": "dur", "show": "11 h 0 min 0 s", "why": "Multiplie chaque unité, puis convertis les secondes et minutes en trop.", "z": true},
     {"t": "multi", "p": "Calcule : 7 h 37 min 45 s : 5  (arrondi à la seconde inférieure)", "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "31"}, {"l": "s", "a": "33"}], "layout": "dur", "show": "1 h 31 min 33 s", "why": "Divise les heures ; convertis le reste en minutes, divise ; convertis le reste en secondes, divise.", "z": true}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-tps", "title": "Évaluation – Mesurer le temps", "desc": "Horaires, trajets, cuisine, journée de travail, heures décimales et cadences.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "tps-a", "q": [
     {"t": "multi", "p": "Un film commence à 20 h 45 et dure 1 h 50 min. À quelle heure se termine-t-il ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "22"}, {"l": "min", "a": "35"}], "show": "22 h 35", "why": "20 h 45 + 1 h = 21 h 45, puis + 50 min = 22 h 35."},
     {"t": "multi", "p": "Ton train part à 7 h 52 et arrive à 10 h 15. Combien de temps dure le trajet ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "23"}], "show": "2 h 23 min", "why": "7 h 52 → 8 h 00 : 8 min · 8 h → 10 h : 2 h · 10 h → 10 h 15 : 15 min. Total : 2 h 23 min."},
     {"t": "text", "p": "Combien de minutes y a-t-il dans 2 h 40 min ?", "a": ["160"], "k": "num", "why": "2 × 60 + 40 = 160 minutes.", "hint": "", "u": "minutes"},
     {"t": "multi", "p": "Tu marches 25 minutes par jour, 6 jours par semaine. Combien de temps marches-tu par semaine ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "30"}], "show": "2 h 30 min", "why": "25 × 6 = 150 min = 2 h 30 min."},
     {"t": "multi", "p": "Un gâteau doit cuire 1 h 15 min. Il entre au four à 16 h 50. À quelle heure faut-il le sortir ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "18"}, {"l": "min", "a": "5"}], "show": "18 h 05", "why": "16 h 50 + 1 h = 17 h 50, puis + 15 min = 18 h 05."},
     {"t": "text", "p": "Un bébé est né le 1er mars. Combien de jours a-t-il le 1er avril ?", "a": ["31"], "k": "num", "why": "Le mois de mars compte 31 jours.", "hint": "", "u": "jours"},
     {"t": "multi", "p": "Ton téléphone indique 5 000 secondes d’appels. Convertis en heures, minutes et secondes.", "layout": "dur", "z": true, "f": [{"l": "h", "a": "1"}, {"l": "min", "a": "23"}, {"l": "s", "a": "20"}], "show": "1 h 23 min 20 s", "why": "5 000 − 3 600 = 1 400 s. 1 400 : 60 = 23 min, reste 20 s."}
    ]},
    {"id": "t", "title": "Au travail", "module": "tps-a", "q": [
     {"t": "multi", "p": "Tes horaires : 8 h 30 – 12 h 00 et 13 h 30 – 17 h 15. Combien de temps travailles-tu dans la journée ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "7"}, {"l": "min", "a": "15"}], "show": "7 h 15 min", "why": "Matin : 3 h 30 min. Après-midi : 3 h 45 min. Total : 6 h 75 min = 7 h 15 min."},
     {"t": "text", "p": "Convertis 7 h 15 min en heures décimales.", "a": ["7,25"], "k": "num", "why": "15 : 60 = 0,25, donc 7,25 h.", "hint": "", "u": "h"},
     {"t": "text", "p": "Payé 12,50 € de l’heure, combien gagnes-tu pour 7 h 15 min ? (arrondi au centime)", "a": ["90,63"], "k": "num", "why": "7,25 × 12,50 = 90,625 €, soit 90,63 €. Attention : il faut utiliser 7,25 h, pas 7,15 h.", "hint": "", "u": "€"},
     {"t": "multi", "p": "Une machine produit une pièce en 3 min 20 s. Combien de temps faut-il pour 45 pièces ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "2"}, {"l": "min", "a": "30"}], "show": "2 h 30 min", "why": "3 min 20 s = 200 s. 45 × 200 = 9 000 s = 2 h 30 min."},
     {"t": "multi", "p": "Un salarié fait 4 h 45 min d’heures supplémentaires la semaine 1, et 3 h 30 min la semaine 2. Combien en tout ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "8"}, {"l": "min", "a": "15"}], "show": "8 h 15 min", "why": "7 h 75 min = 8 h 15 min."},
     {"t": "multi", "p": "La fiche de paie indique 151,67 heures. Combien cela fait-il en heures et minutes ? (arrondi à la minute)", "layout": "dur", "z": true, "f": [{"l": "h", "a": "151"}, {"l": "min", "a": "40"}], "show": "151 h 40 min", "why": "0,67 × 60 = 40,2 min, soit environ 40 min."},
     {"t": "multi", "p": "Une réunion de 2 h 15 min est partagée en 3 parties égales. Combien dure chaque partie ?", "layout": "dur", "z": true, "f": [{"l": "h", "a": "0"}, {"l": "min", "a": "45"}], "show": "45 min", "why": "2 h 15 min = 135 min. 135 : 3 = 45 min."}
    ]}
   ]}
  ]
 },
 {"id": "conv", "title": "Conversion", "letter": "m", "desc": "Longueurs, poids, capacités, aires et volumes ; périmètres et problèmes.", "modules": [
  {"id": "conv-a", "letter": "A", "title": "Longueurs et périmètres", "series": [
   {"id": "conv-a-1", "title": "Convertir des longueurs", "intro": "Chaque unité est 10 fois plus grande que la suivante : km hm dam m dm cm mm.", "q": [
    {"t": "text", "p": "Convertis : 18 km = … m", "a": ["18 000"], "k": "num", "why": "1 km = 1 000 m, donc 18 × 1 000 = 18 000 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Convertis : 4,5 m = … cm", "a": ["450"], "k": "num", "why": "1 m = 100 cm, donc 4,5 × 100 = 450 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Convertis : 230 cm = … m", "a": ["2,3"], "k": "num", "why": "1 cm = 0,01 m, donc 230 × 0,01 = 2,3 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Convertis : 7 hm = … m", "a": ["700"], "k": "num", "why": "1 hm = 100 m, donc 7 × 100 = 700 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Convertis : 2,6 km = … hm", "a": ["26"], "k": "num", "why": "1 km = 10 hm, donc 2,6 × 10 = 26 hm.", "hint": "", "u": "hm"},
    {"t": "text", "p": "Convertis : 560 mm = … cm", "a": ["56"], "k": "num", "why": "1 mm = 0,1 cm, donc 560 × 0,1 = 56 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Convertis : 14 dam = … cm", "a": ["14 000"], "k": "num", "why": "1 dam = 1 000 cm, donc 14 × 1 000 = 14 000 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Convertis : 0,35 m = … mm", "a": ["350"], "k": "num", "why": "1 m = 1 000 mm, donc 0,35 × 1 000 = 350 mm.", "hint": "", "u": "mm"},
    {"t": "text", "p": "Convertis : 12 500 m = … km", "a": ["12,5"], "k": "num", "why": "1 m = 0,001 km, donc 12 500 × 0,001 = 12,5 km.", "hint": "", "u": "km"},
    {"t": "text", "p": "Convertis : 85 cm = … dm", "a": ["8,5"], "k": "num", "why": "1 cm = 0,1 dm, donc 85 × 0,1 = 8,5 dm.", "hint": "", "u": "dm"},
    {"t": "text", "p": "Convertis : 3,2 dam = … m", "a": ["32"], "k": "num", "why": "1 dam = 10 m, donc 3,2 × 10 = 32 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Convertis : 9 mm = … m", "a": ["0,009"], "k": "num", "why": "1 mm = 0,001 m, donc 9 × 0,001 = 0,009 m.", "hint": "", "u": "m"}
   ]},
   {"id": "conv-a-2", "title": "Calculs sur les longueurs", "intro": "Convertis tout dans la même unité avant de calculer.", "q": [
    {"t": "text", "p": "Calcule en hm : 3 km + 2 hm", "a": ["32"], "k": "num", "why": "Convertis tout en hm avant de calculer : résultat 32 hm.", "hint": "", "u": "hm"},
    {"t": "text", "p": "Calcule en m : 6,5 m + 230 cm", "a": ["8,8"], "k": "num", "why": "Convertis tout en m avant de calculer : résultat 8,8 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Calcule en cm : 2 m – 15 cm", "a": ["185"], "k": "num", "why": "Convertis tout en cm avant de calculer : résultat 185 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Calcule en m : 1,2 km + 350 m", "a": ["1 550"], "k": "num", "why": "Convertis tout en m avant de calculer : résultat 1 550 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Calcule en cm : 5 m – 85 cm + 30 mm", "a": ["418"], "k": "num", "why": "Convertis tout en cm avant de calculer : résultat 418 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Calcule en km : 2 km – 450 m", "a": ["1,55"], "k": "num", "why": "Convertis tout en km avant de calculer : résultat 1,55 km.", "hint": "", "u": "km"}
   ]},
   {"id": "conv-a-3", "title": "Périmètres", "intro": "Rectangle : 2 × (L + l). Carré : 4 × c. Cercle : 2 × π × r.", "q": [
    {"t": "text", "p": "Périmètre d’un rectangle de 4 m sur 12 m ?", "a": ["32"], "k": "num", "why": "2 × (4 + 12) = 32 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Un terrain mesure 156 m sur 124 m. Combien de mètres de clôture pour l’entourer ?", "a": ["560"], "k": "num", "why": "2 × (156 + 124) = 560 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Un champ carré de 30 m de côté : longueur de clôture ?", "a": ["120"], "k": "num", "why": "4 × 30 = 120 m.", "hint": "", "u": "m"},
    {"t": "text", "p": "Un champ rectangulaire de 50 m sur 10 m : longueur de clôture ?", "a": ["120"], "k": "num", "why": "2 × (50 + 10) = 120 m. Même clôture que le carré !", "hint": "", "u": "m"},
    {"t": "text", "p": "Périmètre d’un cercle de rayon 3 cm (π ≈ 3,14) ?", "a": ["18,84"], "k": "num", "why": "2 × 3,14 × 3 = 18,84 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Périmètre d’un cercle de rayon 4,5 cm (π ≈ 3,14) ?", "a": ["28,26"], "k": "num", "why": "2 × 3,14 × 4,5 = 28,26 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "Périmètre d’un demi-cercle de rayon 4,5 cm, diamètre compris (π ≈ 3,14) ?", "a": ["23,13"], "k": "num", "why": "28,26 : 2 = 14,13 ; 14,13 + 9 = 23,13 cm.", "hint": "", "u": "cm"},
    {"t": "text", "p": "La grande aiguille d’une horloge mesure 3 m. Quel chemin parcourt sa pointe en 12 heures (12 tours) ? (π ≈ 3,14)", "a": ["226,08"], "k": "num", "why": "1 tour : 2 × 3,14 × 3 = 18,84 m ; × 12 = 226,08 m.", "hint": "", "u": "m"}
   ]}
  ]},
  {"id": "conv-b", "letter": "B", "title": "Unités de poids", "series": [
   {"id": "conv-b-1", "title": "Convertir des masses", "intro": "t, q, kg, hg, dag, g, dg, cg, mg. 1 t = 1 000 kg ; 1 q = 100 kg.", "q": [
    {"t": "text", "p": "Convertis : 8,3 kg = … g", "a": ["8 300"], "k": "num", "why": "1 kg = 1 000 g, donc 8,3 × 1 000 = 8 300 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Convertis : 0,39 t = … kg", "a": ["390"], "k": "num", "why": "1 t = 1 000 kg, donc 0,39 × 1 000 = 390 kg.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Convertis : 5 400 mg = … g", "a": ["5,4"], "k": "num", "why": "1 mg = 0,001 g, donc 5 400 × 0,001 = 5,4 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Convertis : 126,7 kg = … t", "a": ["0,1267"], "k": "num", "why": "1 kg = 0,001 t, donc 126,7 × 0,001 = 0,1267 t.", "hint": "", "u": "t"},
    {"t": "text", "p": "Convertis : 4,8 hg = … kg", "a": ["0,48"], "k": "num", "why": "1 hg = 0,1 kg, donc 4,8 × 0,1 = 0,48 kg.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Convertis : 0,79 t = … q", "a": ["7,9"], "k": "num", "why": "1 t = 10 q, donc 0,79 × 10 = 7,9 q.", "hint": "", "u": "q"},
    {"t": "text", "p": "Convertis : 23 450 g = … kg", "a": ["23,45"], "k": "num", "why": "1 g = 0,001 kg, donc 23 450 × 0,001 = 23,45 kg.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Convertis : 0,83 kg = … g", "a": ["830"], "k": "num", "why": "1 kg = 1 000 g, donc 0,83 × 1 000 = 830 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Convertis : 2,8 g = … mg", "a": ["2 800"], "k": "num", "why": "1 g = 1 000 mg, donc 2,8 × 1 000 = 2 800 mg.", "hint": "", "u": "mg"},
    {"t": "text", "p": "Convertis : 42 625 mg = … g", "a": ["42,625"], "k": "num", "why": "1 mg = 0,001 g, donc 42 625 × 0,001 = 42,625 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Convertis : 4 dag = … g", "a": ["40"], "k": "num", "why": "1 dag = 10 g, donc 4 × 10 = 40 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Convertis : 21,5 q = … t", "a": ["2,15"], "k": "num", "why": "1 q = 0,1 t, donc 21,5 × 0,1 = 2,15 t.", "hint": "", "u": "t"}
   ]},
   {"id": "conv-b-2", "title": "Calculs sur les masses", "intro": "Même unité avant de calculer.", "q": [
    {"t": "text", "p": "Calcule en kg : 0,75 t – 4,2 q", "a": ["330"], "k": "num", "why": "Convertis tout en kg avant de calculer : résultat 330 kg.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Calcule en kg : 385 g + 2,6 kg + 150 dg", "a": ["3"], "k": "num", "why": "Convertis tout en kg avant de calculer : résultat 3 kg.", "hint": "", "u": "kg"},
    {"t": "text", "p": "Calcule en g : 385 g + 5 hg", "a": ["885"], "k": "num", "why": "Convertis tout en g avant de calculer : résultat 885 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Calcule en g : 1,5 kg + 250 g", "a": ["1 750"], "k": "num", "why": "Convertis tout en g avant de calculer : résultat 1 750 g.", "hint": "", "u": "g"},
    {"t": "text", "p": "Calcule en g : 2 kg – 750 g", "a": ["1 250"], "k": "num", "why": "Convertis tout en g avant de calculer : résultat 1 250 g.", "hint": "", "u": "g"}
   ]}
  ]},
  {"id": "conv-c", "letter": "C", "title": "Unités de capacité", "series": [
   {"id": "conv-c-1", "title": "Convertir des capacités", "intro": "hl, dal, l, dl, cl, ml. 1 l = 10 dl = 100 cl = 1 000 ml.", "q": [
    {"t": "text", "p": "Convertis : 3 540 ml = … l", "a": ["3,54"], "k": "num", "why": "1 ml = 0,001 l, donc 3 540 × 0,001 = 3,54 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 1,28 hl = … l", "a": ["128"], "k": "num", "why": "1 hl = 100 l, donc 1,28 × 100 = 128 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 14,7 cl = … l", "a": ["0,147"], "k": "num", "why": "1 cl = 0,01 l, donc 14,7 × 0,01 = 0,147 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 2,5 l = … cl", "a": ["250"], "k": "num", "why": "1 l = 100 cl, donc 2,5 × 100 = 250 cl.", "hint": "", "u": "cl"},
    {"t": "text", "p": "Convertis : 45 dl = … l", "a": ["4,5"], "k": "num", "why": "1 dl = 0,1 l, donc 45 × 0,1 = 4,5 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 0,75 l = … ml", "a": ["750"], "k": "num", "why": "1 l = 1 000 ml, donc 0,75 × 1 000 = 750 ml.", "hint": "", "u": "ml"},
    {"t": "text", "p": "Convertis : 3 dal = … l", "a": ["30"], "k": "num", "why": "1 dal = 10 l, donc 3 × 10 = 30 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 250 cl = … dl", "a": ["25"], "k": "num", "why": "1 cl = 0,1 dl, donc 250 × 0,1 = 25 dl.", "hint": "", "u": "dl"},
    {"t": "text", "p": "Convertis : 6,4 hl = … dal", "a": ["64"], "k": "num", "why": "1 hl = 10 dal, donc 6,4 × 10 = 64 dal.", "hint": "", "u": "dal"},
    {"t": "text", "p": "Convertis : 125 ml = … cl", "a": ["12,5"], "k": "num", "why": "1 ml = 0,1 cl, donc 125 × 0,1 = 12,5 cl.", "hint": "", "u": "cl"}
   ]},
   {"id": "conv-c-2", "title": "Calculs sur les capacités", "intro": "Même unité avant de calculer.", "q": [
    {"t": "text", "p": "Calcule en cl : 25 cl + 2 dl + 10 ml", "a": ["46"], "k": "num", "why": "Convertis tout en cl avant de calculer : résultat 46 cl.", "hint": "", "u": "cl"},
    {"t": "text", "p": "Calcule en l : 3 l + 1 dal + 10 dl", "a": ["14"], "k": "num", "why": "Convertis tout en l avant de calculer : résultat 14 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Calcule en l : 25 l – 1 200 cl", "a": ["13"], "k": "num", "why": "Convertis tout en l avant de calculer : résultat 13 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Calcule en l : 4,5 l + 80 cl", "a": ["5,3"], "k": "num", "why": "Convertis tout en l avant de calculer : résultat 5,3 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Calcule en cl : 3 l – 200 cl", "a": ["100"], "k": "num", "why": "Convertis tout en cl avant de calculer : résultat 100 cl.", "hint": "", "u": "cl"}
   ]}
  ]},
  {"id": "conv-d", "letter": "D", "title": "Unités d’aire", "series": [
   {"id": "conv-d-1", "title": "Convertir des aires", "intro": "Pour les aires, chaque unité est 100 fois plus grande que la suivante.", "q": [
    {"t": "text", "p": "Convertis : 6 hm² = … m²", "a": ["60 000"], "k": "num", "why": "1 hm² = 10 000 m², donc 6 × 10 000 = 60 000 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 0,12 m² = … dm²", "a": ["12"], "k": "num", "why": "1 m² = 100 dm², donc 0,12 × 100 = 12 dm².", "hint": "", "u": "dm²"},
    {"t": "text", "p": "Convertis : 2,5 dam² = … m²", "a": ["250"], "k": "num", "why": "1 dam² = 100 m², donc 2,5 × 100 = 250 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 4,8 cm² = … m²", "a": ["0,00048"], "k": "num", "why": "1 cm² = 0,0001 m², donc 4,8 × 0,0001 = 0,00048 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 0,7 km² = … m²", "a": ["700 000"], "k": "num", "why": "1 km² = 1 000 000 m², donc 0,7 × 1 000 000 = 700 000 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 300 dm² = … m²", "a": ["3"], "k": "num", "why": "1 dm² = 0,01 m², donc 300 × 0,01 = 3 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 12 dm² = … m²", "a": ["0,12"], "k": "num", "why": "1 dm² = 0,01 m², donc 12 × 0,01 = 0,12 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 2 500 cm² = … dm²", "a": ["25"], "k": "num", "why": "1 cm² = 0,01 dm², donc 2 500 × 0,01 = 25 dm².", "hint": "", "u": "dm²"},
    {"t": "text", "p": "Convertis : 60 000 m² = … hm²", "a": ["6"], "k": "num", "why": "1 m² = 0,0001 hm², donc 60 000 × 0,0001 = 6 hm².", "hint": "", "u": "hm²"},
    {"t": "text", "p": "Convertis : 1,025 dam² = … m²", "a": ["102,5"], "k": "num", "why": "1 dam² = 100 m², donc 1,025 × 100 = 102,5 m².", "hint": "", "u": "m²"}
   ]},
   {"id": "conv-d-2", "title": "Hectares, ares, centiares", "intro": "1 ha = 100 a = 10 000 m². 1 a = 100 m².", "q": [
    {"t": "text", "p": "Convertis : 3,5 ha = … a", "a": ["350"], "k": "num", "why": "1 ha = 100 a, donc 3,5 × 100 = 350 a.", "hint": "", "u": "a"},
    {"t": "text", "p": "Convertis : 2,4 ha = … m²", "a": ["24 000"], "k": "num", "why": "1 ha = 10 000 m², donc 2,4 × 10 000 = 24 000 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 850 a = … ha", "a": ["8,5"], "k": "num", "why": "1 a = 0,01 ha, donc 850 × 0,01 = 8,5 ha.", "hint": "", "u": "ha"},
    {"t": "text", "p": "Convertis : 45 000 m² = … ha", "a": ["4,5"], "k": "num", "why": "1 m² = 0,0001 ha, donc 45 000 × 0,0001 = 4,5 ha.", "hint": "", "u": "ha"},
    {"t": "text", "p": "Convertis : 12 a = … m²", "a": ["1 200"], "k": "num", "why": "1 a = 100 m², donc 12 × 100 = 1 200 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 0,3 km² = … ha", "a": ["30"], "k": "num", "why": "1 km² = 100 ha, donc 0,3 × 100 = 30 ha.", "hint": "", "u": "ha"},
    {"t": "text", "p": "Convertis : 7 ha = … m²", "a": ["70 000"], "k": "num", "why": "1 ha = 10 000 m², donc 7 × 10 000 = 70 000 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Convertis : 1 500 ca = … a", "a": ["15"], "k": "num", "why": "1 ca = 0,01 a, donc 1 500 × 0,01 = 15 a.", "hint": "", "u": "a"}
   ]},
   {"id": "conv-d-3", "title": "Problèmes d’aire", "intro": "Aire du rectangle : longueur × largeur.", "q": [
    {"t": "text", "p": "Un bassin rectangulaire de 27 m sur 15 m. Quelle est son aire ?", "a": ["405"], "k": "num", "why": "27 × 15 = 405 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Un bassin (27 m sur 15 m) est entouré d’une allée. L’ensemble mesure 30 m sur 18 m. Quelle est l’aire de l’allée ?", "a": ["135"], "k": "num", "why": "Ensemble : 30 × 18 = 540 m² ; allée : 540 – 405 = 135 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Quelle surface de moquette pour une chambre de 4 m sur 3,50 m ?", "a": ["14"], "k": "num", "why": "4 × 3,5 = 14 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "50 carrés de laine de 20 cm de côté forment une couverture. Aire en m² ?", "a": ["2"], "k": "num", "why": "20 × 20 = 400 cm² ; × 50 = 20 000 cm² = 2 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Un échiquier a 64 cases carrées de 2,5 cm de côté. Aire en dm² ?", "a": ["4"], "k": "num", "why": "6,25 cm² × 64 = 400 cm² = 4 dm².", "hint": "", "u": "dm²"},
    {"t": "text", "p": "Un tapis mesure 158 cm sur 222 cm. Aire en m² ?", "a": ["3,5076"], "k": "num", "why": "158 × 222 = 35 076 cm² = 3,5076 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Un champ de 2,4 ha est partagé en 6 parcelles égales. Aire d’une parcelle en m² ?", "a": ["4 000"], "k": "num", "why": "2,4 ha = 24 000 m² ; 24 000 : 6 = 4 000 m².", "hint": "", "u": "m²"},
    {"t": "text", "p": "Une pelouse rectangulaire de 12 m sur 10 m contient un massif carré de 2 m de côté et un bassin rond de rayon 1 m (π ≈ 3,14). Aire de pelouse ?", "a": ["112,86"], "k": "num", "why": "120 – 4 – 3,14 = 112,86 m².", "hint": "", "u": "m²"}
   ]}
  ]},
  {"id": "conv-e", "letter": "E", "title": "Unités de volume", "series": [
   {"id": "conv-e-1", "title": "Convertir des volumes", "intro": "Pour les volumes, chaque unité est 1 000 fois plus grande que la suivante.", "q": [
    {"t": "text", "p": "Convertis : 841 000 dm³ = … m³", "a": ["841"], "k": "num", "why": "1 dm³ = 0,001 m³, donc 841 000 × 0,001 = 841 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Convertis : 433 dm³ = … dam³", "a": ["0,000433"], "k": "num", "why": "1 dm³ = 0,000001 dam³, donc 433 × 0,000001 = 0,000433 dam³.", "hint": "", "u": "dam³"},
    {"t": "text", "p": "Convertis : 268 000 mm³ = … dm³", "a": ["0,268"], "k": "num", "why": "1 mm³ = 0,000001 dm³, donc 268 000 × 0,000001 = 0,268 dm³.", "hint": "", "u": "dm³"},
    {"t": "text", "p": "Convertis : 83 700 m³ = … dam³", "a": ["83,7"], "k": "num", "why": "1 m³ = 0,001 dam³, donc 83 700 × 0,001 = 83,7 dam³.", "hint": "", "u": "dam³"},
    {"t": "text", "p": "Convertis : 90 500 dm³ = … m³", "a": ["90,5"], "k": "num", "why": "1 dm³ = 0,001 m³, donc 90 500 × 0,001 = 90,5 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Convertis : 416 000 m³ = … hm³", "a": ["0,416"], "k": "num", "why": "1 m³ = 0,000001 hm³, donc 416 000 × 0,000001 = 0,416 hm³.", "hint": "", "u": "hm³"},
    {"t": "text", "p": "Convertis : 96,7 cm³ = … mm³", "a": ["96 700"], "k": "num", "why": "1 cm³ = 1 000 mm³, donc 96,7 × 1 000 = 96 700 mm³.", "hint": "", "u": "mm³"},
    {"t": "text", "p": "Convertis : 58,1 cm³ = … m³", "a": ["0,0000581"], "k": "num", "why": "1 cm³ = 0,000001 m³, donc 58,1 × 0,000001 = 0,0000581 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Convertis : 59,7 cm³ = … dm³", "a": ["0,0597"], "k": "num", "why": "1 cm³ = 0,001 dm³, donc 59,7 × 0,001 = 0,0597 dm³.", "hint": "", "u": "dm³"},
    {"t": "text", "p": "Convertis : 19 700 cm³ = … m³", "a": ["0,0197"], "k": "num", "why": "1 cm³ = 0,000001 m³, donc 19 700 × 0,000001 = 0,0197 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Convertis : 4 870 hm³ = … dam³", "a": ["4 870 000"], "k": "num", "why": "1 hm³ = 1 000 dam³, donc 4 870 × 1 000 = 4 870 000 dam³.", "hint": "", "u": "dam³"},
    {"t": "text", "p": "Convertis : 38,3 dam³ = … hm³", "a": ["0,0383"], "k": "num", "why": "1 dam³ = 0,001 hm³, donc 38,3 × 0,001 = 0,0383 hm³.", "hint": "", "u": "hm³"}
   ]},
   {"id": "conv-e-2", "title": "Volumes et capacités", "intro": "1 dm³ = 1 l ; 1 cm³ = 1 ml ; 1 m³ = 1 000 l.", "q": [
    {"t": "text", "p": "Convertis : 728 ml = … cm³", "a": ["728"], "k": "num", "why": "1 ml = 1 cm³, donc 728 × 1 = 728 cm³.", "hint": "", "u": "cm³"},
    {"t": "text", "p": "Convertis : 6,34 m³ = … l", "a": ["6 340"], "k": "num", "why": "1 m³ = 1 000 l, donc 6,34 × 1 000 = 6 340 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 1 008 dl = … cm³", "a": ["100 800"], "k": "num", "why": "1 dl = 100 cm³, donc 1 008 × 100 = 100 800 cm³.", "hint": "", "u": "cm³"},
    {"t": "text", "p": "Convertis : 3,2 cl = … mm³", "a": ["32 000"], "k": "num", "why": "1 cl = 10 000 mm³, donc 3,2 × 10 000 = 32 000 mm³.", "hint": "", "u": "mm³"},
    {"t": "text", "p": "Convertis : 0,02 m³ = … dal", "a": ["2"], "k": "num", "why": "1 m³ = 100 dal, donc 0,02 × 100 = 2 dal.", "hint": "", "u": "dal"},
    {"t": "text", "p": "Convertis : 31,3 dm³ = … hl", "a": ["0,313"], "k": "num", "why": "1 dm³ = 0,01 hl, donc 31,3 × 0,01 = 0,313 hl.", "hint": "", "u": "hl"},
    {"t": "text", "p": "Convertis : 0,15 dm³ = … cl", "a": ["15"], "k": "num", "why": "1 dm³ = 100 cl, donc 0,15 × 100 = 15 cl.", "hint": "", "u": "cl"},
    {"t": "text", "p": "Convertis : 3 m³ = … l", "a": ["3 000"], "k": "num", "why": "1 m³ = 1 000 l, donc 3 × 1 000 = 3 000 l.", "hint": "", "u": "l"},
    {"t": "text", "p": "Convertis : 0,5 dm³ = … dal", "a": ["0,05"], "k": "num", "why": "1 dm³ = 0,1 dal, donc 0,5 × 0,1 = 0,05 dal.", "hint": "", "u": "dal"},
    {"t": "text", "p": "Convertis : 12 600 cm³ = … l", "a": ["12,6"], "k": "num", "why": "1 cm³ = 0,001 l, donc 12 600 × 0,001 = 12,6 l.", "hint": "", "u": "l"}
   ]},
   {"id": "conv-e-3", "title": "Problèmes de volume", "intro": "Volume du pavé : L × l × h.", "q": [
    {"t": "text", "p": "Une salle mesure 8 m de long, 6 m de large et 3 m de haut. Volume ?", "a": ["144"], "k": "num", "why": "8 × 6 × 3 = 144 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Une cuve à essence : longueur 7,8 m, largeur 2,5 m, hauteur d’essence 1,3 m. Volume d’essence ?", "a": ["25,35"], "k": "num", "why": "7,8 × 2,5 × 1,3 = 25,35 m³.", "hint": "", "u": "m³"},
    {"t": "text", "p": "Une boîte de conserve cylindrique : diamètre 10 cm, hauteur 15 cm. Volume ? (π ≈ 3,14, arrondi au centième)", "a": ["1 177,50"], "k": "num", "why": "π × r² × h = 3,14 × 5 × 5 × 15 = 1 177,50 cm³.", "hint": "", "u": "cm³"},
    {"t": "text", "p": "Un ballon de diamètre 24 cm. Volume de la sphère ? (4/3 × π × r³, π ≈ 3,14, arrondi au centième)", "a": ["7 234,56"], "k": "num", "why": "4 × 3,14 × 12³ : 3 = 7 234,56 cm³.", "hint": "", "u": "cm³"},
    {"t": "text", "p": "Un bac à fleurs de 107,6 cm sur 62,6 cm, rempli sur 43,8 cm de hauteur. Volume en litres ? (arrondi au centième)", "a": ["295,03"], "k": "num", "why": "Volume en cm³ : 107,6 × 62,6 × 43,8 ; puis ÷ 1 000 pour les litres.", "hint": "", "u": "L"},
    {"t": "text", "p": "Un aquarium de 60 cm sur 30 cm sur 40 cm. Combien de litres d’eau quand il est plein ?", "a": ["72"], "k": "num", "why": "72 000 cm³ = 72 dm³ = 72 L.", "hint": "", "u": "L"}
   ]}
  ]}
  ],
  "tests": [
   {"id": "conv-1", "title": "Test 4 – Conversions", "desc": "Convertir longueurs, poids, capacités, volumes ; calculs de mesures.", "sections": [
    {"id": "a", "title": "Longueurs", "module": "conv-a", "q": [
     {"t": "text", "p": "Convertis : 18 km = … m", "a": ["18 000"], "k": "num", "why": "1 km = 1 000 m, donc 18 × 1 000 = 18 000 m.", "hint": "", "u": "m"},
     {"t": "text", "p": "Calcule en hm : 3 km + 2 hm", "a": ["32"], "k": "num", "why": "Convertis tout en hm avant de calculer : résultat 32 hm.", "hint": "", "u": "hm"},
     {"t": "text", "p": "Convertis : 14 dam = … cm", "a": ["14 000"], "k": "num", "why": "1 dam = 1 000 cm, donc 14 × 1 000 = 14 000 cm.", "hint": "", "u": "cm"}
    ]},
    {"id": "b", "title": "Poids", "module": "conv-b", "q": [
     {"t": "text", "p": "Convertis : 42 625 mg = … g", "a": ["42,625"], "k": "num", "why": "1 mg = 0,001 g, donc 42 625 × 0,001 = 42,625 g.", "hint": "", "u": "g"},
     {"t": "text", "p": "Convertis : 4 dag = … g", "a": ["40"], "k": "num", "why": "1 dag = 10 g, donc 4 × 10 = 40 g.", "hint": "", "u": "g"},
     {"t": "text", "p": "Convertis : 21,5 q = … t", "a": ["2,15"], "k": "num", "why": "1 q = 0,1 t, donc 21,5 × 0,1 = 2,15 t.", "hint": "", "u": "t"}
    ]},
    {"id": "c", "title": "Capacités", "module": "conv-c", "q": [
     {"t": "text", "p": "Convertis : 3 540 ml = … l", "a": ["3,54"], "k": "num", "why": "1 ml = 0,001 l, donc 3 540 × 0,001 = 3,54 l.", "hint": "", "u": "l"},
     {"t": "text", "p": "Convertis : 1,28 hl = … l", "a": ["128"], "k": "num", "why": "1 hl = 100 l, donc 1,28 × 100 = 128 l.", "hint": "", "u": "l"},
     {"t": "text", "p": "Convertis : 14,7 cl = … l", "a": ["0,147"], "k": "num", "why": "1 cl = 0,01 l, donc 14,7 × 0,01 = 0,147 l.", "hint": "", "u": "l"}
    ]},
    {"id": "d", "title": "Volumes", "module": "conv-e", "q": [
     {"t": "text", "p": "Convertis : 49 625 mm³ = … cm³", "a": ["49,625"], "k": "num", "why": "1 mm³ = 0,001 cm³, donc 49 625 × 0,001 = 49,625 cm³.", "hint": "", "u": "cm³"},
     {"t": "text", "p": "Convertis : 0,053 m³ = … dm³", "a": ["53"], "k": "num", "why": "1 m³ = 1 000 dm³, donc 0,053 × 1 000 = 53 dm³.", "hint": "", "u": "dm³"},
     {"t": "text", "p": "Convertis : 225 630 cm³ = … m³", "a": ["0,22563"], "k": "num", "why": "1 cm³ = 0,000001 m³, donc 225 630 × 0,000001 = 0,22563 m³.", "hint": "", "u": "m³"}
    ]},
    {"id": "e", "title": "Calculs de mesures", "module": "conv-a", "q": [
     {"t": "text", "p": "Calcule en m : 6,5 m + 230 cm", "a": ["8,8"], "k": "num", "why": "Convertis tout en m avant de calculer : résultat 8,8 m.", "hint": "", "u": "m"},
     {"t": "text", "p": "Calcule en cm : 2 m – 15 cm", "a": ["185"], "k": "num", "why": "Convertis tout en cm avant de calculer : résultat 185 cm.", "hint": "", "u": "cm"},
     {"t": "text", "p": "Calcule en kg : 0,75 t – 4,2 q", "a": ["330"], "k": "num", "why": "Convertis tout en kg avant de calculer : résultat 330 kg.", "hint": "", "u": "kg"},
     {"t": "text", "p": "Calcule en g : 385 g + 5 hg", "a": ["885"], "k": "num", "why": "Convertis tout en g avant de calculer : résultat 885 g.", "hint": "", "u": "g"},
     {"t": "text", "p": "Calcule en l : 4,5 l + 80 cl", "a": ["5,3"], "k": "num", "why": "Convertis tout en l avant de calculer : résultat 5,3 l.", "hint": "", "u": "l"},
     {"t": "text", "p": "Calcule en cl : 3 l – 200 cl", "a": ["100"], "k": "num", "why": "Convertis tout en cl avant de calculer : résultat 100 cl.", "hint": "", "u": "cl"}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-conv", "title": "Évaluation – Conversions et mesures", "desc": "Courses, jardin, aquarium, médicaments, chargement, carrelage et terrains.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "conv-a", "q": [
     {"t": "text", "p": "Combien de verres de 25 cl peut-on remplir avec une bouteille de 1,5 litre ?", "a": ["6"], "k": "num", "why": "1,5 l = 150 cl ; 150 : 25 = 6 verres.", "hint": "", "u": "verres"},
     {"t": "text", "p": "Tu achètes 750 g de tomates et 1,2 kg de pommes de terre. Quelle est la masse totale en kg ?", "a": ["1,95"], "k": "num", "why": "750 g = 0,75 kg ; 0,75 + 1,2 = 1,95 kg.", "hint": "", "u": "kg"},
     {"t": "text", "p": "Une chambre rectangulaire mesure 4 m sur 3,5 m. Quelle est son aire ?", "a": ["14"], "k": "num", "why": "4 × 3,5 = 14 m².", "hint": "", "u": "m²"},
     {"t": "text", "p": "Combien de mètres de clôture faut-il pour faire le tour d’un jardin de 12 m sur 8 m ?", "a": ["40"], "k": "num", "why": "2 × (12 + 8) = 40 m.", "hint": "", "u": "m"},
     {"t": "text", "p": "Un aquarium mesure 50 cm × 30 cm × 40 cm. Combien de litres peut-il contenir ?", "a": ["60"], "k": "num", "why": "50 × 30 × 40 = 60 000 cm³ = 60 dm³ = 60 litres.", "hint": "", "u": "litres"},
     {"t": "text", "p": "Une randonnée fait 2,5 km. Combien de mètres cela fait-il ?", "a": ["2500"], "k": "num", "why": "2,5 × 1 000 = 2 500 m.", "hint": "", "u": "m"},
     {"t": "text", "p": "Un sirop se prend par 5 ml, 3 fois par jour, pendant 6 jours. Combien de centilitres en tout ?", "a": ["9"], "k": "num", "why": "5 × 3 × 6 = 90 ml = 9 cl.", "hint": "", "u": "cl"}
    ]},
    {"id": "t", "title": "Au travail", "module": "conv-d", "q": [
     {"t": "text", "p": "Un camion peut transporter 3,2 t. Il contient déjà 1 850 kg de marchandises. Combien de kg peut-il encore charger ?", "a": ["1350"], "k": "num", "why": "3,2 t = 3 200 kg ; 3 200 − 1 850 = 1 350 kg.", "hint": "", "u": "kg"},
     {"t": "text", "p": "Un carreleur couvre une pièce de 6 m sur 4,5 m. Une boîte de carrelage couvre 1,5 m². Combien de boîtes faut-il ?", "a": ["18"], "k": "num", "why": "6 × 4,5 = 27 m² ; 27 : 1,5 = 18 boîtes.", "hint": "", "u": "boîtes"},
     {"t": "text", "p": "Une cuve de 2 m × 1,5 m × 1 m est pleine d’eau. Combien de litres contient-elle ?", "a": ["3000"], "k": "num", "why": "2 × 1,5 × 1 = 3 m³ = 3 000 litres.", "hint": "", "u": "litres"},
     {"t": "text", "p": "Un terrain de 2,4 ha est découpé en parcelles de 800 m². Combien de parcelles obtient-on ?", "a": ["30"], "k": "num", "why": "2,4 ha = 24 000 m² ; 24 000 : 800 = 30 parcelles.", "hint": "", "u": "parcelles"},
     {"t": "text", "p": "Un câble de 50 m est coupé en morceaux de 1,25 m. Combien de morceaux obtient-on ?", "a": ["40"], "k": "num", "why": "50 : 1,25 = 40 morceaux.", "hint": "", "u": "morceaux"},
     {"t": "text", "p": "Un colis pèse 2 kg 350 g. Écris sa masse en kg.", "a": ["2,35"], "k": "num", "why": "350 g = 0,35 kg, donc 2,35 kg.", "hint": "", "u": "kg"},
     {"t": "text", "p": "Un litre de peinture couvre 10 m². Il faut peindre un mur de 8 m sur 2,5 m, en deux couches. Combien de litres faut-il ?", "a": ["4"], "k": "num", "why": "8 × 2,5 = 20 m², deux couches : 40 m². 40 : 10 = 4 litres.", "hint": "", "u": "litres"}
    ]}
   ]}
  ]
 },
 {"id": "fra", "title": "Fraction", "letter": "F", "desc": "Diviseurs, nombres premiers, PGCD, simplifier, puis calculer avec des fractions.", "modules": [
  {"id": "fra-a", "letter": "A", "title": "Divisibilité, PGCD et simplification", "series": [
   {"id": "fra-a-1", "title": "Critères de divisibilité", "intro": "Par 2 : pair. Par 3 : somme des chiffres dans la table de 3. Par 5 : finit par 0 ou 5. Par 10 : finit par 0.", "q": [
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont divisibles par 2 ?", "o": ["42", "124", "200", "390", "95", "54", "98", "189", "86", "450", "45"], "c": [0, 1, 2, 3, 5, 6, 8, 9], "multi": true, "why": "Un nombre pair (se termine par 0, 2, 4, 6, 8) est divisible par 2."},
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont divisibles par 3 ?", "o": ["42", "124", "200", "390", "95", "54", "98", "189", "86", "450", "45"], "c": [0, 3, 5, 7, 9, 10], "multi": true, "why": "Divisible par 3 : la somme des chiffres est dans la table de 3."},
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont divisibles par 5 ?", "o": ["42", "124", "200", "390", "95", "54", "98", "189", "86", "450", "45"], "c": [2, 3, 4, 9, 10], "multi": true, "why": "Divisible par 5 : se termine par 0 ou 5."},
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont divisibles par 10 ?", "o": ["42", "124", "200", "390", "95", "54", "98", "189", "86", "450", "45"], "c": [2, 3, 9], "multi": true, "why": "Divisible par 10 : se termine par 0."}
   ]},
   {"id": "fra-a-2", "title": "Nombres premiers", "intro": "Un nombre premier a exactement deux diviseurs : 1 et lui-même.", "q": [
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont premiers ?", "o": ["2", "9", "13", "21", "29", "33", "37", "49", "51", "53"], "c": [0, 2, 4, 6, 9], "multi": true, "why": "Un nombre premier n’a que deux diviseurs : 1 et lui-même."},
    {"t": "choice", "p": "Parmi ces nombres, lesquels sont premiers ?", "o": ["1", "11", "15", "17", "23", "27", "31", "39", "41", "57"], "c": [1, 3, 4, 6, 8], "multi": true, "why": "1 n’est pas premier. 15, 27, 39, 57 sont divisibles par 3."}
   ]},
   {"id": "fra-a-3", "title": "Facteurs premiers", "intro": "Divise successivement par 2, 3, 5, 7, 11, 13…", "q": [
    {"t": "text", "p": "Décompose 18 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2 × 3^2"], "k": "fact", "why": "18 = 2 × 3².", "hint": ""},
    {"t": "text", "p": "Décompose 24 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2^3 × 3"], "k": "fact", "why": "24 = 2³ × 3.", "hint": ""},
    {"t": "text", "p": "Décompose 30 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2 × 3 × 5"], "k": "fact", "why": "30 = 2 × 3 × 5.", "hint": ""},
    {"t": "text", "p": "Décompose 42 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2 × 3 × 7"], "k": "fact", "why": "42 = 2 × 3 × 7.", "hint": ""},
    {"t": "text", "p": "Décompose 49 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["7^2"], "k": "fact", "why": "49 = 7².", "hint": ""},
    {"t": "text", "p": "Décompose 196 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2^2 × 7^2"], "k": "fact", "why": "196 = 2² × 7².", "hint": ""},
    {"t": "text", "p": "Décompose 252 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2^2 × 3^2 × 7"], "k": "fact", "why": "252 = 2² × 3² × 7.", "hint": ""},
    {"t": "text", "p": "Décompose 455 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["5 × 7 × 13"], "k": "fact", "why": "455 = 5 × 7 × 13.", "hint": ""},
    {"t": "text", "p": "Décompose 546 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2 × 3 × 7 × 13"], "k": "fact", "why": "546 = 2 × 3 × 7 × 13.", "hint": ""},
    {"t": "text", "p": "Décompose 840 en produit de facteurs premiers (ex. 2 × 3 × 3 ou 2 × 3²).", "a": ["2^3 × 3 × 5 × 7"], "k": "fact", "why": "840 = 2³ × 3 × 5 × 7.", "hint": ""}
   ]},
   {"id": "fra-a-4", "title": "Le PGCD", "intro": "PGCD = facteurs premiers communs, au plus petit exposant.", "q": [
    {"t": "text", "p": "Calcule le PGCD de 504, 210 et 168.", "a": ["42"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2 × 3 × 7.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 252, 294 et 84.", "a": ["42"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2 × 3 × 7.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 420, 105 et 840.", "a": ["105"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 3 × 5 × 7.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 36 et 48.", "a": ["12"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2² × 3.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 84 et 126.", "a": ["42"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2 × 3 × 7.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 144 et 240.", "a": ["48"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2⁴ × 3.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 108 et 156.", "a": ["12"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 2² × 3.", "hint": ""},
    {"t": "text", "p": "Calcule le PGCD de 728 et 1001.", "a": ["91"], "k": "num", "why": "PGCD = produit des facteurs premiers communs, avec le plus petit exposant : 7 × 13.", "hint": ""}
   ]},
   {"id": "fra-a-5", "title": "Simplifier une fraction", "intro": "Divise le numérateur et le dénominateur par leur PGCD.", "q": [
    {"t": "multi", "p": "Simplifie la fraction {108/156} (fraction irréductible).", "f": [{"l": "numérateur", "a": "9"}, {"l": "dénominateur", "a": "13"}], "layout": "frac", "show": "{9/13}", "why": "PGCD(108, 156) = 12 ; 108 : 12 = 9 et 156 : 12 = 13.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {144/240} (fraction irréductible).", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "5"}], "layout": "frac", "show": "{3/5}", "why": "PGCD(144, 240) = 48 ; 144 : 48 = 3 et 240 : 48 = 5.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {728/1001} (fraction irréductible).", "f": [{"l": "numérateur", "a": "8"}, {"l": "dénominateur", "a": "11"}], "layout": "frac", "show": "{8/11}", "why": "PGCD(728, 1001) = 91 ; 728 : 91 = 8 et 1001 : 91 = 11.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {792/144} (fraction irréductible).", "f": [{"l": "numérateur", "a": "11"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{11/2}", "why": "PGCD(792, 144) = 72 ; 792 : 72 = 11 et 144 : 72 = 2.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {84/126} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(84, 126) = 42 ; 84 : 42 = 2 et 126 : 42 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {45/75} (fraction irréductible).", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "5"}], "layout": "frac", "show": "{3/5}", "why": "PGCD(45, 75) = 15 ; 45 : 15 = 3 et 75 : 15 = 5.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {68/85} (fraction irréductible).", "f": [{"l": "numérateur", "a": "4"}, {"l": "dénominateur", "a": "5"}], "layout": "frac", "show": "{4/5}", "why": "PGCD(68, 85) = 17 ; 68 : 17 = 4 et 85 : 17 = 5.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {150/210} (fraction irréductible).", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "7"}], "layout": "frac", "show": "{5/7}", "why": "PGCD(150, 210) = 30 ; 150 : 30 = 5 et 210 : 30 = 7.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {231/330} (fraction irréductible).", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{7/10}", "why": "PGCD(231, 330) = 33 ; 231 : 33 = 7 et 330 : 33 = 10.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {360/480} (fraction irréductible).", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "4"}], "layout": "frac", "show": "{3/4}", "why": "PGCD(360, 480) = 120 ; 360 : 120 = 3 et 480 : 120 = 4.", "z": false}
   ]},
   {"id": "fra-a-6", "title": "Même dénominateur", "intro": "Cherche le plus petit multiple commun des dénominateurs.", "q": [
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {1/10} et {13/20}.", "f": [{"l": "1re fraction : numérateur", "a": "2"}, {"l": "2e fraction : numérateur", "a": "13"}, {"l": "dénominateur commun", "a": "20"}], "layout": "row", "show": "{2/20} et {13/20}", "why": "Le plus petit multiple commun de 10 et 20 est 20. {2/20} et {13/20}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {3/6} et {9/14}.", "f": [{"l": "1re fraction : numérateur", "a": "21"}, {"l": "2e fraction : numérateur", "a": "27"}, {"l": "dénominateur commun", "a": "42"}], "layout": "row", "show": "{21/42} et {27/42}", "why": "Le plus petit multiple commun de 6 et 14 est 42. {21/42} et {27/42}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {3/4} et {5/8}.", "f": [{"l": "1re fraction : numérateur", "a": "6"}, {"l": "2e fraction : numérateur", "a": "5"}, {"l": "dénominateur commun", "a": "8"}], "layout": "row", "show": "{6/8} et {5/8}", "why": "Le plus petit multiple commun de 4 et 8 est 8. {6/8} et {5/8}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {3/8} et {5/16}.", "f": [{"l": "1re fraction : numérateur", "a": "6"}, {"l": "2e fraction : numérateur", "a": "5"}, {"l": "dénominateur commun", "a": "16"}], "layout": "row", "show": "{6/16} et {5/16}", "why": "Le plus petit multiple commun de 8 et 16 est 16. {6/16} et {5/16}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {3/9} et {7/21}.", "f": [{"l": "1re fraction : numérateur", "a": "21"}, {"l": "2e fraction : numérateur", "a": "21"}, {"l": "dénominateur commun", "a": "63"}], "layout": "row", "show": "{21/63} et {21/63}", "why": "Le plus petit multiple commun de 9 et 21 est 63. {21/63} et {21/63}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {5/24} et {3/8}.", "f": [{"l": "1re fraction : numérateur", "a": "5"}, {"l": "2e fraction : numérateur", "a": "9"}, {"l": "dénominateur commun", "a": "24"}], "layout": "row", "show": "{5/24} et {9/24}", "why": "Le plus petit multiple commun de 24 et 8 est 24. {5/24} et {9/24}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {7/15} et {5/12}.", "f": [{"l": "1re fraction : numérateur", "a": "28"}, {"l": "2e fraction : numérateur", "a": "25"}, {"l": "dénominateur commun", "a": "60"}], "layout": "row", "show": "{28/60} et {25/60}", "why": "Le plus petit multiple commun de 15 et 12 est 60. {28/60} et {25/60}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {11/18} et {7/12}.", "f": [{"l": "1re fraction : numérateur", "a": "22"}, {"l": "2e fraction : numérateur", "a": "21"}, {"l": "dénominateur commun", "a": "36"}], "layout": "row", "show": "{22/36} et {21/36}", "why": "Le plus petit multiple commun de 18 et 12 est 36. {22/36} et {21/36}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {3/10} et {4/15}.", "f": [{"l": "1re fraction : numérateur", "a": "9"}, {"l": "2e fraction : numérateur", "a": "8"}, {"l": "dénominateur commun", "a": "30"}], "layout": "row", "show": "{9/30} et {8/30}", "why": "Le plus petit multiple commun de 10 et 15 est 30. {9/30} et {8/30}.", "z": false},
    {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {7/12} et {5/8}.", "f": [{"l": "1re fraction : numérateur", "a": "14"}, {"l": "2e fraction : numérateur", "a": "15"}, {"l": "dénominateur commun", "a": "24"}], "layout": "row", "show": "{14/24} et {15/24}", "why": "Le plus petit multiple commun de 12 et 8 est 24. {14/24} et {15/24}.", "z": false}
   ]}
  ]},
  {"id": "fra-b", "letter": "B", "title": "Calculs sur les fractions", "series": [
   {"id": "fra-b-1", "title": "Additions", "intro": "Même dénominateur, on additionne les numérateurs. Simplifie le résultat.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {2/4} + {1/8}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "8"}], "layout": "frac", "show": "{5/8}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {5/8}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/3} + {4/5}", "f": [{"l": "numérateur", "a": "22"}, {"l": "dénominateur", "a": "15"}], "layout": "frac", "show": "{22/15}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {22/15}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {9/14} + {3/2}", "f": [{"l": "numérateur", "a": "15"}, {"l": "dénominateur", "a": "7"}], "layout": "frac", "show": "{15/7}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {15/7}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {7/6} + {1/3}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{3/2}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {3/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {4/5} + {8/45}", "f": [{"l": "numérateur", "a": "44"}, {"l": "dénominateur", "a": "45"}], "layout": "frac", "show": "{44/45}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {44/45}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {1/4} + {2/6}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "12"}], "layout": "frac", "show": "{7/12}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {7/12}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/8} + {1/6}", "f": [{"l": "numérateur", "a": "13"}, {"l": "dénominateur", "a": "24"}], "layout": "frac", "show": "{13/24}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {13/24}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/5} + {3/10}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{7/10}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {7/10}.", "z": false}
   ]},
   {"id": "fra-b-2", "title": "Soustractions", "intro": "Même dénominateur, on soustrait les numérateurs.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {4/5} – {3/4}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "20"}], "layout": "frac", "show": "{1/20}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/20}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {7/9} – {3/5}", "f": [{"l": "numérateur", "a": "8"}, {"l": "dénominateur", "a": "45"}], "layout": "frac", "show": "{8/45}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {8/45}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {4/13} – {9/52}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "52"}], "layout": "frac", "show": "{7/52}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {7/52}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {8/9} – {2/3}", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "9"}], "layout": "frac", "show": "{2/9}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {2/9}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {24/33} – {15/21}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "77"}], "layout": "frac", "show": "{1/77}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/77}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {5/6} – {1/4}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "12"}], "layout": "frac", "show": "{7/12}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {7/12}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {7/10} – {2/5}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{3/10}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {3/10}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {11/12} – {3/8}", "f": [{"l": "numérateur", "a": "13"}, {"l": "dénominateur", "a": "24"}], "layout": "frac", "show": "{13/24}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {13/24}.", "z": false}
   ]},
   {"id": "fra-b-3", "title": "Multiplications", "intro": "Numérateur × numérateur ; dénominateur × dénominateur.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {7/5} × {3/7}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "5"}], "layout": "frac", "show": "{3/5}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {3/5}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/7} × {5/11}", "f": [{"l": "numérateur", "a": "15"}, {"l": "dénominateur", "a": "77"}], "layout": "frac", "show": "{15/77}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {15/77}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {4/9} × {7/12}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "27"}], "layout": "frac", "show": "{7/27}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {7/27}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/3} × {3/5}", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "5"}], "layout": "frac", "show": "{2/5}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {2/5}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {5/6} × {9/10}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "4"}], "layout": "frac", "show": "{3/4}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {3/4}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {12/5} × {5/8}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{3/2}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {3/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/4} × {8/9}", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {2/3}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {7/3} × {6/14}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "1"}], "layout": "frac", "show": "1", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : 1.", "z": false}
   ]},
   {"id": "fra-b-4", "title": "Divisions", "intro": "Diviser par une fraction = multiplier par son inverse.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {9/7} : {3/7}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "1"}], "layout": "frac", "show": "3", "why": "Diviser, c’est multiplier par l’inverse. Résultat : 3.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {28/11} : {7/11}", "f": [{"l": "numérateur", "a": "4"}, {"l": "dénominateur", "a": "1"}], "layout": "frac", "show": "4", "why": "Diviser, c’est multiplier par l’inverse. Résultat : 4.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {32/7} : {8/7}", "f": [{"l": "numérateur", "a": "4"}, {"l": "dénominateur", "a": "1"}], "layout": "frac", "show": "4", "why": "Diviser, c’est multiplier par l’inverse. Résultat : 4.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/5} : {2/7}", "f": [{"l": "numérateur", "a": "21"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{21/10}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {21/10}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {27/81} : {9/12}", "f": [{"l": "numérateur", "a": "4"}, {"l": "dénominateur", "a": "9"}], "layout": "frac", "show": "{4/9}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {4/9}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {60/57} : {12/19}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{5/3}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {5/3}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/3} : {4/9}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{3/2}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {3/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {5/8} : {15/16}", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {2/3}.", "z": false}
   ]},
   {"id": "fra-b-5", "title": "Problèmes", "intro": "Traduis en fractions, calcule, simplifie.", "q": [
    {"t": "multi", "p": "La famille Sylvestre a dépensé {2/5} de son budget en hébergement, {2/7} en nourriture et {1/7} en loisirs. Quelle fraction a-t-elle dépensée au total ?", "f": [{"l": "numérateur", "a": "29"}, {"l": "dénominateur", "a": "35"}], "layout": "frac", "show": "{29/35}", "why": "2/5 + 2/7 + 1/7 = 14/35 + 10/35 + 5/35 = 29/35.", "z": false},
    {"t": "multi", "p": "Même famille : quelle fraction du budget lui reste-t-il pour la dernière semaine ?", "f": [{"l": "numérateur", "a": "6"}, {"l": "dénominateur", "a": "35"}], "layout": "frac", "show": "{6/35}", "why": "Le budget total vaut 35/35 : 35/35 – 29/35 = 6/35.", "z": false},
    {"t": "multi", "p": "Dans un magasin, {3/7} d’une livraison sont des pantalons, {1/4} des tee-shirts et {1/5} des pulls. Quelle fraction de la livraison représentent ces trois types d’articles ?", "f": [{"l": "numérateur", "a": "123"}, {"l": "dénominateur", "a": "140"}], "layout": "frac", "show": "{123/140}", "why": "Dénominateur commun : 140. 60/140 + 35/140 + 28/140 = 123/140.", "z": false},
    {"t": "multi", "p": "Même livraison : quelle fraction représente le reste ?", "f": [{"l": "numérateur", "a": "17"}, {"l": "dénominateur", "a": "140"}], "layout": "frac", "show": "{17/140}", "why": "140/140 – 123/140 = 17/140.", "z": false},
    {"t": "text", "p": "Une recette demande 3/4 de litre de lait. On veut en faire la moitié. Combien de litres de lait ? (réponds en décimal)", "a": ["0,375"], "k": "num", "why": "3/4 × 1/2 = 3/8 = 0,375 L.", "hint": "", "u": "L"},
    {"t": "text", "p": "Une corde de 36 m est coupée : on utilise les 2/3. Combien de mètres utilise-t-on ?", "a": ["24"], "k": "num", "why": "36 : 3 = 12 ; 12 × 2 = 24.", "hint": "", "u": "m"},
    {"t": "text", "p": "Dans une classe de 28 élèves, 3/7 sont des filles. Combien de filles ?", "a": ["12"], "k": "num", "why": "28 : 7 = 4 ; 4 × 3 = 12.", "hint": "", "u": "filles"},
    {"t": "text", "p": "Un réservoir de 60 L est plein aux 5/12. Combien de litres contient-il ?", "a": ["25"], "k": "num", "why": "60 : 12 = 5 ; 5 × 5 = 25.", "hint": "", "u": "L"}
   ]}
  ]},
  {"id": "fra-c", "letter": "C", "title": "Les fractions simples", "series": [
   {"id": "fra-c-1", "title": "Simplifier (petits nombres)", "intro": "Cherche un diviseur commun : 2, 3, 5…", "q": [
    {"t": "multi", "p": "Simplifie la fraction {6/8} (fraction irréductible).", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "4"}], "layout": "frac", "show": "{3/4}", "why": "PGCD(6, 8) = 2 ; 6 : 2 = 3 et 8 : 2 = 4.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {10/15} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(10, 15) = 5 ; 10 : 5 = 2 et 15 : 5 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {12/18} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(12, 18) = 6 ; 12 : 6 = 2 et 18 : 6 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {14/21} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(14, 21) = 7 ; 14 : 7 = 2 et 21 : 7 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {20/30} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(20, 30) = 10 ; 20 : 10 = 2 et 30 : 10 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {18/27} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(18, 27) = 9 ; 18 : 9 = 2 et 27 : 9 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {16/24} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(16, 24) = 8 ; 16 : 8 = 2 et 24 : 8 = 3.", "z": false},
    {"t": "multi", "p": "Simplifie la fraction {25/35} (fraction irréductible).", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "7"}], "layout": "frac", "show": "{5/7}", "why": "PGCD(25, 35) = 5 ; 25 : 5 = 5 et 35 : 5 = 7.", "z": false}
   ]},
   {"id": "fra-c-2", "title": "Additions simples", "intro": "Dénominateurs petits.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {1/2} + {1/3}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "6"}], "layout": "frac", "show": "{5/6}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {5/6}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {1/4} + {1/6}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "12"}], "layout": "frac", "show": "{5/12}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {5/12}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/5} + {1/2}", "f": [{"l": "numérateur", "a": "9"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{9/10}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {9/10}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/4} + {1/3}", "f": [{"l": "numérateur", "a": "13"}, {"l": "dénominateur", "a": "12"}], "layout": "frac", "show": "{13/12}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {13/12}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {1/6} + {1/3}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{1/2}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {1/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/10} + {1/5}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{1/2}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {1/2}.", "z": false}
   ]},
   {"id": "fra-c-3", "title": "Soustractions simples", "intro": "Dénominateurs petits.", "q": [
    {"t": "multi", "p": "Calcule et simplifie : {1/2} – {1/3}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "6"}], "layout": "frac", "show": "{1/6}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/6}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/4} – {1/2}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "4"}], "layout": "frac", "show": "{1/4}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/4}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {5/6} – {1/3}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{1/2}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {2/3} – {1/4}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "12"}], "layout": "frac", "show": "{5/12}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {5/12}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {7/10} – {1/5}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{1/2}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/2}.", "z": false},
    {"t": "multi", "p": "Calcule et simplifie : {3/5} – {1/4}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "20"}], "layout": "frac", "show": "{7/20}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {7/20}.", "z": false}
   ]},
   {"id": "fra-c-4", "title": "Fraction → décimal", "intro": "Divise le numérateur par le dénominateur.", "q": [
    {"t": "text", "p": "Écris {1/2} sous forme décimale.", "a": ["0,5"], "k": "num", "why": "1 : 2 = 0,5.", "hint": ""},
    {"t": "text", "p": "Écris {1/4} sous forme décimale.", "a": ["0,25"], "k": "num", "why": "1 : 4 = 0,25.", "hint": ""},
    {"t": "text", "p": "Écris {3/4} sous forme décimale.", "a": ["0,75"], "k": "num", "why": "3 : 4 = 0,75.", "hint": ""},
    {"t": "text", "p": "Écris {1/5} sous forme décimale.", "a": ["0,2"], "k": "num", "why": "1 : 5 = 0,2.", "hint": ""},
    {"t": "text", "p": "Écris {3/5} sous forme décimale.", "a": ["0,6"], "k": "num", "why": "3 : 5 = 0,6.", "hint": ""},
    {"t": "text", "p": "Écris {7/10} sous forme décimale.", "a": ["0,7"], "k": "num", "why": "7 : 10 = 0,7.", "hint": ""},
    {"t": "text", "p": "Écris {3/8} sous forme décimale.", "a": ["0,375"], "k": "num", "why": "3 : 8 = 0,375.", "hint": ""},
    {"t": "text", "p": "Écris {9/20} sous forme décimale.", "a": ["0,45"], "k": "num", "why": "9 : 20 = 0,45.", "hint": ""}
   ]}
  ]}
  ],
  "tests": [
   {"id": "fra-1", "title": "Test 7 – Fractions", "desc": "Simplifier, réduire au même dénominateur, effectuer des opérations.", "sections": [
    {"id": "a", "title": "Simplifier", "module": "fra-a", "q": [
     {"t": "multi", "p": "Simplifie la fraction {30/45} (fraction irréductible).", "f": [{"l": "numérateur", "a": "2"}, {"l": "dénominateur", "a": "3"}], "layout": "frac", "show": "{2/3}", "why": "PGCD(30, 45) = 15 ; 30 : 15 = 2 et 45 : 15 = 3.", "z": false},
     {"t": "multi", "p": "Simplifie la fraction {66/164} (fraction irréductible).", "f": [{"l": "numérateur", "a": "33"}, {"l": "dénominateur", "a": "82"}], "layout": "frac", "show": "{33/82}", "why": "PGCD(66, 164) = 2 ; 66 : 2 = 33 et 164 : 2 = 82.", "z": false}
    ]},
    {"id": "b", "title": "Même dénominateur", "module": "fra-a", "q": [
     {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {7/24} et {9/4}.", "f": [{"l": "1re fraction : numérateur", "a": "7"}, {"l": "2e fraction : numérateur", "a": "54"}, {"l": "dénominateur commun", "a": "24"}], "layout": "row", "show": "{7/24} et {54/24}", "why": "Le plus petit multiple commun de 24 et 4 est 24. {7/24} et {54/24}.", "z": false},
     {"t": "multi", "p": "Réduis au même dénominateur (le plus petit possible) : {7/54} et {14/11}.", "f": [{"l": "1re fraction : numérateur", "a": "77"}, {"l": "2e fraction : numérateur", "a": "756"}, {"l": "dénominateur commun", "a": "594"}], "layout": "row", "show": "{77/594} et {756/594}", "why": "Le plus petit multiple commun de 54 et 11 est 594. {77/594} et {756/594}.", "z": false}
    ]},
    {"id": "c", "title": "Opérations", "module": "fra-b", "q": [
     {"t": "multi", "p": "Calcule et simplifie : {1/5} + {3/6}", "f": [{"l": "numérateur", "a": "7"}, {"l": "dénominateur", "a": "10"}], "layout": "frac", "show": "{7/10}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {7/10}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {1/9} + {1/6}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "18"}], "layout": "frac", "show": "{5/18}", "why": "Même dénominateur, puis on additionne les numérateurs. Résultat : {5/18}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {1/2} – {3/8}", "f": [{"l": "numérateur", "a": "1"}, {"l": "dénominateur", "a": "8"}], "layout": "frac", "show": "{1/8}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {1/8}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {2/5} – {6/35}", "f": [{"l": "numérateur", "a": "8"}, {"l": "dénominateur", "a": "35"}], "layout": "frac", "show": "{8/35}", "why": "Même dénominateur, puis on soustrait les numérateurs. Résultat : {8/35}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {9/4} × {5/9}", "f": [{"l": "numérateur", "a": "5"}, {"l": "dénominateur", "a": "4"}], "layout": "frac", "show": "{5/4}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {5/4}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {3/5} × {3/7}", "f": [{"l": "numérateur", "a": "9"}, {"l": "dénominateur", "a": "35"}], "layout": "frac", "show": "{9/35}", "why": "On multiplie les numérateurs entre eux, les dénominateurs entre eux. Résultat : {9/35}.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {6/5} : {3/15}", "f": [{"l": "numérateur", "a": "6"}, {"l": "dénominateur", "a": "1"}], "layout": "frac", "show": "6", "why": "Diviser, c’est multiplier par l’inverse. Résultat : 6.", "z": false},
     {"t": "multi", "p": "Calcule et simplifie : {3/4} : {1/2}", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "2"}], "layout": "frac", "show": "{3/2}", "why": "Diviser, c’est multiplier par l’inverse. Résultat : {3/2}.", "z": false}
    ]}
   ]}
  ],
  "evaluations": [
   {"id": "eval-fra", "title": "Évaluation – Fractions", "desc": "Parts de pizza, budget, réservoir, équipes, commandes et stocks.", "sections": [
    {"id": "q", "title": "Au quotidien", "module": "fra-c", "q": [
     {"t": "multi", "p": "Une pizza est coupée en 8 parts égales. Tu en manges 3 et ton ami 2. Quelle fraction de la pizza reste-t-il ?", "layout": "frac", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "8"}], "show": "{3/8}", "why": "3 + 2 = 5 parts mangées sur 8 : il reste {3/8}."},
     {"t": "text", "p": "Le loyer représente {1/3} d’un salaire de 1 650 €. Quel est le montant du loyer ?", "a": ["550"], "k": "num", "why": "1 650 : 3 = 550 €.", "hint": "", "u": "€"},
     {"t": "text", "p": "Un réservoir de 50 litres est rempli aux {3/5}. Combien de litres contient-il ?", "a": ["30"], "k": "num", "why": "50 : 5 = 10, puis 10 × 3 = 30 litres.", "hint": "", "u": "litres"},
     {"t": "choice", "p": "Quelle part de gâteau est la plus grande ?", "o": ["{1/3} du gâteau", "{1/4} du gâteau", "{1/5} du gâteau"], "c": [0], "multi": false, "why": "Moins on coupe de parts, plus elles sont grandes : {1/3} > {1/4} > {1/5}."},
     {"t": "text", "p": "Écris la fraction {3/4} sous forme d’un nombre décimal.", "a": ["0,75"], "k": "num", "why": "3 : 4 = 0,75.", "hint": ""},
     {"t": "multi", "p": "Tu as lu {1/4} d’un livre lundi et {1/2} mardi. Quelle fraction du livre as-tu lue ?", "layout": "frac", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "4"}], "show": "{3/4}", "why": "{1/4} + {2/4} = {3/4}."},
     {"t": "text", "p": "Un article à 47 € est affiché « moitié prix ». Combien coûte-t-il ?", "a": ["23,5"], "k": "num", "why": "47 : 2 = 23,50 €.", "hint": "", "u": "€"}
    ]},
    {"id": "t", "title": "Au travail", "module": "fra-b", "q": [
     {"t": "text", "p": "Une équipe compte 24 personnes. Les {3/8} travaillent de nuit. Combien de personnes travaillent de nuit ?", "a": ["9"], "k": "num", "why": "24 : 8 = 3, puis 3 × 3 = 9 personnes.", "hint": "", "u": "personnes"},
     {"t": "multi", "p": "Une commande est préparée aux {2/5} le matin et au {1/3} l’après-midi. Quelle fraction reste-t-il à préparer ?", "layout": "frac", "f": [{"l": "numérateur", "a": "4"}, {"l": "dénominateur", "a": "15"}], "show": "{4/15}", "why": "{6/15} + {5/15} = {11/15} préparés. Il reste {15/15} − {11/15} = {4/15}."},
     {"t": "text", "p": "Sur un budget de 12 000 €, {1/4} est réservé au matériel. Quel est ce montant ?", "a": ["3000"], "k": "num", "why": "12 000 : 4 = 3 000 €.", "hint": "", "u": "€"},
     {"t": "multi", "p": "Sur 240 pièces contrôlées, 18 sont défectueuses. Écris cette fraction sous sa forme la plus simple.", "layout": "frac", "f": [{"l": "numérateur", "a": "3"}, {"l": "dénominateur", "a": "40"}], "show": "{3/40}", "why": "{18/240} : on divise par 6 (le PGCD), on obtient {3/40}."},
     {"t": "text", "p": "Un rouleau de ruban de 6 m est coupé en morceaux de {3/4} de mètre. Combien de morceaux obtient-on ?", "a": ["8"], "k": "num", "why": "6 : {3/4} = 6 × {4/3} = 8 morceaux.", "hint": "", "u": "morceaux"},
     {"t": "text", "p": "Sur un stock de 360 pièces, on a vendu les {5/6}. Combien de pièces reste-t-il ?", "a": ["60"], "k": "num", "why": "Il reste {1/6} du stock : 360 : 6 = 60 pièces.", "hint": "", "u": "pièces"},
     {"t": "choice", "p": "Deux associés se partagent une entreprise : l’un possède {2/5}, l’autre {3/7}. Qui possède la plus grande part ?", "o": ["celui qui a {2/5}", "celui qui a {3/7}", "ils ont la même part"], "c": [1], "multi": false, "why": "Même dénominateur 35 : {2/5} = {14/35} et {3/7} = {15/35}. {3/7} est plus grand."}
    ]}
   ]}
  ]
 }
]
};
