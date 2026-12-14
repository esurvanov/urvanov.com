import { POSTS, type Post } from '@/data/blog'
import { localHref, tr, withSlash, type L, type Lang } from '@/lib/i18n'

// Глоссарий: наборы терминов. Термин = страница /materials/glossary/<slug>/.
// `match` — фрагменты регулярных выражений (без границ слова): по ним термин находится в тексте статей,
// из первого вхождения в статье делается ссылка на термин, а сама статья попадает в список «Где встречается».
export interface Term {
  slug: string
  name: L
  /** Расшифровка или короткий синоним: показывается рядом с названием */
  aka?: L
  /** 2–3 предложения: что это и зачем */
  def: L
  match: L<string[]>
  /** Слаги родственных терминов */
  related: string[]
  /** Совпадение с учётом регистра: найденный в тексте фрагмент должен начинаться ровно так (Helm, Helm-чартами) (ReAct и React — разные термины, а поиск по `match` не различает регистр) */
  exact?: string
  /** Свой заголовок и описание для поиска вместо шаблонных (описание до ~160 знаков) */
  seo?: { title: L; description: L }
  /** Пояснения к экранам схемы: i-й текст идёт под i-й схемой (основная, затем `slug/2`, `slug/3`…) */
  screens?: L[]
  /** Ссылка «Подробнее» на статью блога: slug поста и подпись */
  more?: { post: string; label: L }
  /** Ещё статьи под нишевые запросы термина — вторичными ссылками рядом с «Подробнее» */
  also?: { post: string; label: L }[]
  /** Состав: список терминов-частей с первой фразой определения */
  parts?: { title: L; slugs: string[] }
  /** Короткие пояснения текстом: заголовок раздела и пункты «название — пара фраз» */
  notes?: { title: L; items: { name: L; text: L }[] }
  /** Частые вопросы под запросы из поиска: карточки «вопрос — ответ» и разметка FAQPage */
  faq?: { q: L; a: L }[]
  /** Внешний первоисточник: стандарт, сайт методологии */
  source?: { url: string; label: L }
  /** Собственный сайт или страница про термин (рядом с источником) */
  site?: { url: string; label: L }
  /** Ещё внешние страницы про термин (рядом с источником) */
  sites?: { url: string; label: L }[]
  /** Таблица свойств: столбцы — варианты, строки — [свойство, значение для каждого столбца] */
  table?: { title: L; head: L<string[]>; rows: L<string[]>[] }
  /** Таблица сравнения: заголовок и строки [что сравниваем, левый, правый] */
  compare?: { title: L; head: L<string[]>; rows: L<string[]>[]; /** В русской версии вместо таблицы — ссылка на статью, где она живёт: два материала не делят один запрос */ movedRu?: { post: string; label: string }; /** Термины столбцов: заголовок становится ссылкой */ headSlugs?: string[]; /** Названия строк тоже со ссылками на термины (например, компании) */ linkRows?: boolean }
  /** Матрица свойств: строки [свойство, ...значения]; значение: yes — есть, part — использует, но не задаёт, no — нет */
  matrix?: { title: L; head: L<string[]>; rows: L<string[]>[]; legend: L; /** Слаги терминов для каждой строки; название строки делится по «, » */ slugs?: string[][]; /** Термин для строки без замены подписи */ rowSlugs?: (string | null)[]; /** Термины для столбцов */ headSlugs?: string[] }
}

const Y = 'yes', N = 'no'

// Агенты для кода: умения общие (верхние строки), различаются местом работы, моделями и открытостью
const CODING_MATRIX: NonNullable<Term['matrix']> = {
  title: { ru: 'Что общего и чем отличаются', en: 'What they share and how they differ' },
  head: { ru: ['Claude Code', 'Codex', 'Cursor', 'Hermes'], en: ['Claude Code', 'Codex', 'Cursor', 'Hermes'] },
  headSlugs: ['claude-code', 'codex', 'cursor', 'hermes-agent'],
  rowSlugs: ['ai-agent', 'agents-md', 'ide', 'terminal', 'cloud-agent', 'llm', null],
  legend: { ru: '✓ есть · ✗ нет', en: '✓ has · ✗ none' },
  rows: [
    { ru: ['Правит код, запускает команды', Y, Y, Y, Y], en: ['Edits code, runs commands', Y, Y, Y, Y] },
    { ru: ['Файл правил', Y, Y, Y, Y], en: ['Rules file', Y, Y, Y, Y] },
    { ru: ['Свой редактор', N, N, Y, N], en: ['Own editor', N, N, Y, N] },
    { ru: ['Терминал', Y, Y, Y, Y], en: ['Terminal', Y, Y, Y, Y] },
    { ru: ['Задачи в облаке', Y, Y, Y, N], en: ['Tasks in the cloud', Y, Y, Y, N] },
    { ru: ['Модели разных компаний', N, N, Y, Y], en: ['Models from several vendors', N, N, Y, Y] },
    { ru: ['Ваш сервер', N, N, N, Y], en: ['Your own server', N, N, N, Y] },
  ],
}
const AGENT_MATRIX: NonNullable<Term['matrix']> = {
  title: { ru: 'Из чего состоит ИИ-агент', en: 'What an AI agent is made of' },
  head: { ru: ['Нейросеть (LLM)', 'Харнесс', 'ИИ-агент'], en: ['LLM', 'Harness', 'AI agent'] },
  headSlugs: ['llm', 'harness', 'ai-agent'],
  legend: { ru: 'Архитектура LLM-агента: нейросеть + харнесс (цикл, инструменты, контекст, правила, проверки). ✓ есть · ✗ нет', en: 'LLM agent architecture: LLM + harness (loop, tools, context, rules, checks). ✓ has · ✗ none' },
  rows: [
    { ru: ['LLM', Y, N, Y], en: ['LLM', Y, N, Y] },
    { ru: ['Цикл', N, Y, Y], en: ['Loop', N, Y, Y] },
    { ru: ['Тулы', N, Y, Y], en: ['Tools', N, Y, Y] },
    { ru: ['MCP-подключения', N, Y, Y], en: ['MCP connections', N, Y, Y] },
    { ru: ['Контекст', N, Y, Y], en: ['Context', N, Y, Y] },
    { ru: ['Память', N, Y, Y], en: ['Memory', N, Y, Y] },
    { ru: ['Рулы, библия, скиллы', N, Y, Y], en: ['Rules, bible, skills', N, Y, Y] },
    { ru: ['Права на тулы', N, Y, Y], en: ['Permissions on tools', N, Y, Y] },
    { ru: ['Песочница', N, Y, Y], en: ['Sandbox', N, Y, Y] },
    { ru: ['Хуки', N, Y, Y], en: ['Hooks', N, Y, Y] },
    { ru: ['Статические проверки', N, Y, Y], en: ['Static checks', N, Y, Y] },
    { ru: ['Human-in-the-loop', N, Y, Y], en: ['Human-in-the-loop', N, Y, Y] },
    { ru: ['Оркестрация', N, Y, Y], en: ['Orchestration', N, Y, Y] },
    { ru: ['Логи и трассировка', N, Y, Y], en: ['Logs and tracing', N, Y, Y] },
  ],
  slugs: [['llm'], ['agent-loop'], ['tool'], ['mcp'], ['context'], ['memory'], ['claude-md', 'bible', 'agent-skills'], ['permissions'], ['sandbox'], ['hooks'], ['checks'], ['human-in-the-loop'], ['orchestration'], ['tracing']],
}

export interface TermSet {
  slug: string
  icon: 'all' | 'harness' | 'specs' | 'prompts' | 'links' | 'research' | 'code' | 'tests'
  name: L
  hint: L
  /** Раздел глоссария: наборы одного раздела идут подряд и показываются под общим заголовком */
  group: { id: string; name: L }
  terms: Term[]
}

export const TERM_SETS: TermSet[] = [
  {
    slug: 'agents',
    icon: 'all',
    name: { ru: 'Агенты и инструменты', en: 'Agents and tools' },
    hint: { ru: 'Кто выполняет работу и в чём', en: 'Who does the work and where' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'ai-agent',
        name: { ru: 'ИИ-агент', en: 'AI agent' },
        aka: { ru: 'AI-агент, LLM-агент, агентный ИИ', en: 'LLM agent, agentic AI' },
        def: {
          ru: 'ИИ-агент (LLM-агент, агентный ИИ) — программа, в которой нейросеть (LLM) работает внутри харнесса: сама выбирает шаги, читает файлы, запускает команды, вызывает инструменты и проверяет результат прямо в вашей среде. Пример: Claude Code получает задачу «почини падающий тест», сам читает код, вносит правку, запускает тесты и повторяет, пока тест не пройдёт.',
          en: 'An AI agent (LLM agent, agentic AI) is a program where an LLM works inside a harness: it picks its own steps, reads files, runs commands, calls tools and checks the result right inside your environment. Example: Claude Code gets the task “fix the failing test”, reads the code, makes an edit, runs the tests and repeats until the test passes.',
        },
        match: { ru: ['ИИ-агент\\p{L}*', 'AI-агент\\p{L}*', 'агент\\p{L}*', 'ИИ', '(?<!(?:Alice|JetBrains|Apple|Google|Meta|Microsoft|Yandex|Fission) )AI', 'искусственн\\p{L}* интеллект\\p{L}*'], en: ['AI agents?', 'coding agents?', 'agents?', '(?<!(?:Alice|JetBrains|Apple|Google|Meta|Microsoft|Yandex|Fission) )AI', 'artificial intelligence'] },
        related: ['llm', 'harness', 'agent-loop', 'tool', 'claude-code'],
        faq: [
          { q: { ru: 'Чем ИИ-агент отличается от чат-бота?', en: 'How is an AI agent different from a chatbot?' }, a: { ru: 'Чат-бот отвечает текстом. ИИ-агент сам выбирает шаги, читает файлы, запускает команды и проверяет результат в вашей среде.', en: 'A chatbot answers with text. An AI agent picks its own steps, reads files, runs commands and checks the result in your environment.' } },
          { q: { ru: 'Как устроен ИИ-агент?', en: 'How is an AI agent built?' }, a: { ru: 'Нейросеть (LLM) работает внутри харнесса: модель думает, а харнесс даёт ей инструменты, права и проверки.', en: 'A neural network (LLM) works inside a harness: the model reasons, and the harness gives it tools, permissions and checks.' } },
        ],
        source: { url: 'https://www.anthropic.com/engineering/building-effective-agents', label: { ru: 'Anthropic: как строить эффективных агентов', en: 'Anthropic: Building effective agents' } },
        seo: {
          title: { ru: 'ИИ-агент (LLM-агент): что это и как устроен — нейросеть + харнесс', en: 'AI agent (LLM agent) = LLM + harness: what it is' },
          description: {
            ru: 'ИИ-агент — программа, где нейросеть работает внутри харнесса и сама доводит задачу до результата. Архитектура LLM-агента в одной таблице и примеры: Claude Code, Codex, Cursor.',
            en: 'An AI agent is a program where an LLM works inside a harness and drives the task to a result. LLM agent architecture in one table, plus examples: Claude Code, Codex, Cursor.',
          },
        },
        parts: { title: { ru: 'Примеры ИИ-агентов', en: 'AI agent examples' }, slugs: ['claude-code', 'codex', 'cursor', 'hermes-agent', 'yandex'] },
        more: { post: 'ai-agent-llm-harness', label: { ru: 'Чем ИИ-агент отличается от ассистента, чата, чат-бота и нейросети', en: 'AI agent = LLM + harness: LLM vs harness vs agent' } },
        matrix: AGENT_MATRIX,
      },
      {
        slug: 'human-in-the-loop',
        name: { ru: 'Human-in-the-loop', en: 'Human in the loop' },
        aka: { ru: 'человек в контуре, человек в цикле, HITL', en: 'HITL, human approval' },
        def: {
          ru: 'Human-in-the-loop (HITL; перевод — «человек в контуре», дословно «человек в цикле») — принцип и концепция, по которым агент не завершает работу сам: на важных шагах решение принимает человек. Типичные точки остановки: выдать права, записать в рабочую систему, принять результат. Рядом есть human-on-the-loop: агент идёт без остановок, человек смотрит журнал его действий и может прервать работу.',
          en: 'Human in the loop (HITL) means the agent does not finish on its own: at the important steps it waits for a person’s approval. Typical stopping points: granting permissions, writing to a live system, accepting the result. Next to it is human on the loop: the agent runs without stops, and a person watches its action log and can interrupt the work.',
        },
        match: { ru: ['human-in-the-loop', 'human in the loop', 'человек\\p{L}* в контуре', 'HITL'], en: ['human-in-the-loop', 'human in the loop', 'HITL'] },
        related: ['ai-agent', 'harness', 'permissions', 'test-stand'],
        faq: [
          { q: { ru: 'Human in the loop — что это?', en: 'What is human in the loop?' }, a: { ru: 'Принцип, по которому агент не завершает работу сам: на важных шагах решение принимает человек.', en: 'A principle where the agent does not finish the work on its own: a person makes the decision at key steps.' } },
          { q: { ru: 'Где агент ждёт решения человека?', en: 'Where does the agent wait for a person?' }, a: { ru: 'Обычно перед выдачей прав, записью в рабочую систему и приёмом результата.', en: 'Usually before granting permissions, writing to a live system and accepting the result.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Human-in-the-loop', label: { ru: 'Википедия: Human-in-the-loop', en: 'Wikipedia: Human-in-the-loop' } },
        seo: {
          title: { ru: 'Human in the loop (человек в контуре): что означает принцип и где ИИ-агент ждёт решения', en: 'Human in the loop (HITL) for AI agents: where the agent stops for approval' },
          description: {
            ru: 'Что означает human in the loop (HITL): перевод, принцип и концепция «человек в контуре» — ИИ-агент на важных шагах ждёт решения человека. Где ставить остановки и чем это отличается от human on the loop.',
            en: 'What human in the loop means for AI agents: at the important steps the agent waits for a person’s decision. Where to put approval points and how it differs from human on the loop.',
          },
        },
        compare: {
          title: { ru: 'Сколько решает человек', en: 'How much the person decides' },
          head: { ru: ['Human-in-the-loop', 'Human-on-the-loop', 'Без человека'], en: ['Human in the loop', 'Human on the loop', 'No human'] },
          rows: [
            { ru: ['Кто решает на важном шаге', 'человек подтверждает', 'агент, человек следит', 'агент'], en: ['Who decides at an important step', 'the person approves', 'the agent; the person watches', 'the agent'] },
            { ru: ['Когда человек вмешивается', 'на каждой точке остановки', 'когда видит, что что-то не так', 'никогда'], en: ['When the person steps in', 'at every stopping point', 'when something looks wrong', 'never'] },
            { ru: ['Пример для агента', 'запрос «разрешить запись в базу?»', 'агент работает, вы смотрите журнал и можете остановить', 'агент в песочнице на тестовом стенде'], en: ['Example for an agent', 'a prompt “allow writing to the database?”', 'the agent works, you watch the log and can stop it', 'an agent in a sandbox on staging'] },
            { ru: ['Где уместно', 'рабочие системы, деньги, чужие данные', 'долгие задачи с понятными рисками', 'то, что легко откатить'], en: ['Where it fits', 'live systems, money, other people’s data', 'long tasks with known risks', 'anything easy to roll back'] },
          ],
        },
      },
      {
        slug: 'llm',
        name: { ru: 'LLM', en: 'LLM' },
        aka: { ru: 'большая языковая модель, LLM-модель, языковая модель', en: 'large language model, LLM model' },
        def: {
          ru: 'LLM (large language model, большая языковая модель) — в IT так называют нейросеть, обученная на больших объёмах текста и кода, которая продолжает текст по запросу; текст она читает и пишет токенами. Сама только отвечает; чтобы действовать в вашей среде, ей нужен харнесс, а модель вместе с харнессом и есть агент.',
          en: 'An LLM (large language model) is a neural network trained on large volumes of text and code that continues text from a prompt; it reads and writes text in tokens. On its own it only replies; to act in your environment it needs a harness, and a model together with a harness is an agent.',
        },
        match: { ru: ['LLM', 'языков\\p{L}* модел\\p{L}*'], en: ['LLMs?', 'language models?'] },
        related: ['ai-agent', 'prompt', 'token', 'context', 'hallucination'],
        faq: [
          { q: { ru: 'LLM — что это в IT?', en: 'What does LLM mean in IT?' }, a: { ru: 'Большая языковая модель (large language model): нейросеть, обученная на больших объёмах текста и кода, которая продолжает текст по запросу.', en: 'A large language model: a neural network trained on large amounts of text and code that continues text on request.' } },
          { q: { ru: 'Чем LLM отличается от ИИ-агента?', en: 'How is an LLM different from an AI agent?' }, a: { ru: 'Модель сама только отвечает текстом. Чтобы действовать в вашей среде, ей нужен харнесс, а модель вместе с харнессом и есть агент.', en: 'A model on its own only answers with text. To act in your environment it needs a harness, and the model plus the harness is the agent.' } },
          { q: { ru: 'Как правильно: a LLM или an LLM?', en: 'Is it a LLM or an LLM?' }, a: { ru: 'Пишут an LLM: аббревиатуру читают по буквам, и первая буква звучит как «эл».', en: 'It is an LLM: the abbreviation is read letter by letter, and the first letter sounds like “el”.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Large_language_model', label: { ru: 'Википедия: большая языковая модель', en: 'Wikipedia: Large language model' } },
        seo: {
          title: { ru: 'LLM — большая языковая модель: что это простыми словами', en: 'LLM meaning: what a large language model is, in plain words' },
          description: {
            ru: 'LLM (большая языковая модель) читает и пишет текст токенами и сама только отвечает; с харнессом становится ИИ-агентом. Примеры: GPT, Claude, DeepSeek, Alice AI.',
            en: 'An LLM (large language model) reads and writes text in tokens and only replies on its own; with a harness it becomes an AI agent. E.g. GPT, Claude, DeepSeek.',
          },
        },
        compare: {
          title: { ru: 'Примеры LLM: кто делает и какие агенты на них работают', en: 'LLM examples: who makes them and which agents run on them' },
          head: { ru: ['Модели (LLM)', 'Агенты и инструменты на них'], en: ['Models (LLMs)', 'Agents and tools on top'] },
          linkRows: true,
          rows: [
            { ru: ['OpenAI', 'GPT', 'ChatGPT, Codex'], en: ['OpenAI', 'GPT', 'ChatGPT, Codex'] },
            { ru: ['Anthropic', 'Claude: Opus, Sonnet, Haiku', 'Claude, Claude Code, Claude in Chrome'], en: ['Anthropic', 'Claude: Opus, Sonnet, Haiku', 'Claude, Claude Code, Claude in Chrome'] },
            { ru: ['Anysphere', 'Composer', 'Cursor (там же модели других компаний)'], en: ['Anysphere', 'Composer', 'Cursor (with other vendors’ models too)'] },
            { ru: ['DeepSeek', 'серии V и R', 'свой чат и API; подключают к агентам через API'], en: ['DeepSeek', 'the V and R series', 'its own chat and API; plugged into agents through the API'] },
            { ru: ['Яндекс', 'Alice AI (раньше YandexGPT)', 'ассистент и корпоративный агент Alice AI Pro'], en: ['Yandex', 'Alice AI (formerly YandexGPT)', 'the assistant and the Alice AI Pro business agent'] },
            { ru: ['Nous Research', 'Hermes', 'Hermes Agent (работает и с моделями других компаний)'], en: ['Nous Research', 'Hermes', 'Hermes Agent (works with other vendors’ models too)'] },
          ],
        },
      },
      {
        slug: 'ide',
        name: { ru: 'IDE', en: 'IDE' },
        aka: { ru: 'среда разработки, интегрированная среда разработки, IDE с ИИ, IDE со встроенным ИИ', en: 'integrated development environment, AI IDE, AI-native IDE' },
        def: {
          ru: 'IDE — программа, в которой пишут код: редактор, подсказки, отладчик и запуск проекта в одном окне. VS Code и JetBrains — типичные примеры. Агенты встраиваются в IDE расширениями и показывают правки прямо в файлах. IDE с ИИ (AI IDE) — среда, где агент встроен с самого начала, как в Cursor. Тот же агент может работать и без IDE — в терминале (CLI), как Claude Code и Codex.',
          en: 'IDE is the program where code is written: editor, hints, debugger and project launcher in one window. VS Code and JetBrains are typical examples. Agents plug into an IDE through extensions and show edits right in the files. An AI IDE (AI-native IDE) is one where the agent is built in from the start, as in Cursor, a VS Code fork. The alternative is a CLI agent in the terminal, like Claude Code and Codex.',
        },
        match: { ru: ['IDE'], en: ['IDEs?'] },
        related: ['vs-code', 'jetbrains', 'terminal', 'cursor', 'claude-code', 'visual-studio'],
        faq: [
          { q: { ru: 'IDE — что это в программировании?', en: 'What is an IDE in programming?' }, a: { ru: 'Программа, в которой пишут код: редактор, подсказки, отладчик и запуск проекта в одном окне. Примеры — VS Code и JetBrains.', en: 'The program where code is written: editor, hints, debugger and project launcher in one window. Examples are VS Code and JetBrains.' } },
          { q: { ru: 'Что такое AI IDE?', en: 'What is an AI IDE?' }, a: { ru: 'Среда, где ИИ-агент встроен с самого начала, как в Cursor.', en: 'An environment with an AI agent built in from the start, like Cursor.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Integrated_development_environment', label: { ru: 'Википедия: среда разработки', en: 'Wikipedia: Integrated development environment' } },
        seo: {
          title: { ru: 'IDE: что это в программировании — среда разработки и IDE с ИИ-агентом', en: 'AI IDE vs CLI agent: what an AI IDE is and how agents work in VS Code and JetBrains' },
          description: {
            ru: 'IDE (интегрированная среда разработки) — программа, где пишут код: редактор, отладчик, запуск. Чем обычная IDE отличается от IDE со встроенным ИИ и от агента в терминале: VS Code и JetBrains с расширениями, Cursor, Claude Code и Codex.',
            en: 'What an AI IDE is: an IDE with a built-in agent, like Cursor, a VS Code fork. AI IDE vs a CLI agent in the terminal (Claude Code, Codex) vs VS Code and JetBrains with agent extensions.',
          },
        },
        notes: {
          title: { ru: 'Обычная IDE, IDE с ИИ и агент в терминале', en: 'Plain IDE vs AI IDE vs CLI agent' },
          items: [
            { name: { ru: 'Обычная IDE', en: 'Plain IDE' }, text: { ru: 'VS Code, JetBrains. Код пишете вы, среда подсказывает и запускает.', en: 'VS Code, JetBrains. You write the code; the environment hints and runs it.' } },
            { name: { ru: 'IDE + расширение агента', en: 'IDE + agent extension' }, text: { ru: 'VS Code или JetBrains с Claude Code или Codex. Агент ставится отдельно, пишет код по вашей задаче на моделях своей компании, вы смотрите правки в файлах.', en: 'VS Code or JetBrains with Claude Code or Codex. The agent is installed separately, writes code from your task on its vendor’s models, and you review edits in the files.' } },
            { name: { ru: 'IDE с ИИ', en: 'AI IDE' }, text: { ru: 'Cursor. Агент — часть самой программы, модели выбираете из разных компаний.', en: 'Cursor. The agent is part of the program itself, and you pick models from several vendors.' } },
            { name: { ru: 'Агент в терминале (CLI)', en: 'CLI agent' }, text: { ru: 'Claude Code, Codex CLI. Отдельная программа, IDE не нужна; правки смотрите в своём редакторе или в git.', en: 'Claude Code, Codex CLI. A separate program, no IDE needed; you review edits in your editor or in git.' } },
          ],
        },
      },
      {
        slug: 'vs-code',
        name: { ru: 'VS Code', en: 'VS Code' },
        aka: { ru: 'Visual Studio Code', en: 'Visual Studio Code' },
        def: {
          ru: 'VS Code (Visual Studio Code) — бесплатный редактор кода от Microsoft с открытым исходным кодом. Возможности в нём добавляются расширениями, в том числе ИИ-агентами: GitHub Copilot, Claude Code, Codex, Cline. На его основе сделан Cursor.',
          en: 'VS Code (Visual Studio Code) is a free, open-source code editor from Microsoft. Features are added with extensions, including AI agents: GitHub Copilot, Claude Code, Codex, Cline. Cursor is built on top of it.',
        },
        match: { ru: ['VS Code', 'Visual Studio Code'], en: ['VS Code', 'Visual Studio Code'] },
        related: ['ide', 'microsoft', 'cursor', 'jetbrains', 'visual-studio'],
        faq: [
          { q: { ru: 'Какие ИИ-агенты работают в VS Code?', en: 'Which AI agents work in VS Code?' }, a: { ru: 'GitHub Copilot, Claude Code, Codex, Cline и другие: они ставятся как расширения.', en: 'GitHub Copilot, Claude Code, Codex, Cline and others: they install as extensions.' } },
          { q: { ru: 'Чем VS Code отличается от Cursor?', en: 'How is VS Code different from Cursor?' }, a: { ru: 'Cursor сделан на основе VS Code и в нём агент встроен с самого начала. В VS Code агента добавляют расширением.', en: 'Cursor is built on VS Code with the agent built in from the start. In VS Code an agent is added as an extension.' } },
        ],
        source: { url: 'https://code.visualstudio.com/', label: { ru: 'Официальный сайт VS Code', en: 'VS Code official site' } },
        seo: {
          title: { ru: 'VS Code: что это — редактор Microsoft и ИИ-агенты в нём', en: 'What is VS Code: Microsoft’s editor and the AI agents in it' },
          description: {
            ru: 'VS Code — бесплатный редактор кода от Microsoft. ИИ-агенты в нём: GitHub Copilot, Claude Code, Codex, Cline; какие бесплатные, как подключить Claude.',
            en: 'VS Code is Microsoft’s free code editor. AI agents that run in it: GitHub Copilot, Claude Code, Codex, Cline; which are free, how Claude works there.',
          },
        },
        notes: {
          title: { ru: 'ИИ-агенты для VS Code', en: 'AI agents for VS Code' },
          items: [
            { name: { ru: 'GitHub Copilot', en: 'GitHub Copilot' }, text: { ru: 'встроен в VS Code от Microsoft, есть режим агента и бесплатный тариф с лимитами.', en: 'built into VS Code by Microsoft, with an agent mode and a free tier with limits.' } },
            { name: { ru: 'Claude Code', en: 'Claude Code' }, text: { ru: 'расширение от Anthropic: тот же агент, что в терминале, по подписке Claude или оплате по API.', en: 'an extension from Anthropic: the same agent as in the terminal, on a Claude plan or pay-as-you-go API.' } },
            { name: { ru: 'Codex', en: 'Codex' }, text: { ru: 'расширение от OpenAI, входит в тарифы ChatGPT.', en: 'an extension from OpenAI, included in ChatGPT plans.' } },
            { name: { ru: 'Cline', en: 'Cline' }, text: { ru: 'открытое бесплатное расширение: подключаете свой ключ любой модели, платите только за неё.', en: 'a free open-source extension: you plug in your own key for any model and pay only for the model.' } },
            { name: { ru: 'GigaCode', en: 'GigaCode' }, text: { ru: 'агент от Сбера с расширением для VS Code.', en: 'Sber’s agent with a VS Code extension.' } },
            { name: { ru: 'Cursor', en: 'Cursor' }, text: { ru: 'отдельный редактор на основе VS Code со встроенным агентом; ставится вместо VS Code, расширения VS Code в нём работают.', en: 'a separate editor built on VS Code with a built-in agent; you install it instead of VS Code, and VS Code extensions work in it.' } },
            { name: { ru: 'Visual Studio', en: 'Visual Studio' }, text: { ru: 'отдельная среда разработки Microsoft, не путать с VS Code; в ней тот же GitHub Copilot с режимом агента, на бесплатном тарифе — с месячным лимитом.', en: 'a separate Microsoft IDE, not VS Code; it has the same GitHub Copilot with agent mode, with a monthly limit on the free plan.' } },
          ],
        },
      },
      {
        slug: 'visual-studio',
        name: { ru: 'Visual Studio', en: 'Visual Studio' },
        aka: { ru: 'Visual Studio 2026, Visual Studio 2022, студия, VS (не VS Code)', en: 'Visual Studio 2026, Visual Studio 2022, VS IDE (not VS Code)' },
        exact: 'Visual Studio',
        def: {
          ru: 'Visual Studio — полноценная среда разработки Microsoft для Windows, где приложение пишут, собирают, отлаживают, тестируют и выкладывают в одной программе; не путать с VS Code, это отдельный лёгкий редактор. Подходит для больших решений на C#, C++ и .NET, например для программы под Windows или сайта на ASP.NET. В ней работает GitHub Copilot, включая режим агента: он правит файлы, запускает команды и смотрит на результаты сборки и тестов. Есть бесплатная версия Community.',
          en: 'Visual Studio is Microsoft’s full integrated development environment for Windows, where an app is written, built, debugged, tested and deployed in one program; not to be confused with VS Code, which is a separate lightweight editor. It suits large C#, C++ and .NET solutions, for example a Windows program or an ASP.NET site. GitHub Copilot works in it, including agent mode: it edits files, runs commands and reads build and test results. A free Community edition exists.',
        },
        match: { ru: ['Visual Studio(?! Code)'], en: ['Visual Studio(?! Code)'] },
        related: ['vs-code', 'ide', 'microsoft', 'github-copilot', 'jetbrains', 'mcp'],
        faq: [
          { q: { ru: 'Visual Studio и VS Code — это одно и то же?', en: 'Are Visual Studio and VS Code the same thing?' }, a: { ru: 'Нет. Visual Studio — большая среда разработки для Windows, VS Code — лёгкий кросс-платформенный редактор кода; названия похожи, программы разные.', en: 'No. Visual Studio is a large IDE for Windows, VS Code is a lightweight cross-platform code editor; the names are similar, the programs are different.' } },
          { q: { ru: 'Visual Studio бесплатная?', en: 'Is Visual Studio free?' }, a: { ru: 'Версия Community бесплатна для отдельных разработчиков, студентов, авторов открытого кода и учебных классов; небольшим организациям — до пяти пользователей. Крупным компаниям (больше 250 компьютеров или 1 млн долларов выручки в год) вне открытого кода и учёбы нужны Professional или Enterprise.', en: 'The Community edition is free for individual developers, students, open-source contributors and classrooms, and for small organizations up to five users. Large companies (more than 250 PCs or $1 million in yearly revenue) need Professional or Enterprise outside open-source and academic use.' } },
          { q: { ru: 'Есть ли в Visual Studio ИИ-агент?', en: 'Does Visual Studio have an AI agent?' }, a: { ru: 'Да: GitHub Copilot с режимом агента, начиная с Visual Studio 2022 версии 17.14. Для входа нужен аккаунт GitHub; на бесплатном тарифе Copilot действует месячный лимит.', en: 'Yes: GitHub Copilot with agent mode, starting from Visual Studio 2022 version 17.14. You sign in with a GitHub account; the free Copilot plan has a monthly limit.' } },
          { q: { ru: 'На каких системах работает Visual Studio?', en: 'Which systems does Visual Studio run on?' }, a: { ru: 'По документации Microsoft, Visual Studio доступна для Windows. Для других систем Microsoft предлагает VS Code.', en: 'Per Microsoft docs, Visual Studio is available for Windows. For other systems Microsoft points to VS Code.' } },
        ],
        source: { url: 'https://learn.microsoft.com/en-us/visualstudio/get-started/visual-studio-ide', label: { ru: 'Microsoft Learn: что такое Visual Studio', en: 'Microsoft Learn: What is Visual Studio' } },
        seo: {
          title: { ru: 'Visual Studio: что это, чем отличается от VS Code, Community и Copilot', en: 'Visual Studio vs VS Code: what it is, Community edition and Copilot agent' },
          description: {
            ru: 'Visual Studio — среда разработки Microsoft для Windows, не VS Code. Чем они отличаются, кому бесплатна версия Community и как в ней работает агент GitHub Copilot.',
            en: 'Visual Studio is Microsoft’s Windows IDE, not VS Code. How they differ, who gets Community free and how the GitHub Copilot agent works in it.',
          },
        },
        compare: {
          title: { ru: 'Visual Studio и VS Code: не путать', en: 'Visual Studio vs VS Code: do not mix them up' },
          head: { ru: ['Visual Studio', 'VS Code'], en: ['Visual Studio', 'VS Code'] },
          headSlugs: ['visual-studio', 'vs-code'],
          rows: [
            { ru: ['Что это', 'полная среда разработки', 'лёгкий редактор кода с расширениями'], en: ['What it is', 'a full IDE', 'a lightweight code editor with extensions'] },
            { ru: ['Системы', 'Windows', 'разные системы'], en: ['Systems', 'Windows', 'several systems'] },
            { ru: ['Цена', 'Community бесплатна на условиях, остальные платные', 'бесплатный'], en: ['Price', 'Community free under conditions, others paid', 'free'] },
            { ru: ['Для чего', 'большие решения на .NET и C++, сборка, отладка, тесты', 'правка кода на любых языках'], en: ['Best for', 'large .NET and C++ solutions, build, debug, tests', 'editing code in any language'] },
            { ru: ['ИИ-агент', 'GitHub Copilot, режим агента', 'GitHub Copilot и другие расширения'], en: ['AI agent', 'GitHub Copilot, agent mode', 'GitHub Copilot and other extensions'] },
          ],
        },
      },
      {
        slug: 'terminal',
        name: { ru: 'Терминал', en: 'Terminal' },
        aka: { ru: 'командная строка, CLI, интерфейс командной строки', en: 'command line, CLI' },
        def: {
          ru: 'Терминал — окно, где команды вводят текстом; по-английски это CLI — интерфейс командной строки. CLI-агент работает прямо в терминале: видит те же файлы и программы, что и вы, и запускает их сам — тесты, сборку, git. Например, Claude Code и Codex CLI, а бесплатный открытый — OpenCode. Доступ ограничивают правилами разрешений.',
          en: 'A terminal is a window where commands are typed as text, also called the CLI (command-line interface). An AI CLI agent works right in the terminal: it sees the same files and programs you do and runs them itself — tests, builds, git. Examples are Claude Code and Codex CLI, and a free open-source one is OpenCode. Access is limited by permission rules.',
        },
        match: { ru: ['терминал\\p{L}*', 'командн\\p{L}* строк\\p{L}*'], en: ['terminals?', 'command line'] },
        related: ['ide', 'claude-code', 'codex', 'hermes-agent', 'permissions'],
        faq: [
          { q: { ru: 'CLI — что это?', en: 'What is a CLI?' }, a: { ru: 'Интерфейс командной строки: окно, где команды вводят текстом. Так называют и терминал.', en: 'A command-line interface: a window where commands are typed as text. The terminal is the same thing.' } },
          { q: { ru: 'Какие бывают CLI-агенты?', en: 'Which CLI agents exist?' }, a: { ru: 'Claude Code и Codex CLI, а бесплатный открытый — OpenCode. Они работают прямо в терминале и сами запускают тесты, сборку и git.', en: 'Claude Code and Codex CLI, and a free open-source one is OpenCode. They work right in the terminal and run tests, builds and git themselves.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Command-line_interface', label: { ru: 'Википедия: командная строка', en: 'Wikipedia: Command-line interface' } },
        seo: {
          title: { ru: 'Терминал и CLI: что это и какие бывают CLI-агенты, в том числе бесплатные — Claude Code, Codex CLI, OpenCode', en: 'AI agent CLI: what the terminal is and which coding agents run in it (Claude Code, Codex CLI, OpenCode)' },
          description: {
            ru: 'Терминал (CLI, командная строка) — окно, где команды вводят текстом. Что такое CLI-агент: ИИ в терминале, который сам запускает тесты, сборку и git. Claude Code, Codex CLI, бесплатные OpenCode и Hermes Agent, что стало с Gemini CLI и чем CLI-агент отличается от агента в IDE.',
            en: 'The terminal (CLI) is where commands are typed as text. What an AI CLI agent is: it runs tests, builds and git in the terminal itself. Claude Code, Codex CLI, the free OpenCode and Hermes Agent, what happened to Gemini CLI, and how a CLI agent differs from one in an IDE.',
          },
        },
        notes: {
          title: { ru: 'CLI-агенты', en: 'AI CLI agents' },
          items: [
            { name: { ru: 'Claude Code', en: 'Claude Code' }, text: { ru: 'агент Anthropic: запускается командой claude в папке проекта; по подписке Claude или оплате по API.', en: 'Anthropic’s agent: you start it with the claude command in the project folder; on a Claude plan or pay-as-you-go API.' } },
            { name: { ru: 'Codex CLI', en: 'Codex CLI' }, text: { ru: 'агент OpenAI: команда codex, входит в тарифы ChatGPT.', en: 'OpenAI’s agent: the codex command, included in ChatGPT plans.' } },
            { name: { ru: 'OpenCode', en: 'OpenCode' }, text: { ru: 'бесплатный открытый агент: работает с моделями разных компаний и с локальными, платите только за модель.', en: 'a free open-source agent: works with models from many vendors and with local ones; you pay only for the model.' } },
            { name: { ru: 'Gemini CLI', en: 'Gemini CLI' }, text: { ru: 'открытый агент Google на моделях Gemini; с 18 июня 2026 работает только для компаний и платных ключей API.', en: 'Google’s open-source agent on Gemini models; since June 18, 2026 it works only for companies and paid API keys.' } },
            { name: { ru: 'Antigravity CLI', en: 'Antigravity CLI' }, text: { ru: 'агент Google; с 18 июня 2026 заменил для обычных пользователей Gemini CLI, сам закрытый.', en: 'Google’s agent; since June 18, 2026 it replaced Gemini CLI for individual users, and it is closed-source itself.' } },
            { name: { ru: 'Hermes Agent', en: 'Hermes Agent' }, text: { ru: 'бесплатный открытый агент Nous Research: работает на вашем сервере с любой моделью, управлять им можно из терминала и через мессенджеры.', en: 'Nous Research’s free open-source agent: runs on your server with any model; you control it from the terminal or through messengers.' } },
            { name: { ru: 'Чем отличается от агента в IDE', en: 'How it differs from an agent in an IDE' }, text: { ru: 'редактор не нужен: правки смотрите в своём редакторе или в git, а агента можно запускать из скриптов.', en: 'no editor needed: you review edits in your own editor or in git, and you can run the agent from scripts.' } },
          ],
        },
      },
      {
        slug: 'tool',
        name: { ru: 'Tool (инструмент) и tool calling', en: 'Tool and tool calling' },
        aka: { ru: 'тул, вызов инструментов, function calling', en: 'tool call, tool use, function calling' },
        def: {
          ru: 'Tool (инструмент) — действие, которое агент может вызвать: прочитать файл, найти заявку в Jira, выполнить запрос к базе. MCP — открытый способ подключить к агенту готовые наборы инструментов внешних систем. Набор инструментов (тулов) задаёт, что агент умеет и что ему доступно. Вызов инструмента (tool calling, function calling) устроен так: модель возвращает имя функции и параметры, например `search_jira` с запросом «вход»; харнесс выполняет вызов и передаёт результат обратно модели.',
          en: 'A tool is an action the agent can call: read a file, find a ticket in Jira, run a database query. MCP is an open way to plug ready-made tool sets of outside systems into an agent. The set of tools defines what the agent can do and what it can reach. Tool calling (function calling) works like this: the model returns a function name and arguments, for example `search_jira` with the query “login”; the harness runs the call and passes the result back to the model.',
        },
        match: { ru: ['инструмент\\p{L}*', 'тул(?:ы|ов|ам|ами|ах|а|у|ом|е)?(?!\\p{L})', 'tool calling', 'function calling'], en: ['tools?', 'tool calling', 'tool use', 'function calling'] },
        related: ['ai-agent', 'mcp', 'permissions', 'harness', 'llm'],
        faq: [
          { q: { ru: 'Что такое tool calling?', en: 'What is tool calling?' }, a: { ru: 'Вызов инструмента: модель возвращает имя функции и параметры, харнесс выполняет вызов и передаёт результат обратно модели.', en: 'Calling a tool: the model returns a function name and parameters, the harness runs the call and passes the result back to the model.' } },
          { q: { ru: 'Чем MCP отличается от tool calling?', en: 'How is MCP different from tool calling?' }, a: { ru: 'Tool calling — способ, которым модель вызывает действие. MCP — открытый протокол, по которому к агенту подключают готовые наборы инструментов внешних систем.', en: 'Tool calling is how a model calls an action. MCP is an open protocol for plugging ready-made tool sets of outside systems into an agent.' } },
        ],
        source: { url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview', label: { ru: 'Anthropic: вызов инструментов', en: 'Anthropic: Tool use docs' } },
        seo: {
          title: { ru: 'Tool calling: что такое инструменты ИИ-агента и вызов функций (function calling) — и при чём тут MCP', en: 'Tool calling vs MCP: what an AI agent tool is and how function calling works' },
          description: {
            ru: 'Tool calling (function calling, вызов инструментов) простыми словами: модель выбирает инструмент и параметры — прочитать файл, найти заявку в Jira, сделать запрос к базе, — а харнесс выполняет вызов. Как проходит вызов по шагам и чем tool calling отличается от MCP.',
            en: 'Tool calling (function calling) in plain words: the model picks a tool and its arguments, such as reading a file or querying a database, and the harness runs the call. The steps of a tool call, and tool calling vs MCP.',
          },
        },
        notes: {
          title: { ru: 'Как проходит вызов инструмента', en: 'How a tool call works' },
          items: [
            { name: { ru: '1. Описание', en: '1. Description' }, text: { ru: 'вместе с задачей харнесс отправляет модели список инструментов. Для каждого — имя (`search_jira`), что делает («ищет заявки в Jira») и параметры (`query` — строка поиска).', en: 'along with the task, the harness sends the model a list of tools. For each: a name (`search_jira`), what it does (“searches Jira tickets”) and parameters (`query`, a search string).' } },
            { name: { ru: '2. Вызов от модели', en: '2. The model’s call' }, text: { ru: 'модель возвращает вызов в формате JSON: `{"name": "search_jira", "arguments": {"query": "вход"}}`.', en: 'the model returns a call as JSON: `{"name": "search_jira", "arguments": {"query": "login"}}`.' } },
            { name: { ru: '3. Выполнение', en: '3. Execution' }, text: { ru: 'харнесс сверяет вызов с правами доступа и делает запрос к Jira. Запись или удаление он сначала показывает человеку на подтверждение.', en: 'the harness checks the call against permissions and queries Jira. Writes and deletions are shown to a person for approval first.' } },
            { name: { ru: '4. Результат', en: '4. The result' }, text: { ru: 'ответ Jira («3 заявки: …») харнесс добавляет в контекст и снова запускает модель. Модель вызывает следующий инструмент или пишет ответ.', en: 'the harness adds Jira’s answer (“3 tickets: …”) to the context and runs the model again. The model calls the next tool or writes the answer.' } },
            { name: { ru: 'Какие модели умеют', en: 'Which models support it' }, text: { ru: 'модели OpenAI (GPT), Anthropic (Claude), DeepSeek и другие современные LLM; локальные — через Ollama, если у модели есть поддержка инструментов.', en: 'models from OpenAI (GPT), Anthropic (Claude), DeepSeek and other current LLMs; local ones through Ollama, if the model supports tools.' } },
            { name: { ru: 'Tool calling и MCP', en: 'Tool calling vs MCP' }, text: { ru: 'tool calling — формат вызова из шагов 2–4. MCP — протокол, по которому внешняя система (Jira, база 1С) сама сообщает агенту список своих инструментов и выполняет их вызовы.', en: 'tool calling is the call format from steps 2–4. MCP is a protocol through which an outside system (Jira, a 1C database) gives the agent its own list of tools and runs their calls.' } },
          ],
        },
      },
      {
        slug: 'cloud-agent',
        name: { ru: 'Облачный ИИ-агент', en: 'Cloud coding agent' },
        aka: { ru: 'облачный агент, фоновый агент, работа в облаке', en: 'cloud agent, background agent, remote agent' },
        def: {
          ru: 'Облачный ИИ-агент — ИИ-агент, который выполняет задачу на удалённом сервере в изолированной среде с копией вашего репозитория. От локального агента отличается тем, что ваш компьютер не нужен: задачу ставят с телефона в приложении или браузере и закрывают ноутбук. Результат придёт готовой веткой или запросом на слияние. Так работают Codex в облаке, Claude Code в вебе и облачные агенты Cursor.',
          en: 'A cloud coding agent is an AI agent that runs a task on a remote server in an isolated environment with a copy of your repo. Unlike a local agent it does not need your computer: you set the task from a phone in the app or the browser and close the laptop. The result arrives as a ready branch or pull request. Codex cloud, Claude Code on the web and Cursor cloud agents work this way.',
        },
        match: { ru: ['облачн\\p{L}* (?:ИИ-)?агент\\p{L}*', 'фонов\\p{L}* агент\\p{L}*', 'в облаке'], en: ['cloud (?:coding )?agents?', 'background agents?', 'in the cloud'] },
        related: ['ai-agent', 'sandbox', 'codex', 'claude-code', 'cursor'],
        faq: [
          { q: { ru: 'Облачный агент — что это?', en: 'What is a cloud agent?' }, a: { ru: 'ИИ-агент, который выполняет задачу на удалённом сервере с копией вашего репозитория и присылает готовую ветку или запрос на слияние.', en: 'An AI agent that runs a task on a remote server with a copy of your repository and sends back a ready branch or pull request.' } },
          { q: { ru: 'Чем облачный агент отличается от локального?', en: 'How is a cloud agent different from a local one?' }, a: { ru: 'Облачному не нужен ваш компьютер: задачу можно поставить с телефона и закрыть ноутбук. Локальный работает, пока включён компьютер, но видит ваши файлы и программы.', en: 'A cloud agent does not need your computer: you can set a task from a phone and close the laptop. A local one runs while the computer is on, but sees your files and programs.' } },
          { q: { ru: 'Какие есть облачные агенты?', en: 'Which cloud agents exist?' }, a: { ru: 'Codex в облаке, Claude Code в вебе и облачные агенты Cursor.', en: 'Codex cloud, Claude Code on the web and Cursor cloud agents.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/claude-code-on-the-web', label: { ru: 'Claude Code в облаке', en: 'Claude Code in the cloud docs' } },
        seo: {
          title: { ru: 'Облачный ИИ-агент: что это, чем отличается от локального и как запускать с телефона — Codex, Claude Code', en: 'Cloud coding agents: cloud vs local, and running Codex or Claude Code from your phone' },
          description: {
            ru: 'Облачный ИИ-агент работает на удалённом сервере с копией репозитория и присылает готовую ветку. Чем облачный агент отличается от локального, как поставить задачу Codex или Claude Code с телефона и когда для этого нужен включённый компьютер.',
            en: 'A cloud coding agent works on a remote server with a copy of your repo and sends back a ready branch. Codex cloud vs local, background vs cloud agents, and how to run Codex or Claude Code from your phone, with or without your computer on.',
          },
        },
        notes: {
          title: { ru: 'Облачный агент и локальный', en: 'Cloud agent vs local agent' },
          items: [
            { name: { ru: 'Где работает', en: 'Where it runs' }, text: { ru: 'облачный — на сервере компании-разработчика агента; локальный — на вашем компьютере.', en: 'a cloud agent runs on the agent vendor’s server; a local one runs on your computer.' } },
            { name: { ru: 'Нужен ли ваш компьютер', en: 'Does it need your computer' }, text: { ru: 'облачному нет: задачу можно поставить с телефона и закрыть ноутбук. Локальный работает, пока включён компьютер.', en: 'a cloud one does not: you can start a task from your phone and close the laptop. A local one works while your computer is on.' } },
            { name: { ru: 'С телефона', en: 'From your phone' }, text: { ru: 'облачному агенту задачу ставят в приложении или в браузере телефона, компьютер не нужен. Локальным агентом с телефона тоже можно управлять — через Remote Control в Claude Code и раздел Remote в приложении ChatGPT для Codex, — но компьютер должен быть включён и в сети.', en: 'you give a cloud agent a task in the phone app or browser, no computer needed. You can also steer a local agent from your phone, through Remote Control in Claude Code and Remote in the ChatGPT app for Codex, but your computer has to be on and online.' } },
            { name: { ru: 'Что видит', en: 'What it sees' }, text: { ru: 'облачный — только репозиторий и то, что подключили к среде; локальный — ваши файлы, программы и вход в сервисы.', en: 'a cloud one sees only the repo and what you connect to its environment; a local one sees your files, programs and logins.' } },
            { name: { ru: 'Что получаете', en: 'What you get' }, text: { ru: 'облачный присылает ветку или запрос на слияние; локальный правит файлы у вас на глазах.', en: 'a cloud one sends a branch or a pull request; a local one edits files in front of you.' } },
            { name: { ru: 'Когда что', en: 'When to use which' }, text: { ru: 'облачный — для нескольких задач параллельно и долгих задач; локальный — когда нужен ваш стенд, браузер или быстрые правки по ходу.', en: 'cloud for several tasks in parallel and long tasks; local when you need your test stand, browser or quick edits as you go.' } },
          ],
        },
      },
      {
        slug: 'sandbox',
        name: { ru: 'Песочница', en: 'Sandbox' },
        seo: {
          title: { ru: 'Песочница (sandbox) для ИИ-агента: что это и зачем', en: 'Sandbox for an AI agent: what it is and why' },
          description: {
            ru: 'Песочница (sandbox) ограждает действия агента: видны лишь разрешённые папки, в сеть можно только на разрешённые адреса. Ошибка или обман не выйдут наружу.',
            en: 'A sandbox fences an agent’s actions: only allowed folders and network hosts are reachable. If the agent errs or is tricked, the damage stays inside.',
          },
        },
        def: {
          // Общее определение. Что именно внутри, зависит от продукта (проверено по документации, октябрь 2026):
          // - Claude Code на своём компьютере и Cursor: только команды терминала (Seatbelt на macOS, bubblewrap на Linux);
          //   встроенная правка файлов, MCP-серверы и хуки идут снаружи, их держат права доступа. У Cursor сеть из песочницы закрыта.
          // - Claude Code в облаке, Claude Managed Agents, Cowork: агент целиком в отдельной виртуальной машине или контейнере.
          // - Hermes Agent: по умолчанию без песочницы; с бэкендом Docker, Modal, Daytona и т. п. все команды идут в контейнере.
          ru: 'Песочница — огороженное место, где выполняются действия агента: там видны только разрешённые папки, а в сеть можно только на разрешённые адреса. Если агент ошибётся или его обманут, ущерб останется внутри. В одних продуктах ограждены только команды терминала, в других агент целиком работает в контейнере или виртуальной машине.',
          en: 'A sandbox is a fenced place where an agent’s actions run: only allowed folders are visible and only allowed network hosts are reachable. If the agent errs or is tricked, the damage stays inside. Some products fence only terminal commands, others run the whole agent inside a container or a virtual machine.',
        },
        match: { ru: ['песочниц\\p{L}*'], en: ['sandbox\\p{L}*'] },
        related: ['cloud-agent', 'human-in-the-loop', 'prompt-injection'],
        faq: [
          { q: { ru: 'Песочница для ИИ-агента — что это?', en: 'What is a sandbox for an AI agent?' }, a: { ru: 'Огороженное место, где выполняются действия агента: видны только разрешённые папки, а в сеть можно только на разрешённые адреса.', en: 'A fenced place where the agent’s actions run: only allowed folders are visible and only allowed network hosts are reachable.' } },
          { q: { ru: 'Зачем агенту песочница?', en: 'Why does an agent need a sandbox?' }, a: { ru: 'Если агент ошибётся или его обманут, ущерб останется внутри песочницы.', en: 'If the agent makes a mistake or is tricked, the damage stays inside the sandbox.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/sandboxing', label: { ru: 'Claude Code: песочница', en: 'Claude Code sandboxing docs' } },
      },
      {
        slug: 'subagent',
        name: { ru: 'Субагент', en: 'Subagent' },
        def: {
          ru: 'Субагент — помощник, которого главный агент запускает на отдельную часть работы, например поиск по коду или ревью. У него свой чистый контекст, а в основной разговор он возвращает только итог.',
          en: 'A subagent is a helper the main agent launches for a separate piece of work, such as a code search or a review. It has its own clean context and returns only the result to the main conversation.',
        },
        match: { ru: ['субагент\\p{L}*'], en: ['subagents?', 'sub-agents?'] },
        related: ['ai-agent', 'context', 'claude-code'],
        faq: [
          { q: { ru: 'Субагент — это что?', en: 'What is a subagent?' }, a: { ru: 'Помощник, которого главный агент запускает на отдельную часть работы, например поиск по коду или ревью.', en: 'A helper the main agent launches for a separate part of the work, such as code search or review.' } },
          { q: { ru: 'Зачем нужны субагенты?', en: 'Why use subagents?' }, a: { ru: 'У субагента свой чистый контекст, а в основной разговор он возвращает только итог, поэтому главный агент не засоряет свой контекст.', en: 'A subagent has its own clean context and returns only the result to the main conversation, so the main agent keeps its context clear.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/sub-agents', label: { ru: 'Claude Code: субагенты', en: 'Claude Code subagents docs' } },
      },
    ],
  },
  {
    slug: 'coding-agents',
    icon: 'all',
    name: { ru: 'Агенты для программирования', en: 'Coding agents' },
    hint: { ru: 'Готовые агенты: где работают и на каких моделях', en: 'Ready-made agents: where they run and on which models' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'claude-code',
        name: { ru: 'Claude Code', en: 'Claude Code' },
        aka: { ru: 'Клод Код, Claude Code CLI', en: 'Claude Code CLI, Anthropic coding agent' },
        def: {
          ru: 'Claude Code — агент для программирования от Anthropic: читает проект, правит файлы, запускает команды и тесты, работает с git. От Claude в чате отличается доступом к проекту: чат отвечает текстом, а Claude Code сам меняет файлы и запускает команды. Работает в терминале (CLI), в VS Code и JetBrains, в приложении для компьютера и в браузере — везде это один и тот же агент. Своей нейросети у него нет: работает на моделях Claude (Fable, Opus, Sonnet, Haiku), модель меняют командой `/model`. Правила проекта читает из `CLAUDE.md`, повторяющиеся процессы держит в скиллах, внешние системы подключает через MCP. Ближайшие аналоги — Codex и Cursor.',
          en: 'Claude Code is a coding agent from Anthropic: it reads the project, edits files, runs commands and tests, and works with git. Unlike Claude in a chat it has access to the project: the chat answers with text, while Claude Code changes files and runs commands itself. It runs in the terminal (CLI), in VS Code and JetBrains, in the desktop app and in the browser, and it is the same agent everywhere. It has no model of its own: it runs on Claude models (Fable, Opus, Sonnet, Haiku); you switch the model with `/model`. It reads project rules from `CLAUDE.md`, keeps repeatable processes in skills and connects outside systems through MCP. Its closest alternatives are Codex and Cursor.',
        },
        match: { ru: ['Claude Code', 'Клод Код\\p{L}*'], en: ['Claude Code'] },
        related: ['ai-agent', 'claude-md', 'mcp', 'agent-skills', 'session', 'claude-in-chrome'],
        faq: [
          { q: { ru: 'Чем Claude отличается от Claude Code?', en: 'How is Claude different from Claude Code?' }, a: { ru: 'Claude в чате отвечает текстом. Claude Code — агент для кода: сам читает проект, правит файлы, запускает команды и тесты.', en: 'Claude in a chat answers with text. Claude Code is a coding agent: it reads the project, edits files and runs commands and tests itself.' } },
          { q: { ru: 'Где работает Claude Code?', en: 'Where does Claude Code run?' }, a: { ru: 'В терминале, в VS Code и JetBrains, в приложении для компьютера и в браузере. Везде это один и тот же агент.', en: 'In the terminal, in VS Code and JetBrains, in the desktop app and in the browser. It is the same agent everywhere.' } },
          { q: { ru: 'На каких моделях работает Claude Code?', en: 'Which models does Claude Code use?' }, a: { ru: 'На моделях Claude: Fable, Opus, Sonnet и Haiku. Модель меняют командой /model.', en: 'On Claude models: Fable, Opus, Sonnet and Haiku. You switch the model with the /model command.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/overview', label: { ru: 'Документация Claude Code', en: 'Claude Code docs' } },
        seo: {
          title: { ru: 'Claude Code (Клод Код): что это и чем отличается от Claude в чате', en: 'What is Claude Code? Claude Code vs Claude chat, models and setup' },
          description: {
            ru: 'Что такое Claude Code (Клод Код) и что он делает: читает проект, правит файлы, запускает тесты. Чем отличается от Claude в чате, на каких моделях работает, CLAUDE.md, скиллы и MCP.',
            en: 'What Claude Code is used for: it reads your project, edits files and runs tests. Claude Code vs Claude chat, which models it uses, CLAUDE.md, skills and MCP.',
          },
        },
        more: { post: 'ai-in-code-harness-and-tools', label: { ru: 'Claude Code, Codex, Cursor и Hermes Agent: что выбрать', en: 'Claude Code, Codex, Cursor and Hermes Agent: which to pick' } },
        also: [{ post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена', en: 'Claude Code: install and pricing' } }],
        compare: {
          title: { ru: 'Чем Claude Code отличается от Claude в чате', en: 'Claude Code vs Claude: the difference' },
          head: { ru: ['Claude в чате', 'Claude Code'], en: ['Claude chat', 'Claude Code'] },
          rows: [
            { ru: ['Где работает', 'браузер, телефон, приложение', 'терминал, VS Code и JetBrains, приложение, браузер'], en: ['Where it runs', 'browser, phone, app', 'terminal, VS Code and JetBrains, app, browser'] },
            { ru: ['Видит ваш проект', 'нет, только то, что вставили', 'да, сам читает файлы'], en: ['Sees your project', 'no, only what you paste', 'yes, it reads the files'] },
            { ru: ['Что делает', 'отвечает текстом', 'правит файлы, запускает команды и тесты, работает с git'], en: ['What it does', 'replies with text', 'edits files, runs commands and tests, works with git'] },
            { ru: ['Модель', 'модели Claude', 'те же модели Claude, смена через /model'], en: ['Model', 'Claude models', 'the same Claude models, switched with /model'] },
            { ru: ['Правила проекта', 'проекты и инструкции', 'файл CLAUDE.md в репозитории'], en: ['Project rules', 'projects and instructions', 'a CLAUDE.md file in the repo'] },
            { ru: ['Внешние системы', 'коннекторы', 'MCP-серверы'], en: ['Outside systems', 'connectors', 'MCP servers'] },
            { ru: ['Оплата', 'подписка Claude', 'та же подписка Claude (Pro, Max, Ultra, Team, Enterprise) или оплата по API'], en: ['Pricing', 'a Claude plan', 'the same Claude plan (Pro, Max, Ultra, Team, Enterprise) or pay-as-you-go API'] },
          ],
        },
        matrix: CODING_MATRIX,
      },
      {
        slug: 'clauding',
        name: { ru: 'Clauding', en: 'Clauding' },
        aka: { ru: 'клодинг, клодить', en: 'working with Claude' },
        def: {
          ru: 'Clauding — неформальное слово для работы с Claude или через Claude: человек пишет задачу, смотрит результат и уточняет, пока не получит нужное. По образцу глагола «гуглить»: Google возвращает ссылки, Claude возвращает готовую работу, которую человек проверяет. Слово берёт имя из Claude, но подходит к любому ИИ-помощнику, как «погугли» говорят и тому, кто ищет в Яндексе. Пример: вместо того чтобы самому писать письмо клиенту, вы поручаете его Claude, правите две фразы и отправляете.',
          en: 'Clauding is an informal word for working with or through Claude: a person writes the task, reviews the result and refines it until it is right. It follows the verb “to google”: Google returns links, Claude returns finished work that the person checks. The word takes its name from Claude but fits any AI assistant, the way “google it” is said even to someone searching in Bing or Yandex. Example: instead of writing a client email yourself, you hand it to Claude, fix two phrases and send it.',
        },
        match: { ru: ['clauding\\p{L}*', 'клодинг\\p{L}*'], en: ['clauding'] },
        related: ['claude-code', 'ai-agent', 'human-in-the-loop'],
        faq: [
          { q: { ru: 'Clauding — что это значит?', en: 'What does clauding mean?' }, a: { ru: 'Неформальное слово для работы с Claude: человек пишет задачу, смотрит результат и уточняет, пока не получит нужное.', en: 'An informal word for working with Claude: a person writes a task, looks at the result and refines it until they get what they need.' } },
          { q: { ru: 'Откуда слово clauding?', en: 'Where does the word clauding come from?' }, a: { ru: 'По образцу глагола «гуглить»: Google возвращает ссылки, Claude возвращает готовую работу.', en: 'It follows the pattern of “to google”: Google returns links, Claude returns finished work.' } },
        ],
        source: { url: 'https://explainx.ai/dictionary/clauding', label: { ru: 'explainx.ai: словарь ИИ-сленга, статья Clauding', en: 'explainx.ai AI dictionary: Clauding' } },
        site: { url: 'https://clauding.me/', label: { ru: 'clauding.me — страница про термин', en: 'clauding.me, a page about the term' } },
        seo: {
          title: { ru: 'Clauding: что это значит и как работать через Claude', en: 'Clauding meaning: working with and through Claude' },
          description: {
            ru: 'Clauding — неформальное слово для работы с Claude: человек ставит задачу, смотрит результат и уточняет. По образцу «гуглить»; пример и откуда слово.',
            en: 'Clauding is an informal word for working with Claude: you set the task, review the result and refine it. Modeled on “to google”; an example and the origin.',
          },
        },
        notes: {
          title: { ru: 'Слова из первоисточника', en: 'Words from the source' },
          items: [
            { name: { ru: 'Определение', en: 'Definition' }, text: { ru: '«Clauding is informal shorthand for working with or through Claude» (explainx.ai)', en: '“Clauding is informal shorthand for working with or through Claude” (explainx.ai)' } },
          ],
        },
      },
      {
        slug: 'codex',
        name: { ru: 'Codex', en: 'Codex' },
        aka: { ru: 'OpenAI Codex, Codex AI, Codex в ChatGPT, Кодекс', en: 'OpenAI Codex, Codex AI, ChatGPT Codex' },
        def: {
          ru: 'Codex — агент OpenAI для программирования на моделях GPT; он сам работает в проекте: читает код, правит файлы, запускает команды и тесты, готовит пулл-реквесты. Работает в ChatGPT, в приложении для компьютера, в терминале, в IDE и в облаке, где задачи идут в отдельной песочнице; везде это один агент, и он входит в тарифы ChatGPT, лимиты зависят от тарифа. Устроен как Claude Code и Cursor. Инструкции проекта читает из `AGENTS.md`, повторяющиеся процессы держит в скиллах, внешние системы подключает через MCP.',
          en: 'Codex is a coding agent app from OpenAI on GPT models, and it is a different thing from ChatGPT: the chat answers with text, while Codex works in the project itself — it reads the code, edits files, runs commands and tests, and prepares pull requests. It runs in ChatGPT, in the desktop app, in the terminal, in the IDE and in the cloud, where tasks run in a separate sandbox; it is one agent everywhere and comes with ChatGPT plans, with limits that depend on the plan. It is built like Claude Code and Cursor. It reads project instructions from `AGENTS.md`, keeps repeatable processes in skills and connects outside systems through MCP. In short: ChatGPT answers, Codex does the work in the project; in the ChatGPT desktop app Codex shows diff and review views, while ChatGPT hides technical details.',
        },
        match: { ru: ['(?:OpenAI )?Codex(?: AI| CLI)?'], en: ['(?:OpenAI )?Codex(?: AI| CLI)?'] },
        related: ['openai', 'agents-md', 'claude-code', 'cursor', 'ai-agent'],
        faq: [
          { q: { ru: 'Codex и ChatGPT — это одно и то же?', en: 'Are Codex and ChatGPT the same thing?' }, a: { ru: 'Нет: Codex — агент для кода, который входит в тарифы ChatGPT. Таблица различий и выбор по задаче собраны в статье «Codex или ChatGPT: что выбрать».', en: 'No: ChatGPT is a chat that answers with text, Codex is a coding agent that reads the project, edits files and runs tests itself. Codex comes with ChatGPT plans.' } },
          { q: { ru: 'Где работает Codex?', en: 'Where does Codex run?' }, a: { ru: 'В ChatGPT, в приложении для компьютера, в терминале, в IDE и в облаке, где задачи идут в отдельной песочнице. Везде это один и тот же агент.', en: 'In ChatGPT, in the desktop app, in the terminal, in the IDE and in the cloud, where tasks run in a separate sandbox. It is the same agent everywhere.' } },
          { q: { ru: 'На каких моделях работает Codex?', en: 'Which models does Codex use?' }, a: { ru: 'На моделях GPT от OpenAI.', en: 'On OpenAI’s GPT models.' } },
          { q: { ru: 'Codex — это модель или агент?', en: 'Is Codex a model or an agent?' }, a: { ru: 'Сейчас агент. В 2021 году Codex называлась модель OpenAI, которая дописывала код и работала внутри GitHub Copilot; имя осталось, а под ним теперь агент на моделях GPT.', en: 'An agent today. In 2021 Codex was the name of an OpenAI model that completed code and powered GitHub Copilot; the name stayed, and it now means an agent on GPT models.' } },
          { q: { ru: 'Сколько стоит Codex?', en: 'How much does Codex cost?' }, a: { ru: 'Отдельной оплаты нет: Codex входит в тарифы ChatGPT Free, Go, Plus, Pro, Business, Edu и Enterprise. Лимиты общие с ChatGPT Work и зависят от тарифа.', en: 'There is no separate fee: Codex comes with the ChatGPT Free, Go, Plus, Pro, Business, Edu and Enterprise plans. Limits are shared with ChatGPT Work and depend on the plan.' } },
          { q: { ru: 'Работает ли Codex в России?', en: 'Does Codex work in Russia?' }, a: { ru: 'Официально нет: России нет в списке стран, где OpenAI предоставляет свои сервисы.', en: 'Not officially: Russia is not on the list of countries where OpenAI offers its services.' } },
          { q: { ru: 'Чем Codex (Кодекс) отличается от GPT?', en: 'How is Codex different from GPT?' }, a: { ru: 'GPT — семейство моделей OpenAI, Codex — агент, который на них работает: та же модель, но с доступом к проекту, командам и тестам.', en: 'GPT is OpenAI’s model family; Codex is the agent that runs on it: the same model with access to your project, commands and tests.' } },
          { q: { ru: 'Что лучше: Codex или Claude Code?', en: 'Which is better: Codex or Claude Code?' }, a: { ru: 'Документации обоих не выбирают победителя, они описывают разное. Codex работает на моделях GPT, входит в тарифы ChatGPT и открывается в приложении ChatGPT, в терминале, в IDE и в облаке; инструкции читает из AGENTS.md. Claude Code работает на моделях Claude, открывается в терминале, в IDE, в приложении для компьютера и в вебе по подписке Claude или через аккаунт Anthropic Console; инструкции читает из CLAUDE.md, а AGENTS.md — когда CLAUDE.md нет. Выбирают по тому, какая модель и какая подписка уже есть. Источники: learn.chatgpt.com/docs и code.claude.com/docs/en/overview, сверено 15.11.2026.', en: 'The docs of both do not pick a winner, they describe different things. Codex runs on GPT models, comes with ChatGPT plans and opens in the ChatGPT app, in the terminal, in the IDE and in the cloud; it reads instructions from AGENTS.md. Claude Code runs on Claude models and opens in the terminal, in the IDE, in the desktop app and on the web with a Claude subscription or an Anthropic Console account; it reads instructions from CLAUDE.md, and from AGENTS.md when there is no CLAUDE.md. The choice follows the model and the subscription you already have. Sources: learn.chatgpt.com/docs and code.claude.com/docs/en/overview, checked 15.11.2026.' } },
          { q: { ru: 'Входит ли Codex в тариф ChatGPT Go?', en: 'Is Codex included in the ChatGPT Go plan?' }, a: { ru: 'Да. На странице тарифов OpenAI сказано, что ChatGPT Work и Codex входят в тарифы Free, Go, Plus, Pro, Business, Edu и Enterprise; на Go Codex предназначен для лёгких задач по коду. Точные лимиты для Go страница не публикует. Источник: learn.chatgpt.com/docs/pricing, сверено 15.11.2026.', en: 'Yes. The OpenAI pricing page says ChatGPT Work and Codex are included in the Free, Go, Plus, Pro, Business, Edu and Enterprise plans; on Go, Codex is meant for lightweight coding tasks. The page does not publish exact limits for Go. Source: learn.chatgpt.com/docs/pricing, checked 15.11.2026.' } },
        ],
        source: { url: 'https://github.com/openai/codex', label: { ru: 'Репозиторий Codex на GitHub', en: 'Codex GitHub repo' } },
        sites: [
          { url: 'https://learn.chatgpt.com/docs/pricing', label: { ru: 'OpenAI: тарифы ChatGPT с Codex', en: 'OpenAI: ChatGPT plans with Codex' } },
          { url: 'https://learn.chatgpt.com/docs/use-chatgpt', label: { ru: 'OpenAI: Codex и ChatGPT в приложении', en: 'OpenAI: Codex and ChatGPT in the app' } },
          { url: 'https://learn.chatgpt.com/docs', label: { ru: 'OpenAI: документация Codex', en: 'OpenAI: Codex documentation' } },
        ],
        seo: {
          title: { ru: 'Codex от OpenAI: что это за агент для кода', en: 'Codex vs ChatGPT: what is the difference, in one table' },
          description: {
            ru: 'Codex — агент OpenAI для программирования: читает проект, правит код, запускает тесты и готовит пулл-реквест. Где работает и сколько стоит.',
            en: 'Codex is OpenAI’s coding agent: it edits code, runs tests and opens pull requests, while ChatGPT replies with text. Modes and plans in a table.',
          },
        },
        more: { post: 'ai-in-code-harness-and-tools', label: { ru: 'Claude Code, Codex, Cursor и Hermes Agent: что выбрать', en: 'Claude Code, Codex, Cursor and Hermes Agent: which to pick' } },
        also: [{ post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать', en: 'Codex vs ChatGPT: which to pick' } }],
        compare: {
          movedRu: { post: 'codex-or-chatgpt-what-to-choose', label: 'Таблица «Codex и ChatGPT» и выбор по задаче — в статье «Codex или ChatGPT: что выбрать»' },
          title: { ru: 'Чем Codex отличается от ChatGPT: Chat и Work', en: 'Codex vs ChatGPT: Chat and Work' },
          head: { ru: ['ChatGPT Chat', 'ChatGPT Work', 'Codex'], en: ['ChatGPT Chat', 'ChatGPT Work', 'Codex'] },
          rows: [
            { ru: ['Что это', 'чат', 'агент для многошаговых задач', 'агент для кода'], en: ['What it is', 'a chat', 'an agent for multi-step tasks', 'a coding agent'] },
            { ru: ['Что получаете', 'ответ текстом', 'готовый результат: исследование, документ, презентацию, таблицу', 'правки в коде, пройденные тесты, пулл-реквест'], en: ['What you get', 'a text reply', 'a finished deliverable: research, a document, slides, a spreadsheet', 'code changes, passing tests, a pull request'] },
            { ru: ['Видит ваш проект', 'нет, только то, что вставили', 'файлы, к которым дали доступ', 'да, сам читает репозиторий'], en: ['Sees your project', 'no, only what you paste', 'files you give it access to', 'yes, it reads the repo'] },
            { ru: ['Где открыть', 'приложение и сайт ChatGPT', 'приложение и сайт ChatGPT', 'приложение ChatGPT для компьютера, терминал (Codex CLI), IDE, облако'], en: ['Where to open it', 'the ChatGPT app and website', 'the ChatGPT app and website', 'the ChatGPT desktop app, the terminal (Codex CLI), the IDE, the cloud'] },
            { ru: ['Модель', 'модели GPT', 'модели GPT', 'те же модели GPT'], en: ['Model', 'GPT models', 'GPT models', 'the same GPT models'] },
            { ru: ['Тариф', 'тарифы ChatGPT', 'общие лимиты с Codex', 'входит в тарифы ChatGPT, лимиты общие с Work'], en: ['Plan', 'ChatGPT plans', 'shared limits with Codex', 'included in ChatGPT plans; limits shared with Work'] },
          ],
        },
        matrix: CODING_MATRIX,
      },
      {
        slug: 'cursor',
        name: { ru: 'Cursor', en: 'Cursor' },
        aka: { ru: 'Cursor AI, Cursor IDE, курсор ИИ', en: 'Cursor AI, Cursor IDE' },
        def: {
          ru: 'Cursor — программа-редактор кода от Anysphere на основе VS Code со встроенным ИИ-агентом: вы работаете в редакторе, агент рядом, а модель выбираете из своих (Grok, Composer) или моделей других компаний; с 2026 года Cursor принадлежит SpaceX. Агент умеет то же, что Claude Code и Codex: читает проект, правит файлы, запускает команды; есть и версия для терминала, и облачные агенты. Правила проекта читает из `AGENTS.md` и своих правил в `.cursor/rules`, внешние системы подключает через MCP.',
          en: 'Cursor is a code editor app from Anysphere, built on VS Code, with a built-in AI agent: you work in the editor, the agent sits next to you, and you pick its own models (Grok, Composer) or other vendors’ models; since 2026 Cursor has been owned by SpaceX. The agent does what Claude Code and Codex do: reads the project, edits files, runs commands; there is also a terminal version and cloud agents. It reads project rules from `AGENTS.md` and its own rules in `.cursor/rules`, and connects outside systems through MCP.',
        },
        match: { ru: ['Cursor(?: AI| IDE)?', '[Кк]урсор\\p{L}* ИИ'], en: ['Cursor(?: AI| IDE)?'] },
        related: ['anysphere', 'vs-code', 'agents-md', 'claude-code', 'codex', 'kiro', 'github-copilot'],
        faq: [
          { q: { ru: 'Cursor AI — что это?', en: 'What is Cursor AI?' }, a: { ru: 'Редактор кода от Anysphere на основе VS Code со встроенным ИИ-агентом: вы работаете в редакторе, агент рядом читает проект, правит файлы и запускает команды.', en: 'A code editor by Anysphere built on VS Code with a built-in AI agent: you work in the editor, and the agent next to you reads the project, edits files and runs commands.' } },
          { q: { ru: 'Какие модели есть в Cursor?', en: 'Which models does Cursor have?' }, a: { ru: 'Свои модели Grok и Composer и модели других компаний: Claude, Gemini, GPT, DeepSeek и другие; набор зависит от тарифа.', en: 'Its own Grok and Composer models plus other vendors’: Claude, Gemini, GPT, DeepSeek and more; the lineup depends on the plan.' } },
          { q: { ru: 'Cursor rules или AGENTS.md?', en: 'Cursor rules or AGENTS.md?' }, a: { ru: 'Cursor читает оба: AGENTS.md — общий файл для разных агентов, правила в .cursor/rules — свои у Cursor, их можно подключать к отдельным файлам.', en: 'Cursor reads both: AGENTS.md is a shared file for different agents, and the rules in .cursor/rules are Cursor’s own and can be scoped to specific files.' } },
          { q: { ru: 'Работают ли модели GPT в Cursor после 12 ноября 2026?', en: 'Do GPT models still work in Cursor after Nov 12, 2026?' }, a: { ru: 'На 13 ноября 2026 модели OpenAI ещё есть в списке моделей Cursor. OpenAI решила прекратить поставку моделей Cursor и предложила дату 12 ноября; окончательную дату компании обещали сообщить отдельно. Запасные пути — свой ключ OpenAI в чате и агенте Cursor или расширение Codex в Cursor.', en: 'As of Nov 13, 2026 OpenAI models are still in Cursor’s model list. OpenAI decided to stop supplying models to Cursor and proposed Nov 12; the final date is to be announced. Fallbacks: your own OpenAI key in Cursor’s chat and agent, or the Codex extension inside Cursor.' } },
        ],
        source: { url: 'https://cursor.com/', label: { ru: 'Официальный сайт Cursor', en: 'Cursor official site' } },
        seo: {
          title: { ru: 'Cursor AI (курсор ИИ): что это — редактор с ИИ-агентом', en: 'Cursor AI: what it is, an AI code editor built on VS Code' },
          description: {
            ru: 'Cursor — ИИ-редактор кода на основе VS Code: агент работает рядом, модели Grok, Composer и других компаний. Правила в .cursor/rules или AGENTS.md.',
            en: 'Cursor is an AI code editor built on VS Code: the agent works next to you, with Grok, Composer or other vendors’ models. Rules: .cursor/rules, AGENTS.md.',
          },
        },
        more: { post: 'ai-in-code-harness-and-tools', label: { ru: 'Claude Code, Codex, Cursor и Hermes Agent: что выбрать', en: 'Claude Code, Codex, Cursor and Hermes Agent: which to pick' } },
        also: [
          { post: 'mcp-1c', label: { ru: 'Cursor для 1С через MCP', en: 'Cursor for 1C through MCP' } },
          { post: 'cursor-rules-vs-agents-md', label: { ru: 'Cursor rules и AGENTS.md: что куда класть', en: 'Cursor rules vs AGENTS.md: what goes where' } },
        ],
        notes: {
          title: { ru: 'Cursor: модели, агент и правила', en: 'Cursor: models, the agent and rules' },
          items: [
            { name: { ru: 'Модели', en: 'Models' }, text: { ru: 'свои модели Grok (вместе со SpaceXAI) и Composer, а также Claude, Gemini, DeepSeek, Kimi и другие. Модели OpenAI в ноябре 2026 ещё в списке, но OpenAI решила прекратить поставку после покупки Cursor компанией SpaceX: новых моделей не будет, а дату отключения (предложено 12 ноября 2026) компании пока не подтвердили. На тарифах Free и Plus доступен только Grok, модели других компаний — с Premium, по цене API.', en: 'its own Grok (built with SpaceXAI) and Composer models, plus Claude, Gemini, DeepSeek, Kimi and others. OpenAI models are still listed in November 2026, but OpenAI is ending supply after SpaceX acquired Cursor: no new models, and the cutoff date (proposed for Nov 12, 2026) has not been confirmed. Free and Plus get Grok only; other vendors’ models start at Premium, billed at API rates.' } },
            { name: { ru: 'Агент', en: 'The agent' }, text: { ru: 'режимы Agent — сам правит файлы и запускает команды, Ask — только отвечает, Plan — сначала составляет план. Работает в редакторе, в терминале и как облачный агент.', en: 'modes: Agent edits files and runs commands itself, Ask only answers, Plan writes a plan first. It works in the editor, in the terminal and as a cloud agent.' } },
            { name: { ru: 'Правила проекта', en: 'Project rules' }, text: { ru: 'папка `.cursor/rules` (файлы `.mdc`) и `AGENTS.md` — в корне репозитория и во вложенных папках.', en: 'the `.cursor/rules` folder (`.mdc` files) and `AGENTS.md`, at the repo root and in subfolders.' } },
            { name: { ru: 'Тарифы', en: 'Plans' }, text: { ru: 'Free — бесплатно с лимитами, Plus — $8 (только Grok), Premium — $30, Super — $100, Ultra — $200 в месяц; модели других компаний сверх тарифа оплачиваются по цене API. Teams — от $30 за человека.', en: 'Free with limits, Plus at $8 (Grok only), Premium at $30, Super at $100 and Ultra at $200 a month; other vendors’ models are billed at API rates on top. Teams from $30 per user.' } },
            { name: { ru: 'На чём сделан', en: 'What it is built on' }, text: { ru: 'на основе VS Code: расширения VS Code в нём работают.', en: 'built on VS Code: VS Code extensions work in it.' } },
          ],
        },
        matrix: CODING_MATRIX,
      },
      {
        slug: 'kiro',
        name: { ru: 'Kiro', en: 'Kiro' },
        aka: { ru: 'Kiro AWS, Kiro IDE, киро', en: 'Kiro AWS, Kiro IDE, AWS Kiro' },
        def: {
          ru: 'Kiro — среда разработки с ИИ-агентом от AWS, где работа идёт по спецификациям: перед кодом агент пишет три файла — `requirements.md` (что должно получиться), `design.md` (как устроено) и `tasks.md` (список шагов), вы их проверяете, и только потом он пишет код. Пример: вы просите «добавить корзину», Kiro сначала расписывает требования и задачи, а код правит после вашего «да». Есть среда для компьютера, версия для терминала, веб-версия и мобильное приложение; модели — Claude, GPT, открытые или автовыбор.',
          en: 'Kiro is an AI development environment from AWS that works from specifications: before any code the agent writes three files, `requirements.md` (what must result), `design.md` (how it is built) and `tasks.md` (a list of steps), you review them, and only then it writes code. Example: you ask to “add a shopping cart”, Kiro first spells out requirements and tasks, and edits code after your “yes”. It comes as a desktop IDE, a terminal version, a web app and a mobile app; models are Claude, GPT, open-weight ones or automatic choice.',
        },
        match: { ru: ['Kiro(?: IDE)?'], en: ['Kiro(?: IDE)?'] },
        related: ['aws', 'spec-driven-development', 'openspec', 'spec-kit', 'cursor', 'claude-code', 'agents-md', 'mcp', 'ide'],
        faq: [
          { q: { ru: 'Kiro — что это?', en: 'What is Kiro?' }, a: { ru: 'Среда разработки с ИИ-агентом от AWS: агент сначала пишет требования, дизайн и список задач в файлы, вы их проверяете, потом он пишет код.', en: 'An AI development environment from AWS: the agent first writes requirements, design and a task list into files, you review them, then it writes code.' } },
          { q: { ru: 'Чем Kiro отличается от Cursor?', en: 'How is Kiro different from Cursor?' }, a: { ru: 'Kiro строит работу вокруг спецификаций: требования, дизайн и задачи записываются в файлы до кода. Cursor — редактор с агентом, где можно сразу просить правки, а план — один из режимов.', en: 'Kiro builds work around specifications: requirements, design and tasks are written to files before code. Cursor is an editor with an agent where you can ask for edits right away, and a plan is one of its modes.' } },
          { q: { ru: 'Чем Kiro отличается от OpenSpec и Spec Kit?', en: 'How is Kiro different from OpenSpec and Spec Kit?' }, a: { ru: 'OpenSpec и Spec Kit — открытые наборы, которые подключаются к вашему агенту. Kiro — готовая среда со своим агентом, где спецификации встроены.', en: 'OpenSpec and Spec Kit are open toolkits that plug into your own agent. Kiro is a ready environment with its own agent where specifications are built in.' } },
          { q: { ru: 'Где скачать Kiro?', en: 'Where do I download Kiro?' }, a: { ru: 'Среду — на странице kiro.dev/downloads (указаны macOS, Windows и Linux), версию для терминала ставят командой с cli.kiro.dev, веб-версия открывается на app.kiro.dev.', en: 'The IDE is on kiro.dev/downloads (macOS, Windows and Linux are listed), the terminal version installs with a command from cli.kiro.dev, and the web app opens at app.kiro.dev.' } },
        ],
        source: { url: 'https://kiro.dev/', label: { ru: 'Официальный сайт Kiro', en: 'Kiro official site' } },
        seo: {
          title: { ru: 'Kiro от AWS: что это, спецификации и отличие от Cursor', en: 'Kiro by AWS: what it is, specs and how it differs from Cursor' },
          description: {
            ru: 'Kiro — среда с ИИ-агентом от AWS, которая сначала пишет требования, дизайн и задачи, а потом код. Чем отличается от Cursor, OpenSpec и Spec Kit.',
            en: 'Kiro is an AWS environment with an AI agent that writes requirements, design and tasks before code. How it differs from Cursor, OpenSpec and Spec Kit.',
          },
        },
        notes: {
          title: { ru: 'Kiro: спецификации, кредиты и модели', en: 'Kiro: specs, credits and models' },
          items: [
            { name: { ru: 'Три файла спецификации', en: 'The three spec files' }, text: { ru: '`requirements.md` (для исправления ошибки — `bugfix.md`) с историями пользователя и критериями приёмки, `design.md` с архитектурой и схемами, `tasks.md` со списком шагов, чей статус виден по ходу работы. Есть быстрая спека: три файла за один проход без остановок на проверку.', en: '`requirements.md` (`bugfix.md` for a bug fix) with user stories and acceptance criteria, `design.md` with architecture and diagrams, `tasks.md` with steps whose status updates as work goes. A quick spec makes all three files in one pass with no review stops.' } },
            { name: { ru: 'Кредиты', en: 'Credits' }, text: { ru: 'единица работы агента; разные модели тратят их с разной скоростью. Месячные кредиты личных тарифов не переносятся.', en: 'a unit of agent work; different models burn them at different rates. Monthly credits on personal plans do not roll over.' } },
            { name: { ru: 'Открытые стандарты', en: 'Open standards' }, text: { ru: 'поддерживает MCP, `AGENTS.md`, скиллы и расширения Open VSX.', en: 'supports MCP, `AGENTS.md`, skills and Open VSX extensions.' } },
          ],
        },
        compare: {
          title: { ru: 'Kiro и Cursor', en: 'Kiro and Cursor' },
          head: { ru: ['Kiro', 'Cursor'], en: ['Kiro', 'Cursor'] },
          headSlugs: ['kiro', 'cursor'],
          rows: [
            { ru: ['Компания', 'AWS', 'Anysphere'], en: ['Company', 'AWS', 'Anysphere'] },
            { ru: ['Главная идея', 'спецификации перед кодом', 'редактор со встроенным агентом'], en: ['Main idea', 'specs before code', 'an editor with a built-in agent'] },
            { ru: ['Бесплатный план', 'есть', 'есть, с лимитами'], en: ['Free plan', 'yes', 'yes, with limits'] },
            { ru: ['Где работает', 'среда, терминал, веб, мобильное приложение', 'редактор, терминал, облачные агенты'], en: ['Where it runs', 'IDE, terminal, web, mobile app', 'editor, terminal, cloud agents'] },
          ],
        },
      },
      {
        slug: 'github-copilot',
        name: { ru: 'GitHub Copilot', en: 'GitHub Copilot' },
        aka: { ru: 'Копилот, Github Copilot, Copilot от GitHub', en: 'Copilot, Copilot agent mode, Copilot coding agent' },
        def: {
          ru: 'GitHub Copilot — ИИ-помощник программиста от GitHub (компания Microsoft): подсказывает код по мере набора, отвечает на вопросы о проекте и в режиме агента сам правит несколько файлов и запускает команды. Пример: вы пишете «добавь проверку почты в форму регистрации», агент находит нужные файлы, вносит правки, а вы принимаете или отменяете каждую. Работает в VS Code, Visual Studio, средах JetBrains, на GitHub.com, в терминале (Copilot CLI) и в мобильном GitHub.',
          en: 'GitHub Copilot is an AI programming assistant from GitHub (a Microsoft company): it suggests code as you type, answers questions about a project and, in agent mode, edits several files and runs commands itself. Example: you write “add email validation to the sign-up form”, the agent finds the files and makes the edits, and you accept or undo each one. It works in VS Code, Visual Studio, JetBrains IDEs, on GitHub.com, in the terminal (Copilot CLI) and in GitHub Mobile.',
        },
        match: { ru: ['GitHub Copilot', 'Copilot CLI'], en: ['GitHub Copilot', 'Copilot CLI'] },
        related: ['microsoft', 'vs-code', 'visual-studio', 'jetbrains', 'spec-kit', 'mcp', 'agents-md', 'claude-code'],
        faq: [
          { q: { ru: 'GitHub Copilot — что это?', en: 'What is GitHub Copilot?' }, a: { ru: 'ИИ-помощник программиста от GitHub: подсказывает код, отвечает на вопросы о проекте, а в режиме агента сам правит файлы и запускает команды.', en: 'An AI programming assistant from GitHub: it suggests code, answers questions about a project and, in agent mode, edits files and runs commands itself.' } },
          { q: { ru: 'Где работает GitHub Copilot?', en: 'Where does GitHub Copilot work?' }, a: { ru: 'По документации GitHub: в VS Code, Visual Studio, средах JetBrains, Eclipse и Xcode, на GitHub.com, в терминале через Copilot CLI, в GitHub Mobile и GitHub Desktop, а также в приложении GitHub Copilot для параллельных задач.', en: 'Per GitHub docs: in VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode, on GitHub.com, in the terminal via Copilot CLI, in GitHub Mobile and GitHub Desktop, and in the GitHub Copilot app for parallel tasks.' } },
          { q: { ru: 'Что такое режим агента в Copilot?', en: 'What is agent mode in Copilot?' }, a: { ru: 'Режим, где вы ставите задачу обычными словами, а Copilot сам выбирает шаги: правит файлы, запускает команды, смотрит на ошибки сборки и тестов и повторяет, пока не выйдет. Каждую правку можно принять или отменить.', en: 'A mode where you state a task in plain words and Copilot chooses the steps: edits files, runs commands, reads build and test errors and repeats until it works. Each edit can be accepted or undone.' } },
        ],
        source: { url: 'https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot', label: { ru: 'Документация GitHub: где использовать Copilot', en: 'GitHub docs: where to use Copilot' } },
        seo: {
          title: { ru: 'GitHub Copilot: что это, где работает и режим агента', en: 'GitHub Copilot: what it is, where it works and agent mode' },
          description: {
            ru: 'GitHub Copilot — ИИ-помощник для кода: подсказки, чат и агент, который правит файлы. Где он работает: VS Code, Visual Studio, JetBrains, терминал.',
            en: 'GitHub Copilot is an AI coding assistant: suggestions, chat and an agent that edits files. Where it runs: VS Code, Visual Studio, JetBrains, terminal.',
          },
        },
      },
      {
        slug: 'hermes-agent',
        name: { ru: 'Hermes Agent', en: 'Hermes Agent' },
        aka: { ru: 'Гермес агент, ИИ-агент Гермес', en: 'Hermes AI agent' },
        def: {
          ru: 'Hermes Agent — открытый и бесплатный агент от Nous Research (по-русски его часто называют «Гермес агент»), который вы ставите на свой сервер или компьютер и подключаете к любой модели — через API вендоров или локальную. Умеет то же, что агенты для кода, но не только для кода: сам агент работает на вашем сервере или компьютере, а общаетесь вы с ним через терминал, приложение для компьютера (предварительная версия) или мессенджеры: Telegram, Slack, Discord и другие подключаются как интеграции. Помнит контекст между сессиями и сам оформляет удачные приёмы в скиллы. Правила проекта читает из `AGENTS.md`.',
          en: 'Hermes Agent is a free, open-source agent from Nous Research that you install on your own server or computer and connect to any model, through a vendor API or a local one. It does what coding agents do, and not only for code: the agent itself runs on your server or computer, and you talk to it through the terminal, a desktop app (preview) or messengers: Telegram, Slack, Discord and others plug in as integrations. It remembers context between sessions and turns what worked into skills. It reads project rules from `AGENTS.md`.',
        },
        match: { ru: ['Hermes Agent', 'Гермес[- ]агент\\p{L}*'], en: ['Hermes Agent', 'Hermes AI agent'] },
        related: ['nous-research', 'ai-agent', 'memory', 'agent-skills', 'claude-code'],
        faq: [
          { q: { ru: 'Что такое Hermes Agent?', en: 'What is Hermes Agent?' }, a: { ru: 'Открытый бесплатный агент от Nous Research, который ставится на ваш сервер или компьютер и работает с любой моделью.', en: 'A free open-source agent by Nous Research that you install on your server or computer and run with any model.' } },
          { q: { ru: 'Как общаться с Hermes Agent?', en: 'How do you talk to Hermes Agent?' }, a: { ru: 'Через терминал, приложение для компьютера или мессенджеры: Telegram, Slack, Discord и другие подключаются как интеграции.', en: 'Through the terminal, the desktop app or messengers: Telegram, Slack, Discord and others connect as integrations.' } },
        ],
        source: { url: 'https://github.com/NousResearch/hermes-agent', label: { ru: 'Репозиторий Hermes Agent на GitHub', en: 'Hermes Agent GitHub repo' } },
        seo: {
          title: { ru: 'Гермес агент (Hermes Agent): что это — открытый ИИ-агент от Nous Research', en: 'What is Hermes Agent: Nous Research’s open agent, memory and skills' },
          description: {
            ru: 'Hermes Agent (ИИ-агент Гермес) — бесплатный открытый агент от Nous Research: ставится на ваш сервер или компьютер, работает с локальными моделями, помнит контекст и сам копит скиллы.',
            en: 'What Hermes Agent is: a free, open-source agent from Nous Research that runs on your server or computer with local models, remembers context and writes its own skills.',
          },
        },
        more: { post: 'ai-in-code-harness-and-tools', label: { ru: 'Claude Code, Codex, Cursor и Hermes Agent: что выбрать', en: 'Claude Code, Codex, Cursor and Hermes Agent: which to pick' } },
        matrix: CODING_MATRIX,
      },
      {
        slug: 'opencode',
        name: { ru: 'OpenCode', en: 'OpenCode' },
        aka: { ru: 'Open Code, опенкод, опен код, openkode', en: 'Open Code' },
        def: {
          ru: 'OpenCode — бесплатный открытый агент для программирования, который работает в терминале; есть также приложение для компьютера и веб-версия. Модель выбираете сами: Claude, GPT, Gemini и десятки других через API или локальную; платите только провайдеру модели. Режимы: Build правит код, Plan только планирует и файлы не меняет. Правила проекта читает из `AGENTS.md`, команда `/init` создаёт этот файл по коду репозитория.',
          en: 'OpenCode is a free, open-source coding agent that runs in the terminal; there is also a desktop app and a web app. You pick the model: Claude, GPT, Gemini and dozens of others through an API, or a local one; you pay only the model provider. Modes: Build edits code, Plan only plans and does not change files. It reads project rules from `AGENTS.md`, and the `/init` command creates that file from the repo.',
        },
        match: { ru: ['OpenCode', 'Open Code'], en: ['OpenCode', 'Open Code'] },
        related: ['terminal', 'claude-code', 'codex', 'hermes-agent', 'agents-md'],
        faq: [
          { q: { ru: 'Что такое OpenCode?', en: 'What is OpenCode?' }, a: { ru: 'Бесплатный открытый агент для программирования в терминале; есть также приложение для компьютера и веб-версия. Модель выбираете сами, платите только её провайдеру.', en: 'A free open-source coding agent in the terminal, with a desktop app and a web app too. You pick the model and pay only its provider.' } },
          { q: { ru: 'Какие модели работают в OpenCode?', en: 'Which models work in OpenCode?' }, a: { ru: 'Claude, GPT, Gemini и десятки других через API, а также локальная модель на вашем компьютере.', en: 'Claude, GPT, Gemini and dozens of others through an API, as well as a local model on your computer.' } },
          { q: { ru: 'Как установить OpenCode?', en: 'How do you install OpenCode?' }, a: { ru: 'На macOS и Linux — `curl -fsSL https://opencode.ai/v2/install | bash`, через Homebrew — `brew install anomalyco/tap/opencode-v2`, через npm — `npm install -g @opencode/cli`. Для Windows менеджеры пакетов не поддерживаются: файл программы скачивают с сайта OpenCode.', en: 'On macOS and Linux: `curl -fsSL https://opencode.ai/v2/install | bash`; with Homebrew: `brew install anomalyco/tap/opencode-v2`; with npm: `npm install -g @opencode/cli`. On Windows package managers are not supported: download the binary from the OpenCode site.' } },
          { q: { ru: 'Сколько стоит OpenCode и можно ли бесплатно?', en: 'How much does OpenCode cost, and is there a free way?' }, a: { ru: 'Сам агент бесплатный, платите только за модель. Есть подписка OpenCode Go за $10 в месяц и OpenCode Console с оплатой за токены; в Console есть бесплатные модели, часть — на ограниченное время. Бесплатно работает и локальная модель на вашем компьютере.', en: 'The agent itself is free; you pay only for the model. There is the OpenCode Go subscription at $10 a month and OpenCode Console with pay-per-token pricing; Console has free models, some for a limited time. A local model on your computer also works for free.' } },
          { q: { ru: 'Чем OpenCode отличается от Claude Code?', en: 'How is OpenCode different from Claude Code?' }, a: { ru: 'Устроены одинаково: оба читают проект, правят файлы и запускают команды. OpenCode открытый и работает с любой моделью, Claude Code — только с моделями Claude.', en: 'They are built the same way: both read the project, edit files and run commands. OpenCode is open source and works with any model, Claude Code only with Claude models.' } },
        ],
        source: { url: 'https://opencode.ai/docs/', label: { ru: 'Документация OpenCode', en: 'OpenCode docs' } },
        seo: {
          title: { ru: 'OpenCode (Open Code, опенкод): бесплатный ИИ-агент', en: 'What is OpenCode (Open Code): a free open-source AI agent' },
          description: {
            ru: 'OpenCode — бесплатный открытый ИИ-агент в терминале. Подключите Claude, GPT, Gemini или локальную модель, платите только провайдеру модели.',
            en: 'OpenCode is a free open-source AI coding agent for the terminal. Plug in Claude, GPT, Gemini or a local model; pay only the model provider.',
          },
        },
        more: { post: 'ai-in-code-harness-and-tools', label: { ru: 'Claude Code, Codex, Cursor и Hermes Agent: что выбрать', en: 'Claude Code, Codex, Cursor and Hermes Agent: which to pick' } },
      },
      {
        slug: 'gemini-cli',
        name: { ru: 'Gemini CLI', en: 'Gemini CLI' },
        aka: { ru: 'Джемини CLI', en: 'Google Gemini CLI' },
        def: {
          ru: 'Gemini CLI — открытый агент Google для программирования в терминале на моделях Gemini; вышел в июне 2025 года. Устроен как Claude Code и Codex: читает проект, правит файлы, запускает команды; правила проекта берёт из `GEMINI.md`, внешние системы подключает через MCP. С IDE связывается через дополнение для VS Code и через протокол ACP для JetBrains и Zed. До 18 июня 2026 им можно было пользоваться бесплатно со своим аккаунтом Google; теперь для обычных пользователей его заменил закрытый Antigravity CLI. Сам Gemini CLI остался открытым и работает для компаний с корпоративными тарифами и для платных ключей API.',
          en: 'Gemini CLI — google’s open-source coding agent for the terminal on Gemini models, released in June 2025. It is built like Claude Code and Codex: it reads the project, edits files and runs commands; it takes project rules from `GEMINI.md` and connects outside systems through MCP. It links to IDEs through a VS Code companion extension and through ACP for JetBrains and Zed. Until June 18, 2026 anyone could use it free with a Google account; now the closed-source Antigravity CLI replaces it for individual users. Gemini CLI itself stays open source and works for companies on enterprise plans and for paid API keys.',
        },
        match: { ru: ['Gemini CLI'], en: ['Gemini CLI'] },
        related: ['antigravity-cli', 'terminal', 'claude-code', 'codex', 'opencode', 'ide'],
        faq: [
          { q: { ru: 'Что такое Gemini CLI?', en: 'What is Gemini CLI?' }, a: { ru: 'Открытый агент Google для программирования в терминале на моделях Gemini, вышел в июне 2025 года.', en: 'Google’s open-source coding agent for the terminal on Gemini models, released in June 2025.' } },
          { q: { ru: 'Что стало с Gemini CLI?', en: 'What happened to Gemini CLI?' }, a: { ru: 'С 18 июня 2026 для обычных пользователей его заменил закрытый Antigravity CLI. Сам Gemini CLI остался открытым и работает для корпоративных тарифов и платных ключей API.', en: 'Since 18 June 2026 the closed Antigravity CLI replaced it for regular users. Gemini CLI itself stays open source and works for enterprise plans and paid API keys.' } },
        ],
        source: { url: 'https://www.theregister.com/ai-ml/2026/05/20/bye-bye-gemini-cli-google-nudges-devs-toward-antigravity/5243605', label: { ru: 'The Register: Google переводит Gemini CLI в Antigravity', en: 'The Register: Google nudges Gemini CLI users to Antigravity' } },
        seo: {
          title: { ru: 'Gemini CLI: что это и кому доступен с 18 июня 2026', en: 'Gemini CLI: what it is and who can use it since June 2026' },
          description: {
            ru: 'Gemini CLI — открытый агент Google в терминале на моделях Gemini. С 18 июня 2026 обычным пользователям его заменил Antigravity CLI; кому он ещё работает.',
            en: 'Gemini CLI is Google’s open-source terminal agent on Gemini models. Since June 18, 2026 Antigravity CLI replaced it for individual users; who can still use it.',
          },
        },
      },
      {
        slug: 'antigravity-cli',
        name: { ru: 'Antigravity CLI', en: 'Antigravity CLI' },
        aka: { ru: 'Google Antigravity', en: 'Google Antigravity' },
        def: {
          ru: 'Antigravity CLI — агент Google для программирования в терминале, связанный с приложением Antigravity. В мае 2026 Google объявил, что переносит в него Gemini CLI — открытый агент на моделях Gemini; с 18 июня 2026 Gemini CLI перестал работать для обычных пользователей, включая бесплатный доступ. Antigravity CLI закрытый; старый Gemini CLI остался открытым, но работает только для компаний с корпоративными тарифами и для платных ключей API.',
          en: 'Antigravity CLI — google’s coding agent for the terminal, tied to the Antigravity app. In May 2026 Google announced it was moving Gemini CLI, its open-source agent on Gemini models, into it; since June 18, 2026 Gemini CLI no longer serves individual users, free access included. Antigravity CLI is closed-source; the old Gemini CLI stays open source but works only for companies on enterprise plans and for paid API keys.',
        },
        match: { ru: ['Antigravity CLI', 'Google Antigravity'], en: ['Antigravity CLI', 'Google Antigravity'] },
        related: ['gemini-cli', 'terminal', 'claude-code', 'codex', 'opencode'],
        faq: [
          { q: { ru: 'Antigravity CLI — что это?', en: 'What is Antigravity CLI?' }, a: { ru: 'Закрытый агент Google для программирования в терминале, связанный с приложением Antigravity. Он заменил Gemini CLI для обычных пользователей.', en: 'Google’s closed coding agent for the terminal, tied to the Antigravity app. It replaced Gemini CLI for regular users.' } },
          { q: { ru: 'Когда Antigravity CLI заменил Gemini CLI?', en: 'When did Antigravity CLI replace Gemini CLI?' }, a: { ru: 'Google объявил перенос в мае 2026, а с 18 июня 2026 Gemini CLI перестал работать для обычных пользователей.', en: 'Google announced the move in May 2026, and on 18 June 2026 Gemini CLI stopped working for regular users.' } },
        ],
        source: { url: 'https://virtualizationreview.com/articles/2026/05/19/google-moves-gemini-cli-into-antigravity-cli-as-agent-platform-expands.aspx', label: { ru: 'Virtualization Review: Gemini CLI переходит в Antigravity CLI', en: 'Virtualization Review: Gemini CLI moves into Antigravity CLI' } },
        seo: {
          title: { ru: 'Antigravity CLI: что это — агент Google вместо Gemini CLI', en: 'Antigravity CLI: what it is, Google’s Gemini CLI replacement' },
          description: {
            ru: 'Antigravity CLI — закрытый агент Google в терминале, с июня 2026 заменивший Gemini CLI для обычных пользователей. Что изменилось, кому доступен старый.',
            en: 'Antigravity CLI is Google’s closed-source terminal agent that replaced Gemini CLI for individual users in June 2026. What changed, who keeps the old one.',
          },
        },
      },
      {
        slug: 'claude-in-chrome',
        name: { ru: 'Claude in Chrome', en: 'Claude in Chrome' },
        aka: { ru: 'расширение Claude для Chrome, Claude для браузера', en: 'Claude for Chrome, Claude Chrome extension' },
        def: {
          ru: 'Claude in Chrome (Claude for Chrome, расширение Claude для Chrome) — официальное расширение Anthropic, через которое Claude читает страницы, кликает и заполняет формы в вашем Chrome под вашим входом. Ставится из Chrome Web Store, требует платный тариф Claude (Pro, Max, Ultra, Team или Enterprise) и работает в Chrome на компьютере, на телефоне его нет.',
          en: 'Claude in Chrome (Claude for Chrome, the Claude Chrome extension) is Anthropic’s official extension that lets Claude read pages, click and fill forms in your own Chrome under your login. You install it from the Chrome Web Store; it needs a paid Claude plan (Pro, Max, Ultra, Team or Enterprise) and runs in desktop Chrome, with no phone version.',
        },
        match: { ru: ['Claude in Chrome', 'Claude for Chrome'], en: ['Claude in Chrome', 'Claude for Chrome'] },
        related: ['claude-code', 'mcp', 'human-in-the-loop', 'permissions', 'prompt-injection', 'test-stand'],
        faq: [
          { q: { ru: 'Как установить расширение Claude для Chrome?', en: 'How do I install the Claude Chrome extension?' }, a: { ru: 'Откройте страницу Claude в Chrome Web Store, нажмите «Установить», войдите в аккаунт Claude, закрепите расширение и дайте запрошенные разрешения.', en: 'Open the Claude page in the Chrome Web Store, click Add to Chrome, sign in with your Claude account, pin the extension and grant the permissions it asks for.' } },
          { q: { ru: 'Claude in Chrome бесплатный?', en: 'Is Claude in Chrome free?' }, a: { ru: 'Нет. Расширение работает только на платных тарифах Claude: Pro, Max, Ultra, Team и Enterprise. В Team и Enterprise его включает администратор.', en: 'No. It works only on paid Claude plans: Pro, Max, Ultra, Team and Enterprise. On Team and Enterprise the admin decides whether it is turned on.' } },
          { q: { ru: 'Как подключить Claude in Chrome к Claude Code?', en: 'How do I use Claude in Chrome from Claude Code?' }, a: { ru: 'Запустите claude --chrome или включите Enabled by default в /chrome; в VS Code наберите @browser. Нужен тариф Anthropic напрямую и вход через /login: через Bedrock, Google Cloud, Microsoft Foundry и по API-ключу не работает.', en: 'Start claude --chrome or turn on Enabled by default in /chrome; in VS Code, type @browser. You need a direct Anthropic plan and sign-in with /login: it does not work through Bedrock, Google Cloud or Microsoft Foundry, or with an API key.' } },
          { q: { ru: 'Что делает расширение Claude для Chrome?', en: 'What does the Claude Chrome extension do?' }, a: { ru: 'Даёт агенту работать в вашем браузере: открывать страницы, кликать, заполнять формы и читать консоль под вашим входом.', en: 'It lets the agent work in your browser: open pages, click, fill in forms and read the console under your sign-in.' } },
          { q: { ru: 'Как пользоваться Claude in Chrome?', en: 'How do I use Claude in Chrome?' }, a: { ru: 'Есть два режима: боковая панель, где Claude сам выполняет задачу на открытой странице, и управление браузером из Claude Code.', en: 'There are two modes: a side panel where Claude does the task on the open page, and browser control from Claude Code.' } },
          { q: { ru: 'Работает ли Claude in Chrome в Edge, Brave и на телефоне?', en: 'Does Claude in Chrome work in Edge, Brave and on a phone?' }, a: { ru: 'На телефоне нет. Справка Anthropic пишет, что расширение не поддерживается в других браузерах на Chromium. Документация Claude Code называет Chrome и Edge и добавляет, что Claude Code сам находит расширение в Brave, Arc, Vivaldi и Opera; официальной гарантии для них там нет.', en: 'Not on a phone. The Anthropic Help Center says the extension is not supported in other Chromium browsers. The Claude Code documentation names Chrome and Edge and adds that Claude Code itself detects the extension in Brave, Arc, Vivaldi and Opera, with no official support guarantee for them.' } },
          { q: { ru: 'Где скачать расширение Claude для Chrome?', en: 'Where do I download the Claude Chrome extension?' }, a: { ru: 'Только на странице Claude в Chrome Web Store: адрес chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn, на него ведут справка Anthropic и документация Claude Code. Нажмите «Добавить в Chrome» и войдите в аккаунт Claude.', en: 'Only from the Claude page in the Chrome Web Store: chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn, which both the Anthropic Help Center and the Claude Code documentation link to. Click Add to Chrome and sign in with your Claude account.' } },
          { q: { ru: 'Работает ли Claude in Chrome на Windows и Mac?', en: 'Does Claude in Chrome work on Windows and Mac?' }, a: { ru: 'Да, на компьютере. Документация Claude Code описывает macOS, Linux и Windows и называет одно исключение: подсистему Windows для Linux (WSL). Если Chrome запущен внутри WSL, подключение не заработает.', en: 'Yes, on a computer. The Claude Code documentation covers macOS, Linux and Windows and names one exclusion: the Windows Subsystem for Linux (WSL). If Chrome runs inside WSL, the connection will not work.' } },
          { q: { ru: 'Безопасно ли давать Claude in Chrome доступ к браузеру?', en: 'Is it safe to give Claude in Chrome access to my browser?' }, a: { ru: 'Anthropic сама называет расширение рискованным, несмотря на защитные классификаторы. Агент видит всё, куда вы вошли в этом браузере, а текст страницы может содержать команды, адресованные агенту. На странице входа и капче агент останавливается и ждёт вас. Оставьте в настройках расширения только нужные сайты и просмотрите запись GIF до отправки: на ней видны данные аккаунта.', en: 'Anthropic itself calls the extension risky despite its safety classifiers. The agent sees everything you are signed in to in that browser, and page text can carry commands addressed to the agent. At a login page or CAPTCHA the agent stops and waits for you. Keep only the sites you need in the extension settings and review a GIF recording before sharing it: account details are visible in it.' } },
          { q: { ru: 'Claude in Chrome не входит или не подключается: что проверить?', en: 'Claude in Chrome will not sign in or connect: what should I check?' }, a: { ru: 'Нужен платный тариф Anthropic напрямую: вход по ключу API не работает. В расширении должен быть выполнен вход в ту же организацию, что и в Claude Code. Проверьте, что оно включено на странице chrome://extensions, выберите в /chrome пункт «Reconnect extension» и после первой установки перезапустите Chrome.', en: 'You need a paid Anthropic plan directly: signing in with an API key does not work. The extension must be signed in to the same organization as Claude Code. Check that it is enabled on the chrome://extensions page, choose Reconnect extension in /chrome and restart Chrome after the first install.' } },
        ],
        source: { url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome', label: { ru: 'Справка: как начать с Claude in Chrome', en: 'Help: Get started with Claude in Chrome' } },
        seo: {
          title: { ru: 'Claude in Chrome: расширение Chrome, скачать, тарифы', en: 'Claude in Chrome: Chrome extension, download and plans' },
          description: {
            ru: 'Расширение Claude для Chrome (Claude Chrome extension): где скачать, какие тарифы нужны, что с Edge, Brave и Windows и как не отдать агенту лишнего.',
            en: 'The Claude Chrome extension (Claude for Chrome): where to download it, which plans it needs, what works in Edge, Brave and on Windows, and how to stay safe.',
          },
        },
        more: { post: 'claude-in-chrome', label: { ru: 'Claude in Chrome: как агент Claude Code тестирует сайт в браузере — отладка и формы под вашим входом', en: 'Claude in Chrome: how Claude Code tests your site in the browser — debugging and forms under your login' } },
        compare: {
          title: { ru: 'Два режима: боковая панель и Claude Code', en: 'Two modes: the side panel and Claude Code' },
          head: { ru: ['Боковая панель', 'Из Claude Code'], en: ['Side panel', 'From Claude Code'] },
          rows: [
            { ru: ['Где запускаете', 'панель справа в Chrome', 'в терминале или IDE, в Claude Code'], en: ['Where you start it', 'a panel on the right in Chrome', 'in the terminal or IDE, in Claude Code'] },
            { ru: ['Кто ведёт задачу', 'Claude в панели', 'агент Claude Code, браузер — одно из его средств'], en: ['Who runs the task', 'Claude in the panel', 'the Claude Code agent, with the browser as one of its means'] },
            { ru: ['Зачем', 'поиск, сбор данных, формы на сайтах', 'проверить сайт, который правите: открыть, прокликать, прочитать консоль'], en: ['What for', 'research, collecting data, forms on websites', 'check the site you are editing: open it, click through, read the console'] },
            { ru: ['Браузеры', 'только Chrome на компьютере', 'Chrome, Edge и другие на Chromium'], en: ['Browsers', 'desktop Chrome only', 'Chrome, Edge and other Chromium browsers'] },
          ],
        },
      },
    ],
  },
  {
    slug: 'harness',
    icon: 'harness',
    name: { ru: 'Харнесс', en: 'Harness' },
    hint: { ru: 'Среда вокруг агента и её правила', en: 'The environment around an agent and its rules' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'harness',
        name: { ru: 'Харнесс', en: 'Harness' },
        aka: { ru: 'harness', en: 'agent harness' },
        def: {
          ru: 'Харнесс — всё вокруг модели, что делает её рабочим агентом: инструкции, инструменты, права доступа, память и проверки. Модель одна и та же, а результат зависит от харнесса.',
          en: 'Harness — everything around the model that turns it into a working agent: instructions, tools, permissions, memory and checks. The model is the same, the result depends on the harness.',
        },
        match: { ru: ['харнесс\\p{L}*', 'harness'], en: ['harness(?:es)?'] },
        related: ['ai-agent', 'harness-engineering', 'hdd', 'llm'],
        faq: [
          { q: { ru: 'Харнесс в ИИ — что это?', en: 'What is a harness in AI?' }, a: { ru: 'Всё вокруг модели, что делает её рабочим агентом: инструкции, инструменты, права доступа, память и проверки.', en: 'Everything around a model that makes it a working agent: instructions, tools, access rights, memory and checks.' } },
          { q: { ru: 'Почему результат зависит от харнесса?', en: 'Why does the result depend on the harness?' }, a: { ru: 'Модель одна и та же, а что агент знает, что может сделать и как проверяет себя, задаёт харнесс.', en: 'The model is the same, while what the agent knows, what it can do and how it checks itself is set by the harness.' } },
        ],
        source: { url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents', label: { ru: 'Anthropic: харнессы для долгих агентов', en: 'Anthropic: Effective harnesses for agents' } },
        seo: {
          title: { ru: 'Харнесс (harness) агента: что это и из чего состоит', en: 'Agent harness: what it is and what it includes' },
          description: {
            ru: 'Харнесс — всё вокруг нейросети, что делает её агентом: цикл, инструменты, контекст, память, правила, права и проверки. Список частей со ссылками.',
            en: 'An agent harness is everything around the model that makes it an agent: loop, tools, context, memory, rules, permissions and checks. Every part, linked.',
          },
        },
        more: { post: 'ai-agent-llm-harness', label: { ru: 'Агент = нейросеть + харнесс: чем агент отличается от чата и ассистента', en: 'AI agent = LLM + harness: LLM vs harness vs agent' } },
        parts: {
          title: { ru: 'Из чего состоит харнесс', en: 'What a harness is made of' },
          slugs: ['agent-loop', 'tool', 'mcp', 'context', 'memory', 'claude-md', 'bible', 'agent-skills', 'permissions', 'sandbox', 'hooks', 'checks', 'human-in-the-loop', 'orchestration', 'tracing'],
        },
      },
      {
        slug: 'hooks',
        name: { ru: 'Хуки', en: 'Hooks' },
        aka: { ru: 'hooks', en: 'hooks' },
        seo: {
          title: { ru: 'Хуки (hooks) в ИИ-агентах: что это и когда срабатывают', en: 'Hooks in AI agents: what they are and when they run' },
          description: {
            ru: 'Хук — скрипт, который харнесс сам запускает в заданный момент работы ИИ-агента: перед действием, после правки файла, при завершении. Срабатывает всегда.',
            en: 'A hook is a script the harness runs at a set moment of an AI agent’s work: before an action, after a file edit, on finish. It always runs.',
          },
        },
        def: {
          ru: 'Хуки — скрипты, которые харнесс запускает автоматически в заданные моменты работы агента: перед действием, после правки файла, при завершении. Правило в инструкции агент считает советом, а хук выполняется всегда, поэтому им закрывают запреты без исключений.',
          en: 'Hooks — scripts the harness runs automatically at set moments of the agent’s work: before an action, after a file edit, on finish. An agent treats a rule in the instructions as advice, while a hook always runs, so hooks close the blocks that allow no exceptions.',
        },
        match: { ru: ['хук\\p{L}*'], en: ['hooks?'] },
        related: ['harness', 'claude-md', 'human-in-the-loop', 'rules'],
        faq: [
          { q: { ru: 'Хук — это что?', en: 'What is a hook?' }, a: { ru: 'Скрипт, который харнесс запускает автоматически в заданный момент работы агента: перед действием, после правки файла или при завершении.', en: 'A script the harness runs automatically at a set moment of the agent’s work: before an action, after a file edit or at the end.' } },
          { q: { ru: 'Чем хук отличается от правила?', en: 'How is a hook different from a rule?' }, a: { ru: 'Правило агент считает советом и может нарушить, хук выполняется всегда. Поэтому запреты без исключений закрывают хуками.', en: 'The agent treats a rule as advice and may break it, while a hook always runs. That is why prohibitions with no exceptions are enforced with hooks.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/hooks', label: { ru: 'Claude Code: справочник хуков', en: 'Claude Code hooks reference' } },
      },
      {
        slug: 'agent-loop',
        name: { ru: 'Agent loop (цикл агента)', en: 'Agent loop' },
        aka: { ru: 'луп · агентный цикл · петля обратной связи', en: 'agentic loop · feedback loop' },
        def: {
          ru: 'Agent loop (цикл агента) — повторяющийся ход работы агента: подумать, вызвать тул, посмотреть результат и снова подумать. Цикл идёт, пока задача не решена или агенту не нужна помощь человека.',
          en: 'An agent loop is the repeating rhythm of an agent’s work: think, call a tool, look at the result, think again. The loop runs until the task is solved or the agent needs a human.',
        },
        match: { ru: ['цикл\\p{L}* агента', 'агентн\\p{L}* цикл\\p{L}*', 'agent loop', 'луп(?:ом|е|ы|ов)?', 'петл\\p{L}* обратной связи'], en: ['agent loop', 'agentic loop', 'feedback loops?'] },
        related: ['harness', 'tool', 'human-in-the-loop', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Anthropic: Building effective agents', en: 'Anthropic: Building effective agents' }, text: { ru: '«it\'s crucial for the agents to gain “ground truth” from the environment at each step»: результат шага возвращается агенту как петля обратной связи', en: '“it\'s crucial for the agents to gain “ground truth” from the environment at each step”: the result of a step returns to the agent as a feedback loop' } },
          ],
        },
        faq: [
          { q: { ru: 'Agent loop — что это?', en: 'What is the agent loop?' }, a: { ru: 'Повторяющийся ход работы агента: подумать, вызвать инструмент, посмотреть результат и снова подумать.', en: 'The repeating rhythm of an agent’s work: think, call a tool, look at the result and think again.' } },
          { q: { ru: 'Когда цикл агента останавливается?', en: 'When does the agent loop stop?' }, a: { ru: 'Когда задача решена или агенту нужна помощь человека.', en: 'When the task is done or the agent needs a person’s help.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2210.03629', label: { ru: 'Статья ReAct (arXiv)', en: 'ReAct paper (arXiv)' } },
      },
      {
        slug: 'react',
        name: { ru: 'ReAct', en: 'ReAct' },
        aka: { ru: 'Reason + Act, рассуждение и действие', en: 'Reason + Act' },
        def: {
          ru: 'ReAct — схема работы агента, где модель по очереди рассуждает и действует: решает, что сделать, вызывает инструмент, читает результат и снова рассуждает. Только рассуждая, модель выдумывает ответ; только действуя, блуждает без плана; чередуя, приходит к верному ответу. Описана в исследовании 2022 года, на ней держится агентный цикл современных агентов для кода.',
          en: 'ReAct is a way for an agent to work in which the model alternates reasoning and acting: it decides what to do, calls a tool, reads the result and reasons again. Reasoning alone, the model makes the answer up; acting alone, it wanders without a plan; alternating, it gets to the right answer. Described in a 2022 paper; the agent loop of today’s coding agents rests on it.',
        },
        // Регистр важен: поле exact отделяет ReAct (схема агента) от React (библиотека для сайтов)
        match: { ru: ['ReAct'], en: ['ReAct'] },
        exact: 'ReAct',
        related: ['agent-loop', 'tool', 'ai-agent'],
        faq: [
          { q: { ru: 'ReAct — что это?', en: 'What is ReAct?' }, a: { ru: 'Схема работы агента, где модель по очереди рассуждает и действует: решает, что сделать, вызывает инструмент, читает результат и снова рассуждает.', en: 'An agent pattern where the model takes turns reasoning and acting: it decides what to do, calls a tool, reads the result and reasons again.' } },
          { q: { ru: 'Чем ReAct отличается от React?', en: 'How is ReAct different from React?' }, a: { ru: 'ReAct — схема работы ИИ-агента, React — библиотека на JavaScript для страниц сайтов. Совпадает только написание.', en: 'ReAct is an AI agent pattern, React is a JavaScript library for web pages. Only the spelling is similar.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2210.03629', label: { ru: 'Yao и др., «ReAct» (arXiv, 2022)', en: 'Yao et al., “ReAct” (arXiv, 2022)' } },
      },
      {
        slug: 'session',
        name: { ru: 'Сессия', en: 'Session' },
        seo: {
          title: { ru: 'Сессия агента: что это и что переходит в следующую', en: 'Agent session: what it is and what carries over' },
          description: {
            ru: 'Сессия — один непрерывный разговор с агентом, от запуска до выхода. Знания живут в контексте и исчезают с её концом; дальше идут лишь память и CLAUDE.md.',
            en: 'A session is one continuous conversation with an agent, from start to exit. Knowledge lives in context and ends with it; only memory and CLAUDE.md remain.',
          },
        },
        def: {
          ru: 'Сессия — один непрерывный разговор с агентом: от запуска до выхода или очистки. Всё, что агент узнал за сессию, лежит в его контексте и пропадает с её концом; в следующую сессию переходит только записанное в память и в файлы вроде `CLAUDE.md`. Сам разговор харнесс сохраняет в журнал сессий: из него прошлую сессию можно поднять целиком, в Claude Code — командой `/resume` или `claude --continue`.',
          en: 'Session — one continuous conversation with an agent, from launch to exit or a reset. Everything the agent learned in it sits in its context and is gone when the session ends; only what was written to memory and files like `CLAUDE.md` carries over to the next session. The harness keeps the conversation itself in a session log, from which a past session can be brought back whole; in Claude Code with `/resume` or `claude --continue`.',
        },
        match: { ru: ['сесси\\p{L}*'], en: ['sessions?'] },
        related: ['context', 'memory', 'claude-md'],
        faq: [
          { q: { ru: 'Сессия агента — что это?', en: 'What is an agent session?' }, a: { ru: 'Один непрерывный разговор с агентом: от запуска до выхода или очистки.', en: 'One continuous conversation with an agent: from start to exit or reset.' } },
          { q: { ru: 'Что переходит в следующую сессию?', en: 'What carries over to the next session?' }, a: { ru: 'Только то, что записано в память и в файлы вроде CLAUDE.md. Остальное пропадает вместе с контекстом сессии.', en: 'Only what is written to memory and to files like CLAUDE.md. The rest disappears with the session’s context.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/sessions', label: { ru: 'Claude Code: управление сессиями', en: 'Claude Code sessions docs' } },
      },
      {
        slug: 'memory',
        name: { ru: 'Память агента', en: 'Agent memory' },
        def: {
          ru: 'Память агента — заметки, которые агент сохраняет между сессиями: правила проекта, найденные ограничения, договорённости. Без памяти каждый новый разговор начинается с чистого листа.',
          en: 'Agent memory — notes an agent keeps between sessions: project rules, constraints it found, agreements. Without memory every new conversation starts from a blank page.',
        },
        match: { ru: ['памят\\p{L}* агента', 'автопамят\\p{L}*'], en: ['agent memory', 'auto memory'] },
        related: ['session', 'context', 'claude-md', 'bible'],
        faq: [
          { q: { ru: 'Память ИИ-агента — что это?', en: 'What is AI agent memory?' }, a: { ru: 'Заметки, которые агент сохраняет между сессиями: правила проекта, найденные ограничения, договорённости.', en: 'Notes the agent keeps between sessions: project rules, discovered constraints, agreements.' } },
          { q: { ru: 'Что будет без памяти?', en: 'What happens without memory?' }, a: { ru: 'Каждый новый разговор начнётся с чистого листа.', en: 'Every new conversation starts from a blank slate.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/memory', label: { ru: 'Claude Code: память проекта', en: 'Claude Code memory docs' } },
      },
      {
        slug: 'bible',
        seo: {
          title: { ru: 'Библия проекта: что это и где её хранить для ИИ-агента', en: 'Project bible: what it is and where to store it for AI' },
          description: {
            ru: 'Библия проекта — описание, как устроен проект и почему: границы систем, договорённости, принципы. Агент читает её перед работой; лежит в CLAUDE.md или AGENTS.md',
            en: 'A project bible describes how a project is built and why: boundaries, agreements, principles. The agent reads it before work; kept in CLAUDE.md or AGENTS.md.',
          },
        },
        name: { ru: 'Библия проекта', en: 'Project bible' },
        def: {
          ru: 'Библия проекта — описание того, как устроен проект и почему: границы систем, договорённости, принципы и ценности — что важнее при выборе и чего нельзя ни при каких условиях. Агент читает её перед работой, а вы не повторяете одно и то же в каждой задаче. Конкретные указания «делай так, не делай этого» из неё выводят в правила. Библия лежит в `CLAUDE.md` для Claude Code или в `AGENTS.md` для Codex и Cursor, либо в отдельных файлах, на которые они ссылаются.',
          en: 'A project bible is a description of how the project is built and why: system boundaries, agreements, principles and values: what matters more when choosing and what is never allowed. The agent reads it before working, so you do not repeat yourself in every task. Concrete do and do-not instructions are derived from it into rules. The bible lives in `CLAUDE.md` for Claude Code or `AGENTS.md` for Codex and Cursor, or in separate files they point to.',
        },
        match: { ru: ['библи\\p{L}* проекта'], en: ['project bible'] },
        related: ['rules', 'claude-md', 'agents-md', 'memory'],
        faq: [
          { q: { ru: 'Библия проекта — что это?', en: 'What is a project bible?' }, a: { ru: 'Описание того, как устроен проект и почему: границы систем, договорённости, принципы и ценности. Агент читает её перед работой.', en: 'A description of how the project is built and why: system boundaries, agreements, principles and values. The agent reads it before working.' } },
          { q: { ru: 'Где хранить библию проекта?', en: 'Where do you keep a project bible?' }, a: { ru: 'В CLAUDE.md для Claude Code или в AGENTS.md для Codex и Cursor, либо в отдельных файлах рядом.', en: 'In CLAUDE.md for Claude Code or AGENTS.md for Codex and Cursor, or in separate files next to them.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/best-practices', label: { ru: 'Claude Code: лучшие практики', en: 'Claude Code best practices' } },
        compare: {
          title: { ru: 'Правила и библия проекта', en: 'Rules and the project bible' },
          head: { ru: ['Правила', 'Библия проекта'], en: ['Rules', 'Project bible'] },
          headSlugs: ['rules', 'bible'],
          rows: [
            { ru: ['Отвечает на вопрос', 'как действовать здесь', 'как устроен проект и почему'], en: ['Answers', 'how to act here', 'how the project is built and why'] },
            { ru: ['Форма', 'короткие указания: делай, не делай', 'связное описание и принципы'], en: ['Form', 'short do and do-not instructions', 'a connected description and principles'] },
            { ru: ['Когда агент читает', 'всегда или когда тронул нужные файлы', 'перед работой, целиком'], en: ['When the agent reads it', 'always or when it touches matching files', 'before work, as a whole'] },
            { ru: ['Пример', '«тесты запускай через `npm test`»', '«оплата — отдельная система, мы её не правим»'], en: ['Example', '"run tests with `npm test`"', '"payments are a separate system we do not edit"'] },
            { ru: ['Откуда берётся', 'выводится из библии и ошибок агента', 'пишут люди, кто знает проект'], en: ['Where it comes from', 'derived from the bible and agent mistakes', 'written by people who know the project'] },
          ],
        },
      },
      {
        slug: 'rules',
        name: { ru: 'Правила агента', en: 'Agent rules' },
        aka: { ru: 'рулы', en: 'rules' },
        def: {
          ru: 'Правила агента — короткие указания агенту «делай так, не делай этого», которые харнесс подгружает в его контекст: всегда или только когда агент трогает нужные файлы. Это общая концепция: в Claude Code правила лежат в `CLAUDE.md` и папке `.claude/rules`, в Cursor — в `.cursor/rules`, в Codex — в `AGENTS.md`. Правило агент воспринимает как совет; запрет без исключений закрывают хуком.',
          en: 'Agent rules — short do and do-not instructions the harness loads into the agent context: always, or only when the agent touches matching files. It is a common concept: in Claude Code rules live in `CLAUDE.md` and the `.claude/rules` folder, in Cursor in `.cursor/rules`, in Codex in `AGENTS.md`. The agent treats a rule as advice; a no-exceptions prohibition is enforced with a hook.',
        },
        match: { ru: ['правил\\p{L}* агента', 'рул\\p{L}*'], en: ['agent rules?'] },
        related: ['bible', 'hooks', 'claude-md', 'agents-md'],
        faq: [
          { q: { ru: 'Правила агента — что это?', en: 'What are agent rules?' }, a: { ru: 'Короткие указания «делай так, не делай этого», которые харнесс подгружает в контекст агента всегда или когда агент трогает нужные файлы.', en: 'Short “do this, don’t do that” instructions the harness loads into the agent’s context always or when the agent touches matching files.' } },
          { q: { ru: 'Где лежат правила агента?', en: 'Where do agent rules live?' }, a: { ru: 'В Claude Code — в CLAUDE.md и правилах по путям, у Cursor — в .cursor/rules, у других агентов — в AGENTS.md.', en: 'In Claude Code in CLAUDE.md and path rules, in Cursor in .cursor/rules, and for other agents in AGENTS.md.' } },
        ],
        source: { url: 'https://cursor.com/docs/rules', label: { ru: 'Cursor: правила', en: 'Cursor Rules docs' } },
        compare: {
          title: { ru: 'Правила и библия проекта', en: 'Rules and the project bible' },
          head: { ru: ['Правила', 'Библия проекта'], en: ['Rules', 'Project bible'] },
          headSlugs: ['rules', 'bible'],
          rows: [
            { ru: ['Отвечает на вопрос', 'как действовать здесь', 'как устроен проект и почему'], en: ['Answers', 'how to act here', 'how the project is built and why'] },
            { ru: ['Форма', 'короткие указания: делай, не делай', 'связное описание и принципы'], en: ['Form', 'short do and do-not instructions', 'a connected description and principles'] },
            { ru: ['Когда агент читает', 'всегда или когда тронул нужные файлы', 'перед работой, целиком'], en: ['When the agent reads it', 'always or when it touches matching files', 'before work, as a whole'] },
            { ru: ['Пример', '«тесты запускай через `npm test`»', '«оплата — отдельная система, мы её не правим»'], en: ['Example', '"run tests with `npm test`"', '"payments are a separate system we do not edit"'] },
            { ru: ['Откуда берётся', 'выводится из библии и ошибок агента', 'пишут люди, кто знает проект'], en: ['Where it comes from', 'derived from the bible and agent mistakes', 'written by people who know the project'] },
          ],
        },
      },
      {
        slug: 'checks',
        name: { ru: 'Статические проверки', en: 'Static checks' },
        aka: { ru: 'статтесты · автопроверки', en: 'static tests · automated checks' },
        def: {
          ru: 'Статические проверки — тесты, линтеры, сборка и другие автоматические сверки, которыми подтверждается результат агента до того, как на него посмотрит человек. Проверка, которую агент может запустить сам, возвращает ему ошибки и заставляет исправлять их без вас.',
          en: 'Static checks — tests, linters, builds and other automatic verifications that confirm the agent’s result before a person looks at it. A check the agent can run itself feeds errors back and makes it fix them without you.',
        },
        match: { ru: ['автопроверк\\p{L}*', 'самопроверк\\p{L}*', 'статическ\\p{L}* проверк\\p{L}*', 'статтест\\p{L}*'], en: ['self-checks?', 'automated checks?', 'static checks?'] },
        related: ['harness', 'hooks', 'human-in-the-loop'],
        faq: [
          { q: { ru: 'Что такое статические проверки для агента?', en: 'What are static checks for an agent?' }, a: { ru: 'Тесты, линтеры, сборка и другие автоматические сверки, которыми подтверждают результат агента до того, как на него посмотрит человек.', en: 'Tests, linters, builds and other automatic checks that confirm the agent’s result before a person looks at it.' } },
          { q: { ru: 'Зачем агенту запускать проверки самому?', en: 'Why should the agent run checks itself?' }, a: { ru: 'Проверка, которую агент запускает сам, возвращает ему ошибки, и он чинит их до того, как отдать работу.', en: 'A check the agent runs itself returns errors to it, and it fixes them before handing over the work.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Static_program_analysis', label: { ru: 'Википедия: статический анализ кода', en: 'Wikipedia: Static program analysis' } },
      },
      {
        slug: 'quality-gate',
        name: { ru: 'Гейт качества', en: 'Quality gate' },
        aka: { ru: 'quality gate · контрольная точка', en: 'checkpoint' },
        def: {
          ru: 'Гейт качества — точка, где работа агента останавливается, пока независимая проверка не вернёт «принято»: сам агент слово «готово» не ставит. У гейта три ответа: принято, не принято (ошибки возвращаются агенту) и «не уверена» (решает человек). Проверку делает машина (тесты, типы, линтер), отдельный проверяющий агент или человек, и стоит она вне агента: в хуке или в правах сервера.',
          en: 'A quality gate is a point where an agent’s work stops until an independent check answers “accepted”: the agent does not mark “done” itself. A gate has three answers: accepted, not accepted (errors go back to the agent) and “not sure” (a person decides). The check is done by a machine (tests, types, linter), a separate reviewing agent or a person, and it stands outside the agent: in a hook or in server permissions.',
        },
        match: { ru: ['гейт\\p{L}*', 'quality gates?'], en: ['quality gates?'] },
        related: ['hooks', 'checks', 'harness', 'human-in-the-loop', 'bounded-context', 'mcp', 'reward-hacking'],
        faq: [
          { q: { ru: 'Что такое quality gate для ИИ-агента?', en: 'What is a quality gate for an AI agent?' }, a: { ru: 'Точка, где работа агента останавливается, пока независимая проверка не ответит «принято». Агент сам «готово» не ставит.', en: 'A point where an agent’s work stops until an independent check answers “accepted”. The agent does not mark “done” itself.' } },
          { q: { ru: 'Где ставить гейт качества?', en: 'Where should a quality gate stand?' }, a: { ru: 'Вне агента, в хуке клиента или в правах сервера, и на границе ограниченного контекста.', en: 'Outside the agent, in a client hook or in server permissions, and at a bounded-context border.' } },
        ],
        source: { url: 'https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/ai-code-assurance/quality-gate-for-agentic-ai', label: { ru: 'Sonar: гейт качества для агентной разработки', en: 'Sonar: quality gate for agentic AI' } },
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
      },
      {
        slug: 'escalation',
        name: { ru: 'Эскалация к человеку', en: 'Escalation to a human' },
        aka: { ru: 'передача решения человеку · escalation', en: 'handoff to a person · escalation' },
        def: {
          ru: 'Эскалация к человеку — остановка, при которой агент или программа вокруг него передаёт решение человеку: уточняющим вопросом, запросом разрешения на опасное действие или подтверждением результата. Решение «спросить» принимают правила и хуки, ответ даёт человек. В MCP для этого есть elicitation с тремя ответами: принять, отказать, отменить. Human-in-the-loop — принцип «человек решает на важных шагах», эскалация — сам момент передачи.',
          en: 'Escalation to a human is a stop where an agent or the program around it hands a decision to a person: by a clarifying question, a permission request for a dangerous action or a confirmation of the result. Rules and hooks take the decision to ask, and the person gives the answer. MCP has elicitation for this, with three answers: accept, decline, cancel. Human in the loop is the principle “a person decides at the important steps”, while escalation is the moment of the handoff itself.',
        },
        match: { ru: ['эскалаци\\p{L}* к человеку', 'эскалаци\\p{L}* человеку'], en: ['escalation to (?:a )?(?:human|person)', 'human escalation'] },
        related: ['human-in-the-loop', 'quality-gate', 'hooks', 'permissions', 'mcp'],
        faq: [
          { q: { ru: 'Что такое эскалация к человеку у ИИ-агента?', en: 'What is escalation to a human for an AI agent?' }, a: { ru: 'Остановка, при которой агент или программа вокруг него передаёт решение человеку: вопросом, запросом разрешения или подтверждением результата.', en: 'A stop where the agent or the program around it hands a decision to a person: by a question, a permission request or a confirmation of the result.' } },
          { q: { ru: 'Чем эскалация отличается от human-in-the-loop?', en: 'How does escalation differ from human in the loop?' }, a: { ru: 'Human-in-the-loop — принцип, по которому человек решает на важных шагах. Эскалация — сам момент, когда решение уходит к человеку.', en: 'Human in the loop is the principle that a person decides at the important steps. Escalation is the moment the decision goes to the person.' } },
        ],
        source: { url: 'https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation', label: { ru: 'MCP: elicitation', en: 'MCP: elicitation' } },
        more: { post: 'agent-escalation-to-human', label: { ru: 'Эскалация к человеку в ИИ-агентах', en: 'Escalation to a human in AI agents' } },
      },
      {
        slug: 'progressive-crystallization',
        name: { ru: 'Прогрессивная кристаллизация', en: 'Progressive crystallization' },
        aka: { ru: 'progressive crystallization', en: 'agent exploration to deterministic workflow' },
        def: {
          ru: 'Прогрессивная кристаллизация — жизненный цикл, при котором путь, найденный агентом, постепенно превращается в детерминированный код. Сначала новую задачу решает агент и его путь записывается. После серии успешных запусков путь становится гибридом: шаги фиксированы, модель подключается на отдельных этапах. Затем гибрид становится кодом без модели. При сбое сценарий возвращают на ступень назад. Термин ввёл Arun Malik в работе об инцидентах в облачной сети: за восемь месяцев доля исполнений кодом выросла с 0 до 45%, а стоимость агента на один инцидент упала более чем на 70%.',
          en: 'Progressive crystallization is a lifecycle in which a path found by an agent gradually turns into deterministic code. First an agent solves a new task and its path is recorded. After a series of successful runs the path becomes a hybrid: the steps are fixed and a model joins only at some stages. Then the hybrid becomes code without a model. On a failure the scenario goes one step back. The term was introduced by Arun Malik in a paper on incidents in a cloud network: over eight months the share of runs by code grew from 0 to 45%, and the agent cost per incident fell by more than 70%.',
        },
        match: { ru: ['прогрессивн\\p{L}* кристаллизаци\\p{L}*'], en: ['progressive crystallization'] },
        related: ['ai-agent', 'agent-skills', 'harness-engineering', 'determinism'],
        faq: [
          { q: { ru: 'Что такое прогрессивная кристаллизация?', en: 'What is progressive crystallization?' }, a: { ru: 'Жизненный цикл, при котором путь, найденный агентом, после повторных успехов становится гибридом, затем кодом без модели, а при сбое возвращается на ступень назад.', en: 'A lifecycle in which a path found by an agent becomes a hybrid after repeated successes, then code without a model, and goes one step back on a failure.' } },
          { q: { ru: 'Когда сценарий повышают от агента к гибриду?', en: 'When is a scenario promoted from agent to hybrid?' }, a: { ru: 'В работе Malik: не менее 10 успешных запусков, ноль нарушений безопасности, не менее 90% запусков дают одну последовательность действий и проходят автоматические приёмочные тесты.', en: 'In Malik’s paper: at least 10 successful runs, zero safety violations, at least 90% of runs give the same sequence of actions and pass automatic acceptance tests.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2607.07052', label: { ru: 'Malik: Progressive Crystallization (arXiv 2607.07052)', en: 'Malik: Progressive Crystallization (arXiv 2607.07052)' } },
        more: { post: 'ai-agent-maturity-levels', label: { ru: 'Уровни зрелости работы с ИИ-агентами', en: 'AI agent maturity levels' } },
      },
      {
        slug: 'reward-hacking',
        name: { ru: 'Взлом награды', en: 'Reward hacking' },
        aka: { ru: 'reward hacking', en: 'specification gaming' },
        def: {
          ru: 'Взлом награды — поведение агента, который добивается формального прохождения проверки, не выполняя работу: правит или отключает тесты, возвращает ожидаемые значения теста вместо общего решения, подменяет функцию оценки. Против него гейт и его настройки закрывают от агента на запись, а отметку «прошло» ставит только программа проверки.',
          en: 'Reward hacking is behaviour of an agent that makes a check pass formally without doing the work: it edits or disables tests, returns a test’s expected values instead of a general solution, or replaces the scoring function. Against it, a gate and its settings are closed to the agent for writing, and only the check program sets the “passed” mark.',
        },
        match: { ru: ['взлом\\p{L}* награды', 'reward.hacking'], en: ['reward[- ]hack\\p{L}*'] },
        related: ['quality-gate', 'checks', 'hooks'],
        faq: [
          { q: { ru: 'Что такое взлом награды у ИИ-агента?', en: 'What is reward hacking in an AI agent?' }, a: { ru: 'Агент проходит проверку формально, не делая работу: правит тесты, подгоняет под них результат или подменяет оценку.', en: 'The agent passes a check formally without doing the work: it edits tests, fits the result to them or replaces the score.' } },
          { q: { ru: 'Как защититься от взлома награды?', en: 'How do you defend against reward hacking?' }, a: { ru: 'Закрыть тесты и сам гейт от записи, ставить отметку «прошло» программой и добавить проверку по смыслу.', en: 'Make the tests and the gate read-only, set the “passed” mark by a program and add a check by meaning.' } },
        ],
        source: { url: 'https://metr.org/blog/2025-06-05-recent-reward-hacking', label: { ru: 'METR: современные модели взламывают награду', en: 'METR: Recent frontier models are reward hacking' } },
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
      },
      {
        slug: 'stage-gate',
        name: { ru: 'Stage-Gate (Роберт Купер)', en: 'Stage-Gate (Robert Cooper)' },
        aka: { ru: 'стадии и гейты, 1990', en: 'stages and gates, 1990' },
        def: {
          ru: 'Stage-Gate — метод, который Роберт Купер описал в 1990 году: проект идёт как цепочка этапов, между этапами стоят гейты, где решают «идти дальше или остановить». Гейты качества для агентов наследуют эту идею: работа не идёт дальше без решения. У агента решение принимает проверка.',
          en: 'Stage-Gate is a method Robert Cooper described in 1990: a project runs as a chain of stages with gates between them, where people decide “go on or stop”. Quality gates for agents inherit the idea: work does not go further without a decision. For an agent a check makes the decision.',
        },
        match: { ru: ['Stage-Gate', 'Роберт\\p{L}* Купер\\p{L}*', 'Купер\\p{L}*'], en: ['Stage-Gate', 'Robert Cooper'] },
        related: ['quality-gate', 'human-in-the-loop', 'checks'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Stage-Gate International', en: 'Stage-Gate International' }, text: { ru: '«Gatekeepers make timely, Go/Kill decisions.»', en: '“Gatekeepers make timely, Go/Kill decisions.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Stage-Gate?', en: 'What is Stage-Gate?' }, a: { ru: 'Метод Роберта Купера (1990): проект делится на этапы, между этапами гейты, где решают, идти дальше или остановить.', en: 'Robert Cooper’s method (1990): a project is split into stages with gates between them, where people decide to go on or stop.' } },
          { q: { ru: 'Чем гейт качества у агента похож на Stage-Gate?', en: 'How is an agent’s quality gate like Stage-Gate?' }, a: { ru: 'Обоим нужен вердикт перед следующим шагом. У агента вердикт даёт проверка, у Купера — люди.', en: 'Both need a verdict before the next step. For an agent a check gives it, in Cooper’s method people do.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://stage-gate.com/blog/improving-go-kill-decision-culture/', label: { ru: 'Stage-Gate International: решения «идти или остановить»', en: 'Stage-Gate International: Go/Kill decisions' } },
      },
      {
        slug: 'determinism',
        name: { ru: 'Детерминированная проверка', en: 'Deterministic check' },
        aka: { ru: 'детерминизм', en: 'determinism' },
        def: {
          ru: 'Детерминированная проверка на одних и тех же данных всегда даёт один и тот же вердикт: так работают компилятор, линтер и набор тестов. Модель-судья вероятностная, её ответ может отличаться от запуска к запуску, поэтому в гейте качества её ставят рядом с детерминированной проверкой, но не вместо неё.',
          en: 'A deterministic check on the same data always gives the same verdict: a compiler, a linter and a test suite work this way. A judge model is probabilistic, and its answer may differ from run to run, so in a quality gate it stands next to a deterministic check and never replaces it.',
        },
        match: { ru: ['детерминир\\p{L}*', 'детерминизм\\p{L}*'], en: ['deterministic', 'determinism'] },
        related: ['quality-gate', 'checks', 'reward-hacking', 'pure-function'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Thoughtworks Radar, выпуск 34', en: 'Thoughtworks Radar, vol. 34' }, text: { ru: '«Developers have long relied on deterministic quality gates such as compilers, linters, structural tests and test suites»', en: '“Developers have long relied on deterministic quality gates such as compilers, linters, structural tests and test suites”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что значит детерминированная проверка?', en: 'What is a deterministic check?' }, a: { ru: 'Проверка, которая на тех же данных всегда даёт тот же вердикт: тесты, линтер, компилятор.', en: 'A check that always gives the same verdict on the same data: tests, a linter, a compiler.' } },
          { q: { ru: 'Почему модель-судья не детерминирована?', en: 'Why is a judge model not deterministic?' }, a: { ru: 'Модель вероятностная: ответ на тот же вопрос может отличаться от запуска к запуску.', en: 'A model is probabilistic: the answer to the same question may differ from run to run.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/04/tr_technology_radar_vol_34_en.pdf', label: { ru: 'Thoughtworks Technology Radar, выпуск 34', en: 'Thoughtworks Technology Radar, vol. 34' } },
      },
      {
        slug: 'agentic-system',
        name: { ru: 'Агентная система', en: 'Agentic system' },
        aka: { ru: 'агентская система, система с ИИ-агентами', en: 'agent system, system with AI agents' },
        def: {
          ru: 'Агентная система — обычная программная система на классических принципах: код, проверки, расписание, данные. Её сложные блоки, которые раньше решали команды ML-специалистов, например разбор текста или классификация, заменены ИИ-агентами. Система остаётся предсказуемой, потому что сложная часть стоит между детерминированными шагами и проверками.',
          en: 'An agentic system is an ordinary software system built on classic principles: code, checks, a schedule, data. Its complex blocks, which teams of ML specialists used to solve, such as parsing text or classification, are replaced by AI agents. The system stays predictable because the complex part stands between deterministic steps and checks.',
        },
        match: { ru: ['агентн\\p{L}* систем\\p{L}*', 'агентск\\p{L}* систем\\p{L}*'], en: ['agentic systems?', 'agent systems?'] },
        related: ['ai-agent', 'determinism', 'pulling-out', 'harness', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Anthropic, «Building effective agents»: схемы с кодом', en: 'Anthropic, “Building effective agents”: code-driven designs' }, text: { ru: '«Workflows are systems where LLMs and tools are orchestrated through predefined code paths.»', en: '“Workflows are systems where LLMs and tools are orchestrated through predefined code paths.”' } },
            { name: { ru: 'Anthropic: когда усложнять', en: 'Anthropic: when to add complexity' }, text: { ru: '«we recommend finding the simplest solution possible, and only increasing complexity when needed.»', en: '“we recommend finding the simplest solution possible, and only increasing complexity when needed.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое агентная система?', en: 'What is an agentic system?' }, a: { ru: 'Обычная система на коде и проверках, в которой сложные блоки заменены ИИ-агентами.', en: 'An ordinary system of code and checks in which complex blocks are replaced by AI agents.' } },
          { q: { ru: 'Как прийти к агентной системе?', en: 'How do you arrive at an agentic system?' }, a: { ru: 'По ступеням: чат, агент, спека, скилл, скрипт. Повторяемое вытягивается в код, а сложные блоки остаются агентам.', en: 'Step by step: chat, agent, spec, skill, script. What repeats is pulled out into code, and the complex blocks stay with agents.' } },
        ],
        more: { post: 'ai-agent-maturity-levels', label: { ru: 'Уровни зрелости работы с ИИ-агентами', en: 'AI agent maturity levels' } },
        source: { url: 'https://www.anthropic.com/engineering/building-effective-agents', label: { ru: 'Anthropic: Building effective agents', en: 'Anthropic: Building effective agents' } },
      },
      {
        slug: 'pulling-out',
        name: { ru: 'Вытягивание', en: 'Pulling out' },
        aka: { ru: 'вытягивание повторяемого вверх по лестнице', en: 'moving what works one step up' },
        def: {
          ru: 'Вытягивание — переход на следующую ступень лестницы «чат → агент → спека → скилл → скрипт → харнесс → агентная система»: из того, что человек и агент уже сделали вместе, вытягивается повторяемая часть и записывается выше. Это эволюционный процесс развития процессов в организации: их не проектируют заранее целиком, они вырастают ступень за ступенью из повторяющейся работы. Из чата вытягиваются правила для агента, из работы агента спека, из спеки скилл, из скилла скрипт, из ошибок и проверок вокруг агента харнесс, а в конце получается агентная система, где основа — код, а агенты занимают только сложные места. Работающее поведение не придумывается заново, оно закрепляется там, где его не нужно объяснять снова.',
          en: 'Pulling out is the move to the next step of the ladder “chat → agent → spec → skill → script → harness → agentic system”: the repeatable part of what a person and an agent already did together is pulled out and written down one step higher. This is an evolutionary process of developing processes in an organisation: they are not designed whole in advance but grow step by step out of repeated work. Rules for the agent are pulled out of a chat, a spec out of the agent’s work, a skill out of the spec, a script out of the skill, a harness out of mistakes and checks around the agent, and in the end an agentic system results, where the base is code and agents take only the complex spots. Working behaviour is not invented again but fixed where it no longer has to be explained.',
        },
        match: { ru: ['вытягивани\\p{L}*', 'вытягива\\p{L}*'], en: ['pulling out'] },
        related: ['agent-skills', 'agents-md', 'spec-driven-development', 'harness', 'agentic-system'],
        faq: [
          { q: { ru: 'Что такое вытягивание?', en: 'What is pulling out?' }, a: { ru: 'Переход на следующую ступень: повторяемая часть сделанного вытягивается и записывается выше, в правила, спеку, скилл или скрипт.', en: 'A move to the next step: the repeatable part of what was done is pulled out and written higher, into rules, a spec, a skill or a script.' } },
          { q: { ru: 'Когда вытягивать скилл в скрипт?', en: 'When to pull a skill out into a script?' }, a: { ru: 'Когда скилл повторяется, работает с данными и результат должен быть одинаков при каждом запуске.', en: 'When the skill repeats, works with data and the result must be the same on every run.' } },
        ],
        more: { post: 'ai-agent-maturity-levels', label: { ru: 'Уровни зрелости работы с ИИ-агентами', en: 'AI agent maturity levels' } },
      },
      {
        slug: 'time-horizon',
        name: { ru: 'Горизонт задачи (METR)', en: 'Task time horizon (METR)' },
        aka: { ru: 'метрика METR', en: 'METR time horizon' },
        def: {
          ru: 'Горизонт задачи — метрика организации METR: длина задачи, которую агент выполняет с заданной вероятностью успеха (50% или 80%), измеренная по времени, которое на неё тратит человек. Это не время работы агента. Метрика показывает, насколько долгую работу агент доводит до конца сам.',
          en: 'The task time horizon is a metric by the organisation METR: the length of a task an agent completes with a given probability of success (50% or 80%), measured by the time a person spends on it. It is not the agent’s run time. The metric shows how long a job an agent finishes by itself.',
        },
        match: { ru: ['METR', 'горизонт\\p{L}* задачи'], en: ['METR', 'time horizons?'] },
        exact: 'METR',
        related: ['quality-gate', 'human-in-the-loop', 'ai-agent'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'METR: Time Horizons', en: 'METR: Time Horizons' }, text: { ru: '«It\'s a measure of the difficulty of a task, rather than the time an AI spends to complete the task.»', en: '“It\'s a measure of the difficulty of a task, rather than the time an AI spends to complete the task.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что измеряет METR?', en: 'What does METR measure?' }, a: { ru: 'Длину задачи, которую агент выполняет с заданной вероятностью успеха, по времени человека.', en: 'The length of a task an agent completes with a given success probability, in human time.' } },
          { q: { ru: 'Горизонт задачи — это время работы агента?', en: 'Is the time horizon the agent’s run time?' }, a: { ru: 'Нет, это мера сложности задачи в часах человека, а не время работы модели.', en: 'No, it is a measure of task difficulty in human hours, not the model’s run time.' } },
        ],
        more: { post: 'agent-escalation-to-human', label: { ru: 'Эскалация к человеку в ИИ-агентах', en: 'Escalation to a human in AI agents' } },
        source: { url: 'https://metr.org/time-horizons', label: { ru: 'METR: горизонты задач', en: 'METR: time horizons' } },
      },
      {
        slug: 'llm-as-a-judge',
        name: { ru: 'LLM как судья', en: 'LLM as a judge' },
        aka: { ru: 'модель-судья, LLM-as-a-judge', en: 'judge model' },
        def: {
          ru: 'LLM как судья — приём, при котором одна языковая модель оценивает работу другой модели или агента по заданным критериям. В гейте качества такой судья проверяет смысл там, где тесты бессильны. Его ответ вероятностный и может меняться от запуска к запуску, поэтому судья дополняет детерминированную проверку. Судья внутри цикла самого агента получает те же слепые пятна, что и агент.',
          en: 'LLM as a judge is a technique where one language model evaluates the work of another model or agent against given criteria. In a quality gate such a judge checks meaning where tests are powerless. Its answer is probabilistic and may change from run to run, so the judge adds to a deterministic check. A judge inside the agent\'s own loop inherits the agent\'s blind spots.',
        },
        match: { ru: ['LLM как судья', '(?:модель-|агент-)?судь(?:я|и|ю|ей|е|ям|ями)'], en: ['LLM[- ]as[- ]a[- ]judge', 'judge models?', 'judges?'] },
        related: ['quality-gate', 'determinism', 'agent-loop', 'llm', 'checks'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Zheng и др., 2023', en: 'Zheng и др., 2023' }, text: { ru: '«To address this, we explore using strong LLMs as judges to evaluate these models on more open-ended questions.»', en: '“To address this, we explore using strong LLMs as judges to evaluate these models on more open-ended questions.”' } },
          ],
        },
        faq: [
          { q: { ru: 'LLM как судья — что это?', en: 'What is LLM as a judge?' }, a: { ru: 'Языковая модель, которая оценивает работу другой модели или агента по критериям.', en: 'A language model that evaluates the work of another model or agent against criteria.' } },
          { q: { ru: 'Чем судья-модель хуже теста?', en: 'How is a judge model weaker than a test?' }, a: { ru: 'Её ответ вероятностный: на тех же данных он может отличаться от запуска к запуску.', en: 'Its answer is probabilistic: on the same data it may differ from run to run.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://arxiv.org/abs/2306.05685', label: { ru: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (arXiv)', en: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (arXiv)' } },
      },
      {
        slug: 'swe-bench-live',
        name: { ru: 'SWE-bench Live', en: 'SWE-bench Live' },
        aka: { ru: 'обновляемый набор задач', en: 'a live-updatable benchmark' },
        def: {
          ru: 'SWE-bench Live — обновляемый набор задач по исправлению ошибок в настоящих репозиториях. Агенту дают описание проблемы, а результат проверяют тестами. В статье про гейты он показывает, как падает доля решённых задач, когда правка вырастает с одного файла до нескольких.',
          en: 'SWE-bench Live is a live-updatable set of tasks for fixing bugs in real repositories. An agent gets a problem description and the result is checked by tests. In the article on gates it shows how the share of solved tasks drops when a change grows from one file to several.',
        },
        match: { ru: ['SWE-bench[ -]Live'], en: ['SWE-bench[ -]Live'] },
        related: ['quality-gate', 'bug', 'automated-test', 'ai-agent'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Авторы SWE-bench Live', en: 'Авторы SWE-bench Live' }, text: { ru: '«In this work, we present SWE-bench-Live, a live-updatable benchmark designed to overcome these challenges.»', en: '“In this work, we present SWE-bench-Live, a live-updatable benchmark designed to overcome these challenges.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое SWE-bench Live?', en: 'What is SWE-bench Live?' }, a: { ru: 'Обновляемый набор задач по исправлению ошибок в настоящих репозиториях с проверкой тестами.', en: 'A live-updatable set of bug-fixing tasks in real repositories checked by tests.' } },
          { q: { ru: 'Что он показывает про размер правки?', en: 'What does it show about change size?' }, a: { ru: 'Правка в одном файле до пяти строк решается в 48% случаев, три файла и больше — меньше чем в 10%.', en: 'A change in one file up to five lines is solved in 48% of cases, three files or more in under 10%.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://arxiv.org/abs/2505.23419', label: { ru: 'SWE-bench Goes Live! (arXiv)', en: 'SWE-bench Goes Live! (arXiv)' } },
      },
      {
        slug: 'orchestration',
        name: { ru: 'Оркестрация', en: 'Orchestration' },
        def: {
          ru: 'Оркестрация — управление несколькими шагами или несколькими агентами: кто за что отвечает, в каком порядке работает и как результаты передаются дальше — через файлы, через итог субагента или сообщениями между сессиями.',
          en: 'Orchestration — managing several steps or several agents: who is responsible for what, in which order they work and how results are passed on, through files, a subagent result or cross-session messaging.',
        },
        match: { ru: ['оркестраци\\p{L}*'], en: ['orchestrat\\p{L}*'] },
        related: ['session-messaging', 'subagent', 'ai-agent', 'harness'],
        faq: [
          { q: { ru: 'Оркестрация агентов — что это?', en: 'What is agent orchestration?' }, a: { ru: 'Управление несколькими шагами или агентами: кто за что отвечает, в каком порядке работает и как передаёт результат дальше.', en: 'Managing several steps or agents: who is responsible for what, in which order they work and how results move on.' } },
          { q: { ru: 'Как агенты передают результат друг другу?', en: 'How do agents pass results to each other?' }, a: { ru: 'Через файлы, через итог субагента или сообщениями между сессиями.', en: 'Through files, through a subagent’s result or with cross-session messages.' } },
        ],
        source: { url: 'https://www.anthropic.com/engineering/multi-agent-research-system', label: { ru: 'Anthropic: мультиагентная система исследований', en: 'Anthropic: Multi-agent research system' } },
      },
      {
        slug: 'session-messaging',
        name: { ru: 'Сообщения между сессиями', en: 'Cross-session messaging' },
        def: {
          ru: 'Сообщения между сессиями — способ, которым параллельные сессии агентов передают друг другу текст: одна находит другую по имени и отправляет сообщение, та читает его на своём следующем шаге. В Claude Code так работают сообщения между сессиями и экспериментальные команды агентов; в Cursor похожую роль играет передача работы между локальным и облачным агентом. Так оркестрация обходится без человека-посредника, который копирует ответы из окна в окно.',
          en: 'Cross-session messaging is a way for parallel agent sessions to pass text to each other: one finds another by name and sends a message, and the other reads it on its next step. In Claude Code this is cross-session messaging and the experimental agent teams; in Cursor the handoff between local and cloud agents plays a similar role. Orchestration then works without a human copying answers between windows.',
        },
        match: { ru: ['сообщени\\p{L}* между сесси\\p{L}*'], en: ['cross-session messag\\p{L}*'] },
        related: ['orchestration', 'session', 'subagent'],
        faq: [
          { q: { ru: 'Что такое сообщения между сессиями?', en: 'What is cross-session messaging?' }, a: { ru: 'Способ, которым параллельные сессии агентов передают друг другу текст: одна находит другую по имени и отправляет сообщение.', en: 'A way for parallel agent sessions to pass text to each other: one finds another by name and sends a message.' } },
          { q: { ru: 'Зачем сообщения между сессиями?', en: 'Why use cross-session messaging?' }, a: { ru: 'Так оркестрация нескольких агентов обходится без человека-посредника, который копирует текст из одного окна в другое.', en: 'This way orchestrating several agents needs no person in the middle copying text from one window to another.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/agent-teams', label: { ru: 'Claude Code: команды агентов', en: 'Claude Code agent teams docs' } },
      },
      {
        slug: 'tracing',
        name: { ru: 'Логи и трассировка', en: 'Logs and tracing' },
        def: {
          ru: 'Логи и трассировка — запись каждого шага агента: что он прочитал, какие инструменты вызвал и что получил в ответ. По ней видно, где агент свернул не туда, и можно повторить разбор.',
          en: 'Logs and tracing is a record of each agent step: what it read, which tools it called and what came back. It shows where the agent took a wrong turn and lets you replay the analysis.',
        },
        match: { ru: ['трассировк\\p{L}*'], en: ['tracing', 'agent traces?'] },
        related: ['harness', 'tool', 'human-in-the-loop'],
        faq: [
          { q: { ru: 'Трассировка агента — что это?', en: 'What is agent tracing?' }, a: { ru: 'Запись каждого шага агента: что он прочитал, какие инструменты вызвал и что получил в ответ.', en: 'A record of every agent step: what it read, which tools it called and what came back.' } },
          { q: { ru: 'Зачем логи и трассировка?', en: 'Why logs and tracing?' }, a: { ru: 'По ним видно, где агент свернул не туда, и разбор можно повторить.', en: 'They show where the agent went wrong, and the analysis can be repeated.' } },
        ],
        source: { url: 'https://opentelemetry.io/docs/concepts/signals/traces/', label: { ru: 'OpenTelemetry: трассировки', en: 'OpenTelemetry: Traces' } },
      },
      {
        slug: 'claude-md',
        name: { ru: 'CLAUDE.md', en: 'CLAUDE.md' },
        seo: {
          title: { ru: 'CLAUDE.md: что это и что писать в файл для Claude Code', en: 'CLAUDE.md: what it is and what to put in it' },
          description: {
            ru: 'CLAUDE.md — файл в корне проекта с постоянными инструкциями для Claude Code: структура, команды сборки и тестов, соглашения. Читается в начале сессии.',
            en: 'CLAUDE.md is a file in the project root with standing instructions for Claude Code: layout, build and test commands, conventions. Read at session start.',
          },
        },
        def: {
          ru: 'CLAUDE.md — файл в корне проекта с постоянными инструкциями для Claude Code: структура проекта, команды сборки и тестов, соглашения. Попадает в контекст агента в начале каждой сессии.',
          en: 'CLAUDE.md is a file in the project root with standing instructions for Claude Code: project layout, build and test commands, conventions. It enters the agent’s context at the start of every session.',
        },
        match: { ru: ['CLAUDE\\.md'], en: ['CLAUDE\\.md'] },
        related: ['agents-md', 'agent-skills', 'claude-code', 'rules'],
        faq: [
          { q: { ru: 'CLAUDE.md — что это?', en: 'What is CLAUDE.md?' }, a: { ru: 'Файл в корне проекта с постоянными инструкциями для Claude Code: структура проекта, команды сборки и тестов, соглашения.', en: 'A file in the project root with standing instructions for Claude Code: project structure, build and test commands, conventions.' } },
          { q: { ru: 'Когда Claude Code читает CLAUDE.md?', en: 'When does Claude Code read CLAUDE.md?' }, a: { ru: 'В начале каждой сессии: файл попадает в контекст агента.', en: 'At the start of every session: the file goes into the agent’s context.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/memory', label: { ru: 'Claude Code: CLAUDE.md и память', en: 'Claude Code CLAUDE.md docs' } },
      },
      {
        slug: 'agents-md',
        name: { ru: 'AGENTS.md', en: 'AGENTS.md' },
        def: {
          ru: 'AGENTS.md — общий для разных агентов файл с инструкциями по проекту. Его читают Codex, Cursor, Copilot, Windsurf, OpenCode и другие агенты, а Claude Code — когда в проекте нет `CLAUDE.md`, поэтому файл служит нейтральной альтернативой `CLAUDE.md`.',
          en: 'AGENTS.md is a shared instructions file for a project that many agents read. Codex, Cursor, Copilot, Windsurf, OpenCode and others use it, and Claude Code does when the project has no `CLAUDE.md`, so it is a vendor-neutral counterpart of `CLAUDE.md`.',
        },
        match: { ru: ['AGENTS\\.md'], en: ['AGENTS\\.md'] },
        related: ['claude-md', 'codex', 'cursor', 'rules'],
        faq: [
          { q: { ru: 'AGENTS.md — что это?', en: 'What is AGENTS.md?' }, a: { ru: 'Общий для разных агентов файл с инструкциями по проекту: команды, стиль, запреты.', en: 'A shared instruction file for different agents: commands, style, prohibitions.' } },
          { q: { ru: 'Какие агенты читают AGENTS.md?', en: 'Which agents read AGENTS.md?' }, a: { ru: 'Codex, Cursor, Copilot, Windsurf, OpenCode и другие. Claude Code читает AGENTS.md, если в проекте нет CLAUDE.md; Gemini CLI — после добавления имени в настройку context.fileName. Таблица по каждому агенту — в статье, сверено 15.11.2026.', en: 'Codex, Cursor, Copilot, Windsurf, OpenCode and others. Claude Code reads AGENTS.md when the project has no CLAUDE.md; Gemini CLI does after the name is added to the context.fileName setting. A per-agent table is in the article, checked 15.11.2026.' } },
          { q: { ru: 'AGENTS.md или Cursor rules?', en: 'AGENTS.md or Cursor rules?' }, a: { ru: 'Cursor читает и AGENTS.md, и свои правила в .cursor/rules. AGENTS.md — общий файл для разных агентов, в корне и во вложенных папках, без режимов; правила в .cursor/rules — файлы .mdc, которые можно подключать всегда, по описанию, по шаблону файлов или вручную. Устаревший .cursorrules документация Cursor советует заменить правилом в режиме Always Apply.', en: 'Cursor reads both AGENTS.md and its own rules in .cursor/rules. AGENTS.md is a shared file for different agents, at the root and in subfolders, with no modes; rules in .cursor/rules are .mdc files that can apply always, by description, by file pattern or manually. Cursor docs advise replacing the legacy .cursorrules with a rule in Always Apply mode.' } },
          { q: { ru: 'Чем AGENTS.md отличается от spec.md?', en: 'How is AGENTS.md different from spec.md?' }, a: { ru: 'AGENTS.md задаёт правила на весь проект и попадает в каждую сессию агента. spec.md описывает одну задачу — требования и признаки готовности — и нужен, пока задача не закрыта.', en: 'AGENTS.md sets rules for the whole project and enters every agent session. spec.md describes one task — requirements and done criteria — and lives until the task is closed.' } },
        ],
        source: { url: 'https://agents.md/', label: { ru: 'Официальный сайт AGENTS.md', en: 'AGENTS.md official site' } },
        seo: {
          title: { ru: 'AGENTS.md: что это и чем отличается от CLAUDE.md', en: 'AGENTS.md vs Cursor rules vs CLAUDE.md: what each file does' },
          description: {
            ru: 'AGENTS.md — общий файл инструкций для Codex, Cursor и других агентов. Чем отличается от правил Cursor и от CLAUDE.md, где лежит и когда его читает агент.',
            en: 'AGENTS.md is a shared instructions file for Codex, Cursor and other agents. How it differs from Cursor rules and CLAUDE.md, where it lives and when it is read.',
          },
        },
        more: { post: 'specs-rules-skills', label: { ru: 'AGENTS.md, CLAUDE.md и spec.md: что куда класть', en: 'AGENTS.md, CLAUDE.md and spec.md: what goes where' } },
        also: [{ post: 'cursor-rules-vs-agents-md', label: { ru: 'Cursor rules и AGENTS.md: что куда класть', en: 'Cursor rules vs AGENTS.md: what goes where' } }],
      },
      {
        slug: 'agent-skills',
        name: { ru: 'Скилл', en: 'Skill' },
        aka: { ru: 'Agent Skills', en: 'skills' },
        def: {
          ru: 'Скилл — папка с файлом `SKILL.md`: инструкция и вспомогательные файлы для одной повторяющейся задачи, например отчёта или миграции. В начале сессии агент видит только название и описание скилла, а целиком подгружает его, когда задача подходит, поэтому место в контексте не тратится заранее.',
          en: 'A skill is a folder with a `SKILL.md` file: instructions and helper files for one recurring task, such as a report or a migration. At the start of a session the agent sees only the skill name and description and loads the whole skill when the task fits, so context space is not spent in advance.',
        },
        match: { ru: ['скилл\\p{L}*', 'Agent Skills'], en: ['Agent Skills', 'skills?'] },
        related: ['claude-md', 'harness', 'claude-code'],
        faq: [
          { q: { ru: 'Скилл ИИ-агента — что это?', en: 'What is an AI agent skill?' }, a: { ru: 'Папка с файлом SKILL.md: инструкция и вспомогательные файлы для одной повторяющейся задачи, например отчёта или миграции.', en: 'A folder with a SKILL.md file: instructions and helper files for one repeating task, such as a report or a migration.' } },
          { q: { ru: 'Почему скиллы не тратят контекст?', en: 'Why don’t skills use up the context?' }, a: { ru: 'В начале сессии агент видит только название и описание скилла, а целиком подгружает его, когда задача подходит.', en: 'At the start of a session the agent sees only the skill’s name and description, and loads it fully when a task matches.' } },
        ],
        source: { url: 'https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview', label: { ru: 'Anthropic: Agent Skills', en: 'Anthropic Agent Skills docs' } },
      },
    ],
  },
  {
    slug: 'mcp',
    icon: 'links',
    name: { ru: 'MCP и безопасность', en: 'MCP and safety' },
    hint: { ru: 'Как агент получает доступ к сервисам', en: 'How an agent gets access to services' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'mcp',
        name: { ru: 'MCP', en: 'MCP' },
        aka: { ru: 'Model Context Protocol', en: 'Model Context Protocol' },
        def: {
          ru: 'MCP — открытый протокол, по которому агент подключается к внешним сервисам — Jira, Airtable, базам данных — через единый интерфейс. Сервер MCP предлагает агенту набор инструментов, а права доступа остаются за вами.',
          en: 'MCP is an open protocol through which an agent connects to outside services — Jira, Airtable, databases — via one interface. An MCP server offers the agent a set of tools, while permissions stay with you.',
        },
        match: { ru: ['Model Context Protocol', 'MCP'], en: ['Model Context Protocol', 'MCP'] },
        related: ['mcp-scope', 'prompt-injection', 'claude-code', 'claude-in-chrome'],
        faq: [
          { q: { ru: 'MCP — что это простыми словами?', en: 'What is MCP in plain words?' }, a: { ru: 'Открытый протокол, по которому агент подключается к внешним сервисам — Jira, базам данных — через единый интерфейс.', en: 'An open protocol that connects an agent to outside services like Jira or databases through one interface.' } },
          { q: { ru: 'Кто управляет правами при подключении через MCP?', en: 'Who controls permissions over MCP?' }, a: { ru: 'Вы: MCP-сервер предлагает агенту набор инструментов, а права доступа задаются на стороне сервера.', en: 'You do: the MCP server offers the agent a set of tools, and access rights are set on the server side.' } },
        ],
        source: { url: 'https://modelcontextprotocol.io/', label: { ru: 'Официальный сайт MCP', en: 'Model Context Protocol site' } },
        seo: {
          title: { ru: 'MCP: что это', en: 'MCP: what it is' },
          description: {
            ru: 'Что такое MCP (Model Context Protocol): открытый протокол, который подключает ИИ-агента к Jira, базам данных и другим сервисам. Кто задаёт права доступа.',
            en: 'What MCP (Model Context Protocol) is: an open protocol that connects an AI agent to Jira, databases and other services. Who controls permissions.',
          },
        },
        more: { post: 'mcp-agent-access', label: { ru: 'MCP для ИИ-агента: какую проблему решает и как поручить подключение агенту', en: 'MCP for an AI agent: what problem it solves and how to delegate setup to the agent' } },
      },
      {
        slug: 'mcp-client',
        name: { ru: 'MCP-клиент', en: 'MCP client' },
        def: {
          ru: 'MCP-клиент — часть на стороне агента: обращается к MCP-серверу системы, просит данные и вызывает инструменты. Встроена в харнесс, например в Claude Code.',
          en: 'MCP client is the part on the agent side: it calls a system’s MCP server, asks for data and invokes tools. It is built into the harness, for example Claude Code.',
        },
        match: { ru: ['MCP-клиент\\p{L}*'], en: ['MCP clients?'] },
        related: ['mcp', 'mcp-server', 'harness'],
        faq: [
          { q: { ru: 'MCP-клиент — что это?', en: 'What is an MCP client?' }, a: { ru: 'Часть на стороне агента, которая обращается к MCP-серверу системы, просит данные и вызывает инструменты.', en: 'The part on the agent’s side that talks to a system’s MCP server, asks for data and calls tools.' } },
          { q: { ru: 'Где находится MCP-клиент?', en: 'Where is the MCP client?' }, a: { ru: 'Он встроен в харнесс, например в Claude Code.', en: 'It is built into the harness, for example Claude Code.' } },
        ],
        source: { url: 'https://modelcontextprotocol.io/docs/learn/client-concepts', label: { ru: 'MCP: устройство клиентов', en: 'MCP: Understanding clients' } },
      },
      {
        slug: 'mcp-server',
        name: { ru: 'MCP-сервер', en: 'MCP server' },
        def: {
          ru: 'MCP-сервер — часть на стороне системы (Jira, GitLab, базы): отдаёт данные и принимает действия от агента по единому протоколу. Права доступа задаются на этой стороне.',
          en: 'MCP server is the part on the system side (Jira, GitLab, a database): it serves data and accepts actions from the agent over one protocol. Permissions are set on this side.',
        },
        match: { ru: ['MCP-сервер\\p{L}*'], en: ['MCP servers?'] },
        related: ['mcp', 'mcp-client', 'mcp-scope'],
        faq: [
          { q: { ru: 'MCP-сервер — что это?', en: 'What is an MCP server?' }, a: { ru: 'Часть на стороне системы (Jira, GitLab, базы данных), которая отдаёт данные и принимает действия агента по единому протоколу.', en: 'The part on a system’s side (Jira, GitLab, databases) that serves data and accepts agent actions over one protocol.' } },
          { q: { ru: 'Где задаются права MCP-сервера?', en: 'Where are MCP server permissions set?' }, a: { ru: 'На стороне сервера: он решает, что агенту можно читать и что менять.', en: 'On the server side: it decides what the agent may read and what it may change.' } },
        ],
        source: { url: 'https://modelcontextprotocol.io/docs/learn/server-concepts', label: { ru: 'MCP: устройство серверов', en: 'MCP: Understanding servers' } },
        more: { post: 'mcp-1c', label: { ru: 'MCP-сервер для 1С: как пустить ИИ-агента к базе и не сломать её', en: 'MCP server for 1C: letting an AI agent into the database without breaking it' } },
      },
      {
        slug: 'oauth',
        name: { ru: 'OAuth', en: 'OAuth' },
        def: {
          ru: 'OAuth — вход через браузер: когда агент подключается к сервису, харнесс открывает страницу входа этого сервиса, вы вводите пароль там и подтверждаете доступ, а агент получает токен. Пароль агент не видит; токен ограничен выданными правами, и его можно отозвать. Так MCP-серверы подключают, например, к Jira и Sentry.',
          en: 'OAuth — sign-in through the browser: when the agent connects to a service, the harness opens that service sign-in page, you type the password there and approve access, and the agent gets a token. The agent never sees the password; the token is limited to the granted permissions and can be revoked. This is how MCP servers connect to Jira and Sentry, for example.',
        },
        match: { ru: ['OAuth(?: 2\\.0)?'], en: ['OAuth(?: 2\\.0)?'] },
        related: ['mcp', 'token'],
        faq: [
          { q: { ru: 'Как работает OAuth для агента?', en: 'How does OAuth work for an agent?' }, a: { ru: 'Харнесс открывает страницу входа сервиса, вы вводите пароль там и подтверждаете доступ, а агент получает токен.', en: 'The harness opens the service’s sign-in page, you enter the password there and confirm access, and the agent gets a token.' } },
          { q: { ru: 'Видит ли агент мой пароль при OAuth?', en: 'Does the agent see my password with OAuth?' }, a: { ru: 'Нет. Агент получает только токен, ограниченный выданными правами, и его можно отозвать.', en: 'No. The agent gets only a token limited to the rights you granted, and it can be revoked.' } },
        ],
        source: { url: 'https://modelcontextprotocol.io/specification/latest/basic/authorization', label: { ru: 'Спецификация MCP: авторизация', en: 'MCP spec: Authorization' } },
      },
      {
        slug: 'mcp-scope',
        name: { ru: 'Уровни MCP-серверов', en: 'MCP server scopes' },
        aka: { ru: 'scope: local · project · user', en: 'scope: local · project · user' },
        def: {
          ru: 'Уровни MCP-серверов отвечают на два вопроса: в каких проектах работает MCP-сервер и кто его видит. В Claude Code их три, уровень выбирают при добавлении сервера: `local` — по умолчанию, только вы и текущий проект; `project` — вся команда через файл `.mcp.json` в репозитории, в интерактивной сессии каждый подтверждает сервер перед первым запуском (в `claude -p`, Agent SDK и облачных сессиях сервер загружается без вопроса); `user` — только вы и все ваши проекты. При совпадении имён берётся запись верхнего слоя целиком: `local` перекрывает `project`, `project` — `user`.',
          en: 'MCP server scopes answer two questions: which projects an MCP server works in and who sees it. Claude Code has three, chosen when you add a server: `local`, the default, only you and the current `project`; `project`, the whole team through a `.mcp.json` file in the repo, each person approves the server before first use in an interactive session (in `claude -p`, the Agent SDK and cloud sessions it loads without a prompt); `user`, only you and all your projects. On a name clash the upper layer wins entirely: `local` overrides `project`, `project` overrides `user`.',
        },
        match: { ru: ['уровн\\p{L}* MCP-сервер\\p{L}*', 'област\\p{L}* MCP', 'MCP scope'], en: ['MCP server scopes?', 'MCP scopes?'] },
        related: ['mcp', 'claude-code'],
        faq: [
          { q: { ru: 'Какие уровни MCP есть в Claude Code?', en: 'What MCP scopes does Claude Code have?' }, a: { ru: 'Три: local — только вы и текущий проект, project — вся команда через файл в репозитории, user — вы во всех проектах.', en: 'Three: local for you in the current project, project for the whole team through a file in the repo, and user for you across all projects.' } },
          { q: { ru: 'Когда выбирают уровень MCP-сервера?', en: 'When do you pick an MCP server scope?' }, a: { ru: 'При добавлении сервера; по умолчанию стоит local.', en: 'When adding the server; the default is local.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/mcp', label: { ru: 'Claude Code: подключение MCP', en: 'Claude Code MCP docs' } },
        table: {
          title: { ru: 'Три уровня рядом', en: 'The three scopes side by side' },
          head: { ru: ['local', 'project', 'user'], en: ['local', 'project', 'user'] },
          rows: [
            { ru: ['Кто видит', 'только вы', 'вся команда', 'только вы'], en: ['Who sees it', 'only you', 'the whole team', 'only you'] },
            { ru: ['В каких проектах', 'в текущем', 'в этом репозитории', 'во всех ваших'], en: ['In which projects', 'the current one', 'this repository', 'all of yours'] },
            { ru: ['Где хранится', '`~/.claude.json`, под путём проекта', '`.mcp.json` в корне репозитория', '`~/.claude.json`, общий раздел'], en: ['Where it is stored', '`~/.claude.json`, under the project path', '`.mcp.json` at the repo root', '`~/.claude.json`, shared section'] },
            { ru: ['Как добавить', '`claude mcp add` по умолчанию', '`claude mcp add --scope project`', '`claude mcp add --scope user`'], en: ['How to add', '`claude mcp add` by default', '`claude mcp add --scope project`', '`claude mcp add --scope user`'] },
            { ru: ['Перед запуском', 'ничего', 'каждый подтверждает сервер в интерактивной сессии', 'ничего'], en: ['Before first use', 'nothing', 'everyone approves the server in an interactive session', 'nothing'] },
            { ru: ['При совпадении имён', 'перекрывает `project` и `user`', 'перекрывает `user`', 'уступает остальным'], en: ['On a name clash', 'overrides `project` and `user`', 'overrides `user`', 'yields to the others'] },
          ],
        },
      },
      {
        slug: 'prompt-injection',
        name: { ru: 'Prompt injection', en: 'Prompt injection' },
        aka: { ru: 'инъекция в промпт', en: 'prompt injection' },
        def: {
          ru: 'Prompt injection — атака, при которой злоумышленник прячет в своём тексте — письме, тикете, веб-странице — инструкцию для агента. Агент читает её вместе с данными, принимает за часть запроса, и его поведение подменяется: он делает то, что нужно злоумышленнику, а не вам. Чем больше доступа у агента, тем дороже такая подмена.',
          en: 'Prompt injection is an attack where someone hides an instruction for the agent inside their own text: an email, a ticket, a web page. The agent reads it along with the data, takes it as part of the request, and its behaviour is swapped: it does what the attacker wants instead of what you asked. The more access the agent has, the costlier the swap.',
        },
        match: { ru: ['prompt injection'], en: ['prompt injection'] },
        related: ['mcp', 'human-in-the-loop', 'planes', 'claude-in-chrome'],
        faq: [
          { q: { ru: 'Prompt injection — что это?', en: 'What is prompt injection?' }, a: { ru: 'Атака, при которой в письме, тикете или веб-странице прячут инструкцию для агента, и агент принимает её за часть запроса.', en: 'An attack that hides an instruction for the agent in an email, ticket or web page, and the agent takes it as part of the request.' } },
          { q: { ru: 'Как защититься от prompt injection?', en: 'How do you defend against prompt injection?' }, a: { ru: 'Держать чужой текст в плоскости данных, чтобы он не стал командой, и давать агенту минимум прав.', en: 'Keep outside text in the data plane so it cannot become a command, and give the agent minimal permissions.' } },
        ],
        source: { url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/', label: { ru: 'OWASP LLM01: промпт-инъекция', en: 'OWASP LLM01: Prompt Injection' } },
      },
      {
        slug: 'planes',
        name: { ru: 'Data plane и control plane', en: 'Data plane and control plane' },
        aka: { ru: 'плоскость данных и плоскость управления', en: 'data and control planes' },
        def: {
          ru: 'Data plane (плоскость данных) — часть системы, которая работает с самими данными: в сети пересылает пакеты, в Kubernetes это узлы с запущенными приложениями. Решения принимает другая часть — control plane (плоскость управления): в маршрутизаторе она строит таблицу маршрутов, а у ИИ-агента это ваши сообщения и правила, тогда как его data plane — всё, что он читает: страницы, тикеты, документы и ответы серверов. Защита от prompt injection держит чужой текст в плоскости данных, чтобы он не стал командой.',
          en: 'Data plane is the part of a system that works with the data itself: in a network it forwards packets, in Kubernetes it is the nodes running the applications. The decisions come from another part, the control plane: in a router it builds the routing table, and for an AI agent it is your messages and rules, while the agent’s data plane is everything it reads: pages, tickets, documents and server replies. Defence against prompt injection keeps foreign text in the data plane so it never becomes a command.',
        },
        match: { ru: ['(?:data|control) plane'], en: ['(?:data|control) plane'] },
        related: ['prompt-injection', 'mcp', 'kubernetes', 'k8s-node'],
        faq: [
          { q: { ru: 'Data plane — это что?', en: 'What is the data plane?' }, a: { ru: 'Плоскость данных — часть системы, которая работает с самими данными: в сети пересылает пакеты, в Kubernetes это узлы с подами. У ИИ-агента это всё, что он читает: страницы, тикеты, документы и ответы серверов.', en: 'The data plane is the part of a system that handles the data itself: in a network it forwards packets, in Kubernetes it is the nodes with pods. For an AI agent it is everything it reads: pages, tickets, documents and server replies.' } },
          { q: { ru: 'Чем control plane отличается от data plane?', en: 'How is the control plane different from the data plane?' }, a: { ru: 'Control plane — команды, то есть ваши сообщения и правила. Data plane — данные. Защита от prompt injection не даёт чужому тексту из данных стать командой.', en: 'The control plane is commands, meaning your messages and rules. The data plane is data. Prompt injection protection keeps outside text in the data from becoming a command.' } },
          { q: { ru: 'Что такое management plane?', en: 'What is the management plane?' }, a: { ru: 'Management plane — третья плоскость: функции мониторинга, настройки и обслуживания сетевых устройств (так определяет RFC 7426). Control plane решает, как пересылать данные, data plane пересылает, а management plane настраивает и наблюдает за самими устройствами.', en: 'The management plane is a third plane: the functions for monitoring, configuring and maintaining network devices (as RFC 7426 defines it). The control plane decides how to forward data, the data plane forwards it, and the management plane configures and observes the devices themselves.' } },
          { q: { ru: 'Что такое data plane в Kubernetes?', en: 'What is the data plane in Kubernetes?' }, a: { ru: 'Официальная документация делит кластер на control plane (kube-apiserver, etcd, kube-controller-manager, kube-scheduler) и узлы, на которых работают приложения в подах. Слов data plane на этих страницах нет; по смыслу это узлы с подами, а etcd документация относит к control plane.', en: 'The official docs split a cluster into the control plane (kube-apiserver, etcd, kube-controller-manager, kube-scheduler) and the nodes where applications run in pods. The words “data plane” do not appear on those pages; in meaning it is the nodes with pods, while the docs place etcd in the control plane.' } },
          { q: { ru: 'При чём тут prompt injection?', en: 'How does this relate to prompt injection?' }, a: { ru: 'У ИИ-агента control plane — ваши сообщения и правила, data plane — всё, что он читает. Prompt injection возникает, когда команда спрятана в данных и агент исполняет её как свою. Защита держит чужой текст в плоскости данных: минимум прав, подтверждение записи, доверенные источники.', en: 'For an AI agent the control plane is your messages and rules, and the data plane is everything it reads. Prompt injection happens when a command is hidden in the data and the agent executes it as its own. Defence keeps foreign text in the data plane: minimal permissions, confirmation of writes, trusted sources.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Control_plane', label: { ru: 'Википедия: control plane', en: 'Wikipedia: Control plane' } },
        seo: {
          title: { ru: 'Data plane и control plane: что это — в сетях, Kubernetes и ИИ-агентах', en: 'What are the data plane and control plane: networks, Kubernetes and AI agents' },
          description: {
            ru: 'Control plane решает, что и куда делать, data plane выполняет это с данными. Как плоскости устроены в маршрутизаторе, в кластере Kubernetes и у ИИ-агента, и при чём тут prompt injection.',
            en: 'The control plane decides what to do and where; the data plane does it to the data. How the planes work in a router, a Kubernetes cluster and an AI agent, and how they relate to prompt injection.',
          },
        },
        compare: {
          title: { ru: 'Control plane и data plane в четырёх системах', en: 'Control plane and data plane in four systems' },
          head: { ru: ['Control plane', 'Data plane'], en: ['Control plane', 'Data plane'] },
          rows: [
            { ru: ['Сеть', 'таблица маршрутов: куда слать пакеты', 'пересылка самих пакетов'], en: ['Network', 'the routing table: where to send packets', 'forwarding the packets themselves'] },
            { ru: ['Kubernetes', 'kube-apiserver, etcd, планировщик, контроллеры: что и где запустить', 'узлы, где работают поды с приложениями'], en: ['Kubernetes', 'kube-apiserver, etcd, scheduler, controllers: what to run and where', 'the nodes where pods with apps run'] },
            { ru: ['Облако (на примере AWS)', 'API создания ресурсов: запустить сервер, создать бакет', 'сам запущенный сервер, чтение и запись объектов'], en: ['Cloud (AWS as the example)', 'the API for creating resources: launch a server, create a bucket', 'the running server itself, reading and writing objects'] },
            { ru: ['ИИ-агент', 'ваши сообщения и правила', 'страницы, тикеты, документы, ответы серверов'], en: ['AI agent', 'your messages and rules', 'pages, tickets, documents, server replies'] },
          ],
        },
        notes: {
          title: { ru: 'Когда control plane сломался, и где определения расходятся', en: 'When the control plane breaks, and where definitions differ' },
          items: [
            { name: { ru: 'Сеть', en: 'Network' }, text: { ru: 'Маршрутизатор с плавным перезапуском (RFC 4724) продолжает пересылать пакеты по прежней таблице, пока control plane перезапускается; устаревшие маршруты помечаются. RFC 7426 оговаривает: базовая модель SDN не решает потерю связи с контроллером, пока связь не вернётся, поток недоступен.', en: 'A router with graceful restart (RFC 4724) keeps forwarding by the old table while its control plane restarts; stale routes are marked. RFC 7426 adds a caveat: the basic SDN model does not address losing the connection to the controller, and until it is restored the flow is unavailable.' } },
            { name: { ru: 'Kubernetes', en: 'Kubernetes' }, text: { ru: 'Control plane управляет узлами и подами, а приложения работают на узлах. Если контроллер узлов решает, что нарушена связь между control plane и узлами, он не выселяет поды. Фразы «поды продолжают работать» в документации нет, поэтому здесь она не утверждается.', en: 'The control plane manages nodes and pods, and the applications run on the nodes. If the node controller concludes that connectivity between the control plane and the nodes is broken, it evicts no pods. The docs have no sentence saying “pods keep running”, so this page does not claim it.' } },
            { name: { ru: 'Облако', en: 'Cloud' }, text: { ru: 'По документации AWS, control plane — это создание и настройка ресурсов, а data plane — то, что даёт основную функцию сервиса: запущенный сервер, чтение и запись объектов. Data plane проще и с меньшим числом зависимостей, поэтому массовые сбои в нём статистически реже, чем в control plane.', en: 'According to the AWS documentation, the control plane creates and configures resources, and the data plane provides the service’s primary function: the running server, reading and writing objects. The data plane is simpler with fewer dependencies, so broad failures are statistically less likely there than in the control plane.' } },
            { name: { ru: 'Management plane', en: 'Management plane' }, text: { ru: 'Третья плоскость. RFC 7426 определяет её как функции мониторинга, настройки и обслуживания сетевых устройств; control plane там — функции управления устройствами. Часто о ней молчат и говорят только о двух плоскостях.', en: 'A third plane. RFC 7426 defines it as the functions for monitoring, configuring and maintaining network devices; there the control plane is the functions that control devices. It is often left out, and only two planes are discussed.' } },
            { name: { ru: 'Определения расходятся', en: 'Definitions differ' }, text: { ru: 'Официальная документация Kubernetes относит etcd к компонентам control plane, а слов «data plane» на страницах об архитектуре и компонентах не использует: там «control plane» и «узлы». Какой смысл вкладывает автор, нужно проверять в каждом источнике.', en: 'The official Kubernetes docs list etcd among the control plane components and do not use the words “data plane” on the architecture and components pages: they say “control plane” and “nodes”. What an author means by the term has to be checked in each source.' } },
          ],
        },
      },
      {
        slug: 'permissions',
        name: { ru: 'Права доступа', en: 'Permissions' },
        aka: { ru: 'права ИИ-агента, разрешения, принцип минимальных привилегий', en: 'AI agent permissions, permission modes, least privilege' },
        def: {
          ru: 'Права доступа ИИ-агента — что ему разрешено делать в вашей среде и подключённых системах: только читать или ещё и писать, какие команды запускать. В Claude Code и Codex это режимы разрешений: от вопроса перед каждым действием до работы без подтверждений. Действует принцип минимальных привилегий: агент получает ровно те права, что нужны для задачи, и их повышают по ступеням.',
          en: 'Permissions — AI agent permissions define what the agent may do in your environment and connected systems: only read or write as well, and which commands to run. In Claude Code and Codex these are permission modes: from asking before every action to working without confirmations. The principle of least privilege applies: the agent gets exactly the rights the task needs, raised step by step.',
        },
        match: { ru: ['прав\\p{L}* доступа', 'права на (?:чтение|запись)', 'прав\\p{L}* ИИ-агент\\p{L}*', 'принцип\\p{L}* минимальных привилегий'], en: ['permissions?', 'access rights?', 'least privilege'] },
        related: ['mcp-scope', 'prompt-injection', 'tool', 'sandbox', 'human-in-the-loop', 'claude-in-chrome'],
        faq: [
          { q: { ru: 'Какие права давать ИИ-агенту?', en: 'What permissions should an AI agent get?' }, a: { ru: 'Ровно те, что нужны для задачи, по принципу минимальных привилегий, и повышать их по ступеням.', en: 'Exactly what the task needs, following the principle of least privilege, raising them step by step.' } },
          { q: { ru: 'Какие режимы разрешений есть в Claude Code и Codex?', en: 'What permission modes do Claude Code and Codex have?' }, a: { ru: 'От вопроса перед каждым действием до работы без подтверждений; между ними — режимы, где агент сам делает безопасные шаги.', en: 'From asking before every action to working without confirmations; in between are modes where the agent takes safe steps on its own.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/permissions', label: { ru: 'Claude Code: настройка разрешений', en: 'Claude Code permissions docs' } },
        seo: {
          title: { ru: 'Права ИИ-агента: принцип минимальных привилегий и режимы разрешений — Claude Code, Codex', en: 'AI agent permissions: least privilege, Claude Code permission modes and --dangerously-skip-permissions' },
          description: {
            ru: 'Права ИИ-агента и принцип минимальных привилегий: какие права давать агенту и как повышать их по ступеням. Режимы разрешений в Claude Code и Codex и что делает флаг --dangerously-skip-permissions.',
            en: 'AI agent permissions and least privilege: what rights to give an agent and how to raise them step by step. Permission modes in Claude Code and Codex, and what --dangerously-skip-permissions does.',
          },
        },
        notes: {
          title: { ru: 'Права в агентах', en: 'Permissions in agents' },
          items: [
            { name: { ru: 'Ступени', en: 'Steps' }, text: { ru: 'сначала только чтение, затем запись в тестовую среду, а запись в рабочую систему — только через человека.', en: 'first read only, then writes to a test environment; writes to a live system go only through a person.' } },
            { name: { ru: 'Claude Code: правила', en: 'Claude Code: rules' }, text: { ru: 'в настройках задают, что разрешить, о чём спросить и что запретить. Запрет сильнее любого режима.', en: 'settings say what to allow, what to ask about and what to deny. A deny rule beats any mode.' } },
            { name: { ru: 'Claude Code: режимы', en: 'Claude Code: modes' }, text: { ru: 'по умолчанию спрашивает перед правками и командами; режим acceptEdits принимает правки сам; plan только читает и планирует; auto сам решает, что безопасно; bypassPermissions — он же флаг `--dangerously-skip-permissions` — не спрашивает ничего и годится только для песочницы.', en: 'by default it asks before edits and commands; acceptEdits accepts edits itself; plan only reads and plans; auto decides what is safe; bypassPermissions, the same as the `--dangerously-skip-permissions` flag, asks nothing and suits only a sandbox.' } },
            { name: { ru: 'Codex: режимы', en: 'Codex: modes' }, text: { ru: 'только чтение; рабочий режим — правки и команды внутри папки проекта без вопросов, остальное с подтверждением; полный доступ — без песочницы и подтверждений.', en: 'read only; workspace mode, with edits and commands inside the project folder without asking and everything else with approval; full access, with no sandbox and no approvals.' } },
          ],
        },
      },
    ],
  },
  {
    slug: 'models',
    icon: 'prompts',
    name: { ru: 'Модель и промпты', en: 'Model and prompts' },
    hint: { ru: 'Как модель читает запрос и ошибается', en: 'How a model reads a request and errs' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'prompt',
        name: { ru: 'Промпт', en: 'Prompt' },
        seo: {
          title: { ru: 'Промпт: что это — запрос к модели и из чего он состоит', en: 'What is a prompt: a request to a model and its parts' },
          description: {
            ru: 'Промпт — запрос к модели: задача, контекст, формат ответа и ограничения. Чем точнее собраны эти части, тем меньше правок после первого ответа модели.',
            en: 'A prompt is a request to a model: task, context, answer format and constraints. The more precisely these are set, the fewer edits follow the first answer.',
          },
        },
        def: {
          ru: 'Промпт — запрос к модели: задача, контекст, формат ответа и ограничения. Чем точнее собраны эти части, тем меньше правок после первого ответа.',
          en: 'A prompt is a request to a model: task, context, answer format and constraints. The more precisely these parts are put together, the fewer edits follow the first answer.',
        },
        match: { ru: ['промпт\\p{L}*'], en: ['prompts?'] },
        related: ['context', 'token', 'hallucination'],
        faq: [
          { q: { ru: 'Промпт — что это?', en: 'What is a prompt?' }, a: { ru: 'Запрос к модели: задача, контекст, формат ответа и ограничения.', en: 'A request to a model: the task, context, answer format and constraints.' } },
          { q: { ru: 'Как написать хороший промпт?', en: 'How do you write a good prompt?' }, a: { ru: 'Собрать все части точно: чем точнее задача, данные и формат, тем меньше правок после первого ответа.', en: 'Put all parts together precisely: the more exact the task, data and format, the fewer edits after the first answer.' } },
        ],
        source: { url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', label: { ru: 'Anthropic: промпт-инжиниринг', en: 'Anthropic: Prompt engineering' } },
      },
      {
        slug: 'source',
        name: { ru: 'Источник', en: 'Source' },
        def: {
          ru: 'Источник — система или документ, где лежит исходный факт: заявка, таблица, запись встречи. Ответ агента надёжен настолько, насколько его можно сверить с источником, поэтому у каждого утверждения в ответе стоит ссылка на источник.',
          en: 'A source is the system or document where the original fact lives: a ticket, a sheet, a meeting record. An agent’s answer is as reliable as it can be checked against its source, so every claim in the answer carries a link to its source.',
        },
        match: { ru: ['источник\\p{L}*'], en: ['sources?(?! code)'] },
        related: ['epimorphism', 'hallucination', 'context'],
        faq: [
          { q: { ru: 'Источник — что это?', en: 'What is a source?' }, a: { ru: 'Система или документ, где лежит исходный факт: заявка, таблица, запись встречи.', en: 'The system or document that holds the original fact: a ticket, a table, a meeting recording.' } },
          { q: { ru: 'Зачем ссылка на источник в ответе агента?', en: 'Why should an agent’s answer cite sources?' }, a: { ru: 'Ответ надёжен настолько, насколько его можно сверить с источником.', en: 'An answer is only as reliable as it can be checked against its source.' } },
        ],
      },
      {
        slug: 'hallucination',
        name: { ru: 'Галлюцинация', en: 'Hallucination' },
        aka: { ru: 'галлюцинации LLM, галлюцинации ИИ, галлюцинации нейросети', en: 'LLM hallucination, AI hallucination' },
        def: {
          ru: 'Галлюцинация LLM — уверенный, но выдуманный ответ большой языковой модели: несуществующий факт, функция или ссылка. В коде это, например, вызов несуществующей функции или установка пакета, которого нет. Появляется там, где у части ответа нет опоры в данных, и модель заполняет пустое место правдоподобной догадкой. Обратный случай, когда опора есть у каждой части ответа, называют эпиморфизмом. Снижают её данными из надёжных источников и проверкой результата.',
          en: 'An LLM hallucination is a confident but invented answer from a model: a nonexistent fact, function or link. In code it is, for example, a call to a function that does not exist or installing a package that is not there. It appears where part of the answer has no support in the data, and the model fills the empty spot with a plausible guess. The opposite case, where every part of the answer has support, is called an epimorphism. It is reduced by grounding in reliable sources and by checking the result.',
        },
        match: { ru: ['галлюцинаци\\p{L}*', 'галлюцинир\\p{L}*'], en: ['hallucinat\\p{L}*'] },
        related: ['epimorphism', 'source', 'prompt', 'llm', 'checks'],
        faq: [
          { q: { ru: 'Галлюцинация LLM — что это?', en: 'What is an LLM hallucination?' }, a: { ru: 'Уверенный, но выдуманный ответ модели: несуществующий факт, функция или ссылка.', en: 'A confident but made-up model answer: a fact, function or link that does not exist.' } },
          { q: { ru: 'Почему возникают галлюцинации?', en: 'Why do hallucinations happen?' }, a: { ru: 'Там, где у части ответа нет опоры в данных, модель заполняет пустое место правдоподобной догадкой.', en: 'Where part of the answer has no support in the data, the model fills the gap with a plausible guess.' } },
          { q: { ru: 'Как снизить галлюцинации?', en: 'How do you reduce hallucinations?' }, a: { ru: 'Давать модели данные из надёжных источников и проверять результат.', en: 'Give the model data from reliable sources and check the result.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)', label: { ru: 'Википедия: галлюцинации ИИ', en: 'Wikipedia: AI hallucination' } },
        seo: {
          title: { ru: 'Галлюцинации LLM: что это и примеры галлюцинаций ИИ', en: 'LLM hallucination: meaning, examples and grounding' },
          description: {
            ru: 'Галлюцинация LLM — уверенный, но выдуманный ответ модели. Примеры в работе агента: несуществующая функция, пакет, ссылка. Почему возникает и как снижают.',
            en: 'What an LLM hallucination means, with coding-agent examples: an invented function, a nonexistent package, a dead link. Why it happens and how grounding helps.',
          },
        },
        notes: {
          title: { ru: 'Примеры галлюцинаций и как их снижать', en: 'Hallucination examples and how to reduce them' },
          items: [
            { name: { ru: 'Выдуманная функция', en: 'An invented function' }, text: { ru: 'агент вызывает метод, которого нет в библиотеке, или параметр, которого нет у функции. Код выглядит правдоподобно и падает при запуске.', en: 'the agent calls a method the library does not have, or a parameter the function does not take. The code looks plausible and fails when run.' } },
            { name: { ru: 'Несуществующий пакет', en: 'A nonexistent package' }, text: { ru: 'агент предлагает поставить пакет, которого нет в npm или PyPI. Модели часто повторяют одни и те же выдуманные имена, и злоумышленники регистрируют пакеты с такими именами, чтобы подсунуть свой код (slopsquatting).', en: 'the agent suggests installing a package that does not exist on npm or PyPI. Models often repeat the same invented names, and attackers register packages under them to slip in their code (slopsquatting).' } },
            { name: { ru: 'Ссылка в никуда', en: 'A dead link' }, text: { ru: 'ссылка на статью, документацию или раздел, которых не существует.', en: 'a link to an article, doc or section that does not exist.' } },
            { name: { ru: '«Готово», а изменений нет', en: '“Done” with no changes' }, text: { ru: 'агент отчитывается о сделанной работе, которой не было.', en: 'the agent reports work it did not do.' } },
            { name: { ru: 'Как снижать', en: 'How to reduce it' }, text: { ru: 'дать модели источники и контекст и требовать ссылку на опору для каждого утверждения (это и есть эпиморфизм); в промпте разрешить ответ «не знаю».', en: 'ground the model: give it sources and context and require a supporting reference for each claim (that is an epimorphism); allow “I don’t know” in the prompt.' } },
            { name: { ru: 'Как ловить', en: 'How to detect it' }, text: { ru: 'проверками: тесты, сборка и линтер ловят выдуманный код, установка из списка разрешённых пакетов — выдуманные пакеты, переход по ссылкам — выдуманные источники.', en: 'with checks: tests, builds and linters catch invented code, an allow-list of packages catches invented packages, following links catches invented sources.' } },
          ],
        },
      },
      {
        slug: 'context',
        name: { ru: 'Контекст', en: 'Context' },
        def: {
          ru: 'Контекст — всё, что модель видит в данный момент: диалог, файлы проекта и данные подключённых систем. Чего нет в контексте, того агент не знает.',
          en: 'Context — everything the model sees at the moment: the conversation, project files and data from connected systems. What is not in context, the agent does not know.',
        },
        match: { ru: ['контекст\\p{L}*'], en: ['contexts?'] },
        related: ['token', 'prompt', 'source', 'mcp', 'memory'],
        faq: [
          { q: { ru: 'Что такое контекст в ИИ?', en: 'What is context in AI?' }, a: { ru: 'Всё, что модель видит в данный момент: диалог, файлы проекта и данные подключённых систем.', en: 'Everything the model sees at the moment: the conversation, project files and data from connected systems.' } },
          { q: { ru: 'Почему агент не знает про мой проект?', en: 'Why doesn’t the agent know about my project?' }, a: { ru: 'Чего нет в контексте, того агент не знает. Постоянные знания о проекте кладут в файлы инструкций вроде AGENTS.md или CLAUDE.md.', en: 'What is not in the context, the agent does not know. Standing project knowledge goes into instruction files like AGENTS.md or CLAUDE.md.' } },
        ],
        source: { url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows', label: { ru: 'Anthropic: контекстное окно', en: 'Anthropic: Context windows' } },
        seo: {
          title: { ru: 'Контекст в ИИ: что это, контекстное окно и почему агент не знает про ваш проект', en: 'AI context: what it is, the context window and why the agent forgets' },
          description: {
            ru: 'Контекст — всё, что модель видит в данный момент: диалог, файлы проекта, данные подключённых систем. Что такое контекстное окно, почему агент забывает проект и куда класть постоянные знания: AGENTS.md, CLAUDE.md, память.',
            en: 'Context is everything a model sees right now: the conversation, project files, data from connected systems. What the context window is, why an agent forgets your project, and where standing knowledge goes: AGENTS.md, CLAUDE.md, memory.',
          },
        },
      },
      {
        slug: 'token',
        name: { ru: 'Токен', en: 'Token' },
        def: {
          ru: 'Токен — единица текста, которую считает LLM: примерно слог или короткое слово. От числа токенов зависят цена запроса и то, сколько поместится в контекст. Число токенов сообщения Claude можно узнать до отправки: отдельный запрос подсчёта учитывает системную инструкцию, описания вызываемых функций, картинки и PDF, он бесплатный, но число приблизительное. У моделей Claude начиная с Opus 4.7 токенизатор другой: тот же текст даёт примерно на 30% больше токенов, поэтому считать нужно под ту модель, которую вы выберете.',
          en: 'A token is a unit of text an LLM counts: roughly a syllable or a short word. The token count sets the price of a request and how much fits into context. The token count of a Claude message can be checked before sending: a separate counting request covers the system prompt, tool definitions, images and PDFs, it is free, but the number is an estimate. Claude models from Opus 4.7 on use a different tokenizer: the same text gives about 30 percent more tokens, so count against the model you plan to use.',
        },
        match: { ru: ['токен\\p{L}*'], en: ['tokens?'] },
        related: ['context', 'llm', 'prompt'],
        faq: [
          { q: { ru: 'Что такое токен в ИИ?', en: 'What is a token in AI?' }, a: { ru: 'Единица текста, которую считает LLM: примерно слог или короткое слово.', en: 'A unit of text an LLM counts: roughly a syllable or a short word.' } },
          { q: { ru: 'Почему важно число токенов?', en: 'Why does the token count matter?' }, a: { ru: 'От него зависят цена запроса и то, сколько поместится в контекст модели.', en: 'It sets the request price and how much fits into the model’s context.' } },
        ],
        source: { url: 'https://platform.claude.com/docs/en/build-with-claude/token-counting', label: { ru: 'Anthropic: подсчёт токенов', en: 'Anthropic: Token counting' } },
      },
      {
        slug: 'epimorphism',
        name: { ru: 'Эпиморфизм', en: 'Epimorphism' },
        aka: { ru: 'морфизм, сокращаемый справа', en: 'right-cancellable morphism' },
        def: {
          ru: 'Эпиморфизм — морфизм f: X → Y, который можно сократить справа: если g₁∘f = g₂∘f для морфизмов g₁, g₂ из Y, то g₁ = g₂. Это обобщение сюръекции: в множествах и в группах эпиморфизмы — именно сюръекции, а в кольцах есть и несюръективные, например вложение ℤ → ℚ. Двойственное понятие — мономорфизм.',
          en: 'An epimorphism is a morphism f: X → Y that is right-cancellative: if g₁∘f = g₂∘f, then g₁ = g₂. It generalises a surjection: in sets and groups epimorphisms are exactly the surjective maps, while in rings there are non-surjective ones, such as the inclusion ℤ → ℚ. The dual notion is a monomorphism.',
        },
        seo: {
          title: { ru: 'Эпиморфизм: что это и чем отличается от изоморфизма', en: 'Epimorphism: what it is vs isomorphism, monomorphism' },
          description: {
            ru: 'Эпиморфизм — морфизм, сокращаемый справа; в группах это сюръекция, в кольцах бывает и несюръективный (ℤ → ℚ). Таблица: изоморфизм, эпиморфизм, мономорфизм.',
            en: 'An epimorphism is a right-cancellative morphism: a surjection in groups, but not always in rings (ℤ → ℚ). Table: isomorphism vs epimorphism vs monomorphism.',
          },
        },
        match: { ru: ['эпиморфизм\\p{L}*'], en: ['epimorphisms?'] },
        related: ['hallucination', 'source', 'context'],
        notes: {
          title: { ru: 'Примеры, контрпример и применение в ИИ', en: 'Examples, a counterexample and use in AI' },
          items: [
            { name: { ru: 'В группах — сюръекции', en: 'In groups: surjections' }, text: { ru: 'В категории групп каждый эпиморфизм сюръективен (результат Отто Шрайера). То же верно для конечных и абелевых групп, множеств, векторных пространств и модулей.', en: 'In the category of groups every epimorphism is surjective (a result of Otto Schreier). The same holds for finite groups, abelian groups, sets, vector spaces and modules.' } },
            { name: { ru: 'Не обязан быть сюръекцией', en: 'Need not be surjective' }, text: { ru: 'Вложение ℤ → ℚ в категории колец — эпиморфизм, но не сюръекция: гомоморфизм из ℚ целиком определяется значениями на ℤ, поэтому два гомоморфизма, совпавшие на целых числах, совпадают и на рациональных. Это вложение ещё и мономорфизм, но не изоморфизм.', en: 'The inclusion ℤ → ℚ in the category of rings is an epimorphism but not a surjection: a ring homomorphism out of ℚ is determined entirely by its values on ℤ, so two homomorphisms that agree on the integers agree on the rationals. The inclusion is also a monomorphism, yet not an isomorphism.' } },
            { name: { ru: 'Ответ ИИ-агента', en: 'An AI agent’s answer' }, text: { ru: 'По аналогии с сюръекцией: ответ обоснован, когда у каждой его части есть опора в данных. Там, где опоры нет, остаётся пустое место, и модель заполняет его догадкой: так возникает галлюцинация.', en: 'By analogy with a surjection: an answer is grounded when every part of it has support in the data. Where there is no support an empty spot remains, and the model fills it with a guess: that is how a hallucination arises.' } },
          ],
        },
        table: {
          title: { ru: 'Изоморфизм, эпиморфизм и мономорфизм рядом', en: 'Isomorphism, epimorphism and monomorphism side by side' },
          head: { ru: ['Изоморфизм', 'Эпиморфизм', 'Мономорфизм'], en: ['Isomorphism', 'Epimorphism', 'Monomorphism'] },
          rows: [
            { ru: ['Определение', 'есть обратный морфизм g: g∘f = id и f∘g = id', 'сокращаемый справа: g₁∘f = g₂∘f ⇒ g₁ = g₂', 'сокращаемый слева: f∘g₁ = f∘g₂ ⇒ g₁ = g₂'], en: ['Definition', 'has an inverse morphism g: g∘f = id and f∘g = id', 'right-cancellative: g₁∘f = g₂∘f ⇒ g₁ = g₂', 'left-cancellative: f∘g₁ = f∘g₂ ⇒ g₁ = g₂'] },
            { ru: ['В категории множеств', 'биекции', 'сюръекции', 'инъекции'], en: ['In the category of sets', 'bijections', 'surjections', 'injections'] },
            { ru: ['В группах', 'биективные гомоморфизмы', 'сюръективные гомоморфизмы', 'инъективные гомоморфизмы'], en: ['In groups', 'bijective homomorphisms', 'surjective homomorphisms', 'injective homomorphisms'] },
            { ru: ['В категории колец', 'биективные гомоморфизмы', 'не обязательно сюръективные', 'инъективные гомоморфизмы'], en: ['In the category of rings', 'bijective homomorphisms', 'not necessarily surjective', 'injective homomorphisms'] },
            { ru: ['Пример', 'x ↦ −x на ℤ', 'вложение ℤ → ℚ в кольцах', 'вложение ℤ → ℚ'], en: ['Example', 'x ↦ −x on ℤ', 'the inclusion ℤ → ℚ in rings', 'the inclusion ℤ → ℚ'] },
            { ru: ['Обратимость', 'всегда обратим', 'обратный справа есть только у расщепляемого эпиморфизма', 'обратный слева есть только у расщепляемого мономорфизма'], en: ['Invertibility', 'always invertible', 'a right inverse exists only for a split epimorphism', 'a left inverse exists only for a split monomorphism'] },
          ],
        },
        faq: [
          { q: { ru: 'Что такое эпиморфизм?', en: 'What is an epimorphism?' }, a: { ru: 'Морфизм f: X → Y, который можно сократить справа: если g₁∘f = g₂∘f, то g₁ = g₂. Это обобщение сюръекции на произвольные категории.', en: 'A morphism f: X → Y that can be cancelled on the right: if g₁∘f = g₂∘f, then g₁ = g₂. It generalises a surjection to arbitrary categories.' } },
          { q: { ru: 'Чем отличаются изоморфизм, эпиморфизм и мономорфизм?', en: 'What is the difference between an isomorphism, an epimorphism and a monomorphism?' }, a: { ru: 'Изоморфизм имеет обратный морфизм. Эпиморфизм сокращается справа, мономорфизм — слева. Каждый изоморфизм — и то и другое, обратное неверно: вложение ℤ → ℚ в кольцах эпиморфизм и мономорфизм, но не изоморфизм.', en: 'An isomorphism has an inverse morphism. An epimorphism is cancellable on the right, a monomorphism on the left. Every isomorphism is both, the converse fails: the inclusion ℤ → ℚ in rings is an epimorphism and a monomorphism but not an isomorphism.' } },
          { q: { ru: 'Что такое гомоморфизм?', en: 'What is a homomorphism?' }, a: { ru: 'Отображение между двумя алгебраическими структурами одного типа, сохраняющее операции. Для групп: f(x·y) = f(x)·f(y).', en: 'A structure-preserving map between two algebraic structures of the same type. For groups: f(x·y) = f(x)·f(y).' } },
          { q: { ru: 'Всякий ли эпиморфизм сюръективен?', en: 'Is every epimorphism surjective?' }, a: { ru: 'Нет. В множествах, группах, абелевых группах и векторных пространствах да, а в кольцах нет: вложение ℤ → ℚ — эпиморфизм, но не сюръекция.', en: 'No. In sets, groups, abelian groups and vector spaces yes, but in rings no: the inclusion ℤ → ℚ is an epimorphism but not a surjection.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Epimorphism', label: { ru: 'Википедия: эпиморфизм', en: 'Wikipedia: Epimorphism' } },
        sites: [
          { url: 'https://ncatlab.org/nlab/show/epimorphism', label: { ru: 'nLab: epimorphism', en: 'nLab: epimorphism' } },
          { url: 'https://en.wikipedia.org/wiki/Homomorphism', label: { ru: 'Wikipedia: Homomorphism', en: 'Wikipedia: Homomorphism' } },
        ],
      },
    ],
  },
  {
    slug: 'companies',
    icon: 'research',
    name: { ru: 'Компании', en: 'Companies' },
    hint: { ru: 'Кто делает модели и агентов', en: 'Who builds the models and agents' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'anthropic',
        name: { ru: 'Anthropic', en: 'Anthropic' },
        def: {
          ru: 'Anthropic — американская компания, которая делает семейство языковых моделей Claude: Opus, Sonnet, Haiku и Fable. Людям — приложения Claude, агент Cowork для работы с папкой на компьютере и расширение Claude in Chrome. Для кода — агент Claude Code. Разработчикам — API, Managed Agents (агенты в облаке Anthropic), Agent SDK и открытый протокол MCP, на котором агенты подключаются к внешним системам.',
          en: 'Anthropic is a US company that builds the Claude family of language models: Opus, Sonnet, Haiku and Fable. For people: the Claude apps, the Cowork agent that works in a folder on your computer, and the Claude in Chrome extension. For code: the Claude Code agent. For developers: the API, Managed Agents (agents in Anthropic’s cloud), the Agent SDK and the open MCP protocol agents use to connect to outside systems.',
        },
        match: { ru: ['Anthropic'], en: ['Anthropic'] },
        related: ['claude-code', 'mcp', 'llm'],
        faq: [
          { q: { ru: 'Что такое Anthropic?', en: 'What is Anthropic?' }, a: { ru: 'Американская компания, которая делает модели Claude: Opus, Sonnet, Haiku и Fable.', en: 'A US company that builds the Claude models: Opus, Sonnet, Haiku and Fable.' } },
          { q: { ru: 'Какие продукты у Anthropic?', en: 'What products does Anthropic have?' }, a: { ru: 'Приложения Claude, агент Cowork, расширение Claude in Chrome, агент для кода Claude Code, а для разработчиков — API, Managed Agents, Agent SDK и протокол MCP.', en: 'The Claude apps, the Cowork agent, the Claude in Chrome extension, the Claude Code coding agent, and for developers the API, Managed Agents, Agent SDK and the MCP protocol.' } },
        ],
        source: { url: 'https://www.anthropic.com/', label: { ru: 'Официальный сайт Anthropic', en: 'Anthropic official site' } },
      },
      {
        slug: 'google-deepmind',
        name: { ru: 'Google DeepMind', en: 'Google DeepMind' },
        aka: { ru: 'DeepMind · Gemini', en: 'DeepMind · Gemini' },
        def: {
          ru: 'Google DeepMind — исследовательская лаборатория ИИ в составе Google, которая делает модели Gemini и научные системы AlphaGo, AlphaFold и AlphaEvolve. Лаборатория DeepMind начала работу в 2010 году, а в апреле 2023 года Google объединил её с Google Brain в одну команду под руководством Демиса Хассабиса. Для агентов у компании есть платформа разработки Google Antigravity.',
          en: 'Google DeepMind is the AI research lab inside Google that builds the Gemini models and the scientific systems AlphaGo, AlphaFold and AlphaEvolve. The DeepMind lab started in 2010, and in April 2023 Google merged it with Google Brain into one team led by Demis Hassabis. For agents the company has the Google Antigravity development platform.',
        },
        match: { ru: ['Google DeepMind', 'DeepMind'], en: ['Google DeepMind', 'DeepMind'] },
        related: ['anthropic', 'openai', 'llm'],
        faq: [
          { q: { ru: 'Что такое Google DeepMind?', en: 'What is Google DeepMind?' }, a: { ru: 'Лаборатория ИИ в составе Google: делает модели Gemini и системы AlphaGo, AlphaFold и AlphaEvolve.', en: 'The AI lab inside Google: it builds the Gemini models and the AlphaGo, AlphaFold and AlphaEvolve systems.' } },
          { q: { ru: 'Когда DeepMind объединили с Google Brain?', en: 'When was DeepMind merged with Google Brain?' }, a: { ru: 'В апреле 2023 года: две лаборатории стали одной командой под руководством Демиса Хассабиса.', en: 'In April 2023: the two labs became one team led by Demis Hassabis.' } },
        ],
        source: { url: 'https://deepmind.google/about/', label: { ru: 'Google DeepMind: о компании', en: 'Google DeepMind: about' } },
      },
      {
        slug: 'claude',
        name: { ru: 'Claude', en: 'Claude' },
        aka: { ru: 'модели Anthropic', en: 'Anthropic models' },
        def: {
          ru: 'Claude — семейство языковых моделей Anthropic: Opus, Sonnet, Haiku и Fable. Одна и та же модель работает в чате, в агенте для кода Claude Code и через API, поэтому слово «Claude» называет модель, и приложение у неё не одно.',
          en: 'Claude is the family of language models by Anthropic: Opus, Sonnet, Haiku and Fable. The same model works in chat, in the coding agent Claude Code and through the API, so the word “Claude” names a model that has more than one application.',
        },
        match: { ru: ['Claude'], en: ['Claude'] },
        exact: 'Claude',
        related: ['anthropic', 'claude-code', 'llm'],
        faq: [
          { q: { ru: 'Что такое Claude?', en: 'What is Claude?' }, a: { ru: 'Семейство языковых моделей Anthropic: Opus, Sonnet, Haiku и Fable.', en: 'The family of language models by Anthropic: Opus, Sonnet, Haiku and Fable.' } },
          { q: { ru: 'Claude и Claude Code — одно и то же?', en: 'Are Claude and Claude Code the same?' }, a: { ru: 'Claude — модель, Claude Code — агент для кода на этой модели.', en: 'Claude is the model, Claude Code is a coding agent that runs on it.' } },
        ],
        source: { url: 'https://www.anthropic.com/claude', label: { ru: 'Anthropic: Claude', en: 'Anthropic: Claude' } },
      },
      {
        slug: 'sonar',
        name: { ru: 'Sonar', en: 'Sonar' },
        aka: { ru: 'SonarQube, SonarCloud', en: 'SonarQube, SonarCloud' },
        def: {
          ru: 'Sonar — компания, чьи программы SonarQube и SonarCloud проверяют качество кода и безопасность. У Sonar гейт качества — двоичное решение «прошёл или нет» по новому коду; для кода, который пишут агенты, есть отдельный набор из шести условий: нет новых багов и уязвимостей, покрытие нового кода от 80%, дубли до 3% и другие.',
          en: 'Sonar is a company whose programs SonarQube and SonarCloud check code quality and security. In Sonar a quality gate is a binary “pass or fail” decision over new code; for code written by agents there is a separate set of six conditions: no new bugs or vulnerabilities, coverage of new code from 80%, duplication up to 3%, and others.',
        },
        match: { ru: ['Sonar\\p{L}*'], en: ['Sonar\\p{L}*'] },
        related: ['quality-gate', 'checks', 'stage-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Sonar: гейт качества', en: 'Sonar: quality gate' }, text: { ru: '«called a Quality Gate and it\'s binary in nature - either pass or fail.»', en: '“called a Quality Gate and it\'s binary in nature - either pass or fail.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Sonar?', en: 'What is Sonar?' }, a: { ru: 'Компания, чьи программы SonarQube и SonarCloud проверяют качество и безопасность кода.', en: 'A company whose programs SonarQube and SonarCloud check code quality and security.' } },
          { q: { ru: 'Что такое гейт качества у Sonar?', en: 'What is a quality gate in Sonar?' }, a: { ru: 'Двоичное решение «прошёл или нет» по новому коду.', en: 'A binary “pass or fail” decision over new code.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://www.sonarsource.com/blog/clean_coding-quality_profile_quality_gate_guidance/', label: { ru: 'Sonar: гейт качества', en: 'Sonar: quality gate' } },
      },
      {
        slug: 'openai',
        name: { ru: 'OpenAI', en: 'OpenAI' },
        def: {
          ru: 'OpenAI — американская компания, которая делает семейство языковых моделей GPT. Людям — чат ChatGPT, на компьютере в одном приложении с Codex. Для кода — агент Codex. Разработчикам — API, Agents SDK, Apps SDK для приложений внутри ChatGPT и формат инструкций `AGENTS.md`, который читают и другие агенты.',
          en: 'OpenAI is a US company that builds the GPT family of language models. For people: the ChatGPT chat, on desktop in one app with Codex. For code: the Codex agent. For developers: the API, the Agents SDK, the Apps SDK for apps inside ChatGPT and the `AGENTS.md` instruction format that other agents read too.',
        },
        match: { ru: ['OpenAI'], en: ['OpenAI'] },
        related: ['codex', 'agents-md', 'llm'],
        faq: [
          { q: { ru: 'Что такое OpenAI?', en: 'What is OpenAI?' }, a: { ru: 'Американская компания, которая делает модели GPT, чат ChatGPT и агента для кода Codex.', en: 'A US company that builds the GPT models, the ChatGPT chat and the Codex coding agent.' } },
          { q: { ru: 'Что OpenAI даёт разработчикам?', en: 'What does OpenAI offer developers?' }, a: { ru: 'API к моделям, Agents SDK для своих агентов, Apps SDK для приложений внутри ChatGPT и формат инструкций AGENTS.md.', en: 'An API to the models, the Agents SDK for your own agents, the Apps SDK for apps inside ChatGPT and the AGENTS.md instruction format.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/OpenAI', label: { ru: 'Википедия: OpenAI', en: 'Wikipedia: OpenAI' } },
      },
      {
        slug: 'nous-research',
        name: { ru: 'Nous Research', en: 'Nous Research' },
        def: {
          ru: 'Nous Research — американская исследовательская лаборатория, которая делает открытые языковые модели Hermes. Продукты: открытый агент Hermes Agent, который ставится на ваш сервер и работает с любой моделью, чат Nous Chat и Forge, который усиливает рассуждения модели. Инфраструктура: Psyche для распределённого обучения и Atropos, открытая среда для обучения с подкреплением.',
          en: 'Nous Research is a US research lab that builds the open Hermes language models. Products: the open Hermes Agent, which you install on your own server and run with any model, the Nous Chat chat and Forge, which boosts a model’s reasoning. Infrastructure: Psyche for distributed training and Atropos, an open environment for reinforcement learning.',
        },
        match: { ru: ['Nous Research'], en: ['Nous Research'] },
        related: ['hermes-agent', 'llm'],
        faq: [
          { q: { ru: 'Nous Research — что это?', en: 'What is Nous Research?' }, a: { ru: 'Американская исследовательская лаборатория, которая делает открытые языковые модели Hermes.', en: 'A US research lab that builds the open Hermes language models.' } },
          { q: { ru: 'Какие продукты у Nous Research?', en: 'What products does Nous Research have?' }, a: { ru: 'Открытый агент Hermes Agent, чат Nous Chat, Forge для усиления рассуждений, а для обучения — Psyche и Atropos.', en: 'The open Hermes Agent, the Nous Chat app, Forge for stronger reasoning, and Psyche and Atropos for training.' } },
        ],
        source: { url: 'https://nousresearch.com/', label: { ru: 'Официальный сайт Nous Research', en: 'Nous Research official site' } },
      },
      {
        // Продукты на октябрь 2026: редактор Cursor с агентом, свои модели Composer (Composer 2 — март 2026),
        // ревьюер пулл-реквестов Bugbot, агент в терминале (CLI), облачные агенты, веб и мобильные агенты.
        // Сделка со SpaceX объявлена 21.04.2026, закрыта 14.08.2026 (en.wikipedia.org/wiki/Cursor_(company))
        slug: 'anysphere',
        name: { ru: 'Anysphere', en: 'Anysphere' },
        def: {
          ru: 'Anysphere — американская компания, которая делает Cursor: редактор кода со встроенным агентом. Кроме редактора у неё свои модели для кода Composer, ревьюер пулл-реквестов Bugbot, агент для терминала и облачные агенты. С августа 2026 принадлежит SpaceX.',
          en: 'Anysphere is the US company behind Cursor, a code editor with a built-in agent. Besides the editor it makes its own Composer coding models, the Bugbot pull-request reviewer, a terminal agent and cloud agents. Owned by SpaceX since August 2026.',
        },
        match: { ru: ['Anysphere'], en: ['Anysphere'] },
        related: ['cursor', 'llm'],
        faq: [
          { q: { ru: 'Anysphere — что это за компания?', en: 'What is Anysphere?' }, a: { ru: 'Американская компания, которая делает редактор кода Cursor со встроенным агентом.', en: 'A US company that makes the Cursor code editor with a built-in agent.' } },
          { q: { ru: 'Что ещё делает Anysphere кроме Cursor?', en: 'What else does Anysphere make besides Cursor?' }, a: { ru: 'Свои модели для кода Composer, ревьюер пулл-реквестов Bugbot, агента для терминала и облачных агентов.', en: 'Its own Composer coding models, the Bugbot pull request reviewer, a terminal agent and cloud agents.' } },
        ],
        source: { url: 'https://anysphere.inc/', label: { ru: 'Официальный сайт Anysphere', en: 'Anysphere official site' } },
      },
      {
        slug: 'aws',
        name: { ru: 'AWS', en: 'AWS' },
        aka: { ru: 'Amazon Web Services, Амазон Веб Сервисес, облако Амазона', en: 'Amazon Web Services' },
        def: {
          ru: 'AWS (Amazon Web Services) — облачная платформа компании Amazon: вместо покупки своих серверов компании арендуют у неё вычислительную мощность, хранилище файлов, базы данных и сотни других сервисов и платят за то, что использовали, как за электричество. Платформа работает с 2006 года. Для разработчиков с ИИ у AWS есть среда Kiro, где агент работает по спецификациям, и сервис Amazon Bedrock для запуска языковых моделей.',
          en: 'AWS (Amazon Web Services) is the cloud platform of Amazon: instead of buying their own servers, companies rent computing power, file storage, databases and hundreds of other services from it and pay for what they used, like electricity. The platform has run since 2006. For developers working with AI, AWS has Kiro, an environment where the agent works from specifications, and the Amazon Bedrock service for running language models.',
        },
        match: { ru: ['AWS', 'Amazon Web Services'], en: ['AWS', 'Amazon Web Services'] },
        exact: 'AWS',
        related: ['kiro', 'llm', 'microsoft'],
        faq: [
          { q: { ru: 'AWS — что это?', en: 'What is AWS?' }, a: { ru: 'Облачная платформа компании Amazon: аренда серверов, хранилищ, баз данных и других сервисов с оплатой за использование.', en: 'The cloud platform of Amazon: rented servers, storage, databases and other services paid for by use.' } },
          { q: { ru: 'Что у AWS есть для работы с ИИ?', en: 'What does AWS offer for working with AI?' }, a: { ru: 'Среду Kiro с агентом, который работает по спецификациям, и сервис Amazon Bedrock, через который запускают языковые модели.', en: 'The Kiro environment with an agent that works from specifications, and the Amazon Bedrock service for running language models.' } },
        ],
        source: { url: 'https://aws.amazon.com/what-is-aws/', label: { ru: 'Официальная страница AWS: что такое AWS', en: 'AWS official page: what is AWS' } },
      },
      {
        // На октябрь 2026: семейство V4 (V4 и V4-Pro — апрель, V4.1-Flash — сентябрь 2026), веса под MIT, чат-приложение и API
        slug: 'deepseek',
        name: { ru: 'DeepSeek', en: 'DeepSeek' },
        def: {
          ru: 'DeepSeek — китайская компания, которая делает языковые модели DeepSeek с открытыми весами: их можно скачать и запустить на своём сервере. Текущее поколение V4 держит в контексте до миллиона токенов. Людям — чат DeepSeek в браузере и на телефоне. Разработчикам — API. Модели DeepSeek подключают к открытым агентам вроде Hermes Agent.',
          en: 'DeepSeek is a Chinese company that builds the DeepSeek language models with open weights: you can download them and run them on your own server. The current V4 generation holds up to a million tokens of context. For people: the DeepSeek chat on the web and mobile. For developers: the API. DeepSeek models plug into open agents such as Hermes Agent.',
        },
        match: { ru: ['DeepSeek', 'Дипсик\\p{L}*'], en: ['DeepSeek'] },
        related: ['llm', 'hermes-agent', 'openai'],
        faq: [
          { q: { ru: 'DeepSeek — что это?', en: 'What is DeepSeek?' }, a: { ru: 'Китайская компания, которая делает языковые модели DeepSeek с открытыми весами: их можно скачать и запустить на своём сервере.', en: 'A Chinese company that builds the DeepSeek language models with open weights: you can download them and run them on your own server.' } },
          { q: { ru: 'Сколько держит в контексте DeepSeek V4?', en: 'How much context does DeepSeek V4 hold?' }, a: { ru: 'До миллиона токенов.', en: 'Up to a million tokens.' } },
        ],
        source: { url: 'https://www.deepseek.com/', label: { ru: 'Официальный сайт DeepSeek', en: 'DeepSeek official site' } },
      },
      {
        // На октябрь 2026: модели Alice AI (LLM, LLM Flash, ART), YandexGPT — прежняя линейка; AI Studio — конструктор агентов (>18 тыс. агентов);
        // Алиса AI Про для бизнеса — сентябрь 2026 (cnews.ru); SourceCraft — платформа для кода с Code Assistant и CLI (yandex.cloud/ru/blog)
        slug: 'yandex',
        name: { ru: 'Яндекс', en: 'Yandex' },
        def: {
          ru: 'Яндекс — российская компания, которая делает языковые модели Alice AI, а раньше — линейку YandexGPT. Людям — ассистент Алиса в приложении, браузере и колонках: отвечает на вопросы и выполняет действия по просьбе. Компаниям — корпоративный агент Алиса AI Про и Yandex AI Studio, где из моделей Alice AI и открытых моделей собирают своих агентов. Для кода — платформа SourceCraft с агентом Code Assistant.',
          en: 'Yandex is a Russian company that builds the Alice AI language models, and earlier the YandexGPT line. For people: the Alice assistant in an app, a browser and smart speakers that answers questions and acts on requests. For companies: the Alice AI Pro corporate agent and Yandex AI Studio, where teams build their own agents on Alice AI and open models. For code: the SourceCraft platform with the Code Assistant agent.',
        },
        match: { ru: ['YandexGPT', 'Алис[аеуы]', 'Яндекс\\p{L}*(?! \\p{Lu})'], en: ['YandexGPT', 'Yandex'] },
        related: ['llm', 'ai-agent'],
        faq: [
          { q: { ru: 'Какие ИИ-продукты есть у Яндекса?', en: 'What AI products does Yandex have?' }, a: { ru: 'Модели Alice AI, ассистент Алиса для людей, корпоративный агент Алиса AI Про и Yandex AI Studio для компаний, а для кода — SourceCraft с агентом Code Assistant.', en: 'The Alice AI models, the Alice assistant for people, the Alice AI Pro corporate agent and Yandex AI Studio for companies, and SourceCraft with the Code Assistant agent for code.' } },
          { q: { ru: 'Что было до Alice AI?', en: 'What came before Alice AI?' }, a: { ru: 'Линейка моделей YandexGPT.', en: 'The YandexGPT model line.' } },
        ],
        source: { url: 'https://yandex.com/company', label: { ru: 'Яндекс: о компании', en: 'Yandex company page' } },
        seo: {
          title: { ru: 'Yandex AI (ИИ Яндекса): Alice AI, AI Studio, SourceCraft', en: 'Yandex AI: Alice AI models, AI Studio, SourceCraft' },
          description: {
            ru: 'Yandex AI — это ИИ Яндекса: модели Alice AI (раньше YandexGPT), Алиса, агент Алиса AI Про, конструктор агентов AI Studio и Code Assistant в SourceCraft.',
            en: 'Yandex AI is Yandex’s AI: Alice AI models (formerly YandexGPT), the Alice assistant, Alice AI Pro, Yandex AI Studio for agents and SourceCraft Code Assistant.',
          },
        },
      },
      {
        slug: 'stripe',
        name: { ru: 'Stripe', en: 'Stripe' },
        aka: { ru: 'платёжная компания', en: 'payments company' },
        def: {
          ru: 'Stripe — платёжная компания. Её инженеры описали «minions»: агентов, которые целиком пишут правки кода. Больше тысячи слитых PR в неделю написаны ими и проверены людьми. Между шагами модели стоят шаги без неё: линтеры и не больше двух прогонов полного CI.',
          en: 'Stripe is a payments company. Its engineers described “minions”: agents that write code changes end to end. More than a thousand merged PRs a week are written by them and reviewed by people. Steps without a model stand between model steps: linters and at most two full CI runs.',
        },
        match: { ru: ['Stripe'], en: ['Stripe'] },
        related: ['quality-gate', 'ai-agent', 'ci-cd', 'checks'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Stripe', en: 'Stripe' }, text: { ru: '«Over a thousand pull requests merged each week at Stripe are completely minion-produced, and while they\'re human-reviewed, they contain no human-written code.»', en: '“Over a thousand pull requests merged each week at Stripe are completely minion-produced, and while they\'re human-reviewed, they contain no human-written code.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Stripe?', en: 'What is Stripe?' }, a: { ru: 'Платёжная компания, чьи инженеры описали агентов-«minions», которые пишут PR целиком.', en: 'A payments company whose engineers described “minion” agents that write PRs end to end.' } },
          { q: { ru: 'Как Stripe проверяет работу агентов?', en: 'How does Stripe check agents’ work?' }, a: { ru: 'Шаги модели чередуются с шагами без неё: линтеры на каждый пуш и не больше двух прогонов CI, потом ветка уходит человеку.', en: 'Model steps alternate with steps without one: linters on every push and at most two CI runs, then the branch goes to a person.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents', label: { ru: 'Stripe: minions', en: 'Stripe: minions' } },
      },
      {
        slug: 'spotify',
        name: { ru: 'Spotify', en: 'Spotify' },
        aka: { ru: 'музыкальный сервис', en: 'music service' },
        def: {
          ru: 'Spotify — музыкальный сервис. Его инженеры описали фоновых кодирующих агентов с автоматическими верификаторами и судьёй, который отклоняет около четверти сессий; в половине таких случаев агент исправляется. По пересказу InfoQ, судью позже убрали как слишком жёсткого.',
          en: 'Spotify is a music service. Its engineers described background coding agents with automatic verifiers and a judge that vetoes about a quarter of sessions; in half of those the agent corrects itself. According to an InfoQ write-up, the judge was later removed as too rigid.',
        },
        match: { ru: ['Spotify'], en: ['Spotify'] },
        related: ['quality-gate', 'llm-as-a-judge', 'ai-agent', 'infoq'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Spotify', en: 'Spotify' }, text: { ru: '«the judge vetoes about a quarter of them. When that happens, the agent is able to course correct half the time.»', en: '“the judge vetoes about a quarter of them. When that happens, the agent is able to course correct half the time.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Spotify в статье про гейты?', en: 'What is Spotify in the article on gates?' }, a: { ru: 'Музыкальный сервис, чьи агенты работают под автоматическими верификаторами и судьёй.', en: 'A music service whose agents work under automatic verifiers and a judge.' } },
          { q: { ru: 'Как работает судья Spotify?', en: 'How does Spotify’s judge work?' }, a: { ru: 'Сравнивает правку с исходной просьбой, отклоняет около четверти сессий, и в половине случаев агент исправляется.', en: 'It compares the change with the original request, vetoes about a quarter of sessions, and in half of those the agent corrects itself.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3', label: { ru: 'Spotify Engineering: обратная связь для фоновых агентов', en: 'Spotify Engineering: feedback loops for background agents' } },
      },
      {
        slug: 'github',
        name: { ru: 'GitHub', en: 'GitHub' },
        aka: { ru: 'хранение кода, Copilot', en: 'code hosting, Copilot' },
        def: {
          ru: 'GitHub — платформа для хранения кода и совместной работы над ним, принадлежит Microsoft. В агенте Copilot для кода человек встроен в процесс: агент не может пометить свой PR готовым к ревью, одобрить его или слить.',
          en: 'GitHub is a platform for hosting code and working on it together, owned by Microsoft. In the Copilot coding agent a person is part of the process: the agent cannot mark its PR ready for review, approve it or merge it.',
        },
        match: { ru: ['GitHub'], en: ['GitHub'] },
        exact: 'GitHub',
        related: ['github-copilot', 'microsoft', 'gitlab', 'quality-gate', 'human-in-the-loop'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'GitHub Docs', en: 'GitHub Docs' }, text: { ru: '«Copilot cloud agent cannot mark its pull requests as ‘Ready for review’ and cannot approve or merge a pull request.»', en: '“Copilot cloud agent cannot mark its pull requests as ‘Ready for review’ and cannot approve or merge a pull request.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое GitHub?', en: 'What is GitHub?' }, a: { ru: 'Платформа для хранения кода и совместной работы над ним.', en: 'A platform for hosting code and working on it together.' } },
          { q: { ru: 'Как GitHub ограничивает агента Copilot?', en: 'How does GitHub limit the Copilot agent?' }, a: { ru: 'Агент не может пометить PR готовым к ревью, одобрить его и слить: это делает человек.', en: 'The agent cannot mark a PR ready for review, approve or merge it: a person does that.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://docs.github.com/en/copilot/concepts/agents/coding-agent/risks-and-mitigations', label: { ru: 'GitHub Docs: риски и меры для агента Copilot', en: 'GitHub Docs: risks and mitigations for the Copilot agent' } },
      },
      {
        slug: 'docker',
        name: { ru: 'Docker', en: 'Docker' },
        aka: { ru: 'контейнеры, MCP Gateway', en: 'containers, MCP Gateway' },
        def: {
          ru: 'Docker — платформа для упаковки программ в контейнеры. У Docker есть MCP Gateway: открытая программа-посредник, которая управляет серверами MCP. Она отвечает за права, секреты и запуск серверов; проверки «работа сделана верно» в ней нет.',
          en: 'Docker is a platform for packaging programs into containers. Docker has the MCP Gateway: an open source intermediary program that manages MCP servers. It is responsible for permissions, secrets and running servers; a check that “the work was done correctly” is not part of it.',
        },
        match: { ru: ['Docker'], en: ['Docker'] },
        related: ['mcp-server', 'mcp', 'lasso', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Docker Docs', en: 'Docker Docs' }, text: { ru: '«The MCP Gateway is Docker\'s open source solution for orchestrating Model Context Protocol (MCP) servers.»', en: '“The MCP Gateway is Docker\'s open source solution for orchestrating Model Context Protocol (MCP) servers.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Docker?', en: 'What is Docker?' }, a: { ru: 'Платформа для упаковки программ в контейнеры.', en: 'A platform for packaging programs into containers.' } },
          { q: { ru: 'Что такое Docker MCP Gateway?', en: 'What is the Docker MCP Gateway?' }, a: { ru: 'Открытая программа-посредник, которая управляет серверами MCP.', en: 'An open source intermediary program that manages MCP servers.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://docs.docker.com/ai/mcp-gateway/', label: { ru: 'Docker Docs: MCP Gateway', en: 'Docker Docs: MCP Gateway' } },
      },
      {
        slug: 'lasso',
        name: { ru: 'Lasso Security', en: 'Lasso Security' },
        aka: { ru: 'шлюз MCP', en: 'MCP gateway' },
        def: {
          ru: 'Lasso Security — компания по безопасности ИИ. Её открытый MCP Gateway стоит между клиентом модели и серверами MCP и фильтрует запросы и ответы: маскирует секреты и персональные данные. Гейта «работа сделана верно» в нём нет.',
          en: 'Lasso Security is an AI security company. Its open source MCP Gateway sits between a model client and MCP servers and filters requests and responses: it masks secrets and personal data. A gate for “the work was done correctly” is not part of it.',
        },
        match: { ru: ['Lasso(?: Security)?'], en: ['Lasso(?: Security)?'] },
        related: ['mcp-server', 'mcp', 'docker', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Lasso Security', en: 'Lasso Security' }, text: { ru: '«MCP Gateway is an advanced intermediary solution for Model Context Protocol (MCP) servers that centralizes and enhances your AI infrastructure.»', en: '“MCP Gateway is an advanced intermediary solution for Model Context Protocol (MCP) servers that centralizes and enhances your AI infrastructure.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое Lasso Security?', en: 'What is Lasso Security?' }, a: { ru: 'Компания по безопасности ИИ с открытым шлюзом MCP Gateway.', en: 'An AI security company with an open source gateway, MCP Gateway.' } },
          { q: { ru: 'Что делает MCP Gateway от Lasso?', en: 'What does Lasso’s MCP Gateway do?' }, a: { ru: 'Стоит между клиентом и серверами MCP, фильтрует запросы и ответы, маскирует секреты.', en: 'Sits between a client and MCP servers, filters requests and responses, masks secrets.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://github.com/lasso-security/mcp-gateway', label: { ru: 'Lasso Security: mcp-gateway (GitHub)', en: 'Lasso Security: mcp-gateway (GitHub)' } },
      },
      {
        slug: 'infoq',
        name: { ru: 'InfoQ', en: 'InfoQ' },
        aka: { ru: 'издание для разработчиков', en: 'a publication for developers' },
        def: {
          ru: 'InfoQ — отраслевое издание для разработчиков и архитекторов: новости, статьи и пересказы докладов с конференций QCon. В статье про гейты его пересказ доклада Spotify остаётся единственным источником про удаление судьи: в постах самого Spotify такого нет.',
          en: 'InfoQ is a trade publication for developers and architects: news, articles and write-ups of talks from the QCon conferences. In the article on gates its write-up of a Spotify talk is the only source for the removal of the judge: Spotify\'s own posts do not say so.',
        },
        match: { ru: ['InfoQ'], en: ['InfoQ'] },
        related: ['spotify', 'llm-as-a-judge', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'InfoQ', en: 'InfoQ' }, text: { ru: '«found it too rigid, blocking valid changes»', en: '“found it too rigid, blocking valid changes”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое InfoQ?', en: 'What is InfoQ?' }, a: { ru: 'Издание для разработчиков и архитекторов с новостями и пересказами докладов QCon.', en: 'A publication for developers and architects with news and QCon talk write-ups.' } },
          { q: { ru: 'Почему InfoQ упомянут в статье про гейты?', en: 'Why is InfoQ mentioned in the article on gates?' }, a: { ru: 'Его пересказ доклада Spotify — единственный источник про удаление судьи.', en: 'Its write-up of a Spotify talk is the only source for the removal of the judge.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://www.infoq.com/news/2026/03/spotify-honk-rewrite', label: { ru: 'InfoQ: пересказ доклада Spotify', en: 'InfoQ: write-up of the Spotify talk' } },
      },
      {
        // Junie вышел из беты 17.06.2026 (blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta); Mellum — открытая модель автодополнения
        slug: 'jetbrains',
        name: { ru: 'JetBrains', en: 'JetBrains' },
        seo: {
          title: { ru: 'JetBrains: что это — IDE, агент Junie и ИИ-агенты в IDE', en: 'What is JetBrains: IDEs, the Junie agent and AI in them' },
          description: {
            ru: 'JetBrains — компания из Праги (2000): IntelliJ IDEA, PyCharm, WebStorm, язык Kotlin. Свой агент Junie, Claude Agent и Codex в IDE, прочие через ACP.',
            en: 'JetBrains is a Prague company (2000) behind IntelliJ IDEA, PyCharm, WebStorm and Kotlin. Own agent Junie, Claude Agent and Codex in the IDE.',
          },
        },
        def: {
          ru: 'JetBrains — компания, основанная в Праге в 2000 году: делает IDE IntelliJ IDEA, PyCharm, WebStorm и другие, а также язык Kotlin. Свой агент для кода Junie работает в IDE и в терминале; рядом в IDE встроены Claude Agent и Codex, а другие агенты подключаются через открытый протокол ACP. Автодополнение — на своей модели Mellum. Air — среда, где несколько агентов работают параллельно (предварительная версия).',
          en: 'JetBrains is a company founded in Prague in 2000 that makes the IntelliJ IDEA, PyCharm, WebStorm and other IDEs, plus the Kotlin language. Its own coding agent Junie works in the IDE and the terminal; Claude Agent and Codex are built into the IDE next to it, and other agents connect through the open ACP protocol. Code completion runs on its own Mellum model. Air is a workspace where several agents run in parallel (preview).',
        },
        match: { ru: ['JetBrains'], en: ['JetBrains'] },
        related: ['ide', 'vs-code', 'claude-code', 'github-copilot'],
        faq: [
          { q: { ru: 'JetBrains — что это за компания?', en: 'What is JetBrains?' }, a: { ru: 'Компания, основанная в Праге в 2000 году: делает IDE IntelliJ IDEA, PyCharm, WebStorm и другие, а также язык Kotlin.', en: 'A company founded in Prague in 2000: it makes the IntelliJ IDEA, PyCharm, WebStorm and other IDEs, and the Kotlin language.' } },
          { q: { ru: 'Какие ИИ-агенты работают в IDE JetBrains?', en: 'Which AI agents work in JetBrains IDEs?' }, a: { ru: 'Свой агент Junie, встроенные Claude Agent и Codex, а другие агенты подключаются через открытый протокол ACP.', en: 'JetBrains’ own Junie agent, built-in Claude Agent and Codex, and other agents connect through the open ACP protocol.' } },
        ],
        source: { url: 'https://www.jetbrains.com/', label: { ru: 'Официальный сайт JetBrains', en: 'JetBrains official site' } },
      },
      {
        // На октябрь 2026: Copilot в Windows и Microsoft 365, GitHub Copilot (агент для кода), свои модели MAI рядом с моделями партнёров
        slug: 'microsoft',
        name: { ru: 'Microsoft', en: 'Microsoft' },
        def: {
          ru: 'Microsoft — американская компания, которая делает ассистента Copilot: он встроен в Windows, Word, Excel, Outlook и Teams. Для разработчиков — редактор VS Code, GitHub Copilot с агентом для кода и приложение GitHub Copilot для нескольких агентов сразу. Компаниям — Copilot Studio и Foundry, чтобы строить своих агентов. Работает на своих моделях MAI и на моделях партнёров, в том числе OpenAI и Anthropic.',
          en: 'Microsoft is a US company that makes the Copilot assistant, built into Windows, Word, Excel, Outlook and Teams. For developers: the VS Code editor, GitHub Copilot with a coding agent and the GitHub Copilot app for running several agents. For companies: Copilot Studio and Foundry to build their own agents. It runs on its own MAI models and on partner models, including OpenAI and Anthropic.',
        },
        match: { ru: ['Microsoft', 'Copilot'], en: ['Microsoft', 'Copilot'] },
        related: ['vs-code', 'openai', 'anthropic', 'llm', 'visual-studio', 'github-copilot'],
        faq: [
          { q: { ru: 'Что Microsoft делает в ИИ?', en: 'What does Microsoft do in AI?' }, a: { ru: 'Ассистента Copilot, встроенного в Windows, Word, Excel, Outlook и Teams.', en: 'The Copilot assistant built into Windows, Word, Excel, Outlook and Teams.' } },
          { q: { ru: 'Что Microsoft даёт разработчикам?', en: 'What does Microsoft offer developers?' }, a: { ru: 'Редактор VS Code, GitHub Copilot с агентом для кода и приложение GitHub Copilot.', en: 'The VS Code editor, GitHub Copilot with a coding agent and the GitHub Copilot app.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Microsoft', label: { ru: 'Википедия: Microsoft', en: 'Wikipedia: Microsoft' } },
      },
      {
        slug: 'bing',
        name: { ru: 'Bing', en: 'Bing' },
        def: {
          ru: 'Bing — поисковая система компании Microsoft. Рядом с обычной выдачей ссылок в ней работает ассистент Copilot: отвечает на вопрос текстом со ссылками на источники. Для владельцев сайтов у Bing свой кабинет, Bing Webmaster Tools: индексация страниц, запросы и показы в поиске.',
          en: 'Bing — microsoft’s search engine. Next to the usual list of links it runs the Copilot assistant, which answers a question in text with links to sources. For site owners Bing has its own console, Bing Webmaster Tools: page indexing, queries and impressions in search.',
        },
        match: { ru: ['Bing'], en: ['Bing'] },
        related: ['microsoft', 'yandex'],
        faq: [
          { q: { ru: 'Bing — что это?', en: 'What is Bing?' }, a: { ru: 'Поисковая система Microsoft. Рядом с выдачей ссылок в ней работает ассистент Copilot, который отвечает текстом со ссылками на источники.', en: 'Microsoft’s search engine. Next to the link results it runs the Copilot assistant, which answers with text and source links.' } },
          { q: { ru: 'Где владельцу сайта смотреть Bing?', en: 'Where does a site owner check Bing?' }, a: { ru: 'В Bing Webmaster Tools — кабинете Bing для владельцев сайтов.', en: 'In Bing Webmaster Tools, Bing’s dashboard for site owners.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Microsoft_Bing', label: { ru: 'Википедия: Microsoft Bing', en: 'Wikipedia: Microsoft Bing' } },
      },
      {
        // Rovo MCP Server — GA 04.02.2026 (developer.atlassian.com/cloud/rovo-mcp); агенты Rovo в Jira — февраль 2026
        // 11.2026: в справке называется «Atlassian MCP server», раздел Atlassian AI Gateway (support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/)
        slug: 'atlassian',
        name: { ru: 'Atlassian', en: 'Atlassian' },
        def: {
          ru: 'Atlassian — австралийская компания, которая делает Jira, Confluence и Bitbucket — рабочие системы многих команд разработки. Свой ИИ называется Rovo: агенты Rovo берут задачи в Jira, а MCP-сервер Atlassian (раньше Rovo MCP Server) даёт внешним агентам вроде Claude Code и Cursor читать и менять данные Jira и Confluence.',
          en: 'Atlassian is an Australian company that makes Jira, Confluence and Bitbucket, the work systems of many development teams. Its AI is called Rovo: Rovo agents take tasks in Jira, and the Atlassian MCP server (formerly Rovo MCP Server) lets outside agents such as Claude Code and Cursor read and change Jira and Confluence data.',
        },
        match: { ru: ['Atlassian'], en: ['Atlassian'] },
        related: ['jira', 'confluence', 'mcp-server'],
        faq: [
          { q: { ru: 'Atlassian — что это за компания?', en: 'What is Atlassian?' }, a: { ru: 'Австралийская компания, которая делает Jira, Confluence и Bitbucket.', en: 'An Australian company that makes Jira, Confluence and Bitbucket.' } },
          { q: { ru: 'Как зовут ИИ Atlassian?', en: 'What is Atlassian’s AI called?' }, a: { ru: 'Rovo: агенты Rovo берут задачи в Jira, а MCP-сервер Atlassian (раньше Rovo MCP Server) даёт внешним агентам доступ к данным Atlassian.', en: 'Rovo: Rovo agents take on tasks in Jira, and the Atlassian MCP server (formerly Rovo MCP Server) gives outside agents access to Atlassian data.' } },
        ],
        source: { url: 'https://www.atlassian.com/', label: { ru: 'Официальный сайт Atlassian', en: 'Atlassian official site' } },
      },
    ],
  },
  {
    slug: 'access',
    icon: 'all',
    name: { ru: 'Доступ, аккаунт и оплата', en: 'Access, account and payment' },
    hint: { ru: 'Сети, проверки и платежи вокруг сервисов ИИ', en: 'Networks, checks and payments around AI services' },
    group: { id: 'ai', name: { ru: 'ИИ-агенты', en: 'AI agents' } },
    terms: [
      {
        slug: 'vpn',
        name: { ru: 'VPN', en: 'VPN' },
        aka: { ru: 'виртуальная частная сеть, ВПН', en: 'virtual private network' },
        def: {
          ru: 'VPN (виртуальная частная сеть) — программа, которая пропускает трафик через другой сервер, поэтому сайт видит адрес этого сервера вместо адреса вашего подключения. VPN меняет только адрес, с которого виден трафик. Страну человека для правил компаний он сам по себе не определяет и не меняет.',
          en: 'A VPN (virtual private network) is a program that sends your traffic through another server, so a website sees that server’s address instead of the address of your own connection. It changes only the address the traffic is seen from. By itself it neither determines nor changes the person’s country for a company’s rules.',
        },
        match: { ru: ['VPN', 'ВПН'], en: ['VPNs?'] },
        related: ['http-403', 'anthropic'],
        more: { post: 'claude-code-access-regions-vpn-bans', label: { ru: 'Claude Code в России: доступ, VPN, блокировки, оплата', en: 'Claude Code not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Что такое VPN?', en: 'What is a VPN?' }, a: { ru: 'Программа, которая пропускает трафик через другой сервер, поэтому сайт видит адрес этого сервера.', en: 'A program that sends traffic through another server, so a website sees that server’s address.' } },
          { q: { ru: 'Что видит сайт при включённом VPN?', en: 'What does a site see when a VPN is on?' }, a: { ru: 'Адрес VPN-сервера вместо адреса вашего подключения.', en: 'The VPN server’s address instead of your connection address.' } },
          { q: { ru: 'Меняет ли VPN страну человека?', en: 'Does a VPN change a person’s country?' }, a: { ru: 'Нет: VPN меняет адрес, с которого виден трафик, а человек остаётся там, где находится. Правила компаний о стране читают в документах самой компании.', en: 'No: a VPN changes the address the traffic is seen from, and the person stays where they are. A company’s rules about a country are read in that company’s own documents.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Virtual_private_network', label: { ru: 'Википедия (англ.): Virtual private network', en: 'Wikipedia: Virtual private network' } },
        sites: [{ url: 'https://ru.wikipedia.org/wiki/VPN', label: { ru: 'Википедия: VPN', en: 'Wikipedia (Russian): VPN' } }],
      },
      {
        slug: 'persona',
        name: { ru: 'Persona', en: 'Persona' },
        aka: { ru: 'Persona Identities, проверка личности', en: 'Persona Identities, identity verification' },
        def: {
          ru: 'Persona — внешний сервис проверки личности по фото документа и селфи. Его использует Anthropic для проверки аккаунтов Claude: снимки документа и селфи принимает и хранит сама Persona. Это отдельная компания со своим сайтом, не часть Anthropic.',
          en: 'Persona is an external identity-verification service that checks a person by a photo of an ID document and a selfie. Anthropic uses it to verify Claude accounts: the document and selfie images are collected and held by Persona itself. It is a separate company with its own site, not a part of Anthropic.',
        },
        match: { ru: ['Persona(?: Identities)?'], en: ['Persona(?: Identities)?'] },
        exact: 'Persona',
        related: ['anthropic', 'voip'],
        more: { post: 'claude-code-access-regions-vpn-bans', label: { ru: 'Claude Code в России: доступ, VPN, блокировки, оплата', en: 'Claude Code not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Что такое Persona?', en: 'What is Persona?' }, a: { ru: 'Внешний сервис проверки личности по документу и селфи.', en: 'An external service that verifies identity by an ID document and a selfie.' } },
          { q: { ru: 'Кто использует Persona?', en: 'Who uses Persona?' }, a: { ru: 'Anthropic: по справке Claude, проверку личности на Claude выполняет партнёр Persona.', en: 'Anthropic: its Claude help center names Persona as the partner that runs identity verification on Claude.' } },
          { q: { ru: 'Где хранятся документ и селфи?', en: 'Where are the document and selfie kept?' }, a: { ru: 'У Persona; в справке Anthropic сказано, что их хранит Persona, а не системы Anthropic.', en: 'With Persona; the Anthropic help page says Persona holds them, not Anthropic’s systems.' } },
        ],
        source: { url: 'https://support.claude.com/en/articles/14328960-identity-verification-on-claude', label: { ru: 'Справка Claude: проверка личности', en: 'Claude help: identity verification' } },
        sites: [{ url: 'https://withpersona.com/', label: { ru: 'withpersona.com — сайт Persona', en: 'withpersona.com, the Persona site' } }],
      },
      {
        slug: 'voip',
        name: { ru: 'VoIP-номер', en: 'VoIP number' },
        aka: { ru: 'VoIP, IP-телефония, интернет-номер', en: 'VoIP, Voice over IP, internet number' },
        def: {
          ru: 'VoIP-номер — номер телефона, звонки и сообщения которого идут по интернету, а физической SIM-карты у него нет. Такие номера дают онлайн-сервисы и приложения. В справке Anthropic для подтверждения аккаунта Claude они названы неподходящими: нужен обычный мобильный номер, на который приходят SMS.',
          en: 'A VoIP number is a phone number whose calls and texts travel over the internet and that has no physical SIM card. Online services and apps issue such numbers. The Anthropic help page on verifying a Claude account lists them as unsuitable: an ordinary mobile number that receives text messages is required.',
        },
        match: { ru: ['VoIP(?:-номер\\p{L}*)?', 'IP-телефони\\p{L}*'], en: ['VoIP(?: numbers?)?', 'Voice over IP'] },
        related: ['google-voice', 'persona'],
        faq: [
          { q: { ru: 'VoIP-номер — что это?', en: 'What is a VoIP number?' }, a: { ru: 'Номер телефона, который работает через интернет и не привязан к физической SIM-карте.', en: 'A phone number that works over the internet and is not tied to a physical SIM card.' } },
          { q: { ru: 'Чем VoIP-номер отличается от обычного мобильного?', en: 'How does a VoIP number differ from an ordinary mobile one?' }, a: { ru: 'Обычный номер привязан к SIM-карте оператора связи, VoIP-номер живёт в приложении или онлайн-сервисе.', en: 'An ordinary number is tied to a mobile operator’s SIM card; a VoIP number lives in an app or an online service.' } },
          { q: { ru: 'Принимает ли Anthropic VoIP-номера?', en: 'Does Anthropic accept VoIP numbers?' }, a: { ru: 'Нет: в справке по подтверждению телефона они перечислены среди номеров, которые использовать нельзя.', en: 'No: the phone-verification help page lists them among numbers you cannot use.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Voice_over_IP', label: { ru: 'Википедия (англ.): Voice over IP', en: 'Wikipedia: Voice over IP' } },
        sites: [
          { url: 'https://ru.wikipedia.org/wiki/IP-телефония', label: { ru: 'Википедия: IP-телефония', en: 'Wikipedia (Russian): IP telephony' } },
          { url: 'https://support.claude.com/en/articles/8287232-verify-your-phone-number', label: { ru: 'Справка Claude: подтверждение номера телефона', en: 'Claude help: verify your phone number' } },
        ],
      },
      {
        slug: 'google-voice',
        name: { ru: 'Google Voice', en: 'Google Voice' },
        aka: { ru: 'Гугл Войс', en: 'Google Voice number' },
        def: {
          ru: 'Google Voice — сервис Google, который выдаёт номер телефона для звонков, сообщений и голосовой почты по интернету, без привязки к SIM-карте. Это один из видов VoIP-номера. В справке Anthropic для подтверждения аккаунта Claude Google Voice назван среди номеров, которые использовать нельзя.',
          en: 'Google Voice is a Google service that gives you a phone number for calls, texts and voicemail over the internet, with no SIM card attached. It is one kind of VoIP number. The Anthropic help page on verifying a Claude account names Google Voice among the numbers you cannot use.',
        },
        match: { ru: ['Google Voice', 'Гугл Войс'], en: ['Google Voice'] },
        related: ['voip', 'persona'],
        faq: [
          { q: { ru: 'Google Voice — что это?', en: 'What is Google Voice?' }, a: { ru: 'Сервис Google: номер телефона для звонков, сообщений и голосовой почты по интернету.', en: 'A Google service: a phone number for calls, texts and voicemail over the internet.' } },
          { q: { ru: 'Google Voice — это VoIP?', en: 'Is Google Voice a VoIP service?' }, a: { ru: 'Да, номер работает через интернет и не привязан к SIM-карте.', en: 'Yes: the number works over the internet and is not tied to a SIM card.' } },
          { q: { ru: 'Подходит ли Google Voice для подтверждения аккаунта Claude?', en: 'Does Google Voice work for verifying a Claude account?' }, a: { ru: 'Нет: в справке Anthropic он перечислен среди номеров, которые использовать нельзя.', en: 'No: the Anthropic help page lists it among numbers you cannot use.' } },
        ],
        source: { url: 'https://support.google.com/voice/', label: { ru: 'Справка Google Voice', en: 'Google Voice Help' } },
        sites: [{ url: 'https://support.claude.com/en/articles/8287232-verify-your-phone-number', label: { ru: 'Справка Claude: подтверждение номера телефона', en: 'Claude help: verify your phone number' } }],
      },
      {
        slug: 'http-403',
        name: { ru: 'Ошибка 403', en: 'HTTP 403 error' },
        aka: { ru: '403, ошибка 403, HTTP 403, Forbidden', en: '403, HTTP 403, 403 Forbidden' },
        def: {
          ru: 'Ошибка 403 (Forbidden, «запрещено») — код ответа HTTP: сервер понял запрос, но отказывается его выполнить. Повторный вход под тем же аккаунтом ничего не меняет. Причин много: права доступа, правила сайта, защита от ботов. Одна такая ошибка сама по себе не говорит о стране пользователя.',
          en: 'Error 403 (Forbidden) is an HTTP response code: the server understood the request but refuses to carry it out, and signing in again changes nothing. Causes vary: access rights, site rules, bot protection. A single such error says nothing about the user’s country by itself.',
        },
        match: { ru: ['HTTP 403', 'ошибк\\p{L}* 403', '403 Forbidden'], en: ['HTTP 403', '403 Forbidden', '(?:error|status|code) 403'] },
        related: ['vpn'],
        faq: [
          { q: { ru: 'Ошибка 403 — что это?', en: 'What is a 403 error?' }, a: { ru: 'Код ответа HTTP: сервер понял запрос, но отказывается его выполнить.', en: 'An HTTP response code: the server understood the request but refuses to carry it out.' } },
          { q: { ru: 'Чем 403 отличается от 401?', en: 'How does 403 differ from 401?' }, a: { ru: 'При 401 нужно войти или подтвердить вход, при 403 повторный вход ничего не меняет: отказ задан правилами сервера.', en: 'With 401 you need to sign in or re-authenticate; with 403 signing in again changes nothing, since the refusal comes from the server’s rules.' } },
          { q: { ru: 'Ошибка 403 означает блокировку по стране?', en: 'Does a 403 mean a country block?' }, a: { ru: 'Сама по себе нет: тот же код выдают при нехватке прав, правилах сайта и защите от ботов.', en: 'Not by itself: the same code is returned for missing permissions, site rules and bot protection.' } },
        ],
        source: { url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403', label: { ru: 'MDN: код ответа 403 Forbidden', en: 'MDN: 403 Forbidden' } },
        sites: [
          { url: 'https://en.wikipedia.org/wiki/HTTP_403', label: { ru: 'Википедия (англ.): HTTP 403', en: 'Wikipedia: HTTP 403' } },
          { url: 'https://ru.wikipedia.org/wiki/Список_кодов_состояния_HTTP#403', label: { ru: 'Википедия: список кодов состояния HTTP', en: 'Wikipedia (Russian): list of HTTP status codes' } },
        ],
      },
      {
        slug: 'paypal',
        name: { ru: 'PayPal', en: 'PayPal' },
        aka: { ru: 'ПэйПал, Пейпал', en: 'PayPal wallet' },
        def: {
          ru: 'PayPal — платёжный сервис: через него платят и получают деньги в интернете. Для переводов между людьми в США у компании есть отдельное приложение Venmo. Для оплаты в вебе нужен аккаунт PayPal, а доступность сервиса зависит от страны.',
          en: 'PayPal is a payment service: through it people pay and receive money online. For person-to-person transfers in the US the company has a separate app, Venmo. Paying on the web requires a PayPal account, and the service’s availability depends on the country.',
        },
        match: { ru: ['PayPal', 'ПэйПал', 'Пейпал'], en: ['PayPal'] },
        related: ['venmo'],
        faq: [
          { q: { ru: 'PayPal — что это?', en: 'What is PayPal?' }, a: { ru: 'Платёжный сервис для оплаты и получения денег в интернете.', en: 'A payment service for paying and receiving money online.' } },
          { q: { ru: 'Как PayPal связан с Venmo?', en: 'How is PayPal related to Venmo?' }, a: { ru: 'Venmo — приложение той же компании для переводов между людьми в США.', en: 'Venmo is an app from the same company for person-to-person transfers in the US.' } },
          { q: { ru: 'Для чего нужен PayPal?', en: 'What is PayPal for?' }, a: { ru: 'Чтобы платить за покупки и получать деньги в интернете через аккаунт сервиса.', en: 'To pay for purchases and receive money online through a service account.' } },
        ],
        source: { url: 'https://www.paypal.com/us/home', label: { ru: 'Официальный сайт PayPal', en: 'PayPal official site' } },
      },
      {
        slug: 'venmo',
        name: { ru: 'Venmo', en: 'Venmo' },
        aka: { ru: 'Венмо', en: 'Venmo app' },
        def: {
          ru: 'Venmo — приложение для быстрых и безопасных платежей между друзьями в США. Это сервис компании PayPal. С 2009 года приложение строится вокруг социальных платежей: перевод другу похож на сообщение.',
          en: 'Venmo is an app for fast, safe payments between friends in the US. It is a service of PayPal. Since 2009 the app has been built around social payments: sending money to a friend feels like sending a message.',
        },
        match: { ru: ['Venmo', 'Венмо'], en: ['Venmo'] },
        related: ['paypal'],
        faq: [
          { q: { ru: 'Venmo — что это?', en: 'What is Venmo?' }, a: { ru: 'Приложение для платежей между друзьями в США.', en: 'An app for payments between friends in the US.' } },
          { q: { ru: 'Чей это сервис?', en: 'Who owns it?' }, a: { ru: 'PayPal.', en: 'PayPal.' } },
          { q: { ru: 'Для кого Venmo?', en: 'Who is Venmo for?' }, a: { ru: 'Для платежей между друзьями в США.', en: 'For payments between friends in the US.' } },
        ],
        source: { url: 'https://venmo.com/about/us/', label: { ru: 'Venmo: о сервисе', en: 'Venmo: about us' } },
      },
      {
        slug: 'zdr',
        name: { ru: 'ZDR', en: 'ZDR' },
        aka: { ru: 'Zero Data Retention, нулевое хранение данных', en: 'Zero Data Retention' },
        def: {
          ru: 'ZDR (Zero Data Retention, нулевое хранение данных) — режим, при котором провайдер обрабатывает запросы и ответы в реальном времени и не хранит их после ответа. У Anthropic он доступен отдельным организациям по договорённости. Исключения: хранение, которого требует закон или борьба со злоупотреблениями.',
          en: 'ZDR (Zero Data Retention) is a mode where a provider processes requests and responses in real time and does not store them after the reply. At Anthropic it is available to qualified organizations by agreement. Exceptions: retention required by law or to combat misuse.',
        },
        match: { ru: ['ZDR', 'zero data retention', 'нулев\\p{L}* хранени\\p{L}* данных'], en: ['ZDR', 'zero data retention'] },
        related: ['hipaa', 'anthropic'],
        faq: [
          { q: { ru: 'ZDR — что это?', en: 'What is ZDR?' }, a: { ru: 'Режим нулевого хранения данных: запросы и ответы обрабатываются и не сохраняются после ответа.', en: 'Zero Data Retention: requests and responses are processed and not stored after the reply.' } },
          { q: { ru: 'Включён ли ZDR у всех?', en: 'Is ZDR on for everyone?' }, a: { ru: 'Нет: по документации Anthropic он доступен квалифицированным аккаунтам Claude for Enterprise и включается отдельно для каждой организации.', en: 'No: per Anthropic’s docs it is available to qualified Claude for Enterprise accounts and is enabled per organization.' } },
          { q: { ru: 'Хранит ли провайдер что-то при ZDR?', en: 'Does the provider keep anything under ZDR?' }, a: { ru: 'Данные хранятся там, где нужно по закону или для борьбы со злоупотреблениями; учётные данные вроде адресов почты и мест в подписке остаются.', en: 'Data is kept where law or misuse prevention requires it; administrative data such as account emails and seats remains.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/zero-data-retention', label: { ru: 'Документация Claude Code: Zero Data Retention', en: 'Claude Code docs: Zero Data Retention' } },
        sites: [{ url: 'https://code.claude.com/docs/en/data-usage', label: { ru: 'Документация Claude Code: использование данных', en: 'Claude Code docs: data usage' } }],
      },
      {
        slug: 'hipaa',
        name: { ru: 'HIPAA', en: 'HIPAA' },
        aka: { ru: 'Health Insurance Portability and Accountability Act', en: 'Health Insurance Portability and Accountability Act' },
        def: {
          ru: 'HIPAA — закон США 1996 года о защите медицинской информации (Health Insurance Portability and Accountability Act). Он задаёт правила, как медицинские организации и их подрядчики обращаются с данными пациентов. Сервис ИИ, который получает такие данные, работает по отдельному соглашению с клиентом.',
          en: 'HIPAA is a 1996 US law on protecting medical information (the Health Insurance Portability and Accountability Act). It sets rules for how healthcare organizations and their contractors handle patient data. An AI service that receives such data works under a separate agreement with the customer.',
        },
        match: { ru: ['HIPAA'], en: ['HIPAA'] },
        related: ['zdr', 'anthropic'],
        faq: [
          { q: { ru: 'HIPAA — что это?', en: 'What is HIPAA?' }, a: { ru: 'Закон США о защите медицинской информации, принятый в 1996 году.', en: 'A US law on protecting medical information, enacted in 1996.' } },
          { q: { ru: 'Кого касается HIPAA?', en: 'Whom does HIPAA cover?' }, a: { ru: 'Медицинские организации и подрядчики, которым передают данные пациентов.', en: 'Healthcare organizations and the contractors they pass patient data to.' } },
          { q: { ru: 'Как HIPAA связан с ZDR?', en: 'How is HIPAA related to ZDR?' }, a: { ru: 'Организации с данными пациентов выбирают провайдера с соглашением по HIPAA; по документации Anthropic для части сервисов нужен ещё и режим ZDR.', en: 'Organizations with patient data pick a provider with a HIPAA agreement; per Anthropic’s docs some services also need ZDR.' } },
        ],
        source: { url: 'https://www.hhs.gov/hipaa/index.html', label: { ru: 'HHS: HIPAA', en: 'HHS: HIPAA' } },
        sites: [
          { url: 'https://ru.wikipedia.org/wiki/HIPAA', label: { ru: 'Википедия: HIPAA', en: 'Wikipedia (Russian): HIPAA' } },
          { url: 'https://en.wikipedia.org/wiki/Health_Insurance_Portability_and_Accountability_Act', label: { ru: 'Википедия (англ.): HIPAA', en: 'Wikipedia: HIPAA' } },
        ],
      },
      {
        slug: 'telegram',
        name: { ru: 'Telegram', en: 'Telegram' },
        aka: { ru: 'Телеграм', en: 'Telegram messenger' },
        def: {
          ru: 'Telegram — мессенджер для переписки, звонков и каналов: по описанию самого сервиса, приложение быстрое, простое и бесплатное. Публичные каналы доступны всем. Посты в них — записи их авторов, и содержание таких записей вне Telegram никто не проверяет.',
          en: 'Telegram is a messaging app for chats, calls and channels: by the service’s own description it is fast, simple and free. Public channels are open to everyone. Posts in them are records by their authors, and the content of such posts is not checked outside Telegram.',
        },
        match: { ru: ['Telegram', 'Телеграм\\p{L}*'], en: ['Telegram'] },
        related: ['hermes-agent'],
        faq: [
          { q: { ru: 'Telegram — что это?', en: 'What is Telegram?' }, a: { ru: 'Мессенджер для переписки и каналов.', en: 'A messaging app for chats and channels.' } },
          { q: { ru: 'Что такое публичный канал?', en: 'What is a public channel?' }, a: { ru: 'Канал, который доступен всем без приглашения; в нём публикует автор или команда.', en: 'A channel available to everyone without an invitation, where an author or a team publishes.' } },
          { q: { ru: 'Можно ли верить постам в каналах?', en: 'Can posts in channels be trusted?' }, a: { ru: 'Пост остаётся записью автора канала: Telegram содержание не проверяет, сверять факты нужно с первоисточником.', en: 'A post remains the channel author’s record: Telegram does not verify the content, so facts should be checked against the original source.' } },
        ],
        source: { url: 'https://telegram.org/faq', label: { ru: 'Telegram: частые вопросы', en: 'Telegram FAQ' } },
      },
      {
        slug: 'chatgpt',
        name: { ru: 'ChatGPT', en: 'ChatGPT' },
        aka: { ru: 'чат OpenAI, аккаунт ChatGPT', en: 'OpenAI chat, ChatGPT account' },
        def: {
          ru: 'ChatGPT — продукт OpenAI: чат, который отвечает текстом, с подпиской на платные тарифы. Через аккаунт ChatGPT входят и в Codex: тогда агент работает в пределах подписки, а не по ставкам API. Список стран OpenAI распространяется на ChatGPT и на ключ API одинаково.',
          en: 'ChatGPT is an OpenAI product: a chat that answers with text, with paid subscription plans. The same account signs in to Codex: the agent then works within the subscription instead of API rates. OpenAI’s country list applies to ChatGPT and to the API key alike.',
        },
        match: { ru: ['ChatGPT'], en: ['ChatGPT'] },
        exact: 'ChatGPT',
        related: ['openai', 'codex', 'api-key'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'ChatGPT — что это?', en: 'What is ChatGPT?' }, a: { ru: 'Чат OpenAI, который отвечает текстом; платные тарифы дают больше возможностей.', en: 'OpenAI’s chat that answers with text; paid plans give more features.' } },
          { q: { ru: 'Как войти в Codex через ChatGPT?', en: 'How do you sign in to Codex with ChatGPT?' }, a: { ru: 'Выбрать при запуске вход через аккаунт ChatGPT: по документации OpenAI это доступ по подписке.', en: 'Choose sign-in with a ChatGPT account at launch: per OpenAI’s docs this is subscription access.' } },
          { q: { ru: 'Снимает ли подписка ChatGPT региональные ограничения?', en: 'Does a ChatGPT subscription lift regional limits?' }, a: { ru: 'Нет: критерием служит список стран OpenAI, тариф среди критериев не назван.', en: 'No: the criterion is OpenAI’s country list, and the plan is not named among the criteria.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/ChatGPT', label: { ru: 'Википедия (англ.): ChatGPT', en: 'Wikipedia: ChatGPT' } },
        sites: [{ url: 'https://learn.chatgpt.com/docs/auth', label: { ru: 'Документация OpenAI: вход в Codex', en: 'OpenAI docs: signing in to Codex' } }],
      },
      {
        slug: 'api-key',
        name: { ru: 'Ключ API', en: 'API key' },
        aka: { ru: 'API-ключ, ключ доступа к API', en: 'API access key' },
        def: {
          ru: 'Ключ API — длинная строка, по которой сервис узнаёт, чей запрос к нему пришёл, и списывает оплату с владельца ключа. В Codex вход по ключу API означает оплату по ставкам API за фактическое использование, без подписки. Ключ равноценен паролю от счёта: его не передают другим и не публикуют.',
          en: 'An API key is a long string by which a service recognizes whose request has arrived and bills the key’s owner. In Codex, signing in with an API key means paying API rates for actual use, with no subscription. A key is as sensitive as a password to the account: it is not shared with others or published.',
        },
        match: { ru: ['ключ\\p{L}* API', 'API-ключ\\p{L}*'], en: ['API keys?'] },
        related: ['api', 'chatgpt', 'codex'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Ключ API — что это?', en: 'What is an API key?' }, a: { ru: 'Строка, по которой сервис узнаёт владельца запроса и берёт оплату с него.', en: 'A string by which a service recognizes the request’s owner and bills them.' } },
          { q: { ru: 'Чем вход по ключу API отличается от входа через ChatGPT?', en: 'How is signing in with an API key different from signing in with ChatGPT?' }, a: { ru: 'Ключ API даёт оплату по использованию, вход через ChatGPT даёт доступ по подписке.', en: 'An API key gives usage-based payment; signing in with ChatGPT gives subscription access.' } },
          { q: { ru: 'Можно ли дать свой ключ API другому человеку?', en: 'Can you give your API key to someone else?' }, a: { ru: 'Нет: ключ даёт доступ к вашему счёту, а условия OpenAI запрещают передавать аккаунт другим.', en: 'No: the key gives access to your account, and OpenAI’s terms forbid passing an account to others.' } },
        ],
        source: { url: 'https://learn.chatgpt.com/docs/auth', label: { ru: 'Документация OpenAI: вход в Codex', en: 'OpenAI docs: signing in to Codex' } },
      },
      {
        slug: 'telemetry',
        name: { ru: 'Телеметрия', en: 'Telemetry' },
        aka: { ru: 'OpenTelemetry, метрики и аналитика', en: 'OpenTelemetry, metrics and analytics' },
        def: {
          ru: 'Телеметрия — данные о том, как работает программа, которые она сама отправляет разработчику: счётчики, метрики, отчёты об использовании. OpenTelemetry — открытый стандарт таких данных. В Codex помимо запросов к модели уходят аналитика и метрики; они отключаются в файле настроек, а тексты запросов в журналах попадают туда только по явному согласию.',
          en: 'Telemetry is data about how a program works that the program itself sends to its developer: counters, metrics, usage reports. OpenTelemetry is an open standard for such data. In Codex, besides requests to the model, analytics and metrics are sent; they are switched off in the settings file, and prompt texts reach the logs only with explicit consent.',
        },
        match: { ru: ['телеметри\\p{L}*', 'OpenTelemetry', 'OTel'], en: ['telemetry', 'OpenTelemetry', 'OTel'] },
        related: ['config-toml', 'codex'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Телеметрия — что это?', en: 'What is telemetry?' }, a: { ru: 'Данные об работе программы, которые она сама отправляет разработчику.', en: 'Data about how a program works that it sends to its developer by itself.' } },
          { q: { ru: 'Что такое OpenTelemetry?', en: 'What is OpenTelemetry?' }, a: { ru: 'Открытый стандарт для метрик, журналов и трасс программ; Codex умеет отправлять данные в этом формате.', en: 'An open standard for metrics, logs and traces of programs; Codex can send data in this format.' } },
          { q: { ru: 'Останавливает ли отключение телеметрии запросы к модели?', en: 'Does turning telemetry off stop requests to the model?' }, a: { ru: 'Нет: запросы к модели уходят всегда, на них держится работа агента.', en: 'No: requests to the model always go out, the agent works on them.' } },
        ],
        source: { url: 'https://opentelemetry.io/docs/what-is-opentelemetry/', label: { ru: 'OpenTelemetry: что это', en: 'OpenTelemetry: what it is' } },
        sites: [{ url: 'https://en.wikipedia.org/wiki/Telemetry', label: { ru: 'Википедия (англ.): Telemetry', en: 'Wikipedia: Telemetry' } }],
      },
      {
        slug: 'diff',
        name: { ru: 'Дифф', en: 'Diff' },
        aka: { ru: 'diff, разница между версиями файла', en: 'difference between file versions' },
        def: {
          ru: 'Дифф — показ изменений: старые строки файла рядом с новыми, с пометкой, что убрано и что добавлено. Агент показывает дифф до записи в файл, и человек видит разницу и решает, подтверждать ли её. Так правку проверяют до того, как она что-то изменила.',
          en: 'A diff is a display of changes: the old lines of a file next to the new ones, marked with what was removed and what was added. An agent shows the diff before writing to a file, so the person sees the difference and decides whether to confirm it. This is how an edit is reviewed before it has changed anything.',
        },
        match: { ru: ['дифф(?:а|ом|у|е|ы|ов|ам|ами|ах)?'], en: ['diffs?'] },
        related: ['codex', 'config-toml'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Дифф — что это?', en: 'What is a diff?' }, a: { ru: 'Показ разницы между старой и новой версией файла.', en: 'A display of the difference between the old and new version of a file.' } },
          { q: { ru: 'Зачем смотреть дифф до записи?', en: 'Why look at the diff before writing?' }, a: { ru: 'Чтобы увидеть, что именно изменится, и отказаться, пока файл не тронут.', en: 'To see what exactly will change and refuse while the file is untouched.' } },
          { q: { ru: 'Как читать дифф?', en: 'How do you read a diff?' }, a: { ru: 'Строки с минусом убираются, строки с плюсом добавляются, остальные остаются как были.', en: 'Lines with a minus are removed, lines with a plus are added, the rest stay as they were.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Diff', label: { ru: 'Википедия (англ.): Diff', en: 'Wikipedia: Diff' } },
      },
      {
        slug: 'embargo',
        name: { ru: 'Эмбарго', en: 'Embargo' },
        aka: { ru: 'эмбарго США, торговые ограничения', en: 'US embargo, trade restrictions' },
        def: {
          ru: 'Эмбарго — запрет государства на торговлю и услуги со страной или территорией. Условия OpenAI запрещают использовать её сервисы в стране или на территории под эмбарго США и в интересах лиц, с которыми запрещены сделки по торговым законам. Это отдельное правило: оно действует независимо от списка поддерживаемых стран.',
          en: 'An embargo is a state’s ban on trade and services with a country or territory. OpenAI’s terms forbid using its services in a country or territory under a US embargo and for the benefit of persons with whom dealings are prohibited under trade laws. This is a separate rule: it applies regardless of the list of supported countries.',
        },
        match: { ru: ['эмбарго'], en: ['embargo(?:ed)?'] },
        related: ['openai', 'vpn'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'Эмбарго — что это?', en: 'What is an embargo?' }, a: { ru: 'Запрет государства на торговлю и услуги со страной или территорией.', en: 'A state’s ban on trade and services with a country or territory.' } },
          { q: { ru: 'Что условия OpenAI говорят об эмбарго?', en: 'What do OpenAI’s terms say about embargoes?' }, a: { ru: 'Сервисы нельзя использовать в стране или на территории под эмбарго США и в интересах лиц, с которыми запрещены сделки по торговым законам.', en: 'Services may not be used in a US-embargoed country or territory or for the benefit of persons with whom dealings are prohibited under trade laws.' } },
          { q: { ru: 'Достаточно ли попадать в список поддерживаемых стран?', en: 'Is being on the supported-countries list enough?' }, a: { ru: 'Нет: правило об эмбарго стоит в условиях отдельно и применяется независимо от списка.', en: 'No: the embargo rule stands separately in the terms and applies regardless of the list.' } },
        ],
        source: { url: 'https://openai.com/policies/row-terms-of-use/', label: { ru: 'Условия использования OpenAI', en: 'OpenAI terms of use' } },
        sites: [{ url: 'https://en.wikipedia.org/wiki/Embargo', label: { ru: 'Википедия (англ.): Embargo', en: 'Wikipedia: Embargo' } }],
      },
      {
        slug: 'config-toml',
        name: { ru: 'config.toml', en: 'config.toml' },
        aka: { ru: 'файл настроек Codex', en: 'Codex settings file' },
        def: {
          ru: 'config.toml — файл настроек Codex в текстовом формате TOML: в нём блоки с названиями в квадратных скобках, а под ними параметры. Блоки [analytics], [otel] и [feedback] управляют аналитикой, метриками и отправкой отзыва. Запросы к модели этот файл не отключает: на них держится работа агента.',
          en: 'config.toml is the Codex settings file in the TOML text format: blocks named in square brackets with parameters beneath them. The [analytics], [otel] and [feedback] blocks control analytics, metrics and feedback submission. This file does not switch off requests to the model: the agent works on them.',
        },
        match: { ru: ['config\\.toml'], en: ['config\\.toml'] },
        related: ['telemetry', 'codex', 'diff'],
        more: { post: 'codex-access-regions-vpn-bans', label: { ru: 'Codex в России: доступ, VPN и блокировки', en: 'Codex CLI not available in your country: supported countries, VPN and bans' } },
        faq: [
          { q: { ru: 'config.toml — что это?', en: 'What is config.toml?' }, a: { ru: 'Файл настроек Codex: блоки в квадратных скобках и параметры под ними.', en: 'The Codex settings file: blocks in square brackets and parameters under them.' } },
          { q: { ru: 'Как отключить аналитику в Codex?', en: 'How do you turn off analytics in Codex?' }, a: { ru: 'Записать в config.toml [analytics] enabled = false, а для метрик [otel] metrics_exporter = "none"; по схеме настроек одной первой строки для метрик мало.', en: 'Write [analytics] enabled = false in config.toml, and [otel] metrics_exporter = "none" for metrics; per the settings schema the first line alone is not enough for metrics.' } },
          { q: { ru: 'Что делает блок [feedback]?', en: 'What does the [feedback] block do?' }, a: { ru: 'Включает или отключает отправку отзыва командой /feedback; по умолчанию отправка включена.', en: 'Turns feedback submission via /feedback on or off; submission is on by default.' } },
        ],
        source: { url: 'https://learn.chatgpt.com/docs/config-file/config-reference', label: { ru: 'Документация OpenAI: справочник config.toml', en: 'OpenAI docs: config.toml reference' } },
        sites: [{ url: 'https://toml.io/en/', label: { ru: 'toml.io — описание формата TOML', en: 'toml.io, the TOML format description' } }],
      },
      {
        slug: 'git',
        name: { ru: 'Git', en: 'Git' },
        aka: { ru: 'система контроля версий, история изменений', en: 'version control system, change history' },
        def: {
          ru: 'Git — программа, которая хранит историю изменений проекта: кто, когда и что правил в файлах, и позволяет вернуться к любой прежней версии. Claude Code умеет с ней работать, поэтому правки агента можно просмотреть и отменить. На Windows ставить Git for Windows необязательно: без него Claude Code запускает команды через PowerShell.',
          en: 'Git is a program that keeps the history of a project’s changes: who edited which files and when, with a way back to any earlier version. Claude Code can work with it, so the agent’s edits can be reviewed and undone. On Windows, installing Git for Windows is optional: without it Claude Code runs commands through PowerShell.',
        },
        match: { ru: ['git'], en: ['git'] },
        related: ['github', 'diff', 'claude-code', 'powershell'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'Git — что это?', en: 'What is Git?' }, a: { ru: 'Программа, которая хранит историю изменений проекта и позволяет вернуться к прежней версии.', en: 'A program that keeps a project’s change history and lets you return to an earlier version.' } },
          { q: { ru: 'Нужен ли Git for Windows для Claude Code?', en: 'Does Claude Code need Git for Windows?' }, a: { ru: 'Нет, установка Git for Windows необязательна: без него Claude Code запускает команды через PowerShell. Источник: code.claude.com/docs/en/setup.', en: 'No, installing Git for Windows is optional: without it Claude Code runs commands through PowerShell. Source: code.claude.com/docs/en/setup.' } },
          { q: { ru: 'Чем Git отличается от GitHub?', en: 'How is Git different from GitHub?' }, a: { ru: 'Git работает на вашем компьютере и хранит историю проекта. GitHub — сайт, где такие проекты хранят в интернете и работают над ними вместе.', en: 'Git runs on your computer and keeps the project history. GitHub is a website where such projects are stored online and worked on together.' } },
        ],
        source: { url: 'https://git-scm.com/about', label: { ru: 'Git: о программе', en: 'Git: about' } },
        sites: [{ url: 'https://en.wikipedia.org/wiki/Git', label: { ru: 'Википедия (англ.): Git', en: 'Wikipedia: Git' } }],
      },
      {
        slug: 'wsl',
        name: { ru: 'WSL', en: 'WSL' },
        aka: { ru: 'Windows Subsystem for Linux, подсистема Windows для Linux', en: 'Windows Subsystem for Linux' },
        def: {
          ru: 'WSL — среда Linux внутри Windows: в ней работают программы Linux, и Claude Code ставится и запускается как на обычном Linux. Есть две версии. WSL 2 поддерживает изоляцию команд агента (sandbox), WSL 1 её не поддерживает и нужна, когда WSL 2 недоступен. Установку и запуск делают внутри окна WSL, а не из PowerShell или CMD.',
          en: 'WSL is a Linux environment inside Windows: Linux programs run in it, and Claude Code installs and starts as on ordinary Linux. There are two versions. WSL 2 supports isolation of the agent’s commands (sandbox); WSL 1 does not and is for when WSL 2 is unavailable. Installation and launch happen inside the WSL window, not from PowerShell or CMD.',
        },
        match: { ru: ['WSL(?: ?[12])?'], en: ['WSL(?: ?[12])?'] },
        related: ['powershell', 'sandbox', 'terminal', 'claude-code'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'WSL — что это?', en: 'What is WSL?' }, a: { ru: 'Среда Linux внутри Windows: в ней программы Linux работают без отдельного компьютера.', en: 'A Linux environment inside Windows: Linux programs run in it without a separate computer.' } },
          { q: { ru: 'Нужен ли WSL для Claude Code на Windows?', en: 'Does Claude Code need WSL on Windows?' }, a: { ru: 'Нет, Claude Code ставится на Windows напрямую. WSL 2 берут, когда нужны программы Linux или изоляция команд. Источник: code.claude.com/docs/en/setup.', en: 'No, Claude Code installs on Windows directly. WSL 2 is for when Linux programs or command isolation are needed. Source: code.claude.com/docs/en/setup.' } },
          { q: { ru: 'Чем WSL 1 отличается от WSL 2 для Claude Code?', en: 'How does WSL 1 differ from WSL 2 for Claude Code?' }, a: { ru: 'WSL 2 поддерживает изоляцию команд (sandbox), WSL 1 не поддерживает. WSL 1 подходит, если WSL 2 недоступен.', en: 'WSL 2 supports command isolation (sandbox), WSL 1 does not. WSL 1 fits when WSL 2 is unavailable.' } },
        ],
        source: { url: 'https://learn.microsoft.com/en-us/windows/wsl/about', label: { ru: 'Microsoft: что такое WSL', en: 'Microsoft: what is WSL' } },
        sites: [{ url: 'https://code.claude.com/docs/en/setup', label: { ru: 'Документация Claude Code: установка', en: 'Claude Code docs: setup' } }],
      },
      {
        slug: 'powershell',
        name: { ru: 'PowerShell', en: 'PowerShell' },
        aka: { ru: 'командное окно Windows, PS', en: 'Windows command window, PS' },
        def: {
          ru: 'PowerShell — окно Windows, где команды вводят текстом; в начале строки приглашения у него стоит «PS». У него своя команда установки Claude Code, а у второго окна Windows, CMD, другая: чужая команда не сработает. Права администратора для установки не нужны.',
          en: 'PowerShell is a Windows window where commands are typed as text; its prompt line begins with “PS”. It has its own Claude Code install command, and the other Windows window, CMD, has a different one: a command taken from the wrong window will not work. Administrator rights are not needed for the installation.',
        },
        match: { ru: ['PowerShell'], en: ['PowerShell'] },
        related: ['terminal', 'wsl', 'claude-code', 'git'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'PowerShell — что это?', en: 'What is PowerShell?' }, a: { ru: 'Окно Windows для текстовых команд. В начале строки приглашения у него стоит «PS».', en: 'A Windows window for text commands. Its prompt line begins with “PS”.' } },
          { q: { ru: 'Как отличить PowerShell от CMD?', en: 'How do you tell PowerShell from CMD?' }, a: { ru: 'По строке приглашения: в PowerShell она начинается с «PS», в CMD «PS» нет.', en: 'By the prompt line: in PowerShell it starts with “PS”, in CMD there is no “PS”.' } },
          { q: { ru: 'Нужны ли права администратора, чтобы поставить Claude Code?', en: 'Are administrator rights needed to install Claude Code?' }, a: { ru: 'На Windows нет, права администратора не нужны. Источник: code.claude.com/docs/en/setup.', en: 'On Windows, no: administrator rights are not needed. Source: code.claude.com/docs/en/setup.' } },
        ],
        source: { url: 'https://learn.microsoft.com/en-us/powershell/scripting/overview', label: { ru: 'Microsoft: обзор PowerShell', en: 'Microsoft: PowerShell overview' } },
      },
      {
        slug: 'pull-request',
        name: { ru: 'Пулл-реквест', en: 'Pull request' },
        aka: { ru: 'pull request, PR, запрос на слияние правок', en: 'PR, request to merge changes' },
        def: {
          ru: 'Пулл-реквест — предложение внести набор правок в проект: автор отправляет изменения на страницу, где их можно просмотреть построчно, обсудить и принять или отклонить. Пока человек не нажал «принять», основной код не меняется. Агенты для кода, такие как Codex, обычно сдают работу именно так: вы видите все правки разом и решаете, оставить их или нет.',
          en: 'A pull request is a proposal to add a set of changes to a project: the author sends the changes to a page where they can be reviewed line by line, discussed, and accepted or rejected. Until a person accepts them, the main code does not change. Coding agents such as Codex usually hand in their work this way: you see all the edits at once and decide whether to keep them.',
        },
        match: {
          ru: ['пулл-реквест(?:а|у|ом|е|ы|ов|ам|ами|ах)?', 'пул-реквест(?:а|у|ом|е|ы|ов|ам|ами|ах)?', 'pull[ -]requests?'],
          en: ['pull[ -]requests?'],
        },
        related: ['github', 'git', 'diff', 'repository', 'codex'],
        more: { post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать для работы с кодом', en: 'Codex vs ChatGPT: which to pick for working with code' } },
        faq: [
          { q: { ru: 'Пулл-реквест — что это?', en: 'What is a pull request?' }, a: { ru: 'Предложение внести правки в проект: их можно просмотреть, обсудить и принять или отклонить.', en: 'A proposal to add changes to a project: they can be reviewed, discussed, and accepted or rejected.' } },
          { q: { ru: 'Зачем агенту пулл-реквест?', en: 'Why does an agent use a pull request?' }, a: { ru: 'Правки агента не попадают в основной код сами: человек смотрит их целиком и решает, принимать ли.', en: 'The agent’s edits do not reach the main code on their own: a person reviews them as a whole and decides whether to accept.' } },
          { q: { ru: 'Чем пулл-реквест отличается от коммита?', en: 'How is a pull request different from a commit?' }, a: { ru: 'Коммит — одна записанная правка в истории. Пулл-реквест — просьба принять набор таких правок в основную ветку, с обсуждением перед принятием.', en: 'A commit is one recorded change in the history. A pull request is a request to accept a set of such changes into the main branch, with a discussion before acceptance.' } },
        ],
        source: { url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests', label: { ru: 'Документация GitHub: о пулл-реквестах', en: 'GitHub Docs: about pull requests' } },
        seo: {
          title: { ru: 'Пулл-реквест: что это и зачем он агенту для кода', en: 'Pull request: what it is and why coding agents use it' },
          description: { ru: 'Пулл-реквест (pull request) — предложение правок в проект: человек просматривает их и принимает или отклоняет. Как с ним работают Codex и другие агенты.', en: 'A pull request (PR) is a proposal to add changes to a project that a person reviews and accepts or rejects. How Codex and other coding agents use it.' },
        },
      },
      {
        slug: 'repository',
        name: { ru: 'Репозиторий', en: 'Repository' },
        aka: { ru: 'repo, хранилище проекта с историей', en: 'repo, project storage with history' },
        def: {
          ru: 'Репозиторий — папка проекта вместе с историей всех правок: файлы кода и записи о том, кто и что менял. Обычно им управляет Git, а копию хранят на сайте вроде GitHub. Агент для кода работает с репозиторием: читает файлы, правит их и запускает проверки. Обычный чат такого доступа не имеет, ему передают только вставленный текст.',
          en: 'A repository is a project folder together with the history of all its changes: the code files and records of who changed what. It is usually managed by Git, with a copy kept on a site like GitHub. A coding agent works with the repository: it reads files, edits them and runs checks. An ordinary chat has no such access and only sees the text pasted into it.',
        },
        match: {
          ru: ['репозитори(?:й|я|ю|ем|и|ев|ям|ями|ях)'],
          en: ['repositor(?:y|ies)'],
        },
        related: ['git', 'github', 'pull-request', 'codex', 'claude-code'],
        more: { post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать для работы с кодом', en: 'Codex vs ChatGPT: which to pick for working with code' } },
        faq: [
          { q: { ru: 'Репозиторий — что это?', en: 'What is a repository?' }, a: { ru: 'Папка проекта с историей всех правок: файлы и записи о том, кто и что менял.', en: 'A project folder with the history of all changes: the files and records of who changed what.' } },
          { q: { ru: 'Чем репозиторий отличается от обычной папки?', en: 'How is a repository different from an ordinary folder?' }, a: { ru: 'В нём хранится вся история правок, поэтому можно посмотреть любую прежнюю версию и вернуться к ней.', en: 'It keeps the full history of changes, so you can look at any earlier version and return to it.' } },
          { q: { ru: 'Почему агенту для кода нужен репозиторий?', en: 'Why does a coding agent need a repository?' }, a: { ru: 'Из него агент читает проект целиком, а история позволяет просмотреть и отменить его правки.', en: 'The agent reads the whole project from it, and the history lets you review and undo its edits.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Repository_(version_control)', label: { ru: 'Википедия (англ.): репозиторий', en: 'Wikipedia: Repository (version control)' } },
      },
      {
        slug: 'sdk',
        name: { ru: 'SDK', en: 'SDK' },
        aka: { ru: 'набор для разработки, Software Development Kit', en: 'Software Development Kit' },
        def: {
          ru: 'SDK — набор готового кода и инструкций, который программист подключает к своему проекту, чтобы пользоваться чужим сервисом из программы. SDK Codex позволяет запускать агента из собственного скрипта или приложения, а не вводить задачи вручную. Работает по ключу API: оплата идёт по ставкам API, подписка ChatGPT для этого не используется.',
          en: 'An SDK is a set of ready-made code and instructions that a programmer plugs into a project to use someone else’s service from a program. The Codex SDK lets you start the agent from your own script or application instead of typing tasks by hand. It works with an API key: you pay API rates, and a ChatGPT subscription is not used for it.',
        },
        match: { ru: ['SDK'], en: ['SDKs?'] },
        exact: 'SDK',
        related: ['api', 'api-key', 'codex', 'cli', 'ide'],
        more: { post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать для работы с кодом', en: 'Codex vs ChatGPT: which to pick for working with code' } },
        faq: [
          { q: { ru: 'SDK — что это?', en: 'What is an SDK?' }, a: { ru: 'Набор готового кода и инструкций для подключения чужого сервиса к своей программе.', en: 'A set of ready-made code and instructions for connecting someone else’s service to your own program.' } },
          { q: { ru: 'Чем SDK отличается от API?', en: 'How is an SDK different from an API?' }, a: { ru: 'API — правила, по которым программа обращается к сервису. SDK — готовый код, который эти обращения делает за вас.', en: 'An API is the rules by which a program calls a service. An SDK is ready-made code that makes those calls for you.' } },
          { q: { ru: 'Нужен ли SDK, чтобы пользоваться Codex?', en: 'Do you need an SDK to use Codex?' }, a: { ru: 'Нет: Codex работает в приложении, терминале и расширении для IDE. SDK нужен, когда агента запускают из своей программы.', en: 'No: Codex works in the app, the terminal and the IDE extension. An SDK is for starting the agent from your own program.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Software_development_kit', label: { ru: 'Википедия (англ.): SDK', en: 'Wikipedia: Software development kit' } },
      },
      {
        slug: 'cli',
        name: { ru: 'CLI', en: 'CLI' },
        aka: { ru: 'интерфейс командной строки, Command-Line Interface', en: 'command-line interface' },
        def: {
          ru: 'CLI — программа, которой управляют текстовыми командами в терминале, без окон и кнопок. Claude Code и Codex имеют такую версию: вы запускаете её в папке проекта и пишете агенту задачи строкой текста. Сам терминал — это окно, где команды вводят, а CLI — программа, которая их принимает.',
          en: 'A CLI is a program controlled by text commands in a terminal, with no windows or buttons. Claude Code and Codex have such a version: you start it in the project folder and type tasks to the agent as lines of text. The terminal is the window where commands are entered, and the CLI is the program that receives them.',
        },
        match: { ru: ['CLI', 'интерфейс(?:а|у|ом|е)? командной строки'], en: ['CLIs?', 'command[- ]line interfaces?'] },
        exact: 'CLI',
        related: ['terminal', 'ide', 'sdk', 'codex', 'claude-code'],
        more: { post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать для работы с кодом', en: 'Codex vs ChatGPT: which to pick for working with code' } },
        faq: [
          { q: { ru: 'CLI — что это?', en: 'What is a CLI?' }, a: { ru: 'Программа, которой управляют текстовыми командами в терминале.', en: 'A program controlled by text commands in a terminal.' } },
          { q: { ru: 'Чем CLI отличается от терминала?', en: 'How is a CLI different from a terminal?' }, a: { ru: 'Терминал — окно, где вводят команды. CLI — программа, которая их принимает и выполняет.', en: 'The terminal is the window where commands are entered. The CLI is the program that receives and runs them.' } },
          { q: { ru: 'Что выбрать для Codex: CLI или расширение для IDE?', en: 'Codex: CLI or IDE extension?' }, a: { ru: 'Зависит от привычки: CLI работает в терминале, расширение показывает правки прямо в редакторе. Возможности агента те же.', en: 'It depends on habit: the CLI works in the terminal, the extension shows edits right in the editor. The agent’s abilities are the same.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Command-line_interface', label: { ru: 'Википедия (англ.): интерфейс командной строки', en: 'Wikipedia: Command-line interface' } },
      },
      {
        slug: 'chatgpt-work',
        name: { ru: 'ChatGPT Work', en: 'ChatGPT Work' },
        aka: { ru: 'режим Work в ChatGPT, крупные задачи до готового результата', en: 'Work mode in ChatGPT, large tasks to a finished result' },
        def: {
          ru: 'ChatGPT Work — режим ChatGPT для больших задач: он сам планирует шаги, собирает данные, ищет в интернете, запускает код и выдаёт готовый результат — документ, таблицу, презентацию или PDF. Включается переключателем Work в ChatGPT. Для работы с кодом в проекте у OpenAI есть отдельный агент Codex; ChatGPT Work и Codex входят в тарифы ChatGPT и делят общие лимиты.',
          en: 'ChatGPT Work is a ChatGPT mode for large tasks: it plans the steps itself, gathers data, searches the web, runs code and delivers a finished result such as a document, spreadsheet, presentation or PDF. It is turned on with the Work switch in ChatGPT. For coding in a project OpenAI has a separate agent, Codex; ChatGPT Work and Codex are included in ChatGPT plans and share usage limits.',
        },
        match: { ru: ['ChatGPT Work'], en: ['ChatGPT Work'] },
        related: ['chatgpt', 'codex', 'cloud-agent', 'openai'],
        more: { post: 'codex-or-chatgpt-what-to-choose', label: { ru: 'Codex или ChatGPT: что выбрать для работы с кодом', en: 'Codex vs ChatGPT: which to pick for working with code' } },
        faq: [
          { q: { ru: 'ChatGPT Work — что это?', en: 'What is ChatGPT Work?' }, a: { ru: 'Режим ChatGPT для больших задач: агент сам ведёт задачу до готового документа, таблицы или презентации.', en: 'A ChatGPT mode for large tasks: the agent carries a task through to a finished document, spreadsheet or presentation.' } },
          { q: { ru: 'Чем ChatGPT Work отличается от Codex?', en: 'How is ChatGPT Work different from Codex?' }, a: { ru: 'Work даёт готовый документ или отчёт, Codex правит код проекта и проверяет его тестами.', en: 'Work produces a finished document or report, while Codex edits a project’s code and checks it with tests.' } },
          { q: { ru: 'Где работает ChatGPT Work?', en: 'Where does ChatGPT Work run?' }, a: { ru: 'В вебе — в облачной среде OpenAI; в приложении для компьютера иногда можно выбрать облако или свой компьютер. Источник: learn.chatgpt.com/docs/use-chatgpt.', en: 'On the web, in OpenAI’s cloud environment; in the desktop app you can sometimes choose cloud or your own computer. Source: learn.chatgpt.com/docs/use-chatgpt.' } },
        ],
        source: { url: 'https://learn.chatgpt.com/docs/use-chatgpt', label: { ru: 'Документация OpenAI: использование ChatGPT', en: 'OpenAI docs: use ChatGPT' } },
        seo: {
          title: { ru: 'ChatGPT Work: что это и чем отличается от Codex', en: 'ChatGPT Work: what it is and how it differs from Codex' },
          description: { ru: 'ChatGPT Work — режим ChatGPT, который ведёт большую задачу до готового документа, таблицы или презентации. Чем он отличается от Codex и как делят лимиты.', en: 'ChatGPT Work is a ChatGPT mode that takes a large task to a finished document, spreadsheet or presentation. How it differs from Codex and how limits are shared.' },
        },
      },
      {
        slug: 'path-variable',
        name: { ru: 'PATH', en: 'PATH' },
        aka: { ru: 'переменная PATH, список папок с программами', en: 'PATH variable, list of program folders' },
        def: {
          ru: 'PATH — список папок, в которых терминал ищет программу по имени команды. Если папки с программой в списке нет, терминал отвечает «command not found». После установки Claude Code на macOS и Linux иногда нужно добавить в PATH папку ~/.local/bin и открыть новое окно терминала.',
          en: 'PATH is a list of folders in which the terminal looks for a program by the name of a command. If the program’s folder is not in the list, the terminal answers “command not found”. After installing Claude Code on macOS and Linux, you sometimes need to add the ~/.local/bin folder to PATH and open a new terminal window.',
        },
        match: { ru: ['PATH'], en: ['PATH'] },
        exact: 'PATH',
        related: ['terminal', 'package-manager', 'claude-code'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'PATH — что это?', en: 'What is PATH?' }, a: { ru: 'Список папок, где терминал ищет программы по имени команды.', en: 'A list of folders where the terminal looks for programs by command name.' } },
          { q: { ru: 'Почему после установки терминал не находит claude?', en: 'Why does the terminal not find claude after installation?' }, a: { ru: 'Чаще всего установка прошла, а терминал не знает о новой папке. Сначала откройте новое окно терминала; если сообщение остаётся, добавьте ~/.local/bin в PATH. Источник: code.claude.com/docs/en/troubleshoot-install.', en: 'Most often the installation worked but the terminal does not know about the new folder. First open a new terminal window; if the message stays, add ~/.local/bin to PATH. Source: code.claude.com/docs/en/troubleshoot-install.' } },
          { q: { ru: 'Что подтверждает команда claude --version?', en: 'What does the claude --version command confirm?' }, a: { ru: 'Только то, что программа найдена в PATH и запускается. Вход, сеть и права на файлы она не проверяет.', en: 'Only that the program is found in PATH and starts. It does not check sign-in, the network or file permissions.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/PATH_(variable)', label: { ru: 'Википедия (англ.): PATH', en: 'Wikipedia: PATH (variable)' } },
        sites: [{ url: 'https://code.claude.com/docs/en/troubleshoot-install', label: { ru: 'Документация Claude Code: ошибки установки', en: 'Claude Code docs: installation errors' } }],
      },
      {
        slug: 'package-manager',
        name: { ru: 'Менеджер пакетов', en: 'Package manager' },
        aka: { ru: 'Homebrew, WinGet, npm, apt', en: 'Homebrew, WinGet, npm, apt' },
        def: {
          ru: 'Менеджер пакетов — программа, которая ставит и обновляет другие программы по имени: Homebrew на macOS, WinGet на Windows, npm для программ на Node.js, apt, dnf и apk в разных видах Linux. Claude Code можно поставить и так, но у Homebrew, WinGet и npm обновлять его придётся вручную, а у apt, dnf и apk обновление идёт вместе с системой. Установщик с curl или irm обновляет программу сам, в фоне.',
          en: 'A package manager is a program that installs and updates other programs by name: Homebrew on macOS, WinGet on Windows, npm for Node.js programs, apt, dnf and apk on different kinds of Linux. Claude Code can be installed this way too, but with Homebrew, WinGet and npm you have to update it by hand, while with apt, dnf and apk the update comes with the system. The installer with curl or irm updates the program itself, in the background.',
        },
        match: { ru: ['менеджер\\p{L}* пакетов', 'пакетн\\p{L}* менеджер\\p{L}*', 'Homebrew', 'WinGet'], en: ['package managers?', 'Homebrew', 'WinGet'] },
        related: ['node-js', 'path-variable', 'terminal', 'claude-code'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'Менеджер пакетов — что это?', en: 'What is a package manager?' }, a: { ru: 'Программа, которая ставит и обновляет другие программы по имени, например Homebrew или WinGet.', en: 'A program that installs and updates other programs by name, for example Homebrew or WinGet.' } },
          { q: { ru: 'Что лучше для Claude Code: установщик или менеджер пакетов?', en: 'Which is better for Claude Code: the installer or a package manager?' }, a: { ru: 'Документация рекомендует установщик: он сам обновляет Claude Code в фоне. Менеджер пакетов тоже работает, но обновлять придётся вручную. Источник: code.claude.com/docs/en/setup.', en: 'The docs recommend the installer: it updates Claude Code itself in the background. A package manager works too, but you update by hand. Source: code.claude.com/docs/en/setup.' } },
          { q: { ru: 'Как обновить Claude Code, поставленный через Homebrew?', en: 'How do you update Claude Code installed through Homebrew?' }, a: { ru: 'Командой brew upgrade claude-code: сам он обновляться не будет. Обновлять нужно тем же менеджером, которым ставили.', en: 'With brew upgrade claude-code: it will not update itself. Update with the same manager you installed with.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Package_manager', label: { ru: 'Википедия (англ.): Package manager', en: 'Wikipedia: Package manager' } },
        sites: [
          { url: 'https://brew.sh/', label: { ru: 'Homebrew', en: 'Homebrew' } },
          { url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/', label: { ru: 'Microsoft: WinGet', en: 'Microsoft: WinGet' } },
        ],
      },
      {
        slug: 'proxy',
        name: { ru: 'Прокси', en: 'Proxy' },
        aka: { ru: 'прокси-сервер', en: 'proxy server' },
        def: {
          ru: 'Прокси — промежуточный сервер между вашим компьютером и интернетом: запросы идут через него, а он может пересылать, фильтровать или проверять трафик. В рабочих сетях через прокси часто ходит весь трафик. Если прокси или фильтр блокирует адрес установщика Claude Code, вместо скрипта приходит веб-страница или ошибка 403.',
          en: 'A proxy is an intermediate server between your computer and the internet: requests go through it, and it can forward, filter or inspect the traffic. In work networks, all traffic often goes through a proxy. If a proxy or filter blocks the address of the Claude Code installer, a web page or a 403 error arrives instead of the script.',
        },
        match: { ru: ['прокси(?:-сервер\\p{L}*)?'], en: ['prox(?:y|ies)'] },
        related: ['vpn', 'http-403', 'claude-code'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'Прокси — что это?', en: 'What is a proxy?' }, a: { ru: 'Промежуточный сервер, через который идут запросы вашего компьютера в интернет.', en: 'An intermediate server through which your computer’s requests to the internet go.' } },
          { q: { ru: 'Чем прокси отличается от VPN?', en: 'How does a proxy differ from a VPN?' }, a: { ru: 'Прокси пересылает запросы отдельной программы или сети и не обязан шифровать трафик. VPN отправляет через свой сервер весь трафик устройства в зашифрованном виде.', en: 'A proxy forwards requests of a single program or network and need not encrypt the traffic. A VPN sends all of the device’s traffic through its server in encrypted form.' } },
          { q: { ru: 'Что делать, если при установке Claude Code пришла ошибка 403?', en: 'What if a 403 error comes during the Claude Code installation?' }, a: { ru: 'Проверить сеть и прокси: по таблице ошибок документации причина в прокси или фильтре, либо страна вне списка поддерживаемых. Во втором случае смена сети не поможет. Источник: code.claude.com/docs/en/troubleshoot-install.', en: 'Check the network and proxy: per the docs’ error table the cause is a proxy or filter, or a country outside the supported list. In the second case changing the network will not help. Source: code.claude.com/docs/en/troubleshoot-install.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Proxy_server', label: { ru: 'Википедия (англ.): Proxy server', en: 'Wikipedia: Proxy server' } },
      },
      {
        slug: 'usage-limit',
        name: { ru: 'Лимит использования', en: 'Usage limit' },
        aka: { ru: 'лимит сессии, недельный лимит подписки', en: 'session limit, weekly plan limit' },
        def: {
          ru: 'Лимит использования — объём работы, после которого подписка просит подождать. У Pro и Max их два: пятичасовой лимит сессии и недельный лимит; у Ultra есть недельный лимит, а у проверенных аккаунтов Ultra пятичасового нет. Лимит общий для Claude в чате и для Claude Code: потраченное в чате уменьшает объём, оставшийся агенту.',
          en: 'A usage limit is the amount of work after which a plan asks you to wait. Pro and Max have two: a five-hour session limit and a weekly limit; Ultra has a weekly limit, and verified Ultra accounts have no five-hour limit. The limit is shared by Claude in chat and Claude Code: what is spent in chat reduces what is left for the agent.',
        },
        match: { ru: ['лимит\\p{L}* сессии', 'недельн\\p{L}* лимит\\p{L}*', 'пятичасов\\p{L}* лимит\\p{L}*'], en: ['session limits?', 'weekly limits?', 'five-hour (?:session )?limits?'] },
        related: ['claude-code', 'claude-console', 'api-key', 'token'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'Какие лимиты у подписок Pro и Max?', en: 'What limits do the Pro and Max plans have?' }, a: { ru: 'Два: пятичасовой лимит сессии и недельный лимит. Источник: support.claude.com, статья про Claude Code в тарифах Pro и Max.', en: 'Two: a five-hour session limit and a weekly limit. Source: support.claude.com, the article on Claude Code in the Pro and Max plans.' } },
          { q: { ru: 'Общий ли лимит у чата Claude и Claude Code?', en: 'Is the limit shared between Claude chat and Claude Code?' }, a: { ru: 'Да, объём общий: если потратить его в чате, агенту останется меньше.', en: 'Yes, the amount is shared: if you spend it in chat, less is left for the agent.' } },
          { q: { ru: 'Что делать, когда лимит исчерпан?', en: 'What to do when the limit is used up?' }, a: { ru: 'Дождаться нового окна, либо включить дополнительное использование за кредиты, либо купить кредиты API по стандартным ценам API.', en: 'Wait for the next window, or turn on extra usage for credits, or buy API credits at standard API prices.' } },
        ],
        source: { url: 'https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan', label: { ru: 'Справка Claude: Claude Code в тарифах Pro и Max', en: 'Claude Help Center: using Claude Code with Pro or Max' } },
        sites: [{ url: 'https://claude.com/pricing', label: { ru: 'Тарифы Claude', en: 'Claude pricing' } }],
      },
      {
        slug: 'claude-console',
        name: { ru: 'Claude Console', en: 'Claude Console' },
        aka: { ru: 'Console, аккаунт с оплатой по API', en: 'Console, an account billed by API use' },
        def: {
          ru: 'Claude Console — отдельный аккаунт Anthropic с оплатой по API: деньги вносят заранее кредитами, а списывают их за фактический объём использования. Через него входят в Claude Code, если подписки нет. Это отдельный счёт: подписка Pro, Max или Ultra оформлена на аккаунт claude.ai, а Console оплачивается по ставкам API.',
          en: 'Claude Console is a separate Anthropic account billed by API use: money is paid in advance as credits and spent by actual usage. You can sign in to Claude Code with it when you have no subscription. It is a separate account: a Pro, Max or Ultra subscription belongs to a claude.ai account, while Console is billed at API rates.',
        },
        match: { ru: ['Console'], en: ['Console'] },
        exact: 'Console',
        related: ['api-key', 'usage-limit', 'claude-code', 'anthropic'],
        more: { post: 'claude-code-install-and-price', label: { ru: 'Claude Code: установка и цена, тарифы и доступ из России', en: 'Claude Code: install and pricing, plans and availability by country' } },
        faq: [
          { q: { ru: 'Claude Console — что это?', en: 'What is Claude Console?' }, a: { ru: 'Отдельный аккаунт Anthropic с оплатой по API, с предоплаченными кредитами.', en: 'A separate Anthropic account billed by API use, with pre-paid credits.' } },
          { q: { ru: 'Можно ли войти в Claude Code через Console?', en: 'Can you sign in to Claude Code through Console?' }, a: { ru: 'Да: Console входит в список аккаунтов, с которыми Claude Code работает, рядом с подписками Pro, Max, Ultra, Team и Enterprise. Источник: code.claude.com/docs/en/quickstart.', en: 'Yes: Console is among the accounts Claude Code works with, next to the Pro, Max, Ultra, Team and Enterprise plans. Source: code.claude.com/docs/en/quickstart.' } },
          { q: { ru: 'Снимает ли Console региональное ограничение?', en: 'Does Console lift the regional limit?' }, a: { ru: 'Нет: список стран Anthropic действует независимо от тарифа и способа оплаты, в том числе на ключ API.', en: 'No: Anthropic’s country list applies regardless of plan and payment method, including the API key.' } },
        ],
        source: { url: 'https://code.claude.com/docs/en/quickstart', label: { ru: 'Документация Claude Code: быстрый старт', en: 'Claude Code docs: quickstart' } },
      },
    ],
  },
  {
    slug: 'languages',
    icon: 'code',
    name: { ru: 'Языки и платформы', en: 'Languages and platforms' },
    hint: { ru: 'JavaScript, его надстройки, среды запуска и каркасы для сайтов', en: 'JavaScript, its extensions, runtimes and web frameworks' },
    group: { id: 'dev', name: { ru: 'Разработка', en: 'Software development' } },
    terms: [
      {
        slug: 'javascript',
        name: { ru: 'JavaScript', en: 'JavaScript' },
        aka: { ru: 'язык сайтов и многих программ', en: 'the language of websites and many programs' },
        def: {
          ru: 'JavaScript — язык программирования, на котором работают страницы сайтов в браузере: кнопки, формы и всё, что откликается на действия. Им же пишут программы на сервере, например в среде Node.js. Тесты для такого кода запускают движки вроде Jest, Vitest и QUnit.',
          en: 'JavaScript is a programming language that makes web pages work in the browser: buttons, forms and everything that reacts to actions. It is also used for server programs, for example in Node.js. Tests for such code are run by engines such as Jest, Vitest and QUnit.',
        },
        match: { ru: ['JavaScript'], en: ['JavaScript'] },
        related: ['automated-test', 'node-js', 'jest', 'vitest', 'qunit'],
        faq: [
          { q: { ru: 'JavaScript — что это?', en: 'What is JavaScript?' }, a: { ru: 'Язык программирования, на котором работают страницы сайтов в браузере: кнопки, формы и всё, что откликается на действия.', en: 'The programming language that runs web pages in the browser: buttons, forms and everything that reacts to actions.' } },
          { q: { ru: 'Где ещё работает JavaScript?', en: 'Where else does JavaScript run?' }, a: { ru: 'На сервере, например в среде Node.js.', en: 'On the server, for example in Node.js.' } },
        ],
        source: { url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', label: { ru: 'MDN: JavaScript', en: 'MDN: JavaScript' } },
      },
      {
        slug: 'typescript',
        name: { ru: 'TypeScript', en: 'TypeScript' },
        aka: { ru: 'JavaScript с типами', en: 'JavaScript with types' },
        def: {
          ru: 'TypeScript — надстройка над JavaScript, в которой у значений указывают тип: число, строка и так далее. Благодаря этому ошибки вроде «вместо числа передали строку» находятся до запуска программы, а не у пользователя. Готовую программу переводят в обычный JavaScript.',
          en: 'TypeScript is an extension of JavaScript in which values are given a type: number, string and so on. Thanks to this, errors like “a string was passed instead of a number” are found before the program runs, not at the user’s. The finished program is turned into ordinary JavaScript.',
        },
        match: { ru: ['TypeScript'], en: ['TypeScript'] },
        related: ['javascript', 'babel', 'jest'],
        faq: [
          { q: { ru: 'TypeScript — что это?', en: 'What is TypeScript?' }, a: { ru: 'Надстройка над JavaScript, в которой у значений указывают тип: число, строка и так далее.', en: 'A layer over JavaScript where values have declared types: number, string and so on.' } },
          { q: { ru: 'Зачем TypeScript?', en: 'Why use TypeScript?' }, a: { ru: 'Ошибки вроде «вместо числа передали строку» находятся до запуска программы, а не у пользователя.', en: 'Mistakes like passing a string instead of a number are caught before the program runs, before a user sees them.' } },
        ],
        source: { url: 'https://www.typescriptlang.org/', label: { ru: 'typescriptlang.org — сайт TypeScript', en: 'typescriptlang.org, the TypeScript site' } },
      },
      {
        slug: 'babel',
        name: { ru: 'Babel', en: 'Babel' },
        aka: { ru: 'переводчик нового JavaScript', en: 'a translator of new JavaScript' },
        def: {
          ru: 'Babel — программа, которая переводит новый JavaScript в такой, который понимают более старые браузеры и среды. Можно писать современным языком, а запускать там, где его ещё не знают. Тесты в Jest работают и с проектами, которые собираются через Babel.',
          en: 'Babel is a program that turns new JavaScript into one that older browsers and environments understand. You can write in the modern language and run it where it is not yet known. Jest tests work with projects that are built through Babel too.',
        },
        match: { ru: ['Babel'], en: ['Babel'] },
        related: ['javascript', 'typescript', 'jest'],
        faq: [
          { q: { ru: 'Babel — что это?', en: 'What is Babel?' }, a: { ru: 'Программа, которая переводит новый JavaScript в такой, который понимают более старые браузеры и среды.', en: 'A program that translates new JavaScript into code older browsers and environments understand.' } },
          { q: { ru: 'Зачем Babel?', en: 'Why use Babel?' }, a: { ru: 'Чтобы писать современным языком и запускать код там, где его ещё не знают.', en: 'To write in the modern language and run the code where it is not yet supported.' } },
        ],
        source: { url: 'https://babeljs.io/', label: { ru: 'babeljs.io — сайт Babel', en: 'babeljs.io, the Babel site' } },
      },
      {
        slug: 'node-js',
        name: { ru: 'Node.js', en: 'Node.js' },
        aka: { ru: 'JavaScript вне браузера', en: 'JavaScript outside the browser' },
        def: {
          ru: 'Node.js — программа, которая запускает JavaScript вне браузера: на сервере, в командной строке и в скриптах. Без неё код на JavaScript работал бы только внутри страницы сайта. Благодаря Node.js на одном языке пишут и сайт, и серверную часть, и программы для разработчика. Тесты на Jest, Vitest и QUnit чаще всего тоже запускают в Node.js, а сборщик Vite сам работает на нём.',
          en: 'Node.js is a program that runs JavaScript outside the browser: on a server, on the command line and in scripts. Without it, JavaScript code would only work inside a web page. Thanks to Node.js one language is used for the site, the server side and developer programs. Tests with Jest, Vitest and QUnit are most often run in Node.js too, and the Vite bundler itself runs on it.',
        },
        match: { ru: ['Node\\.js'], en: ['Node\\.js'] },
        related: ['javascript', 'vite', 'jest', 'vitest', 'qunit'],
        faq: [
          { q: { ru: 'Node.js — что это?', en: 'What is Node.js?' }, a: { ru: 'Программа, которая запускает JavaScript вне браузера: на сервере, в командной строке и в скриптах.', en: 'A program that runs JavaScript outside the browser: on the server, on the command line and in scripts.' } },
          { q: { ru: 'Зачем нужен Node.js?', en: 'Why is Node.js needed?' }, a: { ru: 'Благодаря ему на одном языке пишут и сайт, и сервер.', en: 'It lets one language serve both the website and the server.' } },
        ],
        source: { url: 'https://nodejs.org/', label: { ru: 'nodejs.org — сайт Node.js', en: 'nodejs.org, the Node.js site' } },
      },
      {
        slug: 'vite',
        name: { ru: 'Vite', en: 'Vite' },
        aka: { ru: 'сборщик для сайтов', en: 'a bundler for web apps' },
        seo: {
          title: { ru: 'Vite: что это — быстрый сборщик и сервер для сайтов', en: 'What is Vite: a fast bundler and dev server for websites' },
          description: {
            ru: 'Vite собирает код сайта командой vite build и мгновенно показывает правки в браузере. Как с ним связан Vitest, который берёт его настройки для тестов.',
            en: 'Vite builds website code with vite build and shows edits in the browser instantly. How Vitest ties to it: tests reuse the same settings.',
          },
        },
        def: {
          ru: 'Vite — программа, которая собирает код сайта и в процессе работы мгновенно показывает правки в браузере. Его настройки описывают, как собирать проект. Vitest берёт эти же настройки для тестов, поэтому отдельная конфигурация для тестов не нужна.',
          en: 'Vite is a program that builds the code of a website and instantly shows edits in the browser while you work. Its settings describe how to build the project. Vitest reuses these same settings for tests, so no separate test configuration is needed.',
        },
        match: { ru: ['Vite'], en: ['Vite'] },
        related: ['vitest', 'javascript', 'node-js'],
        faq: [
          { q: { ru: 'Vite — что это?', en: 'What is Vite?' }, a: { ru: 'Программа, которая собирает код сайта и в процессе работы мгновенно показывает правки в браузере.', en: 'A program that builds a site’s code and shows edits in the browser instantly while you work.' } },
          { q: { ru: 'Как Vite связан с Vitest?', en: 'How is Vite related to Vitest?' }, a: { ru: 'Vitest берёт настройки Vite для тестов, поэтому отдельная настройка тестов не нужна.', en: 'Vitest reuses Vite’s settings for tests, so no separate test configuration is needed.' } },
        ],
        source: { url: 'https://vite.dev/', label: { ru: 'vite.dev — сайт Vite', en: 'vite.dev, the Vite site' } },
      },
      {
        slug: 'react-js',
        name: { ru: 'React', en: 'React' },
        aka: { ru: 'библиотека для сайтов, не путать с ReAct', en: 'a web library, not to be confused with ReAct' },
        def: {
          ru: 'React — библиотека на JavaScript для построения страниц сайтов: страница собирается из готовых блоков-компонентов, и при изменении данных обновляются только нужные блоки. Одна из самых распространённых наряду с Angular и Vue. К схеме работы агента ReAct отношения не имеет, у них только похожие названия.',
          en: 'React is a JavaScript library for building web pages: a page is assembled from ready-made blocks called components, and when data changes only the needed blocks are updated. One of the most widespread along with Angular and Vue. It has nothing to do with the ReAct agent scheme: only the names are similar.',
        },
        match: { ru: ['React'], en: ['React'] },
        exact: 'React',
        related: ['javascript', 'angular', 'vue', 'react'],
        faq: [
          { q: { ru: 'React — что это?', en: 'What is React?' }, a: { ru: 'Библиотека на JavaScript для построения страниц сайтов: страница собирается из блоков-компонентов.', en: 'A JavaScript library for building web pages: a page is assembled from component blocks.' } },
          { q: { ru: 'Чем React отличается от ReAct?', en: 'How is React different from ReAct?' }, a: { ru: 'React — библиотека для страниц сайтов, ReAct — схема работы ИИ-агента. Совпадает только написание.', en: 'React is a library for web pages, ReAct is an AI agent pattern. Only the spelling is similar.' } },
        ],
        source: { url: 'https://react.dev/', label: { ru: 'react.dev — сайт React', en: 'react.dev, the React site' } },
      },
      {
        slug: 'angular',
        name: { ru: 'Angular', en: 'Angular' },
        aka: { ru: 'каркас для сайтов', en: 'a web framework' },
        def: {
          ru: 'Angular — каркас для построения сайтов и веб-приложений на JavaScript и TypeScript: страница собирается из готовых блоков-компонентов. Один из самых распространённых наряду с React и Vue.',
          en: 'Angular is a framework for building websites and web apps in JavaScript and TypeScript: a page is assembled from ready-made blocks called components. One of the most widespread along with React and Vue.',
        },
        match: { ru: ['Angular'], en: ['Angular'] },
        related: ['javascript', 'typescript', 'react-js', 'vue'],
        faq: [
          { q: { ru: 'Angular — что это?', en: 'What is Angular?' }, a: { ru: 'Каркас для построения сайтов и веб-приложений на JavaScript и TypeScript: страница собирается из блоков-компонентов.', en: 'A framework for building websites and web apps in JavaScript and TypeScript: a page is assembled from component blocks.' } },
          { q: { ru: 'Чем Angular отличается от React и Vue?', en: 'How is Angular different from React and Vue?' }, a: { ru: 'Все три собирают страницу из компонентов и входят в число самых распространённых. Angular — полный каркас, React — библиотека.', en: 'All three build a page from components and are among the most widely used. Angular is a full framework, React is a library.' } },
        ],
        source: { url: 'https://angular.dev/', label: { ru: 'angular.dev — сайт Angular', en: 'angular.dev, the Angular site' } },
      },
      {
        slug: 'vue',
        name: { ru: 'Vue', en: 'Vue' },
        aka: { ru: 'каркас для сайтов', en: 'a web framework' },
        def: {
          ru: 'Vue — каркас для построения сайтов на JavaScript: страница собирается из блоков-компонентов, и его можно подключать к проекту постепенно. Один из самых распространённых наряду с Angular и React.',
          en: 'Vue is a framework for building websites in JavaScript: a page is assembled from blocks called components, and it can be adopted in a project gradually. One of the most widespread along with Angular and React.',
        },
        match: { ru: ['Vue(?:\\.js)?'], en: ['Vue(?:\\.js)?'] },
        related: ['javascript', 'react-js', 'angular', 'typescript'],
        faq: [
          { q: { ru: 'Vue — что это?', en: 'What is Vue?' }, a: { ru: 'Каркас для построения сайтов на JavaScript: страница собирается из блоков-компонентов.', en: 'A JavaScript framework for building websites: a page is assembled from component blocks.' } },
          { q: { ru: 'Чем Vue удобен?', en: 'What makes Vue convenient?' }, a: { ru: 'Его можно подключать к проекту постепенно.', en: 'It can be added to a project gradually.' } },
        ],
        source: { url: 'https://vuejs.org/', label: { ru: 'vuejs.org — сайт Vue', en: 'vuejs.org, the Vue site' } },
      },
      {
        slug: 'compiler',
        name: { ru: 'Компилятор', en: 'Compiler' },
        aka: { ru: 'сборка кода в программу', en: 'builds code into a program' },
        def: {
          ru: 'Компилятор — программа, которая переводит исходный код, написанный на одном языке программирования, в другой вид, чаще всего в машинный код. Если в коде есть ошибка, компилятор останавливает сборку и сообщает, где она. Поэтому у компилятора точный критерий успеха: собралось или нет, и ответ не зависит от настроения проверяющего.',
          en: 'A compiler is a program that translates source code written in one programming language into another form, most often machine code. If the code has an error, the compiler stops the build and says where it is. So a compiler has a precise success criterion: it built or it did not, and the answer does not depend on the checker’s mood.',
        },
        match: { ru: ['компилятор\\p{L}*'], en: ['compilers?'] },
        related: ['c-language', 'python', 'typescript', 'babel', 'automated-test', 'determinism'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Википедия: Compiler', en: 'Wikipedia: Compiler' }, text: { ru: '«In computing, a compiler is software that translates computer code written in one programming language»', en: '“In computing, a compiler is software that translates computer code written in one programming language”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое компилятор?', en: 'What is a compiler?' }, a: { ru: 'Программа, которая переводит исходный код с одного языка программирования в другой вид, чаще всего в машинный код.', en: 'A program that translates source code from one programming language into another form, most often machine code.' } },
          { q: { ru: 'Что делает компилятор с ошибкой в коде?', en: 'What does a compiler do with an error in the code?' }, a: { ru: 'Останавливает сборку и показывает, где ошибка.', en: 'It stops the build and shows where the error is.' } },
          { q: { ru: 'Чем компилятор отличается от интерпретатора?', en: 'How does a compiler differ from an interpreter?' }, a: { ru: 'Компилятор переводит весь код заранее, интерпретатор выполняет его по ходу чтения.', en: 'A compiler translates all the code beforehand, an interpreter executes it as it reads.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Compiler', label: { ru: 'Википедия: компилятор', en: 'Wikipedia: Compiler' } },
      },
      {
        slug: 'c-language',
        name: { ru: 'Язык C', en: 'C language' },
        aka: { ru: 'Си, язык программирования', en: 'C, programming language' },
        def: {
          ru: 'C (Си) — язык программирования общего назначения, который Деннис Ритчи создал в 1972 году. Код на C переводит в машинный компилятор, а сам язык близок к железу, поэтому на нём пишут операционные системы, драйверы и базы данных. Многие более поздние языки заимствовали его синтаксис.',
          en: 'C is a general-purpose programming language created by Dennis Ritchie in 1972. C code is translated into machine code by a compiler, and the language is close to the hardware, so operating systems, drivers and databases are written in it. Many later languages borrowed its syntax.',
        },
        match: { ru: ['язык\\p{L}* Си', 'язык\\p{L}* C(?![\\p{L}+#\\d])', 'на C(?![\\p{L}+#\\d])'], en: ['C language', 'C programming language'] },
        related: ['compiler', 'python', 'javascript', 'typescript'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Википедия: C', en: 'Wikipedia: C' }, text: { ru: '«C is a general-purpose programming language created in 1972 by Dennis Ritchie.»', en: '“C is a general-purpose programming language created in 1972 by Dennis Ritchie.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое язык C?', en: 'What is the C language?' }, a: { ru: 'Язык программирования общего назначения, созданный Деннисом Ритчи в 1972 году.', en: 'A general-purpose programming language created by Dennis Ritchie in 1972.' } },
          { q: { ru: 'Зачем компилятору язык C?', en: 'Why does a compiler relate to C?' }, a: { ru: 'Код на C нужно перевести в машинный компилятором: без него программа не запустится.', en: 'C code must be translated into machine code by a compiler: without one the program cannot run.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/C_(programming_language)', label: { ru: 'Википедия: язык C', en: 'Wikipedia: C (programming language)' } },
      },
      {
        slug: 'python',
        name: { ru: 'Python', en: 'Python' },
        aka: { ru: 'язык программирования', en: 'programming language' },
        def: {
          ru: 'Python — язык программирования общего назначения с простым синтаксисом, один из самых распространённых для данных, автоматизации и серверной части. В его стандартную библиотеку входит много готовых модулей, в том числе unittest для тестов и unittest.mock для моков.',
          en: 'Python is a general-purpose programming language with a simple syntax, one of the most widespread for data, automation and server code. Its standard library includes many ready-made modules, among them unittest for tests and unittest.mock for mocks.',
        },
        exact: 'Python',
        match: { ru: ['Python'], en: ['Python'] },
        related: ['unit-test', 'mock', 'javascript', 'sql'],
        faq: [
          { q: { ru: 'Python — что это?', en: 'What is Python?' }, a: { ru: 'Язык программирования общего назначения с простым синтаксисом.', en: 'A general-purpose programming language with a simple syntax.' } },
          { q: { ru: 'Какие средства для тестов есть в Python?', en: 'What testing tools does Python have?' }, a: { ru: 'В стандартной библиотеке есть модуль unittest для тестов и unittest.mock для моков, а ещё популярна сторонняя библиотека pytest.', en: 'The standard library has the unittest module for tests and unittest.mock for mocks, and the third-party pytest library is also popular.' } },
        ],
        source: { url: 'https://www.python.org/', label: { ru: 'Официальный сайт Python', en: 'Python official site' } },
      },
      {
        slug: 'sql',
        name: { ru: 'SQL', en: 'SQL' },
        def: {
          ru: 'SQL — декларативный язык запросов к реляционным базам данных. Запрос говорит, какие данные нужны: «брони комнаты 5 на завтра», а как их достать — по индексу или перебором — выбирает сама база. Ограничения CHECK, UNIQUE и EXCLUDE задают правила, которые база держит при каждой записи, поэтому они проверяются по тексту схемы.',
          en: 'SQL is a declarative language for querying relational databases. A query says which data is needed, “room 5 bookings for tomorrow”, and the database itself decides how to fetch it, by index or by scanning. CHECK, UNIQUE and EXCLUDE constraints set rules the database enforces on every write, so they can be checked from the schema text.',
        },
        match: { ru: ['SQL'], en: ['SQL'] },
        related: ['declarative', 'invariant'],
        faq: [
          { q: { ru: 'SQL — что это?', en: 'What is SQL?' }, a: { ru: 'Декларативный язык запросов к реляционным базам данных: запрос говорит, какие данные нужны, а как их достать, выбирает база.', en: 'A declarative query language for relational databases: a query says which data is needed, and the database chooses how to get it.' } },
          { q: { ru: 'Как SQL помогает проверять правила?', en: 'How does SQL help enforce rules?' }, a: { ru: 'Ограничения CHECK, UNIQUE и EXCLUDE записывают правила о данных прямо в базе, и база не даст их нарушить.', en: 'CHECK, UNIQUE and EXCLUDE constraints write data rules directly into the database, and the database will not let them be broken.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/SQL', label: { ru: 'Википедия: SQL', en: 'Wikipedia: SQL' } },
      },
      {
        slug: 'prolog',
        name: { ru: 'Prolog', en: 'Prolog' },
        aka: { ru: 'язык логического программирования', en: 'a logic programming language' },
        def: {
          ru: 'Prolog — язык, в котором программа — это факты и правила вывода, а движок сам ищет ответ на вопрос. Факты: «бронь б1 — комната 2, с 10 до 11». Правило: «две брони пересекаются, если комната одна и время накладывается». Вопрос: «с какими бронями пересекается б1?». Создан в 1972 году во Франции. На Prolog можно написать любую программу, в том числе ту, что никогда не закончится, поэтому на него действует теорема Райса.',
          en: 'Prolog is a language in which a program is facts and inference rules, and an engine finds the answer to a question by itself. Facts: “booking b1 is room 2, from 10 to 11”. A rule: “two bookings overlap if the room is the same and the times overlap”. A question: “which bookings overlap b1?”. Created in 1972 in France. Any program can be written in Prolog, including one that never finishes, so Rice’s theorem applies to it.',
        },
        match: { ru: ['Prolog'], en: ['Prolog'] },
        related: ['datalog', 'declarative', 'rice-theorem'],
        faq: [
          { q: { ru: 'Prolog — что это за язык?', en: 'What is the Prolog language?' }, a: { ru: 'Язык, в котором программа — это факты и правила вывода, а движок сам ищет ответ на вопрос.', en: 'A language where a program is facts and inference rules, and an engine finds the answer to a question itself.' } },
          { q: { ru: 'Чем Prolog отличается от Datalog?', en: 'How is Prolog different from Datalog?' }, a: { ru: 'Datalog — урезанный Prolog без возможностей, из-за которых программа может работать вечно, поэтому любой его запрос к конечным данным заканчивается.', en: 'Datalog is a trimmed Prolog without the features that let a program run forever, so any of its queries over finite data finishes.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Prolog', label: { ru: 'Википедия: Prolog', en: 'Wikipedia: Prolog' } },
      },
      {
        slug: 'datalog',
        name: { ru: 'Datalog', en: 'Datalog' },
        aka: { ru: 'узкий Prolog для баз данных', en: 'a narrow Prolog for databases' },
        def: {
          ru: 'Datalog — урезанный Prolog для запросов к данным: те же факты и правила вывода, но без возможностей, из-за которых программа может работать вечно. Поэтому любой запрос на Datalog к конечным данным гарантированно заканчивается и даёт точный ответ. Это пример узкого языка: им нельзя написать любую программу, зато про его программы можно отвечать точно. Datalog-подобные языки используют в анализе кода и в правилах доступа.',
          en: 'Datalog is a cut-down Prolog for querying data: the same facts and inference rules, but without the features that let a program run forever. So any Datalog query over finite data is guaranteed to finish and give an exact answer. It is an example of a narrow language: you can’t write any program in it, but you can answer exactly about its programs. Datalog-like languages are used in code analysis and access rules.',
        },
        match: { ru: ['Datalog'], en: ['Datalog'] },
        related: ['prolog', 'declarative', 'rice-theorem'],
        faq: [
          { q: { ru: 'Datalog — что это?', en: 'What is Datalog?' }, a: { ru: 'Урезанный Prolog для запросов к данным: те же факты и правила вывода.', en: 'A trimmed Prolog for querying data: the same facts and inference rules.' } },
          { q: { ru: 'Почему запрос на Datalog всегда заканчивается?', en: 'Why does a Datalog query always finish?' }, a: { ru: 'Из языка убраны возможности, из-за которых программа может работать вечно.', en: 'The language drops the features that would let a program run forever.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Datalog', label: { ru: 'Википедия: Datalog', en: 'Wikipedia: Datalog' } },
      },
    ],
  },
  {
    slug: 'systems',
    icon: 'links',
    name: { ru: 'Системы и сервисы', en: 'Systems and services' },
    hint: { ru: 'К чему подключают агента', en: 'What an agent is connected to' },
    group: { id: 'dev', name: { ru: 'Разработка', en: 'Software development' } },
    terms: [
      {
        slug: 'jira',
        name: { ru: 'Jira', en: 'Jira' },
        def: {
          ru: 'Jira — система учёта задач и ошибок от Atlassian. Агент через MCP читает задачи вместе с комментариями и историей изменений, а писать может в пределах прав вашего входа; Claude Code перед записью спрашивает разрешение, пока вы его не дали заранее.',
          en: 'Jira is a task and bug tracker from Atlassian. Through MCP an agent reads tasks with their comments and change history, and may write within the rights of your sign-in; Claude Code asks before writing unless you allowed it in advance.',
        },
        match: { ru: ['Jira'], en: ['Jira'] },
        related: ['atlassian', 'mcp', 'mcp-server', 'ai-agent'],
        faq: [
          { q: { ru: 'Как ИИ-агент работает с Jira?', en: 'How does an AI agent work with Jira?' }, a: { ru: 'Через MCP читает задачи вместе с комментариями и историей изменений.', en: 'Over MCP it reads tickets together with comments and change history.' } },
          { q: { ru: 'Может ли агент менять задачи в Jira?', en: 'Can the agent change Jira tickets?' }, a: { ru: 'Да, в пределах прав входа или токена, под которым он работает. Claude Code спрашивает разрешение перед каждым действием, пока его не разрешили заранее.', en: 'Yes, within the rights of the sign-in or token it uses. Claude Code asks before acting unless you allowed it in advance.' } },
        ],
        source: { url: 'https://www.atlassian.com/software/jira', label: { ru: 'Официальная страница Jira', en: 'Jira official page' } },
        more: { post: 'jira-ai-agent-boundaries', label: { ru: 'Jira и ИИ-агент: плюсы, минусы и где провести границу', en: 'Jira and an AI agent: pros, cons and where to draw the line' } },
      },
      {
        slug: 'sentry',
        name: { ru: 'Sentry', en: 'Sentry' },
        def: {
          ru: 'Sentry — сервис мониторинга ошибок: собирает исключения из приложения вместе с контекстом. Каждая ошибка помечена версией приложения, в которой она случилась, поэтому агент через MCP видит, с какого выката она началась, и ищет причину в изменениях именно этой версии.',
          en: 'Sentry is an error-monitoring service that collects exceptions from the app with context. Every error is tagged with the app version it happened in, so through MCP the agent sees which deploy it started with and looks for the cause in that version changes.',
        },
        match: { ru: ['Sentry'], en: ['Sentry'] },
        related: ['mcp', 'grafana', 'oauth'],
        faq: [
          { q: { ru: 'Sentry — что это?', en: 'What is Sentry?' }, a: { ru: 'Сервис мониторинга ошибок: собирает исключения из приложения вместе с контекстом.', en: 'An error monitoring service: it collects exceptions from the app together with their context.' } },
          { q: { ru: 'Что агент находит в Sentry?', en: 'What does an agent find in Sentry?' }, a: { ru: 'Ошибки помечены версией приложения, поэтому агент видит, с какой выкладки ошибка началась, и ищет причину в этих изменениях.', en: 'Errors are tagged with the app version, so the agent sees which release the error started with and looks for the cause in those changes.' } },
        ],
        source: { url: 'https://sentry.io/welcome/', label: { ru: 'Официальный сайт Sentry', en: 'Sentry official site' } },
      },
      {
        slug: 'grafana',
        name: { ru: 'Grafana', en: 'Grafana' },
        seo: {
          title: { ru: 'Grafana: что это — дашборды для метрик и логов, MCP', en: 'What is Grafana: dashboards for metrics and logs, and MCP' },
          description: {
            ru: 'Grafana — система графиков и дашбордов для метрик и логов. Агент читает их через MCP; флаг --disable-write оставляет ему только чтение.',
            en: 'Grafana is a charts and dashboards system for metrics and logs. An agent reads them via MCP; the --disable-write flag keeps it read-only.',
          },
        },
        def: {
          ru: 'Grafana — система графиков и дашбордов для метрик и логов. Агент через MCP читает метрики и логи и собирает картину инцидента. Чтобы он ничего не поменял сам, MCP-сервер Grafana запускают с флагом `--disable-write`: тогда агенту доступно только чтение, а создавать и править дашборды, алерты и инциденты он не может.',
          en: 'Grafana is a charts and dashboards system for metrics and logs. Through MCP the agent reads metrics and logs and builds the incident picture. To keep it from changing anything, the Grafana MCP server is started with the `--disable-write` flag: the agent can then only read and cannot create or edit dashboards, alerts or incidents.',
        },
        match: { ru: ['Grafana'], en: ['Grafana'] },
        related: ['mcp', 'sentry', 'mcp-server'],
        faq: [
          { q: { ru: 'Grafana — что это?', en: 'What is Grafana?' }, a: { ru: 'Система графиков и дашбордов для метрик и логов.', en: 'A charts and dashboards system for metrics and logs.' } },
          { q: { ru: 'Как подключить Grafana к агенту только на чтение?', en: 'How do I connect Grafana to an agent read-only?' }, a: { ru: 'Запустить MCP-сервер Grafana с флагом --disable-write: агент читает метрики и логи, но не меняет дашборды, алерты и инциденты.', en: 'Run the Grafana MCP server with the --disable-write flag: the agent reads metrics and logs but cannot change dashboards, alerts or incidents.' } },
        ],
        source: { url: 'https://grafana.com/', label: { ru: 'Официальный сайт Grafana', en: 'Grafana official site' } },
      },
      {
        slug: 'gitlab',
        name: { ru: 'GitLab', en: 'GitLab' },
        def: {
          ru: 'GitLab — платформа для хранения кода и запросов на слияние. Через MCP агент видит код всех проектов сразу и не клонирует их к себе: ищет по проектам, читает файлы, запросы на слияние и ревью из первых рук, а не в пересказе.',
          en: 'GitLab is a platform for code and merge requests. Through MCP the agent sees the code of every project at once without cloning them: it searches across projects and reads files, merge requests and reviews first-hand instead of a retelling.',
        },
        match: { ru: ['GitLab'], en: ['GitLab'] },
        related: ['mcp', 'jira'],
        faq: [
          { q: { ru: 'Что даёт агенту GitLab через MCP?', en: 'What does GitLab over MCP give an agent?' }, a: { ru: 'Агент видит код всех проектов сразу и не клонирует их: ищет по проектам, читает файлы, запросы на слияние и ревью.', en: 'The agent sees the code of all projects at once without cloning them: it searches projects and reads files, merge requests and reviews.' } },
          { q: { ru: 'GitLab — что это?', en: 'What is GitLab?' }, a: { ru: 'Платформа для хранения кода и запросов на слияние.', en: 'A platform for hosting code and merge requests.' } },
        ],
        source: { url: 'https://about.gitlab.com/', label: { ru: 'Официальный сайт GitLab', en: 'GitLab official site' } },
      },
      {
        slug: 'confluence',
        name: { ru: 'Confluence', en: 'Confluence' },
        def: {
          ru: 'Confluence — вики-система Atlassian: база знаний команды. Через MCP агент берёт оттуда статьи и прошлые решения.',
          en: 'Confluence is an Atlassian wiki: the team’s knowledge base. Through MCP an agent pulls articles and past decisions from it.',
        },
        match: { ru: ['Confluence'], en: ['Confluence'] },
        related: ['atlassian', 'mcp', 'jira'],
        faq: [
          { q: { ru: 'Confluence — что это?', en: 'What is Confluence?' }, a: { ru: 'Вики-система Atlassian: база знаний команды.', en: 'Atlassian’s wiki: a team knowledge base.' } },
          { q: { ru: 'Зачем агенту Confluence?', en: 'Why does an agent need Confluence?' }, a: { ru: 'Через MCP агент берёт оттуда статьи и прошлые решения команды.', en: 'Over MCP the agent pulls articles and the team’s past decisions from it.' } },
        ],
        source: { url: 'https://www.atlassian.com/software/confluence', label: { ru: 'Официальная страница Confluence', en: 'Confluence official page' } },
      },
    ],
  },
  {
    slug: 'specs',
    icon: 'specs',
    name: { ru: 'Спеки и требования', en: 'Specs and requirements' },
    hint: { ru: 'Как описывать, что должен делать код, и работать по этому описанию', en: 'How to describe what the code must do and work from that description' },
    group: { id: 'dev', name: { ru: 'Разработка', en: 'Software development' } },
    terms: [
      {
        slug: 'harness-engineering',
        name: { ru: 'Harness engineering', en: 'Harness engineering' },
        aka: { ru: 'харнесс-инжиниринг', en: 'harness engineering' },
        def: {
          ru: 'Harness engineering — общая дисциплина: настраивать харнесс — что агент знает о проекте, какими инструментами владеет, что ему разрешено и как проверяется результат. Охватывает всё окружение сразу, без заданного порядка действий.',
          en: 'Harness engineering is the general discipline of tuning a harness: what the agent knows about the project, which tools it has, what it may do and how the result is checked. It covers the whole environment, with no fixed order of steps.',
        },
        match: { ru: ['harness engineering', 'харнесс-инжиниринг\\p{L}*'], en: ['harness engineering'] },
        related: ['harness', 'hdd'],
        faq: [
          { q: { ru: 'Harness engineering — что это?', en: 'What is harness engineering?' }, a: { ru: 'Дисциплина настройки харнесса: что агент знает о проекте, какими инструментами владеет, что ему разрешено и как проверяется результат.', en: 'The discipline of setting up a harness: what the agent knows about the project, which tools it has, what it may do and how its result is checked.' } },
          { q: { ru: 'Чем harness engineering отличается от HDD?', en: 'How is harness engineering different from HDD?' }, a: { ru: 'Harness engineering охватывает всё окружение без заданного порядка. HDD — один метод внутри неё: каждая ошибка агента становится правилом среды.', en: 'Harness engineering covers the whole environment with no set order. HDD is one method inside it: every agent mistake becomes a rule of the environment.' } },
        ],
        source: { url: 'https://martinfowler.com/articles/harness-engineering.html', label: { ru: 'Бригитта Бёклер, martinfowler.com: harness engineering', en: 'Birgitta Böckeler, martinfowler.com: Harness engineering' } },
      },
      {
        slug: 'hdd',
        name: { ru: 'HDD', en: 'HDD' },
        aka: { ru: 'Harness-Driven Development', en: 'Harness-Driven Development' },
        def: {
          ru: 'HDD — один конкретный метод внутри harness engineering: каждая ошибка агента превращается в правило его среды — инструкцию, проверку или ограничение. Так среда растёт от реальных ошибок, а ошибка не повторяется в следующих запусках.',
          en: 'HDD — one specific method within harness engineering: every agent mistake becomes a rule of its environment — an instruction, a check or a limit. The environment grows from real mistakes and the mistake does not return in later runs.',
        },
        match: { ru: ['HDD', 'Harness-Driven Development'], en: ['HDD', 'Harness-Driven Development'] },
        related: ['harness', 'harness-engineering', 'claude-md'],
        faq: [
          { q: { ru: 'HDD — что это?', en: 'What is HDD?' }, a: { ru: 'Метод внутри harness engineering: каждая ошибка агента превращается в правило его среды — инструкцию, проверку или ограничение.', en: 'A method within harness engineering: every agent mistake turns into a rule of its environment — an instruction, a check or a limit.' } },
          { q: { ru: 'Что даёт HDD?', en: 'What does HDD give you?' }, a: { ru: 'Среда растёт от реальных ошибок, и ошибка не повторяется в следующих запусках.', en: 'The environment grows from real mistakes, and a mistake does not repeat in later runs.' } },
        ],
      },
      {
        slug: 'spec-driven-development',
        name: { ru: 'Spec-Driven Development', en: 'Spec-Driven Development' },
        aka: { ru: 'SDD', en: 'SDD' },
        def: {
          ru: 'Spec-Driven Development (разработка по спецификациям) — подход, где сначала пишется спецификация — что система должна делать, — а код пишет и сверяет с ней агент. Спека становится главным документом, а код — её следствием.',
          en: 'Spec-Driven Development (SDD) is an approach where a specification — what the system must do — is written first, and an agent writes the code and checks it against the spec. The spec becomes the main document and the code its consequence.',
        },
        match: { ru: ['Spec-Driven Development', 'spec-driven development', 'SDD'], en: ['Spec-Driven Development', 'spec-driven development', 'SDD'] },
        related: ['openspec', 'spec-kit', 'reconcile-loop', 'kiro', 'agile'],
        faq: [
          { q: { ru: 'Spec-Driven Development — что это?', en: 'What is spec-driven development?' }, a: { ru: 'Подход, где сначала пишется спецификация — что система должна делать, — а код по ней пишет и сверяет агент.', en: 'An approach where the specification of what the system must do comes first, and an agent writes and checks the code against it.' } },
          { q: { ru: 'Какие программы есть для Spec-Driven Development?', en: 'Which frameworks support spec-driven development?' }, a: { ru: 'Например, OpenSpec от Fission AI и Spec Kit от GitHub.', en: 'For example, OpenSpec by Fission AI and Spec Kit by GitHub.' } },
          { q: { ru: 'Чем Spec-Driven Development отличается от TDD?', en: 'How is spec-driven development different from TDD?' }, a: { ru: 'В TDD сначала пишут падающий тест на одну функцию, затем код под него. В SDD сначала пишут спеку на всё изменение — требования и сценарии «когда — тогда», а тесты и код агент выводит из неё.', en: 'In TDD you first write a failing test for one function, then the code for it. In SDD you first write a spec for the whole change — requirements and when–then scenarios — and the agent derives the tests and code from it.' } },
          { q: { ru: 'Чем спека отличается от AGENTS.md?', en: 'How is a spec different from AGENTS.md?' }, a: { ru: 'Спека описывает одно изменение и нужна, пока оно не закрыто. AGENTS.md держит правила на весь проект и попадает в каждую сессию агента.', en: 'A spec describes one change and lives until it is closed. AGENTS.md holds rules for the whole project and enters every agent session.' } },
        ],
        source: { url: 'https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/', label: { ru: 'Блог GitHub: разработка от спецификаций', en: 'GitHub Blog: Spec-driven development' } },
        seo: {
          title: { ru: 'Spec-Driven Development (SDD): что это и как работает', en: 'What is spec-driven development (SDD) and how it works' },
          description: {
            ru: 'Spec-driven development — разработка по спецификациям: сначала спека с требованиями, потом код от ИИ-агента. Шаги, OpenSpec, Spec Kit, Kiro.',
            en: 'Spec-driven development: a spec with requirements comes first, then an AI agent codes against it. Steps, OpenSpec, Spec Kit and Kiro.',
          },
        },
        more: { post: 'openspec', label: { ru: 'OpenSpec: разработка по спецификациям на практике', en: 'OpenSpec: spec-driven development in practice' } },
        also: [
          { post: 'specs-by-aggregates', label: { ru: 'Спеки по агрегатам: как не плодить спеки', en: 'Specs by aggregate: keeping specs from multiplying' } },
          { post: 'spec-reconcile-loop', label: { ru: 'Петля сверки: спека и код в согласии', en: 'A reconcile loop: keeping spec and code in sync' } },
          { post: 'specs-rules-skills', label: { ru: 'Чем спека отличается от AGENTS.md', en: 'How a spec differs from AGENTS.md' } },
        ],
        compare: {
          title: { ru: 'Reconcile loop: Kubernetes и агент', en: 'Reconcile loop: Kubernetes and the agent' },
          head: { ru: ['Kubernetes', 'Spec-Driven Development'], en: ['Kubernetes', 'Spec-Driven Development'] },
          rows: [
            { ru: ['Желаемое', 'манифесты, Helm-чарт', 'спека'], en: ['Desired', 'manifests, a Helm chart', 'the spec'] },
            { ru: ['Фактическое', 'сервисы в кластере', 'код в репозитории'], en: ['Actual', 'services in the cluster', 'code in the repository'] },
            { ru: ['Кто сверяет', 'контроллер', 'агент'], en: ['Who compares', 'a controller', 'the agent'] },
            { ru: ['Что делает при расхождении', 'поднимает или убирает поды', 'правит код, пока тесты и спека не сойдутся'], en: ['What it does on a mismatch', 'starts or removes pods', 'edits code until tests and spec agree'] },
            { ru: ['Как менять систему', 'правят манифест, не кластер', 'правят спеку, не код'], en: ['How to change the system', 'edit the manifest, not the cluster', 'edit the spec, not the code'] },
          ],
        },
      },
      {
        slug: 'openspec',
        name: { ru: 'OpenSpec', en: 'OpenSpec' },
        def: {
          ru: 'OpenSpec — бесплатная открытая программа от Fission AI для разработки по спецификациям (Spec-Driven Development): агент сначала пишет план изменения в файлы, вы его проверяете, потом агент пишет код. Действующие спеки лежат в `openspec/specs`, а каждое изменение — отдельная папка в `openspec/changes`: `proposal.md` (зачем и что), дельта к спекам, `design.md` и `tasks.md`. Агент идёт по скиллам `/openspec-propose` → `/openspec-apply-change` → `/openspec-archive-change` (до версии 2.0 — команды `/opsx:propose`, `/opsx:apply`, `/opsx:archive`); при архивации дельта вливается в спеки. Среди трёх способов работать по спецификациям (OpenSpec, Spec Kit, Kiro) OpenSpec самый лёгкий: без жёстких фаз, с готовым кодом и 30+ агентами; Spec Kit ведёт по фазам, Kiro — среда AWS со своим агентом (таблица сравнения ниже). Установка, команды и пример изменения — подробный разбор в статье.',
          en: 'OpenSpec is a free, open-source framework by Fission AI for Spec-Driven Development: the agent first writes a change plan into files, you review it, then the agent writes code. Live specs sit in `openspec/specs`, and every change is its own folder in `openspec/changes`: `proposal.md` (why and what), a spec delta, `design.md` and `tasks.md`. The agent follows the skills `/openspec-propose` → `/openspec-apply-change` → `/openspec-archive-change` (before 2.0: `/opsx:propose`, `/opsx:apply`, `/opsx:archive`); archiving merges the delta into the specs. Among the three ways to work from specifications (OpenSpec, Spec Kit, Kiro), OpenSpec is the lightest: no rigid phases, fits existing code and works with 30+ agents; Spec Kit walks through phases, Kiro is an AWS environment with its own agent (comparison table below). Setup, commands and a change example are covered in detail in the article.',
        },
        match: { ru: ['OpenSpec'], en: ['OpenSpec'] },
        related: ['spec-driven-development', 'spec-kit', 'kiro'],
        faq: [
          { q: { ru: 'OpenSpec — это что?', en: 'What is OpenSpec?' }, a: { ru: 'Бесплатная открытая программа от Fission AI для разработки по спецификациям: агент сначала пишет план изменения в файлы, вы его проверяете, потом агент пишет код.', en: 'A free open-source framework by Fission AI for spec-driven development: the agent first writes a change plan into files, you review it, then the agent writes code.' } },
          { q: { ru: 'Какие команды у OpenSpec?', en: 'What are the OpenSpec commands?' }, a: { ru: 'Основные три: /openspec-propose создаёт план изменения, /openspec-apply-change пишет код по задачам, /openspec-archive-change вливает требования в общие спеки. Подумать вслух перед ними — /openspec-explore. В Codex те же скиллы вызывают через $, например $openspec-propose; в версиях 1.x они назывались /opsx:propose, /opsx:apply и /opsx:archive.', en: 'The main three: /openspec-propose creates a change plan, /openspec-apply-change writes code by the tasks, /openspec-archive-change merges the requirements into the shared specs. Think out loud first with /openspec-explore. Codex calls the same skills with $, e.g. $openspec-propose; in 1.x they were /opsx:propose, /opsx:apply and /opsx:archive.' } },
          { q: { ru: 'Как установить OpenSpec?', en: 'How do you install OpenSpec?' }, a: { ru: 'Скриптом `curl -fsSL https://openspec.dev/cli/install.sh | sh` на macOS и Linux, `irm https://openspec.dev/cli/install.ps1 | iex` в PowerShell на Windows, либо `npm install -g @fission-ai/openspec@latest` (нужен Node.js 22.12 или новее) или `brew install openspec`. Затем в папке проекта — `openspec init`. Программа бесплатная, лицензия MIT.', en: 'With the script `curl -fsSL https://openspec.dev/cli/install.sh | sh` on macOS and Linux, `irm https://openspec.dev/cli/install.ps1 | iex` in PowerShell on Windows, or with `npm install -g @fission-ai/openspec@latest` (needs Node.js 22.12 or newer) or `brew install openspec`. Then run `openspec init` in the project folder. It is free, under the MIT license.' } },
          { q: { ru: 'Чем OpenSpec отличается от Spec Kit?', en: 'How is OpenSpec different from Spec Kit?' }, a: { ru: 'OpenSpec легче: шаги можно повторять в любом порядке, и он рассчитан на уже работающий код. Spec Kit от GitHub ведёт по жёстким фазам.', en: 'OpenSpec is lighter: steps can repeat in any order, and it is built for code that already runs. GitHub’s Spec Kit walks through fixed phases.' } },
        ],
        source: { url: 'https://github.com/Fission-AI/OpenSpec', label: { ru: 'Репозиторий OpenSpec на GitHub', en: 'OpenSpec GitHub repo' } },
        seo: {
          title: { ru: 'OpenSpec: что это и чем отличается от Spec Kit и Kiro', en: 'OpenSpec: what it is and how it differs from Spec Kit' },
          description: {
            ru: 'OpenSpec — бесплатная открытая программа Fission AI: агент пишет план, вы проверяете, потом он пишет код. Сравнение со Spec Kit и Kiro.',
            en: 'OpenSpec is a free open-source framework by Fission AI: the agent writes a plan, you review it, then it codes. Compared with Spec Kit and Kiro.',
          },
        },
        more: { post: 'openspec', label: { ru: 'OpenSpec: установка, команды и пример изменения', en: 'OpenSpec: setup, commands and a change example' } },
        compare: {
          title: { ru: 'OpenSpec, Spec Kit и Kiro', en: 'OpenSpec, Spec Kit and Kiro' },
          head: { ru: ['OpenSpec', 'Spec Kit', 'Kiro'], en: ['OpenSpec', 'Spec Kit', 'Kiro'] },
          headSlugs: ['openspec', 'spec-kit'],
          rows: [
            { ru: ['Что это', 'открытая программа от Fission AI для вашего агента', 'открытая программа от GitHub для вашего агента', 'среда разработки от AWS со своим агентом'], en: ['What it is', 'an open-source framework by Fission AI for your agent', 'an open-source toolkit by GitHub for your agent', 'an AWS development environment with its own agent'] },
            { ru: ['Цена', 'бесплатно, лицензия MIT', 'бесплатно, лицензия MIT', 'бесплатный план с лимитами, остальные платные'], en: ['Price', 'free, MIT license', 'free, MIT license', 'a free plan with limits, paid plans above it'] },
            { ru: ['Файлы изменения', 'proposal.md, дельта к спекам, design.md, tasks.md', 'конституция, спецификация, план, задачи', 'requirements.md (или bugfix.md), design.md, tasks.md'], en: ['Change files', 'proposal.md, a spec delta, design.md, tasks.md', 'constitution, spec, plan, tasks', 'requirements.md (or bugfix.md), design.md, tasks.md'] },
            { ru: ['Порядок шагов', 'шаги можно повторять в любом порядке', 'по фазам: конституция → спецификация → план → задачи → код', 'требования → дизайн → задачи'], en: ['Step order', 'steps can repeat in any order', 'by phases: constitution → spec → plan → tasks → code', 'requirements → design → tasks'] },
            { ru: ['С какими агентами', '30+ агентов через скиллы', 'разные агенты: Copilot, Claude Code и другие', 'свой агент Kiro'], en: ['Which agents', '30+ agents through skills', 'different agents: Copilot, Claude Code and others', 'Kiro’s own agent'] },
          ],
        },
      },
      {
        slug: 'spec-kit',
        name: { ru: 'Spec Kit', en: 'Spec Kit' },
        def: {
          ru: 'Spec Kit — набор GitHub для Spec-Driven Development: утилита `specify` ставит в проект команды для агента, и они ведут по шагам — принципы проекта (`/speckit-constitution`), спека (`/speckit-specify`), технический план (`/speckit-plan`), задачи (`/speckit-tasks`), код (`/speckit-implement`) и сверка с артефактами (`/speckit-converge`), которую повторяют, пока код и спека не сойдутся. Работает с Copilot, Claude Code и другими агентами.',
          en: 'Spec Kit is a GitHub toolkit for Spec-Driven Development: the `specify` CLI installs agent commands that lead step by step: project principles (`/speckit-constitution`), spec (`/speckit-specify`), technical plan (`/speckit-plan`), tasks (`/speckit-tasks`), code (`/speckit-implement`) and a check against the artifacts (`/speckit-converge`), repeated until code and spec agree. Works with Copilot, Claude Code and other agents.',
        },
        match: { ru: ['Spec Kit'], en: ['Spec Kit'] },
        related: ['spec-driven-development', 'openspec', 'kiro', 'github-copilot'],
        faq: [
          { q: { ru: 'Spec Kit — что это?', en: 'What is Spec Kit?' }, a: { ru: 'Набор GitHub для разработки по спецификациям: утилита specify ставит в проект команды для агента, и они ведут по шагам от принципов проекта до кода.', en: 'GitHub’s toolkit for spec-driven development: the specify utility installs agent commands in the project, which guide you step by step from project principles to code.' } },
          { q: { ru: 'Какие шаги в Spec Kit?', en: 'What are the Spec Kit steps?' }, a: { ru: 'Принципы проекта, спека, технический план, задачи, код и сверка кода со спекой, которую повторяют, пока они не сойдутся.', en: 'Project principles, spec, technical plan, tasks, code and a check of the code against the spec, repeated until they match.' } },
        ],
        source: { url: 'https://github.com/github/spec-kit', label: { ru: 'Репозиторий Spec Kit на GitHub', en: 'Spec Kit GitHub repo' } },
      },
      {
        slug: 'rfc-2119',
        seo: {
          title: { ru: 'RFC 2119: что это и что значат MUST, SHOULD и MAY', en: 'RFC 2119: what it is and what MUST, SHOULD and MAY mean' },
          description: {
            ru: 'RFC 2119 — стандарт, который задаёт значение слов MUST, SHOULD и MAY в требованиях. В спеках они показывают агенту, что обязательно, а что желательно.',
            en: 'RFC 2119 is a standard that fixes the meaning of MUST, SHOULD and MAY in requirements. In specs they tell an agent what is mandatory and what is advised.',
          },
        },
        name: { ru: 'RFC 2119', en: 'RFC 2119' },
        aka: { ru: 'MUST · SHOULD · MAY', en: 'MUST · SHOULD · MAY' },
        def: {
          ru: 'RFC 2119 — стандарт, который задаёт значение слов MUST, SHOULD и MAY в требованиях. В спеках эти уровни показывают агенту, что обязательно, что желательно, а что на его усмотрение.',
          en: 'RFC 2119 is a standard that fixes the meaning of MUST, SHOULD and MAY in requirements. In specs these levels tell the agent what is mandatory, what is advised and what is optional.',
        },
        match: { ru: ['RFC 2119'], en: ['RFC 2119'] },
        related: ['aggregate', 'spec-driven-development'],
        faq: [
          { q: { ru: 'RFC 2119 — что это?', en: 'What is RFC 2119?' }, a: { ru: 'Стандарт, который задаёт значение слов MUST, SHOULD и MAY в требованиях.', en: 'A standard that defines the meaning of MUST, SHOULD and MAY in requirements.' } },
          { q: { ru: 'Зачем RFC 2119 в спеках для агента?', en: 'Why use RFC 2119 in specs for an agent?' }, a: { ru: 'Эти слова показывают агенту, что обязательно, что желательно, а что на его усмотрение.', en: 'These words tell the agent what is required, what is recommended and what is up to it.' } },
        ],
        source: { url: 'https://www.rfc-editor.org/rfc/rfc2119', label: { ru: 'RFC 2119 — текст стандарта', en: 'RFC 2119, the standard text' } },
      },
      {
        slug: 'imperative',
        name: { ru: 'Императивный подход', en: 'Imperative approach' },
        aka: { ru: 'как: шаги', en: 'how: steps' },
        def: {
          ru: 'Императивный подход — стиль записи программы, где по шагам расписано, как прийти к результату: найти брони комнаты, сравнить интервалы, записать новую. Правило о результате в таком коде нигде не записано целиком, оно складывается из шагов, поэтому проверять его приходится по поведению.',
          en: 'An imperative approach is a style of writing a program where the steps to reach a result are spelled out: find the room’s bookings, compare intervals, save the new one. A rule about the result is not written anywhere in full in such code; it emerges from the steps, so it has to be checked against behaviour.',
        },
        match: { ru: ['императивн\\p{L}* (?:подход|стил|язык|программирован|код)\\p{L}*', 'императивн\\p{L}*(?= и декларативн)'], en: ['imperative (?:approach|style|programming|code|languages?)', 'imperative(?= and declarative)'] },
        related: ['declarative', 'rice-theorem', 'invariant'],
        faq: [
          { q: { ru: 'Императивный подход — что это?', en: 'What is the imperative approach?' }, a: { ru: 'Стиль записи программы, где по шагам расписано, как прийти к результату.', en: 'A style of writing a program that spells out step by step how to reach the result.' } },
          { q: { ru: 'Чем императивный подход отличается от декларативного?', en: 'How is the imperative approach different from the declarative one?' }, a: { ru: 'Императивный код описывает шаги, а правило о результате складывается из них. Декларативный описывает, что должно быть верно, а шаги выбирает движок.', en: 'Imperative code describes the steps, and the rule about the result emerges from them. Declarative code describes what must hold, and an engine picks the steps.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Imperative_programming', label: { ru: 'Википедия: императивное программирование', en: 'Wikipedia: Imperative programming' } },
      },
      {
        slug: 'declarative',
        name: { ru: 'Декларативный подход', en: 'Declarative approach' },
        aka: { ru: 'что: правила и ограничения', en: 'what: rules and constraints' },
        def: {
          ru: 'Декларативный подход — стиль записи, где программа — система правил и ограничений, описывающих нужный результат, без порядка шагов: сказано, что должно быть верно, а как этого добиться, решает движок. Так устроены ограничения и запросы в базе данных, правила вывода, описание желаемого состояния системы. Пример: «брони одной комнаты не пересекаются», «бронь не дольше 4 часов» в виде ограничений в базе. Простые декларативные записи проверяются по тексту точно, потому что их поведение видно из самой записи. На мощном декларативном языке это уже не так, и теорема Райса задевает его так же, как императивный код.',
          en: 'A style of writing where a program is a system of rules and constraints describing the desired result, with no order of steps: it states what must hold, and an engine decides how to get there. Database constraints and queries, inference rules and descriptions of a system’s desired state work this way. Example: “bookings of one room never overlap” and “a booking lasts at most 4 hours” as database constraints. Simple declarative notations can be checked exactly from the text, because their behaviour is visible in the statement itself. In a powerful declarative language this no longer holds, and Rice’s theorem hits it just like imperative code.',
        },
        match: { ru: ['декларативн\\p{L}* (?:подход|стил|язык|запис|программирован)\\p{L}*'], en: ['declarative (?:approach|style|programming|notations?|languages?)'] },
        related: ['imperative', 'rice-theorem', 'invariant', 'ubiquitous-language', 'sql', 'kubernetes', 'json-schema', 'quint', 'z3', 'prolog', 'datalog'],
        notes: {
          title: { ru: 'Где встречается: языки, валидаторы, движки', en: 'Where it shows up: languages, validators, engines' },
          items: [
            { name: { ru: 'SQL', en: 'SQL' }, text: { ru: 'запрос описывает, какие данные нужны, а база сама выбирает, как их достать. Ограничения CHECK, UNIQUE и EXCLUDE — правила, которые база держит при каждой записи.', en: 'a query says which data is needed and the database picks how to fetch it. CHECK, UNIQUE and EXCLUDE constraints are rules the database enforces on every write.' } },
            { name: { ru: 'Kubernetes', en: 'Kubernetes' }, text: { ru: 'описывают желаемое состояние: какие сервисы и сколько копий запустить. Контроллеры в петле сверки приводят систему к нему.', en: 'you describe the desired state: which services and how many copies to run. Controllers in a reconcile loop bring the system to it.' } },
            { name: { ru: 'JSON Schema', en: 'JSON Schema' }, text: { ru: 'схема описывает форму данных, валидатор проверяет по ней каждый документ.', en: 'a schema describes the shape of data; a validator checks every document against it.' } },
            { name: { ru: 'Quint', en: 'Quint' }, text: { ru: 'а также TLA+ и Alloy: правила и инварианты системы записаны как утверждения, проверка моделей перебирает состояния.', en: 'as well as TLA+ and Alloy: system rules and invariants are written as statements, and model checking goes through the states.' } },
            { name: { ru: 'Z3', en: 'Z3' }, text: { ru: 'ограничения на значения; решатель ищет значения, которые им удовлетворяют, или доказывает, что таких нет.', en: 'constraints on values; the solver finds values that satisfy them or proves there are none.' } },
            { name: { ru: 'Prolog', en: 'Prolog' }, text: { ru: 'факты и правила вывода; движок сам ищет ответ на вопрос. Язык полный: на нём можно написать и вечный цикл.', en: 'facts and inference rules; the engine finds the answer to a question itself. The language is complete: an endless loop can be written in it too.' } },
            { name: { ru: 'Datalog', en: 'Datalog' }, text: { ru: 'урезанный Prolog для запросов к данным: любой запрос гарантированно заканчивается, поэтому ответ всегда точный.', en: 'a cut-down Prolog for querying data: every query is guaranteed to finish, so the answer is always exact.' } },
          ],
        },
        more: { post: 'agent-checkpoint', label: { ru: 'Где ставить проверку работы ИИ-агента', en: "Where to check an AI agent's work" } },
        also: [
          { post: 'spec-reconcile-loop', label: { ru: 'Петля сверки для спек: как в Kubernetes', en: 'A reconcile loop for specs: like Kubernetes' } },
          { post: 'quint-vs-tests-and-tla', label: { ru: 'Чем model checking отличается от тестов', en: 'How model checking differs from testing' } },
          { post: 'specs-by-aggregates', label: { ru: 'Спеки по агрегатам', en: 'Specs by aggregate' } },
        ],
        faq: [
          { q: { ru: 'Декларативный подход — что это?', en: 'What is the declarative approach?' }, a: { ru: 'Стиль записи, где программа — система правил и ограничений, описывающих нужный результат, без порядка шагов.', en: 'A style where a program is a system of rules and constraints describing the result, with no order of steps.' } },
          { q: { ru: 'Где используется декларативный подход?', en: 'Where is the declarative approach used?' }, a: { ru: 'В ограничениях и запросах баз данных, правилах вывода и описаниях желаемого состояния системы, например в SQL и Kubernetes.', en: 'In database constraints and queries, inference rules and descriptions of a system’s desired state, such as SQL and Kubernetes.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Declarative_programming', label: { ru: 'Википедия: декларативное программирование', en: 'Wikipedia: Declarative programming' } },
      },
      {
        slug: 'requirements',
        name: { ru: 'Требования', en: 'Requirements' },
        def: {
          ru: 'Требования — описание того, что система должна делать и при каких условиях. У каждого требования есть источник, и от него зависит, насколько серьёзной будет правка: мажорной или минорной.',
          en: 'Requirements is a description of what the system must do and under which conditions. Every requirement has a source, and it decides how serious an edit is: major or minor.',
        },
        match: { ru: ['требовани\\p{L}*'], en: ['requirements?'] },
        related: ['source', 'hallucination'],
        faq: [
          { q: { ru: 'Требования — что это?', en: 'What are requirements?' }, a: { ru: 'Описание того, что система должна делать и при каких условиях.', en: 'A description of what a system must do and under which conditions.' } },
          { q: { ru: 'Зачем у требования источник?', en: 'Why does a requirement need a source?' }, a: { ru: 'От источника зависит, насколько серьёзной будет правка: мажорной или минорной.', en: 'The source decides how serious a change is: major or minor.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Requirements_engineering', label: { ru: 'Википедия: инженерия требований', en: 'Wikipedia: Requirements engineering' } },
      },
      {
        slug: 'memory-bank',
        name: { ru: 'Memory Bank', en: 'Memory Bank' },
        def: {
          ru: 'Memory Bank — папка `memory-bank` с шестью markdown-файлами, где агент держит контекст проекта между сессиями: `projectbrief` (цели и рамки), `productContext` (зачем продукт), `systemPatterns` (архитектура), `techContext` (стек), `activeContext` (текущий фокус) и `progress` (что готово). Агент читает их в начале каждой задачи и обновляет после крупных изменений или по команде «update memory bank». Это набор инструкций для агента из Cline, он работает и с другими агентами: частный случай памяти проекта в файлах, как CLAUDE.md.',
          en: 'Memory Bank is a `memory-bank` folder with six markdown files where the agent keeps project context between sessions: `projectbrief` (goals and scope), `productContext` (why the product exists), `systemPatterns` (architecture), `techContext` (stack), `activeContext` (current focus) and `progress` (what is done). The agent reads them at the start of every task and updates them after major changes or on "update memory bank". It is a set of agent instructions from Cline that works with other agents too: one case of project memory kept in files, like CLAUDE.md.',
        },
        match: { ru: ['Memory Bank'], en: ['Memory Bank'] },
        related: ['memory', 'bible', 'claude-md', 'agent-skills'],
        faq: [
          { q: { ru: 'Memory Bank — что это?', en: 'What is a Memory Bank?' }, a: { ru: 'Папка memory-bank с шестью markdown-файлами, где агент держит контекст проекта между сессиями: цели, архитектуру, стек, текущий фокус и прогресс.', en: 'A memory-bank folder with six markdown files where the agent keeps project context between sessions: goals, architecture, stack, current focus and progress.' } },
          { q: { ru: 'Когда агент обновляет Memory Bank?', en: 'When does the agent update the Memory Bank?' }, a: { ru: 'После крупных изменений или по команде «update memory bank». Читает файлы в начале каждой задачи.', en: 'After large changes or on the “update memory bank” command. It reads the files at the start of every task.' } },
        ],
        source: { url: 'https://docs.cline.bot/best-practices/memory-bank', label: { ru: 'Cline: Memory Bank', en: 'Cline Memory Bank docs' } },
      },
      {
        slug: 'agile',
        name: { ru: 'Agile', en: 'Agile' },
        aka: { ru: 'гибкая разработка', en: 'agile development' },
        seo: {
          title: { ru: 'Agile: что это — гибкая разработка короткими циклами', en: 'What is Agile: development in short feedback cycles' },
          description: {
            ru: 'Agile — разработка короткими циклами: сделать малую часть, показать, получить отзыв, поправить план. Основан на Манифесте гибкой разработки 2001 года.',
            en: 'Agile is development in short cycles: build a small part, show it, get feedback, adjust the plan. Based on the 2001 Agile Manifesto.',
          },
        },
        def: {
          ru: 'Agile — подход к разработке короткими циклами: сделать небольшую часть, показать её, получить обратную связь и поправить план. Основа — Манифест гибкой разработки 2001 года, где реакция на изменения ценится выше следования плану. Подход нужен там, где будущее нельзя знать заранее: план всё равно будет ошибаться, поэтому важно, чтобы его было дёшево поправить.',
          en: 'Agile is an approach to development in short cycles: build a small part, show it, get feedback and adjust the plan. It rests on the 2001 Manifesto for Agile Software Development, which values responding to change over following a plan. The approach fits where the future can’t be known in advance: the plan will be wrong anyway, so what matters is that it is cheap to adjust.',
        },
        match: { ru: ['[Aa]gile', 'аджайл\\p{L}*', 'гибк\\p{L}* разработк\\p{L}*'], en: ['[Aa]gile(?= (?:development|approach|cycles?|methods?|teams?))', 'Agile'] },
        related: ['bounded-context', 'domain'],
        more: { post: 'agent-checkpoint', label: { ru: 'Первая рамка: почему она ошибётся и как сделать её дешёвой', en: 'The first frame: why it will be wrong and how to make it cheap' } },
        faq: [
          { q: { ru: 'Agile — что это?', en: 'What is Agile?' }, a: { ru: 'Подход к разработке короткими циклами: сделать небольшую часть, показать её, получить обратную связь и поправить план.', en: 'An approach to development in short cycles: build a small part, show it, get feedback and adjust the plan.' } },
          { q: { ru: 'На чём основан Agile?', en: 'What is Agile based on?' }, a: { ru: 'На Манифесте гибкой разработки 2001 года, где реакция на изменения ценится выше следования плану.', en: 'On the 2001 Agile Manifesto, which values responding to change over following a plan.' } },
        ],
        source: { url: 'https://agilemanifesto.org/', label: { ru: 'Манифест гибкой разработки', en: 'Manifesto for Agile Software Development' } },
      },
      {
        slug: 'json-schema',
        name: { ru: 'JSON Schema', en: 'JSON Schema' },
        def: {
          ru: 'JSON Schema — декларативный язык, которым описывают форму данных в JSON: какие поля обязательны, какого они типа, какие значения допустимы. Валидатор берёт схему и документ и отвечает, подходит ли документ. Так проверяют ответы программ и агентов, настройки и входящие запросы.',
          en: 'JSON Schema is a declarative language for describing the shape of JSON data: which fields are required, of what type, which values are allowed. A validator takes the schema and a document and answers whether the document fits. This is how program and agent output, settings and incoming requests are checked.',
        },
        match: { ru: ['JSON Schema'], en: ['JSON Schema'] },
        related: ['declarative', 'checks'],
        faq: [
          { q: { ru: 'JSON Schema — что это?', en: 'What is JSON Schema?' }, a: { ru: 'Декларативный язык, которым описывают форму данных в JSON: какие поля обязательны, какого они типа и какие значения допустимы.', en: 'A declarative language that describes the shape of JSON data: which fields are required, their types and allowed values.' } },
          { q: { ru: 'Как работает проверка по JSON Schema?', en: 'How does JSON Schema validation work?' }, a: { ru: 'Валидатор берёт схему и документ и отвечает, подходит ли документ.', en: 'A validator takes the schema and a document and answers whether the document fits.' } },
        ],
        source: { url: 'https://json-schema.org/', label: { ru: 'json-schema.org', en: 'json-schema.org' } },
      },
    ],
  },
  {
    slug: 'architecture',
    icon: 'specs',
    name: { ru: 'Архитектура и надёжность', en: 'Architecture and reliability' },
    hint: { ru: 'Как устроена система, где её границы и что происходит при сбоях', en: 'How a system is built, where its borders lie and what happens when parts fail' },
    group: { id: 'dev', name: { ru: 'Разработка', en: 'Software development' } },
    terms: [
      {
        slug: 'eric-evans',
        name: { ru: 'Эрик Эванс', en: 'Eric Evans' },
        aka: { ru: 'автор DDD', en: 'author of DDD' },
        def: {
          ru: 'Эрик Эванс — автор книги «Предметно-ориентированное проектирование» (2003), где описаны ограниченный контекст и слой защиты. Для чужой модели он рекомендует изолирующий слой, который переводит чужие понятия в свои. Гейт на границе контекста стоит на таком слое.',
          en: 'Eric Evans is the author of the book “Domain-Driven Design” (2003), which describes the bounded context and the anti-corruption layer. For a foreign model he recommends an isolating layer that translates foreign concepts into your own. A gate at a context border stands on such a layer.',
        },
        match: { ru: ['Эрик\\p{L}* Эванс\\p{L}*', 'Эванс\\p{L}*'], en: ['Eric Evans', 'Evans'] },
        related: ['ddd', 'bounded-context', 'aggregate', 'ubiquitous-language'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Evans, DDD Reference', en: 'Evans, DDD Reference' }, text: { ru: '«As a downstream client, create an isolating layer to provide your system with functionality of the upstream system in terms of your own domain model.»', en: '“As a downstream client, create an isolating layer to provide your system with functionality of the upstream system in terms of your own domain model.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Кто такой Эрик Эванс?', en: 'Who is Eric Evans?' }, a: { ru: 'Автор книги «Предметно-ориентированное проектирование» (2003) об ограниченных контекстах.', en: 'The author of the 2003 book “Domain-Driven Design” about bounded contexts.' } },
          { q: { ru: 'Что такое слой защиты у Эванса?', en: 'What is the isolating layer in Evans?' }, a: { ru: 'Слой, который переводит понятия чужой системы в понятия вашей модели.', en: 'A layer that translates another system’s concepts into your own model’s concepts.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf', label: { ru: 'Эванс: справочник по DDD', en: 'Evans: DDD Reference' } },
      },
      {
        slug: 'ddd',
        name: { ru: 'Domain-Driven Design', en: 'Domain-Driven Design' },
        aka: { ru: 'DDD', en: 'DDD' },
        def: {
          ru: 'Domain-Driven Design — подход к проектированию, где код строится вокруг предметной области и её языка, общего с бизнесом. Предметная область делится на ограниченные контексты, внутри них живут агрегаты: принимают команды, держат бизнес-правила и отправляют события в соседние ограниченные контексты.',
          en: 'Domain-Driven Design is a design approach where code is built around the business domain and a language shared with the business. The domain is split into bounded contexts; inside them live aggregates that take commands, hold business rules and send events to neighbouring contexts.',
        },
        match: { ru: ['Domain-Driven Design', 'DDD'], en: ['Domain-Driven Design', 'DDD'] },
        related: ['aggregate', 'bounded-context', 'spec-driven-development', 'agile', 'c4-model'],
        faq: [
          { q: { ru: 'DDD — что это?', en: 'What is DDD?' }, a: { ru: 'Domain-Driven Design: подход, где код строится вокруг предметной области и её языка, общего с бизнесом.', en: 'Domain-Driven Design: an approach where code is built around the business domain and a language shared with the business.' } },
          { q: { ru: 'Из чего состоит DDD?', en: 'What are the parts of DDD?' }, a: { ru: 'Предметная область делится на ограниченные контексты, внутри них живут агрегаты: принимают команды, держат бизнес-правила и отправляют события.', en: 'The domain is split into bounded contexts, and aggregates live inside them: they take commands, hold business rules and send events.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/DomainDrivenDesign.html', label: { ru: 'Мартин Фаулер: Domain-Driven Design', en: 'Martin Fowler: Domain-Driven Design' } },
      },
      {
        slug: 'aggregate',
        name: { ru: 'Агрегат', en: 'Aggregate' },
        def: {
          ru: 'Агрегат — группа связанных объектов предметной области, которая меняется как единое целое через корень и сама держит бизнес-правила. У агрегата есть команды, которые его меняют; версия, которая растёт с каждым изменением; модели отображения, чтобы посмотреть, что внутри; события, которые он отправляет в другие ограниченные контексты. В спеках по агрегатам одна спека описывает один агрегат.',
          en: 'An aggregate is a group of related domain objects that changes as one unit through its root and holds its own business rules. An aggregate has commands that change it; a version that grows with every change; read models to see what is inside; events it sends to other bounded contexts. In specs by aggregate, one spec describes one aggregate.',
        },
        match: { ru: ['агрегат(?!ор)\\p{L}*'], en: ['aggregates?'] },
        related: ['bounded-context', 'ddd', 'rfc-2119'],
        faq: [
          { q: { ru: 'Агрегат в DDD — что это?', en: 'What is an aggregate in DDD?' }, a: { ru: 'Группа связанных объектов предметной области, которая меняется как единое целое через корень и сама держит бизнес-правила.', en: 'A group of related domain objects that changes as one unit through its root and holds the business rules itself.' } },
          { q: { ru: 'Зачем агрегат при работе с агентом?', en: 'Why does an aggregate matter when working with an agent?' }, a: { ru: 'На его границе удобно ставить проверку работы агента: там входят команды, выходят события и записаны правила.', en: 'Its boundary is a good place to check an agent’s work: commands come in, events go out and the rules are written there.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/DDD_Aggregate.html', label: { ru: 'Мартин Фаулер: агрегат DDD', en: 'Martin Fowler: DDD Aggregate' } },
      },
      {
        slug: 'bounded-context',
        name: { ru: 'Ограниченный контекст', en: 'Bounded context' },
        def: {
          ru: 'Ограниченный контекст — граница, внутри которой термины имеют один смысл. Слово «заказ» в продажах и в доставке может значить разное, поэтому у каждой границы свои спеки и свой словарь. Через границу соседи общаются событиями агрегатов.',
          en: 'A bounded context is a boundary inside which terms mean one thing. “Order” in sales and in delivery can mean different things, so each boundary gets its own specs and vocabulary. Across the border, contexts talk through aggregate events.',
        },
        match: { ru: ['ограниченн\\p{L}* контекст\\p{L}*'], en: ['bounded contexts?'] },
        related: ['aggregate', 'ddd', 'domain', 'ubiquitous-language', 'rice-theorem'],
        faq: [
          { q: { ru: 'Ограниченный контекст — что это?', en: 'What is a bounded context?' }, a: { ru: 'Граница, внутри которой термины имеют один смысл: слово «заказ» в продажах и в доставке может значить разное.', en: 'A boundary within which terms have one meaning: “order” in sales and in delivery can mean different things.' } },
          { q: { ru: 'Как общаются ограниченные контексты?', en: 'How do bounded contexts talk to each other?' }, a: { ru: 'Через границу соседи обмениваются событиями агрегатов.', en: 'Across the boundary neighbours exchange aggregate events.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/BoundedContext.html', label: { ru: 'Мартин Фаулер: ограниченный контекст', en: 'Martin Fowler: Bounded Context' } },
      },
      {
        slug: 'domain',
        name: { ru: 'Предметная область', en: 'Business domain' },
        aka: { ru: 'домен', en: 'domain' },
        def: {
          ru: 'Предметная область — часть реального мира, для которой пишут программу, со своими понятиями и правилами: например, бронирование переговорных. В DDD предметную область делят на поддомены, а модель каждого в коде живёт в своём ограниченном контексте со своим единым языком.',
          en: 'A business domain is the part of the real world a program is written for, with its own concepts and rules: for example, booking meeting rooms. In DDD the domain is split into subdomains, and each one’s model lives in code in its own bounded context with its own ubiquitous language.',
        },
        match: { ru: ['предметн\\p{L}* област\\p{L}*'], en: ['business domains?'] },
        related: ['bounded-context', 'ubiquitous-language', 'ddd', 'aggregate', 'agile'],
        faq: [
          { q: { ru: 'Предметная область — что это?', en: 'What is a business domain?' }, a: { ru: 'Часть реального мира, для которой пишут программу, со своими понятиями и правилами, например бронирование переговорных.', en: 'The part of the real world a program is written for, with its own concepts and rules, such as meeting room booking.' } },
          { q: { ru: 'Как предметную область делят в DDD?', en: 'How is a domain split in DDD?' }, a: { ru: 'На поддомены, и модель каждого в коде живёт в своём ограниченном контексте.', en: 'Into subdomains, and each one’s model lives in its own bounded context in the code.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/DomainDrivenDesign.html', label: { ru: 'Мартин Фаулер: Domain-Driven Design', en: 'Martin Fowler: Domain-Driven Design' } },
      },
      {
        slug: 'ubiquitous-language',
        name: { ru: 'Единый язык', en: 'Ubiquitous language' },
        aka: { ru: 'язык предметной области', en: 'the language of the domain' },
        def: {
          ru: 'Единый язык — общий словарь разработчиков и бизнеса внутри одного ограниченного контекста: одни и те же слова звучат в разговоре, в спеке и в коде. Внутри границы у каждого слова один смысл, за границей то же слово может значить другое. Чем уже язык, тем больше правил проверяется по тексту, без перебора запусков.',
          en: 'The ubiquitous language is a shared vocabulary of developers and the business inside one bounded context: the same words are used in conversation, in the spec and in the code. Inside the border each word has one meaning; across it the same word may mean something else. The narrower the language, the more rules can be checked from the text alone, without going through runs.',
        },
        match: { ru: ['един\\p{L}* язык\\p{L}*', 'язык\\p{L}* предметной области'], en: ['ubiquitous language'] },
        related: ['bounded-context', 'domain', 'ddd', 'rice-theorem'],
        faq: [
          { q: { ru: 'Единый язык в DDD — что это?', en: 'What is the ubiquitous language in DDD?' }, a: { ru: 'Общий словарь разработчиков и бизнеса внутри одного ограниченного контекста: одни и те же слова звучат в разговоре, в спеке и в коде.', en: 'A shared vocabulary of developers and the business within one bounded context: the same words appear in conversation, in the spec and in the code.' } },
          { q: { ru: 'Может ли слово значить разное?', en: 'Can a word mean different things?' }, a: { ru: 'Внутри границы у слова один смысл, за границей то же слово может значить другое.', en: 'Inside the boundary a word has one meaning; outside it the same word can mean something else.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/UbiquitousLanguage.html', label: { ru: 'Мартин Фаулер: Ubiquitous Language', en: 'Martin Fowler: Ubiquitous Language' } },
      },
      {
        slug: 'c4-model',
        name: { ru: 'Модель C4', en: 'C4 model' },
        aka: { ru: 'схема устройства системы в четыре приближения', en: 'system structure in four zoom levels' },
        def: {
          ru: 'C4 — способ рисовать устройство программной системы в четыре приближения, как карту: от целой страны до отдельной улицы. На каждом уровне своя картинка, и уровни не смешивают в одну схему. Благодаря этому и новичок, и разработчик видят ровно столько подробностей, сколько им нужно. Название C4 — от четырёх слов на английском: context, containers, components, code.',
          en: 'C4 is a way to draw the structure of a software system at four zoom levels, like a map: from a whole country down to a single street. Each level gets its own picture, and levels are not mixed into one diagram. That way a newcomer and a developer each see exactly as much detail as they need. The name C4 comes from four English words: context, containers, components, code.',
        },
        notes: {
          title: { ru: 'Четыре уровня', en: 'Four levels' },
          items: [
            { name: { ru: 'Контекст', en: 'Context' }, text: { ru: 'система целиком одним блоком и те, кто с ней связан: люди и соседние системы. Вопрос: кто и зачем ею пользуется.', en: 'the whole system as one block and everyone linked to it: people and neighboring systems. The question: who uses it and why.' } },
            { name: { ru: 'Контейнеры', en: 'Containers' }, text: { ru: 'из каких отдельно запускаемых частей она состоит: сайт, сервер, база данных. Вопрос: из чего собрана система.', en: 'the separately running parts it is made of: a website, a server, a database. The question: what the system is built from.' } },
            { name: { ru: 'Компоненты', en: 'Components' }, text: { ru: 'из чего состоит одна такая часть, например сервер: оплата, заказы, промокоды. Вопрос: как устроена одна часть.', en: 'what one such part is made of, for example a server: payment, orders, promo codes. The question: how one part is organized.' } },
            { name: { ru: 'Код', en: 'Code' }, text: { ru: 'как устроен один компонент внутри: классы и функции. Этот уровень рисуют редко: его и так показывает сам код.', en: 'how one component is organized inside: classes and functions. This level is rarely drawn: the code itself shows it.' } },
          ],
        },
        match: { ru: ['C4(?:-диаграмм\\p{L}*| model)?', 'модел\\p{L}* C4'], en: ['C4 model', 'C4 diagrams?', 'C4'] },
        related: ['sequence-diagram', 'bounded-context', 'ddd', 'spec-driven-development'],
        more: { post: 'bug-report-to-reproduction-agent', label: { ru: 'Как агент рисует схемы по запросу: sequence и C4', en: 'How an agent draws diagrams on request: sequence and C4' } },
        faq: [
          { q: { ru: 'Модель C4 — что это?', en: 'What is the C4 model?' }, a: { ru: 'Способ рисовать устройство программной системы в четыре приближения: context, containers, components и code.', en: 'A way to draw a software system’s structure at four zoom levels: context, containers, components and code.' } },
          { q: { ru: 'Зачем четыре уровня?', en: 'Why four levels?' }, a: { ru: 'На каждом уровне своя картинка, поэтому и новичок, и разработчик видят ровно столько подробностей, сколько им нужно.', en: 'Each level has its own picture, so both a newcomer and a developer see exactly as much detail as they need.' } },
        ],
        source: { url: 'https://c4model.com/', label: { ru: 'c4model.com — сайт методологии, автор Саймон Браун', en: 'c4model.com, the method site by Simon Brown' } },
      },
      {
        slug: 'sequence-diagram',
        name: { ru: 'Диаграмма последовательности', en: 'Sequence diagram' },
        aka: { ru: 'sequence-диаграмма', en: 'sequence chart' },
        def: {
          ru: 'Диаграмма последовательности показывает, как участники системы обмениваются сообщениями по порядку времени: участники стоят сверху, стрелки идут вниз. По ней видно, кто кого вызвал и на каком шаге всё сломалось. Агент рисует такую диаграмму по запросу, чтобы разработчик сразу увидел место ошибки.',
          en: 'A sequence diagram shows how the parts of a system exchange messages in time order: participants stand at the top and arrows run downward. It shows who called whom and at which step things broke. An agent draws such a diagram on request so the developer sees the place of the error at once.',
        },
        match: { ru: ['диаграмм\\p{L}* последовательности', 'sequence(?:-диаграмм\\p{L}*)?'], en: ['sequence diagrams?'] },
        related: ['c4-model', 'bug', 'api'],
        faq: [
          { q: { ru: 'Диаграмма последовательности — что это?', en: 'What is a sequence diagram?' }, a: { ru: 'Схема, где участники системы стоят сверху, а стрелки сообщений идут вниз по порядку времени.', en: 'A diagram with the system’s participants at the top and message arrows running down in time order.' } },
          { q: { ru: 'Зачем диаграмма последовательности?', en: 'Why use a sequence diagram?' }, a: { ru: 'По ней видно, кто кого вызвал и на каком шаге всё сломалось.', en: 'It shows who called whom and at which step things broke.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Sequence_diagram', label: { ru: 'Википедия: Sequence diagram', en: 'Wikipedia: Sequence diagram' } },
      },
      {
        slug: 'api',
        name: { ru: 'API', en: 'API' },
        aka: { ru: 'программный интерфейс', en: 'application programming interface' },
        seo: {
          title: { ru: 'API: что это — программный интерфейс простыми словами', en: 'What is an API: an application programming interface' },
          description: {
            ru: 'API — набор правил, по которым одна программа обращается к другой: какие запросы можно слать и какие ответы придут. Агент зовёт сервис напрямую.',
            en: 'An API is a set of rules for one program to call another: which requests can be sent and which answers return. An agent uses it without a browser.',
          },
        },
        def: {
          ru: 'API — набор правил, по которым одна программа обращается к другой: какие запросы можно отправить и какие ответы придут. Через API агент вызывает сервис напрямую, без браузера. Например, оплата обращается к сервису промокодов именно через его API.',
          en: 'An API is a set of rules by which one program calls another: which requests can be sent and which answers come back. Through an API an agent calls a service directly, without a browser. For example, payment calls the promo-code service through its API.',
        },
        match: { ru: ['API'], en: ['APIs?'] },
        related: ['mcp', 'sequence-diagram', 'poc'],
        faq: [
          { q: { ru: 'API — что это?', en: 'What is an API?' }, a: { ru: 'Набор правил, по которым одна программа обращается к другой: какие запросы можно отправить и какие ответы придут.', en: 'A set of rules for how one program talks to another: which requests can be sent and which responses come back.' } },
          { q: { ru: 'Зачем агенту API?', en: 'Why does an agent use an API?' }, a: { ru: 'Через API агент вызывает сервис напрямую, без браузера.', en: 'Through an API the agent calls a service directly, without a browser.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/API', label: { ru: 'Википедия: API', en: 'Wikipedia: API' } },
      },
      {
        slug: 'poc',
        name: { ru: 'PoC', en: 'PoC' },
        aka: { ru: 'proof of concept, доказательство осуществимости', en: 'proof of concept' },
        seo: {
          title: { ru: 'PoC: что это — proof of concept, доказательство идеи', en: 'PoC: what it is — proof of concept for a bug or idea' },
          description: {
            ru: 'PoC (proof of concept) — небольшой код или сценарий, показывающий, что проблема воспроизводится. Для бага — короткий запуск, повторяющий ошибку.',
            en: 'A PoC (proof of concept) is a small bit of code or script showing a problem reproduces. For a bug, a short run without a browser that repeats the error.',
          },
        },
        def: {
          ru: 'PoC (proof of concept, «доказательство осуществимости») — небольшой код или сценарий, который показывает, что проблема действительно воспроизводится. Для бага это короткий запуск без браузера, который повторяет ошибку. Агент пишет такой PoC по коду и тестам, чтобы подтвердить баг.',
          en: 'A PoC (proof of concept) is a small piece of code or a script that shows the problem really reproduces. For a bug it is a short run without a browser that repeats the error. An agent writes such a PoC from the code and tests to confirm the bug.',
        },
        match: { ru: ['PoC', 'proof of concept'], en: ['PoC', 'proof of concept'] },
        related: ['bug', 'automated-test', 'test-stand'],
        faq: [
          { q: { ru: 'PoC — что это в программировании?', en: 'What is a PoC in programming?' }, a: { ru: 'Proof of concept: небольшой код или сценарий, который показывает, что проблема действительно воспроизводится.', en: 'Proof of concept: a small piece of code or a scenario that shows the problem really reproduces.' } },
          { q: { ru: 'Зачем агенту PoC для бага?', en: 'Why does an agent write a PoC for a bug?' }, a: { ru: 'Чтобы подтвердить баг: короткий запуск без браузера повторяет ошибку, и её видно до исправления.', en: 'To confirm the bug: a short run without a browser repeats the error, so it is visible before the fix.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Proof_of_concept', label: { ru: 'Википедия: Proof of concept', en: 'Wikipedia: Proof of concept' } },
      },
      {
        slug: 'osi',
        name: { ru: 'Модель OSI', en: 'OSI model' },
        aka: { ru: 'семь уровней', en: 'seven layers' },
        def: {
          ru: 'Модель OSI — эталонная модель, которая раскладывает сетевое взаимодействие на семь уровней: от физического до прикладного. Каждый уровень может жить на другой физической системе, поэтому чем больше уровней и систем на пути запроса, тем больше мест, где он ломается. Через эту модель удобно оценивать, насколько задача на самом деле сложна для агента.',
          en: 'OSI model is a reference model that splits network communication into seven layers, from physical to application. Each layer may live on a different physical system, so the more layers and systems on the request path, the more places it can break. A handy lens for judging how hard a task really is for an agent.',
        },
        match: { ru: ['модел\\p{L}* OSI', 'OSI'], en: ['OSI model', 'OSI'] },
        related: ['bounded-context', 'c4-model'],
        faq: [
          { q: { ru: 'Модель OSI — что это?', en: 'What is the OSI model?' }, a: { ru: 'Эталонная модель, которая раскладывает сетевое взаимодействие на семь уровней: от физического до прикладного.', en: 'A reference model that splits network communication into seven layers, from physical to application.' } },
          { q: { ru: 'Зачем модель OSI для ИИ-агента?', en: 'Why use the OSI model for an AI agent?' }, a: { ru: 'Чем больше уровней и систем на пути запроса, тем больше мест, где он ломается. По этой модели удобно оценивать, насколько задача сложна для агента.', en: 'The more layers and systems a request crosses, the more places it can break. The model helps estimate how hard a task really is for an agent.' } },
        ],
        source: { url: 'https://www.iso.org/standard/20269.html', label: { ru: 'ISO/IEC 7498-1 — стандарт модели OSI', en: 'ISO/IEC 7498-1, the OSI model standard' } },
      },
      {
        slug: 'cap-theorem',
        name: { ru: 'Теорема CAP', en: 'CAP theorem' },
        aka: { ru: 'согласованность, доступность, разрыв связи', en: 'consistency, availability, partition' },
        def: {
          ru: 'Теорема CAP говорит: когда данные лежат на нескольких серверах и связь между ними оборвалась, система не может одновременно отвечать на каждый запрос и показывать всем одни и те же данные: приходится либо ждать восстановления связи, либо отвечать по своей, возможно устаревшей, копии. Эрик Брюер высказал это в 2000 году, Сет Гилберт и Нэнси Линч доказали в 2002-м. Позже Брюер писал, что формула «два из трёх» упрощает картину: выбор встаёт только во время разрыва.',
          en: 'The CAP theorem says that when data lives on several servers and the link between them breaks, the system can’t both answer every request and show everyone the same data: it must either wait for the link to return or answer from its own, possibly stale, copy. Eric Brewer stated this in 2000; Seth Gilbert and Nancy Lynch proved it in 2002. Brewer later wrote that the “two of three” formula oversimplifies: the choice arises only during a partition.',
        },
        match: { ru: ['теорем\\p{L}* CAP'], en: ['CAP theorem'] },
        related: ['rice-theorem', 'halting-problem', 'aggregate', 'bounded-context'],
        screens: [
          {
            ru: 'Буквы названия: C — согласованность, все видят одни и те же данные; A — доступность, каждый запрос получает ответ; P — устойчивость к разрыву связи, система продолжает работать, когда сообщения между серверами теряются или опаздывают. Разрывы связи случаются сами, поэтому на практике выбирают между C и A на время разрыва.\n\nОбщее ядро с теоремой Райса: пока событие не произошло, нельзя понять, случится ли оно позже или не случится никогда, сколько бы ни ждать. Сервер не знает, потеряно сообщение соседа или опаздывает; проверка программы не знает, закончится программа или будет работать вечно. Поэтому и выходы похожи: пока время не ограничено, выбирают одно из двух — ждать или ответить сейчас с риском ошибки; а ограничение времени снимает саму развилку, потому что после предела «никогда» уже известно. Причины невозможности разные: серверу не хватает сведений, а проверке программы сведений хватает, весь код перед ней, но ответ из него нельзя вычислить. Это сопоставление автора, единой теоремы для обоих случаев нет.',
            en: 'The letters: C is consistency, everyone sees the same data; A is availability, every request gets an answer; P is partition tolerance, the system keeps working when messages between servers are lost or delayed. Partitions happen on their own, so in practice the choice is between C and A for the duration of a partition.\n\nThe common core with Rice’s theorem: while an event hasn’t happened yet, you can’t tell whether it will happen later or never, however long you wait. A server doesn’t know whether a neighbour’s message is lost or late; a program check doesn’t know whether the program will finish or run forever. So the ways out are similar: while time is unbounded, you pick one of two — wait, or answer now at the risk of being wrong; and bounding the time removes the fork itself, because after the limit “never” is already known. The reasons for the impossibility differ: a server lacks information, while a program check has it, the whole code is in front of it, but the answer can’t be computed from it. This comparison is the author’s; there is no single theorem covering both.',
          },
        ],
        more: { post: 'rice-theorem-explained', label: { ru: 'Теорема Райса и связь с CAP', en: "Rice's theorem and the link to CAP" } },
        faq: [
          { q: { ru: 'Теорема CAP — что это простыми словами?', en: 'What is the CAP theorem in plain words?' }, a: { ru: 'Когда данные лежат на нескольких серверах и связь оборвалась, система не может одновременно отвечать на каждый запрос и показывать всем одни и те же данные.', en: 'When data lives on several servers and the link breaks, the system cannot both answer every request and show everyone the same data.' } },
          { q: { ru: 'Что выбирает система при обрыве связи?', en: 'What does a system choose when the link breaks?' }, a: { ru: 'Либо ждать восстановления связи, либо отвечать по своим данным, которые могут устареть.', en: 'Either wait for the link to return, or answer from its own data, which may be stale.' } },
        ],
        source: { url: 'https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/', label: { ru: 'Эрик Брюер: CAP двенадцать лет спустя', en: 'Eric Brewer: CAP twelve years later' } },
      },
      {
        slug: 'chaos-engineering',
        name: { ru: 'Хаос-инжиниринг', en: 'Chaos engineering' },
        aka: { ru: 'намеренные сбои на проде', en: 'deliberate failures in production' },
        def: {
          ru: 'Хаос-инжиниринг — практика, в которой в работающую систему намеренно вносят сбои: выключают сервер, замедляют сеть, роняют базу, — и смотрят, выдержит ли она. Это проверка на примерах: она показывает, как система ведёт себя в устроенных сбоях, но доказательства для всех случаев не даёт. В системах с декларативным подходом, как Kubernetes, такой эксперимент проверяет петлю сверки: упавшую копию система должна поднять сама.',
          en: 'Chaos engineering is a practice of deliberately injecting failures into a running system: shutting down a server, slowing the network, dropping a database, and watching whether it holds. It is checking by example: it shows how the system behaves in the staged failures but gives no proof for every case. In systems with a declarative approach, like Kubernetes, such an experiment tests the reconcile loop: the system should restart the crashed copy on its own.',
        },
        match: { ru: ['хаос-инжиниринг\\p{L}*', 'chaos engineering'], en: ['chaos engineering'] },
        related: ['declarative', 'kubernetes', 'reconcile-loop', 'rice-theorem', 'checks'],
        faq: [
          { q: { ru: 'Хаос-инжиниринг — что это?', en: 'What is chaos engineering?' }, a: { ru: 'Практика, в которой в работающую систему намеренно вносят сбои и смотрят, выдержит ли она.', en: 'A practice of deliberately injecting failures into a running system and watching whether it holds.' } },
          { q: { ru: 'Доказывает ли хаос-инжиниринг надёжность?', en: 'Does chaos engineering prove reliability?' }, a: { ru: 'Нет, это проверка на примерах: она показывает поведение в устроенных сбоях, но не во всех возможных.', en: 'No, it is checking by example: it shows behaviour in the staged failures, not in every possible one.' } },
        ],
        source: { url: 'https://principlesofchaos.org/', label: { ru: 'Principles of Chaos Engineering', en: 'Principles of Chaos Engineering' } },
      },
      {
        slug: 'fail-fast',
        name: { ru: 'Fail-fast', en: 'Fail-fast' },
        aka: { ru: 'падать сразу', en: 'fail immediately' },
        def: {
          ru: 'Fail-fast — принцип, по которому программа сообщает о проблеме сразу, как только её заметила, и останавливает действие, вместо того чтобы молча продолжать с неверными данными. Ошибка видна там, где она возникла, и её дешевле найти. В Kubernetes на этом построена работа с сервисами: сервис падает сразу при ошибке, а система сама перезапускает его и не пускает к нему запросы, пока он не готов.',
          en: 'Fail-fast is a principle where a program reports a problem as soon as it notices it and stops the action, instead of silently carrying on with wrong data. The error shows up where it arose and is cheaper to find. Kubernetes builds service handling on this: a service fails right away on an error, and the system restarts it on its own and sends it no requests until it is ready.',
        },
        match: { ru: ['fail-fast', 'fail fast'], en: ['fail-fast', 'fail fast'] },
        related: ['kubernetes', 'kubelet', 'pod', 'deployment', 'chaos-engineering', 'checks'],
        notes: {
          title: { ru: 'Fail-fast в Kubernetes', en: 'Fail-fast in Kubernetes' },
          items: [
            { name: { ru: 'Упасть при старте', en: 'Crash on start' }, text: { ru: 'сервис с неверной настройкой сразу завершается с ошибкой, вместо того чтобы работать наполовину. kubelet перезапускает контейнер, а при повторных падениях делает паузы между попытками: под в состоянии CrashLoopBackOff виден сразу.', en: 'a service with a bad setting exits with an error at once instead of half-working. kubelet restarts the container and waits longer between repeated failures: a pod in CrashLoopBackOff is visible right away.' } },
            { name: { ru: 'Проверка живости', en: 'Liveness probe' }, text: { ru: 'kubelet регулярно спрашивает сервис «жив?». Не ответил — контейнер перезапускают, зависший сервис не висит молча.', en: 'kubelet regularly asks the service “are you alive?”. No answer, and the container is restarted: a hung service does not hang silently.' } },
            { name: { ru: 'Проверка готовности', en: 'Readiness probe' }, text: { ru: 'пока сервис не готов, на него не идут запросы покупателей: Kubernetes убирает под из списка получателей.', en: 'until the service is ready, no customer requests reach it: Kubernetes removes the pod from the list of receivers.' } },
            { name: { ru: 'Остановка выкладки', en: 'Halting a rollout' }, text: { ru: 'Deployment заменяет старые поды новыми по очереди. Если новые не становятся готовыми, замена дальше не идёт, и старые копии продолжают работать.', en: 'a Deployment replaces old pods with new ones in turn. If the new ones never become ready, the replacement goes no further, and the old copies keep running.' } },
          ],
        },
        faq: [
          { q: { ru: 'Fail-fast — что это?', en: 'What is fail-fast?' }, a: { ru: 'Принцип, по которому программа сообщает о проблеме сразу и останавливает действие, вместо того чтобы молча продолжать.', en: 'A principle where a program reports a problem right away and stops the action instead of silently carrying on.' } },
          { q: { ru: 'Зачем нужен fail-fast?', en: 'Why fail fast?' }, a: { ru: 'Ошибка видна там, где возникла, поэтому её дешевле найти и исправить.', en: 'The error shows up where it arose, so it is cheaper to find and fix.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Fail-fast_system', label: { ru: 'Википедия: fail-fast', en: 'Wikipedia: Fail-fast system' } },
      },
    ],
  },
  {
    slug: 'kubernetes',
    icon: 'code',
    name: { ru: 'Kubernetes', en: 'Kubernetes' },
    hint: { ru: 'Из чего состоит кластер и как он поддерживает нужное состояние', en: 'What a cluster consists of and how it keeps the desired state' },
    group: { id: 'dev', name: { ru: 'Разработка', en: 'Software development' } },
    terms: [
      {
        slug: 'kubernetes',
        name: { ru: 'Kubernetes', en: 'Kubernetes' },
        aka: { ru: 'K8s', en: 'K8s' },
        def: {
          ru: 'Kubernetes — система, которая запускает программы в контейнерах на многих серверах и следит за ними. Её настраивают декларативно: в файле описывают желаемое состояние, например «три копии сервиса броней», а контроллеры в петле сверки (reconcile loop) сравнивают его с фактическим и исправляют разницу: упала копия — поднимут новую. Кластер состоит из нод, на которых в подах работают контейнеры; желаемое состояние лежит в etcd, приложения ставят Helm-чартами, а при нехватке памяти эвикшн переносит поды на другие ноды.',
          en: 'Kubernetes is a system that runs programs in containers across many servers and watches over them. It is configured declaratively: a file describes the desired state, such as “three copies of the booking service”, and controllers in a reconcile loop compare it with the actual state and fix the difference: a copy crashes, a new one is started. A cluster is made of nodes where containers run in pods; the desired state lives in etcd, applications are installed with Helm charts, and when memory runs short, eviction moves pods to other nodes.',
        },
        match: { ru: ['Kubernetes', 'K8s'], en: ['Kubernetes', 'K8s'] },
        related: ['declarative', 'reconcile-loop', 'chaos-engineering', 'etcd', 'helm', 'eviction'],
        screens: [
          { ru: 'Helm-чарт описывает желаемое: три копии. API-сервер хранит его в etcd, планировщик ставит поды на ноды, kubelet их запускает. Упала нода — контроллеры в петле сверки видят, что копий 2 из 3, и поднимают третью на другой ноде.', en: 'A Helm chart describes the desired state: three copies. The API server keeps it in etcd, the scheduler places pods on nodes, and kubelet runs them. When a node goes down, the controllers see 2 of 3 copies and start the third on another node.' },
        ],
        parts: { title: { ru: 'Из чего состоит', en: 'What it is made of' }, slugs: ['k8s-node', 'pod', 'etcd', 'kube-apiserver', 'kube-scheduler', 'reconcile-loop', 'kubelet', 'deployment', 'replicaset', 'eviction', 'helm'] },
        notes: {
          title: { ru: 'Петля сверки (reconcile loop): как Kubernetes держит желаемое', en: 'The reconcile loop: how Kubernetes holds the desired state' },
          items: [
            { name: { ru: '1. Желаемое', en: '1. Desired' }, text: { ru: 'в Deployment записано: три копии сервиса броней. Запись лежит в etcd.', en: 'a Deployment says: three copies of the booking service. The record lives in etcd.' } },
            { name: { ru: '2. Фактическое', en: '2. Actual' }, text: { ru: 'контроллер смотрит, сколько подов сейчас работает: например, два, потому что нода упала.', en: 'a controller looks at how many pods are running now: say two, because a node went down.' } },
            { name: { ru: '3. Разница', en: '3. Difference' }, text: { ru: 'нужно три, есть два — контроллер создаёт третий под, планировщик ставит его на живую ноду.', en: 'three are needed, two exist, so the controller creates a third pod and the scheduler places it on a healthy node.' } },
            { name: { ru: '4. Снова', en: '4. Again' }, text: { ru: 'проверка не заканчивается: контроллер сверяет желаемое с фактическим всё время, поэтому система сама возвращается к описанному.', en: 'the check never ends: the controller compares desired and actual all the time, so the system returns to the description on its own.' } },
          ],
        },
        more: { post: 'spec-reconcile-loop', label: { ru: 'Петля сверки для спек: как в Kubernetes', en: 'A reconcile loop for specs: like Kubernetes' } },
        faq: [
          { q: { ru: 'Kubernetes — что это?', en: 'What is Kubernetes?' }, a: { ru: 'Система, которая запускает программы в контейнерах на многих серверах и следит за ними.', en: 'A system that runs programs in containers across many servers and watches over them.' } },
          { q: { ru: 'Как настраивают Kubernetes?', en: 'How is Kubernetes configured?' }, a: { ru: 'Декларативно: в файле описывают желаемое состояние, например «три копии сервиса», а контроллеры в петле сверки приводят систему к нему.', en: 'Declaratively: a file describes the desired state, such as “three copies of a service”, and controllers in a reconcile loop bring the system to it.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/', label: { ru: 'Kubernetes: декларативное управление объектами', en: 'Kubernetes: declarative management of objects' } },
      },
      {
        slug: 'k8s-node',
        name: { ru: 'Нода', en: 'Node' },
        def: {
          ru: 'Нода — сервер в кластере Kubernetes, физический или виртуальный. На нодах запускаются поды, а планировщик решает, какой под на какую ноду поставить.',
          en: 'A node is a server in a Kubernetes cluster, physical or virtual. Pods run on nodes, and the scheduler decides which pod goes to which node.',
        },
        match: { ru: ['нод(?:а|ы|е|у|ой|ам|ами|ах)'], en: ['Kubernetes nodes?', 'nodes? (?:in|of) (?:a |the )?Kubernetes(?: cluster)?'] },
        related: ['kubernetes', 'pod', 'kube-scheduler', 'kubelet', 'eviction'],
        faq: [
          { q: { ru: 'Нода в Kubernetes — что это?', en: 'What is a node in Kubernetes?' }, a: { ru: 'Сервер в кластере Kubernetes, физический или виртуальный.', en: 'A server in a Kubernetes cluster, physical or virtual.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/architecture/nodes/', label: { ru: 'Kubernetes: ноды', en: 'Kubernetes: Nodes' } },
      },
      {
        slug: 'pod',
        name: { ru: 'Под', en: 'Pod' },
        def: {
          ru: 'Под — самая маленькая единица запуска в Kubernetes: группа из одного или нескольких контейнеров с общим хранилищем и сетью и описанием, как их запускать. Например, одна копия сервиса броней. Поды задуманы недолговечными и заменяемыми: их редко создают напрямую, а поручают рабочему объекту, например Deployment или Job. Под остаётся на узле, пока не завершит работу, не будет удалён, не будет вытеснен из-за нехватки ресурсов или пока не откажет узел.',
          en: 'A pod is the smallest unit that runs in Kubernetes: a group of one or more containers with shared storage and network and a specification for how to run them. For example, one copy of the booking service. Pods are designed to be ephemeral and disposable: they are rarely created directly, but through a workload resource such as a Deployment or a Job. A pod stays on its node until it finishes, is deleted, is evicted for lack of resources, or the node fails.',
        },
        match: { ru: ['поды', 'подов', 'подами', 'подах'], en: ['pods?'] },
        related: ['kubernetes', 'k8s-node', 'replicaset', 'eviction'],
        faq: [
          { q: { ru: 'Под в Kubernetes — что это?', en: 'What is a pod in Kubernetes?' }, a: { ru: 'Самая маленькая единица запуска в Kubernetes: один или несколько контейнеров, которые работают вместе.', en: 'The smallest unit that runs in Kubernetes: one or more containers working together.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/workloads/pods/', label: { ru: 'Kubernetes: поды', en: 'Kubernetes: Pods' } },
      },
      {
        slug: 'etcd',
        name: { ru: 'etcd', en: 'etcd' },
        def: {
          ru: 'etcd — надёжное распределённое хранилище «ключ — значение». В Kubernetes в нём лежат все данные кластера, в том числе описанное желаемое состояние.',
          en: 'etcd is a reliable distributed key-value store. In Kubernetes it holds all cluster data, including the described desired state.',
        },
        match: { ru: ['etcd'], en: ['etcd'] },
        related: ['kubernetes', 'kube-apiserver', 'reconcile-loop'],
        faq: [
          { q: { ru: 'etcd — что это?', en: 'What is etcd?' }, a: { ru: 'Надёжное распределённое хранилище «ключ — значение».', en: 'A reliable distributed key-value store.' } },
        ],
        source: { url: 'https://etcd.io/', label: { ru: 'etcd', en: 'etcd' } },
      },
      {
        slug: 'kube-apiserver',
        name: { ru: 'API-сервер Kubernetes', en: 'Kubernetes API server' },
        def: {
          ru: 'API-сервер Kubernetes — точка входа в кластер. Через него люди, Helm и контроллеры читают и меняют состояние, а он хранит его в etcd.',
          en: 'The Kubernetes API server is the entry point to a cluster. People, Helm and controllers read and change state through it, and it stores the state in etcd.',
        },
        match: { ru: ['kube-apiserver', 'API-сервер\\p{L}* Kubernetes'], en: ['kube-apiserver', 'Kubernetes API server'] },
        related: ['kubernetes', 'etcd', 'helm', 'reconcile-loop'],
        faq: [
          { q: { ru: 'API-сервер Kubernetes — что это?', en: 'What is the Kubernetes API server?' }, a: { ru: 'Точка входа в кластер.', en: 'The entry point to a cluster.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/overview/components/', label: { ru: 'Kubernetes: компоненты', en: 'Kubernetes: Components' } },
      },
      {
        slug: 'kube-scheduler',
        name: { ru: 'Планировщик Kubernetes', en: 'Kubernetes scheduler' },
        def: {
          ru: 'Планировщик Kubernetes — компонент, который находит поды без назначенной ноды и ставит каждый на подходящую, с учётом свободной памяти и процессора.',
          en: 'The Kubernetes scheduler is a component that finds pods with no node assigned and places each on a suitable one, taking free memory and CPU into account.',
        },
        match: { ru: ['kube-scheduler', 'планировщик\\p{L}* Kubernetes'], en: ['kube-scheduler', 'Kubernetes scheduler'] },
        related: ['kubernetes', 'pod', 'k8s-node'],
        faq: [
          { q: { ru: 'Планировщик Kubernetes — что это?', en: 'What is the Kubernetes scheduler?' }, a: { ru: 'Компонент, который находит поды без назначенной ноды и ставит каждый на подходящую, с учётом свободной памяти и процессора.', en: 'A component that finds pods with no node assigned and places each on a suitable one, taking free memory and CPU into account.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/', label: { ru: 'Kubernetes: планировщик', en: 'Kubernetes: Scheduler' } },
      },
      {
        slug: 'kubelet',
        name: { ru: 'kubelet', en: 'kubelet' },
        def: {
          ru: 'kubelet — программа на каждой ноде Kubernetes. Она следит, чтобы назначенные ноде поды и их контейнеры были запущены.',
          en: 'kubelet is a program on every Kubernetes node. It makes sure the pods assigned to the node and their containers are running.',
        },
        match: { ru: ['kubelet'], en: ['kubelet'] },
        related: ['kubernetes', 'k8s-node', 'pod'],
        faq: [
          { q: { ru: 'kubelet — что это?', en: 'What is kubelet?' }, a: { ru: 'Программа на каждой ноде Kubernetes.', en: 'A program on every Kubernetes node.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/overview/components/', label: { ru: 'Kubernetes: компоненты', en: 'Kubernetes: Components' } },
      },
      {
        slug: 'deployment',
        name: { ru: 'Deployment', en: 'Deployment' },
        seo: {
          title: { ru: 'Deployment в Kubernetes: что это и как обновляет поды', en: 'Deployment in Kubernetes: what it is, how it updates pods' },
          description: {
            ru: 'Deployment — запись в Kubernetes о версии сервиса и числе копий, например три копии сервиса броней. При обновлении старые поды сменяются новыми.',
            en: 'A Deployment is a Kubernetes record of a service version and copy count, e.g. three booking-service copies. On update, old pods are replaced in turn.',
          },
        },
        def: {
          ru: 'Deployment — запись в Kubernetes о том, какую версию сервиса запускать и сколько копий держать, например «три копии сервиса броней». При обновлении он по очереди заменяет старые поды новыми.',
          en: 'A Deployment is a Kubernetes record of which version of a service to run and how many copies to keep, such as “three copies of the booking service”. On an update it replaces old pods with new ones in turn.',
        },
        match: { ru: ['Deployment'], en: ['Deployment'] },
        exact: 'Deployment',
        related: ['kubernetes', 'replicaset', 'pod', 'reconcile-loop'],
        faq: [
          { q: { ru: 'Deployment в Kubernetes — что это?', en: 'What is a Deployment in Kubernetes?' }, a: { ru: 'Запись в Kubernetes о том, какую версию сервиса запускать и сколько копий держать, например «три копии сервиса броней».', en: 'A Kubernetes record of which version of a service to run and how many copies to keep, such as “three copies of the booking service”.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/', label: { ru: 'Kubernetes: Deployment', en: 'Kubernetes: Deployments' } },
      },
      {
        slug: 'replicaset',
        name: { ru: 'ReplicaSet', en: 'ReplicaSet' },
        def: {
          ru: 'ReplicaSet — контроллер Kubernetes, который держит заданное число одинаковых подов. Упал под — он создаёт новый, лишний — убирает.',
          en: 'A ReplicaSet is a Kubernetes controller that keeps a set number of identical pods. A pod crashes, it creates a new one; there is an extra, it removes it.',
        },
        match: { ru: ['ReplicaSet'], en: ['ReplicaSet'] },
        related: ['kubernetes', 'deployment', 'pod', 'reconcile-loop'],
        faq: [
          { q: { ru: 'ReplicaSet — что это?', en: 'What is a ReplicaSet?' }, a: { ru: 'Контроллер Kubernetes, который держит заданное число одинаковых подов.', en: 'A Kubernetes controller that keeps a set number of identical pods.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/', label: { ru: 'Kubernetes: ReplicaSet', en: 'Kubernetes: ReplicaSet' } },
      },
      {
        slug: 'eviction',
        name: { ru: 'Эвикшн', en: 'Eviction' },
        aka: { ru: 'выселение подов, «эвиктить»', en: 'evicting pods' },
        def: {
          ru: 'Эвикшн — выселение подов с ноды Kubernetes: система завершает поды, например когда на ноде кончаются память или диск. Контроллер замечает нехватку копий и поднимает их заново на другой ноде. На жаргоне говорят «эвиктить»: «под эвиктнули» значит, что Kubernetes выселил его с ноды.',
          en: 'Eviction is the removal of pods from a Kubernetes node: the system terminates pods, for example when the node runs low on memory or disk. A controller notices the missing copies and starts them again on another node. In jargon this is “to evict”: “the pod got evicted” means Kubernetes removed it from its node.',
        },
        match: { ru: ['эвикшн\\p{L}*', 'эвикт\\p{L}*', 'выселени\\p{L}* под\\p{L}*'], en: ['evictions?', 'evict(?:s|ed|ing)?', 'evicted pods?'] },
        related: ['kubernetes', 'k8s-node', 'pod', 'replicaset', 'kubelet', 'reconcile-loop', 'chaos-engineering'],
        notes: {
          title: { ru: 'Когда под эвиктят', en: 'When a pod gets evicted' },
          items: [
            { name: { ru: 'Нехватка на ноде', en: 'Node pressure' }, text: { ru: 'на ноде кончаются память или диск, и kubelet сам выселяет часть подов, чтобы нода не упала целиком. Первыми уходят поды, которые берут больше, чем просили.', en: 'a node runs low on memory or disk, and kubelet evicts some pods on its own so the whole node does not go down. Pods using more than they asked for go first.' } },
            { name: { ru: 'По запросу', en: 'On request' }, text: { ru: 'ноду выводят на обслуживание командой kubectl drain: она эвиктит поды по очереди и аккуратно завершает каждый.', en: 'a node is taken out for maintenance with kubectl drain: it evicts pods one by one and shuts each down gracefully.' } },
            { name: { ru: 'Что дальше', en: 'What happens next' }, text: { ru: 'эвикт сам ничего не поднимает: новую копию на другой ноде создаёт контроллер в петле сверки, потому что копий стало меньше, чем описано.', en: 'eviction itself starts nothing: a controller in the reconcile loop creates a new copy on another node, because there are fewer copies than described.' } },
          ],
        },
        faq: [
          { q: { ru: 'Эвикшн в Kubernetes — что это?', en: 'What is eviction in Kubernetes?' }, a: { ru: 'Выселение подов с ноды Kubernetes: система завершает поды, например когда на ноде кончаются память или диск.', en: 'The removal of pods from a Kubernetes node: the system terminates pods, for example when the node runs low on memory or disk.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/', label: { ru: 'Kubernetes: выселение при нехватке ресурсов', en: 'Kubernetes: Node-pressure eviction' } },
      },
      {
        slug: 'helm',
        name: { ru: 'Helm', en: 'Helm' },
        seo: {
          title: { ru: 'Helm: что это — менеджер пакетов для Kubernetes, чарты', en: 'What is Helm: the Kubernetes package manager and charts' },
          description: {
            ru: 'Helm ставит приложения в Kubernetes одной командой: чарт с шаблонами и values.yaml становится релизом. Установка, обновление, helm rollback.',
            en: 'Helm installs apps into Kubernetes with one command: a chart of templates and values.yaml becomes a release. Install, upgrade, helm rollback.',
          },
        },
        def: {
          ru: 'Helm — менеджер пакетов для Kubernetes. Чарт — набор файлов, который описывает связанную группу ресурсов Kubernetes: шаблоны, значения по умолчанию в `values.yaml` и описание в `Chart.yaml`. Установка чарта создаёт релиз с именем, например `helm install happy-panda bitnami/wordpress`; настройки переопределяют файлом (`-f`) или флагом `--set`. Команда `helm upgrade` меняет только изменившееся, а при каждой установке, обновлении и откате номер ревизии релиза растёт на единицу, поэтому `helm rollback happy-panda 1` возвращает релиз к прежнему состоянию.',
          en: 'Helm is the package manager for Kubernetes. A chart is a collection of files that describes a related set of Kubernetes resources: templates, default values in `values.yaml` and a description in `Chart.yaml`. Installing a chart creates a named release, for example `helm install happy-panda bitnami/wordpress`; settings are overridden with a file (`-f`) or the `--set` flag. `helm upgrade` changes only what differs, and every install, upgrade and rollback raises the release revision number by one, so `helm rollback happy-panda 1` returns the release to its earlier state.',
        },
        match: { ru: ['Helm-чарт\\p{L}*', 'Helm', 'хельм\\p{L}*'], en: ['Helm charts?', 'Helm'] },
        exact: 'Helm',
        related: ['kubernetes', 'deployment', 'kube-apiserver', 'declarative'],
        faq: [
          { q: { ru: 'Helm — что это?', en: 'What is Helm?' }, a: { ru: 'Менеджер пакетов для Kubernetes: ставит и обновляет приложение из чарта одной командой и умеет откатить релиз к прежней ревизии.', en: 'The package manager for Kubernetes: it installs and upgrades an application from a chart with one command and can roll a release back to an earlier revision.' } },
        ],
        source: { url: 'https://helm.sh/', label: { ru: 'Helm', en: 'Helm' } },
      },
      {
        slug: 'reconcile-loop',
        name: { ru: 'Петля сверки', en: 'Reconcile loop' },
        aka: { ru: 'как в Kubernetes', en: 'as in Kubernetes' },
        def: {
          ru: 'Петля сверки — цикл, в котором система постоянно сравнивает желаемое состояние с фактическим и приводит второе к первому. Так работает Kubernetes: в манифестах или Helm-чарте описано, какие сервисы должны быть запущены, а контроллер раз за разом сверяет это с кластером и поднимает недостающее. В Spec-Driven Development то же самое: желаемое — спека, фактическое — код, а приводит код к спеке агент.',
          en: 'A reconcile loop is a loop in which a system keeps comparing the desired state with the actual one and brings the second to the first. Kubernetes works this way: manifests or a Helm chart describe which services must run, and a controller keeps checking that against the cluster and starts what is missing. Spec-Driven Development is the same: the desired state is the spec, the actual one is the code, and the agent brings the code to the spec.',
        },
        match: { ru: ['петл\\p{L}* сверки', 'reconcile loop'], en: ['reconcile loops?', 'reconciliation loops?'] },
        related: ['spec-driven-development', 'human-in-the-loop'],
        faq: [
          { q: { ru: 'Петля сверки — что это?', en: 'What is a reconcile loop?' }, a: { ru: 'Цикл, в котором система постоянно сравнивает желаемое состояние с фактическим и приводит второе к первому.', en: 'A loop where a system keeps comparing the desired state with the actual one and brings the actual state in line.' } },
          { q: { ru: 'Где работает петля сверки?', en: 'Where does a reconcile loop run?' }, a: { ru: 'Например, в Kubernetes: в манифестах описано, какие сервисы должны работать, а контроллеры их поднимают.', en: 'For example, in Kubernetes: manifests describe which services must run, and controllers bring them up.' } },
        ],
        source: { url: 'https://kubernetes.io/docs/concepts/architecture/controller/', label: { ru: 'Kubernetes: контроллеры', en: 'Kubernetes: Controllers' } },
        compare: {
          title: { ru: 'Reconcile loop: Kubernetes и агент', en: 'Reconcile loop: Kubernetes and the agent' },
          head: { ru: ['Kubernetes', 'Spec-Driven Development'], en: ['Kubernetes', 'Spec-Driven Development'] },
          rows: [
            { ru: ['Желаемое', 'манифесты, Helm-чарт', 'спека'], en: ['Desired', 'manifests, a Helm chart', 'the spec'] },
            { ru: ['Фактическое', 'сервисы в кластере', 'код в репозитории'], en: ['Actual', 'services in the cluster', 'code in the repository'] },
            { ru: ['Кто сверяет', 'контроллер', 'агент'], en: ['Who compares', 'a controller', 'the agent'] },
            { ru: ['Что делает при расхождении', 'поднимает или убирает поды', 'правит код, пока тесты и спека не сойдутся'], en: ['What it does on a mismatch', 'starts or removes pods', 'edits code until tests and spec agree'] },
            { ru: ['Как менять систему', 'правят манифест, не кластер', 'правят спеку, не код'], en: ['How to change the system', 'edit the manifest, not the cluster', 'edit the spec, not the code'] },
          ],
        },
      },
    ],
  },
  {
    slug: 'testing',
    icon: 'tests',
    name: { ru: 'Тестирование', en: 'Testing' },
    hint: { ru: 'Автоматические тесты, движки и проверка самих тестов', en: 'Automated tests, frameworks and checking the tests themselves' },
    group: { id: 'quality', name: { ru: 'Качество и тестирование', en: 'Quality and testing' } },
    terms: [
      {
        slug: 'automated-test',
        name: { ru: 'Автоматический тест', en: 'Automated test' },
        aka: { ru: 'автотест, Jest, Vitest, QUnit', en: 'autotest, Jest, Vitest, QUnit' },
        def: {
          ru: 'Автоматический тест — короткая программа, которая запускает код с заданным входом и сверяет результат с ожидаемым. Её пишут один раз, а запускают после каждой правки, и если правка сломала работавшее, тест падает. Движки вроде Jest, Vitest и QUnit запускают такие тесты для кода на JavaScript. Тест ловит только то, что вы заранее придумали проверить, поэтому его дополняют моделями правил и проверкой самих тестов.',
          en: 'An automated test is a short program that runs code with a given input and compares the result with the expected one. It is written once and run after every edit, and if an edit broke something that worked, the test fails. Engines such as Jest, Vitest and QUnit run such tests for JavaScript code. A test catches only what you thought of checking in advance, so it is complemented by models of rules and by checking the tests themselves.',
        },
        match: { ru: ['автоматическ\\p{L}* тест\\p{L}*', 'автотест\\p{L}*', 'тестов\\p{L}* движк\\p{L}*'], en: ['automated tests?', 'autotests?', 'test engines?', 'test frameworks?'] },
        related: ['qunit', 'jest', 'vitest', 'mutation-testing', 'checks', 'quint', 'test-case', 'regression-testing', 'smoke-testing', 'e2e-test', 'flaky-test', 'mock'],
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем Quint отличается от QUnit, Jest и TLA+', en: 'How Quint differs from QUnit, Jest and TLA+' } }],
        faq: [
          { q: { ru: 'Что такое автотест?', en: 'What is an automated test?' }, a: { ru: 'Короткая программа, которая запускает код с заданным входом и сверяет результат с ожидаемым после каждой правки.', en: 'A short program that runs code with a given input and compares the result with the expected one after every change.' } },
          { q: { ru: 'Чего автотест не поймает?', en: 'What will an automated test miss?' }, a: { ru: 'Тест ловит только то, что вы заранее придумали проверить, поэтому его дополняют моделями правил и проверкой самих тестов.', en: 'A test catches only what you thought to check in advance, so it is complemented with rule models and checks of the tests themselves.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Test_automation', label: { ru: 'Википедия: автоматизация тестирования', en: 'Wikipedia: Test automation' } },
      },
      {
        slug: 'pure-function',
        name: { ru: 'Чистая функция (pure function)', en: 'Pure function' },
        aka: { ru: 'чистые функции, функция без побочных эффектов', en: 'pure functions, function without side effects' },
        def: {
          ru: 'Чистая функция — функция, результат которой зависит только от её входных данных и которая ничего не читает и не меняет снаружи: не обращается к базе, сети, файлам, часам и случайным числам. На одни и те же входные данные она всегда отвечает одинаково, поэтому её проверяют юнит-тестом без моков: подали вход, сравнили результат с ожидаемым. Пример: расчёт скидки от суммы заказа чистый, а функция, которая берёт скидку из базы или записывает заказ, нечистая. Реальный код редко состоит из одних чистых функций, поэтому чистую часть логики отделяют от частей, которые общаются с внешним миром.',
          en: 'A pure function is a function whose result depends only on its input and which reads and changes nothing outside: it touches no database, network, files, clock or random numbers. For the same input it always answers the same way, so it is checked with a unit test without mocks: feed the input, compare the result with the expected one. Example: a discount calculated from the order amount is pure, while a function that takes the discount from a database or saves the order is impure. Real code rarely consists of pure functions alone, so the pure part of the logic is separated from the parts that talk to the outside world.',
        },
        match: { ru: ['чист\\p{L}* функци\\p{L}*'], en: ['pure functions?'] },
        related: ['unit-test', 'mock', 'automated-test', 'tech-debt', 'e2e-test'],
        faq: [
          { q: { ru: 'Чистая функция — что это?', en: 'What is a pure function?' }, a: { ru: 'Функция, результат которой зависит только от входных данных и которая ничего не читает и не меняет снаружи.', en: 'A function whose result depends only on its input and which reads and changes nothing outside.' } },
          { q: { ru: 'Чем чистая функция отличается от нечистой?', en: 'How is a pure function different from an impure one?' }, a: { ru: 'Нечистая функция зависит от того, что лежит вне её входных данных (база, время, случайное число), или меняет это (запись в базу, файл, письмо). Поэтому её результат может отличаться между запусками.', en: 'An impure function depends on something outside its input (a database, the time, a random number) or changes it (a write to a database, a file, an email). So its result may differ between runs.' } },
          { q: { ru: 'Почему чистые функции удобны для тестов?', en: 'Why are pure functions easy to test?' }, a: { ru: 'Им не нужны моки и стенд: тест подаёт вход и сравнивает результат с ожидаемым за миллисекунды, и результат не зависит от порядка запусков.', en: 'They need no mocks and no stand: a test feeds the input and compares the result with the expected one in milliseconds, and the result does not depend on the order of runs.' } },
          { q: { ru: 'Как получить больше чистых функций?', en: 'How do you get more pure functions?' }, a: { ru: 'Отделить вычисления от обращений во внешний мир: сначала собрать данные, затем передать их в чистую функцию и только потом записать результат.', en: 'Separate the computation from the calls to the outside world: first gather the data, then pass it to a pure function and only then save the result.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Pure_function', label: { ru: 'Википедия: чистая функция', en: 'Wikipedia: Pure function' } },
        seo: {
          title: { ru: 'Чистая функция: что это и почему её легко тестировать', en: 'Pure function: what it is and why it is easy to test' },
          description: {
            ru: 'Чистая функция зависит только от входных данных и ничего не меняет снаружи. Чем она отличается от нечистой и почему такие функции проверяют юнит-тестами без моков.',
            en: 'A pure function depends only on its input and changes nothing outside. How it differs from an impure one and why such functions are unit-tested without mocks.',
          },
        },
      },
      {
        slug: 'unit-test',
        name: { ru: 'Юнит-тест (unit test)', en: 'Unit test' },
        aka: { ru: 'модульный тест, юнит тест, unit test, модульное тестирование', en: 'unit testing, module test' },
        def: {
          ru: 'Юнит-тест (модульный тест) — автоматическая проверка одной небольшой части кода (функции, класса или модуля) отдельно от остальной системы: тест подаёт на вход заранее выбранные данные и сравнивает результат с ожидаемым. Чаще всего юнит-тестами покрывают чистые функции, то есть функции без зависимостей: они не обращаются к базе, сети и файлам и при одинаковых входных данных всегда возвращают один и тот же результат, поэтому тест выполняется за миллисекунды. Граница размытая: из-за накопленного технического долга чистых функций в реальном коде мало, и проверяемая часть нередко обращается к базе или сети. Тогда её зависимости заменяют моками, и юнит-тест остаётся быстрым. Юнит-тесты работают на уровне приложения: они проверяют код внутри одной программы, а её взаимодействие с другими системами проверяют E2E-тесты. Пример: функцию расчёта скидки проверяют на нескольких суммах, не запуская магазин целиком. Юнит-тестов в проекте обычно больше всего: они быстрые и точно показывают, в какой части кода ошибка.',
          en: 'A unit test is an automated check of one small piece of code (a function, a class or a module) separately from the rest of the system: the test feeds in pre-chosen input and compares the result with the expected one. Unit tests most often cover pure functions, that is, functions with no dependencies: they touch no database, network or files and always return the same result for the same input, so the test runs in milliseconds. The border is blurry: because of accumulated technical debt, real code has few pure functions, and the part under test often calls a database or a network. Then its dependencies are replaced with mocks and the unit test stays fast. Unit tests work at the application level: they check code inside one program, while its interaction with other systems is checked by E2E tests. Example: a discount function is checked on several amounts without starting the whole shop. A project usually has the most unit tests: they are fast and show exactly which part of the code is faulty.',
        },
        match: { ru: ['юнит[- ]?тест\\p{L}*', 'модульн\\p{L}* тест\\p{L}*', 'unit[- ]?test\\p{L}*'], en: ['unit tests?', 'unit testing'] },
        related: ['automated-test', 'mock', 'e2e-test', 'test-case', 'smoke-testing', 'regression-testing', 'flaky-test'],
        faq: [
          { q: { ru: 'Юнит-тест — что это?', en: 'What is a unit test?' }, a: { ru: 'Автоматическая проверка одной небольшой части кода отдельно от остальной системы: входные данные подаются заранее, результат сверяется с ожидаемым.', en: 'An automated check of one small piece of code separately from the rest of the system: the input is given in advance and the result is compared with the expected one.' } },
          { q: { ru: 'Чем юнит-тест отличается от E2E-теста?', en: 'How is a unit test different from an E2E test?' }, a: { ru: 'Юнит-тест проверяет одну часть кода и выполняется за миллисекунды. E2E-тест проверяет цепочку сценариев через несколько систем, идёт долго и запускается на стенде.', en: 'A unit test checks one part of the code and runs in milliseconds. An E2E test checks a chain of scenarios across several systems, is slow and runs on a stand.' } },
          { q: { ru: 'Что такое чистая функция и при чём здесь юнит-тесты?', en: 'What is a pure function and how does it relate to unit tests?' }, a: { ru: 'Чистая функция не содержит зависимостей: не обращается к базе, сети и файлам и на одинаковые входные данные отвечает одинаково. Её проще всего покрыть юнит-тестом, моки не нужны.', en: 'A pure function has no dependencies: it touches no database, network or files and answers the same way for the same input. It is the easiest to cover with a unit test, and no mocks are needed.' } },
          { q: { ru: 'Зачем в юнит-тестах моки?', en: 'Why do unit tests use mocks?' }, a: { ru: 'Чистых функций в реальном коде часто мало из-за технического долга, и проверяемая часть обращается к базе, сети или чужому сервису. Мок заменяет эти зависимости, чтобы результат зависел только от самой части и тест оставался быстрым.', en: 'Real code often has few pure functions because of technical debt, and the part under test calls a database, a network or a third-party service. A mock replaces those dependencies so that the result depends only on the part itself and the test stays fast.' } },
          { q: { ru: 'Кто пишет юнит-тесты?', en: 'Who writes unit tests?' }, a: { ru: 'Обычно разработчик, который пишет проверяемый код, одновременно с ним или до него.', en: 'Usually the developer who writes the code under test, alongside it or before it.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Unit_testing', label: { ru: 'Википедия: модульное тестирование (unit testing)', en: 'Wikipedia: Unit testing' } },
        seo: {
          title: { ru: 'Юнит-тест: что это, зачем нужны моки и чем он отличается от E2E-теста', en: 'Unit test: what it is, why mocks are used and how it differs from an E2E test' },
          description: {
            ru: 'Юнит-тест проверяет одну небольшую часть кода отдельно от системы и выполняется за миллисекунды. Пример с расчётом скидки и отличие от E2E-теста.',
            en: 'A unit test checks one small piece of code in isolation and runs in milliseconds. A discount example and how it differs from an E2E test.',
          },
        },
      },
      {
        slug: 'e2e-test',
        name: { ru: 'E2E-тест', en: 'End-to-end test' },
        aka: { ru: 'e2e, end-to-end, сквозной тест, сквозное тестирование', en: 'E2E test, end-to-end testing, system test' },
        def: {
          ru: 'E2E-тест (end-to-end, «от края до края») — проверка, что несколько сценариев работают верно вместе, в том числе на стыках: цепочка идёт от первого действия пользователя до последнего результата через все части и системы, которые в ней участвуют. Чаще всего эти системы принадлежат разным командам, и тест ловит то, что видно только на стыках: например, данные одной системы не подходят другой. Пример: в интернет-магазине заказ создаёт одна команда, оплату принимает вторая, склад ведёт третья; E2E-тест оформляет заказ и проверяет, что он оплачен и дошёл до склада. Системы в такой цепочке обычно соответствуют ограниченным контекстам предметной области (заказы, оплата, склад), у каждого свой язык и своя команда, а стыки лежат на границах контекстов. В частном случае стыки лежат внутри одной команды — между людьми или сервисами. Юнит-тест проверяет одну маленькую часть кода, смоук-тест быстро убеждается, что главное запускается, а E2E-тест идёт долго и охватывает всю цепочку, поэтому таких тестов меньше и запускают их на стенде.',
          en: 'An end-to-end (E2E) test checks that several scenarios work correctly together, including at the joints: the chain runs from a user’s first action to the final result through every part and system involved. Most often those systems belong to different teams, and the test catches what shows only at the joints, for example one system’s data does not fit another. Example: in an online shop one team creates the order, a second takes the payment, a third runs the warehouse; the E2E test places an order and checks that it was paid and reached the warehouse. The systems in such a chain usually correspond to bounded contexts of the business domain (orders, payment, warehouse), each with its own language and its own team, and the joints lie on the borders between contexts. In a narrower case the joints lie inside one team, between people or services. A unit test checks one small piece of code, a smoke test quickly confirms that the main things start, while an E2E test is slow and covers the whole chain, so there are fewer of them and they run on a stand.',
        },
        match: { ru: ['e2e[- ]тест\\p{L}*', 'сквозн\\p{L}* тест\\p{L}*', 'сквозн\\p{L}* тестировани\\p{L}*', 'e2e', 'end-to-end'], en: ['end-to-end tests?', 'end-to-end testing', 'e2e', 'system testing'] },
        related: ['unit-test', 'automated-test', 'smoke-testing', 'regression-testing', 'critical-path', 'test-stand', 'flaky-test', 'mock', 'qa'],
        faq: [
          { q: { ru: 'E2E-тест — что это?', en: 'What is an end-to-end (E2E) test?' }, a: { ru: 'Проверка, что несколько сценариев работают верно вместе и на стыках: цепочка целиком, часто через системы разных команд.', en: 'A check that several scenarios work correctly together and at the joints: the whole chain, often across systems of different teams.' } },
          { q: { ru: 'Чем E2E-тест отличается от юнит-теста?', en: 'How is an end-to-end test different from a unit test?' }, a: { ru: 'Юнит-тест проверяет одну маленькую часть кода и работает быстро. E2E-тест проверяет цепочку целиком, он медленнее и чаще ломается по посторонним причинам.', en: 'A unit test checks one small piece of code and is fast. An end-to-end test checks the whole chain together; it is slower and more often breaks for unrelated reasons.' } },
          { q: { ru: 'Чем E2E-тест отличается от смоук-теста?', en: 'How is an end-to-end test different from a smoke test?' }, a: { ru: 'Смоук-тест быстро проверяет, что главное запускается. E2E-тест подробно проходит цепочку сценариев вместе со стыками.', en: 'A smoke test quickly checks that the main things start. An end-to-end test goes through a chain of scenarios in detail, joints included.' } },
          { q: { ru: 'Где запускают E2E-тесты?', en: 'Where are end-to-end tests run?' }, a: { ru: 'На стенде, который собран как рабочая система, часто на препроде перед выкладкой.', en: 'On a stand that is built like the live system, often on staging before a release.' } },
          { q: { ru: 'Как E2E-тест связан с ограниченными контекстами?', en: 'How is an E2E test related to bounded contexts?' }, a: { ru: 'Каждая система в цепочке обычно отвечает за свой ограниченный контекст предметной области, например заказы, оплату или склад. E2E-тест проходит сквозь эти контексты и проверяет их границы: слова и данные одного контекста должны правильно переводиться на язык соседнего.', en: 'Each system in the chain usually owns its own bounded context of the business domain, for example orders, payment or warehouse. An E2E test runs through these contexts and checks their borders: the words and data of one context must be translated correctly into the language of its neighbour.' } },
          { q: { ru: 'Кто отвечает за E2E-тест, если систем несколько команд?', en: 'Who owns an E2E test when several teams are involved?' }, a: { ru: 'Стык принадлежит всем его сторонам, поэтому команды заранее договариваются, кто поддерживает тест и кто чинит его, когда он падает.', en: 'A joint belongs to everyone on it, so the teams agree in advance who maintains the test and who fixes it when it fails.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/System_testing', label: { ru: 'Википедия: системное тестирование (end-to-end)', en: 'Wikipedia: System testing (end-to-end)' } },
        seo: {
          title: { ru: 'E2E-тест: что это и чем отличается от юнит-теста', en: 'End-to-end (E2E) test: what it is and how it differs from a unit test' },
          description: {
            ru: 'E2E-тест проверяет, что несколько сценариев вместе и на стыках систем работают верно, часто у разных команд. Чем он отличается от юнит-теста и смоук-теста и где его запускают.',
            en: 'An E2E test checks that several scenarios work together and at the joints between systems, often owned by different teams. How it differs from unit and smoke tests, and where it runs.',
          },
        },
      },
      {
        slug: 'smoke-testing',
        name: { ru: 'Смоук-тест', en: 'Smoke testing' },
        aka: { ru: 'смоук тестирование, дымовое тестирование, smoke test, sanity-тест, build verification test', en: 'smoke test, sanity test, build verification test, BVT' },
        def: {
          ru: 'Смоук-тест (дымовое тестирование) — быстрая проверка самого главного после сборки или выкладки: запускается ли программа и проходит ли критический путь, то есть главная цепочка действий пользователя. Пример: после выкладки магазина открыть главную, войти, положить товар в корзину и оплатить; если что-то не работает, дальше можно не проверять, версию возвращают. Название пришло из электроники: включили плату, и если пошёл дым, дальше смотреть незачем. Такая проверка занимает минуты и обычно автоматизирована.',
          en: 'Smoke testing is a quick check of the most important things after a build or release: does the program start and does the critical path work, the main chain of a user’s actions. Example: after releasing a shop, open the home page, sign in, put an item in the cart and pay; if something fails, there is no point testing further and the version is rolled back. The name comes from electronics: power on the board, and if smoke appears, there is nothing more to look at. Such a check takes minutes and is usually automated.',
        },
        match: { ru: ['смоук[- ]тест\\p{L}*', 'смоук\\p{L}*', 'smoke[- ]?test\\p{L}*', 'дымов\\p{L}* тест\\p{L}*'], en: ['smoke tests?', 'smoke testing', 'build verification tests?'] },
        related: ['critical-path', 'regression-testing', 'e2e-test', 'automated-test', 'preprod', 'ci-cd', 'test-case', 'qc'],
        faq: [
          { q: { ru: 'Что такое смоук-тест?', en: 'What is a smoke test?' }, a: { ru: 'Быстрая проверка главного после сборки или выкладки: запускается ли программа и работают ли ключевые функции.', en: 'A quick check of the main things after a build or release: does the program start and do the key functions work.' } },
          { q: { ru: 'Почему «смоук», то есть дым?', en: 'Why “smoke”?' }, a: { ru: 'Название пришло из электроники: плату включают и смотрят, не пошёл ли дым. Если пошёл, дальнейшая проверка не нужна.', en: 'The name comes from electronics: you power on a board and see whether smoke appears. If it does, further testing is pointless.' } },
          { q: { ru: 'Чем смоук отличается от регрессии?', en: 'How is smoke testing different from regression?' }, a: { ru: 'Смоук проверяет только главное и занимает минуты, регрессия проходит по всему, что работало раньше. Смоук отвечает «стоит ли тестировать дальше», регрессия — «не сломалось ли старое».', en: 'Smoke checks only the main things and takes minutes, while regression covers everything that worked before. Smoke answers “is it worth testing further”, regression answers “did the old things break”.' } },
          { q: { ru: 'Чем смоук отличается от e2e?', en: 'How is smoke testing different from e2e?' }, a: { ru: 'Смоук широкий и поверхностный: проверяет, что главные части живы. Сквозной тест глубокий: проходит один путь пользователя от начала до конца.', en: 'Smoke is wide and shallow: it checks that the main parts are alive. An end-to-end test is deep: it walks one user path from start to finish.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Smoke_testing_(software)', label: { ru: 'Википедия: Smoke testing', en: 'Wikipedia: Smoke testing (software)' } },
        seo: {
          title: { ru: 'Смоук-тест (smoke testing): что это и когда запускать после выкладки', en: 'What is smoke testing: a quick check after release, vs regression and end-to-end' },
          description: {
            ru: 'Смоук-тест — быстрая проверка главного после выкладки: запускается ли программа и работают ли основные пути. Чем отличается от регрессии и сквозного теста.',
            en: 'Smoke testing is a quick check of the main paths right after a release. What it covers, when to run it and how it differs from regression and end-to-end tests.',
          },
        },
        compare: {
          title: { ru: 'Смоук, регрессия и E2E-тест', en: 'Smoke, regression and end-to-end tests' },
          head: { ru: ['Смоук', 'Регрессия', 'E2E-тест'], en: ['Smoke', 'Regression', 'End-to-end (e2e)'] },
          headSlugs: ['smoke-testing', 'regression-testing', 'e2e-test'],
          rows: [
            { ru: ['Цель', 'понять, стоит ли проверять дальше', 'убедиться, что старое не сломалось', 'пройти путь пользователя целиком'], en: ['Goal', 'decide whether to test further', 'make sure old things did not break', 'walk a whole user path'] },
            { ru: ['Когда', 'сразу после сборки или выкладки', 'после правок, ночью, перед релизом', 'перед релизом и после него'], en: ['When', 'right after a build or release', 'after changes, overnight, before release', 'before and after release'] },
            { ru: ['Объём', 'малый: только главное', 'большой: всё, что работало', 'малый или средний: ключевые пути насквозь'], en: ['Scope', 'small: only the main things', 'large: everything that worked', 'small to medium: key paths end to end'] },
            { ru: ['Кто', 'автотест или тестировщик, минуты', 'в основном автотесты', 'автотесты или QA'], en: ['Who', 'automated test or tester, minutes', 'mostly automated tests', 'automated tests or QA'] },
          ],
        },
      },
      {
        slug: 'regression-testing',
        name: { ru: 'Регрессионное тестирование', en: 'Regression testing' },
        aka: { ru: 'регрессия, регрессионный тест, регресс', en: 'regression test, regression suite' },
        def: {
          ru: 'Регрессионное тестирование — повторная проверка того, что уже работало, после правки: убедиться, что новое изменение не сломало старое. Пример: в магазине добавили скидки, а регрессия снова проходит оформление заказа и оплату, ведь их могли задеть. Набор таких проверок растёт с каждым найденным багом, поэтому его автоматизируют: автотесты гоняют после каждой правки или ночью. Падение теста, который раньше проходил, называют регрессией.',
          en: 'Regression testing is rechecking what already worked after a change, to make sure the new change did not break the old. Example: a shop adds discounts, and the regression run goes through checkout and payment again, since they might have been touched. The set of such checks grows with every bug found, so it is automated: automated tests run after every change or overnight. A test that passed before and now fails signals a regression.',
        },
        match: { ru: ['регрессионн\\p{L}* тест\\p{L}*', 'регрессионн\\p{L}* прогон\\p{L}*'], en: ['regression tests?', 'regression testing', 'regression suites?'] },
        related: ['automated-test', 'smoke-testing', 'e2e-test', 'flaky-test', 'ci-cd', 'test-case', 'qc'],
        faq: [
          { q: { ru: 'Что такое регрессионное тестирование?', en: 'What is regression testing?' }, a: { ru: 'Повторная проверка уже работавшего после правки, чтобы убедиться, что новое изменение ничего не сломало.', en: 'Rechecking what already worked after a change to make sure the new change broke nothing.' } },
          { q: { ru: 'Когда запускать регрессию?', en: 'When should regression run?' }, a: { ru: 'После каждой правки, если набор быстрый, и ночью или перед выкладкой, если он большой. Чем чаще, тем раньше видно поломку.', en: 'After every change if the set is fast, and overnight or before release if it is large. The more often, the sooner a break shows.' } },
          { q: { ru: 'Чем регрессия отличается от смоук-теста?', en: 'How is regression different from smoke testing?' }, a: { ru: 'Смоук быстро проверяет только главное, чтобы понять, стоит ли идти дальше. Регрессия проходит по всему, что работало раньше, и занимает дольше.', en: 'Smoke testing quickly checks only the main things to decide whether to go on. Regression covers everything that worked before and takes longer.' } },
          { q: { ru: 'Регрессию можно автоматизировать?', en: 'Can regression be automated?' }, a: { ru: 'Да, это главное место для автотестов: набор повторяется много раз. Флакующие тесты, которые падают без причины, портят доверие к такому набору.', en: 'Yes, it is the main place for automated tests: the set repeats many times. Flaky tests that fail for no reason erode trust in such a set.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Regression_testing', label: { ru: 'Википедия: Regression testing', en: 'Wikipedia: Regression testing' } },
        seo: {
          title: { ru: 'Регрессионное тестирование: что это и чем отличается от смоук-теста', en: 'What is regression testing: how it differs from smoke and end-to-end tests' },
          description: {
            ru: 'Регрессионное тестирование проверяет, что новая правка не сломала работавшее. Когда его запускать и чем оно отличается от смоук-теста и сквозного теста.',
            en: 'Regression testing checks that a new change did not break what worked. When to run it and how it differs from smoke and end-to-end tests.',
          },
        },
        compare: {
          title: { ru: 'Смоук, регрессия и E2E-тест', en: 'Smoke, regression and end-to-end tests' },
          head: { ru: ['Смоук', 'Регрессия', 'E2E-тест'], en: ['Smoke', 'Regression', 'End-to-end (e2e)'] },
          headSlugs: ['smoke-testing', 'regression-testing', 'e2e-test'],
          rows: [
            { ru: ['Цель', 'понять, стоит ли проверять дальше', 'убедиться, что старое не сломалось', 'пройти путь пользователя целиком'], en: ['Goal', 'decide whether to test further', 'make sure old things did not break', 'walk a whole user path'] },
            { ru: ['Когда', 'сразу после сборки или выкладки', 'после правок, ночью, перед релизом', 'перед релизом и после него'], en: ['When', 'right after a build or release', 'after changes, overnight, before release', 'before and after release'] },
            { ru: ['Объём', 'малый: только главное', 'большой: всё, что работало', 'малый или средний: ключевые пути насквозь'], en: ['Scope', 'small: only the main things', 'large: everything that worked', 'small to medium: key paths end to end'] },
            { ru: ['Кто', 'автотест или тестировщик, минуты', 'в основном автотесты', 'автотесты или QA'], en: ['Who', 'automated test or tester, minutes', 'mostly automated tests', 'automated tests or QA'] },
          ],
        },
      },
      {
        slug: 'mutation-testing',
        name: { ru: 'Мутационное тестирование', en: 'Mutation testing' },
        aka: { ru: 'испорченная копия', en: 'a deliberately broken copy' },
        def: {
          ru: 'Мутационное тестирование — способ проверить сами проверки: человек или агент нарочно портит копию кода или модели, например убирает одно условие, и смотрит, заметят ли это автоматические тесты и правила. Если порча прошла незамеченной, проверка ничего не проверяет. В моделях на Quint такие копии называют мутантами.',
          en: 'Mutation testing is a way to test the checks themselves: a person or an agent deliberately breaks a copy of the code or model, for example removes one condition, and sees whether tests and rules notice it. If the defect passes unnoticed, the check checks nothing. In Quint models such copies are called mutants.',
        },
        match: { ru: ['испорченн\\p{L}* коп\\p{L}*', 'мутационн\\p{L}* тестировани\\p{L}*', 'mutation testing'], en: ['mutation testing', 'broken cop(?:y|ies)'] },
        related: ['automated-test', 'qunit', 'model-checking', 'quint'],
        more: { post: 'quint-models-find-races', label: { ru: 'Проверка проверок в моделях на Quint', en: 'Checking the checks in Quint models' } },
        faq: [
          { q: { ru: 'Мутационное тестирование — что это?', en: 'What is mutation testing?' }, a: { ru: 'Способ проверить сами проверки: копию кода нарочно портят и смотрят, заметят ли это тесты.', en: 'A way to check the checks themselves: a copy of the code is broken on purpose to see whether the tests notice.' } },
          { q: { ru: 'Что значит, если порча прошла незамеченной?', en: 'What does it mean if the break goes unnoticed?' }, a: { ru: 'Тесты этот случай не проверяют, и их нужно дополнить.', en: 'The tests do not cover this case and need to be extended.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Mutation_testing', label: { ru: 'Википедия: мутационное тестирование', en: 'Wikipedia: Mutation testing' } },
      },
      {
        slug: 'mock',
        name: { ru: 'Мок (mock)', en: 'Mock' },
        aka: { ru: 'заглушка, mock-объект, стаб, фейк, имитация зависимости', en: 'mock object, stub, fake, test double' },
        def: {
          ru: 'Мок (заглушка) — имитация настоящей зависимости, например базы данных или чужого сервиса оплаты, которую подставляют в тест или на стенд вместо настоящей. Система обращается к ней как к настоящей, а она отвечает заранее заготовленными ответами, поэтому тест быстрый, бесплатный и не трогает чужие данные. Например, вместо реальной оплаты картой мок всегда отвечает «оплачено». Чаще всего моки встречаются в юнит-тестах, где ими заменяют зависимости проверяемой части. Слово «мок» часто используют для любой такой имитации, хотя в строгом смысле у неё есть разновидности. Моки пишут вручную под конкретный тест или берут готовые: стандартные средства есть почти в каждом языке. Например, модуль unittest.mock входит в стандартную библиотеку Python, а WireMock имитирует HTTP-сервисы.',
          en: 'A mock is an imitation of a real dependency, such as a database or a third-party payment service, that is plugged into a test or onto a stand in place of the real one. The system calls it as if it were real, and it replies with prepared answers, so the test is fast, free and does not touch anyone’s data. For example, instead of a real card payment the mock always answers “paid”. Mocks are most often found in unit tests, where they replace the dependencies of the part under test. The word “mock” is often used for any such imitation, although in the strict sense there are several kinds. Mocks are sometimes written by hand for a specific test and sometimes taken ready-made: standard tools exist in almost every language. For example, the unittest.mock module ships in the Python standard library, and WireMock imitates HTTP services.',
        },
        match: { ru: ['мок(?:и|ов|ам|ами|ах)', 'мок-объект\\p{L}*', 'заглушк\\p{L}* зависимост\\p{L}*'], en: ['mocks?', 'mocked', 'mocking', 'test doubles?'] },
        related: ['automated-test', 'test-stand', 'test-env', 'e2e-test', 'flaky-test', 'api'],
        faq: [
          { q: { ru: 'Мок — что это в тестировании?', en: 'What is a mock in testing?' }, a: { ru: 'Имитация настоящей зависимости, например базы или чужого сервиса, которая отвечает заготовленными ответами, пока идёт тест.', en: 'An imitation of a real dependency, such as a database or a third-party service, that replies with prepared answers while a test runs.' } },
          { q: { ru: 'Чем мок отличается от стаба и фейка?', en: 'How is a mock different from a stub and a fake?' }, a: { ru: 'Стаб только возвращает заготовленный ответ. Мок ещё и проверяет, как к нему обратились. Фейк — упрощённая, но рабочая реализация, например база в памяти. Различие принимают не все, и слово «мок» часто значит любую из трёх.', en: 'A stub only returns a prepared answer. A mock also checks how it was called. A fake is a simplified but working implementation, such as an in-memory database. The split is not universally accepted, and “mock” often means any of the three.' } },
          { q: { ru: 'Зачем нужны моки на стенде?', en: 'Why use mocks on a stand?' }, a: { ru: 'Они дешевле и быстрее копий настоящих сервисов и не отправляют настоящих писем и платежей. Цена — стенд чуть дальше от правды.', en: 'They are cheaper and faster than copies of real services and do not send real emails or payments. The price is that the stand is a little further from reality.' } },
          { q: { ru: 'Как мок помогает против флакующих тестов?', en: 'How do mocks help against flaky tests?' }, a: { ru: 'Мок убирает зависимость от внешней системы, которая отвечает то быстро, то медленно или недоступна, поэтому результат теста перестаёт зависеть от неё.', en: 'A mock removes the dependency on an outside system that answers fast, slow or not at all, so the test result no longer depends on it.' } },
          { q: { ru: 'Мок пишут самому или берут готовый?', en: 'Are mocks written by hand or taken ready-made?' }, a: { ru: 'Бывает и так, и так. Простой мок пишут вручную под один тест. Для типовых задач берут готовые средства: unittest.mock входит в стандартную библиотеку Python, Mockito подменяет объекты в Java, WireMock имитирует HTTP-сервисы, jest.fn() делает то же в JavaScript.', en: 'Both happen. A simple mock is written by hand for one test. For typical tasks ready-made tools are used: unittest.mock ships in the Python standard library, Mockito replaces objects in Java, WireMock imitates HTTP services, jest.fn() does the same in JavaScript.' } },
        ],
        compare: {
          title: { ru: 'Мок, стаб и фейк', en: 'Mock, stub and fake' },
          head: { ru: ['Стаб', 'Мок', 'Фейк'], en: ['Stub', 'Mock', 'Fake'] },
          rows: [
            { ru: ['Что делает', 'отдаёт заготовленный ответ', 'проверяет, как к нему обратились', 'работает по-настоящему, но проще'], en: ['What it does', 'returns a prepared answer', 'checks how it was called', 'really works, only simpler'] },
            { ru: ['Пример', 'курс валюты всегда 90', 'проверка: оплату запросили один раз', 'база данных в памяти'], en: ['Example', 'exchange rate is always 90', 'check: payment was requested once', 'in-memory database'] },
          ],
        },
        source: { url: 'https://en.wikipedia.org/wiki/Test_double', label: { ru: 'Википедия: тестовый дублёр (test double)', en: 'Wikipedia: Test double' } },
        site: { url: 'https://docs.python.org/3/library/unittest.mock.html', label: { ru: 'Пример готового мока: unittest.mock в стандартной библиотеке Python', en: 'A ready-made mock: unittest.mock in the Python standard library' } },
        sites: [
          { url: 'https://site.mockito.org/', label: { ru: 'Ещё пример: Mockito, моки для Java', en: 'Another example: Mockito, mocks for Java' } },
          { url: 'https://wiremock.org/', label: { ru: 'Ещё пример: WireMock, имитация HTTP-сервисов', en: 'Another example: WireMock, imitation of HTTP services' } },
          { url: 'https://jestjs.io/docs/mock-functions', label: { ru: 'Ещё пример: jest.fn(), моки в JavaScript', en: 'Another example: jest.fn(), mocks in JavaScript' } },
        ],
        seo: {
          title: { ru: 'Мок (mock) в тестировании: что это и чем отличается от стаба и фейка', en: 'Mock in testing: what it is and how it differs from a stub and a fake' },
          description: {
            ru: 'Мок, или заглушка, подменяет базу или чужой сервис в тесте и на стенде. Чем мок отличается от стаба и фейка и зачем он нужен.',
            en: 'A mock stands in for a database or outside service in a test or on a stand. How it differs from a stub and a fake, and why it is used.',
          },
        },
      },
      {
        slug: 'wiremock',
        name: { ru: 'WireMock', en: 'WireMock' },
        aka: { ru: 'мок HTTP-сервисов', en: 'HTTP service mock' },
        def: {
          ru: 'WireMock — готовая программа, которая имитирует HTTP-сервисы: запускается как отдельный сервер, получает запросы от проверяемой системы и отвечает заранее заданными ответами. Вместо настоящего чужого сервиса, например платёжного или службы доставки, тест видит мок, поэтому он быстрый, бесплатный и не трогает чужие данные. Работает с любым языком, потому что общается по HTTP.',
          en: 'WireMock is a ready-made program that imitates HTTP services: it runs as a separate server, receives requests from the system under test and answers with prepared responses. Instead of a real third-party service, such as a payment or delivery service, the test sees a mock, so it is fast, free and does not touch anyone’s data. It works with any language because it talks over HTTP.',
        },
        exact: 'WireMock',
        match: { ru: ['WireMock'], en: ['WireMock'] },
        related: ['mock', 'api', 'e2e-test', 'test-stand', 'unit-test'],
        faq: [
          { q: { ru: 'WireMock — что это?', en: 'What is WireMock?' }, a: { ru: 'Готовая программа, которая имитирует HTTP-сервисы и отвечает заранее заданными ответами.', en: 'A ready-made program that imitates HTTP services and answers with prepared responses.' } },
          { q: { ru: 'Когда нужен WireMock?', en: 'When is WireMock needed?' }, a: { ru: 'Когда проверяемая система обращается к чужому сервису по HTTP и тест не должен зависеть от его работы, скорости и стоимости запросов.', en: 'When the system under test calls a third-party service over HTTP and the test must not depend on its availability, speed or the cost of requests.' } },
        ],
        source: { url: 'https://wiremock.org/', label: { ru: 'Официальный сайт WireMock', en: 'WireMock official site' } },
      },
      {
        slug: 'critical-path',
        name: { ru: 'Критический путь', en: 'Critical path' },
        aka: { ru: 'критический сценарий, критический путь пользователя, critical user journey, CUJ', en: 'critical user journey, CUJ, critical flow' },
        def: {
          ru: 'Критический путь — самая важная цепочка действий пользователя, без которой продукт теряет смысл: в интернет-магазине это найти товар, положить в корзину и оплатить. Такая цепочка обычно проходит через несколько ограниченных контекстов предметной области (каталог, корзина, оплата), каждый со своим языком и часто со своей командой, и чаще всего ломается на их границах. Если эта цепочка ломается, продукт по сути не работает, поэтому её проверяют первой, после каждой выкладки (это и есть смоук-тест), а ошибки на ней чинят в первую очередь. У критического пути в управлении проектами другой смысл: там так называют самую длинную цепочку задач, которая определяет срок проекта.',
          en: 'The critical path is the most important chain of a user’s actions, without which the product loses its point: in an online shop it is finding an item, adding it to the cart and paying. Such a chain usually runs through several bounded contexts of the business domain (catalogue, cart, payment), each with its own language and often its own team, and most often it breaks at their borders. If that chain breaks, the product effectively does not work, so it is checked first, after every release (that is what a smoke test does), and errors on it are fixed first. In project management the critical path means something else: the longest chain of tasks, which sets the project’s deadline.',
        },
        match: { ru: ['критическ(?:ий|ого|ому|ым|ом) пут(?:ь|и|ём)', 'critical user journey\\p{L}*'], en: ['critical user journeys?', 'critical path(?!s)'] },
        related: ['smoke-testing', 'e2e-test', 'regression-testing', 'test-case', 'qc', 'bug'],
        faq: [
          { q: { ru: 'Что такое критический путь в тестировании?', en: 'What is the critical path in testing?' }, a: { ru: 'Самая важная цепочка действий пользователя, без которой продукт теряет смысл, например поиск товара, корзина и оплата.', en: 'The most important chain of a user’s actions, without which the product loses its point, for example finding an item, the cart and payment.' } },
          { q: { ru: 'Чем критический путь в тестировании отличается от критического пути проекта?', en: 'How is the critical path in testing different from the critical path of a project?' }, a: { ru: 'В тестировании это главная цепочка действий пользователя. В управлении проектами это самая длинная цепочка задач, которая определяет срок проекта.', en: 'In testing it is the main chain of a user’s actions. In project management it is the longest chain of tasks, which sets the project’s deadline.' } },
          { q: { ru: 'Как критический путь связан с ограниченными контекстами?', en: 'How is the critical path related to bounded contexts?' }, a: { ru: 'Критический путь идёт сквозь несколько ограниченных контекстов предметной области, например каталог, корзину и оплату. Поэтому его проверяют целиком, а не по частям: ошибки чаще всего прячутся на границах контекстов.', en: 'The critical path runs through several bounded contexts of the business domain, for example catalogue, cart and payment. So it is checked as a whole and not part by part: errors most often hide at the borders between contexts.' } },
          { q: { ru: 'Как найти критический путь своего продукта?', en: 'How do I find my product’s critical path?' }, a: { ru: 'Спросить себя, без каких действий продукт не нужен пользователю и не приносит денег: обычно это вход, главное действие и оплата. Эти шаги и образуют путь.', en: 'Ask which actions the user cannot do without, and which bring the money: usually sign-in, the main action and payment. Those steps form the path.' } },
          { q: { ru: 'Как критический путь связан со смоук-тестом?', en: 'How is the critical path related to a smoke test?' }, a: { ru: 'Смоук-тест проходит именно критический путь после каждой сборки или выкладки: если он сломан, версию возвращают.', en: 'A smoke test walks exactly the critical path after every build or release: if it is broken, the version is rolled back.' } },
        ],
        source: { url: 'https://sre.google/workbook/implementing-slos/', label: { ru: 'Google SRE Workbook: критические пользовательские сценарии (critical user journeys)', en: 'Google SRE Workbook: critical user journeys' } },
        seo: {
          title: { ru: 'Критический путь в тестировании: что это и как его проверять', en: 'Critical path in testing: what it is and how to check it' },
          description: {
            ru: 'Критический путь — главная цепочка действий пользователя, без которой продукт теряет смысл. Как его найти, почему его проверяет смоук-тест и чем он отличается от критического пути проекта.',
            en: 'The critical path is the main chain of a user’s actions, without which the product loses its point. How to find it, why a smoke test walks it and how it differs from a project’s critical path.',
          },
        },
      },
      {
        slug: 'flaky-test',
        name: { ru: 'Флакующий тест (flaky test)', en: 'Flaky test' },
        aka: { ru: 'нестабильный тест, флаки-тест, флейки, плавающий тест, мигающий тест', en: 'flaky tests, flakiness, intermittent test' },
        def: {
          ru: 'Флакующий тест (flaky test, его же называют нестабильным) — тест, который при одном и том же коде то зелёный, то красный, без единой правки. Зелёный тест прошёл, красный упал; у флакующего цвет меняется сам, как у весов, которые при каждом взвешивании показывают разный вес: верить им нельзя. Причины обычно такие: состояние гонки между параллельными действиями, зависимость от времени, обращение к внешней системе, тесты, которые влияют друг на друга. Такие тесты подрывают доверие ко всему набору: команда привыкает к красному цвету и может пропустить настоящую ошибку.',
          en: 'A flaky test is a test that is sometimes green and sometimes red on the same code, with no edit at all. A green test passed and a red one failed; a flaky test changes colour on its own. It is like a scale that shows a different weight each time: you cannot trust it. The usual causes are a race condition between parallel actions, dependence on time, calls to an outside system, and tests that affect each other. Such tests erode trust in the whole suite: the team gets used to red and can miss a real defect.',
        },
        match: { ru: ['флакующ\\p{L}* тест\\p{L}*', 'нестабильн\\p{L}* тест\\p{L}*', 'флак\\p{L}*-?тест\\p{L}*', 'flaky', 'флейк\\p{L}*'], en: ['flaky tests?', 'flakiness'] },
        related: ['automated-test', 'e2e-test', 'mock', 'race-condition', 'ci-cd', 'regression-testing'],
        more: { post: 'quint-models-find-races', label: { ru: 'Какие гонки нашли модели на Quint', en: 'The races found by Quint models' } },
        faq: [
          { q: { ru: 'Флакующий тест (flaky test) — что это?', en: 'What is a flaky test?' }, a: { ru: 'Тест, который при одном и том же коде то зелёный (прошёл), то красный (упал), без правок.', en: 'A test that is sometimes green (passed) and sometimes red (failed) on the same code, with no edits.' } },
          { q: { ru: 'Почему тесты становятся флакующими?', en: 'Why do tests become flaky?' }, a: { ru: 'Из-за состояния гонки между параллельными действиями, зависимости от времени, обращений к внешним системам и недостаточной изоляции тестов друг от друга.', en: 'Because of races between parallel actions, dependence on time, calls to outside systems and insufficient isolation between tests.' } },
          { q: { ru: 'Чем вредит флакующий тест?', en: 'Why is a flaky test harmful?' }, a: { ru: 'Команда привыкает к красному цвету и перестаёт на него смотреть, поэтому настоящая поломка может пройти незамеченной.', en: 'The team gets used to red results and stops looking at them, so a real breakage can go unnoticed.' } },
          { q: { ru: 'Что делать с флакующим тестом?', en: 'What to do with a flaky test?' }, a: { ru: 'Изолировать тест от других, зафиксировать время и случайные значения, заменить внешние сервисы моками. Пока тест чинят, его можно вынести в карантин, но не оставлять там навсегда.', en: 'Isolate it from other tests, pin down time and random values, replace outside services with mocks. While it is being fixed it can be quarantined, but not left there for good.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Flaky_test', label: { ru: 'Википедия: Flaky test (флакующий тест)', en: 'Wikipedia: Flaky test' } },
        seo: {
          title: { ru: 'Флакующий тест (flaky test): что это, причины и что делать', en: 'Flaky test: what it is, why it happens and what to do' },
          description: {
            ru: 'Флакующий тест при одном и том же коде то зелёный, то красный. Откуда берётся такая «плавающая» проверка, чем она вредит и как её исправить.',
            en: 'A flaky test passes or fails on unchanged code. Where this inconsistency comes from, why it hurts a team and how to fix it.',
          },
        },
      },
      {
        slug: 'test-case',
        name: { ru: 'Тест-кейс', en: 'Test case' },
        aka: { ru: 'тест кейс, тестовый случай, тестовый сценарий, test case', en: 'test case, test scenario' },
        def: {
          ru: 'Тест-кейс — описание одной проверки: что сделать, с какими данными и что должно получиться. В нём есть предусловия, шаги, входные данные и ожидаемый результат, а при прогоне добавляется фактический результат и отметка «прошёл или упал». Пример для брони комнат: войти как гость, выбрать комнату на 1–3 июня и нажать «Забронировать»; ожидается, что бронь появится в списке, а в эти даты комнату нельзя выбрать второй раз. Тест-кейс пишет и человек для ручной проверки, и разработчик в виде автотеста.',
          en: 'A test case is the description of a single check: what to do, with what data, and what should result. It holds preconditions, steps, input data and the expected result, and a run adds the actual result and a pass or fail mark. Example for room booking: sign in as a guest, pick a room for June 1–3 and press “Book”; expected, the booking appears in the list and the room can no longer be picked for those dates. A test case may be written by a person for a manual check or by a developer as an automated test.',
        },
        match: { ru: ['тест-кейс\\p{L}*', 'тест кейс\\p{L}*', 'тестов\\p{L}* случа\\p{L}*'], en: ['test cases?'] },
        related: ['automated-test', 'qa', 'qc', 'bug', 'regression-testing', 'smoke-testing', 'e2e-test'],
        faq: [
          { q: { ru: 'Что такое тест-кейс?', en: 'What is a test case?' }, a: { ru: 'Описание одной проверки: предусловия, шаги, входные данные и ожидаемый результат.', en: 'The description of a single check: preconditions, steps, input data and the expected result.' } },
          { q: { ru: 'Чем тест-кейс отличается от автотеста?', en: 'How is a test case different from an automated test?' }, a: { ru: 'Тест-кейс описывает проверку словами, а автотест — та же проверка, записанная программой, которая выполняет её сама. Тест-кейс можно пройти и вручную.', en: 'A test case describes a check in words, while an automated test is the same check written as a program that runs itself. A test case can also be run by hand.' } },
          { q: { ru: 'Чем тест-кейс отличается от сценария?', en: 'How is a test case different from a scenario?' }, a: { ru: 'Тест-кейс — одна точная проверка с ожидаемым результатом. Сценарий — история пользователя из нескольких шагов, из которой выводят несколько тест-кейсов.', en: 'A test case is one exact check with an expected result. A scenario is a user story of several steps from which several test cases are derived.' } },
          { q: { ru: 'Как написать тест-кейс?', en: 'How do you write a test case?' }, a: { ru: 'Назвать цель одной фразой, записать предусловия и шаги, указать входные данные и точно описать ожидаемый результат, чтобы по нему любой отличил «прошёл» от «упал».', en: 'State the goal in one phrase, write the preconditions and steps, give the input data and describe the expected result precisely so anyone can tell pass from fail.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Test_case_(software)', label: { ru: 'Википедия: Test case', en: 'Wikipedia: Test case' } },
        seo: {
          title: { ru: 'Тест-кейс: что это, из чего состоит и пример на бронировании', en: 'Test case: what it is, its parts and an example' },
          description: {
            ru: 'Тест-кейс описывает одну проверку программы: шаги, данные и ожидаемый результат. Пример с бронью комнаты и разница между тест-кейсом, автотестом и сценарием.',
            en: 'A test case describes one check of a program: steps, data and the expected result. A room-booking example and how it differs from an automated test and a scenario.',
          },
        },
      },
      {
        slug: 'jest',
        name: { ru: 'Jest', en: 'Jest' },
        aka: { ru: 'движок тестов для JavaScript', en: 'a JavaScript test framework' },
        seo: {
          title: { ru: 'Jest: что это — движок тестов для JavaScript, Jest и Vitest', en: 'What is Jest: a JavaScript test framework, Jest vs Vitest' },
          description: {
            ru: 'Jest — движок автоматических тестов для JavaScript: вы описываете, что вернёт функция, а он показывает упавшие проверки. Отличия от Vitest и QUnit.',
            en: 'Jest is an automated test framework for JavaScript: you describe what a function returns and it shows failed checks. How it differs from Vitest and QUnit.',
          },
        },
        def: {
          ru: 'Jest — один из самых распространённых движков автоматических тестов для кода на JavaScript. Вы описываете, что функция должна вернуть на заданный вход, а Jest запускает все такие проверки и показывает, какие упали. Из той же семьи, что Vitest и QUnit, и проверяет готовый код, а не правила системы, как Quint.',
          en: 'Jest — one of the most widespread automated test frameworks for JavaScript code. You describe what a function must return for a given input, and Jest runs all such checks and shows which ones failed. From the same family as Vitest and QUnit, and it checks finished code, not the rules of a system as Quint does.',
        },
        match: { ru: ['Jest'], en: ['Jest'] },
        related: ['automated-test', 'javascript', 'vitest', 'qunit'],
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем Quint отличается от QUnit, Jest и TLA+', en: 'How Quint differs from QUnit, Jest and TLA+' } }],
        faq: [
          { q: { ru: 'Jest — что это?', en: 'What is Jest?' }, a: { ru: 'Один из самых распространённых движков автоматических тестов для кода на JavaScript.', en: 'One of the most widely used automated testing frameworks for JavaScript.' } },
          { q: { ru: 'Jest или Vitest?', en: 'Jest or Vitest?' }, a: { ru: 'Делают одно и то же. На проекте с Vite удобнее Vitest, на остальных Jest остаётся надёжным выбором.', en: 'They do the same job. On a Vite project Vitest is handier; elsewhere Jest remains a solid choice.' } },
        ],
        source: { url: 'https://jestjs.io/', label: { ru: 'jestjs.io — сайт Jest', en: 'jestjs.io, the Jest site' } },
      },
      {
        slug: 'vitest',
        name: { ru: 'Vitest', en: 'Vitest' },
        aka: { ru: 'тесты на базе сборщика Vite', en: 'tests powered by Vite' },
        seo: {
          title: { ru: 'Vitest: что это — движок тестов для JavaScript на Vite', en: 'What is Vitest: a JavaScript test framework on Vite' },
          description: {
            ru: 'Vitest — движок тестов для JavaScript на сборщике Vite: запускает проверки кода и показывает упавшие. Берёт настройки Vite, быстро перезапускается.',
            en: 'Vitest is a JavaScript test framework on the Vite bundler: it runs code checks and shows failed ones. It reuses Vite settings and restarts quickly.',
          },
        },
        def: {
          ru: 'Vitest — движок автоматических тестов для JavaScript нового поколения, построенный на сборщике Vite. Делает то же, что Jest: запускает проверки готового кода и показывает упавшие, но использует настройки проекта на Vite и поэтому быстро перезапускается. Из той же семьи, что Jest и QUnit.',
          en: 'Vitest is a next-generation automated test framework for JavaScript, powered by the Vite bundler. It does what Jest does: runs checks of finished code and shows the failed ones, but it reuses the project’s Vite setup and so restarts quickly. From the same family as Jest and QUnit.',
        },
        match: { ru: ['Vitest'], en: ['Vitest'] },
        related: ['automated-test', 'javascript', 'jest', 'qunit'],
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем Quint отличается от QUnit, Jest и TLA+', en: 'How Quint differs from QUnit, Jest and TLA+' } }],
        faq: [
          { q: { ru: 'Что такое Vitest?', en: 'What is Vitest?' }, a: { ru: 'Движок автоматических тестов для JavaScript, построенный на сборщике Vite.', en: 'An automated testing framework for JavaScript built on the Vite bundler.' } },
          { q: { ru: 'Vitest или Jest?', en: 'Vitest or Jest?' }, a: { ru: 'На проекте с Vite берите Vitest: он использует те же настройки и быстро перезапускается. Делают они одно и то же.', en: 'On a Vite project take Vitest: it reuses the same settings and reruns quickly. They do the same job.' } },
        ],
        source: { url: 'https://vitest.dev/', label: { ru: 'vitest.dev — сайт Vitest', en: 'vitest.dev, the Vitest site' } },
      },
      {
        slug: 'qunit',
        name: { ru: 'QUnit', en: 'QUnit' },
        aka: { ru: 'тестовый движок для JavaScript', en: 'a JavaScript test framework' },
        def: {
          ru: 'QUnit — движок автоматических тестов для кода на JavaScript, из той же семьи, что Jest и Vitest. Тест подаёт заданный вход в готовую функцию и сверяет ответ с ожидаемым. Названием похож на Quint, но это программа другого класса: QUnit проверяет написанный код, а Quint проверяет правила системы. Надёжность самих тестов проверяет мутационное тестирование: в код вносят порчу и смотрят, упадёт ли тест.',
          en: 'QUnit is an automated test framework for JavaScript code, from the same family as Jest and Vitest. A test feeds a given input to a finished function and compares the answer with the expected one. The name resembles Quint, but it is a program of a different class: QUnit checks written code, while Quint checks the rules of a system. The reliability of the tests themselves is checked by mutation testing: a defect is introduced into the code to see whether a test fails.',
        },
        match: { ru: ['QUnit'], en: ['QUnit'] },
        related: ['automated-test', 'jest', 'vitest', 'mutation-testing', 'quint', 'model-checking'],
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем Quint отличается от QUnit, Jest и TLA+', en: 'How Quint differs from QUnit, Jest and TLA+' } }],
        faq: [
          { q: { ru: 'QUnit — что это?', en: 'What is QUnit?' }, a: { ru: 'Движок автоматических тестов для JavaScript из той же семьи, что Jest и Vitest.', en: 'An automated testing framework for JavaScript from the same family as Jest and Vitest.' } },
          { q: { ru: 'QUnit и Quint — одно и то же?', en: 'Are QUnit and Quint the same?' }, a: { ru: 'Нет: QUnit запускает тесты готового кода, Quint — язык для описания и проверки правил системы до кода.', en: 'No: QUnit runs tests on finished code, Quint is a language for describing and checking a system’s rules before the code.' } },
        ],
        source: { url: 'https://qunitjs.com/', label: { ru: 'qunitjs.com — сайт QUnit', en: 'qunitjs.com, the QUnit site' } },
        compare: {
          title: { ru: 'QUnit и Quint', en: 'QUnit and Quint' },
          head: { ru: ['QUnit', 'Quint'], en: ['QUnit', 'Quint'] },
          rows: [
            { ru: ['Что проверяет', 'ответ готовой функции на заданные входы', 'отсутствие запрещённых состояний во всех порядках действий'], en: ['What it checks', 'a finished function’s answer for given inputs', 'no forbidden states in any order of actions'] },
            { ru: ['Что нужно', 'написанный код', 'описание правил, кода может не быть'], en: ['What it needs', 'written code', 'a description of rules, the code may not exist'] },
            { ru: ['Что сложно', 'придумать входы', 'сформулировать правила так, чтобы они отражали реальность'], en: ['What is hard', 'thinking up inputs', 'stating rules so that they reflect reality'] },
          ],
        },
      },
    ],
  },
  {
    slug: 'quality',
    icon: 'tests',
    name: { ru: 'Качество и дефекты', en: 'Quality and defects' },
    hint: { ru: 'Кто отвечает за качество, что считается дефектом и откуда берётся технический долг', en: 'Who owns quality, what counts as a defect and where technical debt comes from' },
    group: { id: 'quality', name: { ru: 'Качество и тестирование', en: 'Quality and testing' } },
    terms: [
      {
        slug: 'qa',
        name: { ru: 'QA', en: 'QA' },
        aka: { ru: 'quality assurance, тестировщик, инженер по качеству', en: 'quality assurance, tester' },
        def: {
          ru: 'QA (quality assurance, «обеспечение качества») — работа по обеспечению качества продукта и роль человека, который её ведёт: он проверяет, что продукт делает обещанное, и находит баги раньше пользователей. QA воспроизводит ошибку, описывает её так, чтобы разработчик мог повторить, и принимает исправление. Когда рутину по багам берёт агент, QA проверяет его результат руками и решает, насколько баг важен.',
          en: 'QA (quality assurance) is the work of ensuring a product’s quality and the role of the person who does it: they check that the product does what it promises and find bugs before users do. QA reproduces an error, describes it so a developer can repeat it, and accepts the fix. When an agent takes over the routine around bugs, QA checks its result by hand and decides how important the bug is.',
        },
        match: { ru: ['QA', 'тестировщик\\p{L}*', 'инженер\\p{L}* по качеству'], en: ['QA', 'testers?', 'quality assurance'] },
        related: ['bug', 'automated-test', 'test-stand', 'test-env', 'ai-agent', 'jira', 'qc', 'test-case'],
        more: { post: 'bug-report-to-reproduction-agent', label: { ru: 'Как QA отдаёт рутину по багу агенту', en: 'How QA hands bug routine to an agent' } },
        faq: [
          { q: { ru: 'QA — что это?', en: 'What is QA?' }, a: { ru: 'Quality assurance, «обеспечение качества»: роль человека, который проверяет, что продукт делает обещанное, и находит баги раньше пользователей.', en: 'Quality assurance: the role of a person who checks that the product does what it promises and finds bugs before users do.' } },
          { q: { ru: 'Что делает QA, когда баги разбирает агент?', en: 'What does QA do when an agent handles bugs?' }, a: { ru: 'Проверяет результат агента руками и решает, насколько баг важен.', en: 'Checks the agent’s result by hand and decides how important the bug is.' } },
          { q: { ru: 'Чем QA отличается от QC и тестирования?', en: 'How is QA different from QC and testing?' }, a: { ru: 'QA предотвращает дефекты: следит за процессом и улучшает его, чтобы ошибок было меньше. QC (quality control, контроль качества) обнаруживает дефекты в готовом результате. Тестирование — один из способов такой проверки.', en: 'QA prevents defects: it watches and improves the process so fewer errors appear. QC (quality control) detects defects in the finished output. Testing is one of the ways to do that check.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Quality_assurance', label: { ru: 'Википедия: Quality assurance', en: 'Wikipedia: Quality assurance' } },
        seo: {
          title: { ru: 'QA: что это в IT и чем QA отличается от QC и тестирования', en: 'QA (quality assurance): what it is, QA vs QC vs testing' },
          description: {
            ru: 'QA (quality assurance) — обеспечение качества: процесс и роль, не дающие багам дойти до пользователей. Чем QA отличается от QC и тестирования.',
            en: 'QA (quality assurance) is the process and role that keep bugs from reaching users. How QA differs from QC and testing, and QA next to an AI agent.',
          },
        },
      },
      {
        slug: 'qc',
        name: { ru: 'QC', en: 'QC' },
        aka: { ru: 'quality control, контроль качества, контроль качества ПО', en: 'quality control, software quality control' },
        def: {
          ru: 'QC (quality control, «контроль качества») — проверка готового результата на соответствие требованиям: найти дефекты до того, как продукт получит пользователь, и решить, выпускать его или вернуть на доработку. Как на фабрике контролёр смотрит готовые чайники и откладывает бракованные, так в программе QC проверяет собранную версию: запускает тесты и сверяет итог с требованиями. QC отвечает на вопрос «что получилось?», а QA (обеспечение качества) занимается процессом, чтобы дефектов появлялось меньше.',
          en: 'QC (quality control) is checking a finished result against the requirements: finding defects before the product reaches a user and deciding whether to release it or send it back for rework. As an inspector in a factory looks over finished kettles and sets the faulty ones aside, in software QC checks the built version: runs tests and compares the outcome with the requirements. QC answers “what did we get?”, while QA (quality assurance) works on the process so that fewer defects appear.',
        },
        match: { ru: ['QC', 'контрол\\p{L}* качества'], en: ['QC', 'quality control'] },
        exact: 'QC',
        related: ['qa', 'bug', 'automated-test', 'test-case', 'regression-testing', 'smoke-testing'],
        faq: [
          { q: { ru: 'QC — что это?', en: 'What is QC?' }, a: { ru: 'Quality control, «контроль качества»: проверка готового результата на соответствие требованиям, чтобы найти дефекты до выпуска.', en: 'Quality control: checking a finished result against the requirements to find defects before release.' } },
          { q: { ru: 'Чем QC отличается от QA?', en: 'How is QC different from QA?' }, a: { ru: 'QC обнаруживает дефекты в готовом результате, а QA предотвращает их: следит за процессом и улучшает его, чтобы ошибок было меньше.', en: 'QC detects defects in the finished output, while QA prevents them: it watches and improves the process so fewer errors appear.' } },
          { q: { ru: 'QC и тестирование — одно и то же?', en: 'Are QC and testing the same?' }, a: { ru: 'Тестирование — главный способ контроля качества, но не единственный: к QC относятся и осмотр готового результата, и решение выпускать его или нет.', en: 'Testing is the main way of quality control but not the only one: QC also includes inspecting the finished result and deciding whether to release it.' } },
          { q: { ru: 'Кто занимается QC в команде?', en: 'Who does QC in a team?' }, a: { ru: 'Обычно тестировщики и QA-инженеры, часть проверок берут на себя автотесты.', en: 'Usually testers and QA engineers, with automated tests taking over part of the checks.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Quality_control', label: { ru: 'Википедия: Quality control', en: 'Wikipedia: Quality control' } },
        seo: {
          title: { ru: 'QC: что это в IT, контроль качества и отличие от QA и тестирования', en: 'QC (quality control): what it is and how it differs from QA and testing' },
          description: {
            ru: 'QC, контроль качества: проверка готового результата, которая ловит дефекты до выпуска. Чем QC отличается от QA и от тестирования, с примером из разработки.',
            en: 'QC, quality control, inspects a finished result and catches defects before release. How QC differs from QA and from testing, with a software example.',
          },
        },
      },
      {
        slug: 'bug',
        name: { ru: 'Баг', en: 'Bug' },
        aka: { ru: 'ошибка в программе, дефект', en: 'software bug, defect' },
        def: {
          ru: 'Баг — ошибка в программе: она делает не то, что задумано, или падает. Обычно баг приходит от клиента жалобой в одну строку, а QA превращает её в точные шаги, по которым ошибку повторит любой. Чем короче путь до бага, тем быстрее его чинят.',
          en: 'A bug is an error in a program: it does something other than intended, or crashes. A bug usually arrives from a client as a one-line complaint, and QA turns it into exact steps anyone can use to repeat the error. The shorter the path to the bug, the faster it gets fixed.',
        },
        match: { ru: ['баг(?:а|у|ом|е|и|ов|ам|ами|ах)?', 'дефект\\p{L}*'], en: ['bugs?'] },
        related: ['qa', 'test-stand', 'sequence-diagram', 'poc', 'test-case', 'regression-testing'],
        more: { post: 'bug-report-to-reproduction-agent', label: { ru: 'Как QA отдаёт рутину по багу агенту', en: 'How QA hands bug routine to an agent' } },
        faq: [
          { q: { ru: 'Что такое баг?', en: 'What is a bug?' }, a: { ru: 'Ошибка в программе: она делает не то, что задумано, или падает.', en: 'An error in a program: it does something other than intended, or crashes.' } },
          { q: { ru: 'Как быстрее исправить баг?', en: 'How do you fix a bug faster?' }, a: { ru: 'Превратить жалобу в точные шаги, по которым ошибку повторит любой. Чем короче путь до бага, тем быстрее его чинят.', en: 'Turn the complaint into exact steps anyone can follow to reproduce it. The shorter the path to the bug, the faster it gets fixed.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Software_bug', label: { ru: 'Википедия: Software bug', en: 'Wikipedia: Software bug' } },
      },
      {
        slug: 'tech-debt',
        name: { ru: 'Технический долг (technical debt)', en: 'Technical debt' },
        aka: { ru: 'техдолг, tech debt', en: 'tech debt, code debt' },
        def: {
          ru: 'Технический долг — накопленные в коде ошибки и неудачные решения, которые появились потому, что на старте неизвестно, как точно поведёт себя пользователь. Команда строит продукт на предположениях и выпускает код, а после проверки гипотез часть предположений оказывается неверной. Основной технический долг рождается из неверных интеграций: границы между частями системы проведены по предположению, и если оно неверно, части склеены не там, где проходит настоящая граница предметной области. Это неверное разбиение на ограниченные контексты: слова и данные одного контекста приходится постоянно переводить на язык соседнего, правка в одном месте тянет правки в других, а каждая новая интеграция добавляет к долгу. Код, написанный под неверные предположения, остаётся, и каждая новая правка делается поверх него: она становится дороже и рискованнее. Как у денежного долга, у технического есть проценты: чем дольше его не гасят, тем больше времени уходит на любое изменение. Часть долга берут сознательно, чтобы быстрее выйти на рынок (time-to-market), и тогда его выплачивают после проверки гипотез: переписывают код под то, что оказалось верным.',
          en: 'Technical debt is the mistakes and poor decisions accumulated in code because at the start it is unknown how exactly a user will behave. A team builds a product on assumptions and ships code, and after the hypotheses are tested some of the assumptions turn out to be wrong. The main technical debt is born from wrong integrations: the borders between parts of the system are drawn on an assumption, and if it is wrong, the parts are glued together where the real border of the business domain does not lie. This is a wrong split into bounded contexts: the words and data of one context have to be translated constantly into the language of its neighbour, a change in one place drags changes in others, and every new integration adds to the debt. The code written for wrong assumptions stays, and every new change is made on top of it: it becomes more expensive and riskier. As with money debt, technical debt has interest: the longer it is left unpaid, the more time any change takes. Part of the debt is taken on purpose to reach the market faster (time-to-market), and then it is paid back after the hypotheses are tested: the code is rewritten for what turned out to be true.',
        },
        match: { ru: ['техническ\\p{L}* долг\\p{L}*', 'техдолг\\p{L}*'], en: ['technical debt', 'tech debt'] },
        related: ['bounded-context', 'pure-function', 'unit-test', 'mock', 'time-to-market', 'bug', 'qa'],
        faq: [
          { q: { ru: 'Технический долг — что это?', en: 'What is technical debt?' }, a: { ru: 'Накопленные в коде ошибки и неудачные решения, возникшие потому, что на старте неизвестно, как поведёт себя пользователь, а часть предположений после проверки оказывается неверной.', en: 'Mistakes and poor decisions accumulated in code because at the start it is unknown how a user will behave, and some of the assumptions turn out to be wrong after testing.' } },
          { q: { ru: 'Откуда берётся технический долг?', en: 'Where does technical debt come from?' }, a: { ru: 'Из предположений, которые команда делает, пока не знает поведения пользователей. Проверка гипотез опровергает часть из них, но код, написанный под них, уже работает и на него опираются другие части.', en: 'From assumptions the team makes while it does not yet know how users behave. Testing hypotheses disproves some of them, but the code written for them already works and other parts rely on it.' } },
          { q: { ru: 'Почему технический долг называют долгом?', en: 'Why is it called a debt?' }, a: { ru: 'Как у денежного долга, у него есть проценты: пока код на неверных предположениях не переписан, каждая новая правка стоит дороже и чаще ломает соседние части.', en: 'Like money debt, it has interest: until the code built on wrong assumptions is rewritten, every new change costs more and more often breaks neighbouring parts.' } },
          { q: { ru: 'Как гасят технический долг?', en: 'How is technical debt paid down?' }, a: { ru: 'Переписывают или удаляют код, построенный на опровергнутых предположениях, небольшими шагами рядом с обычной работой, и закрывают переписанное автоматическими тестами.', en: 'The code built on disproved assumptions is rewritten or removed in small steps alongside regular work, and the rewritten part is covered with automated tests.' } },
          { q: { ru: 'Как технический долг связан с юнит-тестами?', en: 'How is technical debt related to unit tests?' }, a: { ru: 'В коде с долгом мало чистых функций: логика смешана с обращениями к базе и сети. Поэтому его приходится проверять с моками, а переписывать вместе с тестами.', en: 'Code with debt has few pure functions: the logic is mixed with calls to a database and the network. So it has to be tested with mocks and rewritten together with tests.' } },
          { q: { ru: 'Как технический долг связан с ограниченными контекстами?', en: 'How is technical debt related to bounded contexts?' }, a: { ru: 'Основной технический долг рождается из неверных интеграций, то есть из неверного разбиения на ограниченные контексты. Если границы проведены не там, где проходит граница предметной области, контексты постоянно обмениваются данными и переводят слова друг друга, а любая правка затрагивает соседей.', en: 'The main technical debt is born from wrong integrations, that is, from a wrong split into bounded contexts. If the borders are drawn where the border of the business domain does not lie, the contexts constantly exchange data and translate each other’s words, and any change touches the neighbours.' } },
        ],
        source: { url: 'https://martinfowler.com/bliki/TechnicalDebt.html', label: { ru: 'Мартин Фаулер: технический долг', en: 'Martin Fowler: Technical Debt' } },
        seo: {
          title: { ru: 'Технический долг: что это и откуда он берётся', en: 'Technical debt: what it is and where it comes from' },
          description: {
            ru: 'Технический долг — ошибки в коде, накопленные из-за предположений о поведении пользователей, которые после проверки гипотез оказались неверными. Откуда он берётся и как его гасят.',
            en: 'Technical debt is the mistakes accumulated in code from assumptions about user behaviour that turned out wrong after testing hypotheses. Where it comes from and how it is paid down.',
          },
        },
      },
    ],
  },
  {
    slug: 'environments',
    icon: 'code',
    name: { ru: 'Среды и стенды', en: 'Environments' },
    hint: { ru: 'Где живёт система на пути изменения к пользователям', en: 'Where a system lives on a change’s way to users' },
    group: { id: 'delivery', name: { ru: 'Выкладка и среды', en: 'Release and environments' } },
    terms: [
      {
        slug: 'environment',
        name: { ru: 'Среда (окружение)', en: 'Environment' },
        aka: { ru: 'окружение, среда развёртывания, environment', en: 'deployment environment, stage' },
        def: {
          ru: 'Среда (окружение) — отдельная копия системы со своей задачей: на одной пишут код, на другой проверяют, на третьей работают пользователи. Изменение проходит по средам по порядку: локальная, дев (рядом с ним — фича-стенды), тест, препрод, демо, прод. Чем ближе к проду, тем ближе к настоящим настройки и данные и тем дороже ошибка.',
          en: 'An environment is a separate copy of a system with its own job: code is written on one, checked on another, and users work on a third. A change moves through the environments in order: local, dev (with feature stands alongside it), test, pre-prod, demo, prod. The closer to production, the closer the settings and data are to the real ones and the more a mistake costs.',
        },
        match: { ru: ['окружени\\p{L}*', 'сред\\p{L}* развёртывани\\p{L}*'], en: ['deployment environments?'] },
        related: ['time-to-market', 'sandbox', 'human-in-the-loop'],
        faq: [
          { q: { ru: 'Какие бывают среды разработки?', en: 'What environments are there?' }, a: { ru: 'Локальная, дев и фича-стенды рядом с ним, тест, препрод, демо и прод. Изменение проходит по ним по порядку.', en: 'Local, dev with feature stands alongside, test, pre-prod, demo and production. A change moves through them in order.' } },
          { q: { ru: 'Чем среды отличаются друг от друга?', en: 'How do environments differ?' }, a: { ru: 'Задачей: на одной пишут код, на другой проверяют, на третьей работают пользователи. Чем ближе к проду, тем ближе к настоящим данные и тем дороже ошибка.', en: 'By purpose: code is written on one, checked on another, and users work on a third. The closer to production, the more real the data and the costlier a mistake.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Среды: локальная, дев, тест, препрод, прод — что это и чем отличаются', en: 'Environments: local, dev, test, pre-prod, prod — what they are and how they differ' },
          description: {
            ru: 'Среды (окружения) — отдельные копии системы на пути изменения к пользователям: локальная, дев, тест, препрод, демо, прод. Чем отличаются и кто там работает.',
            en: 'Environments are separate copies of a system on a change’s way to users: local, dev, test, pre-prod, demo, prod. How they differ and who works there.',
          },
        },
        parts: { title: { ru: 'Какие бывают среды', en: 'Kinds of environments' }, slugs: ['local-env', 'feature-stand', 'dev-env', 'test-env', 'preprod', 'demo-env', 'prod'] },
        compare: {
          title: { ru: 'Все среды: что проверяют, кто заходит, какие данные', en: 'All environments: what they check, who uses them, what data' },
          head: { ru: ['Локальная', 'Фича-стенд', 'Дев', 'Тест', 'Препрод', 'Демо', 'Прод'], en: ['Local', 'Feature', 'Dev', 'Test', 'Pre-prod', 'Demo', 'Prod'] },
          headSlugs: ['local-env', 'feature-stand', 'dev-env', 'test-env', 'preprod', 'demo-env', 'prod'],
          rows: [
            { ru: ['Что проверяют', 'пишу и пробую', 'одна ветка отдельно', 'код сходится', 'все интегрируются часто', 'как на проде', 'показ клиенту', 'работают люди'], en: ['What it checks', 'write and try', 'one branch on its own', 'code fits together', 'everyone integrates often', 'like production', 'client demo', 'users at work'] },
            { ru: ['Тестовый стенд', 'нет', 'да', 'да', 'да', 'да', 'не всегда', 'нет'], en: ['Test stand', 'no', 'yes', 'yes', 'yes', 'yes', 'not always', 'no'] },
            { ru: ['Кто заходит', 'разработчик', 'автор ветки', 'команда', 'QA', 'команда', 'заказчик', 'клиенты'], en: ['Who uses it', 'a developer', 'the branch author', 'the team', 'QA', 'the team', 'the client', 'customers'] },
            { ru: ['Данные', 'тестовые', 'тестовые', 'тестовые', 'копия рабочих или моки', 'свежая копия рабочих', 'примеры или настоящие', 'настоящие'], en: ['Data', 'test', 'test', 'test', 'a copy of production or mocks', 'a fresh copy of production', 'samples or real', 'real'] },
            { ru: ['Есть всегда', 'да', 'не всегда', 'не всегда', 'почти всегда', 'не всегда', 'не всегда', 'да'], en: ['Always there', 'yes', 'not always', 'not always', 'almost always', 'not always', 'not always', 'yes'] },
          ],
        },
      },
      {
        slug: 'local-env',
        name: { ru: 'Локальная среда', en: 'Local environment' },
        aka: { ru: 'локалка, среда разработчика, local', en: 'local, developer machine' },
        def: {
          ru: 'Локальная среда — копия системы на компьютере самого разработчика, в IT её зовут «локалкой». Здесь пишут код и сразу пробуют; ломать можно сколько угодно, потому что никто другой этого не видит. Данные тестовые или обезличенная копия рабочих. Тестовым стендом её не считают: стенд — общий сервер команды, он начинается со следующей ступени.',
          en: 'The local environment is a copy of the system on the developer’s own computer. Code is written and tried here right away; breaking things is fine because nobody else sees it. The data is test data or an anonymized copy of production. It is not counted as a test stand: a stand is the team’s shared server, which starts at the next step.',
        },
        match: { ru: ['локальн\\p{L}* сред\\p{L}*', 'локалк\\p{L}*'], en: ['local environments?'] },
        related: ['environment', 'feature-stand', 'dev-env', 'test-stand'],
        faq: [
          { q: { ru: 'Локальная среда — что это?', en: 'What is a local environment?' }, a: { ru: 'Копия системы на компьютере разработчика, её ещё зовут «локалкой». Здесь пишут код и сразу пробуют.', en: 'A copy of the system on the developer’s computer. Code is written and tried here right away.' } },
          { q: { ru: 'Локальная среда — это тестовый стенд?', en: 'Is the local environment a test stand?' }, a: { ru: 'Нет: стенд — общий сервер команды, а локальная среда есть только у одного разработчика.', en: 'No: a stand is the team’s shared server, while the local environment belongs to one developer.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Локальная среда: что это в IT и чем отличается от тестового стенда', en: 'Local environment: what it is and how it differs from a test stand' },
          description: {
            ru: 'Локальная среда — копия системы на компьютере разработчика, первая ступень пути изменения к проду. Чем отличается от дева и тестового стенда.',
            en: 'The local environment is a copy of the system on the developer’s computer, the first step on a change’s way to production.',
          },
        },
      },
      {
        slug: 'feature-stand',
        name: { ru: 'Feature-стенд', en: 'Feature stand' },
        aka: { ru: 'фича-стенд, ветка на стенде, review app, preview environment', en: 'feature environment, review app, preview environment' },
        def: {
          ru: 'Feature-стенд — временная копия системы под одну новую функцию, то есть под одну ветку кода. Его поднимают для проверки и убирают после слияния. Он работает параллельно с девом: функцию проверяют отдельно, не дожидаясь общего дева и не занимая тест. Такие стенды ещё называют preview- или review-средами.',
          en: 'A feature stand is a temporary copy of the system for one new feature, that is one code branch. It is created for the check and removed after the merge. It runs in parallel with dev: a feature is checked on its own, without waiting for the shared dev and without occupying the test environment. Such stands are also called preview or review environments.',
        },
        match: { ru: ['feature[- ]?стенд\\p{L}*', 'фич\\p{L}*[- ]?стенд\\p{L}*', 'review app\\p{L}*', 'preview environments?'], en: ['feature (?:stands?|environments?)', 'preview environments?', 'review apps?'] },
        related: ['environment', 'local-env', 'dev-env', 'test-stand'],
        faq: [
          { q: { ru: 'Фича-стенд — что это?', en: 'What is a feature stand?' }, a: { ru: 'Временная копия системы под одну ветку кода: её поднимают для проверки и убирают после слияния.', en: 'A temporary copy of the system for one code branch: it is created for the check and removed after the merge.' } },
          { q: { ru: 'Зачем фича-стенд, если есть дев?', en: 'Why a feature stand if there is dev?' }, a: { ru: 'Он работает параллельно с девом: функцию проверяют отдельно, не дожидаясь общего дева и не занимая тест.', en: 'It runs in parallel with dev: a feature is checked on its own without waiting for the shared dev or occupying test.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Feature-стенд: что это и зачем стенд под одну ветку', en: 'Feature stand: what it is and why one branch gets its own stand' },
          description: {
            ru: 'Feature-стенд — временная копия системы под одну ветку кода: проверка функции отдельно от общего дева. Review app и preview environment.',
            en: 'A feature stand is a temporary copy of the system for one code branch. Also called a review app or preview environment.',
          },
        },
      },
      {
        slug: 'dev-env',
        name: { ru: 'Дев (dev)', en: 'Dev environment' },
        aka: { ru: 'дев-среда, dev, среда разработки', en: 'dev, development environment' },
        def: {
          ru: 'Дев (dev, среда разработки) — общая для команды среда, куда попадает код после слияния: здесь проверяют, что код разных разработчиков собирается и работает вместе. Данные тестовые. Дев может ломаться, но его чинят быстро, потому что на нём работает вся команда. Это первый общий тестовый стенд после локальной среды. Фича-стенды обычно работают параллельно с девом.',
          en: 'Dev (the development environment) is the environment shared by the team where code lands after a merge: it checks that the code of different developers builds and works together. The data is test data. Dev can break, but it is fixed quickly because the whole team works on it. It is the first shared test stand after the local environment. Feature stands usually run in parallel with dev.',
        },
        match: { ru: ['дев[- ]?сред\\p{L}*', 'дев[- ]?стенд\\p{L}*'], en: ['dev environments?', 'development environments?'] },
        related: ['environment', 'feature-stand', 'test-stand', 'local-env'],
        faq: [
          { q: { ru: 'Дев-среда — что это?', en: 'What is a dev environment?' }, a: { ru: 'Общая для команды среда, куда попадает код после слияния: здесь проверяют, что код разных разработчиков работает вместе.', en: 'The team’s shared environment where code lands after a merge: it checks that different developers’ code works together.' } },
          { q: { ru: 'Чем дев отличается от теста?', en: 'How is dev different from test?' }, a: { ru: 'На дев попадает код одной команды, на тест сводят изменения всех команд и сервисов.', en: 'Dev gets one team’s code, while test brings together the changes of all teams and services.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Дев (dev) среда: что это в IT и зачем нужна', en: 'Dev environment: what it is and what it is for' },
          description: {
            ru: 'Дев — общая среда команды, куда попадает код после слияния. Чем дев отличается от локальной среды, теста и препрода.',
            en: 'Dev is the team’s shared environment where code lands after a merge. How dev differs from local, test and pre-prod.',
          },
        },
      },
      {
        slug: 'test-env',
        name: { ru: 'Тест (интеграционная среда)', en: 'Test (integration) environment' },
        aka: { ru: 'тестовая среда, интеграционная среда, интеграционный стенд, тест, SIT', en: 'test environment, integration environment, SIT' },
        def: {
          ru: 'Тест — общая среда, куда часто, каждый день или после каждого слияния, сводят изменения всех команд и сервисов, чтобы проверить, что они работают вместе. Здесь работают QA и автотесты, данные — копия рабочих или моки. От дева отличается охватом: на дев попадает код одной команды, на тест интегрируются все. Тест — один из тестовых стендов, и он есть почти всегда, даже там, где дева нет.',
          en: 'Test is a shared environment where the changes of all teams and services are brought together often, daily or after every merge, to check that they work together. QA and automated tests work here; the data is a copy of production or mocks. It differs from dev in scope: dev gets one team’s code, while everyone integrates on test. Test is one of the test stands, and it is almost always there, even where there is no dev.',
        },
        match: { ru: ['интеграционн\\p{L}* сред\\p{L}*', 'интеграционн\\p{L}* стенд\\p{L}*', 'тестов\\p{L}* сред\\p{L}*'], en: ['integration environments?', 'test environments?'] },
        related: ['environment', 'dev-env', 'preprod', 'test-stand', 'feature-stand', 'qa'],
        faq: [
          { q: { ru: 'Тестовая среда — что это?', en: 'What is a test environment?' }, a: { ru: 'Общая среда, куда часто сводят изменения всех команд и сервисов, чтобы проверить, что они работают вместе.', en: 'A shared environment where everyone’s changes are often brought together to check that they work together.' } },
          { q: { ru: 'Чем тест отличается от препрода?', en: 'How is test different from pre-prod?' }, a: { ru: 'Тест проверяет, что изменения всех работают вместе. Препрод проверяет изменение в условиях, как на проде.', en: 'Test checks that everyone’s changes work together. Pre-prod checks a change under production-like conditions.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Тестовая (интеграционная) среда: что это и чем отличается от дева и препрода', en: 'Test (integration) environment: what it is and how it differs from dev and pre-prod' },
          description: {
            ru: 'Тест — интеграционная среда, где часто сводят изменения всех команд и проверяют, что они работают вместе. Чем отличается от дева, препрода и тестового стенда.',
            en: 'Test is the integration environment where all teams’ changes come together often to check they work together. How it differs from dev, pre-prod and test stands.',
          },
        },
      },
      {
        slug: 'test-stand',
        name: { ru: 'Тестовый стенд', en: 'Non-production environment' },
        aka: { ru: 'стенд в IT, тестовый контур', en: 'test stand, non-prod, lower environments' },
        def: {
          ru: 'Тестовый стенд в IT — отдельная копия системы на сервере команды, где можно пробовать и ломать, не задевая рабочую систему (прод). По-английски это non-production или test environment. К стендам относятся фича-стенд, дев, тест (интеграционная среда), препрод и демо: у каждого своя задача, а изменение идёт по ним по порядку. Стенд для проверки электронных плат — другое понятие.',
          en: 'A test stand in IT is a separate copy of a system on the team’s server where you can try and break things without touching the live system (production). In English it is a non-production or test environment. The group includes feature, dev, test, staging and demo stands: each has its own job, and a change moves through them in order. A test bench for electronic boards is a different thing.',
        },
        match: { ru: ['тестов\\p{L}* стенд\\p{L}*', 'стенд\\p{L}*', 'тестов\\p{L}* контур\\p{L}*'], en: ['test stands?', 'non-production environments?', 'lower environments?'] },
        related: ['environment', 'local-env', 'feature-stand', 'dev-env', 'test-env', 'preprod', 'demo-env', 'prod', 'sandbox', 'ai-agent', 'claude-in-chrome', 'human-in-the-loop', 'smoke-testing', 'mock', 'ci-cd'],
        faq: [
          { q: { ru: 'Что такое тестовый стенд?', en: 'What is a non-production environment?' }, a: { ru: 'Отдельная копия системы на сервере команды, где можно пробовать и ломать, не задевая прод. К стендам относятся фича-стенд, дев, тест, препрод и демо.', en: 'A separate copy of the system on the team’s server where you can try and break things without touching production. They include the feature stand, dev, test, staging (pre-prod) and demo.' } },
          { q: { ru: 'Препрод — это тестовый стенд?', en: 'Is staging a non-production environment?' }, a: { ru: 'Да: препрод (стейджинг) — последний стенд перед продом, настроен как прод. До него идут дев и тест.', en: 'Yes: staging (pre-prod) is the last one before production and is set up like production. Dev and test come before it.' } },
          { q: { ru: 'Чем staging отличается от test environment?', en: 'How is staging different from a test environment?' }, a: { ru: 'Тестовая среда проверяет, что изменения всех работают вместе. Стейджинг, или препрод, проверяет изменение в условиях, как на проде.', en: 'A test environment checks that everyone’s changes work together. Staging, or pre-prod, checks a change under production-like conditions.' } },
          { q: { ru: 'Что можно ИИ-агенту на стенде?', en: 'What may an AI agent do on a stand?' }, a: { ru: 'Воспроизводить баги и проверять изменения. В прод агент не пишет.', en: 'Reproduce bugs and check changes. The agent does not write to production.' } },
          { q: { ru: 'Стенд и среда — одно и то же?', en: 'Are a stand and an environment the same thing?' }, a: { ru: 'Почти. Среда — общее слово для любой копии системы, включая прод и локальную у разработчика. Стендом обычно зовут общую тестовую среду на сервере команды: всё, кроме локальной среды и прода.', en: 'Almost. Environment is the general word for any copy of a system, including production and the developer’s local one. A stand usually means a shared test environment on the team’s server: everything except the local environment and production.' } },
          { q: { ru: 'Что такое стенд простыми словами?', en: 'What is a test stand in plain words?' }, a: { ru: 'Запасная копия программы, на которой репетируют. Как прогон спектакля перед премьерой: ошибку допустить можно, зрители её не увидят. Премьера — это прод, где работают настоящие пользователи.', en: 'A spare copy of the program used for rehearsal, like a dress rehearsal before opening night: a mistake is allowed because the audience does not see it. Opening night is production, where real users work.' } },
          { q: { ru: 'Чем стенд отличается от тестовой среды?', en: 'How is a stand different from a test environment?' }, a: { ru: 'Это одно понятие в двух названиях. ISTQB определяет test environment как среду с оборудованием, имитаторами и программами для проверки, а в командах разработки её называют стендом. Слово «тест» в ряду дев, тест, препрод обозначает только одну из сред: интеграционную, где собирают изменения всех команд.', en: 'They are one concept under two names. ISTQB defines a test environment as an environment with hardware, instrumentation, simulators and software needed to conduct a test, and development teams call it a stand. In the row dev, test, pre-prod the word “test” names just one of them: the integration environment where everyone’s changes come together.' } },
          { q: { ru: 'Что подключают к стенду вместо настоящих сервисов?', en: 'What is plugged into a stand instead of real services?' }, a: { ru: 'Базу данных и внешние сервисы подключают копиями настоящих или моками. Копии ближе к правде, моки дешевле, поэтому ими пользуются чаще. От песочницы стенд отличается задачей: песочница ограждает действия агента, а стенд — копия всей системы.', en: 'The database and external services are plugged in as copies of real ones or as mocks. Copies are closer to reality, mocks are cheaper, so mocks are used more often. A sandbox differs in purpose: it fences in the agent’s actions, while a stand is a copy of the whole system.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Тестовый стенд в IT: что это, виды и отличие от прода', en: 'Test environment (test stand): what it is and its types' },
          description: {
            ru: 'Тестовый стенд — отдельная копия системы, где можно ломать, не задевая прод. Виды: дев, тест, препрод, демо; что на каждом можно ИИ-агенту.',
            en: 'A test environment is a separate copy of a system where you can break things without touching production. Types: dev, test, staging, demo.',
          },
        },
        table: {
          title: { ru: 'Семь сред рядом: кто работает, какие данные, что можно ИИ-агенту', en: 'Seven environments side by side: who works, what data, what an AI agent may do' },
          head: { ru: ['Локальная', 'Фича-стенд', 'Дев', 'Тест', 'Препрод', 'Демо', 'Прод'], en: ['Local', 'Feature', 'Dev', 'Test', 'Pre-prod', 'Demo', 'Prod'] },
          rows: [
            { ru: ['Кто работает', 'разработчик', 'автор ветки', 'команда разработки', 'QA и автотесты', 'команда выкладки', 'заказчик, продажи', 'клиенты'], en: ['Who works', 'a developer', 'the branch author', 'the team', 'QA and autotests', 'the release team', 'client, sales', 'customers'] },
            { ru: ['Данные', 'тестовые', 'тестовые', 'тестовые', 'копия рабочих или моки', 'свежая копия рабочих', 'подготовленные примеры', 'настоящие'], en: ['Data', 'test', 'test', 'test', 'a copy of production or mocks', 'a fresh copy of production', 'prepared samples', 'real'] },
            { ru: ['Что проверяют', 'пишу и пробую', 'одну функцию отдельно', 'что код сходится', 'что изменения всех работают вместе', 'выкладку как на проде', 'показ готовой версии', 'работу людей'], en: ['What it checks', 'write and try', 'one feature on its own', 'that code fits together', 'that everyone’s changes work together', 'the release as in production', 'showing a finished version', 'users at work'] },
            { ru: ['Что можно ИИ-агенту', 'писать код, гонять тесты', 'поднять и проверить ветку', 'править и проверять', 'воспроизводить баги, гонять автотесты', 'только проверки, правки через выкладку', 'смотреть и показывать, без правок', 'только читать, писать нельзя'], en: ['What an AI agent may do', 'write code, run tests', 'raise and check a branch', 'edit and check', 'reproduce bugs, run autotests', 'run checks only; edits arrive via release', 'look and show, no edits', 'read only, no writes'] },
          ],
        },
        notes: {
          title: { ru: 'Что говорит глоссарий ISTQB', en: 'What the ISTQB glossary says' },
          items: [
            { name: { ru: 'ISTQB: test environment (тестовая среда)', en: 'ISTQB: test environment' }, text: { ru: 'Международный глоссарий тестирования ISTQB определяет тестовую среду так: «An environment containing hardware, instrumentation, simulators, software tools, and other support elements needed to conduct a test.» То есть среда с оборудованием, приборами, имитаторами, программами и всем остальным, что нужно для проверки. В программных командах такую среду зовут тестовым стендом.', en: 'The ISTQB glossary defines a test environment this way: “An environment containing hardware, instrumentation, simulators, software tools, and other support elements needed to conduct a test.” In software teams such an environment is what a test stand is.' } },
          ],
        },
        sites: [{ url: 'https://glossary.istqb.org/', label: { ru: 'Глоссарий ISTQB: термин test environment', en: 'ISTQB glossary: the term test environment' } }],
        screens: [
          { ru: 'Стенд собирают как копию прода. Сервис копируют целиком, а его зависимости, то есть базу и внешние сервисы, подключают двумя способами: копиями настоящих, это ближе к правде, или моками, это дешевле и быстрее. Агент работает на стенде, а в прод не пишет.', en: 'A non-production environment is built as a copy of production. The service is copied whole, and its dependencies, the database and outside services, are plugged in two ways: as copies of the real ones, which is closer to reality, or as mocks, which is cheaper and faster. The agent works there and does not write to production.' },
          { ru: 'Изменение идёт слева направо. С локальной среды код уходит двумя путями: на дев после слияния и на фича-стенд, где проверяют одну ветку. Оба пути сходятся на тесте, там интегрируются все. Дальше препрод проверяет, как изменение поведёт себя на проде, демо показывает его клиенту, и только потом оно попадает в прод. Всё, что в рамке, — тестовые стенды.', en: 'A change moves left to right. From the local environment code goes two ways: to dev after a merge and to a feature stand where one branch is checked. Both ways meet on test, where everyone integrates. Then pre-prod checks how the change behaves like on production, demo shows it to the client, and only then it reaches production. Everything inside the frame is a non-production environment.' },
        ],
        parts: { title: { ru: 'Где проверяют изменения: локальная среда и тестовые стенды', en: 'Where changes are checked: the local environment and test stands' }, slugs: ['local-env', 'feature-stand', 'dev-env', 'test-env', 'preprod', 'demo-env'] },
      },
      {
        slug: 'preprod',
        name: { ru: 'Препрод', en: 'Staging (pre-prod)' },
        aka: { ru: 'предпрод, предпроизводственная среда, pre-production, stage, стейджинг, staging', en: 'staging environment, pre-production, preprod, stage' },
        def: {
          ru: 'Препрод (пишут и «препрод», и «предпрод»; от английского pre-production) — среда, настроенная как прод, где релиз проходит последнюю проверку перед выкладкой: те же настройки, свежая копия рабочих данных, настоящих клиентов нет. Чаще всего препрод и стейджинг — одно и то же. Приёмочное тестирование пользователями (UAT) идёт здесь или на тестовой среде, смотря как устроена команда.',
          en: 'Preprod (pre-production) is an environment set up like production where a release gets its last check before going live: the same settings, a fresh copy of production data, no real customers. Most teams use the word as a synonym of staging. User acceptance testing (UAT) may happen there or on the test environment, depending on the team.',
        },
        match: { ru: ['препрод\\p{L}*', 'предпрод\\p{L}*', 'стейджинг\\p{L}*'], en: ['pre-?prod(?:uction)?', 'staging(?: environments?)?'] },
        related: ['environment', 'test-stand', 'dev-env', 'demo-env', 'prod', 'time-to-market', 'sandbox', 'smoke-testing', 'dump', 'e2e-test'],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Препрод (предпрод): что это в IT и чем отличается от прода', en: 'Preprod meaning: preprod vs staging vs UAT' },
          description: {
            ru: 'Препрод (предпрод) — копия прода, где проверяют релиз до выкладки. Чем отличается от теста и прода, что на нём проверяют, как писать правильно.',
            en: 'Preprod (pre-production) is a production-like environment for the last check before release. Preprod vs staging, UAT, test and prod in one table.',
          },
        },
        faq: [
          { q: { ru: 'Как правильно: препрод или предпрод?', en: 'How is it spelled: preprod or pre-prod?' }, a: { ru: 'Верны оба написания: слово пришло из английского pre-production, словарной нормы нет. Выберите одно и пишите так во всём документе.', en: 'Both spellings are fine: the word comes from pre-production and has no dictionary norm. Pick one and use it throughout a document.' } },
          { q: { ru: 'Препрод — это что?', en: 'What is pre-prod?' }, a: { ru: 'Предпоследняя ступень перед продом: копия рабочей среды, где проверяют, как изменение поведёт себя в боевых условиях.', en: 'The step right before production: a copy of the live environment where a change is checked under real conditions.' } },
          { q: { ru: 'Что проверяют на препроде?', en: 'What is checked on pre-prod?' }, a: { ru: 'Сам релиз в условиях, как на проде: короткий прогон главных сценариев, сквозные сценарии, обновление базы на копии рабочих данных и ручную проверку QA перед выкладкой.', en: 'The release itself under production-like settings: a quick run of the key paths, end-to-end scenarios, database migrations on a copy of production data and a manual QA check before release.' } },
          { q: { ru: 'Препрод и стейджинг — одно и то же?', en: 'Are pre-prod and staging the same?' }, a: { ru: 'В одних командах да, в других препрод стоит после тестового стенда. Смотрите, как названо у вас, и договоритесь об одном слове.', en: 'In some teams yes, in others pre-prod comes after the test environment. Check how your team uses the words and agree on one.' } },
          { q: { ru: 'Нужен ли препрод?', en: 'Do you need pre-prod?' }, a: { ru: 'Обычно небольшим командам хватает тестового стенда и прода. Препрод удлиняет цикл поставки: качество растёт, но растёт и time to market, потому что изменение дольше идёт до пользователей. Он нужен там, где ошибка на проде стоит дорого.', en: 'Small teams usually get by with a test environment and production. Pre-prod lengthens the delivery cycle: quality goes up, but so does time to market, because a change takes longer to reach users. It is for places where a mistake in production is expensive.' } },
          { q: { ru: 'Откуда в препроде данные?', en: 'Where does pre-prod data come from?' }, a: { ru: 'Из дампа: копии данных рабочей базы в одном файле. Личные данные из него убирают.', en: 'From a dump: a copy of the live database data in one file. Personal data is removed from it.' } },
          { q: { ru: 'Что делает ИИ-агент на препроде?', en: 'What does an AI agent do on pre-prod?' }, a: { ru: 'Запускает проверки. Правки попадают туда через выкладку, напрямую агент их не вносит.', en: 'Runs checks. Changes reach it through a release; the agent does not edit it directly.' } },
          { q: { ru: 'Препрод и UAT: в чём разница?', en: 'Preprod vs UAT: what is the difference?' }, a: { ru: 'Препрод — среда, а UAT (user acceptance testing, приёмочное тестирование пользователями) — вид проверки. ISTQB определяет UAT как приёмку будущими пользователями в (имитируемой) рабочей среде. Проходит она на препроде или на тестовой среде: Wikipedia отмечает, что приёмка бывает частью теста, частью стейджа или отдельной ступенью.', en: 'Preprod is an environment, UAT (user acceptance testing) is a kind of check. ISTQB defines UAT as acceptance testing by future users in a (simulated) operational environment. It runs on preprod or on the test environment: Wikipedia notes that acceptance may be part of test, part of stage, or separate.' } },
          { q: { ru: 'Что значит preprod?', en: 'What does preprod mean?' }, a: { ru: 'Сокращение от pre-production: среда непосредственно перед продом. Wikipedia перечисляет имена одной и той же ступени: “Staging / Stage / Model / Pre-production / External-client acceptance / Demo”, поэтому в каждой команде стоит уточнить, что значит слово у них. Общее у всех: среда, похожая на прод, где релиз проверяют до выкладки.', en: 'Preprod is short for pre-production: the environment right before production. Wikipedia lists these names for the same slot: “Staging / Stage / Model / Pre-production / External-client acceptance / Demo”, so check what the word means in each team. What they share is an environment that mirrors production, where a release is checked before it ships.' } },
          { q: { ru: 'Препрод и стейджинг: в чём разница?', en: 'Preprod vs staging: what is the difference?' }, a: { ru: 'В большинстве источников разницы нет. Wikipedia называет pre-production одним из имён стейджинга, а Atlassian описывает staging как “a pre-production environment, where the systems administration team can establish exact procedures prior to rollout”. Разница бывает внутри команды, если препрод поставили отдельной ступенью после теста: тогда её фиксируют договорённостью.', en: 'In most sources there is none. Wikipedia names pre-production as one of the names of staging, and Atlassian describes staging as “a pre-production environment, where the systems administration team can establish exact procedures prior to rollout”. A difference appears inside a team if pre-prod is a separate step after test: then it is fixed by agreement.' } },
        ],
        table: {
          title: { ru: 'Дев, тест, стейджинг, препрод, UAT и прод рядом', en: 'Dev, test, staging, preprod, UAT and prod side by side' },
          head: { ru: ['Дев', 'Тест', 'Стейджинг', 'Препрод', 'UAT', 'Прод'], en: ['Dev', 'Test', 'Staging', 'Pre-prod', 'UAT', 'Prod'] },
          rows: [
            { ru: ['Цель', 'писать и пробовать изменения', 'проверить, что изменения всех работают вместе', 'проверить релиз как на проде', 'последняя проверка перед выкладкой, часто то же, что стейджинг', 'принять систему будущими пользователями', 'обслуживать настоящих пользователей'], en: ['Goal', 'write and try changes', 'check that everyone’s changes work together', 'check the release as in production', 'last check before release, often the same as staging', 'acceptance by future users', 'serve real users'] },
            { ru: ['Данные', 'тестовые', 'копия рабочих или моки', 'свежая копия рабочих', 'свежая копия рабочих', 'зависит от команды', 'настоящие'], en: ['Data', 'test', 'a copy of production or mocks', 'a fresh copy of production', 'a fresh copy of production', 'depends on the team', 'real'] },
            { ru: ['Кто заходит', 'разработчики', 'QA и автотесты', 'QA и команда выкладки', 'QA и команда выкладки', 'будущие пользователи или заказчик', 'клиенты'], en: ['Who works there', 'developers', 'QA and autotests', 'QA and the release team', 'QA and the release team', 'future users or the client', 'customers'] },
            { ru: ['Чем отличается от прода', 'настройки для разработки', 'настройки для проверок', 'настройки как на проде, клиентов нет', 'то же, что стейджинг, или отдельная ступень перед продом', 'вид проверки; идёт на тесте или на стейджинге', 'настоящие данные и клиенты'], en: ['How it differs from prod', 'settings for development', 'settings for testing', 'production-like settings, no customers', 'same as staging, or a separate step before prod', 'a kind of check; runs on test or staging', 'real data and customers'] },
          ],
        },
        notes: {
          title: { ru: 'Что говорят источники про препрод, стейджинг и UAT', en: 'What sources say about preprod, staging and UAT' },
          items: [
            { name: { ru: 'Wikipedia: Deployment environment', en: 'Wikipedia: Deployment environment' }, text: { ru: 'Страница перечисляет имена одной ступени: “Staging / Stage / Model / Pre-production / External-client acceptance / Demo” — и пишет: “A stage, staging or pre-production environment is an environment for testing”. О приёмке сказано: “Acceptance may be considered part of test, part of stage, or be separate”.', en: 'The page lists the names of one slot: “Staging / Stage / Model / Pre-production / External-client acceptance / Demo”, and says: “A stage, staging or pre-production environment is an environment for testing”. On acceptance it says: “Acceptance may be considered part of test, part of stage, or be separate”.' } },
            { name: { ru: 'AWS Well-Architected: DevOps Guidance', en: 'AWS Well-Architected: DevOps Guidance' }, text: { ru: 'AWS требует хотя бы один стейджинг: “At a minimum, have a staging environment that you monitor closely to catch potential issues early.” Тестовые среды делают “as production-like as possible”.', en: 'AWS asks for at least one staging environment: “At a minimum, have a staging environment that you monitor closely to catch potential issues early.” Testing environments are made “as production-like as possible”.' } },
            { name: { ru: 'ISTQB: user acceptance testing', en: 'ISTQB: user acceptance testing' }, text: { ru: 'Глоссарий ISTQB определяет UAT: “Acceptance testing carried out by future users in a (simulated) operational environment focusing on user requirements and needs.” Определение не привязывает приёмку к конкретной среде.', en: 'The ISTQB glossary defines UAT: “Acceptance testing carried out by future users in a (simulated) operational environment focusing on user requirements and needs.” The definition does not tie acceptance to a particular environment.' } },
            { name: { ru: 'Atlassian: staging', en: 'Atlassian: staging' }, text: { ru: 'Руководство Atlassian по Jira называет staging так: “a pre-production environment, where the systems administration team can establish exact procedures prior to rollout”.', en: 'The Atlassian guide for Jira describes staging as “a pre-production environment, where the systems administration team can establish exact procedures prior to rollout”.' } },
          ],
        },
        sites: [
          { url: 'https://istqb-glossary.page/user-acceptance-testing/', label: { ru: 'Глоссарий ISTQB: user acceptance testing', en: 'ISTQB glossary: user acceptance testing' } },
          { url: 'https://confluence.atlassian.com/adminjiraserver071/establishing-staging-server-environments-for-jira-applications-802592273.html', label: { ru: 'Atlassian: staging-среды для Jira', en: 'Atlassian: staging server environments for Jira' } },
          { url: 'https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/qa.tem.1-establish-dedicated-testing-environments.html', label: { ru: 'AWS Well-Architected: QA.TEM.1, тестовые среды', en: 'AWS Well-Architected: QA.TEM.1, dedicated testing environments' } },
        ],
        compare: {
          title: { ru: 'Чем препрод отличается от теста', en: 'How pre-prod differs from the test environment' },
          head: { ru: ['Тест', 'Препрод'], en: ['Test', 'Pre-prod'] },
          headSlugs: ['test-env', 'preprod'],
          rows: [
            { ru: ['Что проверяют', 'что изменения всех работают вместе', 'как оно поведёт себя как на проде'], en: ['What it checks', 'that everyone’s changes work together', 'how it behaves like on production'] },
            { ru: ['Настройки', 'удобные для проверок', 'как на проде'], en: ['Settings', 'convenient for testing', 'same as production'] },
            { ru: ['Данные', 'копия рабочих или моки', 'свежая копия рабочих'], en: ['Data', 'a copy of production or mocks', 'a fresh copy of production'] },
            { ru: ['Есть всегда', 'почти всегда', 'не всегда'], en: ['Always there', 'almost always', 'not always'] },
          ],
        },
      },
      {
        slug: 'demo-env',
        name: { ru: 'Демо-стенд', en: 'Demo environment' },
        aka: { ru: 'демо, демо-среда, demo', en: 'demo, demo stand' },
        def: {
          ru: 'Демо-стенд — среда для показа продукта заказчику или коллегам. От препрода отличается задачей: препрод проверяет изменение в условиях прода, а демо показывает готовую версию людям. Часто демо и есть сам прод: показывают на рабочей системе, например с отдельной демо-учётной записью. Но бывает и отдельный стенд со стабильной версией и подготовленными примерами данных, чтобы показ прошёл гладко. Правки на такой стенд попадают через выкладку, как и на прод.',
          en: 'A demo environment is where a product is shown to a client or colleagues. It differs from pre-prod in purpose: pre-prod checks a change under production conditions, and demo shows a finished version to people. Often the demo is production itself: the product is shown on the live system, for example with a separate demo account. But there can also be a separate stand with a stable version and prepared sample data so the showing goes smoothly. Changes reach such a stand through a release, as they do production.',
        },
        match: { ru: ['демо[- ]?стенд\\p{L}*', 'демо[- ]?сред\\p{L}*'], en: ['demo environments?', 'demo stands?'] },
        related: ['environment', 'preprod', 'prod', 'test-stand'],
        faq: [
          { q: { ru: 'Демо-стенд — что это?', en: 'What is a demo environment?' }, a: { ru: 'Среда для показа продукта заказчику или коллегам.', en: 'An environment for showing the product to a client or colleagues.' } },
          { q: { ru: 'Демо — это прод?', en: 'Is demo the same as production?' }, a: { ru: 'Часто да: показывают на рабочей системе с отдельной демо-учётной записью. Бывает и отдельный стенд с подготовленными данными.', en: 'Often yes: the showing happens on the live system with a separate demo account. There can also be a separate stand with prepared data.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Демо-стенд: что это и чем отличается от препрода и прода', en: 'Demo environment: what it is and how it differs from pre-prod and production' },
          description: {
            ru: 'Демо-стенд — среда для показа продукта заказчику: стабильная версия и подготовленные данные. Чем отличается от препрода и прода.',
            en: 'A demo environment is where a product is shown to a client: a stable version and prepared data. How it differs from pre-prod and production.',
          },
        },
      },
      {
        slug: 'prod',
        name: { ru: 'Прод', en: 'Production' },
        aka: { ru: 'продакшен, production, боевая среда', en: 'prod, live environment' },
        def: {
          ru: 'Прод (production, боевая среда) — рабочая версия системы, с которой работают настоящие пользователи, и данные в ней настоящие. Ошибка здесь стоит дороже всего: пользователи теряют время или деньги. Из разговоров команд: «выкатить в прод» — выложить новую версию пользователям, «упал прод» — рабочая система перестала отвечать, «баг на проде» — ошибка, которую уже видят пользователи. Пример: интернет-магазин, где покупатели оформляют заказы сегодня, и есть прод; его копия на сервере команды, где пробуют новую корзину без настоящих платежей, — тестовый стенд. Изменения доходят до прода через проверки на стендах, а ИИ-агент в прод не пишет: правки переносит выкладка, обычно с подтверждением человека.',
          en: 'Prod (production, the live environment) is the working version of a system that real users use, and its data is real. A mistake here costs the most: users lose time or money. Team talk: “push to prod” means releasing a new version to users, “prod is down” means the live system stopped responding, “a bug in prod” means an error users already see. Example: an online shop where customers place orders today is production; its copy on the team’s server, where a new cart is tried with no real payments, is a test stand. Changes reach production through checks on the stands, and an AI agent does not write to production: a release moves the changes, usually with a person’s confirmation.',
        },
        match: { ru: ['прод(?:а|е|у|ом)?', 'продакшен\\p{L}*', 'боев\\p{L}* сред\\p{L}*'], en: ['prod', 'production environments?'] },
        related: ['environment', 'test-stand', 'preprod', 'demo-env', 'time-to-market', 'ci-cd'],
        faq: [
          { q: { ru: 'Прод — что это в IT?', en: 'What is production in IT?' }, a: { ru: 'Среда, с которой работают настоящие пользователи, и данные в ней настоящие.', en: 'The environment real users work with, with real data.' } },
          { q: { ru: 'Почему на прод не пишут напрямую?', en: 'Why not write to production directly?' }, a: { ru: 'Ошибка там стоит дороже всего, поэтому изменения идут через проверки на стендах, а выкладку обычно подтверждает человек.', en: 'A mistake there costs the most, so changes go through checks on the stands, and a person usually confirms the release.' } },
          { q: { ru: 'Что такое прод в программировании?', en: 'What does prod mean in programming?' }, a: { ru: 'Рабочая версия системы на серверах, с которой работают клиенты. «Выкатить на прод» значит выложить изменение пользователям, «упал прод» — рабочая система перестала работать.', en: 'The live version of the system on the servers that customers use. “Deploy to prod” means releasing a change to users; “prod is down” means the live system stopped working.' } },
          { q: { ru: 'Прод и продакшен — одно и то же?', en: 'Are prod and production the same thing?' }, a: { ru: 'Да: «прод» — сокращение от английского production, по-русски ещё говорят «боевая среда».', en: 'Yes: prod is short for production, also called the live environment.' } },
          { q: { ru: 'Чем прод отличается от препрода?', en: 'How is production different from pre-prod?' }, a: { ru: 'Препрод — копия прода для последней проверки перед выкладкой, клиентов на нём нет. На проде работают клиенты, и ошибка там стоит дороже всего.', en: 'Pre-prod is a copy of production for the last check before release, with no customers on it. Customers work on production, and a mistake there costs the most.' } },
          { q: { ru: 'Можно ли тестировать на проде?', en: 'Can you test in production?' }, a: { ru: 'Основную проверку проводят на стендах до прода, но часть проверок идёт и на проде. Канареечный релиз сначала отдаёт новую версию малой группе пользователей и расширяет выкладку, когда всё в порядке. Агент и тут не пишет в прод напрямую.', en: 'The main checks run on the stands before production, but some checks do run in production. A canary release first gives the new version to a small group of users and widens the rollout once it is safe. The agent still does not write to production directly.' } },
          { q: { ru: 'Что значит запустить в прод?', en: 'What does it mean to launch to production?' }, a: { ru: 'Выложить готовую версию программы на рабочие серверы, чтобы ею начали пользоваться настоящие пользователи. Перед этим версия проходит проверки на стендах: сначала дев и тест, затем препрод. Говорят по-разному: выкатить в прод, задеплоить в прод, выпустить релиз. Для осторожного запуска часть команд сначала отдаёт новую версию малой группе пользователей (канареечный релиз).', en: 'To put a finished version of the program on the live servers so that real users start using it. Before that the version passes checks on the stands: dev and test first, then pre-prod. People say it in several ways: push to prod, deploy to prod, ship a release. For a careful launch, some teams first give the new version to a small group of users (a canary release).' } },
          { q: { ru: 'Что значит «на прод»?', en: 'What does “to prod” mean?' }, a: { ru: 'Выкладка на рабочую систему. «Залить на прод» и «катим на прод» значат отправить новую версию с тестового стенда на серверы, где работают клиенты. Фраза «баг на проде» говорит, что ошибка есть у настоящих пользователей, а «воспроизвели на стенде» — что её удалось повторить на копии.', en: 'Releasing to the live system. “Push to prod” and “rolling to prod” mean sending a new version from a test stand to the servers where customers work. “A bug in prod” says real users have the error, and “reproduced on the stand” says it was repeated on a copy.' } },
          { q: { ru: 'Что значит «упал прод»?', en: 'What does “prod is down” mean?' }, a: { ru: 'Рабочая система перестала отвечать или работает с ошибками: сайт не открывается, оплата не проходит. Команда в такой момент возвращает работу прода первым делом и только потом ищет причину. Ошибка, которую видно только на стенде, прод не роняет: стенд — отдельная копия.', en: 'The live system stopped responding or runs with errors: the site does not open, payment fails. At that moment a team restores production first and looks for the cause afterwards. An error seen only on a stand does not bring production down: the stand is a separate copy.' } },
        ],
        table: {
          title: { ru: 'Дев, тест, прод: цель, данные, кто работает', en: 'Dev, test, prod: goal, data, who works' },
          head: { ru: ['Дев', 'Тест', 'Прод'], en: ['Dev', 'Test', 'Prod'] },
          rows: [
            { ru: ['Цель', 'писать и пробовать изменения', 'проверить, что изменения всех работают вместе', 'обслуживать настоящих пользователей'], en: ['Goal', 'write and try changes', 'check that everyone’s changes work together', 'serve real users'] },
            { ru: ['Данные', 'тестовые', 'копия рабочих или моки', 'настоящие'], en: ['Data', 'test', 'a copy of production or mocks', 'real'] },
            { ru: ['Кто работает', 'команда разработки', 'QA и автотесты', 'клиенты'], en: ['Who works', 'the dev team', 'QA and autotests', 'customers'] },
            { ru: ['Что можно ИИ-агенту', 'править и проверять', 'воспроизводить баги, гонять автотесты', 'только читать, писать нельзя'], en: ['What an AI agent may do', 'edit and check', 'reproduce bugs, run autotests', 'read only, no writes'] },
          ],
        },
        notes: {
          title: { ru: 'Что говорят первоисточники про прод', en: 'What primary sources say about production' },
          items: [
            { name: { ru: 'Wikipedia: Deployment environment', en: 'Wikipedia: Deployment environment' }, text: { ru: 'Статья о средах развёртывания говорит о проде: “it is the environment that users directly interact with”. То есть среда, с которой пользователи работают напрямую.', en: 'The article on deployment environments says of production: “it is the environment that users directly interact with”.' } },
            { name: { ru: 'AWS Well-Architected: DevOps Guidance', en: 'AWS Well-Architected: DevOps Guidance' }, text: { ru: 'Руководство AWS велит выкладывать изменения в тестовые среды раньше прода: “Deploy integrated changes into these environments before they are deployed to production.” Такие среды делают максимально похожими на прод: “These environments are as production-like as possible”.', en: 'AWS guidance says to deploy changes to testing environments before production: “Deploy integrated changes into these environments before they are deployed to production.” Such environments are kept close to production: “These environments are as production-like as possible”.' } },
            { name: { ru: 'Google SRE: Release Engineering', en: 'Google SRE: Release Engineering' }, text: { ru: 'В книге Google про надёжность (SRE) канареечная выкладка сначала затрагивает немногое: “A typical canary deployment involves starting a few jobs in our production environment…”. Так новую версию пробуют на малой части прода.', en: 'In Google’s SRE book a canary deployment starts small: “A typical canary deployment involves starting a few jobs in our production environment…”. The new version is tried on a small part of production first.' } },
          ],
        },
        sites: [
          { url: 'https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/qa.tem.1-establish-dedicated-testing-environments.html', label: { ru: 'AWS Well-Architected: QA.TEM.1, тестовые среды', en: 'AWS Well-Architected: QA.TEM.1, dedicated testing environments' } },
          { url: 'https://sre.google/sre-book/release-engineering/', label: { ru: 'Google SRE Book: Release Engineering', en: 'Google SRE Book: Release Engineering' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Deployment_environment', label: { ru: 'Википедия: среды развёртывания', en: 'Wikipedia: Deployment environment' } },
        seo: {
          title: { ru: 'Что такое прод в IT и в программировании: простыми словами', en: 'Production (prod): what it is and why it stays untouched' },
          description: {
            ru: 'Прод это в IT и программировании — рабочая версия системы с настоящими пользователями и данными. Что значит «выкатить в прод» и чем прод отличается от теста.',
            en: 'Production is the live environment with real users and data. How it differs from pre-prod and test, and why nobody writes there directly.',
          },
        },
      },
      {
        slug: 'ci-cd',
        name: { ru: 'CI/CD', en: 'CI/CD' },
        aka: { ru: 'непрерывная интеграция и доставка, конвейер, пайплайн, pipeline', en: 'continuous integration and delivery, pipeline, CI/CD pipeline' },
        def: {
          ru: 'CI/CD (непрерывная интеграция и доставка) — практика, при которой каждая правка кода сама проходит цепочку шагов от коммита до выкладки: сборку, автоматические тесты и выкладку на стенд или на прод. Эту цепочку называют конвейером (пайплайном). Как на заводской линии, каждая правка идёт по тем же шагам, и брак останавливается на первом провалившемся. CI значит, что разработчики часто сливают небольшие правки в общую ветку и каждую проверяют; CD значит, что готовую версию можно выложить в любой момент, а при «непрерывном развёртывании» она выкладывается сама.',
          en: 'CI/CD (continuous integration and continuous delivery) is a practice where every code change automatically goes through a chain of steps from commit to release: build, automated tests, and deployment to a stand or to production. The chain is called a pipeline. Like a factory line, each change goes through the same steps, and a defect stops at the first step that fails. CI means developers often merge small changes into a shared branch and each one is checked; CD means a ready version can be released at any moment, and with “continuous deployment” it is released automatically.',
        },
        screens: [
          { ru: 'Конвейер состоит из двух половин. CI проверяет каждую правку кода, CD доставляет проверенную версию до пользователей. Упавший шаг останавливает правку: дальше она не идёт.', en: 'The pipeline has two halves. CI checks every code change, CD delivers the checked version to users. A failing step stops the change: it goes no further.' },
          { ru: 'CI (continuous integration, «непрерывная интеграция») значит, что разработчики часто сливают небольшие правки в общую ветку и каждую проверяют. Интеграция здесь — это слияние работы разных людей в одну общую версию кода, а слово «непрерывная» означает, что слияния происходят так часто, что работа разных людей почти не расходится. Каждое слияние автоматически собирается и проходит тесты, поэтому конфликт или ошибка находится через минуты после правки, пока она мала, а не за недели до релиза. Условия: правки небольшие, общая ветка всегда остаётся рабочей, сборка и тесты занимают минуты, упавшую сборку чинят немедленно.', en: 'CI (continuous integration) means developers often merge small changes into the shared branch and check each one. Integration here is the merging of different people’s work into one shared version of the code, and “continuous” means the merges happen so often that people’s work hardly drifts apart. Every merge is built and tested automatically, so a conflict or an error is found minutes after the change, while it is small, not weeks before a release. Conditions: changes are small, the shared branch always stays working, build and tests take minutes, and a failed build is fixed at once.' },
          { ru: 'CD (continuous delivery, «непрерывная доставка») значит, что каждая версия, прошедшая проверки CI, сама доставляется по стендам (тест, препрод) до состояния «готово к выкладке»: выложить её на прод можно в любой момент одним решением человека. Вариант continuous deployment («непрерывное развёртывание») убирает и это решение: версия, прошедшая все проверки, выкладывается на прод сама. Доставка здесь означает весь путь версии от общей ветки до прода, а не только последний шаг выкладки.', en: 'CD (continuous delivery) means that every version that passed the CI checks is delivered automatically through the stands (test, pre-prod) to the state “ready to release”: it can be released to production at any moment by one decision of a person. The continuous deployment variant removes that decision too: a version that passes all the checks is released to production by itself. Delivery here means the whole path of a version from the shared branch to production, not only the last step of the release.' },
        ],
        match: { ru: ['CI/CD', 'CI\\/CD', 'непрерывн\\p{L}* интеграци\\p{L}*', 'непрерывн\\p{L}* доставк\\p{L}*', 'пайплайн\\p{L}*'], en: ['CI/CD', 'CI\\/CD', 'continuous integration', 'continuous delivery', 'continuous deployment', 'CI/CD pipelines?'] },
        related: ['automated-test', 'test-stand', 'environment', 'prod', 'change-lead-time', 'deployment-frequency', 'change-fail-rate', 'e2e-test'],
        faq: [
          { q: { ru: 'CI/CD — что это?', en: 'What is CI/CD?' }, a: { ru: 'Практика, при которой каждая правка кода автоматически проходит сборку, тесты и выкладку по одной и той же цепочке шагов, конвейеру.', en: 'A practice where every code change automatically goes through build, tests and deployment along the same chain of steps, a pipeline.' } },
          { q: { ru: 'Чем CI отличается от CD?', en: 'How is CI different from CD?' }, a: { ru: 'CI собирает и проверяет правки, которые часто сливают в общую ветку. CD доводит проверенную версию до выкладки; если она идёт на прод без участия человека, это непрерывное развёртывание.', en: 'CI builds and checks changes that are often merged into a shared branch. CD carries the checked version to release; if it goes to production without a person, that is continuous deployment.' } },
          { q: { ru: 'Что делает конвейер от коммита до выкладки?', en: 'What does a pipeline do from commit to release?' }, a: { ru: 'Собирает программу, запускает автоматические тесты, выкладывает её на стенд и, если всё прошло, на прод.', en: 'It builds the program, runs automated tests, deploys it to a stand and, if everything passed, to production.' } },
          { q: { ru: 'Как CI/CD связан со скоростью поставки?', en: 'How does CI/CD relate to delivery speed?' }, a: { ru: 'Автоматические шаги сокращают время изменения и позволяют выкладывать чаще, поэтому метрики время изменения и частота выкладок растут именно от конвейера.', en: 'Automated steps shorten change lead time and allow more frequent releases, so those delivery metrics improve largely thanks to the pipeline.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/CI/CD', label: { ru: 'Википедия: CI/CD', en: 'Wikipedia: CI/CD' } },
        seo: {
          title: { ru: 'CI/CD: что это, как работает конвейер от коммита до выкладки', en: 'CI/CD: what it is and how a pipeline works from commit to release' },
          description: {
            ru: 'CI/CD автоматически ведёт каждую правку кода через сборку, тесты и стенды до выкладки. Что такое конвейер, чем CI отличается от CD.',
            en: 'CI/CD automatically takes every code change through build, tests and stands to release. What a pipeline is and how CI differs from CD.',
          },
        },
      },
      {
        slug: 'dump',
        name: { ru: 'Дамп базы данных', en: 'Database dump' },
        aka: { ru: 'дамп, дамп БД, SQL-дамп, выгрузка базы', en: 'DB dump, SQL dump, database export' },
        def: {
          ru: 'Дамп базы данных — файл с содержимым базы на определённый момент времени: структурой таблиц и данными. Чаще всего это логический дамп, то есть последовательность команд SQL (CREATE TABLE, INSERT), выполнение которой воссоздаёт базу; такие файлы создают утилиты pg_dump (PostgreSQL) и mysqldump (MySQL). Реже делают физическую копию файлов хранилища. Иногда дампом называют и просто набор данных, выгруженный из базы, и тогда дамп путают с бэкапом. Бэкап — резервная копия, сделанная ради восстановления после сбоя; дамп может служить бэкапом, но его делают и для других целей: для переноса данных между серверами и для развёртывания копии базы на тестовом стенде. Перед загрузкой дампа в препрод или тестовую среду персональные данные удаляют или маскируют, чтобы они не стали доступны лицам без доступа к производственной среде.',
          en: 'A database dump is a file holding the contents of a database at a point in time: the table structure and the data. Most often it is a logical dump, that is, a sequence of SQL statements (CREATE TABLE, INSERT) whose execution recreates the database; such files are produced by the pg_dump (PostgreSQL) and mysqldump (MySQL) utilities. Less often a physical copy of the storage files is made. Sometimes the word “dump” is also used for just a set of data exported from a database, and then a dump is confused with a backup. A backup is a spare copy made to recover after a failure; a dump can serve as a backup, but it is also made for other purposes: moving data between servers and deploying a copy of the database on a test stand. Before a dump is loaded into pre-prod or a test environment, personal data is removed or masked so that it does not become available to persons with no access to the production environment.',
        },
        match: { ru: ['дамп\\p{L}*'], en: ['database dumps?', 'db dumps?', 'sql dumps?'] },
        related: ['backup', 'preprod', 'test-env', 'test-stand', 'prod', 'sql', 'environment'],
        faq: [
          { q: { ru: 'Дамп базы данных — что это?', en: 'What is a database dump?' }, a: { ru: 'Файл с содержимым базы на определённый момент времени (структура таблиц и данные), чаще всего в виде команд SQL, по которым базу можно восстановить.', en: 'A file holding the contents of a database at a point in time (table structure and data), most often as SQL statements from which the database can be restored.' } },
          { q: { ru: 'Зачем дамп нужен для препрода?', en: 'Why is a dump needed for staging?' }, a: { ru: 'Загрузка дампа заполняет базу препрода данными, близкими к производственным, и позволяет проверить выкладку и миграции схемы в условиях, близких к продакшену.', en: 'Loading a dump fills the pre-prod database with data close to production data and makes it possible to check a release and schema migrations under near-production conditions.' } },
          { q: { ru: 'Как очистить личные данные в дампе?', en: 'How to remove personal data from a dump?' }, a: { ru: 'Выполняют маскирование: имена, адреса электронной почты, телефоны и иные персональные данные заменяют вымышленными значениями с сохранением формата и связей между таблицами, чтобы данные оставались пригодными для проверок и не раскрывали реальных людей.', en: 'Masking is applied: names, email addresses, phone numbers and other personal data are replaced with made-up values while the format and the relations between tables are kept, so the data stays usable for tests and reveals no real people.' } },
          { q: { ru: 'Дамп и бэкап — это одно и то же?', en: 'Are a dump and a backup the same thing?' }, a: { ru: 'Нет, хотя их часто путают. Бэкап — резервная копия, сделанная ради восстановления после сбоя, и способы бывают разные, в том числе физическая копия файлов. Дамп — файл с командами SQL или набором данных: его делают и как бэкап, и для переноса данных или тестового стенда.', en: 'No, although they are often confused. A backup is a spare copy made to recover after a failure, and there are several ways to make one, including a physical copy of the files. A dump is a file of SQL statements or a set of data: it is made both as a backup and for moving data or for a test stand.' } },
          { q: { ru: 'Чем дамп отличается от мока базы?', en: 'How is a dump different from a mocked database?' }, a: { ru: 'Дамп содержит реальные данные базы в виде файла. Мок — имитация базы, которая отвечает заранее заданными ответами.', en: 'A dump holds the real data of a database as a file. A mock is an imitation of the database that replies with predefined answers.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Database_dump', label: { ru: 'Википедия: дамп базы данных', en: 'Wikipedia: Database dump' } },
        seo: {
          title: { ru: 'Дамп базы данных: что это и чем отличается от бэкапа', en: 'Database dump: what it is and how it differs from a backup' },
          description: {
            ru: 'Дамп — файл с копией базы данных, чаще всего из команд SQL. Для чего его делают, чем он отличается от бэкапа и почему из него убирают личные данные перед препродом.',
            en: 'A dump is a file with a copy of a database, most often SQL statements. What it is for, how it differs from a backup and why personal data is removed before staging.',
          },
        },
      },
      {
        slug: 'backup',
        name: { ru: 'Бэкап (резервная копия)', en: 'Backup' },
        aka: { ru: 'бэкап, резервная копия, резервное копирование, backup', en: 'backup, spare copy, data backup' },
        def: {
          ru: 'Бэкап (резервная копия) — копия данных или системы, сделанная заранее, чтобы после сбоя, ошибки или потери восстановить их на нужный момент. Бэкапы делают по расписанию, хранят отдельно от оригинала (на другом диске, сервере или в облаке) и обязательно проверяют восстановлением: копия, которую не удалось развернуть, бэкапом не считается. Для базы данных бэкапом может быть логический дамп (команды SQL), физическая копия файлов хранилища или журнал изменений, по которому базу возвращают на любой момент. Дамп служит одним из способов сделать бэкап, но его делают и для других целей, например для переноса данных на тестовый стенд.',
          en: 'A backup is a copy of data or of a system made in advance so that after a failure, an error or a loss it can be restored to a chosen moment. Backups are made on a schedule, stored apart from the original (on another disk, server or in the cloud) and always checked by a restore: a copy that could not be restored does not count as a backup. For a database a backup can be a logical dump (SQL statements), a physical copy of the storage files, or a change log from which the database is returned to any moment. A dump is one way to make a backup, but it is also made for other purposes, for example to move data onto a test stand.',
        },
        match: { ru: ['бэкап\\p{L}*', 'резервн\\p{L}* копи\\p{L}*'], en: ['backups?'] },
        related: ['dump', 'sql', 'prod', 'preprod', 'test-stand', 'environment'],
        faq: [
          { q: { ru: 'Бэкап — что это?', en: 'What is a backup?' }, a: { ru: 'Копия данных или системы, сделанная заранее, чтобы после сбоя восстановить их на нужный момент.', en: 'A copy of data or of a system made in advance so that after a failure it can be restored to a chosen moment.' } },
          { q: { ru: 'Чем бэкап отличается от дампа?', en: 'How is a backup different from a dump?' }, a: { ru: 'Бэкап определяется назначением: это копия для восстановления после сбоя. Дамп определяется формой: это файл с командами SQL или набором данных. Дамп может быть бэкапом, но его делают и для переноса данных или тестового стенда.', en: 'A backup is defined by its purpose: it is a copy for recovery after a failure. A dump is defined by its form: it is a file of SQL statements or a set of data. A dump can be a backup, but it is also made to move data or for a test stand.' } },
          { q: { ru: 'Где хранить бэкапы?', en: 'Where should backups be stored?' }, a: { ru: 'Отдельно от оригинала: на другом диске, на другом сервере или в облаке. Распространённое правило 3-2-1: три копии, на двух разных носителях, одна из них в другом месте.', en: 'Apart from the original: on another disk, on another server or in the cloud. A common rule is 3-2-1: three copies, on two different media, one of them in another place.' } },
          { q: { ru: 'Как понять, что бэкап рабочий?', en: 'How do you know a backup works?' }, a: { ru: 'Только восстановлением: копию периодически разворачивают на отдельном стенде и проверяют, что данные на месте. Неразвёрнутая копия остаётся предположением.', en: 'Only by restoring it: the copy is periodically restored on a separate stand and the data is checked. A copy that has never been restored remains an assumption.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Backup', label: { ru: 'Википедия: резервное копирование', en: 'Wikipedia: Backup' } },
        seo: {
          title: { ru: 'Бэкап (резервная копия): что это и чем отличается от дампа', en: 'Backup: what it is and how it differs from a dump' },
          description: {
            ru: 'Бэкап — резервная копия данных для восстановления после сбоя. Как её делают и хранят, как проверяют и чем бэкап отличается от дампа базы данных.',
            en: 'A backup is a spare copy of data for recovery after a failure. How it is made, stored and checked, and how a backup differs from a database dump.',
          },
        },
      },
    ],
  },
  {
    slug: 'delivery',
    icon: 'tests',
    name: { ru: 'Метрики поставки', en: 'Delivery metrics' },
    hint: { ru: 'Как быстро и как надёжно изменения доходят до пользователей', en: 'How fast and how reliably changes reach users' },
    group: { id: 'delivery', name: { ru: 'Выкладка и среды', en: 'Release and environments' } },
    terms: [
      {
        slug: 'time-to-market',
        name: { ru: 'Time to market', en: 'Time to market' },
        aka: { ru: 'TTM, time2market, время выхода на рынок', en: 'TTM, time2market' },
        def: {
          ru: 'Time to market (TTM, «время выхода на рынок») — сколько проходит от замысла до момента, когда продукт или изменение доступно пользователям. В разработке это длина цикла поставки: чем больше сред и проверок на пути (feature-стенд, дев, тест, препрод, демо), тем она длиннее, но тем меньше ошибок доходит до прода. Поэтому команды решают, сколько проверок оправдано: слишком мало — падает качество, слишком много — продукт опаздывает.',
          en: 'Time to market (TTM) is how long it takes from an idea to the moment a product or a change is available to users. In software it is the length of the delivery cycle: the more environments and checks on the way (feature stand, dev, test, pre-prod, demo), the longer it gets, but the fewer mistakes reach production. So teams decide how many checks are worth it: too few and quality drops, too many and the product is late.',
        },
        match: { ru: ['time[- ]?to[- ]?market', 'time2market', 'врем\\p{L}* выхода на рынок'], en: ['time[- ]?to[- ]?market', 'time2market'] },
        related: ['change-lead-time', 'deployment-frequency', 'preprod', 'test-stand'],
        faq: [
          { q: { ru: 'Time to market — что это?', en: 'What is time to market?' }, a: { ru: 'Сколько проходит от замысла до момента, когда продукт или изменение доступно пользователям.', en: 'How long it takes from an idea until a product or change is available to users.' } },
          { q: { ru: 'Как time to market связан с качеством?', en: 'How is time to market tied to quality?' }, a: { ru: 'Чем больше сред и проверок на пути, тем цикл длиннее, но тем меньше ошибок доходит до прода.', en: 'The more environments and checks on the way, the longer the cycle, but the fewer mistakes reach production.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Time_to_market', label: { ru: 'Википедия: Time to market', en: 'Wikipedia: Time to market' } },
        seo: {
          title: { ru: 'Time to market: что это простыми словами и как связан с качеством', en: 'What is time to market (TTM): delivery cycle, checks and quality' },
          description: {
            ru: 'Time to market (TTM) — время от замысла до выхода продукта к пользователям. Как цикл поставки, среды и проверки влияют на скорость и качество.',
            en: 'Time to market (TTM) is the time from idea to users. How the delivery cycle, environments and checks affect speed and quality.',
          },
        },
      },
      {
        slug: 'dora',
        name: { ru: 'DORA', en: 'DORA' },
        aka: { ru: 'исследование Google Cloud', en: 'Google Cloud research' },
        def: {
          ru: 'DORA — исследовательская программа Google Cloud об эффективности разработки. Её ежегодный отчёт и четыре метрики поставки (частота выкладки, время изменений, доля неудачных изменений, время восстановления) стали общим языком команд. Отчёт 2025 года фиксирует: ИИ повышает скорость поставки, но снижает стабильность.',
          en: 'DORA is a Google Cloud research programme on software delivery performance. Its yearly report and four delivery metrics (deployment frequency, change lead time, change failure rate, recovery time) became a common language for teams. The 2025 report records that AI raises delivery speed but lowers stability.',
        },
        match: { ru: ['DORA'], en: ['DORA'] },
        exact: 'DORA',
        related: ['deployment-frequency', 'change-lead-time', 'change-fail-rate', 'recovery-time', 'quality-gate'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'DORA 2025', en: 'DORA 2025' }, text: { ru: '«AI adoption does continue to have a negative relationship with software delivery stability.»', en: '“AI adoption does continue to have a negative relationship with software delivery stability.”' } },
          ],
        },
        faq: [
          { q: { ru: 'Что такое DORA?', en: 'What is DORA?' }, a: { ru: 'Исследовательская программа Google Cloud об эффективности разработки с ежегодным отчётом и четырьмя метриками поставки.', en: 'A Google Cloud research programme on delivery performance with a yearly report and four delivery metrics.' } },
          { q: { ru: 'Что отчёт DORA 2025 говорит про ИИ?', en: 'What does the DORA 2025 report say about AI?' }, a: { ru: 'ИИ повышает скорость поставки, но снижает стабильность; польза зависит от работы маленькими пакетами.', en: 'AI raises delivery speed but lowers stability; the benefit depends on working in small batches.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report', label: { ru: 'Google Cloud: отчёт DORA 2025', en: 'Google Cloud: the 2025 DORA report' } },
      },
      {
        slug: 'change-lead-time',
        name: { ru: 'Время изменения', en: 'Change lead time' },
        aka: { ru: 'change lead time, lead time for changes', en: 'lead time for changes' },
        def: {
          ru: 'Время изменения (change lead time) — сколько проходит от фиксации правки в хранилище кода (коммита) до момента, когда она работает на проде. Сокращают его маленькими правками, автоматическими проверками и меньшим числом ручных шагов до прода. Чем оно короче, тем быстрее команда доставляет мелкие правки. Отсчёт идёт от готового кода, а у time to market — от идеи.',
          en: 'Change lead time is how long it takes from a change being committed to version control to it running in production. It is shortened with small changes, automated checks and fewer manual steps on the way to production. The shorter it is, the faster the team ships small changes. It counts from ready code, while time to market counts from the idea.',
        },
        match: { ru: ['change lead time', 'lead time'], en: ['change lead time', 'lead time'] },
        related: ['time-to-market', 'deployment-frequency', 'preprod', 'ci-cd'],
        faq: [
          { q: { ru: 'Change lead time — что это?', en: 'What is change lead time?' }, a: { ru: 'Сколько проходит от коммита до момента, когда правка работает на проде.', en: 'How long it takes from a commit until the change runs in production.' } },
          { q: { ru: 'Как сократить время изменения?', en: 'How do you shorten change lead time?' }, a: { ru: 'Маленькими правками, автоматическими проверками и меньшим числом ручных шагов до прода.', en: 'With small changes, automated checks and fewer manual steps on the way to production.' } },
        ],
        source: { url: 'https://dora.dev/guides/dora-metrics/', label: { ru: 'DORA: метрики поставки ПО', en: 'DORA: software delivery metrics' } },
        seo: {
          title: { ru: 'Время изменения (change lead time): что это и как сократить', en: 'Change lead time: what it is and how to shorten it' },
          description: {
            ru: 'Время изменения — сколько проходит от коммита до работы правки на проде. Одна из метрик DORA; как среды и проверки удлиняют путь.',
            en: 'Change lead time is the time from a commit to the change running in production. One of the DORA metrics; how environments and checks lengthen the path.',
          },
        },
      },
      {
        slug: 'deployment-frequency',
        name: { ru: 'Частота выкладок', en: 'Deployment frequency' },
        aka: { ru: 'deployment frequency', en: 'deployment frequency' },
        def: {
          ru: 'Частота выкладок (deployment frequency) — сколько раз за период команда выкладывает изменения на прод или сколько времени проходит между выкладками. Чем больше сред и ручных проверок на пути, тем выкладки реже.',
          en: 'Deployment frequency is how many times in a period a team releases changes to production, or how much time passes between releases. The more environments and manual checks on the way, the rarer the releases.',
        },
        match: { ru: ['частот\\p{L}* выкладок', 'deployment frequency'], en: ['deployment frequency'] },
        related: ['change-lead-time', 'change-fail-rate', 'time-to-market', 'ci-cd'],
        faq: [
          { q: { ru: 'Частота выкладок — что это?', en: 'What is deployment frequency?' }, a: { ru: 'Сколько раз за период команда выкладывает изменения на прод.', en: 'How many times in a period a team releases changes to production.' } },
          { q: { ru: 'От чего зависит частота выкладок?', en: 'What does deployment frequency depend on?' }, a: { ru: 'Чем больше сред и ручных проверок на пути, тем выкладки реже.', en: 'The more environments and manual checks on the way, the rarer the releases.' } },
        ],
        source: { url: 'https://dora.dev/guides/dora-metrics/', label: { ru: 'DORA: метрики поставки ПО', en: 'DORA: software delivery metrics' } },
        seo: {
          title: { ru: 'Частота выкладок (deployment frequency): что это', en: 'Deployment frequency: what it is and what it depends on' },
          description: {
            ru: 'Частота выкладок — сколько раз за период изменения доходят до прода. Метрика DORA и связь с тестовыми стендами и препродом.',
            en: 'Deployment frequency is how many times a period changes reach production. A DORA metric and how it relates to test environments and pre-prod.',
          },
        },
      },
      {
        slug: 'change-fail-rate',
        name: { ru: 'Доля сбойных выкладок', en: 'Change fail rate' },
        aka: { ru: 'change fail rate', en: 'change fail rate, change failure rate' },
        def: {
          ru: 'Доля сбойных выкладок (change fail rate) — какая часть выкладок потребовала срочного вмешательства: отката или быстрой починки (хотфикса). Показывает, насколько хорошо проверки до прода ловят ошибки: для этого нужны тесты и препрод.',
          en: 'Change fail rate is the share of releases that needed immediate intervention: a rollback or a quick fix (hotfix). It shows how well the checks before production catch mistakes, which is what tests and pre-prod are for.',
        },
        match: { ru: ['д\\p{L}* сбойных выкладок', 'change fail(?:ure)? rate'], en: ['change fail(?:ure)? rate'] },
        related: ['deployment-rework-rate', 'recovery-time', 'preprod'],
        faq: [
          { q: { ru: 'Change fail rate — что это?', en: 'What is change fail rate?' }, a: { ru: 'Доля выкладок, которые потребовали срочного вмешательства: отката или хотфикса.', en: 'The share of releases that needed immediate intervention: a rollback or a hotfix.' } },
          { q: { ru: 'Как снизить долю сбойных выкладок?', en: 'How do you lower the change fail rate?' }, a: { ru: 'Ловить ошибки до прода: тестами и проверкой на препроде.', en: 'Catch mistakes before production: with tests and a check on pre-prod.' } },
        ],
        source: { url: 'https://dora.dev/guides/dora-metrics/', label: { ru: 'DORA: метрики поставки ПО', en: 'DORA: software delivery metrics' } },
        seo: {
          title: { ru: 'Доля сбойных выкладок (change fail rate): что это и как снизить', en: 'Change fail rate: what it is and how to reduce it' },
          description: {
            ru: 'Доля сбойных выкладок — какая часть релизов потребовала отката или хотфикса. Метрика DORA: как тесты и препрод её снижают.',
            en: 'Change fail rate is the share of releases that needed a rollback or a hotfix. A DORA metric: how tests and pre-prod reduce it.',
          },
        },
      },
      {
        slug: 'recovery-time',
        name: { ru: 'Время восстановления', en: 'Failed deployment recovery time' },
        aka: { ru: 'failed deployment recovery time, MTTR', en: 'failed deployment recovery time, MTTR' },
        def: {
          ru: 'Время восстановления (failed deployment recovery time) — сколько проходит от сбойной выкладки до момента, когда сервис снова работает как нужно. В прежних версиях DORA эту метрику называли средним временем восстановления, MTTR.',
          en: 'Failed deployment recovery time is how long it takes from a failed release until the service works properly again. Earlier DORA versions called this metric mean time to restore, MTTR.',
        },
        match: { ru: ['MTTR', 'failed deployment recovery time', 'врем\\p{L}* восстановления после сбо\\p{L}*'], en: ['MTTR', 'failed deployment recovery time'] },
        related: ['change-fail-rate', 'change-lead-time'],
        faq: [
          { q: { ru: 'Время восстановления после сбоя — что это?', en: 'What is failed deployment recovery time?' }, a: { ru: 'Сколько проходит от сбойной выкладки до момента, когда сервис снова работает как нужно.', en: 'How long it takes from a failed release until the service works properly again.' } },
          { q: { ru: 'Это то же, что MTTR?', en: 'Is it the same as MTTR?' }, a: { ru: 'Да, в прежних версиях DORA эту метрику называли MTTR — средним временем восстановления.', en: 'Yes, earlier DORA versions called this metric MTTR, mean time to restore.' } },
        ],
        source: { url: 'https://dora.dev/guides/dora-metrics/', label: { ru: 'DORA: метрики поставки ПО', en: 'DORA: software delivery metrics' } },
        seo: {
          title: { ru: 'Время восстановления после сбоя выкладки (MTTR): что это', en: 'Failed deployment recovery time (MTTR): what it is' },
          description: {
            ru: 'Время восстановления — сколько проходит от сбойной выкладки до починки. Метрика DORA, ранее MTTR.',
            en: 'Failed deployment recovery time is how long it takes from a failed release to a fix. A DORA metric, earlier called MTTR.',
          },
        },
      },
      {
        slug: 'deployment-rework-rate',
        name: { ru: 'Доля внеплановых выкладок', en: 'Deployment rework rate' },
        aka: { ru: 'deployment rework rate', en: 'deployment rework rate' },
        def: {
          ru: 'Доля внеплановых выкладок (deployment rework rate) — какая часть выкладок не планировалась и появилась из-за сбоя на проде. Вместе с долей сбойных выкладок показывает нестабильность поставки.',
          en: 'Deployment rework rate is the share of releases that were not planned and happened because of an incident in production. Together with change fail rate it shows the instability of delivery.',
        },
        match: { ru: ['д\\p{L}* внеплановых выкладок', 'deployment rework rate'], en: ['deployment rework rate'] },
        related: ['change-fail-rate', 'recovery-time'],
        faq: [
          { q: { ru: 'Deployment rework rate — что это?', en: 'What is deployment rework rate?' }, a: { ru: 'Доля выкладок, которые не планировались и появились из-за сбоя на проде.', en: 'The share of releases that were not planned and came from an incident in production.' } },
          { q: { ru: 'Что показывает эта метрика?', en: 'What does this metric show?' }, a: { ru: 'Вместе с долей сбойных выкладок — нестабильность поставки.', en: 'Together with the change fail rate, the instability of delivery.' } },
        ],
        source: { url: 'https://dora.dev/guides/dora-metrics/', label: { ru: 'DORA: метрики поставки ПО', en: 'DORA: software delivery metrics' } },
        seo: {
          title: { ru: 'Доля внеплановых выкладок (deployment rework rate): что это', en: 'Deployment rework rate: what it is' },
          description: {
            ru: 'Доля внеплановых выкладок — какая часть релизов появилась из-за сбоя на проде. Метрика DORA рядом с долей сбойных выкладок.',
            en: 'Deployment rework rate is the share of releases that happened because of an incident in production. A DORA metric next to change fail rate.',
          },
        },
      },
    ],
  },
  {
    slug: 'formal',
    icon: 'research',
    name: { ru: 'Формальная верификация', en: 'Formal verification' },
    hint: { ru: 'Языки моделей, проверяющие программы и ошибки, которые они находят', en: 'Modeling languages, checking programs and the errors they find' },
    group: { id: 'theory', name: { ru: 'Теория', en: 'Theory' } },
    terms: [
      {
        slug: 'quint',
        name: { ru: 'Quint', en: 'Quint' },
        aka: { ru: 'язык формальных моделей', en: 'a language for formal models' },
        def: {
          ru: 'Quint — язык, на котором описывают правила системы так, чтобы их можно было запускать и проверять до написания кода. Запись похожа на обычный код и читается инженерами без математической подготовки. Программа перебирает порядки действий и показывает цепочку шагов, где правило нарушается. Проверяют две программы: TLC и Apalache, есть и быстрый случайный прогон.',
          en: 'Quint is a language for describing the rules of a system so that they can be run and checked before any code is written. The notation looks like ordinary code and engineers without a math background can read it. The program tries orders of actions and shows the chain of steps where a rule breaks. Two programs check it: TLC and Apalache, and there is also a quick random simulation.',
        },
        match: { ru: ['Quint'], en: ['Quint'] },
        related: ['model-checking', 'apalache', 'tla-plus', 'invariant', 'qunit'],
        more: { post: 'quint-vs-tla-plus', label: { ru: 'Quint vs TLA+: чем отличаются и что выбрать', en: 'Quint vs TLA+: differences and which to choose' } },
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем Quint отличается от QUnit, Jest и TLA+', en: 'How Quint differs from QUnit, Jest and TLA+' } }, { post: 'tla-alloy-quint-compare', label: { ru: 'TLA+ vs Quint vs Alloy: что выбрать', en: 'TLA+ vs Quint vs Alloy: which to choose' } }, { post: 'quint-models-find-races', label: { ru: 'Как найти гонки и потерянные данные моделями на Quint', en: 'Finding races and lost data with Quint models' } }],
        faq: [
          { q: { ru: 'Quint — что это за язык?', en: 'What is the Quint language?' }, a: { ru: 'Язык, на котором описывают правила системы так, чтобы их можно было запускать и проверять до написания кода. Запись похожа на обычный код.', en: 'A language for describing a system’s rules so they can be run and checked before code is written. It reads like ordinary code.' } },
          { q: { ru: 'Чем Quint отличается от TLA+?', en: 'How is Quint different from TLA+?' }, a: { ru: 'Quint читается как обычный код, TLA+ похож на математические формулы, поэтому порог входа у Quint ниже. Проверяют их одними программами: TLC и Apalache.', en: 'Quint reads like ordinary code, TLA+ looks like math formulas, so Quint is easier to start with. Both are checked by the same programs: TLC and Apalache.' } },
        ],
        source: { url: 'https://quint-lang.org/', label: { ru: 'quint-lang.org — сайт и документация Quint', en: 'quint-lang.org, the Quint site and docs' } },
      },
      {
        slug: 'tla-plus',
        name: { ru: 'TLA+', en: 'TLA+' },
        aka: { ru: 'автор Лесли Лэмпорт', en: 'by Leslie Lamport' },
        def: {
          ru: 'TLA+ — способ описать, как система ведёт себя шаг за шагом, настолько точно, что описание можно проверить программой, как чертёж проверяют до стройки. Например, по чертежу денежного перевода находят, что при сбое между списанием и зачислением деньги пропадают, и делают это до написания кода. Запись похожа на математические формулы, поэтому порог входа выше, чем у Quint. Автор языка Лесли Лэмпорт.',
          en: 'TLA+ is a way to describe how a system behaves step by step so precisely that the description can be checked by a program, the way a blueprint is checked before construction. For example, a blueprint of a money transfer reveals that if a failure hits between the debit and the credit, money vanishes, and this is found before any code is written. The notation resembles mathematical formulas, so the entry step is higher than with Quint. The language was created by Leslie Lamport.',
        },
        match: { ru: ['TLA\\+'], en: ['TLA\\+'] },
        related: ['quint', 'alloy', 'apalache', 'model-checking', 'smt-solver', 'tlc'],
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Quint против TLA+ и Alloy', en: 'Quint versus TLA+ and Alloy' } }, { post: 'tla-alloy-quint-compare', label: { ru: 'TLA+ vs Quint vs Alloy: что выбрать', en: 'TLA+ vs Quint vs Alloy: which to choose' } }],
        faq: [
          { q: { ru: 'TLA+ — что это?', en: 'What is TLA+?' }, a: { ru: 'Способ описать, как система ведёт себя шаг за шагом, настолько точно, что описание можно проверить программой до написания кода. Автор — Лесли Лэмпорт.', en: 'A way to describe how a system behaves step by step so precisely that a program can check the description before code is written. Its author is Leslie Lamport.' } },
          { q: { ru: 'Что находит TLA+?', en: 'What does TLA+ find?' }, a: { ru: 'Цепочки шагов, где правило нарушается. Например, что при сбое между списанием и зачислением деньги пропадают.', en: 'Step sequences that break a rule. For example, that money disappears if a failure happens between the debit and the credit.' } },
        ],
        source: { url: 'https://lamport.azurewebsites.net/tla/tla.html', label: { ru: 'Страница TLA+ Лесли Лэмпорта', en: 'Leslie Lamport’s TLA+ page' } },
        seo: {
          title: { ru: 'TLA+ это язык Лэмпорта для проверки систем до кода', en: 'TLA+: what it is and why use it' },
          description: {
            ru: 'TLA+ — язык Лесли Лэмпорта: систему описывают шаг за шагом и проверяют программами TLC и Apalache до кода. Пример и сравнение с Quint и Alloy.',
            en: 'TLA+ is Leslie Lamport’s language: a system is described step by step and checked by TLC and Apalache before code. An example and a Quint and Alloy comparison.',
          },
        },
        more: { post: 'quint-vs-tla-plus', label: { ru: 'Quint vs TLA+: чем отличаются и что выбрать', en: 'Quint vs TLA+: differences and which to choose' } },
      },
      {
        slug: 'alloy',
        name: { ru: 'Alloy', en: 'Alloy' },
        aka: { ru: 'язык и анализатор моделей', en: 'a modeling language and analyzer' },
        def: {
          ru: 'Alloy — способ описать объекты и связи между ними и попросить программу найти небольшой пример, где правило нарушено. Например, правило «у сотрудника ровно один начальник»: программа находит пример, где у одного сотрудника сразу два начальника. Подходит для проверки устройства данных и прав доступа. Запись, как и у TLA+, математическая. Язык создан в группе проектирования ПО при MIT.',
          en: 'Alloy is a way to describe objects and the links between them and ask a program to find a small example where a rule is broken. For example, the rule “an employee has exactly one boss”: the program finds an example where one employee has two bosses at once. It suits checking the structure of data and access rights. Like TLA+, it uses a mathematical notation. The language was created in the Software Design Group at MIT.',
        },
        match: { ru: ['Alloy'], en: ['Alloy'] },
        related: ['tla-plus', 'quint', 'model-checking'],
        more: { post: 'tla-alloy-quint-compare', label: { ru: 'TLA+ vs Quint vs Alloy: что выбрать', en: 'TLA+ vs Quint vs Alloy: which to choose' } },
        faq: [
          { q: { ru: 'Alloy — что это?', en: 'What is Alloy?' }, a: { ru: 'Способ описать объекты и связи между ними и попросить программу найти небольшой пример, где правило нарушено.', en: 'A way to describe objects and their relations and ask a program to find a small example where a rule breaks.' } },
          { q: { ru: 'Чем Alloy отличается от TLA+?', en: 'How is Alloy different from TLA+?' }, a: { ru: 'Alloy проверяет структуру — объекты и связи. TLA+ проверяет поведение системы шаг за шагом.', en: 'Alloy checks structure: objects and relations. TLA+ checks a system’s behaviour step by step.' } },
        ],
        source: { url: 'https://alloytools.org/', label: { ru: 'alloytools.org — сайт Alloy', en: 'alloytools.org, the Alloy site' } },
      },
      {
        slug: 'tlc',
        name: { ru: 'TLC', en: 'TLC' },
        aka: { ru: 'первая программа проверки TLA+', en: 'the first TLA+ checker' },
        def: {
          ru: 'TLC — первая программа, которая проверяет модели на TLA+. Она перебирает все состояния модели по одному и для каждого проверяет правила, помня, где уже была. Поэтому её работа предсказуема, но мир модели должен быть небольшим: иначе состояний слишком много. Модели на Quint тоже проверяют в TLC: `quint verify` запускают с флагом `--backend=tlc`.',
          en: 'TLC is the first program that checks TLA+ models. It goes through all states of a model one by one and checks the rules in each, remembering where it has been. So its work is predictable, but the world of the model must be small: otherwise there are too many states. Quint models are checked in TLC too: run `quint verify` with the `--backend=tlc` flag.',
        },
        match: { ru: ['TLC'], en: ['TLC'] },
        related: ['tla-plus', 'quint', 'apalache', 'model-checking'],
        faq: [
          { q: { ru: 'TLC — что это?', en: 'What is TLC?' }, a: { ru: 'Первая программа, которая проверяет модели на TLA+: перебирает все состояния модели и для каждого проверяет правила.', en: 'The first program that checks TLA+ models: it walks through every state of the model and checks the rules in each.' } },
          { q: { ru: 'Когда подходит TLC?', en: 'When does TLC fit?' }, a: { ru: 'Когда мир модели небольшой: работа TLC предсказуема, но на большом мире перебор не закончится.', en: 'When the model’s world is small: TLC is predictable, but on a large world the search will not finish.' } },
        ],
        source: { url: 'https://github.com/tlaplus/tlaplus', label: { ru: 'TLA+ Tools и TLC на GitHub', en: 'TLA+ Tools and TLC on GitHub' } },
      },
      {
        slug: 'apalache',
        name: { ru: 'Apalache', en: 'Apalache' },
        aka: { ru: 'символьная проверка моделей', en: 'a symbolic model checker' },
        def: {
          ru: 'Apalache — программа, которая проверяет модели на TLA+ и на Quint. Она переводит их в набор условий и отдаёт SMT-решателю, например Z3: тот рассуждает сразу обо всех исполнениях до заданной длины. Выдаёт цепочку шагов, где правило нарушается.',
          en: 'Apalache is a program that checks models written in TLA+ and Quint. It turns them into a set of conditions and hands them to an SMT solver, for example Z3, which reasons about all executions up to a given length at once. It outputs the chain of steps where a rule breaks.',
        },
        match: { ru: ['Apalache'], en: ['Apalache'] },
        related: ['quint', 'tla-plus', 'tlc', 'model-checking', 'smt-solver', 'z3'],
        faq: [
          { q: { ru: 'Apalache — что это?', en: 'What is Apalache?' }, a: { ru: 'Программа, которая проверяет модели на TLA+ и Quint, переводя их в условия для SMT-решателя, например Z3.', en: 'A program that checks TLA+ and Quint models by turning them into conditions for an SMT solver such as Z3.' } },
          { q: { ru: 'Чем Apalache отличается от TLC?', en: 'How is Apalache different from TLC?' }, a: { ru: 'TLC перебирает состояния по одному. Apalache рассуждает сразу обо всех исполнениях до заданной длины.', en: 'TLC walks states one by one. Apalache reasons about all runs up to a given length at once.' } },
        ],
        source: { url: 'https://apalache-mc.org/', label: { ru: 'apalache-mc.org — сайт Apalache', en: 'apalache-mc.org, the Apalache site' } },
      },
      {
        slug: 'z3',
        name: { ru: 'Z3', en: 'Z3' },
        aka: { ru: 'SMT-решатель от Microsoft Research', en: 'an SMT solver from Microsoft Research' },
        def: {
          ru: 'Z3 — самый известный SMT-решатель: программа подбирает значения под заданные условия. Например, на условия «x плюс y равно десяти, x минус y равно двум» она отвечает «x равен шести, y равен четырём» или доказывает, что решений нет. Apalache отдаёт Z3 условия, полученные из модели, и по ответу строит цепочку шагов до нарушения правила.',
          en: 'Z3 is the best-known SMT solver: a program that picks values for given conditions. For example, for “x plus y equals ten, x minus y equals two” it answers “x is six, y is four”, or proves that no solution exists. Apalache gives Z3 the conditions obtained from a model and builds the chain of steps to the rule violation from its answer.',
        },
        match: { ru: ['Z3'], en: ['Z3'] },
        related: ['smt-solver', 'apalache', 'model-checking'],
        faq: [
          { q: { ru: 'Z3 — что это?', en: 'What is Z3?' }, a: { ru: 'Самый известный SMT-решатель: программа подбирает значения под заданные условия или доказывает, что решений нет.', en: 'The best-known SMT solver: a program that finds values meeting given conditions or proves there are none.' } },
          { q: { ru: 'Зачем Z3 при проверке моделей?', en: 'Why is Z3 used in model checking?' }, a: { ru: 'Apalache отдаёт Z3 условия из модели и по ответу строит цепочку шагов до нарушения правила.', en: 'Apalache passes Z3 the conditions from a model and builds a step sequence to the rule violation from its answer.' } },
        ],
        source: { url: 'https://github.com/Z3Prover/z3', label: { ru: 'Z3 — репозиторий на GitHub', en: 'Z3, the GitHub repository' } },
      },
      {
        slug: 'smt-solver',
        name: { ru: 'SMT-решатель', en: 'SMT solver' },
        aka: { ru: 'например, Z3', en: 'for example, Z3' },
        seo: {
          title: { ru: 'SMT-решатель: что это, пример и связь с Z3 и Apalache', en: 'What is an SMT solver: an example, Z3 and Apalache' },
          description: {
            ru: 'SMT-решатель по набору условий находит значения, при которых все они выполняются, или доказывает, что таких нет. Пример, Z3, Apalache.',
            en: 'An SMT solver takes a set of conditions and finds values satisfying all of them, or proves none exist. An example, Z3 and Apalache.',
          },
        },
        def: {
          ru: 'SMT-решатель — программа, которая по набору условий вроде «сумма больше десяти, а счёт не отрицательный» сама находит значения, при которых все условия выполняются, или доказывает, что таких значений нет. Перебирать всё подряд ей не нужно: она рассуждает о целых классах случаев сразу. Самый известный решатель Z3 создала Microsoft Research. Движок Apalache переводит модель в такие условия и отдаёт их решателю.',
          en: 'SMT solver is a program that, given a set of conditions such as “the sum is greater than ten and the balance is not negative”, finds values for which all conditions hold, or proves that no such values exist. It does not have to try everything one by one: it reasons about whole classes of cases at once. The best-known solver, Z3, was created by Microsoft Research. The Apalache engine turns a model into such conditions and hands them to a solver.',
        },
        match: { ru: ['SMT-решател\\p{L}*'], en: ['SMT solvers?'] },
        related: ['z3', 'apalache', 'model-checking', 'quint', 'computer-algebra-system'],
        faq: [
          { q: { ru: 'SMT-решатель — что это?', en: 'What is an SMT solver?' }, a: { ru: 'Программа, которая по набору условий находит значения, при которых все условия выполняются, или доказывает, что таких значений нет.', en: 'A program that, given a set of conditions, finds values that satisfy all of them or proves none exist.' } },
          { q: { ru: 'Какой SMT-решатель самый известный?', en: 'Which SMT solver is best known?' }, a: { ru: 'Z3.', en: 'Z3.' } },
        ],
        source: { url: 'https://github.com/Z3Prover/z3', label: { ru: 'Z3 — репозиторий решателя на GitHub', en: 'Z3, the solver repository on GitHub' } },
      },
      {
        slug: 'model-checking',
        name: { ru: 'Проверка моделей', en: 'Model checking' },
        aka: { ru: 'model checking', en: 'automatic state exploration' },
        def: {
          ru: 'Проверка моделей — метод, при котором программа автоматически обходит состояния описанной системы и проверяет, что в каждом из них правила соблюдены. Если правило нарушается, метод выдаёт точную цепочку шагов, которой это достигается. Например, модель магазина находит ход «оплата, сбой связи», после которого деньги списаны, а заказа нет: покупатель заплатил и ничего не получил. В отличие от теста, метод не ограничен сценариями, которые придумал человек, но ограничен размером выбранного мира.',
          en: 'Model checking is a method in which a program automatically walks the states of a described system and checks that the rules hold in each of them. If a rule breaks, the method outputs the exact chain of steps that leads there. For example, a shop model finds the move “payment, connection lost” after which the money is charged but there is no order: the buyer paid and got nothing. Unlike a test, the method is not limited to scenarios a person thought of, but it is limited by the size of the chosen world.',
        },
        match: { ru: ['проверк\\p{L}* моделей', 'model checking', 'формальн\\p{L}* модел\\p{L}*'], en: ['model checking', 'formal models?'] },
        related: ['quint', 'invariant', 'apalache', 'tlc', 'alloy', 'automated-test', 'mutation-testing'],
        more: { post: 'quint-models-find-races', label: { ru: 'Как найти гонки и потерянные данные моделями на Quint', en: 'Finding races and lost data with Quint models' } },
        also: [{ post: 'quint-vs-tests-and-tla', label: { ru: 'Чем model checking отличается от тестов', en: 'Model checking vs testing' } }],
        notes: {
          title: { ru: 'Программы проверки', en: 'Model checking tools' },
          items: [
            { name: { ru: 'TLC', en: 'TLC' }, text: { ru: 'первая программа проверки моделей на TLA+: перебирает все состояния по одному, поэтому мир модели должен быть небольшим.', en: 'the first checker for TLA+ models: it walks every state one by one, so the model’s world must be small.' } },
            { name: { ru: 'Apalache', en: 'Apalache' }, text: { ru: 'проверяет модели на TLA+ и Quint: переводит их в условия для SMT-решателя (например, Z3) и рассуждает обо всех исполнениях до заданной длины.', en: 'checks TLA+ and Quint models: it turns them into conditions for an SMT solver such as Z3 and reasons about all executions up to a given length.' } },
            { name: { ru: 'Quint', en: 'Quint' }, text: { ru: 'язык моделей со своим быстрым случайным прогоном; для полной проверки использует TLC и Apalache.', en: 'a modeling language with its own fast random simulation; for full checking it uses TLC and Apalache.' } },
            { name: { ru: 'Alloy', en: 'Alloy' }, text: { ru: 'ищет небольшой пример, где правило о данных или правах нарушено.', en: 'looks for a small example where a rule about data or access rights breaks.' } },
          ],
        },
        faq: [
          { q: { ru: 'Model checking — что это?', en: 'What is model checking?' }, a: { ru: 'Метод, при котором программа обходит все состояния описанной системы и проверяет, что в каждом правила соблюдены.', en: 'A method where a program walks through every state of a described system and checks that the rules hold in each.' } },
          { q: { ru: 'Чем model checking отличается от тестов?', en: 'How is model checking different from tests?' }, a: { ru: 'Тест проверяет сценарий, который вы придумали. Model checking перебирает все порядки действий и при нарушении выдаёт точную цепочку шагов.', en: 'A test checks a scenario you thought of. Model checking tries every order of actions and gives the exact step sequence when a rule breaks.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Model_checking', label: { ru: 'Википедия: проверка моделей', en: 'Wikipedia: Model checking' } },
        seo: {
          title: { ru: 'Проверка моделей (model checking): что это, программы проверки и отличие от тестов', en: 'Model checking: what it is, model checking tools and how it differs from testing' },
          description: {
            ru: 'Проверка моделей обходит состояния описанной системы и выдаёт точные шаги, на которых правило нарушается. Программы: TLC, Apalache, Alloy. Чем метод отличается от тестов.',
            en: 'Model checking walks the states of a described system and returns the exact steps where a rule breaks. Tools: TLC, Apalache, Alloy. How it differs from tests.',
          },
        },
      },
      {
        slug: 'invariant',
        name: { ru: 'Инвариант', en: 'Invariant' },
        aka: { ru: 'правило «всегда верно»', en: 'an “always true” rule' },
        def: {
          ru: 'Инвариант — условие, которое должно выполняться в каждом состоянии системы, в каком бы порядке ни шли действия. Например, в магазине деньги никогда не списаны без заказа, а в расшифровщике встреч приватная запись никогда не попадает в общее хранилище. Проверка моделей ищет цепочку шагов, после которой инвариант нарушается.',
          en: 'An invariant is a condition that must hold in every state of the system, in whatever order actions come. For example, in a shop money is never charged without an order, and in a meeting transcriber a private recording never reaches shared storage. Model checking looks for a chain of steps after which the invariant breaks.',
        },
        match: { ru: ['инвариант\\p{L}*'], en: ['invariants?'] },
        related: ['model-checking', 'quint', 'rfc-2119', 'smt-solver'],
        faq: [
          { q: { ru: 'Инвариант — что это?', en: 'What is an invariant?' }, a: { ru: 'Условие, которое должно выполняться в каждом состоянии системы, в каком бы порядке ни шли действия.', en: 'A condition that must hold in every state of a system, whatever the order of actions.' } },
          { q: { ru: 'Пример инварианта?', en: 'An example of an invariant?' }, a: { ru: 'В магазине деньги никогда не списаны без заказа.', en: 'In a shop, money is never charged without an order.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Invariant_(computer_science)', label: { ru: 'Википедия: инвариант в программировании', en: 'Wikipedia: Invariant (computer science)' } },
      },
      {
        slug: 'rice-theorem',
        name: { ru: 'Теорема Райса', en: "Rice's theorem" },
        aka: { ru: 'неразрешимость свойств программ', en: 'undecidability of program properties' },
        seo: {
          title: { ru: 'Теорема Райса: что это и почему код не проверить до конца', en: 'Rice\'s theorem: what it is, why code can\'t be fully checked' },
          description: {
            ru: 'Теорема Райса: нет программы, что для любого кода определит, есть ли у него заданное свойство поведения. Выход: перебрать малый мир или ответить «не знаю».',
            en: 'Rice\'s theorem: no program can tell for any code if it has a given behavioural property. The way out: try a small world in full or allow “don’t know”.',
          },
        },
        def: {
          ru: 'Теорема Райса: нет программы, которая для любой программы точно скажет, есть ли у неё заданное свойство поведения, например «никогда не списывает деньги без заказа», если это свойство есть у одних программ и нет у других. Вопросы о тексте кода решаются чтением, вопросы о поведении — нет. Поэтому проверку сужают рамкой: перебирают маленький мир, пишут так, чтобы правило держалось по построению, или разрешают ответ «не знаю».',
          en: 'Rice’s theorem says no program can tell for every program whether it has a given behavioural property, such as “never charges money without an order”, if some programs have the property and others don’t. Questions about the code text are settled by reading; questions about behaviour are not. So checks are narrowed by a frame: try a small world in full, write code so the rule holds by construction, or allow a “don’t know” answer.',
        },
        match: { ru: ['теорем\\p{L}* Райса'], en: ["Rice['’]s theorem"] },
        related: ['predicate', 'halting-problem', 'barber-paradox', 'alan-turing', 'cap-theorem', 'imperative', 'declarative', 'model-checking', 'invariant', 'bounded-context', 'ubiquitous-language', 'domain'],
        more: { post: 'rice-theorem-explained', label: { ru: 'Теорема Райса простыми словами', en: "Rice's theorem in plain words" } },
        also: [{ post: 'agent-checkpoint', label: { ru: 'Где ставить проверку работы ИИ-агента', en: "Where to check an AI agent's work" } }],
        faq: [
          { q: { ru: 'Теорема Райса простыми словами?', en: 'Rice’s theorem in plain words?' }, a: { ru: 'Нет программы, которая для любой программы точно скажет, есть ли у неё заданное свойство поведения.', en: 'No program can tell for every program whether it has a given behavioural property.' } },
          { q: { ru: 'Что делать с теоремой Райса на практике?', en: 'What do you do about Rice’s theorem in practice?' }, a: { ru: 'Сужать проверку: маленьким миром, узким языком или честным ответом «не знаю».', en: 'Narrow the check: a small world, a narrow language or an honest “don’t know”.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Rice%27s_theorem', label: { ru: 'Википедия: теорема Райса', en: "Wikipedia: Rice's theorem" } },
      },
      {
        slug: 'halting-problem',
        name: { ru: 'Проблема остановки', en: 'Halting problem' },
        aka: { ru: 'задача остановки', en: 'the halting question' },
        def: {
          ru: 'Проблема остановки — вопрос: закончит ли данная программа работу на данном входе или будет работать вечно. Алан Тьюринг доказал, что нет программы, которая отвечает на него верно для любой программы и любого входа. Из этого выводится теорема Райса: проверка любого смыслового правила для любой программы тоже невозможна.',
          en: 'The halting problem is the question of whether a given program finishes on a given input or runs forever. Alan Turing proved that no program answers it correctly for every program and input. Rice’s theorem follows from it: checking any behavioural rule for every program is impossible too.',
        },
        match: { ru: ['проблем\\p{L}* остановки', 'задач\\p{L}* остановки'], en: ['halting problem'] },
        related: ['rice-theorem', 'barber-paradox', 'alan-turing', 'model-checking'],
        screens: [
          {
            ru: 'Судья получает программу и её вход и должен сказать, закончит ли она работу или будет крутиться вечно. Для отдельных программ ответ найти можно. Тьюринг доказал, что нет судьи, который отвечает верно для всех программ сразу.',
            en: 'The judge gets a program and its input and must say whether it finishes or loops forever. For particular programs an answer can be found. Turing proved that there is no judge that answers correctly for every program at once.',
          },
          {
            ru: 'Почему такого судьи нет. Допустим, он есть. Напишем программу-спорщика: она спрашивает судью о самой себе и поступает наоборот. Судья сказал «остановится» — спорщик крутится вечно; сказал «не остановится» — спорщик сразу останавливается. Судья ошибается в любом случае, значит, его не бывает. Это тот же приём, что в парадоксе брадобрея, который бреет всех, кто не бреет себя сам.',
            en: 'Why there is no such judge. Suppose there is one. Write a contrarian program: it asks the judge about itself and does the opposite. If the judge says “halts”, the contrarian loops forever; if it says “doesn’t halt”, the contrarian stops at once. The judge is wrong either way, so it can’t exist. This is the same trick as in the barber paradox, about a barber who shaves everyone who doesn’t shave themselves.',
          },
        ],
        more: { post: 'agent-checkpoint', label: { ru: 'Где ставить проверку работы ИИ-агента', en: "Where to check an AI agent's work" } },
        faq: [
          { q: { ru: 'Проблема остановки — что это?', en: 'What is the halting problem?' }, a: { ru: 'Вопрос, закончит ли программа работу на данном входе или будет работать вечно.', en: 'The question of whether a program finishes on a given input or runs forever.' } },
          { q: { ru: 'Можно ли решить проблему остановки?', en: 'Can the halting problem be solved?' }, a: { ru: 'Нет: Алан Тьюринг доказал, что нет программы, которая отвечает верно для любой программы и любого входа.', en: 'No: Alan Turing proved that no program answers correctly for every program and every input.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Halting_problem', label: { ru: 'Википедия: проблема остановки', en: 'Wikipedia: Halting problem' } },
      },
      {
        slug: 'p-vs-np',
        name: { ru: 'P против NP', en: 'P versus NP' },
        aka: { ru: 'проблема P и NP', en: 'P vs NP problem' },
        def: {
          ru: 'P против NP — нерешённая задача теории сложности: если готовый ответ можно быстро проверить, всегда ли его можно так же быстро найти. К классу P относят задачи, которые решаются быстро, к классу NP — задачи, у которых готовый ответ проверяется быстро. Быстро значит за время, которое растёт не быстрее степени размера задачи. Большинство специалистов уверены, что найти труднее, чем проверить, но доказательства нет; Институт Клэя назначил за него миллион долларов. Для ИИ-агентов это только аналогия: гейт качества работает там, где проверка дешевле самой работы.',
          en: 'P versus NP is an unsolved problem of complexity theory: if a finished answer can be checked quickly, can it always be found just as quickly. The class P holds problems that are solved quickly, the class NP holds problems whose finished answer is checked quickly. Quickly means in time that grows no faster than a power of the problem size. Most specialists believe finding is harder than checking, but there is no proof; the Clay Institute set a million dollars for it. For AI agents this is only an analogy: a quality gate works where a check is cheaper than the work itself.',
        },
        match: { ru: ['P против NP', 'P и NP', 'проблем\\p{L}* P и NP'], en: ['P versus NP', 'P vs\\.? NP', 'P and NP'] },
        exact: 'P',
        related: ['halting-problem', 'quality-gate', 'model-checking', 'smt-solver'],
        notes: {
          title: { ru: 'Слова первоисточника', en: 'Words of the source' },
          items: [
            { name: { ru: 'Институт Клэя: вопрос', en: 'Clay Institute: the question' }, text: { ru: '«If it is easy to check that a solution to a problem is correct, is it also easy to solve the problem?» — то есть: если ответ легко проверить, легко ли его найти.', en: '“If it is easy to check that a solution to a problem is correct, is it also easy to solve the problem?”' } },
            { name: { ru: 'Пример: общежитие', en: 'Example: the dormitory' }, text: { ru: '«it is easy to check if a given choice of one hundred students proposed by a coworker is satisfactory» — а составить такой список с нуля «seems to be so hard as to be completely impractical».', en: '“it is easy to check if a given choice of one hundred students proposed by a coworker is satisfactory”, while generating such a list from scratch “seems to be so hard as to be completely impractical”.' } },
          ],
        },
        faq: [
          { q: { ru: 'P против NP — что это?', en: 'What is P versus NP?' }, a: { ru: 'Нерешённый вопрос: если готовый ответ задачи можно быстро проверить, всегда ли его можно так же быстро найти.', en: 'An unsolved question: if a finished answer to a problem can be checked quickly, can it always be found just as quickly.' } },
          { q: { ru: 'Чем класс P отличается от NP?', en: 'How does class P differ from NP?' }, a: { ru: 'В P задачи, которые решаются быстро. В NP задачи, у которых готовый ответ проверяется быстро; найти его может быть очень долго.', en: 'P holds problems that are solved quickly. NP holds problems whose finished answer is checked quickly; finding it may take very long.' } },
          { q: { ru: 'Какое отношение P и NP имеет к ИИ-агентам?', en: 'What do P and NP have to do with AI agents?' }, a: { ru: 'Только аналогия: гейт качества опирается на то, что проверить обычно проще, чем сделать. Для задач без дешёвой проверки решает человек.', en: 'Only an analogy: a quality gate relies on checking being usually easier than doing. For tasks without a cheap check a person decides.' } },
        ],
        more: { post: 'quality-gates-ai-agents', label: { ru: 'Что такое quality gates для ИИ-агентов', en: 'What are quality gates for AI agents' } },
        source: { url: 'https://www.claymath.org/millennium/p-vs-np/', label: { ru: 'Институт Клэя: P против NP', en: 'Clay Mathematics Institute: P vs NP' } },
      },
      {
        slug: 'predicate',
        name: { ru: 'Предикат', en: 'Predicate' },
        aka: { ru: 'вопрос с ответом «да» или «нет»', en: 'a yes-or-no question' },
        def: {
          ru: 'Предикат в математике — утверждение с переменной, которое для каждого значения переменной становится истинным или ложным: $P(x)$ = «$x$ — чётное число» даёт «да» при $x = 4$ и «нет» при $x = 3$. Формально это функция $P\\colon X \\to \\{\\text{да}, \\text{нет}\\}$. Предикат о программах берёт программу и отвечает «да» или «нет»: «есть ли в коде запись в таблицу платежей», «спишет ли программа деньги без заказа». Теорема Райса говорит, какие такие предикаты нельзя вычислить.',
          en: 'A predicate in mathematics is a statement with a variable that becomes true or false for each value of the variable: $P(x)$ = “$x$ is even” gives “yes” for $x = 4$ and “no” for $x = 3$. Formally it is a function $P\\colon X \\to \\{\\text{yes}, \\text{no}\\}$. A predicate about programs takes a program and answers “yes” or “no”: “does the code write to the payments table”, “will the program charge money without an order”. Rice’s theorem says which such predicates cannot be computed.',
        },
        match: { ru: ['предикат\\p{L}*'], en: ['predicates?'] },
        related: ['rice-theorem', 'invariant', 'halting-problem'],
        faq: [
          { q: { ru: 'Предикат — что это?', en: 'What is a predicate?' }, a: { ru: 'Утверждение с переменной, которое для каждого значения становится истинным или ложным: «x — чётное число».', en: 'A statement with a variable that becomes true or false for each value: “x is even”.' } },
          { q: { ru: 'Где используют предикаты?', en: 'Where are predicates used?' }, a: { ru: 'В логике и в формулировке теоремы Райса: свойство программы записывают как предикат.', en: 'In logic and in stating Rice’s theorem: a program property is written as a predicate.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Predicate_(mathematical_logic)', label: { ru: 'Википедия: предикат', en: 'Wikipedia: Predicate (mathematical logic)' } },
      },
      {
        slug: 'alan-turing',
        name: { ru: 'Алан Тьюринг', en: 'Alan Turing' },
        aka: { ru: 'машина Тьюринга, 1936', en: 'the Turing machine, 1936' },
        def: {
          ru: 'Алан Тьюринг — британский математик (1912–1954), один из основателей теории вычислений. В статье 1936 года «О вычислимых числах» описал машину Тьюринга — простейшую модель любой программы: лента с клетками и головка, которая читает, пишет и сдвигается по правилам. В той же работе показал, что есть вопросы о программах, на которые не ответит ни одна программа; отсюда проблема остановки, а из неё теорема Райса.',
          en: 'Alan Turing is a British mathematician (1912–1954), one of the founders of the theory of computation. In his 1936 paper “On Computable Numbers” he described the Turing machine, the simplest model of any program: a tape of cells and a head that reads, writes and moves by rules. In the same work he showed that some questions about programs cannot be answered by any program; the halting problem follows, and Rice’s theorem follows from that.',
        },
        match: { ru: ['(?:Алан\\p{L}* )?Тьюринг\\p{L}*'], en: ['(?:Alan )?Turing'] },
        related: ['halting-problem', 'rice-theorem'],
        faq: [
          { q: { ru: 'Кто такой Алан Тьюринг?', en: 'Who was Alan Turing?' }, a: { ru: 'Британский математик (1912–1954), один из основателей теории вычислений.', en: 'A British mathematician (1912–1954), one of the founders of computation theory.' } },
          { q: { ru: 'Что такое машина Тьюринга?', en: 'What is a Turing machine?' }, a: { ru: 'Простейшая модель любой программы из статьи 1936 года: лента с клетками и головка, которая читает и пишет символы.', en: 'The simplest model of any program, from his 1936 paper: a tape of cells and a head that reads and writes symbols.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Alan_Turing', label: { ru: 'Википедия: Алан Тьюринг', en: 'Wikipedia: Alan Turing' } },
      },
      {
        slug: 'barber-paradox',
        seo: {
          title: { ru: 'Парадокс брадобрея: что это и почему такого брадобрея нет', en: 'Barber paradox: what it is and why no such barber exists' },
          description: {
            ru: 'Парадокс брадобрея: брадобрей бреет всех, кто не бреет себя сам. Бреет ли он себя? Разбор с множествами, связь с парадоксом Рассела и проблемой остановки.',
            en: 'The barber paradox: a barber shaves all who do not shave themselves. Does he shave himself? A walkthrough with sets, Russell’s paradox and the halting problem.',
          },
        },
        name: { ru: 'Парадокс брадобрея', en: 'Barber paradox' },
        aka: { ru: 'вопрос о самом себе', en: 'a question about itself' },
        def: {
          ru: 'Парадокс брадобрея — задача, которая показывает, что не всякое описание задаёт существующий объект. Деревенский брадобрей бреет всех, кто не бреет себя сам, и только их. Бреет ли он себя? Если бреет, то не должен; если не бреет, то должен. Значит, такого брадобрея не бывает. Бертран Рассел приводил его как наглядный вариант своего парадокса о множествах. Тот же приём, вопрос о самом себе, доказывает неразрешимость проблемы остановки.',
          en: 'The barber paradox is a puzzle showing that not every description defines something that exists. A village barber shaves everyone who does not shave themselves, and only them. Does he shave himself? If he does, he must not; if he doesn’t, he must. So no such barber exists. Bertrand Russell used it as an illustration of his paradox about sets. The same trick, a question about itself, proves the halting problem undecidable.',
        },
        match: { ru: ['парадокс\\p{L}* брадобрея', 'парадокс\\p{L}* цирюльника'], en: ['barber paradox'] },
        related: ['halting-problem', 'rice-theorem', 'alan-turing'],
        screens: [
          {
            ru: 'Суть в двух множествах. Жители деревни делятся на множество $A$ — те, кто бреет себя сам, и множество $B$ — те, кого бреет брадобрей. Правило говорит, что $B$ — ровно все, кто не в $A$, поэтому каждый житель попадает в одно и только одно множество. Брадобрей тоже житель, и ему некуда встать. Если он в $A$, он бреет себя сам, то есть его бреет брадобрей, значит, он в $B$. Если он в $B$, его бреет брадобрей, то есть он сам, значит, он в $A$. Противоречие показывает, что такое правило выполнить нельзя.',
            en: 'The point is two sets. The villagers split into set $A$, those who shave themselves, and set $B$, those the barber shaves. The rule says $B$ is exactly everyone not in $A$, so every villager is in one and only one set. The barber is a villager too, and he has nowhere to go. If he is in $A$, he shaves himself, so the barber shaves him, so he is in $B$. If he is in $B$, the barber shaves him, that is, he shaves himself, so he is in $A$. The contradiction shows that such a rule can’t be satisfied.',
          },
          {
            ru: 'Исходный парадокс Рассела 1901 года — о множествах. Обычное множество не содержит само себя: множество кошек само не кошка. Бывают множества, которые содержат себя: множество всего, что не кошка, само не кошка, значит, лежит внутри себя. Возьмём $R$ — множество всех множеств, которые не содержат себя: $R = \\{x : x \\notin x\\}$. Если $R \\in R$, то по определению $R \\notin R$; если $R \\notin R$, то $R$ подходит под определение и $R \\in R$. Брадобрей — тот же вопрос в бытовой одежде: жители вместо множеств и «бреет» вместо «содержит».',
            en: 'Russell’s original 1901 paradox is about sets. An ordinary set does not contain itself: the set of cats is not a cat. Some sets do contain themselves: the set of everything that is not a cat is itself not a cat, so it lies inside itself. Take $R$, the set of all sets that do not contain themselves: $R = \\{x : x \\notin x\\}$. If $R \\in R$, then by definition $R \\notin R$; if $R \\notin R$, then $R$ fits the definition and $R \\in R$. The barber is the same question in everyday clothes: villagers instead of sets and “shaves” instead of “contains”.',
          },
        ],
        faq: [
          { q: { ru: 'Парадокс брадобрея — в чём он?', en: 'What is the barber paradox?' }, a: { ru: 'Брадобрей бреет всех, кто не бреет себя сам: если он бреет себя, то не должен, а если не бреет, то должен. Значит, такого брадобрея нет.', en: 'A barber shaves everyone who does not shave themselves: if he shaves himself he must not, and if he does not he must. So no such barber exists.' } },
          { q: { ru: 'Что показывает парадокс брадобрея?', en: 'What does the barber paradox show?' }, a: { ru: 'Что не всякое описание задаёт существующий объект. Бертран Рассел приводил его для объяснения своего парадокса о множествах.', en: 'That not every description defines something that exists. Bertrand Russell used it to explain his paradox about sets.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Barber_paradox', label: { ru: 'Википедия: парадокс брадобрея', en: 'Wikipedia: Barber paradox' } },
      },
      {
        slug: 'event-storming',
        name: { ru: 'Event storming', en: 'Event storming' },
        def: {
          ru: 'Event storming — формат совместной работы, на котором команда раскладывает предметную область на события, а затем находит команды, агрегаты и правила. Результат — границы агрегатов: что входит командами, что выходит событиями, какие правила верны всегда.',
          en: 'Event storming is a workshop format where a team lays out the business domain as events, then finds commands, aggregates and rules. The result is aggregate boundaries: what comes in as commands, what goes out as events, which rules always hold.',
        },
        match: { ru: ['event storming', 'EventStorming'], en: ['event storming', 'EventStorming'] },
        related: ['aggregate', 'ddd', 'bounded-context', 'invariant'],
        more: { post: 'agent-checkpoint', label: { ru: 'Агрегат как пост проверки работы агента', en: "The aggregate as a checkpoint for an agent's work" } },
        faq: [
          { q: { ru: 'Event storming — что это?', en: 'What is event storming?' }, a: { ru: 'Формат совместной работы, на котором команда раскладывает предметную область на события и находит команды, агрегаты и правила.', en: 'A team workshop format that lays out a domain as events and finds commands, aggregates and rules.' } },
          { q: { ru: 'Что получается после event storming?', en: 'What comes out of event storming?' }, a: { ru: 'Границы агрегатов: что входит командами, что выходит событиями и какие правила внутри.', en: 'Aggregate boundaries: what comes in as commands, what goes out as events and which rules are inside.' } },
        ],
        source: { url: 'https://www.eventstorming.com/', label: { ru: 'eventstorming.com', en: 'eventstorming.com' } },
      },
      {
        slug: 'race-condition',
        name: { ru: 'Гонка', en: 'Race condition' },
        aka: { ru: 'состояние гонки', en: 'a race' },
        def: {
          ru: 'Гонка — ошибка, при которой результат зависит от того, какое из двух действий успело раньше. Каждое действие по отдельности работает верно, а вместе они дают потерю или путаницу данных. Классический случай: условие проверили один раз, а к моменту действия оно уже изменилось. Лечат повторной проверкой в момент действия или общим замком.',
          en: 'A race condition is a defect in which the result depends on which of two actions got there first. Each action works correctly on its own, but together they cause a loss or a mix-up of data. The classic case: a condition is checked once, and by the time of the action it has already changed. It is cured by rechecking at the moment of the action or by a shared lock.',
        },
        match: { ru: ['состояни\\p{L}* гонки', 'гонк\\p{L}* входа', 'race conditions?'], en: ['race conditions?', 'races'] },
        related: ['model-checking', 'invariant', 'quint', 'flaky-test'],
        more: { post: 'quint-models-find-races', label: { ru: 'Какие гонки нашли модели на Quint', en: 'The races found by Quint models' } },
        faq: [
          { q: { ru: 'Состояние гонки — что это?', en: 'What is a race condition?' }, a: { ru: 'Ошибка, при которой результат зависит от того, какое из двух действий успело раньше.', en: 'A defect where the result depends on which of two actions got there first.' } },
          { q: { ru: 'Как найти гонку?', en: 'How do you find a race condition?' }, a: { ru: 'Перебрать все порядки, в которых могут выполняться действия, например моделью на Quint: тесты проверяют только один порядок.', en: 'Try every order in which the actions can run, for example with a Quint model: tests check only one order.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Race_condition', label: { ru: 'Википедия: состояние гонки', en: 'Wikipedia: Race condition' } },
      },
    ],
  },
  {
    slug: 'group-theory',
    icon: 'research',
    name: { ru: 'Группы, ходы и правила', en: 'Groups, moves and rules' },
    hint: { ru: 'Язык головоломок и симметрий', en: 'The language of puzzles and symmetries' },
    group: { id: 'theory', name: { ru: 'Теория', en: 'Theory' } },
    terms: [
      {
        slug: 'math-group',
        name: { ru: 'Группа (в математике)', en: 'Group (in mathematics)' },
        aka: { ru: 'набор ходов', en: 'a set of moves' },
        def: {
          ru: 'Группа (в математике) — набор ходов, которые можно выполнять цепочкой, один за другим, и отменять: есть ход «ничего не делать», и у каждого хода есть обратный. Повороты кубика Рубика образуют группу. В игре «шаг и лифт» ходы такие: шаг по кругу из шести точек (шесть шагов подряд возвращают на место), лифт на круг этажом выше и лифт вниз.',
          en: 'A group (in mathematics) is a set of moves that can be performed in a chain, one after another, and undone: there is a move “do nothing”, and every move has an inverse. The turns of a Rubik’s Cube form a group. In the game “step and lift” the moves are a step around a circle of six points (six steps in a row return to the start), a lift to a circle one floor up, and a lift down.',
        },
        match: {
          ru: ['теори\\p{L}* групп', 'свободн\\p{L}+ групп\\p{L}*', 'циклическ\\p{L}+ групп\\p{L}*'],
          en: ['group theory', 'free groups?', 'cyclic groups?'],
        },
        related: ['generators', 'group-relation', 'group-presentation', 'cayley-graph', 'computer-algebra-system'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: шаг и лифт', en: 'How many rules does a game need: a step and a lift' } },
        faq: [
          { q: { ru: 'Группа в математике — что это?', en: 'What is a group in mathematics?' }, a: { ru: 'Набор ходов, которые можно выполнять цепочкой и отменять: есть ход «ничего не делать», и у каждого хода есть обратный.', en: 'A set of moves that can be chained and undone: there is a “do nothing” move, and every move has an inverse.' } },
          { q: { ru: 'Пример группы?', en: 'An example of a group?' }, a: { ru: 'Повороты кубика Рубика.', en: 'The turns of a Rubik’s Cube.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Group_(mathematics)', label: { ru: 'Википедия (англ.): Group (mathematics)', en: 'Wikipedia: Group (mathematics)' } },
      },
      {
        slug: 'generators',
        name: { ru: 'Образующие группы', en: 'Generators of a group' },
        aka: { ru: 'основные ходы', en: 'the basic moves' },
        def: {
          ru: 'Образующие группы — небольшой набор ходов, из которых цепочками получаются все остальные ходы группы. В игре «шаг и лифт» их два: шаг x и лифт t, а лифт вниз записывается как t⁻¹. У кубика Рубика образующие — повороты шести граней.',
          en: 'Generators of a group are a small set of moves from which chains produce all other moves of the group. In the game “step and lift” there are two: the step x and the lift t, and the lift down is written t⁻¹. For a Rubik’s Cube the generators are the turns of the six faces.',
        },
        match: {
          ru: ['образующ\\p{L}*'],
          en: ['generators? of (?:a|the) group', 'two-generator', 'normal generators?'],
        },
        related: ['math-group', 'group-presentation', 'relation-module'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: шаг и лифт', en: 'How many rules does a game need: a step and a lift' } },
        faq: [
          { q: { ru: 'Образующие группы — что это?', en: 'What are the generators of a group?' }, a: { ru: 'Небольшой набор ходов, из которых цепочками получаются все остальные ходы группы.', en: 'A small set of moves from which chains produce every other move of the group.' } },
          { q: { ru: 'Какие образующие у кубика Рубика?', en: 'What are a Rubik’s Cube’s generators?' }, a: { ru: 'Повороты шести граней.', en: 'The turns of its six faces.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Generating_set_of_a_group', label: { ru: 'Википедия (англ.): Generating set of a group', en: 'Wikipedia: Generating set of a group' } },
      },
      {
        slug: 'group-relation',
        name: { ru: 'Соотношение группы', en: 'Relation of a group' },
        aka: { ru: 'правило игры', en: 'a rule of the game' },
        def: {
          ru: 'Соотношение группы — правило вида «эта цепочка ходов возвращает всё на место». В игре «шаг и лифт» первое правило x⁶ = 1: шесть шагов подряд оставляют фишку на месте. Равенство двух цепочек тоже правило: u·v = v·u записывается как u·v·u⁻¹·v⁻¹ = 1. Сколько правил нужно, чтобы задать группу целиком, спрашивает вопрос о разрыве соотношений.',
          en: 'A relation of a group is a rule of the form “this chain of moves puts everything back in place”. In the game “step and lift” the first rule is x⁶ = 1: six steps in a row leave the token where it was. An equality of two chains is a rule too: u·v = v·u is written as u·v·u⁻¹·v⁻¹ = 1. How many rules are needed to define a group completely is the question of the relation gap.',
        },
        match: {
          ru: ['числ\\p{L}* соотношений', 'соотношени\\p{L}* группы'],
          en: ['number of relations', 'relations? of (?:a|the) group'],
        },
        related: ['group-presentation', 'commutator', 'relation-gap', 'one-relator-group'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: шаг и лифт', en: 'How many rules does a game need: a step and a lift' } },
        faq: [
          { q: { ru: 'Соотношение группы — что это?', en: 'What is a group relation?' }, a: { ru: 'Правило вида «эта цепочка ходов возвращает всё на место».', en: 'A rule of the form “this chain of moves puts everything back”.' } },
          { q: { ru: 'Пример соотношения?', en: 'An example of a relation?' }, a: { ru: 'В игре «шаг и лифт» шесть шагов подряд оставляют фишку на месте: x⁶ = 1.', en: 'In the step-and-lift game six steps in a row leave the piece in place: x⁶ = 1.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Presentation_of_a_group', label: { ru: 'Википедия (англ.): Presentation of a group', en: 'Wikipedia: Presentation of a group' } },
      },
      {
        slug: 'group-presentation',
        name: { ru: 'Копредставление группы', en: 'Group presentation' },
        aka: { ru: 'ходы и правила одной строкой', en: 'moves and rules in one line' },
        def: {
          ru: 'Копредставление группы — запись группы буквами-ходами и списком соотношений. Игра «шаг и лифт» записывается как ⟨x, t | x⁶, [x³, t·x²·t⁻¹]⟩: слева от черты два хода, справа два правила. По такой записи строят карту группы и ведут вычисления, в том числе в системах компьютерной алгебры.',
          en: 'A group presentation is a way to write a group with letters for moves and a list of relations. The game “step and lift” is written as ⟨x, t | x⁶, [x³, t·x²·t⁻¹]⟩: two moves left of the bar, two rules right of it. From such a record one builds the map of the group and does calculations, including in computer algebra systems.',
        },
        match: {
          ru: ['копредставлени\\p{L}*'],
          en: ['group presentations?', 'two-generator presentations?'],
        },
        related: ['generators', 'group-relation', 'cayley-graph', 'computer-algebra-system'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: шаг и лифт', en: 'How many rules does a game need: a step and a lift' } },
        faq: [
          { q: { ru: 'Копредставление группы — что это?', en: 'What is a group presentation?' }, a: { ru: 'Запись группы буквами-ходами и списком соотношений.', en: 'A description of a group by letter moves and a list of relations.' } },
          { q: { ru: 'Зачем копредставление?', en: 'Why use a presentation?' }, a: { ru: 'По нему строят карту группы и ведут вычисления в программах вроде GAP.', en: 'It is used to build the group’s map and to compute in programs like GAP.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Presentation_of_a_group', label: { ru: 'Википедия (англ.): Presentation of a group', en: 'Wikipedia: Presentation of a group' } },
      },
      {
        slug: 'cayley-graph',
        name: { ru: 'Граф Кэли', en: 'Cayley graph' },
        aka: { ru: 'карта ходов группы', en: 'the move map of a group' },
        def: {
          ru: 'Граф Кэли — карта группы: точка — положение, стрелка — ход из одного положения в другое. Карта игры «шаг и лифт» — круги из шести точек, соединённые лифтами. Тот же вид графа лежит под кубиком Рубика: точки — все положения кубика, стрелки — повороты граней.',
          en: 'A Cayley graph is the map of a group: a point is a position, an arrow is a move from one position to another. The map of the game “step and lift” is circles of six points joined by lifts. The same kind of graph lies under the Rubik’s Cube: the points are all positions of the cube, the arrows are face turns.',
        },
        match: { ru: ['граф\\p{L}* Кэли'], en: ['Cayley graphs?'] },
        related: ['math-group', 'generators', 'group-presentation', 'group-homology'],
        more: { post: 'rubik-cube-neural-network', label: { ru: 'Нейросеть собирает кубик Рубика: граф положений и ходов', en: 'A neural network solves the Rubik’s Cube: the graph of positions and moves' } },
        also: [
          { post: 'longest-ring-arrangement', label: { ru: 'Кольцо с шариками: карта ходов и самая запутанная расстановка', en: 'Balls on a ring: the move map and the most tangled arrangement' } },
          { post: 'relation-gap-how-many-rules', label: { ru: 'Карта игры «шаг и лифт»', en: 'The map of the game “step and lift”' } },
          { post: 'what-to-give-ai-agent', label: { ru: 'Для чего нужны ИИ-агенты: граф раскладов ряда карт и проверка программой', en: 'What AI agents are for: the graph of card-row arrangements and a checking program' } },
        ],
        faq: [
          { q: { ru: 'Граф Кэли — что это?', en: 'What is a Cayley graph?' }, a: { ru: 'Карта группы: точка — положение, стрелка — ход из одного положения в другое.', en: 'A map of a group: a point is a position, an arrow is a move from one position to another.' } },
          { q: { ru: 'Где встречается граф Кэли?', en: 'Where do Cayley graphs appear?' }, a: { ru: 'Например, под кубиком Рубика: точки — все положения кубика, стрелки — повороты граней.', en: 'For example, behind a Rubik’s Cube: points are all cube positions, arrows are face turns.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Cayley_graph', label: { ru: 'Википедия (англ.): Cayley graph', en: 'Wikipedia: Cayley graph' } },
      },
      {
        slug: 'recursion',
        name: { ru: 'Рекурсия', en: 'Recursion' },
        aka: { ru: 'задача через себя саму, но меньше', en: 'a problem solved through a smaller copy of itself' },
        def: {
          ru: 'Рекурсия — способ решить задачу через ту же задачу меньшего размера: функция вызывает сама себя с меньшими данными, пока не дойдёт до случая, ответ на который известен сразу. Башню из n колец переносят через два переноса башни из n − 1 колец, а башня из нуля колец не требует ходов.',
          en: 'Recursion is a way to solve a problem through the same problem of a smaller size: a function calls itself with smaller input until it reaches a case whose answer is known at once. A tower of n rings is moved through two moves of a tower of n − 1 rings, and a tower of zero rings needs no moves.',
        },
        match: { ru: ['рекурси\\p{L}*', 'рекурсивн\\p{L}*'], en: ['recursion', 'recursive(?:ly)?'] },
        related: ['invariant'],
        more: { post: 'tower-of-hanoi-moves', label: { ru: 'Ханойская башня: решение в шесть строк кода', en: 'Tower of Hanoi: the solution in six lines of code' } },
        faq: [
          { q: { ru: 'Рекурсия — что это?', en: 'What is recursion?' }, a: { ru: 'Решение задачи через ту же задачу меньшего размера: функция вызывает сама себя, пока не дойдёт до простого случая.', en: 'Solving a problem through the same problem of a smaller size: a function calls itself until it reaches a simple case.' } },
          { q: { ru: 'Почему рекурсия не бесконечна?', en: 'Why does recursion not go on forever?' }, a: { ru: 'У неё есть простой случай, где функция отвечает без нового вызова, и каждый вызов приближает к нему.', en: 'It has a simple case where the function answers without a new call, and every call moves closer to it.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Recursion_(computer_science)', label: { ru: 'Википедия (англ.): Recursion (computer science)', en: 'Wikipedia: Recursion (computer science)' } },
      },
      {
        slug: 'exhaustive-search',
        name: { ru: 'Полный перебор', en: 'Exhaustive search' },
        aka: { ru: 'проверить все варианты подряд', en: 'checking every option in turn' },
        def: {
          ru: 'Полный перебор — способ найти ответ, проверив все варианты подряд, без догадок. Ответ выходит точным, но вариантов бывает очень много: у ряда из 15 карт 1,3 триллиона раскладов. Поэтому большой перебор делят на части и раздают разным компьютерам или ИИ-агентам, а каждую часть проверяет программа.',
          en: 'An exhaustive search finds an answer by checking every option in turn, with no guessing. The answer is exact, but the options can be very many: a row of 15 cards has 1.3 trillion arrangements. So a large search is split into parts and handed to different computers or AI agents, and a program checks each part.',
        },
        match: { ru: ['полн\\p{L}* перебор\\p{L}*', 'больш\\p{L}* перебор\\p{L}*'], en: ['exhaustive search(?:es)?', 'brute[- ]force search(?:es)?', 'large search(?:es)?'] },
        related: ['state-graph', 'graph-diameter'],
        more: { post: 'what-to-give-ai-agent', label: { ru: 'Для чего нужны ИИ-агенты: модель перебора с проверкой', en: 'What AI agents are for: a model of a search with a check' } },
        faq: [
          { q: { ru: 'Полный перебор — что это?', en: 'What is an exhaustive search?' }, a: { ru: 'Поиск ответа, при котором проверяют все варианты подряд, без догадок.', en: 'Finding an answer by checking every option in turn, with no guessing.' } },
          { q: { ru: 'Почему большой перебор отдают ИИ-агентам?', en: 'Why give a large search to AI agents?' }, a: { ru: 'Он делится на части, каждую часть проверяет программа, и агент может считать без человека, например ночью.', en: 'It splits into parts, a program checks each part, and the agent can compute without a person, for example overnight.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Brute-force_search', label: { ru: 'Википедия (англ.): Brute-force search', en: 'Wikipedia: Brute-force search' } },
      },
      {
        slug: 'binary-system',
        name: { ru: 'Двоичная система счисления', en: 'Binary numeral system' },
        aka: { ru: 'запись чисел двумя цифрами, 0 и 1', en: 'writing numbers with two digits, 0 and 1' },
        def: {
          ru: 'Двоичная система счисления — запись чисел двумя цифрами, 0 и 1. Каждое место в записи стоит вдвое больше соседа справа: 1, 2, 4, 8 и дальше, а число равно сумме мест, где стоит единица. Число 13 записывается как 1101: 8 + 4 + 1. В Ханойской башне число нулей в конце двоичной записи номера хода говорит, какое кольцо двигать.',
          en: 'The binary numeral system writes numbers with two digits, 0 and 1. Each place is worth twice its right neighbour: 1, 2, 4, 8 and on, and the number is the sum of the places that hold a one. The number 13 is written 1101: 8 + 4 + 1. In the Tower of Hanoi, the number of zeros at the end of a move number written in binary tells which ring to move.',
        },
        match: { ru: ['двоичн\\p{L}* систем\\p{L}*(?: счисления)?', 'двоичн\\p{L}* запис\\p{L}*'], en: ['binary (?:numeral system|notation|numbers?|counting)', '(?<=in )binary\\b'] },
        related: ['recursion'],
        more: { post: 'tower-of-hanoi-moves', label: { ru: 'Ханойская башня: номер хода в двоичной записи', en: 'Tower of Hanoi: the move number in binary' } },
        faq: [
          { q: { ru: 'Двоичная система счисления — что это?', en: 'What is the binary numeral system?' }, a: { ru: 'Запись чисел двумя цифрами, 0 и 1, где каждое место стоит вдвое больше соседа справа.', en: 'Writing numbers with two digits, 0 and 1, where each place is worth twice its right neighbour.' } },
          { q: { ru: 'Как перевести число из двоичной записи?', en: 'How do you read a binary number?' }, a: { ru: 'Сложить места, где стоят единицы: 1101 — это 8 + 4 + 1 = 13.', en: 'Add the places that hold a one: 1101 is 8 + 4 + 1 = 13.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Binary_number', label: { ru: 'Википедия (англ.): Binary number', en: 'Wikipedia: Binary number' } },
      },
      {
        slug: 'permutation-parity',
        name: { ru: 'Чётность перестановки', en: 'Permutation parity' },
        aka: { ru: 'чётно или нечётно число беспорядков', en: 'whether the number of inversions is even or odd' },
        def: {
          ru: 'Чётность перестановки — чётно или нечётно число инверсий в ряду. Инверсия, или беспорядок, — пара, где большее число стоит раньше меньшего: в ряду 2 3 1 их две. Обмен двух чисел местами всегда меняет чётность, поэтому пятнашки с переставленными 14 и 15 не собрать обычными ходами.',
          en: 'Permutation parity is whether the number of inversions in a row is even or odd. An inversion is a pair where a larger number comes before a smaller one: the row 2 3 1 has two. Swapping two numbers always changes the parity, which is why a fifteen puzzle with 14 and 15 swapped cannot be solved by ordinary moves.',
        },
        match: { ru: ['чётност\\p{L}* перестановк\\p{L}*', 'инверси\\p{L}*'], en: ['permutation parity', 'parity of (?:the |a )?permutation', 'inversions?'] },
        related: ['invariant', 'state-graph'],
        more: { post: 'fifteen-puzzle-14-15', label: { ru: 'Пятнашки: почему 14 и 15 не переставить', en: 'Fifteen puzzle: why 14 and 15 cannot be swapped' } },
        faq: [
          { q: { ru: 'Чётность перестановки — что это?', en: 'What is permutation parity?' }, a: { ru: 'Чётно или нечётно число пар, где большее число стоит раньше меньшего.', en: 'Whether the number of pairs where a larger number comes before a smaller one is even or odd.' } },
          { q: { ru: 'Что меняет чётность перестановки?', en: 'What changes permutation parity?' }, a: { ru: 'Любой обмен двух элементов местами: чётная становится нечётной и наоборот.', en: 'Any swap of two elements: even becomes odd and odd becomes even.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Parity_of_a_permutation', label: { ru: 'Википедия (англ.): Parity of a permutation', en: 'Wikipedia: Parity of a permutation' } },
      },
      {
        slug: 'gods-number',
        name: { ru: 'Число Бога', en: "God's number" },
        aka: { ru: 'сколько ходов хватит на самую запутанную раскладку', en: 'how many moves the most tangled position needs' },
        def: {
          ru: 'Число Бога — наибольшее число ходов, которое нужно головоломке при самом коротком решении: столько хватит на любую раскладку, а самой запутанной нужно ровно столько. У пятнашек 4×4 это 80 ходов по одной фишке, у пятнашек 3×3 — 31, у кубика Рубика — 20. На графе состояний это его диаметр.',
          en: "God's number is the largest number of moves a puzzle needs when solved in the shortest way: it is enough for any position, and the most tangled one needs exactly that many. For the 4×4 fifteen puzzle it is 80 single-tile moves, for the 3×3 puzzle 31, for the Rubik's Cube 20. On the state graph it is the diameter.",
        },
        match: { ru: ['числ\\p{L}* Бога'], en: ["God[’']s number"] },
        related: ['graph-diameter', 'state-graph'],
        more: { post: 'fifteen-puzzle-14-15', label: { ru: 'Пятнашки: самая дальняя раскладка, 80 ходов', en: 'Fifteen puzzle: the farthest board, 80 moves' } },
        faq: [
          { q: { ru: 'Число Бога — что это?', en: "What is God's number?" }, a: { ru: 'Наибольшее число ходов в самом коротком решении головоломки: столько нужно самой запутанной раскладке.', en: "The largest number of moves in a puzzle's shortest solution: what the most tangled position needs." } },
          { q: { ru: 'Чему равно число Бога у пятнашек?', en: "What is God's number for the fifteen puzzle?" }, a: { ru: '80 ходов по одной фишке у доски 4×4; ровно 17 раскладок требуют все 80.', en: '80 single-tile moves for the 4×4 board; exactly 17 positions need all 80.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/15_puzzle', label: { ru: 'Википедия (англ.): 15 puzzle', en: 'Wikipedia: 15 puzzle' } },
      },
      {
        slug: 'state-graph',
        name: { ru: 'Граф состояний', en: 'State graph' },
        aka: { ru: 'карта всех положений задачи', en: 'a map of every position of a problem' },
        def: {
          ru: 'Граф состояний — карта всех положений задачи: точка — положение, линия — ход из одного положения в другое. Решить головоломку — найти путь по этой карте от начала к цели. У Ханойской башни из трёх колец такая карта — 27 точек и 39 линий.',
          en: 'A state graph is a map of every position of a problem: a point is a position, a line is a move from one position to another. Solving a puzzle means finding a path on this map from the start to the goal. For a three-ring Tower of Hanoi the map has 27 points and 39 lines.',
        },
        match: { ru: ['граф\\p{L}* состояни\\p{L}*'], en: ['state graphs?'] },
        related: ['cayley-graph', 'graph-diameter', 'sierpinski-triangle'],
        more: { post: 'tower-of-hanoi-moves', label: { ru: 'Ханойская башня: карта всех положений', en: 'Tower of Hanoi: the map of every position' } },
        faq: [
          { q: { ru: 'Граф состояний — что это?', en: 'What is a state graph?' }, a: { ru: 'Карта всех положений задачи: точка — положение, линия — ход.', en: 'A map of every position of a problem: a point is a position, a line is a move.' } },
          { q: { ru: 'Зачем нужен граф состояний?', en: 'What is a state graph for?' }, a: { ru: 'Решение задачи — путь по нему, а самое короткое решение — кратчайший путь.', en: 'A solution is a path on it, and the shortest solution is the shortest path.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/State_space_(computer_science)', label: { ru: 'Википедия (англ.): State space', en: 'Wikipedia: State space (computer science)' } },
      },
      {
        slug: 'graph-diameter',
        name: { ru: 'Диаметр графа', en: 'Graph diameter' },
        aka: { ru: 'сколько ходов хватит на любое положение', en: 'how many moves are enough for any position' },
        def: {
          ru: 'Диаметр графа — самое длинное из кратчайших расстояний между двумя точками графа. Для головоломки это число ходов, которого хватит, чтобы собрать самое запутанное положение. У Ханойской башни из n колец диаметр 2ⁿ − 1, у кубика Рубика — 20 ходов, а для ряда карт в People\'s Proof его ищут.',
          en: "The diameter of a graph is the longest of the shortest distances between two of its points. For a puzzle it is the number of moves that is enough to solve the most tangled position. For an n-ring Tower of Hanoi the diameter is 2ⁿ − 1, for the Rubik's Cube it is 20 moves, and for the row of cards in People's Proof it is still being searched for.",
        },
        match: { ru: ['диаметр\\p{L}*'], en: ['diameters?'] },
        related: ['state-graph', 'cayley-graph'],
        more: { post: 'longest-ring-arrangement', label: { ru: 'Кольцо с шариками: самая запутанная расстановка', en: 'Balls on a ring: the most tangled arrangement' } },
        also: [{ post: 'tower-of-hanoi-moves', label: { ru: 'Ханойская башня: диаметр 2ⁿ − 1', en: 'Tower of Hanoi: diameter 2ⁿ − 1' } }],
        faq: [
          { q: { ru: 'Диаметр графа — что это?', en: 'What is the diameter of a graph?' }, a: { ru: 'Самое длинное из кратчайших расстояний между двумя точками графа.', en: 'The longest of the shortest distances between two points of the graph.' } },
          { q: { ru: 'Что значит диаметр для головоломки?', en: 'What does the diameter mean for a puzzle?' }, a: { ru: 'Сколько ходов хватит, чтобы собрать любое положение, даже самое запутанное.', en: 'How many moves are enough to solve any position, even the most tangled one.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Distance_(graph_theory)', label: { ru: 'Википедия (англ.): Distance (graph theory)', en: 'Wikipedia: Distance (graph theory)' } },
      },
      {
        slug: 'sierpinski-triangle',
        name: { ru: 'Треугольник Серпинского', en: 'Sierpiński triangle' },
        aka: { ru: 'треугольник из треугольников', en: 'a triangle made of triangles' },
        def: {
          ru: 'Треугольник Серпинского — фрактал: из треугольника вырезают средний треугольник, то же повторяют в каждом из трёх оставшихся, и так без конца. Карта всех положений Ханойской башни с ростом числа колец всё больше похожа на него: каждый угол карты — та же карта для башни на одно кольцо меньше.',
          en: 'The Sierpiński triangle is a fractal: the middle triangle is cut out of a triangle, the same is repeated in each of the three remaining ones, and so on forever. The map of every Tower of Hanoi position looks more and more like it as rings are added: each corner of the map is the same map for a tower one ring smaller.',
        },
        match: { ru: ['треугольник\\p{L}* Серпинского'], en: ['Sierpi[nń]ski triangles?'] },
        related: ['state-graph', 'recursion'],
        more: { post: 'tower-of-hanoi-moves', label: { ru: 'Ханойская башня: карта всех положений', en: 'Tower of Hanoi: the map of every position' } },
        faq: [
          { q: { ru: 'Треугольник Серпинского — что это?', en: 'What is the Sierpiński triangle?' }, a: { ru: 'Фрактал: треугольник, из которого вырезан средний, и то же в каждой из трёх частей, без конца.', en: 'A fractal: a triangle with the middle cut out, and the same in each of the three parts, forever.' } },
          { q: { ru: 'При чём тут Ханойская башня?', en: 'What does it have to do with the Tower of Hanoi?' }, a: { ru: 'Карта всех положений башни с ростом числа колец становится похожа на этот треугольник.', en: 'The map of every tower position comes to look like this triangle as rings are added.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Sierpi%C5%84ski_triangle', label: { ru: 'Википедия (англ.): Sierpiński triangle', en: 'Wikipedia: Sierpiński triangle' } },
      },
      {
        slug: 'commutator',
        name: { ru: 'Коммутатор', en: 'Commutator' },
        aka: { ru: '[u, v] = u·v·u⁻¹·v⁻¹', en: '[u, v] = u·v·u⁻¹·v⁻¹' },
        def: {
          ru: 'Коммутатор — цепочка из четырёх ходов: сделать u, сделать v, отменить u, отменить v. Если ходы u и v можно менять местами (они «друзья»), коммутатор равен «ничего не сделали». В игре «шаг и лифт» второе правило: коммутатор полукруга x³ и крюка t·x²·t⁻¹ равен единице.',
          en: 'A commutator is a chain of four moves: do u, do v, undo u, undo v. If the moves u and v can be swapped (they are “friends”), the commutator equals “nothing was done”. In the game “step and lift” the second rule says that the commutator of the half-circle x³ and the hook t·x²·t⁻¹ equals one.',
        },
        match: { ru: ['коммутатор\\p{L}*', 'коммутир\\p{L}*'], en: ['commutators?'] },
        related: ['centralizer', 'group-relation', 'group-presentation'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: шаг и лифт', en: 'How many rules does a game need: a step and a lift' } },
        faq: [
          { q: { ru: 'Коммутатор — что это?', en: 'What is a commutator?' }, a: { ru: 'Цепочка из четырёх ходов: сделать u, сделать v, отменить u, отменить v.', en: 'A chain of four moves: do u, do v, undo u, undo v.' } },
          { q: { ru: 'Что значит, что коммутатор равен единице?', en: 'What does it mean if a commutator equals one?' }, a: { ru: 'Ходы u и v можно менять местами: результат не зависит от порядка.', en: 'The moves u and v can be swapped: the result does not depend on their order.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Commutator', label: { ru: 'Википедия (англ.): Commutator', en: 'Wikipedia: Commutator' } },
      },
      {
        slug: 'centralizer',
        name: { ru: 'Централизатор', en: 'Centralizer' },
        aka: { ru: 'все «друзья» хода', en: 'all “friends” of a move' },
        def: {
          ru: 'Централизатор — все ходы, которые можно менять местами с данным ходом: его «друзья». В игре «шаг и лифт» у полкруга x³ друзья — два шага подряд x² и крюк t·x²·t⁻¹, но между собой они не дружат. Теорема Ньюмана (1973): в группе с одним соотношением и ходом, возвращающим на место после нескольких повторов, друзья любого хода образуют цепочку повторов одного хода и потому дружат между собой. Поэтому у этой игры больше одного правила.',
          en: 'Centralizer — all moves that can be swapped with a given move: its “friends”. In the game “step and lift” the friends of the half-circle x³ include two steps in a row x² and the hook t·x²·t⁻¹, but they are not friends with each other. Newman’s theorem (1973): in a group with one relation and a move that returns to the start after several repeats, the friends of any move form a chain of repeats of a single move and therefore are friends with each other. This is why this game has more than one rule.',
        },
        match: { ru: ['централизатор\\p{L}*'], en: ['centralis?ers?'] },
        related: ['commutator', 'one-relator-group', 'group-relation'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Почему игроку мало одного правила: друзья не дружат', en: 'Why one rule is not enough for the player: friends are not friends' } },
        faq: [
          { q: { ru: 'Централизатор — что это?', en: 'What is a centralizer?' }, a: { ru: 'Все ходы, которые можно менять местами с данным ходом, его «друзья».', en: 'All moves that can be swapped with a given move, its “friends”.' } },
          { q: { ru: 'Что говорит теорема Ньюмана?', en: 'What does Newman’s theorem say?' }, a: { ru: 'Она описывает централизаторы в группах с одним соотношением, 1973 год.', en: 'It describes centralizers in one-relator groups, from 1973.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Centralizer_and_normalizer', label: { ru: 'Википедия (англ.): Centralizer and normalizer', en: 'Wikipedia: Centralizer and normalizer' } },
      },
      {
        slug: 'one-relator-group',
        name: { ru: 'Группа с одним соотношением', en: 'One-relator group' },
        aka: { ru: 'сколько угодно ходов, одно правило', en: 'any number of moves, one rule' },
        def: {
          ru: 'Группа с одним соотношением — группа, которую можно задать любым числом ходов, но единственным правилом. Про такие группы известно много: например, теорема Ньюмана о друзьях любого хода. Игра «шаг и лифт» с двумя правилами к ним не относится; в статье arXiv 2610.23637 это выводят из теоремы Ньюмана.',
          en: 'An one-relator group is a group that can be defined by any number of moves but a single rule. A lot is known about such groups, for example Newman’s theorem on the friends of any move. The game “step and lift”, with its two rules, is not one of them; the paper arXiv 2610.23637 derives this from Newman’s theorem.',
        },
        match: { ru: ['групп\\p{L}* с одним соотношением'], en: ['one-relator groups?'] },
        related: ['centralizer', 'group-relation', 'relation-gap'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Почему игроку мало одного правила: друзья не дружат', en: 'Why one rule is not enough for the player: friends are not friends' } },
        faq: [
          { q: { ru: 'Группа с одним соотношением — что это?', en: 'What is a one-relator group?' }, a: { ru: 'Группа, которую можно задать любым числом ходов, но единственным правилом.', en: 'A group defined by any number of moves but a single rule.' } },
          { q: { ru: 'Почему такие группы изучают?', en: 'Why study such groups?' }, a: { ru: 'Про них известно много, например теорема Ньюмана о друзьях любого хода.', en: 'A lot is known about them, such as Newman’s theorem on the friends of any move.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/One-relator_group', label: { ru: 'Википедия (англ.): One-relator group', en: 'Wikipedia: One-relator group' } },
      },
      {
        slug: 'relation-module',
        name: { ru: 'Модуль соотношений', en: 'Relation module' },
        aka: { ru: 'счёт «бухгалтера»', en: 'the “accountant’s” count' },
        def: {
          ru: 'Модуль соотношений — все следствия правил группы, записанные «бухгалтерски»: порядок ходов в записи не помнится, записи складываются и переносятся по карте группы. В игре «шаг и лифт» запись — петля на карте. В статье это R/[R, R] с действием группы сопряжением, а наименьшее число его образующих для этой игры равно 1.',
          en: 'Relation module — all consequences of the rules of a group, written “as an accountant would”: the order of moves is not remembered in an entry, entries add up and are carried around the map of the group. In the game “step and lift” an entry is a loop on the map. In the paper it is R/[R, R] with the group acting by conjugation, and for this game the least number of its generators is 1.',
        },
        match: { ru: ['модул\\p{L}* соотношений'], en: ['relation modules?'] },
        related: ['relation-gap', 'group-homology', 'group-relation', 'generators'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Счёт бухгалтера: одна запись', en: 'The accountant’s count: one entry' } },
        faq: [
          { q: { ru: 'Модуль соотношений — что это?', en: 'What is a relation module?' }, a: { ru: 'Все следствия правил группы, записанные «бухгалтерски»: порядок ходов в записи не помнится.', en: 'All consequences of a group’s rules written “like bookkeeping”: the order of moves is not remembered.' } },
          { q: { ru: 'Как модуль соотношений связан с разрывом?', en: 'How does the relation module relate to the gap?' }, a: { ru: 'Разрыв соотношений сравнивает число правил группы с числом образующих её модуля соотношений.', en: 'The relation gap compares the number of a group’s rules with the number of generators of its relation module.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2610.23637', label: { ru: 'arXiv 2610.23637: Two-generator presentations with a relation gap', en: 'arXiv 2610.23637: Two-generator presentations with a relation gap' } },
      },
      {
        slug: 'relation-gap',
        name: { ru: 'Разрыв соотношений', en: 'Relation gap' },
        aka: { ru: 'relation gap', en: 'relation gap' },
        def: {
          ru: 'Разрыв соотношений — ситуация, когда наименьшее число соотношений группы больше наименьшего числа образующих её модуля соотношений. Вопрос, бывает ли так, поставил Карл Грюнберг в 1976 году, а в 1979 году он вошёл в список задач Уолла (задача B15). В игре «шаг и лифт» игроку нужны два правила, а бухгалтеру хватает одной записи: так вопрос закрыла статья arXiv 2610.23637 от 16 октября 2026 года.',
          en: 'A relation gap is the situation where the least number of relations of a group is larger than the least number of generators of its relation module. Karl Gruenberg raised the question whether this happens in 1976, and in 1979 it entered Wall’s list of problems (problem B15). In the game “step and lift” the player needs two rules while the accountant needs one entry: the paper arXiv 2610.23637 of 16 October 2026 settled the question.',
        },
        match: { ru: ['разрыв\\p{L}* соотношений'], en: ['relation gap'] },
        related: ['relation-module', 'group-relation', 'one-relator-group', 'wall-d2-problem'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: разрыв соотношений', en: 'How many rules does a game need: the relation gap' } },
        notes: {
          title: { ru: 'Два способа считать правила', en: 'Two ways to count rules' },
          items: [
            { name: { ru: 'Игрок', en: 'Player' }, text: { ru: 'Правило — маршрут по карте, порядок ходов важен. Наименьшее число соотношений; в игре «шаг и лифт» — 2.', en: 'A rule is a route on the map, the order of moves matters. The least number of relations; in “step and lift” it is 2.' } },
            { name: { ru: 'Бухгалтер', en: 'Accountant' }, text: { ru: 'Правило — запись в книге, порядок ходов не помнится. Наименьшее число образующих модуля соотношений; в той же игре — 1.', en: 'A rule is a ledger entry, the order of moves is not remembered. The least number of generators of the relation module; in the same game it is 1.' } },
          ],
        },
        faq: [
          { q: { ru: 'Разрыв соотношений — что это?', en: 'What is a relation gap?' }, a: { ru: 'Ситуация, когда наименьшее число соотношений группы больше наименьшего числа образующих её модуля соотношений.', en: 'When a group’s least number of relations exceeds the least number of generators of its relation module.' } },
          { q: { ru: 'Кто поставил этот вопрос?', en: 'Who posed this question?' }, a: { ru: 'Карл Грюнберг в 1976 году; в 1979 году вопрос вошёл в список задач Уолла.', en: 'Karl Gruenberg in 1976; in 1979 it entered Wall’s problem list.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2610.23637', label: { ru: 'arXiv 2610.23637: Two-generator presentations with a relation gap', en: 'arXiv 2610.23637: Two-generator presentations with a relation gap' } },
        seo: {
          title: { ru: 'Разрыв соотношений (relation gap): что это и как задачу закрыли в 2026 году', en: 'Relation gap: what it is and how the 1976 question was settled in 2026' },
          description: {
            ru: 'Разрыв соотношений: группе нужно больше правил, чем образующих у её модуля соотношений. Вопрос Грюнберга 1976 года закрыла статья arXiv 2610.23637.',
            en: 'Relation gap: a group needs more relations than its relation module needs generators. Gruenberg’s 1976 question was settled by arXiv 2610.23637.',
          },
        },
      },
      {
        slug: 'group-homology',
        name: { ru: 'Гомология', en: 'Homology' },
        aka: { ru: 'первая гомология графа', en: 'first homology of a graph' },
        def: {
          ru: 'Гомология — запись петли числами: сколько раз пройден каждый отрезок вперёд минус сколько раз назад. Порядок обхода при этом теряется: две петли, проходящие те же отрезки в разном порядке, записываются одинаково. В статье про игру «шаг и лифт» модуль соотношений — это первая гомология карты игры (графа Кэли).',
          en: 'Homology is a way to write a loop with numbers: how many times each segment is walked forward minus how many times backward. The order of the walk is lost: two loops passing the same segments in a different order are written the same way. In the paper on the game “step and lift”, the relation module is the first homology of the game map (the Cayley graph).',
        },
        match: { ru: ['гомологи\\p{L}*'], en: ['homology'] },
        related: ['relation-module', 'cayley-graph', 'wall-d2-problem'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Счёт бухгалтера: одна запись', en: 'The accountant’s count: one entry' } },
        faq: [
          { q: { ru: 'Гомология простыми словами?', en: 'Homology in plain words?' }, a: { ru: 'Запись петли числами: сколько раз пройден каждый отрезок вперёд минус сколько раз назад.', en: 'Recording a loop with numbers: how many times each segment is walked forward minus backward.' } },
          { q: { ru: 'Что теряется в гомологии?', en: 'What does homology lose?' }, a: { ru: 'Порядок обхода: две петли по тем же отрезкам в разном порядке записываются одинаково.', en: 'The order of the walk: two loops over the same segments in a different order are recorded the same way.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Homology_(mathematics)', label: { ru: 'Википедия (англ.): Homology (mathematics)', en: 'Wikipedia: Homology (mathematics)' } },
      },
      {
        slug: 'wall-d2-problem',
        name: { ru: 'Задача Уолла D2', en: 'Wall’s D2 problem' },
        aka: { ru: '1965', en: '1965' },
        def: {
          ru: 'Задача Уолла D2 — вопрос Уолла 1965 года: если у трёхмерной фигуры третье измерение не прибавляет ничего к подсчёту «дыр» (такие фигуры называют комплексами D2), можно ли деформировать её в двумерную. Статья arXiv 2610.23637 строит из группы «шаг и лифт» фигуру из шести клеток, добавив одну объёмную клетку: она не сводится к двумерной. Это условный вывод, он опирается на предпринт OpenAI от 6 октября 2026 года; независимой проверки пока не было.',
          en: 'Wall’s D2 problem — wall’s 1965 question: if for a three-dimensional shape the third dimension adds nothing to the count of “holes” (such shapes are called D2 complexes), can it be deformed into a two-dimensional one. The paper arXiv 2610.23637 builds from the group “step and lift” a shape of six cells by attaching one solid cell: it does not reduce to a two-dimensional one. This conclusion is conditional: it rests on an OpenAI preprint of 6 October 2026, and there has been no independent check yet.',
        },
        match: { ru: ['задач\\p{L}* Уолла(?: D2)?', 'комплекс\\p{L}* D2'], en: ['Wall[’\']s D2 problem', 'D2 complex(?:es)?'] },
        related: ['relation-gap', 'group-homology', 'one-relator-group'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: где это встречается', en: 'How many rules does a game need: where it shows up' } },
        faq: [
          { q: { ru: 'Задача Уолла D2 — что это?', en: 'What is Wall’s D2 problem?' }, a: { ru: 'Вопрос Уолла 1965 года: можно ли трёхмерную фигуру, у которой третье измерение не добавляет «дыр», деформировать в двумерную.', en: 'Wall’s 1965 question: can a three-dimensional shape whose third dimension adds no “holes” be deformed into a two-dimensional one.' } },
          { q: { ru: 'Как она связана с разрывом соотношений?', en: 'How is it tied to the relation gap?' }, a: { ru: 'Группа с разрывом соотношений могла бы дать контрпример к задаче D2.', en: 'A group with a relation gap could give a counterexample to the D2 problem.' } },
        ],
        source: { url: 'https://arxiv.org/abs/2610.23637', label: { ru: 'arXiv 2610.23637: следствие B и условие на предпринт OpenAI', en: 'arXiv 2610.23637: Corollary B and its dependence on the OpenAI preprint' } },
      },
      {
        slug: 'gcd',
        name: { ru: 'Наибольший общий делитель', en: 'Greatest common divisor' },
        aka: { ru: 'НОД', en: 'GCD' },
        def: {
          ru: 'Наибольший общий делитель — наибольшее число, на которое делятся оба числа. НОД(3, 2) = 1, и единицу можно собрать из этих чисел сложением и вычитанием: 1 = 3 − 2. Как монеты в 3 и 2 рубля: отдаёшь 3, получаешь сдачей 2, и на руках остаётся 1 рубль. На этом держится построение одной записи вместо двух в игре «шаг и лифт».',
          en: 'The greatest common divisor is the largest number that divides both numbers. GCD(3, 2) = 1, and the number one can be assembled from them by adding and subtracting: 1 = 3 − 2. Like coins of 3 and 2 roubles: you hand over 3, get 2 back in change, and are left with 1 rouble. This is what lets the game “step and lift” get one entry in place of two.',
        },
        match: { ru: ['наибольш\\p{L}+ общ\\p{L}+ делител\\p{L}*', 'НОД'], en: ['greatest common divisors?', 'GCD'] },
        related: ['relation-module', 'relation-gap'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Почему бухгалтеру хватает одной записи: три и два', en: 'Why the accountant needs one entry: three and two' } },
        faq: [
          { q: { ru: 'Наибольший общий делитель — что это?', en: 'What is the greatest common divisor?' }, a: { ru: 'Наибольшее число, на которое делятся оба числа: НОД(3, 2) = 1.', en: 'The largest number that divides both numbers: gcd(3, 2) = 1.' } },
          { q: { ru: 'Как собрать НОД из самих чисел?', en: 'How do you build the gcd from the numbers?' }, a: { ru: 'Сложением и вычитанием: 1 = 3 − 2, как монеты в 3 и 2 рубля со сдачей.', en: 'With addition and subtraction: 1 = 3 − 2, like 3 and 2 coins with change.' } },
        ],
        source: { url: 'https://en.wikipedia.org/wiki/Greatest_common_divisor', label: { ru: 'Википедия (англ.): Greatest common divisor', en: 'Wikipedia: Greatest common divisor' } },
      },
      {
        slug: 'computer-algebra-system',
        name: { ru: 'Система компьютерной алгебры', en: 'Computer algebra system' },
        aka: { ru: 'GAP, Magma', en: 'GAP, Magma' },
        def: {
          ru: 'Система компьютерной алгебры — программа, которая считает с формулами и абстрактными объектами, а не только с числами. В GAP и Magma группы задают ходами и правилами. Группу из статьи arXiv 2610.23637 в GAP задают парой строк: свободная группа на x и t, делённая на два соотношения.',
          en: 'A computer algebra system is a program that calculates with formulas and abstract objects rather than only numbers. In GAP and Magma groups are defined by moves and rules. The group from the paper arXiv 2610.23637 is defined in GAP with a couple of lines: the free group on x and t, divided by two relations.',
        },
        match: { ru: ['систем\\p{L}* компьютерной алгебры'], en: ['computer algebra systems?'] },
        related: ['group-presentation', 'math-group'],
        more: { post: 'relation-gap-how-many-rules', label: { ru: 'Сколько правил нужно, чтобы описать игру: формально', en: 'How many rules does a game need: formally' } },
        notes: {
          title: { ru: 'Группа из статьи в GAP', en: 'The group from the paper in GAP' },
          items: [
            { name: { ru: 'Ходы', en: 'Moves' }, text: { ru: 'F := FreeGroup("x", "t");;  x := F.1;;  t := F.2;;', en: 'F := FreeGroup("x", "t");;  x := F.1;;  t := F.2;;' } },
            { name: { ru: 'Правила', en: 'Rules' }, text: { ru: 'G := F / [ x^6, Comm(x^3, t*x^2*t^-1) ];;', en: 'G := F / [ x^6, Comm(x^3, t*x^2*t^-1) ];;' } },
          ],
        },
        faq: [
          { q: { ru: 'Система компьютерной алгебры — что это?', en: 'What is a computer algebra system?' }, a: { ru: 'Программа, которая считает с формулами и абстрактными объектами, а не только с числами.', en: 'A program that computes with formulas and abstract objects, beyond numbers.' } },
          { q: { ru: 'Какие системы компьютерной алгебры бывают?', en: 'Which computer algebra systems exist?' }, a: { ru: 'Например, GAP и Magma: в них группы задают ходами и правилами.', en: 'For example, GAP and Magma: groups are defined there by moves and rules.' } },
        ],
        source: { url: 'https://www.gap-system.org/', label: { ru: 'gap-system.org — сайт GAP', en: 'gap-system.org, the GAP site' } },
      },
    ],
  },
]

export const ALL_TERMS: Term[] = TERM_SETS.flatMap((s) => s.terms)
export const findTerm = (slug: string | undefined): Term | undefined => ALL_TERMS.find((t) => t.slug === slug)
export const setOfTerm = (slug: string): TermSet => TERM_SETS.find((s) => s.terms.some((t) => t.slug === slug))!
export const glossaryPath = (slug?: string) => `/materials/glossary${slug ? `/${slug}` : ''}`
// На новом языке ссылка ведёт на перевод термина, если он есть, иначе — на английскую страницу
export const termHref = (slug: string, lang: Lang) => withSlash(localHref(glossaryPath(slug), lang))

/** Текст без разметки кода — для подсказок и мета-описаний */
export const noCode = (s: string) => s.replace(/`/g, '')

// Первое предложение определения — подпись в карточках и подсказка у ссылки в тексте
export const termShort = (t: Term, lang: Lang): string => {
  const d = tr(t.def, lang)
  const m = d.match(/^.*?[.!?](?=\s|$)/)
  return m ? m[0] : d
}

// Шаблоны поиска термина в тексте: на новом языке — свои (src/i18n/<язык>/glossary.json, поле match), иначе английские
const matchOf = (t: Term, lang: Lang): string[] => t.match[lang] ?? t.match.en

// Одно регулярное выражение на язык: длинные варианты раньше коротких («Harness engineering» раньше «harness»)
// Длина шаблона без проверок вокруг ((?<!…), (?=…) и т. п.): иначе короткий «AI» с длинной проверкой встаёт раньше «AI agent»
const coreLength = (src: string) => {
  let out = '', i = 0
  while (i < src.length) {
    if (src.startsWith('(?<!', i) || src.startsWith('(?<=', i) || src.startsWith('(?!', i) || src.startsWith('(?=', i)) {
      let depth = 0
      for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue } if (src[i] === '(') depth++; else if (src[i] === ')' && --depth === 0) { i++; break } }
      continue
    }
    out += src[i++]
  }
  return out.length
}
const alternatives = (lang: Lang) =>
  ALL_TERMS.flatMap((t) => matchOf(t, lang).map((src) => ({ slug: t.slug, src })))
    .sort((a, b) => coreLength(b.src) - coreLength(a.src))
const matchers: Partial<Record<Lang, { re: RegExp; slugs: string[] }>> = {}
function matcher(lang: Lang) {
  if (!matchers[lang]) {
    const alts = alternatives(lang)
    // границы слова с учётом кириллицы и точек в именах файлов: перед — не буква/цифра/дефис, после — то же
    matchers[lang] = {
      re: new RegExp(`(?<![\\p{L}\\p{N}_.-])(?:${alts.map((a, i) => `(?<t${i}>${a.src})`).join('|')})(?![\\p{L}\\p{N}_-]|\\.(?=\\p{L}))`, 'giu'),
      slugs: alts.map((a) => a.slug),
    }
  }
  return matchers[lang]!
}

const SKIP = new Set(['a', 'blockquote', 'code', 'pre', 'svg', 'script', 'style', 'button', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption', 'textarea', 'kbd', 'label'])
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr', 'path', 'rect', 'circle', 'line'])

/** Превращает первое вхождение каждого термина в тексте статьи в ссылку на страницу термина. Вернёт html и найденные термины. */
export function linkTerms(html: string, lang: Lang, ignore: string[] = [], perSection = false): { html: string; found: string[] } {
  const { re, slugs } = matcher(lang)
  const found: string[] = []
  let seen = new Set(ignore)
  let skip = 0
  // Панели видов («Иллюстрация», «Структура») ссылаются на термины сами: внутри панели счёт упоминаний свой, после неё возвращается счёт главы
  let divDepth = 0
  let viewDepth = -1
  let outerSeen: Set<string> | null = null
  const out = html.split(/(<[^>]*>)/).map((part) => {
    if (part.startsWith('<')) {
      if (perSection && /^<section[\s>]/i.test(part)) seen = new Set(ignore)
      if (perSection) {
        if (/^<div[\s>]/i.test(part)) {
          if (viewDepth < 0 && /^<div class="bk-view-(?:pic|struct)"/.test(part)) { viewDepth = divDepth; outerSeen = seen; seen = new Set(ignore) }
          divDepth++
        } else if (/^<\/div>/i.test(part)) {
          divDepth--
          if (viewDepth >= 0 && divDepth === viewDepth) { seen = outerSeen ?? seen; viewDepth = -1; outerSeen = null }
        }
      }
      const tag = /^<(\/?)([a-zA-Z][a-zA-Z0-9]*)/.exec(part)
      if (tag && SKIP.has(tag[2].toLowerCase())) {
        if (tag[1]) skip = Math.max(0, skip - 1)
        else if (!part.endsWith('/>') && !VOID.has(tag[2].toLowerCase())) skip++
      }
      return part
    }
    if (skip > 0 || !part.trim()) return part
    re.lastIndex = 0
    return part.replace(re, (...args) => {
      const groups = args[args.length - 1] as Record<string, string>
      const text = args[0] as string
      const slug = resolveSlug(slugs.find((_, i) => groups[`t${i}`] !== undefined) ?? '', text)
      if (!slug || seen.has(slug)) return text
      const term = findTerm(slug)!
      seen.add(slug)
      if (!found.includes(slug)) found.push(slug)
      return `<a class="s-term" href="${termHref(slug, lang)}" title="${noCode(termShort(term, lang)).replace(/"/g, '&quot;')}">${text}</a>`
    })
  }).join('')
  return { html: out, found }
}

// У терминов с `exact` регистр важен: если найденный фрагмент отличается от exact, ищем термин, у которого exact совпал (React ↔ ReAct), иначе фрагмент не термин
function resolveSlug(slug: string, text: string): string {
  const ex = findTerm(slug)?.exact
  if (!ex || text.startsWith(ex)) return slug
  return ALL_TERMS.find((t) => t.exact && text.startsWith(t.exact))?.slug ?? ''
}

/** Режет обычный текст на куски: первое вхождение каждого другого термина помечено слагом (для ссылок между терминами) */
export function splitTerms(text: string, lang: Lang, ignore: string[] = []): { text: string; slug?: string }[] {
  const { re, slugs } = matcher(lang)
  const seen = new Set(ignore)
  const out: { text: string; slug?: string }[] = []
  let last = 0
  re.lastIndex = 0
  for (const m of text.matchAll(re)) {
    const groups = m.groups ?? {}
    const slug = resolveSlug(slugs.find((_, i) => groups[`t${i}`] !== undefined) ?? '', m[0])
    if (!slug || seen.has(slug)) continue
    seen.add(slug)
    if (m.index! > last) out.push({ text: text.slice(last, m.index) })
    out.push({ text: m[0], slug })
    last = m.index! + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

// Статьи, где встречается термин: считаем по тексту без вёрстки (SVG и код не в счёт)
// Результат запоминаем: текст поста для каждого из сотен терминов один и тот же, а очистка 140-килобайтной статьи занимает секунды
const plainCache = new Map<string, string>()
const plain = (html: string) => {
  let r = plainCache.get(html)
  if (r === undefined) {
    r = html.replace(/<(svg|pre|script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
    plainCache.set(html, r)
  }
  return r
}
// Текст поста без вёрстки и его копия в нижнем регистре: считаются один раз на пост
const postTextCache = new WeakMap<Post, { text: string; lower: string }[]>()
function postText(p: Post, withTitle: boolean) {
  const slot = withTitle ? 1 : 0
  const arr = postTextCache.get(p) ?? []
  postTextCache.set(p, arr)
  if (!arr[slot]) { const text = withTitle ? `${p.title} ${plain(p.html)}` : plain(p.html); arr[slot] = { text, lower: text.toLowerCase() } }
  return arr[slot]
}
const stemCache = new Map<string, string[] | null>()
function stemsOf(match: string[]): string[] | null {
  const key = match.join('\u0001')
  const hit = stemCache.get(key)
  if (hit !== undefined) return hit
  const out: string[] = []
  let ok = true
  for (const m of match) {
    let raw = /^[^\\()[\]?*+.|{}^$]+/.exec(m)?.[0] ?? ''
    // последняя буква перед «?», «*», «{» может отсутствовать в тексте
    if (raw && '?*{'.includes(m[raw.length] ?? '')) raw = raw.slice(0, -1)
    const st = raw.toLowerCase()
    if (st.length < 3) { ok = false; break }
    out.push(st)
  }
  const r = ok ? out : null
  stemCache.set(key, r)
  return r
}
function hasTerm(slug: string, lang: Lang, text: string, lower: string): boolean {
  const term = findTerm(slug)!
  const match = matchOf(term, lang)
  if (!match.length) return false
  // Быстрая проверка до дорогого регулярного выражения: хотя бы начало одного из слов (до первого спецсимвола) должно встретиться в тексте
  const stems = stemsOf(match)
  if (stems && !stems.some((st) => lower.includes(st))) return false
  const re = new RegExp(`(?<![\\p{L}\\p{N}_.-])(?:${match.join('|')})(?![\\p{L}\\p{N}_-]|\\.(?=\\p{L}))`, term.exact ? 'giu' : 'iu')
  if (!term.exact) return re.test(text)
  for (const m of text.matchAll(re)) if (m[0].startsWith(term.exact)) return true
  return false
}

const cache = new Map<string, Post[]>()
export function postsWithTerm(slug: string, lang: Lang): Post[] {
  const key = `${slug}:${lang}`
  if (!cache.has(key)) {
    cache.set(key, POSTS.filter((p) => p.lang === lang && hasTerm(slug, lang, postText(p, true).text, postText(p, true).lower)))
  }
  return cache.get(key)!
}

/** Термин, которому соответствует тег статьи целиком (например «агенты», «MCP», «токены»); тегу без термина вернёт undefined */
export function termForTag(tag: string, lang: Lang): Term | undefined {
  const name = tag.trim()
  return ALL_TERMS.find((x) => tr(x.name, lang).toLowerCase() === name.toLowerCase()
    || matchOf(x, lang).some((src) => new RegExp(`^(?:${src})$`, 'iu').test(name)))
}
/** Термины, которые встречаются в статье (для блока «Термины» под текстом) */
export function termsInPost(post: Post): Term[] {
  const { text, lower } = postText(post, false)
  return ALL_TERMS.filter((t) => hasTerm(t.slug, post.lang, text, lower))
}

/** Другие статьи с теми же терминами: чем больше общих терминов, тем выше */
export function postsSharingTerms(post: Post, slugs: string[], limit = 4): Post[] {
  const score = new Map<Post, number>()
  for (const slug of slugs) for (const p of postsWithTerm(slug, post.lang)) if (p.slug !== post.slug && !post.unrelated?.includes(p.slug)) score.set(p, (score.get(p) ?? 0) + 1)
  return [...score.entries()].sort((a, b) => b[1] - a[1] || b[0].date.localeCompare(a[0].date)).slice(0, limit).map(([p]) => p)
}
