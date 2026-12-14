// Концептуальные схемы терминов о графах и рекурсии: общий смысл понятия на маленьком примере, без привязки к одной головоломке.
// Цвета: синий — то, что делает понятие (вызов, ход, путь), оранжевый — главное, ради чего схема (простой случай, самая дальняя пара), серый — фон.
import type { Scene } from './infographic'
import { A, M, W } from './infographic'

const recursion: Scene = {
  ru: 'Рекурсия на примере 4! — произведения чисел от 1 до 4. Задача 4! сводится к той же задаче 3!, та — к 2!, та — к 1!. Ответ 1! = 1 известен сразу, это простой случай. Дальше ответы возвращаются наверх: 1, 2, 6, 24',
  en: 'Recursion on the example of 4!, the product of the numbers 1 to 4. The task 4! reduces to the same task 3!, that one to 2!, that one to 1!. The answer 1! = 1 is known at once: the simple case. Then the answers come back up: 1, 2, 6, 24',
  viewBox: [0, 0, 640, 300],
  legend: false,
  draw: (c, l) => {
    const rows: [string, string][] = [['4! = 4 · 3!', '24'], ['3! = 3 · 2!', '6'], ['2! = 2 · 1!', '2'], ['1! = 1', '1']]
    c.text(150, 22, l('вызов той же задачи, но меньше', 'call the same task, smaller'), A, { size: 12.5, w: 800 })
    c.text(500, 22, l('ответ возвращается наверх', 'the answer goes back up'), W, { size: 12.5, w: 800 })
    rows.forEach(([t, v], i) => {
      const x = 60 + i * 34, y = 44 + i * 62, w = 260 - i * 34, last = i === rows.length - 1, col = last ? W : A
      c.rect(x, y, w, 44, { rx: 10, fill: col, fillOp: last ? 0.22 : 0.1, stroke: col, sw: 1.4 })
      c.text(x + w / 2, y + 28, t, col, { size: 16, w: 800 })
      if (!last) c.arrow(x + 40, y + 46, x + 40 + 34, y + 60, A, { w: 2 })
      c.rect(470, y + 4, 60, 36, { rx: 8, fill: W, fillOp: 0.15, stroke: W, sw: 1.2 })
      c.text(500, y + 28, v, W, { size: 17, w: 800 })
      if (i) c.arrow(500, y + 2, 500, y - 20, W, { w: 2 })
    })
    c.text(320, 290, l('простой случай: ответ без нового вызова — на нём вызовы заканчиваются', 'simple case: an answer with no new call, where the calls stop'), W, { size: 12, w: 700 })
  },
}

// Треугольник Серпинского: каждый шаг заменяет каждый треугольник тремя вдвое меньшими по углам
const sierpinski: Scene = {
  ru: 'Треугольник Серпинского по шагам: на каждом шаге из каждого треугольника вырезают середину, и остаются три треугольника вдвое меньше по углам. Шаги 0, 1, 2 и 3: 1, 3, 9 и 27 треугольников',
  en: 'The Sierpiński triangle step by step: at every step the middle of every triangle is cut out, leaving three half-size triangles in the corners. Steps 0, 1, 2 and 3: 1, 3, 9 and 27 triangles',
  viewBox: [0, 0, 640, 210],
  legend: false,
  draw: (c, l) => {
    const tri = (x: number, y: number, s: number, d: number): void => {
      if (d === 0) { c.raw(`<polygon points="${x},${y} ${x + s / 2},${y - s * 0.866} ${x + s},${y}" fill="${A}" fill-opacity="0.55" stroke="${A}" stroke-width="1"/>`); return }
      tri(x, y, s / 2, d - 1); tri(x + s / 2, y, s / 2, d - 1); tri(x + s / 4, y - s * 0.433, s / 2, d - 1)
    }
    for (let d = 0; d <= 3; d++) {
      const x = 20 + d * 156, s = 128
      tri(x, 150, s, d)
      c.text(x + s / 2, 176, l(`шаг ${d}`, `step ${d}`), M, { size: 13, w: 800 })
      c.text(x + s / 2, 198, l(`${3 ** d} ${d === 0 ? 'треугольник' : d === 1 ? 'треугольника' : 'треугольников'}`, `${3 ** d} triangle${d ? 's' : ''}`), A, { size: 12.5, w: 800 })
      if (d < 3) c.arrow(x + s + 4, 100, x + 152, 100, M, { w: 1.6 })
    }
  },
}

// Граф состояний: две лампы, у каждой два положения — 4 положения; ход переключает одну лампу
const stateGraph: Scene = {
  ru: 'Граф состояний на примере двух ламп. Положений четыре: обе выключены, горит левая, горит правая, горят обе. Каждое положение — точка, каждый ход — линия. Ход переключает одну лампу, поэтому линии соединяют положения, которые отличаются одной лампой',
  en: 'A state graph on the example of two lamps. There are four positions: both off, the left on, the right on, both on. Each position is a dot, each move is a line. A move switches one lamp, so lines join positions that differ in one lamp',
  viewBox: [0, 0, 640, 270],
  legend: false,
  draw: (c, l) => {
    const P: [number, number, [boolean, boolean]][] = [[200, 60, [false, false]], [440, 60, [true, false]], [200, 200, [false, true]], [440, 200, [true, true]]]
    const E: [number, number, string][] = [[0, 1, l('левая', 'left')], [0, 2, l('правая', 'right')], [1, 3, l('правая', 'right')], [2, 3, l('левая', 'left')]]
    E.forEach(([a, b, t]) => {
      const [x1, y1] = P[a], [x2, y2] = P[b]
      c.line([[x1, y1], [x2, y2]], A, { w: 2.4 })
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
      c.text(mx + (x1 === x2 ? -44 : 0), my + (y1 === y2 ? -10 : 5), l(`ход: ${t}`, `move: ${t}`), A, { size: 12, w: 800, halo: true })
    })
    P.forEach(([x, y, [a, b]]) => {
      c.rect(x - 44, y - 24, 88, 48, { rx: 12, fill: '#1a1a1a', stroke: M, sw: 1.4 })
      c.dot(x - 18, y, 11, a ? W : M, { op: a ? 1 : 0.35 })
      c.dot(x + 18, y, 11, b ? W : M, { op: b ? 1 : 0.35 })
    })
    c.text(320, 258, l('точка — положение (две лампы)   ·   линия — ход', 'dot: a position (two lamps)   ·   line: a move'), M, { size: 12.5, w: 700 })
  },
}

// Диаметр: граф из 11 положений с развилками, циклами и тупиком. Расстояния считаются обходом в ширину прямо здесь,
// поэтому числа у точек, дальняя пара и диаметр на схеме всегда сходятся с самим графом
const DG_P: [number, number][] = [[50, 130], [140, 70], [140, 190], [240, 130], [330, 70], [330, 190], [420, 130], [510, 70], [510, 190], [590, 130], [240, 235]]
const DG_E: [number, number][] = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5], [1, 4], [4, 6], [5, 6], [6, 7], [6, 8], [7, 8], [7, 9], [8, 9], [5, 10], [2, 10]]
const bfs = (from: number): { d: number[]; prev: number[] } => {
  const d = DG_P.map(() => -1), prev = DG_P.map(() => -1), q = [from]
  d[from] = 0
  while (q.length) {
    const u = q.shift() as number
    DG_E.forEach(([x, y]) => [[x, y], [y, x]].forEach(([s, t]) => { if (s === u && d[t] < 0) { d[t] = d[u] + 1; prev[t] = u; q.push(t) } }))
  }
  return { d, prev }
}
const diameter: Scene = {
  ru: 'Диаметр графа на примере карты из 11 положений с развилками, кругами и тупиком. Число у точки — сколько ходов до неё от левой оранжевой точки по кратчайшему пути. Самая дальняя пара — две оранжевые точки: даже самый короткий путь между ними 5 ходов. Это и есть диаметр: 5 ходов хватит, чтобы из любого положения попасть в любое',
  en: 'Graph diameter on the example of a map of 11 positions with forks, loops and a dead end. The number at a dot is how many moves it takes to reach it from the left orange dot by the shortest path. The farthest pair is the two orange dots: even the shortest path between them is 5 moves. That is the diameter: 5 moves are enough to get from any position to any other',
  viewBox: [0, 0, 640, 326],
  legend: false,
  draw: (c, l) => {
    let a = 0, b = 0, best = -1
    DG_P.forEach((_, i) => bfs(i).d.forEach((v, j) => { if (v > best) { best = v; a = i; b = j } }))
    const { d, prev } = bfs(a), path: number[] = [b]
    while (path[path.length - 1] !== a) path.push(prev[path[path.length - 1]])
    const onPath = (x: number, y: number): boolean => path.some((v, k) => k > 0 && ((path[k - 1] === x && v === y) || (path[k - 1] === y && v === x)))
    c.text(320, 22, l('число у точки — ходов от левой оранжевой точки по кратчайшему пути', 'number at a dot: moves from the left orange dot by the shortest path'), M, { size: 12.5, w: 700 })
    DG_E.forEach(([x, y]) => c.line([DG_P[x], DG_P[y]], onPath(x, y) ? A : M, onPath(x, y) ? { w: 3.4 } : { w: 1.6, op: 0.6 }))
    DG_P.forEach(([x, y], i) => {
      const end = i === a || i === b
      c.dot(x, y, end ? 10 : 7, end ? W : path.includes(i) ? A : M)
      c.text(x, y >= 190 ? y + 26 : y - 16, String(d[i]), end ? W : path.includes(i) ? A : M, { size: 14, w: 800 })
    })
    c.text(320, 288, l(`самая дальняя пара — ${best} ходов даже по кратчайшему пути`, `the farthest pair: ${best} moves even by the shortest path`), M, { size: 13, w: 700 })
    c.text(320, 312, l(`диаметр — ${best} ходов`, `diameter: ${best} moves`), W, { size: 16, w: 800 })
  },
}

// Двоичная запись 1101 по строкам: цена места, цифра, цифра × цена, сумма. Каждая строка подписана слева,
// чтобы читалась сама по себе; единицы оранжевые, ноль серый
const binary: Scene = {
  ru: 'Как читать двоичную запись 1101. У каждого места своя цена: справа 1, дальше каждое место вдвое дороже — 2, 4, 8. Цифру умножают на цену её места: 1 × 8 = 8, 1 × 4 = 4, 0 × 2 = 0, 1 × 1 = 1. Сумма 8 + 4 + 0 + 1 = 13: запись 1101 означает число 13',
  en: 'How to read the binary number 1101. Each place has its own value: 1 on the right, and each place to the left is worth twice as much, 2, 4, 8. Each digit is multiplied by the value of its place: 1 × 8 = 8, 1 × 4 = 4, 0 × 2 = 0, 1 × 1 = 1. The sum 8 + 4 + 0 + 1 = 13: the record 1101 means the number 13',
  viewBox: [0, 0, 640, 262],
  legend: false,
  draw: (c, l) => {
    const bits = [1, 1, 0, 1], val = [8, 4, 2, 1], X = (i: number): number => 250 + i * 100
    const row = (y: number, t: string, col = M): void => { c.text(20, y, t, col, { size: 13, w: 700, anchor: 'start' }) }
    row(34, l('цена места', 'place value'))
    row(92, l('цифра', 'digit'))
    row(160, l('цифра × цена', 'digit × value'))
    row(232, l('число', 'number'), W)
    c.text(X(1.5), 58, l('← каждое место вдвое дороже правого', '← each place is worth twice the one to its right'), M, { size: 11.5, w: 600 })
    bits.forEach((b, i) => {
      const x = X(i), col = b ? W : M
      c.text(x, 34, String(val[i]), M, { size: 17, w: 800 })
      c.rect(x - 32, 66, 64, 52, { rx: 10, fill: col, fillOp: b ? 0.2 : 0.06, stroke: col, sw: 1.4 })
      c.text(x, 102, String(b), col, { size: 28, w: 800 })
      c.text(x, 160, `${b} × ${val[i]} = ${b * val[i]}`, col, { size: 15, w: 800 })
    })
    c.line([[X(0) - 40, 190], [X(3) + 40, 190]], M, { w: 1.2, op: 0.5 })
    c.text(X(1.5), 232, l('8 + 4 + 0 + 1 = 13', '8 + 4 + 0 + 1 = 13'), W, { size: 20, w: 800 })
  },
}

// Полный перебор на трёх картах: все 6 раскладов, у каждого число ходов до 1 2 3 (посчитано обходом в ширину
// для трёх ходов ряда карт), максимум — оранжевым. Части — по первой карте
const exhaustive: Scene = {
  ru: 'Полный перебор на ряде из трёх карт. Раскладов всего шесть, и каждый проверен: под раскладом число ходов, которое нужно, чтобы собрать ряд 1, 2, 3. Перебор разделён на три части по первой карте. Самый запутанный расклад — 3, 2, 1: ему нужно 3 хода, это и есть ответ',
  en: 'An exhaustive search on a row of three cards. There are only six arrangements, and each is checked: under each is the number of moves needed to sort it into 1, 2, 3. The search is split into three parts by the first card. The most tangled arrangement is 3, 2, 1: it needs 3 moves, and that is the answer',
  viewBox: [0, 0, 640, 250],
  legend: false,
  draw: (c, l) => {
    const rows: [number[], number][] = [[[1, 2, 3], 0], [[1, 3, 2], 1], [[2, 1, 3], 1], [[2, 3, 1], 2], [[3, 1, 2], 2], [[3, 2, 1], 3]]
    c.text(320, 22, l('все расклады подряд, у каждого — ходов до 1 2 3', 'every arrangement in turn, each with its moves to 1 2 3'), M, { size: 12.5, w: 700 })
    rows.forEach(([cards, d], i) => {
      const part = Math.floor(i / 2), x0 = 40 + part * 200 + (i % 2) * 96, top = d === 3, col = top ? W : A
      if (i % 2 === 0) c.text(40 + part * 200 + 82, 50, l(`часть ${part + 1}: первая ${part + 1}`, `part ${part + 1}: first ${part + 1}`), M, { size: 12, w: 700 })
      cards.forEach((v, k) => {
        c.rect(x0 + k * 26, 66, 22, 32, { rx: 4, fill: top ? W : M, fillOp: top ? 0.3 : 0.18, stroke: top ? W : M, sw: 1 })
        c.text(x0 + k * 26 + 11, 88, String(v), top ? W : M, { size: 15, w: 800 })
      })
      c.text(x0 + 37, 126, l(`${d} ${d === 1 ? 'ход' : d >= 2 && d <= 4 ? 'хода' : 'ходов'}`, `${d} move${d === 1 ? '' : 's'}`), col, { size: 14, w: 800 })
    })
    c.text(320, 186, l('максимум по всем раскладам — ответ, точный, без догадок', 'the maximum over all arrangements is the answer, exact, with no guessing'), M, { size: 13, w: 700 })
    c.text(320, 222, l('самый запутанный: 3 2 1 — 3 хода', 'most tangled: 3 2 1, 3 moves'), W, { size: 17, w: 800 })
  },
}

// Чётность перестановки: беспорядки ряда 2 3 1 и ряда после одного обмена. Дуги и числа считаются из рядов
const invPairs = (r: number[]): [number, number][] => { const o: [number, number][] = []; r.forEach((a, i) => r.forEach((b, j) => { if (j > i && a > b) o.push([i, j]) })); return o }
const parity: Scene = {
  ru: 'Чётность перестановки на примере ряда 2 3 1. Беспорядок — пара, где большее число стоит раньше меньшего; в ряду 2 3 1 их два, число чётное. Если поменять местами 2 и 3, получится ряд 3 2 1: беспорядков три, число нечётное. Один обмен всегда меняет чётность',
  en: 'Permutation parity on the example of the row 2 3 1. An inversion is a pair where a larger number comes before a smaller one; the row 2 3 1 has two, an even number. Swap 2 and 3 and you get 3 2 1: three inversions, an odd number. One swap always changes the parity',
  viewBox: [0, 0, 640, 276],
  legend: false,
  draw: (c, l) => {
    const rows: [number[], number][] = [[[2, 3, 1], 40], [[3, 2, 1], 150]]
    rows.forEach(([r, y], k) => {
      const ps = invPairs(r), odd = ps.length % 2 === 1, col = odd ? W : A
      r.forEach((v, i) => {
        const x = 150 + i * 80
        c.rect(x, y + 30, 56, 50, { rx: 10, fill: col, fillOp: 0.12, stroke: col, sw: 1.4 })
        c.text(x + 28, y + 64, String(v), col, { size: 24, w: 800 })
      })
      ps.forEach(([i, j], n) => { const x1 = 178 + i * 80, x2 = 178 + j * 80, h = 14 + n * 8; c.curve(x1, y + 28, x2, y + 28, col, { c1: [x1, y + 28 - h], c2: [x2, y + 28 - h], w: 1.8 }) })
      c.text(470, y + 50, l(`беспорядков: ${ps.length}`, `inversions: ${ps.length}`), col, { size: 15, w: 800, anchor: 'start' })
      c.text(470, y + 72, odd ? l('нечётная', 'odd') : l('чётная', 'even'), col, { size: 14, w: 700, anchor: 'start' })
      if (!k) c.text(40, y + 60, l('ряд', 'row'), M, { size: 13, w: 700, anchor: 'start' })
      else c.text(40, y + 60, l('обмен 2 и 3', 'swap 2 and 3'), M, { size: 13, w: 700, anchor: 'start' })
    })
    c.text(320, 268, l('дуга — пара, где большее число стоит раньше меньшего', 'an arc: a pair where the larger number comes first'), M, { size: 12, w: 700 })
  },
}

// Число Бога на пятнашках 2×2: сколько раскладок на каждом расстоянии от собранной. Расстояния считаются обходом
const godsNumber: Scene = {
  ru: 'Число Бога на маленьких пятнашках 2×2. Столбик — сколько раскладок собирается ровно за столько ходов: 0, 1, 2 и дальше. Самый правый столбик — самые запутанные раскладки; число ходов до них и есть число Бога',
  en: "God's number on a tiny 2×2 sliding puzzle. A bar is how many arrangements are solved in exactly that many moves: 0, 1, 2 and so on. The rightmost bar is the most tangled arrangements; the number of moves they need is God's number",
  viewBox: [0, 0, 640, 250],
  legend: false,
  draw: (c, l) => {
    const key = (b: number[]): string => b.join('')
    const nb = (b: number[]): number[][] => { const z = b.indexOf(0); return [z ^ 1, z ^ 2].map((t) => { const n = [...b]; n[z] = n[t]; n[t] = 0; return n }) }
    const start = [1, 2, 3, 0], d: Record<string, number> = { [key(start)]: 0 }, q = [start]
    while (q.length) { const u = q.shift() as number[]; nb(u).forEach((v) => { if (!(key(v) in d)) { d[key(v)] = d[key(u)] + 1; q.push(v) } }) }
    const max = Math.max(...Object.values(d)), cnt = Array.from({ length: max + 1 }, (_, i) => Object.values(d).filter((x) => x === i).length)
    c.text(320, 24, l('пятнашки 2×2: сколько раскладок на каждом расстоянии от собранной', '2×2 puzzle: arrangements at each distance from the solved board'), M, { size: 13, w: 700 })
    cnt.forEach((n, i) => {
      const x = 90 + i * 70, h = 40 * n, last = i === max, col = last ? W : A
      c.rect(x, 170 - h, 44, h, { rx: 6, fill: col, fillOp: 0.25, stroke: col, sw: 1.4 })
      c.text(x + 22, 162 - h, String(n), col, { size: 14, w: 800 })
      c.text(x + 22, 192, String(i), M, { size: 14, w: 800 })
    })
    c.text(320, 214, l('ходов до собранной', 'moves to solved'), M, { size: 12.5, w: 700 })
    c.text(320, 240, l(`число Бога — ${max} ходов`, `God's number: ${max} moves`), W, { size: 16, w: 800 })
  },
}

// Граф Кэли на трёх картах: шесть раскладок, два хода разного цвета. Рёбра получаются применением ходов, а не рисуются руками
const cayley: Scene = {
  ru: 'Граф Кэли на примере трёх карт. Раскладок шесть: 1 2 3, 2 3 1 и так далее. Разрешены два хода. Синяя стрелка — сдвиг: первая карта уходит в конец, три сдвига возвращают на место, поэтому синие стрелки идут по треугольникам. Оранжевая линия — обмен первых двух карт, он работает в обе стороны и соединяет внешний треугольник с внутренним. Из любой раскладки этими двумя ходами можно попасть в любую',
  en: 'A Cayley graph on the example of three cards. There are six arrangements: 1 2 3, 2 3 1 and so on. Two moves are allowed. A blue arrow is a shift: the first card goes to the end; three shifts bring the cards back, so blue arrows run around triangles. An orange line is a swap of the first two cards; it works both ways and joins the outer triangle to the inner one. With these two moves any arrangement can be reached from any other',
  viewBox: [0, 0, 640, 300],
  legend: false,
  draw: (c, l) => {
    const shift = (p: number[]) => [p[1], p[2], p[0]], swap = (p: number[]) => [p[1], p[0], p[2]], k = (p: number[]) => p.join('')
    const pos = new Map<string, [number, number]>(), cx = 190, cy = 160
    let p = [1, 2, 3]
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3
      pos.set(k(p), [cx + 118 * Math.cos(a), cy + 118 * Math.sin(a)])
      pos.set(k(swap(p)), [cx + 48 * Math.cos(a), cy + 48 * Math.sin(a)])
      p = shift(p)
    }
    const pts = [...pos.keys()]
    const cut = (x1: number, y1: number, x2: number, y2: number, d: number): [number, number, number, number] => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L
      return [x1 + ux * d, y1 + uy * d, x2 - ux * d, y2 - uy * d]
    }
    pts.forEach((q) => {
      const [x1, y1] = pos.get(q)!, n = q.split('').map(Number)
      const [x2, y2] = pos.get(k(shift(n)))!
      const [a1, b1, a2, b2] = cut(x1, y1, x2, y2, 26)
      c.arrow(a1, b1, a2, b2, A, { w: 2.2 })
      const [x3, y3] = pos.get(k(swap(n)))!
      if (q < k(swap(n))) { const [s1, t1, s2, t2] = cut(x1, y1, x3, y3, 16); c.line([[s1, t1], [s2, t2]], W, { w: 2.6 }) }
    })
    pts.forEach((q) => {
      const [x, y] = pos.get(q)!, start = q === '123'
      c.rect(x - 26, y - 12, 52, 24, { rx: 6, fill: 'var(--surface-2)', stroke: start ? A : M, sw: start ? 2 : 1 })
      c.text(x, y + 5, q.split('').join(' '), start ? A : M, { size: 13, w: 800 })
    })
    const X = 360
    c.text(X, 60, l('прямоугольник — раскладка трёх карт', 'a box is an arrangement of three cards'), M, { size: 13, w: 700, anchor: 'start' })
    c.arrow(X, 104, X + 40, 104, A, { w: 2.2 })
    c.text(X + 52, 100, l('сдвиг: первая карта', 'shift: the first card'), A, { size: 13, w: 800, anchor: 'start' })
    c.text(X + 52, 118, l('уходит в конец', 'goes to the end'), A, { size: 13, w: 800, anchor: 'start' })
    c.line([[X, 160], [X + 40, 160]], W, { w: 2.6 })
    c.text(X + 52, 156, l('обмен первых двух карт,', 'swap the first two cards,'), W, { size: 13, w: 800, anchor: 'start' })
    c.text(X + 52, 174, l('туда и обратно', 'both ways'), W, { size: 13, w: 800, anchor: 'start' })
    c.text(X, 222, l('6 раскладок, 2 хода:', '6 arrangements, 2 moves:'), M, { size: 13, w: 700, anchor: 'start' })
    c.text(X, 242, l('из любой можно попасть в любую', 'every one reaches every other'), M, { size: 13, w: 700, anchor: 'start' })
  },
}

// API-ключ: один и тот же запрос с ключом и без; сервис отвечает только на запрос со знакомым ключом
const apiKey: Scene = {
  ru: 'API-ключ на примере двух запросов к одному сервису. Программа с ключом отправляет запрос, сервис находит ключ в своём списке и отвечает данными. Тот же запрос без ключа сервис не узнаёт и отказывает',
  en: 'An API key on the example of two requests to one service. A program sends a request with a key; the service finds the key in its list and answers with data. The same request without a key is not recognised and is refused',
  viewBox: [0, 0, 640, 250],
  legend: false,
  draw: (c, l) => {
    const rows = [
      { y: 30, col: A, req: l('запрос + ключ', 'request + key'), chk: l('ключ знаком', 'key is known'), res: l('ответ', 'answer'), res2: l('данные', 'data'), key: true },
      { y: 128, col: W, req: l('запрос без ключа', 'request, no key'), chk: l('ключа нет', 'no key'), res: l('отказ', 'refused'), res2: l('нет доступа', 'no access'), key: false },
    ]
    rows.forEach((r) => {
      c.rect(10, r.y, 120, 62, { rx: 10, fill: M, fillOp: 0.08, stroke: M, sw: 1.2 })
      c.text(70, r.y + 36, l('программа', 'program'), M, { size: 14, w: 800 })
      c.arrow(136, r.y + 31, 246, r.y + 31, r.col, { w: 2.2 })
      c.text(191, r.y + 22, r.req, r.col, { size: 12, w: 800 })
      if (r.key) c.key(183, r.y + 44, A)
      c.rect(252, r.y, 160, 62, { rx: 10, fill: r.col, fillOp: 0.08, stroke: r.col, sw: 1.4 })
      c.text(332, r.y + 26, l('сервис', 'service'), r.col, { size: 14, w: 800 })
      c.text(332, r.y + 46, r.chk, r.col, { size: 12.5, w: 700 })
      c.arrow(418, r.y + 31, 488, r.y + 31, r.col, { w: 2.2 })
      c.rect(494, r.y, 136, 62, { rx: 10, fill: r.col, fillOp: 0.2, stroke: r.col, sw: 1.4 })
      c.text(562, r.y + 28, r.res, r.col, { size: 15, w: 800 })
      c.text(562, r.y + 47, r.res2, r.col, { size: 12.5, w: 700 })
    })
    c.text(320, 232, l('ключ — строка-пропуск: по ней сервис узнаёт программу и решает, отвечать ли', 'a key is a pass string: by it the service knows the program and decides whether to answer'), M, { size: 12.5, w: 700 })
  },
}

// Репозиторий: папка проекта, история её версий и копия участника, правка из которой возвращается в историю
const repository: Scene = {
  ru: 'Репозиторий на примере маленького сайта. Слева папка проекта с файлами. Каждое сохранение версии ставит точку на линии истории: первая версия, добавили меню, исправили ошибку. Участник берёт копию, правит у себя, и его правку принимают в общую историю',
  en: 'A repository on the example of a small website. On the left is the project folder with its files. Every saved version puts a dot on the history line: first version, menu added, bug fixed. A participant takes a copy, edits it on their side, and the edit is accepted into the shared history',
  viewBox: [0, 0, 640, 290],
  legend: false,
  draw: (c, l) => {
    c.rect(10, 44, 150, 120, { rx: 10, fill: M, fillOp: 0.08, stroke: M, sw: 1.2 })
    c.text(85, 68, l('папка проекта', 'project folder'), M, { size: 13.5, w: 800 })
    ;['index.html', 'style.css', 'README.md'].forEach((f, i) => c.text(28, 96 + i * 22, f, M, { size: 12.5, w: 600, anchor: 'start' }))
    c.text(400, 30, l('история версий: любую можно открыть и вернуть', 'version history: any version can be opened and restored'), A, { size: 12.5, w: 800 })
    const Y = 96, xs = [232, 348, 474, 592]
    c.arrow(166, Y, 218, Y, A, { w: 2 })
    c.line([[xs[0], Y], [xs[3], Y]], A, { w: 2.4 })
    const names = [l('первая версия', 'first version'), l('добавили меню', 'menu added'), l('исправили ошибку', 'bug fixed'), l('сейчас', 'now')]
    xs.forEach((x, i) => {
      const last = i === xs.length - 1
      c.dot(x, Y, last ? 9 : 7, last ? W : A)
      c.text(x, Y - 16, names[i], last ? W : A, { size: 12, w: 800 })
    })
    const Y2 = 200
    c.line([[xs[1], Y + 8], [398, Y2], [512, Y2]], M, { w: 2, cap: true })
    c.dot(430, Y2, 6, M); c.dot(490, Y2, 6, M)
    c.arrow(512, Y2, xs[3] - 6, Y + 10, W, { w: 2.2 })
    c.text(455, Y2 + 26, l('копия участника: правит у себя', "a participant's copy: edits on their side"), M, { size: 12, w: 700 })
    c.text(566, 160, l('правку', 'the edit is'), W, { size: 12, w: 800, anchor: 'start' })
    c.text(566, 176, l('приняли', 'accepted'), W, { size: 12, w: 800, anchor: 'start' })
    c.text(320, 274, l('репозиторий — папка проекта вместе со всей историей её версий', 'a repository is a project folder together with the whole history of its versions'), M, { size: 12.5, w: 700 })
  },
}

export const TERM_SCENES = { recursion, sierpinski, stateGraph, diameter, binary, exhaustive, parity, godsNumber, cayley, apiKey, repository }
