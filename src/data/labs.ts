// Посадочные страницы интерактивов: текст для поиска и людей. Сам интерактив живёт на отдельном адресе (play)
// и открывается кнопкой; индексируется эта страница, а не холст. Факты — из LABS в seo.ts.
import type { L } from '@/lib/i18n'

export interface LabPage {
  slug: string
  play: string
  playLang?: boolean          // интерактив понимает ?lang=<язык сайта>: кнопка «Открыть» передаёт язык страницы
  name: L<string>
  tagline: L<string>
  description: L<string>      // <meta description>, 140–160 символов
  intro: L<string[]>
  features: L<string[]>
  facts: L<[string, string][]>
}

export const LAB_PAGES: LabPage[] = [
  {
    slug: 'methods-lab',
    play: '/methods-lab/',
    name: { ru: 'Мастерская методов', en: 'Methods workshop' },
    tagline: { ru: '60 приёмов решения задач в 3D, шаг за шагом', en: '60 problem-solving methods in 3D, step by step' },
    description: {
      ru: 'Мастерская методов: 60 приёмов решения математических и алгоритмических задач в 3D, шаг за шагом. На русском и английском, прямо в браузере.',
      en: 'Methods workshop: 60 problem-solving methods from maths and algorithms in step-by-step 3D. In Russian and English, right in the browser.',
    },
    intro: {
      ru: [
        'Шестьдесят приёмов решения математических и алгоритмических задач, каждый показан в 3D и разобран по шагам.',
        'Приёмы собраны из решения задач Project Euler+ на HackerRank, где автор занял 6-е место из примерно 256 000 участников.',
      ],
      en: [
        'Sixty problem-solving methods from maths and algorithms, each shown in 3D and taken step by step.',
        'The methods are drawn from solving Project Euler+ on HackerRank, where the author placed 6th out of about 256,000 participants.',
      ],
    },
    features: {
      ru: ['Для каждого приёма: задача, решение в лоб, что замечаем и как решаем быстрее', 'Наглядное 3D, шаг за шагом', 'Русский и английский интерфейс', 'Работает в браузере, без установки'],
      en: ['For each method: the task, the head-on way, what we notice and how to solve it faster', 'Step-by-step 3D visualisation', 'Russian and English interface', 'Runs in the browser, no installation'],
    },
    facts: {
      ru: [['Приёмов', '60'], ['Формат', '3D в браузере, без установки'], ['Языки', 'русский и английский'], ['Откуда задачи', 'Project Euler+ на HackerRank']],
      en: [['Methods', '60'], ['Format', '3D in the browser, no installation'], ['Languages', 'Russian and English'], ['Where the tasks come from', 'Project Euler+ on HackerRank']],
    },
  },
  {
    slug: 'cayley-graph',
    play: '/cayley-graph/',
    name: { ru: 'Граф головоломки X, E, O', en: 'Graph of the X, E, O puzzle' },
    tagline: { ru: 'Все расстановки ряда карт как граф: раскладки, раскраски, объёмный вид', en: 'Every order of a row of cards as a graph: layouts, colourings, 3D views' },
    description: {
      ru: 'Граф головоломки X, E, O: все расстановки ряда из 4–7 карт, две раскладки, пять раскрасок, путь до порядка и конструктор объёмного вида. В браузере.',
      en: 'Graph of the X, E, O puzzle: every order of a row of 4–7 cards, two layouts, five colourings, the path to sorted order and a 3D view builder. In the browser.',
    },
    intro: {
      ru: [
        'Ряд из n карт и три разрешённых хода — X, E и O. Каждая расстановка ряда — точка графа, каждый ход — связь между двумя точками.',
        'Страница рисует этот граф целиком для рядов из 4–7 карт и показывает, сколько ходов от любой расстановки до порядка. Самое большое такое число — диаметр графа; найти его для любого n — открытая задача проекта People\'s Proof.',
      ],
      en: [
        'A row of n cards and three allowed moves: X, E and O. Every order of the row is a point of the graph, every move is a link between two points.',
        'The page draws the whole graph for rows of 4–7 cards and shows how many moves separate any order from the sorted one. The largest such number is the diameter of the graph; finding it for every n is the open problem of the People\'s Proof project.',
      ],
    },
    features: {
      ru: ['Две раскладки точек: по расстоянию до порядка и по Коксетеру', 'Пять раскрасок и десять видов подсветки, в том числе путь до порядка и самые далёкие точки', 'Конструктор: объёмный вид собирается из 11 шагов — воронка, винт, цилиндр, глобус, тор', 'Настройки сохраняются в браузере'],
      en: ['Two layouts of the points: by distance to sorted order and the Coxeter layout', 'Five colourings and ten highlights, including the path to sorted order and the farthest points', 'Builder: a 3D view is assembled from 11 steps — funnel, screw, cylinder, globe, torus', 'Settings are saved in the browser'],
    },
    facts: {
      ru: [['Длина ряда', '4–7 карт'], ['Точек в графе', 'от 24 до 5 040'], ['Формат', 'в браузере, без установки'], ['Язык', 'русский']],
      en: [['Row length', '4–7 cards'], ['Points in the graph', '24 to 5,040'], ['Format', 'in the browser, no installation'], ['Language', 'Russian']],
    },
  },
  {
    slug: 'fifteen',
    play: '/fifteen/',
    playLang: true,
    name: { ru: 'Пятнашки онлайн', en: 'Fifteen puzzle online' },
    tagline: { ru: 'Модель пятнашек: доска 2×3 и карта всех её раскладок, доска 4×4 и счёт беспорядков', en: 'A fifteen puzzle model: a 2×3 board with a map of every arrangement, a 4×4 board with an inversion count' },
    description: {
      ru: 'Пятнашки онлайн: двигайте фишки и смотрите, где вы на карте всех 720 раскладок доски 2×3. Видно, почему 14 и 15 не переставить ходами. В браузере.',
      en: 'Fifteen puzzle online: slide tiles and see where you are on the map of all 720 arrangements of a 2×3 board, and why 14 and 15 cannot be swapped.',
    },
    intro: {
      ru: [
        'Двигайте фишки маленьких пятнашек 2×3: нажмите на фишку рядом с пустой клеткой, и она сдвинется.',
        'Справа карта всех 720 раскладок: белая точка — вы. Карта распадается на две части по 360, и ходом из одной в другую не попасть. На второй вкладке доска 4×4 и счёт беспорядков, по которому половину узнают без карты.',
      ],
      en: [
        'Slide the tiles of a small 2×3 fifteen puzzle: click a tile next to the empty cell and it moves.',
        'On the right is a map of all 720 arrangements, with a white dot for you. The map falls into two parts of 360, and no move leads from one to the other. The second tab has a 4×4 board and an inversion count that tells the half without a map.',
      ],
    },
    features: {
      ru: ['Карта всех 720 раскладок доски 2×3 и ваш путь по ней', 'Сколько ходов осталось до сборки', 'Кнопка «Вынуть и поменять 1 и 2» переносит на другую часть карты', 'Вкладка 4×4: беспорядки, строка пустой клетки и их сумма'],
      en: ['A map of all 720 arrangements of a 2×3 board and your path on it', 'How many moves are left to solve', 'The “Take out and swap 1 and 2” button moves you to the other part of the map', 'The 4×4 tab: inversions, the row of the empty cell and their sum'],
    },
    facts: {
      ru: [['Доски', '2×3 с картой и 4×4'], ['Раскладок 2×3', '720: две части по 360'], ['Формат', 'в браузере, без установки'], ['Языки', '7: русский, английский, испанский, французский, грузинский, тайский, вьетнамский']],
      en: [['Boards', '2×3 with a map and 4×4'], ['2×3 arrangements', '720: two parts of 360'], ['Format', 'in the browser, no installation'], ['Languages', '7: Russian, English, Spanish, French, Georgian, Thai, Vietnamese']],
    },
  },
  {
    slug: 'hanoi',
    play: '/hanoi/',
    playLang: true,
    name: { ru: 'Ханойская башня онлайн', en: 'Tower of Hanoi online' },
    tagline: { ru: 'Игра и карта всех положений башни рядом', en: 'The game and a map of every tower position side by side' },
    description: {
      ru: 'Ханойская башня онлайн: 3–7 колец, подсказка хода и карта всех положений, на которой виден ваш путь и кратчайший путь до цели. В браузере.',
      en: 'Tower of Hanoi online: 3–7 rings, a move hint and a map of every position showing your path and the shortest way to the goal. In the browser.',
    },
    intro: {
      ru: [
        'Перенесите башню на правый стержень: за ход — одно верхнее кольцо, класть можно только на большее кольцо или на пустой стержень.',
        'Справа — карта всех положений башни: точка — положение, линия — ход. На ней видно, где вы сейчас, каким путём шли и сколько ходов осталось до цели без ошибок.',
      ],
      en: [
        'Move the tower to the right peg: one top ring per move, and a ring may only go onto a larger ring or an empty peg.',
        'On the right is a map of every tower position: a dot is a position, a line is a move. It shows where you are, the path you took and how many moves remain without mistakes.',
      ],
    },
    features: {
      ru: ['От 3 до 7 колец', 'Кнопка «Подсказать ход» делает ход по кратчайшему пути', 'Счётчик: ходов сделано, меньше нельзя, до цели без ошибок', 'Карта всех положений с вашим путём'],
      en: ['3 to 7 rings', 'The “Suggest a move” button makes a move along the shortest path', 'Counters: moves made, fewest possible, moves left without mistakes', 'A map of every position with your path'],
    },
    facts: {
      ru: [['Колец', '3–7'], ['Положений на карте', 'от 27 до 2 187'], ['Формат', 'в браузере, без установки'], ['Языки', '7: русский, английский, испанский, французский, грузинский, тайский, вьетнамский']],
      en: [['Rings', '3–7'], ['Positions on the map', '27 to 2,187'], ['Format', 'in the browser, no installation'], ['Languages', '7: Russian, English, Spanish, French, Georgian, Thai, Vietnamese']],
    },
  },
]

export const labPage = (slug: string) => LAB_PAGES.find((x) => x.slug === slug)
