// Схемы поста «Ханойская башня: сколько ходов нужно». Решение и карта положений считаются, а не рисуются руками:
// ходы — по рекурсивному правилу, карта — все 3ⁿ положений с ходами между ними, кратчайший путь — обходом в ширину.
// Цвета: серый — кольца и положения, синий — ход и найденный путь, оранжевый — то, что неизвестно.
import { type Canvas, type Scene, A, M, W } from '@/lib/infographic'

type St = number[] // st[i] — стержень кольца i, i = 0 — самое большое кольцо

/** Ходы решения: перенести кольца с from на to через via; ход — [кольцо, откуда, куда] */
function solve(n: number, from = 0, to = 2, via = 1, first = 0): [number, number, number][] {
  if (n === 0) return []
  return [...solve(n - 1, from, via, to, first + 1), [first, from, to], ...solve(n - 1, via, to, from, first + 1)]
}
/** Нарисовать три стержня с кольцами; (x, y) — середина основания, w — ширина всей картинки */
function pegs(c: Canvas, st: St, x: number, y: number, w: number, o: { hot?: number; col?: string; h?: number } = {}) {
  const n = st.length, gap = w / 3, h = o.h ?? 52, dh = Math.min(10, (h - 8) / n)
  c.rect(x - w / 2, y, w, 3, { rx: 1.5, fill: M, fillOp: 0.5 })
  for (let p = 0; p < 3; p++) {
    const px = x - gap + p * gap
    c.rect(px - 1.5, y - h, 3, h, { rx: 1.5, fill: M, fillOp: 0.45 })
    const on = st.map((pp, i) => [pp, i]).filter(([pp]) => pp === p).map(([, i]) => i) // от большого к малому
    on.forEach((i, k) => {
      const rw = (gap - 8) * (0.35 + (0.65 * (n - i)) / n), col = i === o.hot ? (o.col ?? A) : M
      c.rect(px - rw / 2, y - (k + 1) * dh, rw, dh - 1.5, { rx: 3, fill: col, fillOp: i === o.hot ? 0.75 : 0.45, stroke: col, sw: 1 })
    })
  }
}

// ---------- карта положений ----------
const CORNER: [number, number][] = [[0, 0], [-1, 1.732], [1, 1.732]] // стержень A — верх, B — низ слева, C — низ справа
/** Координаты положения: самое большое кольцо выбирает угол, меньшие — свою копию треугольника, отражённую так, чтобы ходы были короткими */
function place(s: St, perm = [0, 1, 2]): [number, number] {
  if (!s.length) return [0, 0]
  const k = s.length - 1, p = s[0], [o1, o2] = [0, 1, 2].filter((q) => q !== p)
  const sw = [0, 1, 2]; sw[o1] = o2; sw[o2] = o1
  const [x, y] = place(s.slice(1), [0, 1, 2].map((q) => perm[sw[q]]))
  const cp = CORNER[perm[p]]
  return [x + 2 ** k * cp[0], y + 2 ** k * cp[1]]
}
function allStates(n: number): St[] {
  const out: St[] = [[]]
  for (let i = 0; i < n; i++) out.splice(0, out.length, ...out.flatMap((s) => [0, 1, 2].map((p) => [...s, p])))
  return out
}
function nextStates(s: St): St[] {
  const top = new Map<number, number>() // стержень → самое маленькое кольцо на нём
  s.forEach((p, i) => top.set(p, i))
  const out: St[] = []
  for (const [p, i] of top) for (let q = 0; q < 3; q++) if (q !== p && (!top.has(q) || top.get(q)! < i)) { const t = [...s]; t[i] = q; out.push(t) }
  return out
}
const K = (s: St) => s.join('')
function shortest(a: St, b: St): St[] {
  const prev = new Map<string, St | null>([[K(a), null]]), q = [a]
  while (q.length) { const s = q.shift()!; if (K(s) === K(b)) break; for (const t of nextStates(s)) if (!prev.has(K(t))) { prev.set(K(t), s); q.push(t) } }
  const path: St[] = []; for (let s: St | null = b; s; s = prev.get(K(s)) ?? null) path.unshift(s)
  return path
}

const scenes: Record<string, Scene> = {
  // Решение башни из трёх колец: 8 картинок, 7 ходов; выделено кольцо, которое только что перенесли
  solve3: {
    ru: 'Решение башни из трёх колец за 7 ходов: восемь положений подряд, от всех колец на левом стержне до всех колец на правом. Синим выделено кольцо, которое только что перенесли',
    en: 'Solving the three-ring tower in 7 moves: eight positions in a row, from all rings on the left peg to all rings on the right one. The ring that was just moved is shown in blue',
    viewBox: [0, 0, 640, 250],
    legend: false,
    draw: (c, l) => {
      let st: St = [0, 0, 0]
      const mv = solve(3)
      for (let k = 0; k <= mv.length; k++) {
        const col = k % 4, row = Math.floor(k / 4), x = 85 + col * 157, y = 95 + row * 115
        if (k > 0) { const [i, , to] = mv[k - 1]; st = [...st]; st[i] = to }
        pegs(c, st, x, y, 130, { hot: k > 0 ? mv[k - 1][0] : undefined })
        c.text(x, y + 22, k === 0 ? l('начало', 'start') : l(`ход ${k}`, `move ${k}`), k === 7 ? A : M, { size: 12, w: 800 })
      }
    },
  },
  // Почему 2ⁿ − 1: перенести n − 1 колец, переложить самое большое, перенести n − 1 колец обратно сверху
  why: {
    ru: 'Чтобы переложить самое большое кольцо, все остальные должны лежать на третьем стержне. Значит, решение башни из n колец — это перенести n − 1 колец, переложить самое большое и снова перенести n − 1 колец. Число ходов каждый раз удваивается и растёт на один: 1, 3, 7, 15, то есть 2ⁿ − 1',
    en: 'To move the largest ring, all the other rings must sit on the third peg. So solving an n-ring tower means moving n − 1 rings, moving the largest one, and moving n − 1 rings again. The count doubles and adds one each time: 1, 3, 7, 15, that is 2ⁿ − 1',
    viewBox: [0, 0, 640, 170],
    legend: false,
    draw: (c, l) => {
      const S: [St, string, string, number | undefined][] = [
        [[0, 0, 0, 0], l('n колец на левом', 'n rings on the left'), '', undefined],
        [[0, 1, 1, 1], l('n − 1 колец на средний', 'n − 1 rings to the middle'), l('ходов: T(n − 1)', 'moves: T(n − 1)'), undefined],
        [[2, 1, 1, 1], l('самое большое — направо', 'largest ring to the right'), l('ходов: 1', 'moves: 1'), 0],
        [[2, 2, 2, 2], l('n − 1 колец сверху', 'n − 1 rings on top'), l('ходов: T(n − 1)', 'moves: T(n − 1)'), undefined],
      ]
      S.forEach(([st, t, m, hot], k) => {
        const x = 82 + k * 159
        pegs(c, st, x, 100, 130, { hot, col: A })
        c.text(x, 124, t, M, { size: 11.5, w: 800 })
        if (m) c.text(x, 144, m, A, { size: 12, w: 800 })
        if (k) c.arrow(x - 92, 70, x - 68, 70, A, { w: 2 })
      })
    },
  },
  // Шаг 1 вывода: одно кольцо — один ход
  fBase: {
    ru: 'Шаг 1: башня из одного кольца переносится одним ходом, T(1) = 1',
    en: 'Step 1: a one-ring tower takes one move, T(1) = 1',
    viewBox: [0, 44, 640, 106],
    legend: false,
    draw: (c, l) => {
      pegs(c, [0], 200, 125, 150, { h: 50 })
      c.arrow(292, 105, 348, 105, A, { w: 2 })
      pegs(c, [2], 440, 125, 150, { hot: 0, col: A, h: 50 })
      c.text(320, 96, l('1 ход', '1 move'), A, { size: 12, w: 800 })
    },
  },
  // Шаг 3 вывода: прибавить 1 к обеим частям — T(n) + 1 удваивается
  fDouble: {
    ru: 'Шаг 3: если к обеим частям прибавить 1, получится T(n) + 1 = 2·(T(n − 1) + 1). Число T(n) + 1 удваивается с каждым кольцом: 2, 4, 8, 16, 32',
    en: 'Step 3: adding 1 to both sides gives T(n) + 1 = 2·(T(n − 1) + 1). The number T(n) + 1 doubles with every ring: 2, 4, 8, 16, 32',
    viewBox: [0, 44, 640, 206],
    legend: false,
    draw: (c, l) => {
      const base = 200, H = 130
      for (let n = 1; n <= 5; n++) {
        const t = 2 ** n - 1, x = 90 + (n - 1) * 100, h = ((t + 1) / 32) * H, one = H / 32
        c.rect(x, base - h, 44, h - one, { rx: 3, fill: A, fillOp: 0.55, stroke: A, sw: 1 })
        c.rect(x, base - one, 44, one, { rx: 1, fill: W, fillOp: 0.8 })
        c.text(x + 22, base - h - 8, String(t + 1), A, { size: 13, w: 800 })
        c.text(x + 22, base + 18, l(`n = ${n}`, `n = ${n}`), M, { size: 12, w: 700 })
        if (n < 5) c.text(x + 72, base - h / 2 - 10, '×2', A, { size: 13, w: 800 })
      }
      c.rect(90, 228, 12, 10, { rx: 2, fill: A, fillOp: 0.55 }); c.text(108, 237, l('T(n) — ходов', 'T(n): moves'), M, { size: 11.5, w: 700, anchor: 'start' })
      c.rect(250, 228, 12, 10, { rx: 2, fill: W, fillOp: 0.8 }); c.text(268, 237, l('+1', '+1'), M, { size: 11.5, w: 700, anchor: 'start' })
    },
  },
  // Шаг 4 вывода: T(n) + 1 = 2ⁿ, значит T(n) = 2ⁿ − 1
  fClose: {
    ru: 'Шаг 4: начиная с 2 и удваивая, получаем степени двойки, T(n) + 1 = 2ⁿ, значит T(n) = 2ⁿ − 1: 1, 3, 7, 15, 31, 63',
    en: 'Step 4: starting at 2 and doubling gives powers of two, T(n) + 1 = 2ⁿ, so T(n) = 2ⁿ − 1: 1, 3, 7, 15, 31, 63',
    viewBox: [0, 48, 640, 142],
    legend: false,
    draw: (c, l) => {
      const rows: [string, (n: number) => string, string][] = [[l('колец n', 'rings n'), (n) => String(n), M], ['2ⁿ', (n) => String(2 ** n), M], [l('ходов 2ⁿ − 1', 'moves 2ⁿ − 1'), (n) => String(2 ** n - 1), A]]
      rows.forEach(([lab, f, col], r) => {
        const y = 78 + r * 38
        c.text(150, y, lab, col, { size: 13, w: 800, anchor: 'end' })
        for (let n = 1; n <= 6; n++) {
          const x = 200 + (n - 1) * 72
          if (r === 2) c.rect(x - 26, y - 19, 52, 28, { rx: 6, fill: A, fillOp: 0.12, stroke: A, sw: 1 })
          c.text(x, y, f(n), col, { size: 15, w: 800 })
        }
      })
    },
  },
  // Шаг 5: меньше нельзя — до первого и после последнего хода большого кольца
  fLower: {
    ru: 'Шаг 5: меньше 2ⁿ − 1 нельзя. Самое большое кольцо ходит хотя бы раз. До его первого хода остальные n − 1 колец должны уйти на третий стержень, это не меньше T(n − 1) ходов; после его последнего хода они должны вернуться на него, ещё не меньше T(n − 1)',
    en: 'Step 5: fewer than 2ⁿ − 1 is impossible. The largest ring moves at least once. Before its first move the other n − 1 rings must go to the third peg, at least T(n − 1) moves; after its last move they must come back onto it, at least T(n − 1) more',
    viewBox: [0, 50, 640, 120],
    legend: false,
    draw: (c, l) => {
      const y = 78
      c.rect(60, y, 230, 30, { rx: 6, fill: A, fillOp: 0.45, stroke: A, sw: 1 })
      c.rect(298, y, 44, 30, { rx: 6, fill: W, fillOp: 0.7, stroke: W, sw: 1 })
      c.rect(350, y, 230, 30, { rx: 6, fill: A, fillOp: 0.45, stroke: A, sw: 1 })
      c.text(175, y + 20, '≥ T(n − 1)', '#fff', { size: 13, w: 800 })
      c.text(320, y + 20, '≥ 1', '#fff', { size: 13, w: 800 })
      c.text(465, y + 20, '≥ T(n − 1)', '#fff', { size: 13, w: 800 })
      c.text(175, y + 54, l('освободить большое кольцо', 'free the largest ring'), M, { size: 12, w: 700 })
      c.text(320, y + 54, l('большое', 'largest'), W, { size: 12, w: 700 })
      c.text(465, y + 54, l('собрать башню на нём', 'rebuild the tower on it'), M, { size: 12, w: 700 })
      c.arrow(60, y + 76, 580, y + 76, M, { w: 1.4 })
      c.text(580, y + 66, l('ходы', 'moves'), M, { size: 11.5, w: 700, anchor: 'end' })
    },
  },
  // Рекурсия как вложенные рамки: hanoi(3) = [hanoi(2)] + ход большого + [hanoi(2)], и так до одного кольца; клетки — 7 ходов по порядку
  nest: {
    ru: 'Решение башни из трёх колец как вложенные рамки. Большая рамка — вся задача: убрать два верхних кольца на запасной стержень, переложить самое большое на цель, вернуть два кольца сверху. Каждая из двух малых рамок — та же задача для двух колец, внутри неё — ещё меньшие рамки для одного кольца. Внизу семь ходов по порядку',
    en: 'The solution of a three-ring tower as nested frames. The big frame is the whole task: move the two top rings to the spare peg, move the largest to the goal, bring the two rings back on top. Each of the two small frames is the same task for two rings, with even smaller frames for one ring inside. At the bottom, the seven moves in order',
    viewBox: [0, 0, 640, 218],
    legend: false,
    draw: (c, l) => {
      const LEAF = 70, PAD = 6, BASE = 146
      const width = (n: number): number => (n === 1 ? LEAF + 2 * PAD : 2 * width(n - 1) + LEAF + 2 * PAD)
      const moves = solve(3), states: St[] = []
      let st: St = [0, 0, 0]
      for (const [ring, , to] of moves) { st = st.slice(); st[ring] = to; states.push(st) }
      const P = ['A', 'B', 'C']
      let leaf = 0
      // рамка задачи n колец from→to: вложенная рамка ниже и уже на один шаг; у рамки одного кольца подписи нет — это один ход
      const frame = (n: number, x: number, from: number, to: number, via: number): number => {
        const w = width(n), d = 3 - n, y = 6 + d * 24, b = 180 - d * 5
        c.rect(x, y, w, b - y, { rx: 8, fill: A, fillOp: 0.04 + d * 0.04, stroke: A, sw: 1.1, op: 0.9 })
        if (n > 1) c.text(x + w / 2, y + 16, l(`${n} кольца: ${P[from]} → ${P[to]}`, `${n} rings: ${P[from]} → ${P[to]}`), A, { size: 12, w: 800 })
        let cx = x + PAD
        const cell = () => {
          const k = leaf++, mx = cx + LEAF / 2, [ring, f, t] = moves[k], big = ring === 0
          pegs(c, states[k], mx, BASE, LEAF - 8, { hot: ring, col: big ? W : A, h: 46 })
          c.text(mx, BASE + 20, `${k + 1}. ${P[f]}→${P[t]}`, big ? W : A, { size: 11, w: 800 })
          cx += LEAF
        }
        if (n === 1) { cell(); return x + w }
        cx = frame(n - 1, cx, from, via, to)
        cell()
        cx = frame(n - 1, cx, via, to, from)
        return x + w
      }
      const X = (640 - width(3)) / 2, w2 = width(2)
      frame(3, X, 0, 2, 1)
      c.text(X + PAD + w2 / 2, 204, l('1. убрать 2 кольца на запасной', '1. move 2 rings to the spare'), M, { size: 12, w: 800 })
      c.text(X + PAD + w2 + LEAF / 2, 204, l('2. большое', '2. largest'), W, { size: 12, w: 800 })
      c.text(X + PAD + w2 + LEAF + w2 / 2, 204, l('3. вернуть 2 кольца сверху', '3. bring 2 rings back'), M, { size: 12, w: 800 })
    },
  },
  // Двоичный счёт: номер хода в двоичной записи; сколько нулей в конце — такое кольцо и ходит (0 нулей — самое маленькое)
  binary: {
    ru: 'Какое кольцо двигать, подсказывает номер хода в двоичной записи. Ходы 1, 3, 5, 7 заканчиваются на 1 — ходит самое маленькое кольцо. Ходы 2 и 6 заканчиваются на один ноль — ходит среднее. Ход 4 заканчивается на два нуля — ходит самое большое',
    en: 'The move number written in binary tells which ring to move. Moves 1, 3, 5, 7 end in 1: the smallest ring moves. Moves 2 and 6 end in one zero: the middle ring moves. Move 4 ends in two zeros: the largest ring moves',
    viewBox: [0, 0, 640, 236],
    legend: false,
    draw: (c, l) => {
      c.rect(130, 8, 380, 32, { rx: 10, fill: A, fillOp: 0.1, stroke: A, sw: 1.4 })
      c.text(320, 29, l('нулей в конце номера хода → какое кольцо ходит', 'zeros at the end of the move number → which ring moves'), A, { size: 13.5, w: 800 })
      c.text(70, 78, l('ход', 'move'), M, { size: 12, w: 800, anchor: 'end' })
      c.text(70, 122, l('двоичный', 'binary'), M, { size: 12, w: 800, anchor: 'end' })
      c.text(70, 186, l('кольцо', 'ring'), M, { size: 12, w: 800, anchor: 'end' })
      for (let k = 1; k <= 7; k++) {
        const x = 110 + (k - 1) * 76, bits = k.toString(2).padStart(3, '0'), z = bits.length - bits.lastIndexOf('1') - 1
        c.text(x, 78, String(k), M, { size: 16, w: 800 })
        bits.split('').forEach((b, q) => {
          const tail = q >= 3 - z, col = tail ? W : q === 2 - z ? A : M
          c.text(x - 16 + q * 16, 122, b, col, { size: 17, w: 800, op: tail || q === 2 - z ? 1 : 0.5 })
        })
        const rw = [22, 40, 58][z], col = z === 2 ? W : A
        c.rect(x - rw / 2, 172, rw, 14, { rx: 4, fill: col, fillOp: 0.7, stroke: col, sw: 1 })
        c.text(x, 210, l(['малое', 'среднее', 'большое'][z], ['small', 'middle', 'large'][z]), col, { size: 11.5, w: 800 })
      }
      c.text(320, 232, l('оранжевым — нули в конце; синим — последняя единица', 'orange: trailing zeros; blue: the last 1'), M, { size: 11, w: 700 })
    },
  },
  // Легенда: 2⁶⁴ − 1 ходов по ходу в секунду — 585 млрд лет, примерно в 42 раза больше возраста Вселенной
  legend64: {
    ru: 'Сколько длится перенос башни из 64 колец по ходу в секунду: около 585 миллиардов лет. Возраст Вселенной — около 13,8 миллиарда лет, примерно в 42 раза меньше',
    en: 'How long moving a 64-ring tower takes at one move per second: about 585 billion years. The age of the universe is about 13.8 billion years, roughly 42 times less',
    viewBox: [0, 0, 640, 170],
    legend: false,
    draw: (c, l) => {
      const X = 40, Wd = 440
      c.text(X, 30, l('возраст Вселенной', 'age of the universe'), M, { size: 13, w: 800, anchor: 'start' })
      c.rect(X, 40, (13.8 / 585) * Wd, 24, { rx: 4, fill: M, fillOp: 0.6, stroke: M, sw: 1 })
      c.text(X + (13.8 / 585) * Wd + 10, 58, l('13,8 млрд лет', '13.8 billion years'), M, { size: 13, w: 800, anchor: 'start' })
      c.text(X, 100, l('64 кольца, ход в секунду, без ошибок', '64 rings, one move per second, no mistakes'), W, { size: 13, w: 800, anchor: 'start' })
      c.rect(X, 110, Wd, 24, { rx: 4, fill: W, fillOp: 0.55, stroke: W, sw: 1 })
      c.text(X + Wd + 10, 128, l('≈ 585 млрд лет', '≈ 585 bn years'), W, { size: 13, w: 800, anchor: 'start' })
      c.text(X + Wd / 2, 160, l('в 42 раза дольше', '42 times longer'), W, { size: 13, w: 800 })
    },
  },
  // Ответ: наименьшее число ходов для 3–8 колец в одном масштабе, 10 и 64 кольца — полосы за краем
  answer: {
    ru: 'Наименьшее число ходов для башни: 3 кольца — 7, 4 — 15, 5 — 31, 6 — 63, 7 — 127, 8 — 255. Каждое новое кольцо удваивает число ходов. 10 колец — 1023 хода, 64 кольца — 18 446 744 073 709 551 615 ходов; эти полосы не помещаются в масштаб',
    en: 'The minimum number of moves for a tower: 3 rings, 7; 4, 15; 5, 31; 6, 63; 7, 127; 8, 255. Each new ring doubles the number of moves. 10 rings take 1,023 moves, 64 rings take 18,446,744,073,709,551,615; these bars do not fit the scale',
    viewBox: [0, 0, 640, 330],
    legend: false,
    draw: (c, l) => {
      const X0 = 96, W0 = 380, R = 30
      const rows: [number, string, string][] = [[3, '7', '7'], [4, '15', '15'], [5, '31', '31'], [6, '63', '63'], [7, '127', '127'], [8, '255', '255'], [10, '1 023', '1,023'], [64, '18 446 744 073 709 551 615', '18,446,744,073,709,551,615']]
      const word = (n: number) => l(n === 3 || n === 4 ? `${n} кольца` : `${n} колец`, `${n} rings`)
      rows.forEach(([n, r, e], k) => {
        const y = 22 + k * R + (k >= 6 ? 14 : 0), far = n > 8, col = n === 64 ? W : A
        const w = far ? W0 : Math.max(3, ((2 ** n - 1) / 255) * W0)
        c.text(X0 - 12, y + 15, word(n), M, { size: 12.5, w: 800, anchor: 'end' })
        if (!far) c.rect(X0, y + 2, w, 18, { rx: 4, fill: col, fillOp: 0.5, stroke: col, sw: 1 })
        else {
          // Разрыв полосы: длинная часть, щель с двумя косыми чертами, короткий хвост — полоса не помещается в масштаб
          const g = X0 + W0 - 34
          c.rect(X0, y + 2, g - X0, 18, { rx: 4, fill: col, fillOp: 0.5, stroke: col, sw: 1 })
          c.rect(g + 12, y + 2, 22, 18, { rx: 4, fill: col, fillOp: 0.5, stroke: col, sw: 1 })
          c.raw(`<path d="M${g + 1} ${y + 24}l6 -26M${g + 7} ${y + 24}l6 -26" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/>`)
        }
        if (n === 64) c.text(X0 + 8, y + 42, l(r, e) + l(' ходов', ' moves'), W, { size: 13, w: 800, anchor: 'start' })
        else c.text(X0 + w + (far ? 18 : 8), y + 16, l(r, e), col, { size: 13, w: 800, anchor: 'start' })
      })
      c.line([[X0, 196], [X0 + W0 + 40, 196]], M, { w: 1, dash: '4 4', op: 0.5 })
    },
  },
  // Карта всех 27 положений башни из трёх колец: точка — положение, линия — ход; синим — решение из угла в угол
  graph: {
    ru: 'Все 27 положений башни из трёх колец: точка — положение, линия — ход. Карта похожа на треугольник Серпинского. В углах — положения, где все кольца на одном стержне. Синим выделено решение: 7 ходов по стороне треугольника, от всех колец слева до всех колец справа',
    en: 'All 27 positions of the three-ring tower: a dot is a position, a line is a move. The map looks like a Sierpiński triangle. The corners are the positions with all rings on one peg. The solution is highlighted in blue: 7 moves along one side, from all rings on the left peg to all rings on the right',
    viewBox: [0, 0, 640, 470],
    legend: false,
    draw: (c, l) => {
      const n = 3, U = 24, ox = 320, oy = 95
      const P = (s: St): [number, number] => { const [x, y] = place(s); return [ox + x * U, oy + y * U] }
      const all = allStates(n), path = shortest([0, 0, 0], [2, 2, 2]), onPath = new Set(path.map(K))
      for (const s of all) for (const t of nextStates(s)) if (K(s) < K(t)) {
        const hot = onPath.has(K(s)) && onPath.has(K(t)) && Math.abs(path.findIndex((p) => K(p) === K(s)) - path.findIndex((p) => K(p) === K(t))) === 1
        c.line([P(s), P(t)], hot ? A : M, { w: hot ? 4 : 1.6, op: hot ? 1 : 0.55 })
      }
      for (const s of all) c.dot(...P(s), onPath.has(K(s)) ? 6.5 : 5, onPath.has(K(s)) ? A : M)
      // Углы: мини-башни
      const corner = (s: St, x: number, y: number, t: string) => { pegs(c, s, x, y, 96, { h: 38 }); c.text(x, y + 20, t, M, { size: 12, w: 800 }) }
      corner([0, 0, 0], 320, 56, l('все слева', 'all on the left'))
      corner([1, 1, 1], 72, 330, l('все посередине', 'all in the middle'))
      corner([2, 2, 2], 568, 330, l('все справа', 'all on the right'))
      c.text(320, 452, l('27 положений · 39 ходов-линий · решение — 7 ходов', '27 positions · 39 move lines · solution: 7 moves'), A, { size: 13, w: 800 })
    },
  },
  // Три стержня — ответ известен; четыре — наименьшее число ходов доказано в 2014 году, самый дальний путь между любыми положениями неизвестен
  pegs4: {
    ru: 'С тремя стержнями известно всё: решение за 2ⁿ − 1 ходов, и это же самый длинный из кратчайших путей между любыми двумя положениями. С четырьмя стержнями наименьшее число ходов для переноса всей башни доказали только в 2014 году, а самый длинный из кратчайших путей между любыми двумя положениями до сих пор неизвестен',
    en: 'With three pegs everything is known: the solution takes 2ⁿ − 1 moves, and this is also the longest shortest path between any two positions. With four pegs the minimum for moving the whole tower was proven only in 2014, and the longest shortest path between any two positions is still unknown',
    viewBox: [0, 0, 640, 250],
    legend: false,
    draw: (c, l) => {
      pegs(c, [0, 0, 0, 0], 160, 95, 170)
      c.text(160, 26, l('3 стержня', '3 pegs'), A, { size: 15, w: 800 })
      c.badge(66, 140, A, '', { mark: 'check', r: 10 }); c.text(84, 145, l('решение: 2ⁿ − 1', 'solution: 2ⁿ − 1'), M, { size: 13, w: 700, anchor: 'start' })
      c.badge(66, 172, A, '', { mark: 'check', r: 10 }); c.text(84, 177, l('самый дальний путь: 2ⁿ − 1', 'farthest path: 2ⁿ − 1'), M, { size: 13, w: 700, anchor: 'start' })
      // Четыре стержня рисуются вручную: функция pegs знает только три
      const x0 = 480, gap = 46
      c.rect(x0 - 100, 95, 200, 3, { rx: 1.5, fill: M, fillOp: 0.5 })
      for (let p = 0; p < 4; p++) c.rect(x0 - 1.5 * gap + p * gap - 1.5, 43, 3, 52, { rx: 1.5, fill: M, fillOp: 0.45 })
      for (let i = 0; i < 4; i++) { const rw = 40 - i * 7; c.rect(x0 - 1.5 * gap - rw / 2, 95 - (i + 1) * 10, rw, 8.5, { rx: 3, fill: M, fillOp: 0.45, stroke: M, sw: 1 }) }
      c.text(480, 26, l('4 стержня', '4 pegs'), W, { size: 15, w: 800 })
      c.badge(386, 140, A, '', { mark: 'check', r: 10 }); c.text(404, 145, l('решение: доказано в 2014', 'solution: proven in 2014'), M, { size: 13, w: 700, anchor: 'start' })
      c.badge(386, 172, W, '?', { r: 10 }); c.text(404, 177, l('самый дальний путь: неизвестен', 'farthest path: unknown'), W, { size: 13, w: 800, anchor: 'start' })
      c.text(320, 232, l('такой же вопрос открыт для ряда карт в People’s Proof', 'the same question is open for the card row in People’s Proof'), A, { size: 13, w: 800 })
    },
  },
}
export default scenes
