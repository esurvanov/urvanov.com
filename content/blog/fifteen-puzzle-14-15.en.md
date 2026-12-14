---
title: Why you can't swap 14 and 15 in the fifteen puzzle: a proof by counting inversions
seoTitle: 15 puzzle: why you can't swap 14 and 15, and how to check
date: 2026-12-14
updated: 2026-12-15
description: Why 14 and 15 can't be swapped in the 15 puzzle (fifteen puzzle), a one-minute solvability check, how to solve the last row, and an online model of the board.
tags: fifteen puzzle, puzzles, mathematics, permutation parity, Cayley graphs
category: research
layout: wide
math: true
mentions: fifteen puzzle, 15 puzzle, 14 and 15, 15 puzzle 14 15 swap, unsolvable 15 puzzle, 15 puzzle solvability, how to solve the 15 puzzle, last row of the 15 puzzle, 15 puzzle online, Sam Loyd, Noyes Chapman, Johnson and Story, permutation parity, inversion, invariant, God's number, state graph, People's Proof
toc: answer=Answer | play=Model | count=Inversions | moves=Why moves don't help | halves=Two halves | check=Check a board | lastrow=Last row | history=History | farthest=The farthest board | faq=Questions | next=Next
---

You cannot swap tiles 14 and 15 in the fifteen puzzle with ordinary moves. Count the pairs of tiles where the larger comes first and add the row number of the empty cell: no move changes whether this sum is even or odd. The solved board has an even sum, the board with 14 and 15 swapped has an odd one, so neither turns into the other.

<b-post series="kto">
<b-cta href="/peoples-proof/" k="Open problem · People's Proof" t="Work on an unsolved problem together with mathematicians, through your own AI agent" icon="users">The problem was set by the mathematicians of the CayleyPy project, the team that taught a neural network to solve 4×4×4 and 5×5×5 Rubik's Cubes: how many moves does the most tangled arrangement of a row of 16 cards need, 134 or 135? Nobody knows yet. Your agent computes, and a program checks every result it brings.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Answer: the board with 14 and 15 swapped cannot be solved">
  <b-why>A board where everything is in place except 14 and 15 belongs to the half of all arrangements from which no sequence of moves leads to the solved board<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «half of the starting positions for the n puzzle are impossible to resolve, no matter how many moves are made» — en.wikipedia.org/wiki/15_puzzle"/>. However you slide the tiles, one pair stays reversed or another inversion appears somewhere else.</b-why>

  The fifteen puzzle is a 4×4 board with tiles 1 to 15 and one empty cell. There is one kind of move: a tile next to the empty cell in its row or column slides into it. The goal is to put the tiles in order with the empty cell at the bottom right.

  <b-art names="fifteen-puzzle-14-15/swap" wide/>
  <b-cap>On the left, the board with 14 and 15 swapped; on the right, the solved board. No sequence of moves connects them.</b-cap>

  **What can you do with such a board?** With moves, nothing: the sign that tells the halves apart never changes with a move. Three ways out remain:

  <b-table>
    <table><thead>
    <tr><th>Action</th><th>Result</th></tr>
    </thead><tbody>
    <tr><td>slide tiles for as many moves as you like</td><td>not solved: the board stays in the same half</td></tr>
    <tr><td>take out any two tiles and swap them</td><td>the board moves to the other half and can be solved</td></tr>
    <tr><td>aim for the goal “14 and 15 reversed”</td><td>solved: that goal is in the same half</td></tr>
    </tbody></table>
  </b-table>

  Below: a model where this sign is visible after every move, then why it never changes, and a check for any board that takes a minute.
</b-chapter>

<b-chapter id="play" icon="play" title="Model: the fifteen puzzle and a map of every arrangement">
  <b-why>The two halves are easiest to see on a small 2×3 board: it has only 720 arrangements, and all of them fit on one map. On the left of the model is the board: click a tile next to the empty cell and it slides. On the right is the map: a dot is an arrangement, a line is a move between two arrangements. The white dot shows where you are now.</b-why>

  <b-embed-frame src="/fifteen/?lang=en" title="Fifteen puzzle online: a 2×3 board and the map of all its arrangements" ratio="16/11"/>
  <b-cap>The model also opens on its own: <a href="/fifteen/?lang=en">fifteen puzzle online with a map of every arrangement</a>. The “Take out and swap 1 and 2” button does what no move can: the dot jumps to the other part of the map.</b-cap>

  The map of the 2×3 board falls into two parts of 360 arrangements, with not a single line between them. These are the two halves from the answer: no move leads from one part to the other. The 4×4 board also has two parts, but each holds more than ten trillion arrangements, and such a map cannot be drawn. So for 4×4 the model has a second tab: the board and the inversion count, which tells the half without a map.

  What to try in the model:

  <b-table>
    <table><thead>
    <tr><th>What to do</th><th>What you see</th></tr>
    </thead><tbody>
    <tr><td>slide a tile</td><td>the white dot moves along a line to a neighbour, and “moves to solve” changes by 1</td></tr>
    <tr><td>click “Shuffle by moves”</td><td>30 random moves: the dot drifts away from the centre but stays in the blue part</td></tr>
    <tr><td>click “Take out and swap 1 and 2”</td><td>a dashed line, and the dot is now in the orange part marked “never solvable”; from then on moves only take it around that part</td></tr>
    <tr><td>open the “4×4 board and the inversion count” tab</td><td>after every move three numbers: inversions, the row of the empty cell and their sum; no move changes the parity of the sum</td></tr>
    </tbody></table>
  </b-table>

  Why no move leads from one part of the map to the other is covered in the next two sections: first what an inversion is, then what each move does to it.
</b-chapter>

<b-chapter id="count" icon="lines" title="Counting inversions: what changes when tiles are reversed">
  <b-why>The first number on the model’s “4×4 board” tab is inversions. An inversion is a pair of tiles where the larger one comes first when you read the board row by row, left to right and top to bottom, skipping the empty cell. The solved board has no inversions; the board with 14 and 15 swapped has exactly one.</b-why>

  <b-art names="fifteen-puzzle-14-15/count" wide/>
  <b-cap>The board read row by row. In the bottom row 15 comes before 14: the only inversion.</b-cap>

  To count, for each tile look at how many smaller tiles come later in the reading, and add these up. For 15 in the bottom row that is one tile, 14; for the others it is zero. Write $I$ for the number of inversions and $r$ for the row of the empty cell counted from the top, 1 to 4. The sum in the model is then

  $$S = I + r$$

  The parity of the number of inversions is called the parity of the permutation. The number $I$ itself jumps from move to move, but its parity changes in a predictable way: together with the row of the empty cell.
</b-chapter>

<b-chapter id="moves" icon="refresh-cw" title="Why no move helps">
  <b-why>Now it is clear what a move does to both parts of the sum $S = I + r$. A sideways move touches neither. An up or down move changes each by an odd number, and together they change the sum by an even number. So after any move the parity of $S$ is what it was before.</b-why>

  <b-art names="fifteen-puzzle-14-15/moves" wide/>
  <b-cap>On the left, a sideways move: the reading order of the tiles stays the same. On the right, a downward move: tile 11 jumps over 12, 13 and 14.</b-cap>

  <b-steps round>
    <step t="Sideways move">A tile slides into the empty cell of its own row. Read row by row, the order of the tiles is the same, the number of inversions is the same, and the empty cell stays in its row. The sum does not change.</step>
    <step t="Up or down move">The tile moves to the next row and, in the reading, ends up on the other side of the three tiles between its old and new places. The order of each of these three pairs flips, so the number of inversions changes by 1 or 3. The empty cell moves to the next row.</step>
    <step t="Result">The solved board has $I = 0$, $r = 4$, sum 4: even. The board with 14 and 15 swapped has $I = 1$, $r = 4$, sum 5: odd. A move never changes the parity, so the second board never reaches the first.</step>
  </b-steps>

  The changes in an up or down move as formulas:

  $$\Delta I \in \{-3,\ -1,\ +1,\ +3\}, \qquad \Delta r = \pm 1$$

  $$\Delta S = \Delta I + \Delta r \in \{-4,\ -2,\ 0,\ +2,\ +4\}$$

  A property that no move changes is called an invariant. To prove that board A can't reach board B, it is enough to find an invariant on which they differ. Here the invariant is the parity of the sum $S$.
</b-chapter>

<b-chapter id="halves" icon="layers" title="Two halves: all boards split in two">
  <b-why>The invariant also gives the whole picture. The parity of $S$ splits all boards into two groups, one with an even sum and one with an odd sum, and a move never crosses from one to the other. Draw each board as a dot and each move as a line, and you get two separate parts of the same size.</b-why>

  The real puzzle has too many boards to draw, so the picture shows a 2×2 board with three tiles. It has 24 boards, and each has exactly two moves: the empty cell moves along its row or its column.

  <b-art names="fifteen-puzzle-14-15/halves" wide/>
  <b-cap>A dot is a 2×2 board, a line is one move: the three boards on the left show that neighbouring dots differ by one sliding tile. In the right ring 1 and 2 are the other way round, the solved board is not there, and no move leads there.</b-cap>

  Inside each part you can reach any board: that has been proved too, and for any board from 2×2 up there are exactly two parts<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «there are exactly two equivalency classes of mutually accessible arrangements» — en.wikipedia.org/wiki/15_puzzle"/>. A 4×4 board has

  $$\frac{16!}{2} = 10\,461\,394\,944\,000$$

  boards in each half, over ten trillion. Such a picture is called a state graph; for puzzles where a move rearranges tiles it is a special case of a Cayley graph.

  <b-art names="fifteen-puzzle-14-15/total" wide/>
  <b-cap>All boards split exactly in two: the solved board in the left half, the board with 14 and 15 swapped in the right half.</b-cap>
</b-chapter>

<b-chapter id="check" icon="checklist" title="How to check in a minute whether a board can be solved">
  <b-why>Since the half is told by the parity of $S$, any board can be checked on paper. Count the inversions and add the row of the empty cell from the top, 1 to 4. An even sum means the board can be solved, an odd one means it can't. The rule holds for the 4×4 board.</b-why>

  <b-steps round>
    <step t="Write out the tiles">Read the board row by row, left to right, top to bottom, skipping the empty cell: you get a row of 15 numbers.</step>
    <step t="Count inversions">For each number, count how many smaller numbers stand to its right. Add them up.</step>
    <step t="Add the row of the empty cell">The row of the empty cell from the top: 1, 2, 3 or 4.</step>
    <step t="Look at the parity">Even sum: solvable. Odd sum: not.</step>
  </b-steps>

  The same four steps on one board, where the inversions can be counted by eye:

  <b-art names="fifteen-puzzle-14-15/check" wide/>
  <b-cap>Tiles 13, 14 and 15 stand before 12: three arcs, three inversions. The empty cell is in row 3. The sum 6 is even, so this board can be solved.</b-cap>

  **The rule on three boards:**

  <b-table>
    <table><thead>
    <tr><th>Board</th><th>Inversions</th><th>Row of the empty cell</th><th>Sum</th><th>Result</th></tr>
    </thead><tbody>
    <tr><td>solved, empty cell bottom right</td><td>0</td><td>4</td><td>4</td><td>solvable</td></tr>
    <tr><td>14 and 15 swapped</td><td>1</td><td>4</td><td>5</td><td>not solvable</td></tr>
    <tr><td>1–15 in order, empty cell top left</td><td>0</td><td>1</td><td>1</td><td>not solvable</td></tr>
    </tbody></table>
  </b-table>

  **Can you ask an AI agent?** You can ask it to write the check: “Write a function: input is 16 numbers of a 4×4 board row by row, 0 is the empty cell; output is whether the board can be solved. Count inversions ignoring the zero and add the row of the zero from the top, counting from 1; an even sum means solvable. Test it on the solved board and on the board with 14 and 15 swapped”.
</b-chapter>

<b-chapter id="lastrow" icon="grid" title="The last row: how to solve it and when it won't work">
  <b-why>Most people meet this rule on the last row: everything is solved, and at the end stand 15 and 14. That board is already in the other half and can't be solved. If the sum is even, the last row is solved with cyclic moves in a 2×2 square.</b-why>

  A cyclic move is four moves in a row in which the empty cell goes around a 2×2 square. The three tiles in that square shift one place around, and the rest of the board does not change.

  <b-art names="fifteen-puzzle-14-15/cycle" wide/>
  <b-cap>The empty cell goes around a 2×2 square in four moves. Tiles 13, 14 and 15 shift one place around.</b-cap>

  Shifting three tiles around is the same as two swaps in a row, so it keeps the parity. Repeating cyclic moves in different squares solves the last two rows from any board with an even sum. A single swap of two tiles can't be made from cyclic moves: it changes the parity, and moves don't.

  <b-table>
    <table><thead>
    <tr><th>Last row</th><th>Sum $S$</th><th>What to do</th></tr>
    </thead><tbody>
    <tr><td>13 14 15, empty cell at the end</td><td>4, even</td><td>nothing: solved</td></tr>
    <tr><td>13 15 14, empty cell at the end</td><td>5, odd</td><td>can't be solved by moves; the board was shuffled by taking tiles out</td></tr>
    <tr><td>15 13 14, empty cell at the end</td><td>6, even</td><td>solvable: with cyclic moves in squares of the bottom two rows</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="history" icon="clock" title="History: Sam Loyd's prize that could not be won">
  <b-why>This mathematics has a history of its own: the proof came before the best-known prize for an impossible move. Postmaster Noyes Chapman of New York State was showing friends early fifteen puzzles in 1874, and by 1880 the puzzle was a craze in the US. From 1891 <a href="https://en.wikipedia.org/wiki/Sam_Loyd" target="_blank" rel="noopener">Sam Loyd</a> called himself its inventor and promised $1000 to anyone who swapped 14 and 15 back<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «Loyd had no connection to the invention or initial popularity of the puzzle» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Loyd could promise the prize safely: twelve years earlier, in 1879, the mathematicians <a href="https://en.wikipedia.org/wiki/William_Woolsey_Johnson" target="_blank" rel="noopener">William Johnson</a> and <a href="https://en.wikipedia.org/wiki/William_Edward_Story" target="_blank" rel="noopener">William Story</a> published in the American Journal of Mathematics <a href="https://doi.org/10.2307/2369492" target="_blank" rel="noopener">a parity proof</a> that half of the starting boards can't be solved. Wikipedia notes separately that Loyd had nothing to do with the invention or the first craze.

  On a timeline the proof comes twelve years before the prize:

  <b-art names="fifteen-puzzle-14-15/timeline" wide/>
  <b-cap>Blue: the 1879 proof. Orange: the years when Loyd offered a prize for an impossible swap.</b-cap>
</b-chapter>

<b-chapter id="farthest" icon="target" title="The farthest board: 80 moves, and a similar problem without an answer">
  <b-why>The solvable half raises another question: how many moves does the most tangled board need. Any solvable 4×4 board can be solved in at most 80 single-tile moves, and exactly 17 boards need all 80. This largest number of moves on a shortest path is called God's number<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «lengths of optimal solutions range from 0 to 80 single-tile moves (there are 17 configurations requiring 80 moves)» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  For the small 3×3 puzzle with eight tiles the number is 31 moves. For 4×4 the answer took large computations: there are more than ten trillion solvable boards. On the state graph God's number is the diameter: the longest of the shortest distances between two points.

  All these numbers side by side, from the smallest board to the row of cards where the answer is still being searched for:

  <b-art names="fifteen-puzzle-14-15/farthest" wide/>
  <b-cap>The 2×2 and 2×3 numbers come from a search of every board, 3×3 and 4×4 from Wikipedia, the card row from the People's Proof problem. The dashed part is the answer nobody has yet.</b-cap>

  Some puzzles still have this question open. A row of cards with three allowed moves, swap the first two cards, swap all neighbouring pairs from the first card or from the second, works the same way: arrangements, moves, the farthest arrangement. For 15 cards the answer is known, 117 moves; for 16 cards it is unknown, 134 or 135. You can search for it with your own AI agent in the <a href="/peoples-proof/">People's Proof</a> project: the agent takes part of the search, computes on your machine, and a program checks the result.

  <b-callout icon="bulb">You can see what the graph of such arrangements looks like in the browser: <a href="/cayley-graph/">the card-row puzzle graph</a> shows every arrangement as a point and every move as a line.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Frequently asked questions">
  <b-faq-cards>
    <q t="Can you swap 14 and 15 in the 15 puzzle?">Not with ordinary moves. A move never changes the parity of “inversions + row of the empty cell”, and the solved board and the board with 14 and 15 swapped have different parities. You can swap them only by taking the tiles out.</q>
    <q t="How do you tell that a fifteen puzzle can't be solved?">Write out the tiles row by row without the empty cell, count the pairs where the larger comes first, and add the row of the empty cell from the top. An odd sum means the board can't be solved.</q>
    <q t="How do you solve the last row of the fifteen puzzle?">With cyclic moves: the empty cell goes around a 2×2 square and the three tiles in it shift around. If 15 and 14 are left reversed at the end, moves can't fix it: the board was shuffled by taking tiles out.</q>
    <q t="How many moves does any fifteen puzzle take?">Any solvable 4×4 board takes at most 80 single-tile moves. Exactly 17 boards need all 80.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="More on the topic">
  <b-links cols="2">
    <item href="/fifteen/?lang=en" k="Model" t="Fifteen puzzle online">a 2×3 board with a map of every arrangement and a 4×4 board with the inversion count</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Puzzle" t="Tower of Hanoi">how many moves it takes and why 2ⁿ − 1</item>
    <item href="/peoples-proof/" k="Project" t="People's Proof">find the farthest arrangement of a row of cards with your agent</item>
    <item href="https://en.wikipedia.org/wiki/15_puzzle" k="Source" t="15 puzzle on Wikipedia" ext>history, proof and God's number</item>
  </b-links>
</b-chapter>
<b-footer>Dates, Loyd's prize, the proof by Johnson and Story, the two halves of all boards and God's number 80 come from the Wikipedia article “15 puzzle”; the Johnson and Story paper is in the American Journal of Mathematics, 1879, vol. 2, no. 4. The count 16! and its half are computed; the 2×2 graph in the picture is computed by visiting all 24 boards; the cyclic move and the sums in the last-row table are computed. Checked on 14.12.2026.</b-footer>
</b-post>
