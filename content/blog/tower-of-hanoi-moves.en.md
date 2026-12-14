---
title: Tower of Hanoi online: puzzle solution, algorithm, and why it takes 2ⁿ − 1 moves
seoTitle: Tower of Hanoi online: solution, algorithm, 2ⁿ − 1 moves
date: 2026-12-14
updated: 2026-12-15
description: Tower of Hanoi online with a map of all positions, a step-by-step solution, the recursive algorithm and the minimum moves for 3, 4, 5 and 64 rings.
tags: Tower of Hanoi, puzzles, mathematics, recursion, Cayley graphs
category: research
layout: wide
math: true
mentions: Tower of Hanoi, Tower of Hanoi online, Tower of Hanoi puzzle, Tower of Hanoi solution, Tower of Hanoi algorithm, Tower of Hanoi minimum moves, Tower of Hanoi 3 disks, Tower of Hanoi 5 disks, Édouard Lucas, legend of 64 disks, recursion, 2^n − 1, binary numbers, Sierpiński triangle, state graph, graph diameter, Frame–Stewart algorithm, People's Proof
toc: answer=Answer | play=Online | solve=Step by step | binary=Binary counting | why=Why 2ⁿ − 1 | map=Map of positions | four=Four pegs | legend=Legend | faq=Questions | next=Next
---

The Tower of Hanoi puzzle with n rings takes at least 2ⁿ − 1 moves: 3 rings take 7, 4 take 15, 5 take 31, 8 take 255. To move the largest ring, all the others must sit on the third peg, so every new ring doubles the work and adds one move.

<b-post series="kto">
<b-cta href="/peoples-proof/" k="Open problem · People's Proof" t="Work on an unsolved problem together with mathematicians, through your own AI agent" icon="users">The problem was set by the mathematicians of the CayleyPy project, the team that taught a neural network to solve 4×4×4 and 5×5×5 Rubik's Cubes: how many moves does the most tangled arrangement of a row of 16 cards need, 134 or 135? Nobody knows yet. Your agent computes, and a program checks every result it brings.</b-cta>
<b-chapter id="answer" icon="help-circle" title="Answer: how many moves the Tower of Hanoi needs">
  <b-why>The minimum number of moves for an n-ring tower is 2ⁿ − 1. You cannot do it in fewer<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “The minimum number of moves required to solve a Tower of Hanoi puzzle is 2^n − 1” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  The Tower of Hanoi is three pegs and a stack of rings of different sizes on the left one. The rings have to be moved to the right peg under three rules:

  <b-steps round>
    <step t="One ring per move">Only the top ring of a peg can be taken.</step>
    <step t="Smaller on larger">A ring goes onto an empty peg or onto a ring larger than itself.</step>
    <step t="Goal">The whole tower, in the same order, on the right peg.</step>
  </b-steps>

  The number of moves $2^n - 1$ grows fast: every new ring doubles it. The chart shows it in the length of the bars: from 3 to 8 rings each bar is twice as long as the previous one, plus one move.

  <b-art names="tower-of-hanoi-moves/answer" wide/>
  <b-cap>Minimum moves. Up to 8 rings the bars share one scale; 10 and 64 rings do not fit it.</b-cap>

  The puzzle was invented by the French mathematician <a href="https://en.wikipedia.org/wiki/%C3%89douard_Lucas" target="_blank" rel="noopener">Édouard Lucas</a> and published in 1883. The number 64 on the chart comes from the legend he attached to the game; it is told at the end of the article.
</b-chapter>

<b-chapter id="play" icon="play" title="Tower of Hanoi online: the model and the map of all positions">
  <b-why>The formula is easier to feel with your hands. On the left of the model is the tower: click the peg to take a ring from, then the peg to put it on. On the right is the map of all positions of the tower: the orange dot is where you are, the blue line is your path, the blue circle is the goal.</b-why>

  <b-embed-frame src="/hanoi/?lang=en" title="Tower of Hanoi online with a map of all positions" ratio="16/10"/>
  <b-cap>The model also opens on its own page: <a href="/hanoi/?lang=en">Tower of Hanoi online with a map of positions</a>. The “Suggest a move” button makes one move along the shortest path from the current position.</b-cap>

  Under the tower the model shows three numbers: “moves made”, “fewest possible” and “to the goal without mistakes”. The first and the third tell you whether a move was wasted. While there are no mistakes, their sum equals $2^n - 1$: every move made shortens the distance to the goal by one. A wasted move makes the sum grow:

  <b-table>
    <table><thead>
    <tr><th>Which move was made</th><th>What happens to “to the goal without mistakes”</th><th>What happens to the sum “made + to the goal”</th></tr>
    </thead><tbody>
    <tr><td>along the shortest path</td><td>drops by 1</td><td>unchanged</td></tr>
    <tr><td>sideways</td><td>unchanged</td><td>grows by 1</td></tr>
    <tr><td>backwards</td><td>grows by 1</td><td>grows by 2</td></tr>
    </tbody></table>
  </b-table>

  So the total of any game is $2^n - 1$ plus the sideways moves plus twice the backward moves. On the map on the right, wasted moves show at once: the blue line leaves the side of the big triangle and then comes back to it.
</b-chapter>

<b-chapter id="solve" icon="list-check" title="Puzzle solution step by step: three rings in 7 moves">
  <b-why>Go through the tower a few times with the “Suggest a move” button and a pattern shows up: the smallest ring moves every other turn, always in the same direction around the pegs, and between its moves there is exactly one other legal move.</b-why>

  <b-art names="tower-of-hanoi-moves/solve3" wide/>
  <b-cap>Eight positions in a row: from all rings on the left peg to all rings on the right. The ring that was just moved is shown in blue.</b-cap>

  This pattern is a way to solve the puzzle that you can learn in a minute:

  <b-steps round>
    <step t="Odd moves">The smallest ring moves to the next peg. With an odd number of rings it goes left to right around the circle (left to right peg, right to middle, middle to left); with an even number, the other way round.</step>
    <step t="Even moves">Make the only move that does not involve the smallest ring: of the two other top rings, put the smaller onto the larger or onto the empty peg.</step>
    <step t="End">After 2ⁿ − 1 moves the tower stands on the right peg.</step>
  </b-steps>

  The most common mistake is in the first move: putting the small ring onto the right peg, where the whole tower should go. With an even number of rings that is a detour: with four rings, the first ring goes to the middle peg.

  **A six-line program produces the same order of moves.** It works differently from the “small ring around the circle” rule: it moves the tower through the same problem with one ring fewer. This technique is called recursion.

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

  The pegs in the program are letters: A is left, B is middle, C is right. The call `hanoi(3, "A", "C", "B")` means “move three rings from peg `A` to peg `C`, using `B` as the spare”. The program prints the number of moves and the moves themselves, the same seven as in the picture above:

  <b-codebox title="What the program prints">
    7 [('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]
  </b-codebox>

  Why three lines inside the function give exactly these seven moves becomes clear if every call of the function is drawn as a frame:

  <b-art names="tower-of-hanoi-moves/nest" wide/>
  <b-cap>The big frame is the whole tower; the small ones are the same task for two rings and for one. Orange marks the move of the largest ring. At the bottom, all 7 moves in order.</b-cap>

  Each frame solves the same task as the whole tower: move the top rings to the spare peg, move the bottom one to the goal, bring the top rings back on top. Inside the three-ring frame are two two-ring frames, and inside each of them two one-ring frames. A one-ring frame is just one move, and the nesting stops there; in the program the line `if n == 0` does this.
</b-chapter>

<b-chapter id="binary" icon="code" title="Binary counting: the move number tells which ring to move">
  <b-why>There is a third way to find the next move, with no program and no small-ring rule. Write the move number in binary: the number of zeros at its end tells which ring moves, counting from the smallest<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the ordinal of the disk to be moved during move m is the number of times m can be divided by 2” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/binary" wide/>
  <b-cap>The seven moves of the three-ring tower. No zeros at the end: the small ring moves; one zero: the middle ring; two zeros: the large ring.</b-cap>

  The number of zeros at the end of the binary number is how many times the move number divides by 2. Odd numbers do not divide by 2 at all, so on odd moves the smallest ring always moves: the same rule as in the step-by-step solution. The largest ring moves once, on move $2^{n-1}$, exactly in the middle of the solution; in the frames picture it is the orange cell in the centre.
</b-chapter>

<b-chapter id="why" icon="refresh-cw" title="The recursive algorithm: why it takes exactly 2ⁿ − 1 moves">
  <b-why>The frames from the program also give a proof of the formula. Let T(n) be the fewest moves for an n-ring tower. Steps 1–4 count the moves of the frames solution; step 5 proves that no other solution is shorter.</b-why>

  **Step 1. One ring.** A one-ring tower takes one move:

  $$T(1) = 1$$

  <b-art names="tower-of-hanoi-moves/fBase" wide/>

  **Step 2. A tower of n rings.** The largest ring can only move when all the others sit on the third peg. So the solution moves n − 1 rings, then the largest, then n − 1 rings again:

  $$T(n) = T(n-1) + 1 + T(n-1) = 2\,T(n-1) + 1$$

  <b-art names="tower-of-hanoi-moves/why" wide/>
  <b-cap>The start and three stages of the solution: n − 1 rings to the middle peg, the largest to the right, n − 1 rings on top.</b-cap>

  **Step 3. Doubling.** The “+ 1” in step 2 gets in the way. Add 1 to both sides and it moves inside the brackets:

  $$T(n) + 1 = 2\,\bigl(T(n-1) + 1\bigr)$$

  So the number $T(n) + 1$ exactly doubles with every new ring. In the picture these are the columns: the blue part is the moves, the orange strip at the bottom is the added one.

  <b-art names="tower-of-hanoi-moves/fDouble" wide/>

  **Step 4. The formula.** With one ring $T(1) + 1 = 2$. Doubled $n - 1$ more times, this number becomes $2^n$. Subtract one:

  $$T(n) = 2^n - 1$$

  <b-art names="tower-of-hanoi-moves/fClose" wide/>

  **Step 5. Fewer is impossible.** Steps 1–4 counted the moves of one solution, and another solution might be shorter. It cannot be: in any solution the largest ring moves at least once. Before its first move the other rings must go to the third peg, and after its last move they must come back onto it. Each of these transfers is the same problem for n − 1 rings, so:

  $$T(n) \ge T(n-1) + 1 + T(n-1)$$

  <b-art names="tower-of-hanoi-moves/fLower" wide/>

  The right-hand side is the formula of step 2, so the frames solution is the shortest possible.
</b-chapter>

<b-chapter id="map" icon="grid" title="The map of all positions: a Sierpiński triangle">
  <b-why>The frames solution is one path from start to finish. To see all paths at once you need a map: every position of the tower is a dot, every move is a line between two dots. For the three-ring tower the map has 27 dots and 39 lines.</b-why>

  <b-art names="tower-of-hanoi-moves/graph" wide/>
  <b-cap>All 27 positions of the three-ring tower. In blue, the 7-move solution from all rings on the left to all rings on the right.</b-cap>

  There are exactly 27 dots because each ring can sit on any of the three pegs, and the order on one peg is always the same, largest at the bottom: $3 \cdot 3 \cdot 3 = 27$, and $3^n$ for n rings. The three corners of the map are the positions with all rings on one peg. Each corner triangle is the same map for a tower one ring smaller: it holds all positions where the largest ring stays on one and the same peg. As rings are added, the picture looks more and more like the Sierpiński triangle, a fractal where each corner repeats the whole<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “As more disks are added, the graph representation of the game will resemble a fractal figure, the Sierpiński triangle” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  Mathematicians call such a map a state graph. The longest of the shortest paths between two of its dots is called the diameter: the number of moves that is always enough to get from any position to any other. For the three-peg tower the diameter is known, $2^n - 1$, and the puzzle's solution is a path of exactly that length, along a side of the big triangle<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “The diameter of these graphs, and the length of the solution to the standard form of the Tower of Hanoi puzzle … is 2^n − 1” — en.wikipedia.org/wiki/Hanoi_graph"/>.
</b-chapter>

<b-chapter id="four" icon="target" title="Four pegs: an answer that took 73 years, and a question still open">
  <b-why>With three pegs both questions are closed: how many moves it takes to move the tower, and what the diameter of the map is. Add a fourth peg, and the second question is still unanswered<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “What is the diameter of the graphs H^k_n for k > 3?” — en.wikipedia.org/wiki/Hanoi_graph"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/pegs4" wide/>
  <b-cap>Left, three pegs: both answers are known. Right, four pegs: the fastest way to move the tower is known, the farthest pair of positions is not.</b-cap>

  With four pegs the tower moves much faster: for 15 rings, 129 moves are enough instead of 32,767<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the optimal solution for the 15-disk and 4-peg case as 129 steps” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>. The mathematicians <a href="https://mathgenealogy.org/id.php?id=15590" target="_blank" rel="noopener">James Frame</a> and <a href="https://en.wikipedia.org/wiki/Bonnie_Stewart" target="_blank" rel="noopener">Bonnie Stewart</a> <a href="https://doi.org/10.2307/2304268" target="_blank" rel="noopener">proposed the method that gives these numbers in 1941</a>, but <a href="https://www.imo.universite-paris-saclay.fr/~bousch/" target="_blank" rel="noopener">Thierry Bousch</a> proved that nothing faster exists only in 2014: <a href="https://doi.org/10.36045/bbms/1420071861" target="_blank" rel="noopener">his paper «La quatrième tour de Hanoï»</a>, in French, is open to read. For five or more pegs the same method is only presumed best; there is no proof.

  The diameter question, the farthest pair of positions, is open for four pegs. You can work on a similar open question right now: a row of cards with three allowed moves (swap the first two cards, swap every neighbouring pair starting from the first card or from the second) also has a map of positions, and for 16 cards its diameter is unknown: 134 or 135 moves. If you would like to work on such a problem together with your own AI agent, come to the <a href="/peoples-proof/">People's Proof</a> project; the map of arrangements is in <a href="/cayley-graph/">the card-row puzzle graph</a>.
</b-chapter>

<b-chapter id="legend" icon="flag" title="The legend of the 64 golden rings">
  <b-why>The number 64 from the chart at the start of the article comes from the legend Lucas attached to the game. In a temple in Benares, Brahmins move the “Sacred Tower of Brahma” of 64 golden rings, and when they finish, the world will end<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “Brahmins at a temple in Benares … the 'Sacred Tower of Brahma', consisting of 64 golden disks” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  By the formula they need $2^{64} - 1$ moves, more than 18 quintillion. Even with no mistakes and one move per second that is about 585 billion years, roughly 42 times the current age of the universe<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “would be 2^64 − 1 seconds or 585 billion years … roughly 42 times the estimated current age of the universe” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  <b-art names="tower-of-hanoi-moves/legend64" wide/>
  <b-cap>The universe is about 13.8 billion years old. Moving a 64-ring tower at one move per second takes 42 times longer.</b-cap>

  The legend has retellings: a monastery instead of a temple, monks instead of Brahmins, and the monastery is sometimes placed in Hanoi. The game's name refers to the capital of today's Vietnam. Lucas released the puzzle under another name, as if it had been found by “N. Claus de Siam”, an anagram of “Lucas d'Amiens”, Lucas from Amiens<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “N. Claus (de Siam)” (an anagram of “Lucas d'Amiens”) — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.
</b-chapter>
<b-chapter id="faq" icon="chat" title="Frequently asked questions">
  <b-faq-cards>
    <q t="What is the minimum number of moves in the Tower of Hanoi?">For n rings, 2ⁿ − 1: 3 rings take 7 moves, 4 take 15, 5 take 31, 6 take 63, 7 take 127, 8 take 255. Fewer is impossible.</q>
    <q t="How do you solve the Tower of Hanoi?">On odd moves, move the smallest ring to the next peg around the circle; on even moves, make the only other legal move. After 2ⁿ − 1 moves the tower is in place.</q>
    <q t="What is the algorithm for solving the Tower of Hanoi?">Recursive: move the top n − 1 rings to the spare peg, move the largest ring to the target peg, then move the n − 1 rings onto it again. That gives T(n) = 2·T(n − 1) + 1 = 2ⁿ − 1.</q>
    <q t="Where can I play the Tower of Hanoi online?">Right here: <a href="/hanoi/?lang=en">a Tower of Hanoi model</a> with 3–7 rings, a move counter and a map of all positions that shows your path.</q>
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
<b-footer>The formula, the binary method, the legend and its retellings, Lucas's pen name, 585 billion years and the comparison with the age of the universe, four pegs and 129 moves for 15 rings come from the Wikipedia article “Tower of Hanoi”; the diameter and the open question for four or more pegs come from “Hanoi graph”. The three-ring solution and the map of 27 positions and the nested frames in the pictures are computed by a program. Date checked: 14.12.2026.</b-footer>
</b-post>
