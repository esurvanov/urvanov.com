---
title: Why you can't swap 14 and 15 in the fifteen puzzle: a proof by counting inversions
date: 2026-12-14
updated: 2026-12-14
description: Can a fifteen puzzle with 14 and 15 swapped be solved? A one-minute check by counting inversions, the two halves of all boards and Sam Loyd’s prize.
tags: fifteen puzzle, puzzles, mathematics, permutation parity, Cayley graphs
category: research
layout: wide
mentions: fifteen puzzle, 15 puzzle, 14 and 15, Sam Loyd, Noyes Chapman, Johnson and Story, permutation parity, inversion, God's number, state graph, People's Proof
toc: answer=Answer | count=Inversions | moves=Why moves don't help | halves=Two halves | check=Check a board | history=History | farthest=The farthest board | faq=Questions | next=Next
---

You cannot swap tiles 14 and 15 in the fifteen puzzle with ordinary moves. Count the pairs of tiles where the larger comes first and add the row number of the gap: no move changes whether this sum is even or odd. The solved board has one parity, the board with 14 and 15 swapped has the other.

<b-post series="kto">
<b-hchain label="Chain: 1874 first boards, 1879 proof, 1880 craze, 1891 promised prize">
  <step icon="grid" t="1874">Noyes Chapman's first boards</step>
  <step icon="check" t="1879">proof: half cannot be solved</step>
  <step icon="users" t="1880">the fifteen craze in the US</step>
  <step icon="trophy" t="1891">Loyd promises $1000 for 14–15</step>
</b-hchain>

<b-chapter id="answer" icon="help-circle" title="Answer: a board with 14 and 15 swapped cannot be solved">
  <b-why>A board where everything is in place except 14 and 15 belongs to the half of all arrangements from which no sequence of moves leads to the solved board. However you slide the tiles, one pair will stay reversed, or some other disorder will appear.</b-why>

  <b-art names="fifteen-puzzle-14-15/swap"/>
  <b-cap>On the left, the board with 14 and 15 swapped; on the right, the solved board. No sequence of moves connects them.</b-cap>

  **What can you do with such a board?** With moves, nothing: the sum that tells the halves apart does not change with a move.

  <b-table>
    <table><thead>
    <tr><th>Action</th><th>Result</th></tr>
    </thead><tbody>
    <tr><td>slide tiles for any number of moves</td><td>never solved: the board stays in the same half</td></tr>
    <tr><td>take out any two tiles and swap them</td><td>the board moves to the other half and can be solved</td></tr>
    <tr><td>aim for the goal “14 and 15 swapped”</td><td>reachable: that goal is in the same half</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="count" icon="lines" title="Counting inversions: what changes when tiles stand the wrong way round">
  <b-why>An inversion is a pair of tiles where the larger one comes first when you read the board row by row, left to right and top to bottom, skipping the gap. The solved board has no inversions; the board with 14 and 15 swapped has exactly one.</b-why>

  <b-art names="fifteen-puzzle-14-15/count"/>
  <b-cap>The board read row by row. In the bottom row 15 comes before 14: the only inversion.</b-cap>

  To count, take each tile and count how many smaller tiles stand after it. For 15 in the bottom row that is one tile, 14; for every other tile it is zero. The total over all tiles is the number of inversions. Mathematicians call the parity of this number the parity of the permutation.

  **Why look at parity?** The number itself jumps from move to move, while its parity changes in a predictable way: together with the row of the gap.
</b-chapter>

<b-chapter id="moves" icon="refresh-cw" title="Why no move helps">
  <b-why>The sum “number of inversions + row number of the gap” stays even, or stays odd, after every move. Rows are counted from the top, 1 to 4. The solved board has an even sum, the board with 14 and 15 swapped an odd one, so one never turns into the other.</b-why>

  <b-art names="fifteen-puzzle-14-15/moves"/>
  <b-cap>Left: a sideways move keeps the order of tiles read row by row. Right: a down move carries tile 11 over 12, 13 and 14.</b-cap>

  <b-steps round>
    <step t="Sideways move">A tile slides into the gap in its own row. Read row by row, the order of tiles is the same, the inversion count is the same, the gap stays in its row. The sum does not change.</step>
    <step t="Up or down move">A tile moves to the next row and, in reading order, ends up on the other side of the three tiles between its old and new place. Each of those three pairs flips, so the inversion count changes by 3 or by 1, an odd number. The gap moves to the next row, its number changes by 1. Odd plus odd is even: the parity of the sum stays.</step>
    <step t="Result">The solved board has 0 inversions and the gap in row 4 from the top: sum 4. The board with 14 and 15 swapped has one inversion and the gap in the same place: sum 5. The parities differ, and a move never changes parity.</step>
  </b-steps>

  A property that no move changes is called an invariant. To prove you cannot get from board A to board B, it is enough to find an invariant that differs between them.
</b-chapter>

<b-chapter id="halves" icon="layers" title="Two halves: all arrangements split in two">
  <b-why>Draw every arrangement as a dot and every move as a line between dots, and you get two separate parts of equal size. Within a part you can reach anything; between parts, nothing.</b-why>

  The real fifteen puzzle has too many arrangements to draw, so the picture shows a 2×2 board with three tiles. It has 24 arrangements, and each has exactly two moves: the gap slides along its row or its column.

  <b-art names="fifteen-puzzle-14-15/halves"/>
  <b-cap>All 24 arrangements of the 2×2 board. The left ring holds the solved board, the right ring the board with 1 and 2 swapped. No line joins the rings.</b-cap>

  The 4×4 board looks the same: still two parts, only each holds more than ten trillion arrangements. Such a picture is called a state graph; for puzzles where a move rearranges pieces, it is a special case of a Cayley graph.

  <b-art names="fifteen-puzzle-14-15/total"/>
  <b-cap>16! arrangements split exactly in half: the solved board is in the left half, the board with 14 and 15 swapped in the right one.</b-cap>
</b-chapter>

<b-chapter id="check" icon="checklist" title="How to check in a minute whether a board can be solved">
  <b-why>Count the inversions and add the row number of the gap from the top (1 to 4). An even sum means the board can be solved, an odd sum means it cannot. The rule holds for the 4×4 board.</b-why>

  <b-steps round>
    <step t="Write the tiles down">Read the board row by row, left to right, top to bottom, skipping the gap: you get a row of 15 numbers.</step>
    <step t="Count inversions">For each number, count how many smaller numbers stand to its right. Add them up.</step>
    <step t="Add the gap's row">The row of the gap from the top: 1, 2, 3 or 4.</step>
    <step t="Look at the parity">Even sum: solvable. Odd sum: not.</step>
  </b-steps>

  **The rule checked on three boards:**

  <b-table>
    <table><thead>
    <tr><th>Board</th><th>Inversions</th><th>Gap row</th><th>Sum</th><th>Result</th></tr>
    </thead><tbody>
    <tr><td>solved, gap bottom right</td><td>0</td><td>4</td><td>4</td><td>solvable</td></tr>
    <tr><td>14 and 15 swapped</td><td>1</td><td>4</td><td>5</td><td>not solvable</td></tr>
    <tr><td>1–15 in order, gap top left</td><td>0</td><td>1</td><td>1</td><td>not solvable</td></tr>
    </tbody></table>
  </b-table>

  **Can an AI agent do the check?** Ask it to write one: “Write a function: input is the 16 numbers of a 4×4 board row by row, 0 is the gap; output is whether the board can be solved. Count inversions without the 0 and add the row of the 0 from the top, counting from 1; an even sum means solvable. Test it on the solved board and on the board with 14 and 15 swapped.”
</b-chapter>

<b-chapter id="history" icon="clock" title="History: Sam Loyd's prize that nobody could win">
  <b-why>The first fifteen puzzles were shown to friends by Noyes Chapman, a postmaster in New York State, as early as 1874; in 1880 the game became a craze in the US. From 1891 Sam Loyd called himself the inventor and promised $1000 to whoever could swap 14 and 15 back<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «Loyd had no connection to the invention or initial popularity of the puzzle» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Loyd could promise the prize safely: twelve years earlier, in 1879, the mathematicians Johnson and Story had published a parity proof that half of all starting boards cannot be solved. Wikipedia also notes that Loyd had no connection to the invention or the first craze.

  <b-table>
    <table><thead>
    <tr><th>Year</th><th>What happened</th></tr>
    </thead><tbody>
    <tr><td>1874</td><td>Noyes Chapman shows friends an early version of the puzzle</td></tr>
    <tr><td>1879</td><td>Johnson and Story prove that half of the boards cannot be solved</td></tr>
    <tr><td>1880</td><td>The fifteen puzzle becomes a craze in the US</td></tr>
    <tr><td>1891–1911</td><td>Sam Loyd claims to be the inventor and promises $1000 for swapping 14 and 15</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="farthest" icon="target" title="The farthest board: 80 moves, and a similar question with no answer yet">
  <b-why>Any solvable 4×4 board can be solved in at most 80 single-tile moves, and exactly 17 boards need all 80. This largest number of moves on a shortest path is called God's number<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «lengths of optimal solutions range from 0 to 80 single-tile moves (there are 17 configurations requiring 80 moves)» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  For the small 3×3 puzzle with eight tiles, the number is 31 moves. For 4×4 the answer took large computations: there are more than ten trillion solvable boards.

  Some puzzles still have this question open. A row of cards with three allowed moves (swap the first two cards, swap every neighbouring pair starting from the first card or from the second) works the same way: arrangements, moves, the farthest arrangement. For 15 cards the answer is known, 117 moves; for 16 cards it is unknown, 134 or 135. You can help find it with your own AI agent in the <a href="/peoples-proof/">People's Proof</a> project: the agent takes a piece of the search, runs it on your computer, and a program checks the result.

  <b-callout icon="bulb">To see what the graph of such arrangements looks like, open <a href="/cayley-graph/">the card-row puzzle graph</a> in your browser: every arrangement is a dot, every move a line.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Frequently asked questions">
  <b-faq-cards>
    <q t="Can you swap 14 and 15 in the fifteen puzzle?">Not with ordinary moves. No move changes the parity of “inversions + row of the gap”, and the solved board and the board with 14 and 15 swapped have different parities. The only way is to take the tiles out by hand.</q>
    <q t="How do you tell that a fifteen puzzle cannot be solved?">Write the tiles row by row without the gap, count the pairs where the larger comes first, and add the row number of the gap from the top. An odd sum means the board cannot be solved.</q>
    <q t="What share of fifteen puzzle boards can be solved?">Exactly half: 10,461,394,944,000 out of 20,922,789,888,000. The other half cannot be solved by any sequence of moves.</q>
    <q t="How many moves does any fifteen puzzle need?">Any solvable 4×4 board takes at most 80 single-tile moves. Exactly 17 boards need all 80.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Read next">
  <b-links cols="2">
    <item href="/blog/tower-of-hanoi-moves/" k="Puzzle" t="Tower of Hanoi">how many moves it takes and why 2ⁿ − 1</item>
    <item href="/blog/longest-ring-arrangement/" k="Explainer" t="The most tangled ring arrangement">the same question about the farthest arrangement</item>
    <item href="/peoples-proof/" k="Project" t="People's Proof">find the farthest card-row arrangement with your agent</item>
    <item href="https://en.wikipedia.org/wiki/15_puzzle" k="Source" t="15 puzzle on Wikipedia" ext>history, proof and God's number</item>
  </b-links>
</b-chapter>
<b-footer>Dates, Loyd's prize, the Johnson and Story proof and God's number 80 come from the Wikipedia article “15 puzzle”. The count 16! and its half are computed; the 2×2 graph in the picture is computed by enumerating all 24 arrangements. Date checked: 14.12.2026.</b-footer>
</b-post>
