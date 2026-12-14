---
title: Tower of Hanoi: how many moves it takes, why 2ⁿ − 1, and what the map of all positions looks like
date: 2026-12-14
updated: 2026-12-14
description: How many moves the Tower of Hanoi takes for 3, 4, 5 and 64 rings, where 2ⁿ − 1 comes from, a step-by-step solution and an online game with a map.
tags: Tower of Hanoi, puzzles, mathematics, recursion, Cayley graphs
category: research
layout: wide
mentions: Tower of Hanoi, Tower of Hanoi minimum moves, Tower of Hanoi 3 disks, Tower of Hanoi 5 disks, Édouard Lucas, legend of 64 disks, recursion, 2^n − 1, Sierpiński triangle, state graph, Reve's puzzle, Frame–Stewart algorithm, People's Proof
toc: answer=Answer | play=Play | solve=Step by step | why=Why 2ⁿ − 1 | growth=Growth | map=Map of positions | four=Four pegs | legend=Legend | faq=Questions | next=Next
---

A Tower of Hanoi with n rings takes at least 2ⁿ − 1 moves: 3 rings take 7, 4 take 15, 5 take 31, 8 take 255. To move the largest ring, all the others must sit on the third peg, so every new ring doubles the work and adds one move.

<b-post series="kto">
<b-hchain label="Chain: rules, recursion, formula, map of positions, open question">
  <step icon="layers" t="Rules">smaller on larger, one at a time</step>
  <step icon="refresh-cw" t="Recursion">n − 1, largest, n − 1</step>
  <step icon="target" t="Formula">2ⁿ − 1 moves</step>
  <step icon="grid" t="Map">3ⁿ positions</step>
  <step icon="help-circle" t="4 pegs">farthest path unknown</step>
</b-hchain>

<b-chapter id="answer" icon="help-circle" title="Answer: how many moves the Tower of Hanoi needs">
  <b-why>The minimum number of moves for an n-ring tower is 2ⁿ − 1. You cannot do it in fewer<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “The minimum number of moves required to solve a Tower of Hanoi puzzle is 2^n − 1” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/answer"/>
  <b-cap>Minimum moves. Up to 8 rings the bars share one scale; 10 and 64 rings do not fit it.</b-cap>

  There are three rules: each move carries one top ring, a ring may only go onto a larger ring or an empty peg, and the goal is to move the whole tower to another peg. The puzzle was invented by the French mathematician Édouard Lucas and published in 1883.
</b-chapter>

<b-chapter id="play" icon="play" title="Play: the tower and the map of all positions side by side">
  <b-why>On the left is the tower: click the peg to take a ring from, then the peg to put it on. On the right is the map of all positions: the orange dot is where you are, the blue line is your path, the blue circle is the goal.</b-why>

  <b-embed-frame src="/hanoi/?lang=en" title="Tower of Hanoi online with a map of all positions" ratio="16/10"/>
  <b-cap>The game also opens on its own page: <a href="/hanoi/?lang=en">Tower of Hanoi online</a>. The “Suggest a move” button makes one move along the shortest path from the current position.</b-cap>

  **How do the counters show a wasted move?** While there are no mistakes, “moves made” + “to the goal without mistakes” = 2ⁿ − 1. Every move changes this sum in one of three ways:

  <b-table>
    <table><thead>
    <tr><th>Move</th><th>“To the goal without mistakes”</th><th>Sum of the two counters</th></tr>
    </thead><tbody>
    <tr><td>along the shortest path</td><td>−1</td><td>unchanged</td></tr>
    <tr><td>sideways</td><td>unchanged</td><td>+1</td></tr>
    <tr><td>backwards</td><td>+1</td><td>+2</td></tr>
    </tbody></table>
  </b-table>

  Total for a game = 2ⁿ − 1 + sideways moves + 2 × backward moves. On the map, sideways and backward moves show up as the blue line leaving the side of the big triangle.
</b-chapter>

<b-chapter id="solve" icon="list-check" title="Step by step: the three-ring tower in 7 moves">
  <b-why>The smallest ring moves every other turn, always in the same direction around the pegs; between its moves there is exactly one other legal move. For three rings that is 7 moves.</b-why>

  <b-art names="tower-of-hanoi-moves/solve3"/>
  <b-cap>Eight positions in a row: from all rings on the left peg to all rings on the right. The ring that was just moved is shown in blue.</b-cap>

  <b-steps round>
    <step t="Odd moves">The smallest ring moves to the next peg. With an odd number of rings it goes left to right around the circle (left to right peg, right to middle, middle to left); with an even number, the other way round.</step>
    <step t="Even moves">Make the only move that does not involve the smallest ring: of the two other top rings, put the smaller onto the larger or onto the empty peg.</step>
    <step t="End">After 2ⁿ − 1 moves the tower stands on the right peg.</step>
  </b-steps>

  **The solution in code: six lines of Python.** The function moves the tower through the same problem with one ring fewer: that is recursion.

  <b-codebox title="Tower of Hanoi in Python" copy>
    def hanoi(n, src, dst, via):
        if n == 0:
            return []
        return (hanoi(n - 1, src, via, dst)
                + [(src, dst)]
                + hanoi(n - 1, via, dst, src))

    moves = hanoi(3, "A", "C", "B")
    print(len(moves), moves)
  </b-codebox>

  <b-table>
    <table><thead>
    <tr><th>Line</th><th>What it does</th></tr>
    </thead><tbody>
    <tr><td><code>def hanoi(n, src, dst, via)</code></td><td>move n rings from peg src to dst, using via as the spare</td></tr>
    <tr><td><code>if n == 0: return []</code></td><td>no rings, no moves; this is where the recursion stops</td></tr>
    <tr><td><code>hanoi(n - 1, src, via, dst)</code></td><td>move the top n − 1 rings to the spare peg</td></tr>
    <tr><td><code>[(src, dst)]</code></td><td>one move: the largest ring to the goal</td></tr>
    <tr><td><code>hanoi(n - 1, via, dst, src)</code></td><td>bring the n − 1 rings from the spare peg onto the largest one</td></tr>
    </tbody></table>
  </b-table>

  <b-codebox title="What the program prints">
    7 [('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]
  </b-codebox>

  <b-art names="tower-of-hanoi-moves/calls"/>
  <b-cap>Each call makes one move and two calls with one ring fewer. For three rings: 1 + 2 + 4 = 7 moves.</b-cap>
</b-chapter>

<b-chapter id="why" icon="refresh-cw" title="Why it takes exactly 2ⁿ − 1 moves">
  <b-why>The derivation in five steps. T(n) is the fewest moves for an n-ring tower. Steps 1–4 count the moves the solution makes; step 5 proves you cannot do it in fewer.</b-why>

  **Step 1. T(1) = 1.** One ring takes one move.

  <b-art names="tower-of-hanoi-moves/fBase"/>

  **Step 2. T(n) = 2·T(n − 1) + 1.** The largest ring can only move when all the others sit on the third peg. So the solution moves n − 1 rings, then the largest, then n − 1 rings again.

  <b-art names="tower-of-hanoi-moves/why"/>
  <b-cap>The start and three stages of the solution: n − 1 rings to the middle peg, the largest to the right, n − 1 rings on top.</b-cap>

  **Step 3. T(n) + 1 = 2·(T(n − 1) + 1).** Add 1 to both sides of step 2. The number T(n) + 1 doubles with every new ring.

  <b-art names="tower-of-hanoi-moves/fDouble"/>

  **Step 4. T(n) = 2ⁿ − 1.** With one ring T(1) + 1 = 2. Doubled n − 1 times it becomes 2ⁿ; subtract 1.

  <b-art names="tower-of-hanoi-moves/fClose"/>

  **Step 5. Fewer is impossible.** The largest ring moves at least once. Before its first move the other rings must go to the third peg, and after its last move they must come back onto it. Each of these transfers is the same problem for n − 1 rings.

  <b-art names="tower-of-hanoi-moves/fLower"/>

  **The most common mistake:** putting the small ring first onto the peg where the whole tower should go. With an even number of rings that is a detour: with four rings, the first ring goes to the middle peg.
</b-chapter>

<b-chapter id="growth" icon="bar-chart" title="How fast the number of moves grows">
  <b-why>Every new ring doubles the number of moves. Ten rings already take 1023 moves, and the 64 rings of the legend need more than 18 quintillion: at one move per second, about 585 billion years<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “would be 2^64 − 1 seconds or 585 billion years” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/growth"/>
  <b-cap>Bars show the minimum number of moves for 1–10 rings. On the right, the 64 rings of the legend.</b-cap>

  For comparison, the universe is about 14 billion years old: more than forty times less.
</b-chapter>

<b-chapter id="map" icon="grid" title="The map of all positions: a Sierpiński triangle">
  <b-why>Draw every position of the tower as a dot and every move as a line, and you get a triangle made of triangles. An n-ring tower has 3ⁿ positions, and the solution is a path along one side of the big triangle.</b-why>

  <b-art names="tower-of-hanoi-moves/graph"/>
  <b-cap>All 27 positions of the three-ring tower. In blue, the 7-move solution from all rings on the left to all rings on the right.</b-cap>

  Each ring can sit on any of the three pegs, and the order on a peg is always the same, largest at the bottom. So there are 3 · 3 · 3 = 27 positions for three rings and 3ⁿ for n rings. As rings are added, the map looks more and more like a fractal, the Sierpiński triangle<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “As more disks are added, the graph representation of the game will resemble a fractal figure, the Sierpiński triangle” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  Such a map is called a state graph, and its longest shortest path is called its diameter. For the three-peg tower the diameter is known: 2ⁿ − 1, for example between two corners of the map, and the puzzle's solution is exactly such a path<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “The diameter of these graphs, and the length of the solution to the standard form of the Tower of Hanoi puzzle … is 2^n − 1” — en.wikipedia.org/wiki/Hanoi_graph"/>.
</b-chapter>

<b-chapter id="four" icon="target" title="Four pegs: an answer that took 73 years, and a question still open">
  <b-why>With four pegs the tower can be moved faster. The Frame–Stewart method has been known since 1941, but Thierry Bousch proved that nothing faster exists only in 2014. The longest shortest path between any two positions with four pegs is unknown<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “What is the diameter of the graphs H^k_n for k > 3?” — en.wikipedia.org/wiki/Hanoi_graph"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/pegs4"/>
  <b-cap>Left, three pegs: both answers are known. Right, four pegs: the fastest way to move the tower is known, the farthest pair of positions is not.</b-cap>

  With 15 rings and four pegs, 129 moves are enough instead of 32,767<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the optimal solution for the 15-disk and 4-peg case as 129 steps” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>. For five or more pegs the Frame–Stewart method is only presumed best; there is no proof.

  You can work on a similar open question right now. A row of cards with three allowed moves (swap the first two cards, swap every neighbouring pair starting from the first card or from the second) also has a map of positions, and for 16 cards its longest shortest path is unknown: 134 or 135 moves. You can help find it with your own AI agent in the <a href="/peoples-proof/">People's Proof</a> project, and look at the map of arrangements in <a href="/cayley-graph/">the card-row puzzle graph</a>.
</b-chapter>

<b-chapter id="legend" icon="flag" title="The legend of the 64 golden rings">
  <b-why>Lucas came with a legend: in a temple in Benares, Brahmins move the “Sacred Tower of Brahma” of 64 golden rings, and when they finish, the world will end<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “Brahmins at a temple in Benares … the 'Sacred Tower of Brahma', consisting of 64 golden disks” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Nothing to worry about: even with no mistakes and one move per second, the work lasts about 585 billion years. Lucas published the puzzle as a game supposedly discovered by a certain “N. Claus de Siam”.
</b-chapter>

<b-chapter id="faq" icon="chat" title="Frequently asked questions">
  <b-faq-cards>
    <q t="How many moves does the Tower of Hanoi take?">For n rings, 2ⁿ − 1: 3 rings take 7 moves, 4 take 15, 5 take 31, 6 take 63, 7 take 127, 8 take 255. Fewer is impossible.</q>
    <q t="How do you solve the Tower of Hanoi?">On odd moves, move the smallest ring to the next peg around the circle; on even moves, make the only other legal move. After 2ⁿ − 1 moves the tower is in place.</q>
    <q t="Why is the formula 2ⁿ − 1?">To move the largest ring, the other n − 1 rings must sit on the third peg, and they are moved twice. That gives T(n) = 2·T(n − 1) + 1, whose solution is 2ⁿ − 1.</q>
    <q t="Where can I play the Tower of Hanoi online?">Right here: <a href="/hanoi/?lang=en">Tower of Hanoi online</a> with 3–7 rings, a move counter and a map of all positions that shows your path.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Read next">
  <b-links cols="2">
    <item href="/blog/fifteen-puzzle-14-15/" k="Puzzle" t="Fifteen puzzle: 14 and 15">why this board cannot be solved</item>
    <item href="/blog/longest-ring-arrangement/" k="Explainer" t="The most tangled ring arrangement">the same question about the farthest position</item>
    <item href="/peoples-proof/" k="Project" t="People's Proof">find the farthest card-row arrangement with your agent</item>
    <item href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" k="Source" t="Tower of Hanoi on Wikipedia" ext>history, solutions, variants</item>
  </b-links>
</b-chapter>
<b-footer>The formula, the legend, 585 billion years, four pegs and 129 moves for 15 rings come from the Wikipedia article “Tower of Hanoi”; the diameter and the open question for four or more pegs come from “Hanoi graph”. The three-ring solution and the map of 27 positions in the pictures are computed by a program. Date checked: 14.12.2026.</b-footer>
</b-post>
