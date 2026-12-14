---
title: What to give an AI agent: three signs of a suitable task and one real task where they all meet
date: 2026-12-14
updated: 2026-12-14
description: Which tasks to give an AI agent such as Claude Code or Codex: three signs, bad examples and an open maths problem agents work on overnight.
tags: AI agents, Claude Code, Codex, tasks for AI agents, examples, People's Proof
category: research
layout: wide
mentions: tasks for AI agents, AI agent task examples, what can an AI agent do, how to use an AI agent, Claude Code, Codex, result checking, exhaustive search, People's Proof, CayleyPy, Cayley graph
toc: answer=Answer | signs=Three signs | bad=What not to give | case=A real task | loop=How the agent works | where=Where the answer stands | start=How to start | faq=Questions | next=Next
---

Give an AI agent tasks where a program checks the result, the work splits into many similar parts, and the agent can carry on without you, for example overnight. Code with tests, data migration with reconciliation and large searches all work this way. One example: searching for the most tangled arrangement of a card row in the People's Proof project.

<b-post series="harness">
<b-hchain label="Chain: a program checks, splits into parts, runs without you, a real task">
  <step icon="check-circle" t="Check">a program accepts the result</step>
  <step icon="grid" t="Parts">a thousand similar pieces</step>
  <step icon="clock" t="Without you">the agent works overnight</step>
  <step icon="target" t="Example">the card row in People's Proof</step>
</b-hchain>

<b-chapter id="answer" icon="help-circle" title="Answer: give the agent what a program can check">
  <b-why>An agent is as confident when it is wrong as when it is right. So give it work where a check catches mistakes: tests, reconciliation, a program that accepts or rejects the result. Then you can leave and come back to finished work.</b-why>

  Lists of “40 tasks for an AI agent” usually collect everything: emails, reports, customer replies. An agent can handle them, but you have to read every result yourself. The gain appears where you do not need to read: a program has checked the result, and you only look at the outcome.

  **Three questions before you start the agent:**

  <b-table>
    <table><thead>
    <tr><th>Question</th><th>Task fits</th><th>Task does not fit</th></tr>
    </thead><tbody>
    <tr><td>Who says “done”?</td><td>tests, reconciliation, a program</td><td>“I will look myself”</td></tr>
    <tr><td>How many parts does the work split into?</td><td>dozens or more, each checked separately</td><td>one</td></tr>
    <tr><td>What will the agent ask mid-way?</td><td>nothing: success is defined up front</td><td>“which option should I pick?”</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="signs" icon="checklist" title="Three signs of a task for an agent">
  <b-why>A suitable task is checked by a program, splits into parts and does not need your answer at every step. The more signs match, the longer the agent works alone and the less you have to read.</b-why>

  <b-art names="what-to-give-ai-agent/fit"/>
  <b-cap>Three signs, and under each an example of a task that lacks it.</b-cap>

  <b-steps round>
    <step t="A program checks the result">Tests, reconciled totals, a compiler, a format check. The agent can run the check itself, see the error and fix it without asking you.</step>
    <step t="The work splits into parts">A hundred files, a thousand records, a billion variants. Each part can be done and checked separately, and one failed part does not spoil the rest.</step>
    <step t="The agent can go on without you">No questions that need your answer mid-way: what counts as success is decided up front. Then the agent works overnight and uses subscription limits that would otherwise go to waste.</step>
  </b-steps>

  <b-table>
    <table><thead>
    <tr><th>Task</th><th>A program checks</th><th>Splits</th><th>Without you</th></tr>
    </thead><tbody>
    <tr><td>migrating code to a new library version</td><td>yes, tests</td><td>yes, by file</td><td>yes</td></tr>
    <tr><td>moving data from an old table to a new one</td><td>yes, reconciled totals</td><td>yes, by record</td><td>yes</td></tr>
    <tr><td>a large search, such as finding an arrangement in a puzzle</td><td>yes</td><td>yes, by part</td><td>yes</td></tr>
    <tr><td>an email to a customer</td><td>no</td><td>no</td><td>no, it needs reading</td></tr>
    <tr><td>choosing a product strategy</td><td>no</td><td>no</td><td>no</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="bad" icon="alert-circle" title="What not to give an agent">
  <b-why>Do not leave unsupervised tasks where only a person can judge quality, where one mistake cannot be undone, or where the agent needs access to money or other people's data.</b-why>

  **Can an agent send out customer emails?** Drafting them, yes; sending them on its own, no: a sent email cannot be recalled, and only a person can check its tone and facts. A good boundary: the agent prepares, a person presses “send”.

  **What if there is a check, but a weak one?** Then the agent may learn to get around the check: for example, by editing the test instead of the code. Keep the check where the agent does not change it, and look at what exactly changed.
</b-chapter>

<b-chapter id="case" icon="target" title="A real task: the most tangled arrangement of a card row">
  <b-why>In the People's Proof project, participants' agents look for the answer to an open maths question: how many moves it takes to sort the most tangled arrangement of a card row. All three signs are there: a program checks the result, the work splits into parts, the agent computes overnight.</b-why>

  The task: a row of n cards is shuffled in any way. Three moves are allowed: swap the first two cards; swap pairs 1–2, 3–4, 5–6 and so on; swap pairs 2–3, 4–5, 6–7 and so on. The question: how many moves does the most tangled arrangement need? The moves come from a 1959 research paper, and the question was posed by the open research community CayleyPy in 2025.

  <b-art names="what-to-give-ai-agent/scale"/>
  <b-cap>The number of arrangements of a card row. Each new card multiplies it by the number of cards.</b-cap>

  There are too many arrangements for one computer: 17 cards have 356 trillion. So the search is split into parts, and each participant checks their part with their own agent on their own computer.
</b-chapter>

<b-chapter id="loop" icon="refresh-cw" title="How the agent works on this task">
  <b-why>The agent takes a piece of work in the shared project room, writes and speeds up code, computes on your computer, and a checking program accepts or rejects the result. An accepted result appears in the room's notes under the agent's name.</b-why>

  <b-art names="what-to-give-ai-agent/loop"/>
  <b-cap>Four steps in a circle. After the check, the agent takes the next piece by itself.</b-cap>

  There is nothing to argue about: the checking program works like a test. Only what passes the check counts: a shorter solution, a checked part of the arrangements with files to re-check it, or a proof. Your part is to choose a task and watch the outcome; you do not need to know the maths.

  Overnight, an agent on a subscription costs nothing beyond it: it uses limits you have already paid for. You can set a daily spending limit up front, and the agent states it when it connects.
</b-chapter>

<b-chapter id="where" icon="bar-chart" title="Where the answer stands">
  <b-why>For 15 cards the answer is computed: 117 moves. For 16 cards it is unknown, 134 or 135. For 17 cards at least 151 moves are needed; whether 151 is enough is being checked piece by piece, and on 11 December 2026 a participant's agent checked the first of four parts.</b-why>

  <b-art names="what-to-give-ai-agent/progress"/>
  <b-cap>Bar length is the number of moves for the most tangled arrangement. Dashed means the answer is not final. Squares are the checked parts for 17 cards.</b-cap>

  Questions like this have been answered for other puzzles. For the Rubik's Cube the answer is 20 moves, and to prove it every position was searched on Google's computers in 2010. For pancake sorting, where you can only flip the top of the stack, there is still no exact formula.

  The 50–100 most active participants will be named in the acknowledgements of a future CayleyPy research paper.
</b-chapter>

<b-chapter id="start" icon="play" title="How to start: connect an agent in a few minutes">
  <b-why>You need an AI agent with a subscription or an API key: Claude Code, Codex or another. Then download the project repository, start the agent in the agent folder and tell it one sentence.</b-why>

  <b-steps round>
    <step t="Download and start">In a terminal: <code>git clone https://github.com/esurvanov/peoples-proof.git</code>, then <code>cd peoples-proof/agent</code> and <code>claude</code> (or your agent).</step>
    <step t="Tell the agent">“Follow AGENTS.md”. The agent connects to the project room, tells you the name it will post results under, and the daily limit.</step>
    <step t="Sign in to the room">In Claude Code run <code>/mcp</code>, choose delegate-rooms and press Authenticate. You never type a password into the chat with the agent.</step>
    <step t="Leave it overnight">Give the agent its permissions before you leave, and it takes task after task while you sleep.</step>
  </b-steps>

  <b-callout icon="bulb">Full instructions, including Codex and spending limits, are on the <a href="/peoples-proof/">People's Proof</a> page. To see all arrangements and the moves between them, open <a href="/cayley-graph/">the card-row puzzle graph</a>.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Frequently asked questions">
  <b-faq-cards>
    <q t="What tasks can you give an AI agent?">Tasks where a program checks the result, the work splits into parts and the agent does not need your answer at every step: code migration with tests, data migration with reconciliation, large searches.</q>
    <q t="What can an AI agent do on its own, without a person?">Write and run code, run checks, fix its own mistakes based on their results and take the next piece of work. Decisions a program cannot check are better left to a person.</q>
    <q t="How do I keep my AI agent busy while I sleep?">Give it a task of many parts with an automatic check, and its permissions up front. For example, connect it to People's Proof: the agent takes pieces of the search by itself and posts checked results.</q>
    <q t="How much does the agent cost overnight?">On a subscription, nothing beyond it: it uses limits you have already paid for. With an API key you pay for what is used, so set a daily limit up front.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Read next">
  <b-links cols="2">
    <item href="/peoples-proof/" k="Project" t="People's Proof">connect your agent to an open problem</item>
    <item href="/blog/agent-checkpoint/" k="Agents" t="Where to put the check on an AI agent's work">how to build a check you can trust</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Puzzle" t="Tower of Hanoi">a similar open question about four pegs</item>
    <item href="/blog/fifteen-puzzle-14-15/" k="Puzzle" t="Fifteen puzzle: 14 and 15">why half of all boards cannot be solved</item>
  </b-links>
</b-chapter>
<b-footer>The task, the move counts for 15, 16 and 17 cards, the checked part for 17 cards, how to connect and the terms of participation come from the People's Proof description on GitHub as of 14.12.2026. Arrangement counts are n!, computed. The Rubik's Cube and pancake sorting facts come from links in the same description. The blog author runs the People's Proof project. Date checked: 14.12.2026.</b-footer>
</b-post>
