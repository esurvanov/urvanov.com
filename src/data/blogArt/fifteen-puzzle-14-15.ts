// Схемы поста «Почему в пятнашках нельзя поменять 14 и 15». Доски, счёт беспорядков и граф 2×2 считаются, а не рисуются руками:
// на доске 2×2 все 24 расклада перебираются ходами, и видно, что они распадаются на два несвязанных кольца по 12.
// Цвета: серый — фишки и раскладки, синий — ход и то, что сохраняется, оранжевый — недостижимое.
import { type Canvas, type Scene, A, M, W } from '@/lib/infographic'

type B = number[] // фишки по клеткам слева направо, сверху вниз; 0 — пустая клетка

/** Доска size×size с левым верхним углом (x, y); hot — номера фишек, выделенных цветом col */
function board(c: Canvas, b: B, x: number, y: number, s: number, o: { size?: number; hot?: number[]; col?: string; dim?: number[]; hot2?: number[]; col2?: string } = {}) {
  const n = o.size ?? 4, g = 3
  c.rect(x - 4, y - 4, n * s + 8 - g, n * s + 8 - g, { rx: 8, fill: 'var(--surface-2)', stroke: 'var(--line-2)', sw: 1 })
  b.forEach((v, i) => {
    if (!v) return
    const cx = x + (i % n) * s, cy = y + Math.floor(i / n) * s
    const h2 = o.hot2?.includes(v), hot = o.hot?.includes(v) || h2, dim = o.dim?.includes(v)
    const col = h2 ? (o.col2 ?? A) : hot ? (o.col ?? W) : M
    c.rect(cx, cy, s - g, s - g, { rx: 5, fill: col, fillOp: hot ? 0.22 : 0.1, stroke: col, sw: hot ? 1.8 : 1, op: dim ? 0.35 : 1 })
    c.text(cx + (s - g) / 2, cy + (s - g) / 2 + s * 0.15, String(v), col, { size: Math.round(s * 0.42), w: 800, op: dim ? 0.35 : 1 })
  })
}
const SOLVED: B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]
const SWAP: B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0]

// ---------- доска 2×2: все раскладки и ходы ----------
const key = (b: B) => b.join('')
function moves2(b: B): B[] {
  const z = b.indexOf(0), out: B[] = []
  for (const t of [z ^ 1, z ^ 2]) { const nb = [...b]; nb[z] = nb[t]; nb[t] = 0; out.push(nb) } // соседи по строке и по столбцу
  return out
}
/** Обход кольца из раскладки: у каждой ровно два соседа, поэтому компонента — цикл; порядок обхода — порядок на рисунке */
function ring(start: B): B[] {
  const seen = new Set([key(start)]), order = [start]
  let cur = start
  for (;;) {
    const next = moves2(cur).find((m) => !seen.has(key(m)))
    if (!next) break
    seen.add(key(next)); order.push(next); cur = next
  }
  return order
}
const R1 = ring([1, 2, 3, 0]), R2 = ring([2, 1, 3, 0])

const scenes: Record<string, Scene> = {
  // Собранная доска и доска с переставленными 14 и 15: между ними нет ни одной цепочки ходов
  swap: {
    ru: 'Слева собранные пятнашки, справа те же пятнашки, где поменяли местами фишки 14 и 15. Двигая фишки, из правой раскладки нельзя получить левую',
    en: 'On the left, the solved fifteen puzzle; on the right, the same board with tiles 14 and 15 swapped. Sliding tiles never turns the right board into the left one',
    viewBox: [0, 0, 520, 250],
    legend: false,
    draw: (c, l) => {
      board(c, SWAP, 26, 40, 44, { hot: [14, 15] })
      board(c, SOLVED, 326, 40, 44, { hot: [14, 15], col: A })
      c.arrow(214, 128, 306, 128, W, { w: 2.4, dash: '6 5' })
      c.badge(260, 104, W, '', { mark: 'cross', r: 13 })
      c.text(110, 24, l('14 и 15 переставлены', '14 and 15 swapped'), W, { size: 14, w: 800 })
      c.text(410, 24, l('собрано', 'solved'), A, { size: 14, w: 800 })
      c.text(260, 236, l('ни одной цепочки ходов', 'no sequence of moves'), W, { size: 14, w: 800 })
    },
  },
  // Счёт беспорядков: пара фишек, где большая стоит раньше меньшей. В собранной доске их 0, после обмена 14 и 15 — 1
  count: {
    ru: 'Беспорядок — пара фишек, где большая стоит раньше меньшей, если читать доску строками. У собранной доски беспорядков 0, у доски с переставленными 14 и 15 — один: 15 раньше 14',
    en: 'An inversion is a pair of tiles where the larger one comes first when you read the board row by row. The solved board has 0 inversions; the board with 14 and 15 swapped has one: 15 before 14',
    viewBox: [0, 0, 560, 150],
    legend: false,
    draw: (c, l) => {
      const row = (y: number, seq: number[], hot: number[], col: string, n: string) => {
        seq.forEach((v, i) => {
          const x = 20 + i * 31, h = hot.includes(v)
          c.rect(x, y, 27, 27, { rx: 5, fill: h ? col : M, fillOp: h ? 0.22 : 0.08, stroke: h ? col : M, sw: h ? 1.8 : 1 })
          c.text(x + 13.5, y + 19, String(v), h ? col : M, { size: 12, w: 800 })
        })
        c.text(510, y + 20, n, col, { size: 18, w: 800 })
      }
      c.text(20, 22, l('доска строками, без пустой клетки', 'the board read row by row, without the gap'), M, { size: 12, w: 700, anchor: 'start' })
      c.text(510, 22, l('беспорядков', 'inversions'), M, { size: 12, w: 700 })
      row(36, SOLVED.slice(0, 15), [], A, '0')
      row(92, SWAP.slice(0, 15), [14, 15], W, '1')
      c.curve(20 + 13 * 31 + 13, 92, 20 + 14 * 31 + 13, 92, W, { c1: [20 + 13 * 31 + 13, 74], c2: [20 + 14 * 31 + 13, 74], w: 2 })
    },
  },
  // Почему чётность не меняется: ход вбок не меняет порядок, ход вверх-вниз перепрыгивает три фишки и меняет строку пустой клетки
  moves: {
    ru: 'Ход вбок не меняет порядок фишек при чтении строками: беспорядков столько же, пустая клетка в той же строке. Ход вверх или вниз переносит фишку через три соседние: число беспорядков меняется на 1 или 3, то есть на нечётное, и пустая клетка переходит в соседнюю строку. Поэтому сумма «беспорядки + номер строки пустой клетки» всегда остаётся чётной или всегда нечётной',
    en: 'A sideways move keeps the order of tiles read row by row: the inversion count stays and the gap stays in its row. An up or down move carries a tile over three neighbours: the count changes by 1 or 3, an odd number, and the gap moves to the next row. So the sum “inversions + row of the gap” stays even, or stays odd, forever',
    viewBox: [0, 0, 600, 300],
    legend: false,
    draw: (c, l) => {
      const B1: B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 15]
      const B2: B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 15]
      // Вбок: 15 сдвигается влево, порядок 13 14 15 тот же
      c.caps(150, 22, l('ход вбок', 'sideways move'), A)
      board(c, B1, 40, 40, 34, { hot: [15], col: A, dim: [1, 2, 3, 4, 5, 6, 7, 8] })
      c.arrow(40 + 3 * 34 - 4, 40 + 3 * 34 + 15, 40 + 2 * 34 + 6, 40 + 3 * 34 + 15, A, { w: 2.4 })
      c.text(150, 210, l('порядок тот же', 'same order'), A, { size: 13, w: 800 })
      c.text(150, 232, l('беспорядков: ±0', 'inversions: ±0'), M, { size: 13, w: 700 })
      c.text(150, 254, l('строка пустой: та же', 'row of the gap: same'), M, { size: 13, w: 700 })
      // Вверх-вниз: 11 опускается в пустую клетку под собой; при чтении строками она переходит через 12, 13, 14
      c.caps(450, 22, l('ход вверх или вниз', 'up or down move'), W)
      board(c, B2, 340, 40, 34, { hot: [11], col: W, hot2: [12, 13, 14], col2: A, dim: [1, 2, 3, 4, 5, 6, 7, 8] })
      c.arrow(340 + 2 * 34 + 15, 40 + 2 * 34 + 33, 340 + 2 * 34 + 15, 40 + 3 * 34 + 24, W, { w: 2.4 })
      c.text(450, 210, l('перепрыгнула 3 фишки', 'jumped over 3 tiles'), W, { size: 13, w: 800 })
      c.text(450, 232, l('беспорядков: ±1 или ±3', 'inversions: ±1 or ±3'), M, { size: 13, w: 700 })
      c.text(450, 254, l('строка пустой: ±1', 'row of the gap: ±1'), M, { size: 13, w: 700 })
      c.text(300, 290, l('беспорядки + строка пустой: чётность не меняется', 'inversions + row of the gap: parity never changes'), A, { size: 13, w: 800 })
    },
  },
  // Граф доски 2×2: 24 раскладки, ход — связь. Получаются два кольца по 12, между ними связей нет
  halves: {
    ru: 'Все 24 раскладки маленьких пятнашек 2×2. Каждая точка — раскладка доски 2×2, каждая линия — один ход: соседние точки отличаются одним сдвигом фишки, это видно на трёх подписанных досках слева. Раскладки сами собой ложатся на два кольца по 12. В левом кольце собранная доска. В правом кольце фишки 1 и 2 стоят наоборот, и собранной доски там нет. Крест между кольцами: ни одним ходом из правого кольца в левое не попасть',
    en: 'All 24 arrangements of a tiny 2×2 sliding puzzle. Each dot is an arrangement of the 2×2 board, each line is one move: neighbouring dots differ by one sliding tile, as the three labelled boards on the left show. The arrangements fall into two rings of 12. The left ring holds the solved board. In the right ring tiles 1 and 2 are the other way round, and the solved board is not there. The cross between the rings: no move takes you from the right ring to the left one',
    viewBox: [0, 0, 620, 370],
    legend: false,
    draw: (c, l) => {
      const ringXY = (cx: number, cy: number, R: number, i: number): [number, number] => { const a = -Math.PI / 2 + (2 * Math.PI * i) / 12; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] }
      const one = (r: B[], cx: number, col: string, show: number[], hot: number[]) => {
        const cy = 195, R = 118, pts = r.map((_, i) => ringXY(cx, cy, R, i))
        c.line([...pts, pts[0]], col, { w: 2, op: 0.55 })
        pts.forEach(([x, y], i) => { if (!show.includes(i)) c.dot(x, y, 6, col, { op: 0.9 }) })
        show.forEach((i) => { const [x, y] = pts[i]; board(c, r[i], x - 15, y - 15, 16, { size: 2, hot, col }) })
      }
      // слева: собранная доска и два её соседа по кругу — видно, что линия = один сдвиг фишки
      one(R1, 150, A, [11, 0, 1], [])
      one(R2, 470, W, [0], [1, 2])
      const [ax, ay] = ringXY(150, 195, 150, 11.5), [bx, by] = ringXY(150, 195, 150, 0.5)
      c.text(ax, ay, l('ход', 'move'), A, { size: 12, w: 800 })
      c.text(bx, by, l('ход', 'move'), A, { size: 12, w: 800 })
      c.text(150, 200, l('собранная доска здесь', 'the solved board is here'), A, { size: 12.5, w: 800 })
      c.text(470, 193, l('1 и 2 наоборот:', '1 and 2 reversed:'), W, { size: 12.5, w: 800 })
      c.text(470, 211, l('собранной доски нет', 'no solved board'), W, { size: 12.5, w: 800 })
      c.badge(310, 195, W, '', { mark: 'cross', r: 13 })
      c.text(310, 225, l('ходом', 'no move'), W, { size: 11.5, w: 700 })
      c.text(310, 239, l('не попасть', 'gets across'), W, { size: 11.5, w: 700 })
      c.text(310, 22, l('точка — раскладка доски 2×2, линия — один ход', 'a dot is a 2×2 arrangement, a line is one move'), M, { size: 13, w: 700 })
      c.text(150, 360, l('собирается', 'solvable'), A, { size: 14, w: 800 })
      c.text(470, 360, l('не собирается', 'unsolvable'), W, { size: 14, w: 800 })
    },
  },
  // Сколько раскладок у пятнашек 4×4: 16! на две равные половины
  total: {
    ru: 'У пятнашек 4×4 всего 20 922 789 888 000 раскладок. Ровно половина, 10 461 394 944 000, собирается; вторая половина, куда входит раскладка с переставленными 14 и 15, не собирается никогда',
    en: 'A 4×4 fifteen puzzle has 20,922,789,888,000 arrangements in total. Exactly half, 10,461,394,944,000, can be solved; the other half, including the board with 14 and 15 swapped, never can',
    viewBox: [0, 0, 560, 130],
    legend: false,
    draw: (c, l) => {
      c.text(280, 22, l('все раскладки доски 4×4: 16!', 'every arrangement of the 4×4 board: 16!'), M, { size: 14, w: 800 })
      c.rect(20, 40, 258, 40, { rx: 8, fill: A, fillOp: 0.18, stroke: A, sw: 1.6 })
      c.rect(282, 40, 258, 40, { rx: 8, fill: W, fillOp: 0.14, stroke: W, sw: 1.6, dash: '6 4' })
      c.text(149, 66, l('собирается', 'solvable'), A, { size: 14, w: 800 })
      c.text(411, 66, l('не собирается', 'unsolvable'), W, { size: 14, w: 800 })
      c.text(280, 108, l('поровну: в каждой половине 16! / 2', 'equal: each half holds 16! / 2'), M, { size: 13, w: 700 })
    },
  },
  // Круговой ход: пустая клетка обходит квадрат 2×2 за четыре хода, три фишки сдвигаются по кругу. Доски считаются ходами
  cycle: {
    ru: 'Круговой ход в нижнем правом квадрате 2×2. Пустая клетка обходит квадрат за четыре хода: вверх, влево, вниз, вправо. После этого фишки 13, 14 и 15 стоят в квадрате на других местах: каждая сдвинулась по кругу на одно место, остальная доска не изменилась',
    en: 'A cyclic move in the bottom-right 2×2 square. The empty cell goes around the square in four moves: up, left, down, right. Afterwards tiles 13, 14 and 15 sit in other places of the square: each moved one step around, the rest of the board is unchanged',
    viewBox: [0, 0, 600, 200],
    legend: false,
    draw: (c, l) => {
      // окно 2×2: клетки 0 1 / 2 3; пустая в 3 обходит 3→1→0→2→3
      const start: B = [13, 14, 15, 0]
      const states: B[] = [start]
      for (const to of [1, 0, 2, 3]) { const b = [...states[states.length - 1]], z = b.indexOf(0); b[z] = b[to]; b[to] = 0; states.push(b) }
      const end = states[states.length - 1]
      board(c, start, 60, 50, 52, { size: 2, hot: [13, 14, 15], col: M })
      board(c, end, 430, 50, 52, { size: 2, hot: [13, 14, 15], col: A })
      c.text(112, 34, l('до', 'before'), M, { size: 14, w: 800 })
      c.text(482, 34, l('после 4 ходов', 'after 4 moves'), A, { size: 14, w: 800 })
      c.arrow(200, 102, 400, 102, A, { w: 2.4 })
      c.text(300, 90, l('пустая клетка обходит квадрат', 'the empty cell goes around'), A, { size: 13, w: 800 })
      c.text(300, 186, l('три фишки сдвинулись по кругу на одно место', 'three tiles moved one step around'), M, { size: 13, w: 700 })
    },
  },
  // Проверка одной доски на бумаге: ряд без пустой клетки, дуги — беспорядки, строка пустой, сумма. Числа считаются
  check: {
    ru: 'Пример проверки. Доска: первые две строки собраны, в третьей пустая клетка на месте 11, в четвёртой 13 14 15 12. Ряд без пустой клетки: 1–11, 13, 14, 15, 12. Беспорядков 3: числа 13, 14 и 15 стоят раньше меньшего 12. Пустая клетка в 3-й строке сверху. Сумма 3 + 3 = 6, чётная: раскладка собирается',
    en: 'A worked check. The board: the first two rows are solved, the third has the gap where 11 should be, the fourth reads 13 14 15 12. The row without the gap: 1–11, 13, 14, 15, 12. Inversions: 3, because 13, 14 and 15 come before the smaller 12. The gap is in row 3 from the top. The sum 3 + 3 = 6 is even: the board can be solved',
    viewBox: [0, 0, 640, 250],
    legend: false,
    draw: (c, l) => {
      const b: B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 0, 11, 13, 14, 15, 12]
      const seq = b.filter((v) => v)
      const pairs: [number, number][] = []
      seq.forEach((u, i) => seq.slice(i + 1).forEach((v, j) => { if (u > v) pairs.push([i, i + 1 + j]) }))
      const zr = Math.floor(b.indexOf(0) / 4) + 1, sum = pairs.length + zr, even = sum % 2 === 0
      const bad = new Set(pairs.flat().map((i) => seq[i]))
      board(c, b, 24, 48, 34, { hot: [...bad], col: W })
      c.text(88, 30, l('доска', 'the board'), M, { size: 13, w: 800 })
      // ряд без пустой клетки и дуги беспорядков
      const X = (i: number) => 196 + i * 28
      c.text(196, 30, l('1 · ряд без пустой клетки, дуга — беспорядок', '1 · the row without the gap, an arc is an inversion'), M, { size: 12.5, w: 800, anchor: 'start' })
      seq.forEach((v, i) => {
        const h = bad.has(v)
        c.rect(X(i), 96, 24, 24, { rx: 4, fill: h ? W : M, fillOp: h ? 0.22 : 0.08, stroke: h ? W : M, sw: h ? 1.6 : 1 })
        c.text(X(i) + 12, 113, String(v), h ? W : M, { size: 11, w: 800 })
      })
      pairs.forEach(([i, j]) => c.curve(X(i) + 12, 94, X(j) + 12, 94, W, { c1: [X(i) + 12, 94 - (j - i) * 14], c2: [X(j) + 12, 94 - (j - i) * 14], w: 1.8 }))
      const row = (y: number, t: string, v: string, col: string) => { c.text(196, y, t, M, { size: 13, w: 700, anchor: 'start' }); c.text(630, y, v, col, { size: 16, w: 800, anchor: 'end' }) }
      row(156, l('2 · беспорядков — сколько дуг', '2 · inversions: count the arcs'), String(pairs.length), W)
      row(184, l('3 · строка пустой клетки сверху', '3 · row of the gap from the top'), String(zr), A)
      c.line([[196, 196], [630, 196]], M, { w: 1, op: 0.5 })
      row(222, l('4 · сумма', '4 · the sum'), String(sum), even ? A : W)
      c.text(630, 244, even ? l('чётная — собирается', 'even: solvable') : l('нечётная — не собирается', 'odd: unsolvable'), even ? A : W, { size: 13, w: 800, anchor: 'end' })
    },
  },
  // Хронология: сначала доказательство, потом премия за невозможное
  timeline: {
    ru: 'Хронология. 1874 — Нойес Чапмэн показывает друзьям раннюю версию головоломки. 1879 — Джонсон и Стори доказывают, что половина раскладок не собирается. 1880 — пятнашки становятся модой в США. С 1891 по 1911 год Сэм Лойд называет себя изобретателем и обещает $1000 за обмен 14 и 15 — через 12 лет после доказательства, что это невозможно',
    en: 'Timeline. 1874: Noyes Chapman shows friends an early version of the puzzle. 1879: Johnson and Story prove that half of the arrangements cannot be solved. 1880: the fifteen puzzle becomes a craze in the USA. From 1891 to 1911 Sam Loyd calls himself the inventor and offers $1000 for swapping 14 and 15, twelve years after the proof that it cannot be done',
    viewBox: [0, 0, 640, 200],
    legend: false,
    draw: (c, l) => {
      // события по порядку, не в масштабе лет; между доказательством и премией — скобка «12 лет»
      const ev: [number, string, string, string, string][] = [
        [80, '1874', l('Чапмэн показывает', 'Chapman shows'), l('раннюю версию', 'an early version'), M],
        [235, '1879', l('доказано: половину', 'proved: half'), l('не собрать', 'cannot be solved'), A],
        [365, '1880', l('мода на пятнашки', 'the craze'), l('в США', 'in the USA'), M],
        [540, '1891–1911', l('Лойд обещает $1000', 'Loyd offers $1000'), l('за обмен 14 и 15', 'for swapping 14 and 15'), W],
      ]
      c.line([[30, 100], [620, 100]], M, { w: 2, op: 0.5 })
      c.line([[480, 100], [600, 100]], W, { w: 6 })
      ev.forEach(([x, yr, t1, t2, col], i) => {
        const ty = i % 2 ? 140 : 30
        c.dot(x === 540 ? 480 : x, 100, 7, col)
        c.text(x, ty, yr, col, { size: 15, w: 800 })
        c.text(x, ty + 20, t1, col, { size: 12, w: 700 })
        c.text(x, ty + 36, t2, col, { size: 12, w: 700 })
      })
      c.curve(235, 112, 480, 112, A, { c1: [235, 128], c2: [480, 128], w: 1.4, dash: '4 4' })
      c.text(372, 146, l('12 лет', '12 years'), A, { size: 12, w: 800 })
    },
  },
  // Сколько ходов хватит на самую запутанную раскладку: число Бога у досок и у ряда карт
  farthest: {
    ru: 'Сколько ходов нужно самой запутанной раскладке. Пятнашки 2×2 — 6 ходов, 2×3 — 21, 3×3 — 31, 4×4 — 80. Ряд из 15 карт с тремя ходами — 117 ходов. Ряд из 16 карт — 134 или 135, ответ пока неизвестен',
    en: 'How many moves the most tangled arrangement needs. Sliding puzzle 2×2: 6 moves, 2×3: 21, 3×3: 31, 4×4: 80. A row of 15 cards with three moves: 117. A row of 16 cards: 134 or 135, the answer is not known yet',
    viewBox: [0, 0, 640, 250],
    legend: false,
    draw: (c, l) => {
      const rows: [string, number, boolean][] = [
        [l('пятнашки 2×2', 'sliding 2×2'), 6, false], [l('пятнашки 2×3', 'sliding 2×3'), 21, false], [l('пятнашки 3×3', 'sliding 3×3'), 31, false],
        [l('пятнашки 4×4', 'sliding 4×4'), 80, false], [l('ряд из 15 карт', 'row of 15 cards'), 117, false], [l('ряд из 16 карт', 'row of 16 cards'), 134, true],
      ]
      const x0 = 150, k = 400 / 135
      c.text(320, 20, l('сколько ходов хватит на самую запутанную раскладку', 'moves enough for the most tangled arrangement'), M, { size: 13, w: 800 })
      rows.forEach(([t, v, open], i) => {
        const y = 42 + i * 34, col = open ? W : i >= 4 ? A : M
        c.text(x0 - 10, y + 15, t, col, { size: 13, w: 700, anchor: 'end' })
        c.rect(x0, y, v * k, 20, { rx: 4, fill: col, fillOp: 0.3, stroke: 'none' })
        if (open) {
          c.rect(x0 + v * k, y, k, 20, { rx: 2, fill: 'none', stroke: W, sw: 1.4, dash: '3 3' })
          c.text(x0 + 135 * k + 8, y + 15, l('134 или 135?', '134 or 135?'), W, { size: 13, w: 800, anchor: 'start' })
        } else c.text(x0 + v * k + 8, y + 15, String(v), col, { size: 13, w: 800, anchor: 'start' })
      })
    },
  },
}
export default scenes
