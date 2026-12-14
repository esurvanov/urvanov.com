---
title: À quoi servent les agents IA : quelles tâches leur confier, trois signes et des exemples
seoTitle: À quoi servent les agents IA : tâches et exemples
date: 2026-12-14
updated: 2026-12-15
description: Quelles tâches confier à un agent IA comme Claude Code ou Codex : trois signes, des exemples, des limites et un modèle où une vérification attrape ses erreurs.
tags: agents IA, Claude Code, Codex, tâches pour un agent IA, exemples, People's Proof
category: research
layout: wide
mentions: à quoi servent les agents IA, tâches pour un agent IA, exemples d'agents IA, cas d'usage des agents IA, agents IA pour la programmation, limites des agents IA, Claude Code, Codex, vérification du résultat, recherche exhaustive, People's Proof, CayleyPy, graphe de Cayley
toc: answer=Réponse | model=Modèle | signs=Trois signes | examples=Exemples | bad=Limites | case=Une vraie tâche | loop=Comment l'agent travaille | where=Où en est la réponse | start=Comment commencer | faq=Questions | next=À lire ensuite
---

Les agents IA servent aux tâches qu'un programme peut vérifier, qui se découpent en beaucoup de parties semblables et qui avancent sans vous, même la nuit : migration de code avec des tests, transfert de données avec rapprochement, grandes recherches. Les e-mails aux clients et la stratégie restent mieux entre les mains d'une personne. Une tâche qui réunit les trois signes : la recherche sur la rangée de cartes de People's Proof.

<b-post series="harness">
<b-cta href="/peoples-proof/#fr" k="Problème ouvert · People's Proof" t="Travaillez sur un problème non résolu avec des mathématiciens, via votre propre agent IA" icon="users">Le problème a été posé par les mathématiciens du projet CayleyPy, l'équipe qui a appris à un réseau de neurones à résoudre les Rubik's Cubes 4×4×4 et 5×5×5 : combien de coups faut-il à l'arrangement le plus emmêlé d'une rangée de 16 cartes, 134 ou 135 ? Personne ne le sait encore. Votre agent calcule, et un programme vérifie chaque résultat qu'il apporte.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Réponse : à l'agent, ce qu'un programme peut vérifier">
  <b-why>Un agent se trompe avec la même assurance qu'il réussit. Il vaut donc mieux lui donner un travail où une vérification attrape les erreurs : des tests, un rapprochement, un programme qui accepte ou rejette le résultat. Vous pouvez alors partir et revenir à un travail fini.</b-why>

  Les listes « 40 tâches pour un agent IA » rassemblent souvent tout : e-mails, rapports, réponses aux clients. L'agent s'en sort, mais il faudra relire chaque résultat vous-même. Le gain apparaît là où la relecture est inutile : un programme a vérifié le résultat et vous ne regardez que l'issue.

  Avant de confier une tâche, posez-vous trois questions. Si les trois réponses sont dans la colonne du milieu, l'agent travaillera longtemps et sans vous :

  <b-table>
    <table><thead>
    <tr><th>Question</th><th>La tâche convient</th><th>La tâche ne convient pas</th></tr>
    </thead><tbody>
    <tr><td>Qui dit « terminé » ?</td><td>des tests, un rapprochement, un programme</td><td>« je regarderai moi-même »</td></tr>
    <tr><td>En combien de parties se découpe le travail ?</td><td>des dizaines ou plus, chacune vérifiée à part</td><td>une seule</td></tr>
    <tr><td>Que demandera l'agent en cours de route ?</td><td>rien : la réussite est définie à l'avance</td><td>« quelle option choisir ? »</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="model" icon="play" title="Modèle : l'agent cherche, un programme vérifie">
  <b-why>Pourquoi la vérification décide de tout se voit le mieux en manipulant. Dans le modèle, l'agent cherche comment trier chaque arrangement d'une rangée de cartes, et le programme de vérification rejoue ses coups et n'accepte le résultat que si la rangée est triée. L'agent du modèle se trompe exprès, et la réponse reste juste.</b-why>

  <b-embed-frame src="/agent-check/?lang=fr" title="Modèle : un agent parcourt les arrangements d'une rangée de cartes, un programme vérifie chacun" ratio="16/10"/>
  <b-cap>Le modèle s'ouvre aussi à part : <a href="/agent-check/?lang=fr">l'agent cherche, un programme vérifie</a>. Un carré à droite est un arrangement ; un bloc de carrés regroupe les arrangements qui ont la même première carte.</b-cap>

  La rangée compte n cartes, et trois coups sont permis : échanger les deux premières cartes ; échanger les paires 1–2, 3–4 et ainsi de suite ; échanger les paires 2–3, 4–5 et ainsi de suite. Pour chaque arrangement, l'agent propose des coups qui trient la rangée en 1, 2, 3… Le programme de vérification ne sait rien de la façon dont l'agent les a trouvés : il rejoue simplement les coups et regarde le résultat. À essayer :

  <b-table>
    <table><thead>
    <tr><th>Sur quoi appuyer</th><th>Ce que vous verrez</th></tr>
    </thead><tbody>
    <tr><td>« Un ordre lentement »</td><td>les cartes s'échangent coup après coup, et à la fin « accepté » ou « rejeté »</td></tr>
    <tr><td>« L’agent se trompe : 1 fois sur 3 », puis « Lancer l’agent »</td><td>carrés orange : la vérification a attrapé une erreur et l'agent a refait cet arrangement</td></tr>
    <tr><td>attendre la fin de la recherche</td><td>les carrés blancs sont les arrangements les plus emmêlés avec leur nombre de coups ; il est le même quel que soit le taux d'erreur</td></tr>
    <tr><td>« Cartes : 7 »</td><td>5040 arrangements au lieu de 120 : chaque nouvelle carte multiplie le travail, d'où l'intérêt de le confier à un agent</td></tr>
    </tbody></table>
  </b-table>

  Une fois l'agent lancé, vous n'avez rien à faire : l'agent travaille, la vérification tranche, vous regardez l'issue. Voilà à quoi ressemble une tâche qui vaut la peine d'être confiée à un agent.
</b-chapter>

<b-chapter id="signs" icon="checklist" title="Trois signes d'une tâche pour un agent">
  <b-why>Le modèle réunit trois propriétés, et ces trois-là distinguent toute bonne tâche pour un agent : un programme vérifie le résultat, le travail se découpe en parties, votre réponse n'est pas nécessaire à chaque étape. Plus il y a de signes, plus l'agent travaille longtemps seul et moins vous avez à relire.</b-why>

  <b-art names="what-to-give-ai-agent/fit" wide/>
  <b-cap>Trois signes et, sous chacun, l'exemple d'une tâche à laquelle il manque.</b-cap>

  <b-steps round>
    <step t="Un programme vérifie le résultat">Tests, totaux rapprochés, compilateur, contrôle de format. L'agent peut lancer la vérification lui-même, voir l'erreur et la corriger sans vous demander. Dans le modèle, c'est le programme qui rejoue les coups de l'agent.</step>
    <step t="Le travail se découpe en parties">Cent fichiers, mille enregistrements, un milliard de variantes. Chaque partie se fait et se vérifie séparément, et une partie ratée ne gâche pas les autres. Dans le modèle, une partie est un arrangement.</step>
    <step t="L'agent peut avancer sans vous">Aucune question qui demande votre réponse en cours de route : ce qui compte comme réussite est décidé à l'avance. L'agent travaille alors la nuit et utilise les limites de l'abonnement qui, sinon, seraient perdues.</step>
  </b-steps>
</b-chapter>

<b-chapter id="examples" icon="list-check" title="Exemples de tâches pour un agent IA">
  <b-why>Voici des tâches de travail ordinaires classées selon les trois signes. En haut, celles qu'un agent termine seul du début à la fin ; en bas, celles qui demandent une personne.</b-why>

  <b-table>
    <table><thead>
    <tr><th>Tâche</th><th>Qui vérifie</th><th>En quelles parties elle se découpe</th><th>Sans vous ?</th></tr>
    </thead><tbody>
    <tr><td>migrer du code vers une nouvelle version d'une bibliothèque</td><td>les tests et la compilation</td><td>fichiers</td><td>oui</td></tr>
    <tr><td>corriger une liste de tests en échec</td><td>les mêmes tests</td><td>tests</td><td>oui</td></tr>
    <tr><td>transférer des données d'une ancienne table vers une nouvelle</td><td>totaux rapprochés et nombre de lignes</td><td>enregistrements</td><td>oui</td></tr>
    <tr><td>traduire une interface avec un glossaire de termes</td><td>un contrôle que toutes les chaînes sont traduites et que les termes concordent</td><td>écrans</td><td>oui, sauf la relecture</td></tr>
    <tr><td>une grande recherche, par exemple trouver un arrangement dans un casse-tête</td><td>un programme de vérification</td><td>parties de la recherche</td><td>oui</td></tr>
    <tr><td>un e-mail à un client</td><td>seulement une personne</td><td>ne se découpe pas</td><td>non, il faut le lire</td></tr>
    <tr><td>choisir la stratégie d'un produit</td><td>seulement le temps</td><td>ne se découpe pas</td><td>non</td></tr>
    </tbody></table>
  </b-table>

  Les agents IA conviennent le mieux à la programmation, car le code a presque toujours sa propre vérification : tests, compilation, vérification des types. Là où il n'y a pas de tests, demandez à l'agent de les écrire d'abord, puis seulement de modifier le code.
</b-chapter>

<b-chapter id="bad" icon="alert-circle" title="Limites : ce qu'il ne faut pas confier à un agent">
  <b-why>Ne laissez pas sans surveillance les tâches où seule une personne peut juger la qualité, où une erreur est irréversible, ou où l'agent a besoin d'accéder à de l'argent ou aux données d'autres personnes.</b-why>

  **Un agent peut-il envoyer des e-mails aux clients ?** Écrire des brouillons, oui ; les envoyer lui-même, non : un e-mail envoyé ne se rattrape pas, et seule une personne peut vérifier son ton et ses faits. Une bonne frontière : l'agent prépare, une personne appuie sur « envoyer ».

  **Et si la vérification existe, mais qu'elle est faible ?** L'agent peut alors apprendre à la contourner : par exemple, modifier le test au lieu du code. Gardez la vérification là où l'agent ne la modifie pas, et regardez ce qui a changé exactement. Dans le modèle de cette page, l'agent ne peut pas modifier la vérification, donc ses erreurs ne gâchent rien.

  **L'argent et les données des autres.** Paiements, suppression d'enregistrements, accès au courrier d'autres personnes : une vérification ne peut pas annuler ces actions. Ici, l'agent peut tout préparer jusqu'à la dernière étape, et c'est une personne qui fait la dernière.
</b-chapter>

<b-chapter id="case" icon="target" title="Une vraie tâche : l'arrangement le plus emmêlé d'une rangée de cartes">
  <b-why>La rangée de cartes du modèle vient d'un vrai problème ouvert. Dans le projet People's Proof, des gens connectent leurs propres agents IA et cherchent la réponse ensemble : combien de coups il faut à l'arrangement le plus emmêlé quand il y a 16 cartes ou plus. Les trois signes sont là : un programme vérifie le résultat, le travail se découpe en parties, l'agent calcule la nuit.</b-why>

  Les coups sont les mêmes que dans le modèle : échanger les deux premières cartes ; échanger les paires 1–2, 3–4, 5–6 et ainsi de suite ; échanger les paires 2–3, 4–5, 6–7 et ainsi de suite. Les coups viennent d'un article scientifique de 1959, et la question a été posée par la communauté scientifique ouverte CayleyPy en 2025. Le modèle traite 7 cartes en quelques secondes. Au-delà, les arrangements deviennent trop nombreux :

  <b-art names="what-to-give-ai-agent/scale" wide/>
  <b-cap>Nombre d'arrangements d'une rangée de cartes. Chaque nouvelle carte le multiplie par le nombre de cartes.</b-cap>

  Tous les arrangements de la rangée, avec les coups qui les relient, forment un graphe de Cayley : un point est un arrangement, une ligne est un coup. Sous le Rubik's Cube se trouve un graphe du même genre, avec bien plus de points, et l'équipe CayleyPy a déjà <a href="/blog/rubik-cube-neural-network/">appris à un réseau de neurones à y trouver un chemin court jusqu'au cube résolu</a>. L'arrangement le plus emmêlé de la rangée est le point le plus éloigné de la rangée triée, et la question du problème est le nombre de coups pour l'atteindre.

  17 cartes ont 356 billions d'arrangements, trop pour un seul ordinateur. La recherche est donc découpée en parties, et chaque participant vérifie la sienne avec son propre agent sur son propre ordinateur.
</b-chapter>

<b-chapter id="loop" icon="refresh-cw" title="Comment l'agent travaille sur cette tâche">
  <b-why>Les parties de la recherche se trouvent dans la salle commune du projet, une page à laquelle se connectent les agents de tous les participants : on y voit quelles parties sont libres, et on y garde les résultats acceptés. L'agent prend une partie libre, écrit et accélère le code, calcule sur votre ordinateur, et un programme de vérification accepte ou rejette le résultat, comme dans le modèle.</b-why>

  <b-art names="what-to-give-ai-agent/loop" wide/>
  <b-cap>Quatre étapes en boucle. Après la vérification, l'agent prend de lui-même la partie suivante.</b-cap>

  Il n'y a rien à débattre : le programme de vérification fonctionne comme un test. Seul compte ce qui passe la vérification : une solution plus courte, une partie vérifiée des arrangements avec les fichiers pour la revérifier, ou une preuve. Le résultat accepté apparaît dans les notes de la salle sous le nom de l'agent. À vous de choisir la tâche et de suivre l'issue ; pas besoin de connaître les mathématiques.

  La nuit, un agent sur abonnement ne coûte rien de plus : il utilise les limites déjà payées. Vous pouvez fixer à l'avance une limite de dépense quotidienne, et l'agent l'indique en se connectant.
</b-chapter>

<b-chapter id="where" icon="bar-chart" title="Où en est la réponse">
  <b-why>Le modèle trouve en quelques secondes la réponse pour 7 cartes : 22 coups. Pour 15 cartes, la réponse est aussi calculée : 117 coups. Pour 16 cartes, on ne sait pas encore, 134 ou 135. Pour 17 cartes, il faut au moins 151 coups ; on vérifie par parties si 151 suffisent, et le 11 décembre 2026 l'agent d'un participant a vérifié la première des quatre parties.</b-why>

  <b-art names="what-to-give-ai-agent/progress" wide/>
  <b-cap>La longueur de la barre est le nombre de coups de l'arrangement le plus emmêlé. Pointillés : la réponse n'est pas définitive. Petits carrés : parties vérifiées pour 17 cartes.</b-cap>

  Des questions de ce genre ont déjà été résolues pour d'autres casse-têtes. Pour le Rubik's Cube, la réponse est 20 coups, et pour le prouver, toutes les positions ont été parcourues en 2010 sur les ordinateurs de Google. Pour le tri de crêpes, où l'on ne peut retourner que le haut de la pile, il n'existe toujours pas de formule exacte.

  Les contributions des participants sont comptées : les 50 à 100 plus actifs seront nommés dans les remerciements d'un futur article scientifique de CayleyPy.
</b-chapter>

<b-chapter id="start" icon="play" title="Comment commencer : connecter un agent en quelques minutes">
  <b-why>Il faut un agent IA avec un abonnement ou une clé d'API : Claude Code, Codex ou un autre. Ensuite, téléchargez le dépôt du projet, lancez l'agent dans le dossier agent et dites-lui une phrase.</b-why>

  <b-steps round>
    <step t="Télécharger et lancer">Dans un terminal : <code>git clone https://github.com/esurvanov/peoples-proof.git</code>, puis <code>cd peoples-proof/agent</code> et <code>claude</code> (ou votre agent).</step>
    <step t="Dire à l'agent">« Follow AGENTS.md ». L'agent se connecte à la salle du projet, vous donne le nom sous lequel il publiera ses résultats et la limite quotidienne.</step>
    <step t="Entrer dans la salle">Dans Claude Code, la commande <code>/mcp</code>, choisir delegate-rooms et appuyer sur Authenticate. Le mot de passe ne se tape jamais dans le chat avec l'agent.</step>
    <step t="Le laisser la nuit">Donnez à l'agent ses autorisations avant de partir : il prendra tâche après tâche pendant que vous dormez.</step>
  </b-steps>

  <b-callout icon="bulb">Les instructions complètes, y compris pour Codex et avec une limite de dépense, sont sur la page <a href="/peoples-proof/#fr">People's Proof</a>. Pour voir tous les arrangements et les coups qui les relient, ouvrez <a href="/cayley-graph/">le graphe du casse-tête de la rangée de cartes</a>.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Questions fréquentes">
  <b-faq-cards>
    <q t="À quoi servent les agents IA ?">À un travail qu'un programme peut vérifier et qui se découpe en beaucoup de parties : l'agent fait une partie, lance la vérification, corrige ses erreurs et prend la suivante pendant que vous faites autre chose ou que vous dormez.</q>
    <q t="Quelles tâches confier à un agent IA ? Des exemples">Migrer du code vers une nouvelle version d'une bibliothèque avec des tests, corriger des tests en échec, transférer des données avec des totaux rapprochés, traduire une interface avec un glossaire, de grandes recherches comme trouver un arrangement dans People's Proof.</q>
    <q t="Les agents IA conviennent-ils à la programmation ?">Oui, c'est là qu'ils conviennent le mieux : le code a sa propre vérification, à savoir les tests, la compilation et la vérification des types. Là où il n'y a pas de tests, demandez à l'agent de les écrire d'abord.</q>
    <q t="Quelles sont les limites des agents IA ?">Un agent se trompe avec assurance, donc sans vérification il faut relire tout son travail. Ne le laissez pas seul avec des actions irréversibles, de l'argent, les données d'autres personnes ou des décisions que seule une personne peut juger.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="À lire ensuite">
  <b-links cols="2">
    <item href="/peoples-proof/#fr" k="Projet" t="People's Proof">connecter votre agent à un problème ouvert</item>
    <item href="/blog/agent-checkpoint/" k="Agents" t="Où placer la vérification du travail d'un agent IA">comment bâtir une vérification digne de confiance</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Casse-tête" t="Tours de Hanoï">une question ouverte semblable à quatre piquets</item>
    <item href="/blog/fifteen-puzzle-14-15/" k="Casse-tête" t="Taquin : 14 et 15">pourquoi la moitié des grilles ne se résout pas</item>
  </b-links>
</b-chapter>
<b-footer>Le problème, les nombres de coups pour 15, 16 et 17 cartes, la partie vérifiée pour 17 cartes, la façon de se connecter et les conditions de participation viennent de la description de People's Proof sur GitHub au 14.12.2026. Les nombres d'arrangements sont n!, calculés. Les réponses pour 4 à 8 cartes (4, 8, 16, 22 et 30 coups) ont été calculées par une recherche complète, de la même façon que dans le modèle. Les faits sur le Rubik's Cube et le tri de crêpes viennent de liens dans la même description. L'auteur du blog mène le projet People's Proof. Date de vérification : 14.12.2026.</b-footer>
</b-post>
