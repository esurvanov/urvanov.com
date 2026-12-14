---
title: Tours de Hanoï en ligne : solution du casse-tête, algorithme et pourquoi il faut 2ⁿ − 1 coups
seoTitle: Tours de Hanoï en ligne : solution, algorithme, 2ⁿ − 1
date: 2026-12-14
updated: 2026-12-15
description: Tours de Hanoï en ligne avec la carte de toutes les positions, la solution pas à pas, l'algorithme récursif et le minimum de coups pour 3, 4, 5 et 64 anneaux.
tags: Tours de Hanoï, casse-tête, mathématiques, récursivité, graphes de Cayley
category: research
layout: wide
math: true
mentions: Tours de Hanoï, tours de Hanoï en ligne, casse-tête tours de Hanoï, solution tours de Hanoï, algorithme tours de Hanoï, nombre minimal de coups, Édouard Lucas, légende des 64 disques, récursivité, 2^n − 1, système binaire, triangle de Sierpiński, graphe des états, diamètre d'un graphe, algorithme de Frame–Stewart, People's Proof
toc: answer=Réponse | play=En ligne | solve=Pas à pas | binary=Binaire | why=Pourquoi 2ⁿ − 1 | map=Carte des positions | four=Quatre piquets | legend=Légende | faq=Questions | next=Suite
---

Le casse-tête des tours de Hanoï à n anneaux se résout en au moins 2ⁿ − 1 coups : 3 anneaux en 7, 4 en 15, 5 en 31, 8 en 255. Pour déplacer le plus grand anneau, tous les autres doivent se trouver sur le troisième piquet ; chaque nouvel anneau double donc le travail et ajoute un coup.

<b-post series="kto">
<b-cta href="/peoples-proof/#fr" k="Problème ouvert · People's Proof" t="Travaillez sur un problème non résolu avec des mathématiciens, grâce à votre propre agent d'IA" icon="users">Le problème a été posé par les mathématiciens du projet CayleyPy, l'équipe qui a appris à un réseau de neurones à résoudre les Rubik's Cubes 4×4×4 et 5×5×5 : combien de coups faut-il à la disposition la plus emmêlée d'une rangée de 16 cartes, 134 ou 135 ? Personne ne le sait encore. Votre agent calcule, et un programme vérifie chaque résultat qu'il apporte.</b-cta>
<b-chapter id="answer" icon="help-circle" title="Réponse : combien de coups demandent les tours de Hanoï">
  <b-why>Le nombre minimal de coups pour une tour de n anneaux est 2ⁿ − 1. Impossible de faire moins<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “The minimum number of moves required to solve a Tower of Hanoi puzzle is 2^n − 1” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Les tours de Hanoï, ce sont trois piquets et une pile d'anneaux de tailles différentes sur celui de gauche. Il faut amener les anneaux sur le piquet de droite en respectant trois règles :

  <b-steps round>
    <step t="Un anneau par coup">On ne prend que l'anneau du dessus d'un piquet.</step>
    <step t="Petit sur grand">Un anneau va sur un piquet vide ou sur un anneau plus grand que lui.</step>
    <step t="But">Toute la tour, dans le même ordre, sur le piquet de droite.</step>
  </b-steps>

  Le nombre de coups $2^n - 1$ croît vite : chaque nouvel anneau le double. Le graphique le montre par la longueur des barres : de 3 à 8 anneaux, chaque barre est deux fois plus longue que la précédente, plus un coup.

  <b-art names="tower-of-hanoi-moves/answer" wide/>
  <b-cap>Nombre minimal de coups. Jusqu'à 8 anneaux les barres partagent une échelle ; 10 et 64 anneaux n'y tiennent pas.</b-cap>

  Le casse-tête a été inventé par le mathématicien français <a href="https://fr.wikipedia.org/wiki/%C3%89douard_Lucas" target="_blank" rel="noopener">Édouard Lucas</a> et publié en 1883. Le nombre 64 du graphique vient de la légende qu'il avait jointe au jeu ; elle est racontée à la fin de l'article.
</b-chapter>

<b-chapter id="play" icon="play" title="Tours de Hanoï en ligne : le modèle et la carte de toutes les positions">
  <b-why>La formule se sent mieux avec les mains. À gauche du modèle se trouve la tour : cliquez sur le piquet d'où prendre un anneau, puis sur le piquet où le poser. À droite se trouve la carte de toutes les positions de la tour : le point orange indique où vous êtes, la ligne bleue votre chemin, le cercle bleu le but.</b-why>

  <b-embed-frame src="/hanoi/?lang=fr" title="Tours de Hanoï en ligne avec la carte de toutes les positions" ratio="16/10"/>
  <b-cap>Le modèle s'ouvre aussi sur sa propre page : <a href="/hanoi/?lang=fr">tours de Hanoï en ligne avec la carte des positions</a>. Le bouton « Suggérer un coup » joue un coup sur le plus court chemin depuis la position actuelle.</b-cap>

  Sous la tour, le modèle affiche trois nombres : « coups joués », « le minimum possible » et « jusqu’au but sans erreur ». Le premier et le troisième disent si un coup était inutile. Tant qu'il n'y a pas d'erreur, leur somme vaut $2^n - 1$ : chaque coup joué rapproche le but d'un coup. Un coup inutile fait grandir la somme :

  <b-table>
    <table><thead>
    <tr><th>Quel coup a été joué</th><th>Ce que devient « jusqu’au but sans erreur »</th><th>Ce que devient la somme « joués + jusqu'au but »</th></tr>
    </thead><tbody>
    <tr><td>sur le plus court chemin</td><td>baisse de 1</td><td>ne change pas</td></tr>
    <tr><td>de côté</td><td>ne change pas</td><td>augmente de 1</td></tr>
    <tr><td>en arrière</td><td>augmente de 1</td><td>augmente de 2</td></tr>
    </tbody></table>
  </b-table>

  Le total d'une partie vaut donc $2^n - 1$, plus les coups de côté, plus deux fois les coups en arrière. Sur la carte de droite, les coups inutiles se voient tout de suite : la ligne bleue quitte le côté du grand triangle puis y revient.
</b-chapter>

<b-chapter id="solve" icon="list-check" title="Solution du casse-tête pas à pas : trois anneaux en 7 coups">
  <b-why>En parcourant la tour plusieurs fois avec le bouton « Suggérer un coup », une régularité apparaît : le plus petit anneau bouge un coup sur deux, toujours dans le même sens autour des piquets, et entre ses coups il y a exactement un autre coup permis.</b-why>

  <b-art names="tower-of-hanoi-moves/solve3" wide/>
  <b-cap>Huit positions à la suite : de tous les anneaux sur le piquet de gauche à tous sur celui de droite. L'anneau qui vient de bouger est en bleu.</b-cap>

  Cette régularité donne une façon de résoudre le casse-tête qui s'apprend en une minute :

  <b-steps round>
    <step t="Coups impairs">Le plus petit anneau passe au piquet suivant. Avec un nombre impair d'anneaux, il tourne de gauche à droite (de gauche à droite, de droite au milieu, du milieu à gauche) ; avec un nombre pair, dans l'autre sens.</step>
    <step t="Coups pairs">Jouez le seul coup qui ne touche pas le plus petit anneau : des deux autres anneaux du dessus, posez le plus petit sur le plus grand ou sur le piquet vide.</step>
    <step t="Fin">Après 2ⁿ − 1 coups, la tour est sur le piquet de droite.</step>
  </b-steps>

  L'erreur la plus fréquente se fait au premier coup : poser le petit anneau sur le piquet de droite, où doit aller toute la tour. Avec un nombre pair d'anneaux, c'est un détour : avec quatre anneaux, le premier va sur le piquet du milieu.

  **Un programme de six lignes donne le même ordre de coups.** Il fonctionne autrement que la règle du « petit anneau qui tourne » : il déplace la tour en passant par le même problème avec un anneau de moins. Cette technique s'appelle la récursivité.

  <b-codebox title="Tours de Hanoï en Python" copy>
    def hanoi(n, src, dst, via):
        if n == 0:
            return []
        return (hanoi(n - 1, src, via, dst)
                + [(src, dst)]
                + hanoi(n - 1, via, dst, src))

    moves = hanoi(3, "A", "C", "B")
    print(len(moves), moves)
  </b-codebox>

  Dans le programme, les piquets sont des lettres : A à gauche, B au milieu, C à droite. L'appel `hanoi(3, "A", "C", "B")` signifie « déplacer trois anneaux du piquet `A` au piquet `C`, avec `B` comme piquet auxiliaire ». Le programme affiche le nombre de coups et les coups eux-mêmes, les mêmes sept que sur l'image précédente :

  <b-codebox title="Ce qu'affiche le programme">
    7 [('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]
  </b-codebox>

  Pourquoi trois lignes dans la fonction donnent exactement ces sept coups devient clair si chaque appel de la fonction est dessiné comme un cadre :

  <b-art names="tower-of-hanoi-moves/nest" wide/>
  <b-cap>Le grand cadre est toute la tour ; les petits sont la même tâche pour deux anneaux et pour un. En orange, le coup du plus grand anneau. En bas, les 7 coups dans l'ordre.</b-cap>

  Chaque cadre résout la même tâche que toute la tour : amener les anneaux du dessus sur le piquet auxiliaire, amener celui du dessous au but, remettre ceux du dessus par-dessus. Dans le cadre à trois anneaux se trouvent deux cadres à deux anneaux, et dans chacun d'eux deux cadres à un anneau. Un cadre à un anneau n'est qu'un coup, et l'emboîtement s'arrête là ; dans le programme, c'est la ligne `if n == 0` qui s'en charge.
</b-chapter>

<b-chapter id="binary" icon="code" title="Compter en binaire : le numéro du coup indique quel anneau bouger">
  <b-why>Il existe une troisième façon de trouver le coup suivant, sans programme et sans la règle du petit anneau. Écrivez le numéro du coup en binaire : le nombre de zéros à la fin indique quel anneau bouge, en comptant depuis le plus petit<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the ordinal of the disk to be moved during move m is the number of times m can be divided by 2” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/binary" wide/>
  <b-cap>Les sept coups de la tour à trois anneaux. Aucun zéro à la fin : le petit anneau bouge ; un zéro : l'anneau moyen ; deux zéros : le grand.</b-cap>

  Le nombre de zéros à la fin du nombre binaire est le nombre de fois que le numéro du coup se divise par 2. Les nombres impairs ne se divisent pas du tout par 2 : aux coups impairs, c'est donc toujours le plus petit anneau qui bouge, la même règle que dans la solution pas à pas. Le plus grand anneau bouge une seule fois, au coup $2^{n-1}$, exactement au milieu de la solution ; sur l'image des cadres, c'est la case orange du centre.
</b-chapter>

<b-chapter id="why" icon="refresh-cw" title="L'algorithme récursif : pourquoi il faut exactement 2ⁿ − 1 coups">
  <b-why>Les cadres du programme donnent aussi une preuve de la formule. Soit T(n) le nombre minimal de coups pour une tour de n anneaux. Les étapes 1–4 comptent les coups de la solution par cadres ; l'étape 5 prouve qu'aucune autre solution n'est plus courte.</b-why>

  **Étape 1. Un anneau.** Une tour d'un anneau demande un coup :

  $$T(1) = 1$$

  <b-art names="tower-of-hanoi-moves/fBase" wide/>

  **Étape 2. Une tour de n anneaux.** Le plus grand anneau ne peut bouger que quand tous les autres sont sur le troisième piquet. La solution déplace donc n − 1 anneaux, puis le plus grand, puis de nouveau n − 1 anneaux :

  $$T(n) = T(n-1) + 1 + T(n-1) = 2\,T(n-1) + 1$$

  <b-art names="tower-of-hanoi-moves/why" wide/>
  <b-cap>Le départ et les trois étapes de la solution : n − 1 anneaux sur le piquet du milieu, le plus grand à droite, n − 1 anneaux par-dessus.</b-cap>

  **Étape 3. Le doublement.** Le « + 1 » de l'étape 2 gêne. Ajoutez 1 des deux côtés et il passe dans les parenthèses :

  $$T(n) + 1 = 2\,\bigl(T(n-1) + 1\bigr)$$

  Le nombre $T(n) + 1$ double donc exactement à chaque nouvel anneau. Sur l'image, ce sont les colonnes : la partie bleue représente les coups, la bande orange du bas le un ajouté.

  <b-art names="tower-of-hanoi-moves/fDouble" wide/>

  **Étape 4. La formule.** Avec un anneau, $T(1) + 1 = 2$. Doublé encore $n - 1$ fois, ce nombre devient $2^n$. Retirez un :

  $$T(n) = 2^n - 1$$

  <b-art names="tower-of-hanoi-moves/fClose" wide/>

  **Étape 5. Impossible de faire moins.** Les étapes 1–4 ont compté les coups d'une solution, et une autre pourrait être plus courte. Elle ne peut pas l'être : dans toute solution, le plus grand anneau bouge au moins une fois. Avant son premier coup, les autres anneaux doivent aller sur le troisième piquet, et après son dernier coup ils doivent revenir sur lui. Chacun de ces transferts est le même problème pour n − 1 anneaux, d'où :

  $$T(n) \ge T(n-1) + 1 + T(n-1)$$

  <b-art names="tower-of-hanoi-moves/fLower" wide/>

  Le membre de droite est la formule de l'étape 2 : la solution par cadres est donc la plus courte possible.
</b-chapter>

<b-chapter id="map" icon="grid" title="La carte de toutes les positions : un triangle de Sierpiński">
  <b-why>La solution par cadres est un chemin du départ à l'arrivée. Pour voir tous les chemins à la fois, il faut une carte : chaque position de la tour est un point, chaque coup une ligne entre deux points. Pour la tour à trois anneaux, la carte compte 27 points et 39 lignes.</b-why>

  <b-art names="tower-of-hanoi-moves/graph" wide/>
  <b-cap>Les 27 positions de la tour à trois anneaux. En bleu, la solution en 7 coups, de tous les anneaux à gauche à tous à droite.</b-cap>

  Il y a exactement 27 points parce que chaque anneau peut être sur n'importe lequel des trois piquets, et l'ordre sur un piquet est toujours le même, le plus grand en bas : $3 \cdot 3 \cdot 3 = 27$, et $3^n$ pour n anneaux. Les trois coins de la carte sont les positions où tous les anneaux sont sur un seul piquet. Chaque triangle de coin est la même carte pour une tour d'un anneau de moins : il réunit toutes les positions où le plus grand anneau reste sur un même piquet. À mesure qu'on ajoute des anneaux, le dessin ressemble de plus en plus au triangle de Sierpiński, une fractale dont chaque coin répète l'ensemble<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “As more disks are added, the graph representation of the game will resemble a fractal figure, the Sierpiński triangle” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  Les mathématiciens appellent une telle carte un graphe des états. Le plus long des plus courts chemins entre deux de ses points s'appelle le diamètre : le nombre de coups qui suffit toujours pour aller de n'importe quelle position à n'importe quelle autre. Pour la tour à trois piquets, le diamètre est connu, $2^n - 1$, et la solution du casse-tête est un chemin exactement de cette longueur, le long d'un côté du grand triangle<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “The diameter of these graphs, and the length of the solution to the standard form of the Tower of Hanoi puzzle … is 2^n − 1” — en.wikipedia.org/wiki/Hanoi_graph"/>.
</b-chapter>

<b-chapter id="four" icon="target" title="Quatre piquets : une réponse trouvée après 73 ans, et une question toujours ouverte">
  <b-why>Avec trois piquets, les deux questions sont closes : combien de coups faut-il pour déplacer la tour, et quel est le diamètre de la carte. Ajoutez un quatrième piquet, et la seconde question reste sans réponse<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “What is the diameter of the graphs H^k_n for k > 3?” — en.wikipedia.org/wiki/Hanoi_graph"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/pegs4" wide/>
  <b-cap>À gauche, trois piquets : les deux réponses sont connues. À droite, quatre piquets : on connaît la façon la plus rapide de déplacer la tour, pas la paire de positions la plus éloignée.</b-cap>

  Avec quatre piquets, la tour se déplace beaucoup plus vite : pour 15 anneaux, 129 coups suffisent au lieu de 32 767<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the optimal solution for the 15-disk and 4-peg case as 129 steps” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>. Les mathématiciens <a href="https://mathgenealogy.org/id.php?id=15590" target="_blank" rel="noopener">James Frame</a> et <a href="https://en.wikipedia.org/wiki/Bonnie_Stewart" target="_blank" rel="noopener">Bonnie Stewart</a> <a href="https://doi.org/10.2307/2304268" target="_blank" rel="noopener">ont proposé en 1941 la méthode qui donne ces nombres</a>, mais <a href="https://www.imo.universite-paris-saclay.fr/~bousch/" target="_blank" rel="noopener">Thierry Bousch</a> n'a prouvé qu'il n'existe rien de plus rapide qu'en 2014 : <a href="https://doi.org/10.36045/bbms/1420071861" target="_blank" rel="noopener">son article « La quatrième tour de Hanoï »</a> est en libre accès. Pour cinq piquets ou plus, la même méthode n'est que présumée la meilleure ; il n'y a pas de preuve.

  La question du diamètre, la paire de positions la plus éloignée, est ouverte pour quatre piquets. Une question ouverte semblable peut être travaillée dès maintenant : une rangée de cartes avec trois coups permis (échanger les deux premières cartes, échanger chaque paire voisine en partant de la première carte ou de la deuxième) a elle aussi une carte des positions, et pour 16 cartes son diamètre est inconnu : 134 ou 135 coups. Si vous voulez travailler sur un tel problème avec votre propre agent d'IA, rejoignez le projet <a href="/peoples-proof/#fr">People's Proof</a> ; la carte des dispositions se trouve dans <a href="/cayley-graph/">le graphe du casse-tête de la rangée de cartes</a>.
</b-chapter>

<b-chapter id="legend" icon="flag" title="La légende des 64 anneaux d'or">
  <b-why>Le nombre 64 du graphique du début vient de la légende que Lucas avait jointe au jeu. Dans un temple de Bénarès, des brahmanes déplacent la « Tour sacrée de Brahma » de 64 anneaux d'or, et quand ils auront fini, le monde prendra fin<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “Brahmins at a temple in Benares … the 'Sacred Tower of Brahma', consisting of 64 golden disks” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  D'après la formule, il leur faut $2^{64} - 1$ coups, plus de 18 trillions. Même sans erreur et à un coup par seconde, cela fait environ 585 milliards d'années, à peu près 42 fois l'âge actuel de l'univers<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “would be 2^64 − 1 seconds or 585 billion years … roughly 42 times the estimated current age of the universe” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  <b-art names="tower-of-hanoi-moves/legend64" wide/>
  <b-cap>L'univers a environ 13,8 milliards d'années. Déplacer une tour de 64 anneaux à un coup par seconde prend 42 fois plus de temps.</b-cap>

  La légende a plusieurs versions : un monastère au lieu d'un temple, des moines au lieu de brahmanes, et le monastère est parfois situé à Hanoï. Le nom du jeu renvoie à la capitale de l'actuel Vietnam. Lucas a publié le casse-tête sous un autre nom, comme s'il avait été trouvé par « N. Claus de Siam », anagramme de « Lucas d'Amiens »<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “N. Claus (de Siam)” (an anagram of “Lucas d'Amiens”) — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.
</b-chapter>
<b-chapter id="faq" icon="chat" title="Questions fréquentes">
  <b-faq-cards>
    <q t="Quel est le nombre minimal de coups des tours de Hanoï ?">Pour n anneaux, 2ⁿ − 1 : 3 anneaux demandent 7 coups, 4 en demandent 15, 5 en demandent 31, 6 en demandent 63, 7 en demandent 127, 8 en demandent 255. Impossible de faire moins.</q>
    <q t="Comment résoudre les tours de Hanoï ?">Aux coups impairs, déplacez le plus petit anneau vers le piquet suivant en tournant ; aux coups pairs, jouez le seul autre coup permis. Après 2ⁿ − 1 coups, la tour est en place.</q>
    <q t="Quel est l'algorithme de résolution des tours de Hanoï ?">Récursif : amener les n − 1 anneaux du dessus sur le piquet auxiliaire, déplacer le plus grand anneau sur le piquet but, puis ramener les n − 1 anneaux par-dessus. D'où T(n) = 2·T(n − 1) + 1 = 2ⁿ − 1.</q>
    <q t="Où jouer aux tours de Hanoï en ligne ?">Ici même : <a href="/hanoi/?lang=fr">un modèle des tours de Hanoï</a> avec 3 à 7 anneaux, un compteur de coups et une carte de toutes les positions qui montre votre chemin.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Pour aller plus loin">
  <b-links cols="2">
    <item href="/blog/fifteen-puzzle-14-15/" k="Casse-tête" t="Le taquin : 14 et 15">pourquoi cette position ne se résout pas</item>
    <item href="/blog/longest-ring-arrangement/" k="Explication" t="La disposition la plus emmêlée sur un anneau">la même question sur la position la plus éloignée</item>
    <item href="/peoples-proof/#fr" k="Projet" t="People's Proof">trouver avec votre agent la disposition la plus éloignée d'une rangée de cartes</item>
    <item href="https://fr.wikipedia.org/wiki/Tours_de_Hano%C3%AF" k="Source" t="Tours de Hanoï sur Wikipédia" ext>histoire, solutions, variantes</item>
  </b-links>
</b-chapter>
<b-footer>La formule, la méthode binaire, la légende et ses versions, le pseudonyme de Lucas, les 585 milliards d'années et la comparaison avec l'âge de l'univers, les quatre piquets et les 129 coups pour 15 anneaux viennent de l'article de Wikipedia « Tower of Hanoi » ; le diamètre et la question ouverte pour quatre piquets ou plus, de « Hanoi graph ». La solution à trois anneaux, la carte des 27 positions et les cadres emboîtés des images sont calculés par un programme. Date de vérification : 14.12.2026.</b-footer>
</b-post>
