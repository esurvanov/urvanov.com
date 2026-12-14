---
title: Pourquoi on ne peut pas échanger le 14 et le 15 au taquin : la preuve par le comptage des inversions
seoTitle: Taquin : pourquoi on ne peut pas échanger le 14 et le 15
date: 2026-12-14
updated: 2026-12-15
description: Pourquoi on ne peut pas échanger le 14 et le 15 au taquin, vérifier en une minute si une grille est soluble, finir la dernière ligne, et un modèle en ligne.
tags: taquin, casse-tête, mathématiques, parité d'une permutation, graphes de Cayley
category: research
layout: wide
math: true
mentions: taquin, jeu de taquin, taquin 4x4, 15 puzzle, 14 et 15, taquin insoluble, résoudre le taquin, dernière ligne du taquin, taquin en ligne, Sam Loyd, Noyes Chapman, Johnson et Story, parité d'une permutation, inversion, invariant, nombre de Dieu, graphe des états, People's Proof
toc: answer=Réponse | play=Modèle | count=Inversions | moves=Pourquoi aucun coup n'aide | halves=Deux moitiés | check=Vérifier une grille | lastrow=Dernière ligne | history=Histoire | farthest=La grille la plus lointaine | faq=Questions | next=Pour aller plus loin
---

Au taquin, on ne peut pas échanger les pièces 14 et 15 avec des coups ordinaires. Comptez les paires de pièces où la plus grande vient en premier et ajoutez le numéro de ligne de la case vide : aucun coup ne change la parité de cette somme. La grille résolue a une somme paire, la grille où le 14 et le 15 sont échangés a une somme impaire, donc l'une ne devient jamais l'autre.

<b-post series="kto">
<b-cta href="/peoples-proof/#fr" k="Problème ouvert · People's Proof" t="Travaillez sur un problème non résolu avec des mathématiciens, grâce à votre propre agent IA" icon="users">Le problème a été posé par les mathématiciens du projet CayleyPy, l'équipe qui a appris à un réseau de neurones à résoudre les Rubik's Cubes 4×4×4 et 5×5×5 : combien de coups faut-il à l'arrangement le plus emmêlé d'une rangée de 16 cartes, 134 ou 135 ? Personne ne le sait encore. Votre agent calcule, et un programme vérifie chaque résultat qu'il rapporte.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Réponse : la grille avec le 14 et le 15 échangés n'a pas de solution">
  <b-why>Une grille où tout est en place sauf le 14 et le 15 appartient à la moitié de tous les arrangements depuis laquelle aucune suite de coups ne mène à la grille résolue<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «half of the starting positions for the n puzzle are impossible to resolve, no matter how many moves are made» — en.wikipedia.org/wiki/15_puzzle"/>. Quelle que soit la façon de faire glisser les pièces, une paire reste inversée ou une autre inversion apparaît ailleurs.</b-why>

  Le taquin est une grille 4×4 avec des pièces de 1 à 15 et une case vide. Il n'y a qu'un type de coup : une pièce voisine de la case vide dans sa ligne ou sa colonne glisse dedans. Le but est de ranger les pièces dans l'ordre, la case vide en bas à droite.

  <b-art names="fifteen-puzzle-14-15/swap" wide/>
  <b-cap>À gauche, la grille avec le 14 et le 15 échangés ; à droite, la grille résolue. Aucune suite de coups ne les relie.</b-cap>

  **Que faire d'une telle grille ?** Avec des coups, rien : le signe qui distingue les deux moitiés ne change jamais avec un coup. Il reste trois issues :

  <b-table>
    <table><thead>
    <tr><th>Action</th><th>Résultat</th></tr>
    </thead><tbody>
    <tr><td>faire glisser les pièces autant de fois que l'on veut</td><td>pas résolu : la grille reste dans la même moitié</td></tr>
    <tr><td>sortir deux pièces quelconques et les échanger</td><td>la grille passe dans l'autre moitié et devient soluble</td></tr>
    <tr><td>viser le but « 14 et 15 inversés »</td><td>résolu : ce but est dans la même moitié</td></tr>
    </tbody></table>
  </b-table>

  Plus bas : un modèle où ce signe se voit après chaque coup, pourquoi il ne change jamais, et une vérification d'une minute pour n'importe quelle grille.
</b-chapter>

<b-chapter id="play" icon="play" title="Modèle : le taquin et une carte de tous les arrangements">
  <b-why>Les deux moitiés se voient le mieux sur une petite grille 2×3 : elle n'a que 720 arrangements, et tous tiennent sur une seule carte. À gauche du modèle, la grille : cliquez sur une pièce voisine de la case vide et elle glisse. À droite, la carte : un point est un arrangement, une ligne est un coup entre deux arrangements. Le point blanc montre où vous êtes.</b-why>

  <b-embed-frame src="/fifteen/?lang=fr" title="Taquin en ligne : une grille 2×3 et la carte de tous ses arrangements" ratio="16/11"/>
  <b-cap>Le modèle s'ouvre aussi seul : <a href="/fifteen/?lang=fr">taquin en ligne avec la carte de tous les arrangements</a>. Le bouton « Retirer et échanger 1 et 2 » fait ce qu'aucun coup ne peut faire : le point saute dans l'autre partie de la carte.</b-cap>

  La carte de la grille 2×3 se divise en deux parties de 360 arrangements, sans une seule ligne entre elles. Ce sont les deux moitiés de la réponse : aucun coup ne mène d'une partie à l'autre. La grille 4×4 a aussi deux parties, mais chacune compte plus de dix mille milliards d'arrangements, et une telle carte ne peut pas être dessinée. Pour le 4×4, le modèle a donc un second onglet : la grille et le compte des inversions, qui indique la moitié sans carte.

  À essayer dans le modèle :

  <b-table>
    <table><thead>
    <tr><th>Que faire</th><th>Ce qu'on voit</th></tr>
    </thead><tbody>
    <tr><td>faire glisser une pièce</td><td>le point blanc suit une ligne vers un voisin, et « coups restants » change de 1</td></tr>
    <tr><td>cliquer sur « Mélanger par des coups »</td><td>30 coups au hasard : le point s'éloigne du centre mais reste dans la partie bleue</td></tr>
    <tr><td>cliquer sur « Retirer et échanger 1 et 2 »</td><td>une ligne en pointillés, et le point est maintenant dans la partie orange marquée « jamais soluble » ; ensuite, les coups ne le font circuler que dans cette partie</td></tr>
    <tr><td>ouvrir l'onglet de la grille 4×4 avec le compte des inversions</td><td>après chaque coup, trois nombres : inversions, ligne de la case vide et leur somme ; aucun coup ne change la parité de la somme</td></tr>
    </tbody></table>
  </b-table>

  Pourquoi aucun coup ne mène d'une partie de la carte à l'autre, c'est l'objet des deux sections suivantes : d'abord ce qu'est une inversion, puis ce que chaque coup lui fait.
</b-chapter>

<b-chapter id="count" icon="lines" title="Compter les inversions : ce qui change quand deux pièces sont à l'envers">
  <b-why>Le premier nombre de l'onglet 4×4 du modèle, ce sont les inversions. Une inversion est une paire de pièces où la plus grande vient en premier quand on lit la grille ligne par ligne, de gauche à droite et de haut en bas, en sautant la case vide. La grille résolue n'a aucune inversion ; la grille avec le 14 et le 15 échangés en a exactement une.</b-why>

  <b-art names="fifteen-puzzle-14-15/count" wide/>
  <b-cap>La grille lue ligne par ligne. Dans la ligne du bas, le 15 vient avant le 14 : c'est la seule inversion.</b-cap>

  Pour compter, regardez pour chaque pièce combien de pièces plus petites viennent après elle dans la lecture, et additionnez. Pour le 15 de la ligne du bas, c'est une pièce, le 14 ; pour les autres, zéro. Notons $I$ le nombre d'inversions et $r$ la ligne de la case vide comptée depuis le haut, de 1 à 4. La somme du modèle est alors

  $$S = I + r$$

  La parité du nombre d'inversions s'appelle la parité de la permutation. Le nombre $I$ lui-même saute d'un coup à l'autre, mais sa parité change de façon prévisible : en même temps que la ligne de la case vide.
</b-chapter>

<b-chapter id="moves" icon="refresh-cw" title="Pourquoi aucun coup n'aide">
  <b-why>On voit maintenant ce qu'un coup fait aux deux parties de la somme $S = I + r$. Un coup latéral ne touche ni l'une ni l'autre. Un coup vers le haut ou vers le bas change chacune d'un nombre impair, et ensemble elles changent la somme d'un nombre pair. Après n'importe quel coup, la parité de $S$ est donc la même qu'avant.</b-why>

  <b-art names="fifteen-puzzle-14-15/moves" wide/>
  <b-cap>À gauche, un coup latéral : l'ordre de lecture des pièces ne change pas. À droite, un coup vers le bas : la pièce 11 saute par-dessus le 12, le 13 et le 14.</b-cap>

  <b-steps round>
    <step t="Coup latéral">Une pièce glisse dans la case vide de sa propre ligne. Lu ligne par ligne, l'ordre des pièces est le même, le nombre d'inversions aussi, et la case vide reste dans sa ligne. La somme ne change pas.</step>
    <step t="Coup vers le haut ou le bas">La pièce passe dans la ligne voisine et, dans la lecture, se retrouve de l'autre côté des trois pièces situées entre son ancienne et sa nouvelle place. L'ordre de chacune de ces trois paires s'inverse, donc le nombre d'inversions change de 1 ou de 3. La case vide passe dans la ligne voisine.</step>
    <step t="Résultat">La grille résolue a $I = 0$, $r = 4$, somme 4 : paire. La grille avec le 14 et le 15 échangés a $I = 1$, $r = 4$, somme 5 : impaire. Un coup ne change jamais la parité, donc la seconde grille n'atteint jamais la première.</step>
  </b-steps>

  Les changements lors d'un coup vers le haut ou le bas, en formules :

  $$\Delta I \in \{-3,\ -1,\ +1,\ +3\}, \qquad \Delta r = \pm 1$$

  $$\Delta S = \Delta I + \Delta r \in \{-4,\ -2,\ 0,\ +2,\ +4\}$$

  Une propriété qu'aucun coup ne change s'appelle un invariant. Pour prouver qu'on ne passe pas de la grille A à la grille B, il suffit de trouver un invariant sur lequel elles diffèrent. Ici, l'invariant est la parité de la somme $S$.
</b-chapter>

<b-chapter id="halves" icon="layers" title="Deux moitiés : toutes les grilles se partagent en deux">
  <b-why>L'invariant donne aussi l'image complète. La parité de $S$ partage toutes les grilles en deux groupes, l'un à somme paire et l'autre à somme impaire, et un coup ne passe jamais de l'un à l'autre. Dessinez chaque grille comme un point et chaque coup comme une ligne : on obtient deux parties séparées de même taille.</b-why>

  Le vrai taquin a trop de grilles pour les dessiner, donc la figure montre une grille 2×2 à trois pièces. Elle a 24 grilles, et chacune a exactement deux coups : la case vide se déplace dans sa ligne ou dans sa colonne.

  <b-art names="fifteen-puzzle-14-15/halves" wide/>
  <b-cap>Un point est une grille 2×2, une ligne est un coup : les trois grilles de gauche montrent que des points voisins diffèrent d'une pièce glissée. Dans l'anneau de droite, le 1 et le 2 sont à l'envers, la grille résolue n'y est pas, et aucun coup n'y mène.</b-cap>

  À l'intérieur de chaque partie, on peut atteindre n'importe quelle grille : cela aussi est démontré, et pour toute grille à partir de 2×2 il y a exactement deux parties<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «there are exactly two equivalency classes of mutually accessible arrangements» — en.wikipedia.org/wiki/15_puzzle"/>. Une grille 4×4 a

  $$\frac{16!}{2} = 10\,461\,394\,944\,000$$

  grilles dans chaque moitié, plus de dix mille milliards. Une telle figure s'appelle un graphe des états ; pour les casse-tête où un coup réordonne des pièces, c'est un cas particulier du graphe de Cayley.

  <b-art names="fifteen-puzzle-14-15/total" wide/>
  <b-cap>Toutes les grilles se partagent exactement en deux : la grille résolue dans la moitié gauche, la grille avec le 14 et le 15 échangés dans la moitié droite.</b-cap>
</b-chapter>

<b-chapter id="check" icon="checklist" title="Comment vérifier en une minute si une grille est soluble">
  <b-why>Puisque la moitié est donnée par la parité de $S$, toute grille se vérifie sur papier. Comptez les inversions et ajoutez la ligne de la case vide depuis le haut, de 1 à 4. Somme paire : la grille est soluble ; impaire : elle ne l'est pas. La règle vaut pour la grille 4×4.</b-why>

  <b-steps round>
    <step t="Écrire les pièces">Lisez la grille ligne par ligne, de gauche à droite et de haut en bas, en sautant la case vide : on obtient une suite de 15 nombres.</step>
    <step t="Compter les inversions">Pour chaque nombre, comptez combien de nombres plus petits se trouvent à sa droite. Additionnez.</step>
    <step t="Ajouter la ligne de la case vide">La ligne de la case vide depuis le haut : 1, 2, 3 ou 4.</step>
    <step t="Regarder la parité">Somme paire : soluble. Impaire : non.</step>
  </b-steps>

  Les mêmes quatre étapes sur une grille où les inversions se comptent à l'œil :

  <b-art names="fifteen-puzzle-14-15/check" wide/>
  <b-cap>Les pièces 13, 14 et 15 sont avant le 12 : trois arcs, trois inversions. La case vide est en ligne 3. La somme 6 est paire, donc cette grille est soluble.</b-cap>

  **La règle sur trois grilles :**

  <b-table>
    <table><thead>
    <tr><th>Grille</th><th>Inversions</th><th>Ligne de la case vide</th><th>Somme</th><th>Résultat</th></tr>
    </thead><tbody>
    <tr><td>résolue, case vide en bas à droite</td><td>0</td><td>4</td><td>4</td><td>soluble</td></tr>
    <tr><td>14 et 15 échangés</td><td>1</td><td>4</td><td>5</td><td>insoluble</td></tr>
    <tr><td>1–15 dans l'ordre, case vide en haut à gauche</td><td>0</td><td>1</td><td>1</td><td>insoluble</td></tr>
    </tbody></table>
  </b-table>

  **Peut-on demander à un agent IA ?** On peut lui demander d'écrire la vérification : « Écris une fonction : en entrée, les 16 nombres d'une grille 4×4 ligne par ligne, 0 est la case vide ; en sortie, si la grille est soluble. Compte les inversions sans le zéro et ajoute la ligne du zéro depuis le haut, en comptant à partir de 1 ; une somme paire signifie soluble. Teste-la sur la grille résolue et sur la grille avec le 14 et le 15 échangés ».
</b-chapter>

<b-chapter id="lastrow" icon="grid" title="La dernière ligne : comment la finir et quand ça ne marche pas">
  <b-why>La plupart des gens rencontrent cette règle à la dernière ligne : tout est rangé, et à la fin il reste 15 et 14. Cette grille est déjà dans l'autre moitié et n'a pas de solution. Si la somme est paire, la dernière ligne se finit avec des coups circulaires dans un carré 2×2.</b-why>

  Un coup circulaire, ce sont quatre coups de suite où la case vide fait le tour d'un carré 2×2. Les trois pièces de ce carré tournent d'une place, et le reste de la grille ne change pas.

  <b-art names="fifteen-puzzle-14-15/cycle" wide/>
  <b-cap>La case vide fait le tour d'un carré 2×2 en quatre coups. Les pièces 13, 14 et 15 tournent d'une place.</b-cap>

  Faire tourner trois pièces revient à deux échanges de suite, donc la parité est conservée. En répétant des coups circulaires dans différents carrés, on finit les deux dernières lignes depuis n'importe quelle grille à somme paire. Un seul échange de deux pièces ne s'obtient pas avec des coups circulaires : il change la parité, et les coups ne la changent pas.

  <b-table>
    <table><thead>
    <tr><th>Dernière ligne</th><th>Somme $S$</th><th>Que faire</th></tr>
    </thead><tbody>
    <tr><td>13 14 15, case vide à la fin</td><td>4, paire</td><td>rien : c'est résolu</td></tr>
    <tr><td>13 15 14, case vide à la fin</td><td>5, impaire</td><td>insoluble par des coups ; la grille a été mélangée en sortant des pièces</td></tr>
    <tr><td>15 13 14, case vide à la fin</td><td>6, paire</td><td>soluble : avec des coups circulaires dans les carrés des deux lignes du bas</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="history" icon="clock" title="Histoire : le prix de Sam Loyd que personne ne pouvait gagner">
  <b-why>Ces mathématiques ont leur propre histoire : la preuve est arrivée avant le prix le plus célèbre pour un coup impossible. Le receveur des postes Noyes Chapman, dans l'État de New York, montrait à ses amis les premiers taquins en 1874, et en 1880 le casse-tête faisait fureur aux États-Unis. À partir de 1891, <a href="https://fr.wikipedia.org/wiki/Sam_Loyd" target="_blank" rel="noopener">Sam Loyd</a> s'en disait l'inventeur et promettait 1000 dollars à qui remettrait le 14 et le 15 dans l'ordre<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «Loyd had no connection to the invention or initial popularity of the puzzle» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Loyd pouvait promettre le prix sans risque : douze ans plus tôt, en 1879, les mathématiciens <a href="https://en.wikipedia.org/wiki/William_Woolsey_Johnson" target="_blank" rel="noopener">William Johnson</a> et <a href="https://en.wikipedia.org/wiki/William_Edward_Story" target="_blank" rel="noopener">William Story</a> avaient publié dans l'American Journal of Mathematics <a href="https://doi.org/10.2307/2369492" target="_blank" rel="noopener">une preuve par la parité</a> que la moitié des grilles de départ sont insolubles. Wikipédia note à part que Loyd n'a rien à voir avec l'invention ni avec le premier engouement.

  Sur une frise chronologique, la preuve arrive douze ans avant le prix :

  <b-art names="fifteen-puzzle-14-15/timeline" wide/>
  <b-cap>En bleu : la preuve de 1879. En orange : les années où Loyd offrait un prix pour un échange impossible.</b-cap>
</b-chapter>

<b-chapter id="farthest" icon="target" title="La grille la plus lointaine : 80 coups, et un problème voisin sans réponse">
  <b-why>La moitié soluble pose une autre question : combien de coups faut-il à la grille la plus emmêlée. Toute grille 4×4 soluble se résout en 80 coups d'une pièce au plus, et exactement 17 grilles ont besoin des 80. Ce plus grand nombre de coups sur un plus court chemin s'appelle le nombre de Dieu<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «lengths of optimal solutions range from 0 to 80 single-tile moves (there are 17 configurations requiring 80 moves)» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Pour le petit taquin 3×3 à huit pièces, ce nombre est de 31 coups. Pour le 4×4, la réponse a demandé de gros calculs : il y a plus de dix mille milliards de grilles solubles. Sur le graphe des états, le nombre de Dieu est le diamètre : la plus longue des plus courtes distances entre deux points.

  Tous ces nombres côte à côte, de la plus petite grille à la rangée de cartes dont la réponse est encore cherchée :

  <b-art names="fifteen-puzzle-14-15/farthest" wide/>
  <b-cap>Les nombres 2×2 et 2×3 viennent du parcours de toutes les grilles, 3×3 et 4×4 de Wikipédia, la rangée de cartes du problème People's Proof. La partie en pointillés est la réponse que personne n'a encore.</b-cap>

  Pour certains casse-tête, cette question reste ouverte. Une rangée de cartes avec trois coups permis (échanger les deux premières cartes, échanger toutes les paires voisines à partir de la première carte ou de la deuxième) fonctionne de la même façon : arrangements, coups, arrangement le plus lointain. Pour 15 cartes, la réponse est connue, 117 coups ; pour 16 cartes, elle est inconnue, 134 ou 135. Vous pouvez la chercher avec votre propre agent IA dans le projet <a href="/peoples-proof/#fr">People's Proof</a> : l'agent prend une partie de la recherche, calcule sur votre machine, et un programme vérifie le résultat.

  <b-callout icon="bulb">À quoi ressemble le graphe de tels arrangements, on peut le voir dans le navigateur : <a href="/cayley-graph/">le graphe du casse-tête de la rangée de cartes</a> montre chaque arrangement comme un point et chaque coup comme une ligne.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Questions fréquentes">
  <b-faq-cards>
    <q t="Peut-on échanger le 14 et le 15 au taquin ?">Pas avec des coups ordinaires. Un coup ne change jamais la parité de « inversions + ligne de la case vide », et la grille résolue et la grille avec le 14 et le 15 échangés ont des parités différentes. On ne peut les échanger qu'en sortant les pièces.</q>
    <q t="Comment savoir si un taquin est insoluble ?">Écrivez les pièces ligne par ligne sans la case vide, comptez les paires où la plus grande vient en premier et ajoutez la ligne de la case vide depuis le haut. Une somme impaire signifie que la grille est insoluble.</q>
    <q t="Comment finir la dernière ligne du taquin ?">Avec des coups circulaires : la case vide fait le tour d'un carré 2×2 et les trois pièces qu'il contient tournent. S'il reste 15 et 14 inversés à la fin, les coups n'y peuvent rien : la grille a été mélangée en sortant des pièces.</q>
    <q t="En combien de coups peut-on résoudre n'importe quel taquin ?">Toute grille 4×4 soluble demande au plus 80 coups d'une pièce. Exactement 17 grilles demandent les 80.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Pour aller plus loin">
  <b-links cols="2">
    <item href="/fifteen/?lang=fr" k="Modèle" t="Taquin en ligne">une grille 2×3 avec la carte de tous les arrangements et une grille 4×4 avec le compte des inversions</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Casse-tête" t="Tours de Hanoï">combien de coups il faut et pourquoi 2ⁿ − 1</item>
    <item href="/peoples-proof/#fr" k="Projet" t="People's Proof">chercher avec votre agent l'arrangement le plus lointain d'une rangée de cartes</item>
    <item href="https://fr.wikipedia.org/wiki/Taquin" k="Source" t="Taquin sur Wikipédia" ext>histoire, preuve et nombre de Dieu</item>
  </b-links>
</b-chapter>
<b-footer>Les dates, le prix de Loyd, la preuve de Johnson et Story, les deux moitiés de toutes les grilles et le nombre de Dieu 80 viennent de l'article de Wikipédia « 15 puzzle » ; l'article de Johnson et Story est paru dans l'American Journal of Mathematics, 1879, vol. 2, n° 4. Le nombre 16! et sa moitié sont calculés ; le graphe 2×2 de la figure est calculé en parcourant les 24 grilles ; le coup circulaire et les sommes du tableau de la dernière ligne sont calculés. Vérifié le 14.12.2026.</b-footer>
</b-post>
