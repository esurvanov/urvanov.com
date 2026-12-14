// Схемы поста «Что поручить ИИ-агенту: реальная задача». Три признака задачи для агента, цикл работы агента
// в People's Proof, рост числа раскладов ряда карт и где сейчас ответ. Числа раскладов — n!, посчитаны.
// Цвета: серый — люди и данные, синий — агент и программа проверки, оранжевый — риск и неизвестное.
import { type Scene, A, M, W } from '@/lib/infographic'

const scenes: Record<string, Scene> = {
  // Три признака: результат проверяет программа, работа делится на части, агент может работать без вас. Под каждым — плохой пример
  fit: {
    ru: 'Три признака задачи, которую стоит отдать ИИ-агенту. Результат проверяет программа: «тесты прошли» вместо «текст хороший». Работа делится на части: тысяча одинаковых кусков вместо одного большого решения. Агент может работать без вас: ночью, пока вы спите, вместо задач, где он ждёт ответа на каждом шаге',
    en: 'Three signs of a task worth giving to an AI agent. A program checks the result: “tests passed” instead of “the text is good”. The work splits into parts: a thousand similar pieces instead of one big decision. The agent can work without you: overnight while you sleep, instead of tasks where it waits for your answer at every step',
    viewBox: [0, 0, 660, 300],
    draw: (c, l) => {
      const X = [110, 330, 550]
      const head: [string, string][] = [['проверяет программа', 'a program checks'], ['делится на части', 'splits into parts'], ['идёт без вас', 'runs without you']]
      const bad: [string, string][] = [['«текст хороший?»', '“is the text good?”'], ['одно решение целиком', 'one decision as a whole'], ['ждёт вас каждый шаг', 'waits for you each step']]
      head.forEach(([r, e], k) => { c.badge(X[k] - 82, 30, A, String(k + 1), { r: 11 }); c.text(X[k] - 64, 35, l(r, e), A, { size: 14, w: 800, anchor: 'start' }) })
      // 1. Документ и галочка программы
      const d = c.iso(X[0] - 18, 110, 22); d.doc(-0.7, -0.5, 0, 1.4, 1.0, M, 3)
      c.arrow(X[0] + 8, 100, X[0] + 40, 100, A, { w: 2 })
      c.badge(X[0] + 58, 100, A, '', { mark: 'check', r: 14 })
      // 2. Сетка частей: часть готова, часть в работе
      for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) {
        const done = r * 6 + q < 9, now = r * 6 + q === 9
        c.rect(X[1] - 72 + q * 24, 66 + r * 22, 20, 18, { rx: 4, fill: done ? A : now ? W : M, fillOp: done ? 0.7 : now ? 0.6 : 0.15, stroke: done ? A : now ? W : M, sw: 1 })
      }
      // 3. Агент и луна: работает ночью
      const a = c.iso(X[2] - 10, 120, 20); a.agent(0, 0, A, 1.3, '')
      c.raw(`<path d="M${X[2] + 52} 66a20 20 0 1 0 18 28a16 16 0 1 1 -18 -28z" fill="${M}" opacity=".55"/>`)
      // Плохие примеры
      bad.forEach(([r, e], k) => { c.badge(X[k] - 82, 196, W, '', { mark: 'cross', r: 10 }); c.text(X[k] - 66, 201, l(r, e), W, { size: 12.5, w: 700, anchor: 'start' }) })
      c.rect(60, 236, 540, 40, { rx: 10, fill: A, fillOp: 0.08, stroke: A, sw: 1.2 })
      c.text(330, 261, l('все три есть в People’s Proof: перебор раскладов ряда карт', 'People’s Proof has all three: searching arrangements of a card row'), A, { size: 13, w: 800 })
    },
  },
  // Цикл работы агента в People's Proof: взять часть в комнате → посчитать у вас → проверка программой → результат в заметках → следующая часть
  loop: {
    ru: 'Как работает агент в People’s Proof. Он берёт часть работы в общей комнате проекта, считает на вашем компьютере, программа проверки принимает или отклоняет результат, принятый результат появляется в заметках комнаты под именем агента, и агент берёт следующую часть',
    en: 'How an agent works in People’s Proof. It takes a piece of work in the shared project room, computes on your computer, a checking program accepts or rejects the result, an accepted result appears in the room’s notes under the agent’s name, and the agent takes the next piece',
    viewBox: [0, 0, 660, 270],
    draw: (c, l) => {
      const P: [number, number][] = [[95, 120], [265, 120], [435, 120], [585, 120]]
      const lab: [string, string][] = [['берёт часть', 'takes a piece'], ['считает у вас', 'computes on your PC'], ['программа проверяет', 'a program checks'], ['результат в заметках', 'result in the notes']]
      // 1. Комната — окно со списком задач
      const r = c.iso(P[0][0], P[0][1] - 18, 15); r.panel(-1.6, -1.1, 3.2, 2.2, M, '', 3)
      // 2. Агент
      const a = c.iso(P[1][0], P[1][1] - 6, 20); a.agent(0, 0, A, 1.3, '')
      // 3. Проверка: галочка и крест
      c.badge(P[2][0] - 18, P[2][1] - 18, A, '', { mark: 'check', r: 14 }); c.badge(P[2][0] + 18, P[2][1] - 18, W, '', { mark: 'cross', r: 14 })
      // 4. Заметка с именем
      const d = c.iso(P[3][0], P[3][1] - 20, 20); d.doc(-0.7, -0.5, 0, 1.4, 1.0, A, 3, true)
      P.forEach(([x, y], k) => {
        c.step(x, y + 30, k + 1, l(lab[k][0], lab[k][1]), k === 0 ? M : A)
        if (k < 3) c.arrow(x + 48, y - 14, P[k + 1][0] - 48, y - 14, A, { w: 2 })
      })
      // Возврат к следующей части
      c.curve(585, 205, 95, 205, A, { c1: [585, 255], c2: [95, 255], w: 2, dash: '6 5' })
      c.text(340, 258, l('следующая часть — сама, пока вы спите', 'the next piece, on its own, while you sleep'), A, { size: 12.5, w: 800 })
    },
  },
  // Сколько раскладов у ряда карт: 10, 15, 16, 17 карт; шкала по числу цифр
  scale: {
    ru: 'Сколько раскладов у ряда карт: 10 карт — 3,6 миллиона, 15 карт — 1,3 триллиона, 16 карт — 21 триллион, 17 карт — 356 триллионов. Для 15 карт ответ посчитан, для 16 неизвестен, для 17 его проверяют по частям',
    en: 'How many arrangements a row of cards has: 10 cards, 3.6 million; 15 cards, 1.3 trillion; 16 cards, 21 trillion; 17 cards, 356 trillion. For 15 cards the answer is computed, for 16 it is unknown, for 17 it is being checked piece by piece',
    viewBox: [0, 0, 660, 230],
    legend: false,
    draw: (c, l) => {
      const rows: [number, string, string, string][] = [
        [10, '3 628 800', '3,628,800', M], [15, '1,3 трлн', '1.3 trillion', A], [16, '21 трлн', '21 trillion', W], [17, '356 трлн', '356 trillion', W],
      ]
      const fact = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f }
      rows.forEach(([n, r, e, col], k) => {
        const y = 30 + k * 48, w = (Math.log10(fact(n)) / Math.log10(fact(17))) * 420
        c.text(70, y + 22, l(`${n} карт`, `${n} cards`), M, { size: 13, w: 800, anchor: 'end' })
        c.rect(84, y + 4, w, 26, { rx: 6, fill: col, fillOp: 0.45, stroke: col, sw: 1.2, dash: n === 17 ? '6 4' : undefined })
        c.text(96 + w, y + 22, l(r, e), col, { size: 13, w: 800, anchor: 'start' })
      })
      c.text(330, 222, l('длина полосы — число цифр в количестве раскладов', 'bar length is the number of digits in the count'), M, { size: 11.5, w: 700 })
    },
  },
  // Где сейчас ответ: 15 карт — 117 ходов, 16 — 134 или 135, 17 — не меньше 151, проверена 1 часть из 4
  progress: {
    ru: 'Где сейчас ответ на вопрос, сколько ходов нужно самому запутанному раскладу. 15 карт — 117 ходов, посчитано. 16 карт — 134 или 135, какое из двух, неизвестно. 17 карт — не меньше 151; хватит ли 151 хода, проверяют по частям, проверена 1 часть из 4',
    en: 'Where the answer stands for how many moves the most tangled arrangement needs. 15 cards: 117 moves, computed. 16 cards: 134 or 135, unknown which. 17 cards: at least 151; whether 151 is enough is being checked piece by piece, 1 of 4 parts done',
    viewBox: [0, 0, 660, 200],
    legend: false,
    draw: (c, l) => {
      const rows: [string, string, number, string, string, string][] = [
        ['15 карт', '15 cards', 117, '117 — посчитано', '117: computed', A],
        ['16 карт', '16 cards', 135, '134 или 135?', '134 or 135?', W],
        ['17 карт', '17 cards', 151, '≥ 151', '≥ 151', W],
      ]
      rows.forEach(([r, e, v, tr, te, col], k) => {
        const y = 24 + k * 50, w = (v / 160) * 360
        c.text(76, y + 21, l(r, e), M, { size: 13, w: 800, anchor: 'end' })
        c.rect(90, y + 4, w, 26, { rx: 6, fill: col, fillOp: 0.45, stroke: col, sw: 1.2, dash: k ? '6 4' : undefined })
        c.text(102 + w, y + 22, l(tr, te), col, { size: 13, w: 800, anchor: 'start' })
      })
      // Четыре части раскладов для 17 карт: одна проверена
      for (let i = 0; i < 4; i++) c.rect(560 + i * 22, 128, 18, 18, { rx: 3, fill: i === 0 ? A : M, fillOp: i === 0 ? 0.8 : 0.18, stroke: i === 0 ? A : M, sw: 1 })
      c.text(603, 166, l('1 из 4 частей', '1 of 4 parts'), A, { size: 12, w: 800 })
      c.text(330, 194, l('ходов для самого запутанного расклада', 'moves for the most tangled arrangement'), M, { size: 11.5, w: 700 })
    },
  },
}
export default scenes
