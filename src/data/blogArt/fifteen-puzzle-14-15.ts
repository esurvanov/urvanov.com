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

function drawRing(c: Canvas, r: B[], cx: number, cy: number, R: number, col: string, mark: B, label: string) {
  const pts = r.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / r.length; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as [number, number] })
  c.line([...pts, pts[0]], col, { w: 2, op: 0.55 })
  pts.forEach(([x, y], i) => {
    if (key(r[i]) === key(mark)) board(c, r[i], x - 17, y - 17, 18, { size: 2, hot: [1, 2], col })
    else c.dot(x, y, 6, col, { op: 0.9 })
  })
  c.text(cx, cy + 5, label, col, { size: 14, w: 800 })
}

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
      c.rect(60, 270, 480, 26, { rx: 9, fill: A, fillOp: 0.1, stroke: A, sw: 1.4 })
      c.text(300, 288, l('беспорядки + строка пустой: чётность не меняется', 'inversions + row of the gap: parity never changes'), A, { size: 13, w: 800 })
    },
  },
  // Граф доски 2×2: 24 раскладки, ход — связь. Получаются два кольца по 12, между ними связей нет
  halves: {
    ru: 'Все 24 раскладки маленьких пятнашек 2×2: точка — раскладка, линия — ход. Раскладки распались на два кольца по 12. Собранная доска в левом кольце, доска с переставленными 1 и 2 — в правом, и ни одна линия их не соединяет',
    en: 'All 24 arrangements of a tiny 2×2 sliding puzzle: a dot is an arrangement, a line is a move. They fall into two rings of 12. The solved board is in the left ring, the board with 1 and 2 swapped is in the right ring, and no line connects them',
    viewBox: [0, 0, 560, 290],
    legend: false,
    draw: (c, l) => {
      drawRing(c, R1, 140, 150, 100, A, [1, 2, 3, 0], l('12 раскладок', '12 arrangements'))
      drawRing(c, R2, 420, 150, 100, W, [2, 1, 3, 0], l('12 раскладок', '12 arrangements'))
      c.text(140, 22, l('собирается', 'solvable'), A, { size: 14, w: 800 })
      c.text(420, 22, l('не собирается', 'unsolvable'), W, { size: 14, w: 800 })
      c.badge(280, 150, W, '', { mark: 'cross', r: 13 })
      c.text(280, 282, l('ни одной линии между кольцами', 'no line between the rings'), M, { size: 13, w: 700 })
    },
  },
  // Сколько раскладок у пятнашек 4×4: 16! на две равные половины
  total: {
    ru: 'У пятнашек 4×4 всего 20 922 789 888 000 раскладок. Ровно половина, 10 461 394 944 000, собирается; вторая половина, куда входит раскладка с переставленными 14 и 15, не собирается никогда',
    en: 'A 4×4 fifteen puzzle has 20,922,789,888,000 arrangements in total. Exactly half, 10,461,394,944,000, can be solved; the other half, including the board with 14 and 15 swapped, never can',
    viewBox: [0, 0, 560, 130],
    legend: false,
    draw: (c, l) => {
      c.text(280, 22, l('16! = 20 922 789 888 000 раскладок', '16! = 20,922,789,888,000 arrangements'), M, { size: 14, w: 800 })
      c.rect(20, 40, 258, 40, { rx: 8, fill: A, fillOp: 0.18, stroke: A, sw: 1.6 })
      c.rect(282, 40, 258, 40, { rx: 8, fill: W, fillOp: 0.14, stroke: W, sw: 1.6, dash: '6 4' })
      c.text(149, 66, l('собирается', 'solvable'), A, { size: 14, w: 800 })
      c.text(411, 66, l('не собирается', 'unsolvable'), W, { size: 14, w: 800 })
      c.text(149, 106, '10 461 394 944 000', A, { size: 13, w: 700 })
      c.text(411, 106, '10 461 394 944 000', W, { size: 13, w: 700 })
    },
  },
}
export default scenes
