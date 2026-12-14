import { formatDate as dateText } from '@/lib/formatDate'
import { marked } from 'marked'
import { renderTex } from '@/lib/math'
import { withBlogArt } from '@/data/blogArt'
import { withBlocks } from '@/data/blocks'
import { NEW_LANGS, baseOf, isNewLang, localizeLinks, type Lang, type L } from '@/lib/i18n'

// Формулы: $…$ — в строке, $$…$$ — отдельной строкой по центру. Набирает KaTeX при сборке; до markdown формулы
// заменяются метками, чтобы разметка не тронула знаки _ и *, и возвращаются в готовый HTML.
function hideMath(md: string): { md: string; restore: (html: string) => string } {
  const found: { tex: string; display: boolean }[] = []
  const put = (tex: string, display: boolean) => { found.push({ tex, display }); return `MATHPH${found.length - 1}X` }
  const out = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, t: string) => put(t, true)).replace(/(?<![\\$])\$([^$\n]+?)\$/g, (_, t: string) => put(t, false))
  const restore = (html: string) => html
    .replace(/<p>\s*MATHPH(\d+)X\s*<\/p>/g, (_, i: string) => `<div class="bk-math">${renderTex(found[+i].tex, found[+i].display)}</div>`)
    .replace(/MATHPH(\d+)X/g, (_, i: string) => (found[+i].display ? `<div class="bk-math">${renderTex(found[+i].tex, true)}</div>` : renderTex(found[+i].tex, false)))
  return { md: out, restore }
}

// Рубрики блога: у каждого поста одна, задаётся полем `category` во фронтматтере (у перевода — та же).
// Сведены из тегов: харнесс / спеки / промпты и ревью / custdev и исследования.
export const BLOG_CATEGORIES = [
  {
    slug: 'harness',
    icon: 'harness',
    name: { ru: 'Харнесс', en: 'Harness' },
    description: {
      ru: 'Харнесс для AI-агентов: Claude Code, Codex, Cursor и как превращать ошибки агента в правила окружения.',
      en: 'Harnesses for AI agents: Claude Code, Codex, Cursor, and turning agent mistakes into rules of its environment.',
    },
  },
  {
    slug: 'specs',
    icon: 'specs',
    name: { ru: 'Спеки и контекст', en: 'Specs and context' },
    description: {
      ru: 'Спеки, правила и скиллы для AI-агентов: что агент должен знать о проекте, спеки по агрегатам и петля сверки.',
      en: 'Specs, rules and skills for AI agents: what an agent should know about a project, specs by aggregate, and a reconcile loop.',
    },
  },
  {
    slug: 'prompts',
    icon: 'prompts',
    name: { ru: 'Промпты и ревью', en: 'Prompts and review' },
    description: {
      ru: 'Промпты для рабочих задач и ревью ответа модели: из чего собрать запрос и что делать, если ответ не подошёл.',
      en: 'Prompts for work tasks and reviewing model output: how to build a request and what to do when the answer misses.',
    },
  },
  {
    slug: 'research',
    icon: 'research',
    name: { ru: 'Исследования', en: 'Research' },
    description: {
      ru: 'Интервью и исследования использования AI в компании: кого опрашивать, как не подсказывать ответ, что показывают отчёты.',
      en: 'Interviews and research on AI use in a company: who to interview, how to avoid leading questions, what usage reports show.',
    },
  },
] as const satisfies readonly { slug: string; icon: string; name: L; description: L }[]

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]
export type CategorySlug = BlogCategory['slug']
export const findCategory = (slug: string | undefined): BlogCategory | undefined => BLOG_CATEGORIES.find((c) => c.slug === slug)

/** Постов на одной странице ленты (и в рубрике) */
export const PER_PAGE = 6

export interface Post {
  slug: string
  lang: Lang
  title: string
  /** Заголовок для выдачи (<title>), если вырезка до двоеточия теряет слова запроса */
  seoTitle?: string
  description: string
  date: string
  /** Дата последней содержательной правки: показывается на странице, идёт в dateModified и lastmod. Обязательна: без неё сборка падает */
  updated: string
  /** Слаги статей, которые не предлагать в блоке «С теми же терминами» этой статьи */
  unrelated?: string[]
  tags: string[]
  category: CategorySlug
  html: string
  markdown: string
  minutes: number
  /** Широкий пост с инфографикой: колонка шире и оглавление сбоку */
  wide: boolean
  toc: { id: string; label: string }[]
  /** Картинка превью для соцсетей и поисковиков: путь от корня сайта */
  image?: string
  /** Продукты и понятия, о которых пост (для разметки schema.org) */
  mentions: string[]
  /** Чистый текст поста в markdown для .md-копий и llms-full.txt (если вёрстка сложная) */
  text?: string
  words: number
}

// Посты на ru и en лежат в основной сборке; переводы на новые языки (content/blog/<слаг>.<язык>.md) — в пакетах языков
// (src/i18n/packs/<язык>.ts) и добавляются через addPosts. При добавлении языка в NEW_LANGS дополнить исключения ниже.
const files = import.meta.glob(['/content/blog/*.md', '!/content/blog/*.{th,ka,vi,es,fr}.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
// Текстовые копии широких постов: content/blog-text/<тот же файл>.md
const texts: Record<string, string> = import.meta.glob(['/content/blog-text/*.md', '!/content/blog-text/*.{th,ka,vi,es,fr}.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

// Cloudflare «Email Obfuscation» переписывает адреса в HTML в ссылки /cdn-cgi/l/email-protection, которых нет на GitHub Pages
// (битые ссылки). Адреса в тексте поста (примеры вида hana@example.com) прячем от него официальной меткой email_off
// и «@» сущностью — читатель видит обычный текст. Трогаем только текст между тегами, не атрибуты.
const EMAIL = /([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g
export const shieldEmails = (html: string): string =>
  html.split(/(<[^>]*>)/).map((part) => (part.startsWith('<') ? part : part.replace(EMAIL, '<!--email_off-->$1&#64;$2<!--/email_off-->'))).join('')

const LANG_SUFFIX = new RegExp(`\\.(en|${NEW_LANGS.join('|')})$`)

function parse(path: string, raw: string): Post | null {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return null
  const meta: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
  }
  if (meta.draft === 'true' || !meta.title || !meta.date) return null
  // Файл slug.md — русская версия, slug.en.md — английская, slug.<язык>.md — перевод на новый язык (th, ka, vi, es, fr)
  const file = path.split('/').pop()!.replace(/\.md$/, '')
  const suffix = LANG_SUFFIX.exec(file)
  const lang: Lang = suffix ? (suffix[1] as Lang) : 'ru'
  const slug = file.replace(LANG_SUFFIX, '')
  // Обе даты обязательны и видны на странице: без них (или с датой обновления раньше создания) сборка падает
  const iso = /^\d{4}-\d{2}-\d{2}$/
  if (!iso.test(meta.date)) throw new Error(`${path}: date «${meta.date}» — нужна дата создания в виде ГГГГ-ММ-ДД`)
  if (!iso.test(meta.updated ?? '')) throw new Error(`${path}: updated «${meta.updated ?? ''}» — нужна дата последнего обновления в виде ГГГГ-ММ-ДД`)
  if (meta.updated < meta.date) throw new Error(`${path}: updated ${meta.updated} раньше date ${meta.date}`)
  const category = findCategory(meta.category)
  // Рубрика обязательна: без неё пост выпал бы из фильтров — лучше упасть на сборке
  if (!category) throw new Error(`${path}: category «${meta.category ?? ''}» — нужна одна из: ${BLOG_CATEGORIES.map((c) => c.slug).join(', ')}`)
  // Метки блоков (<b-finding>…) разворачиваются в HTML до markdown: .md-копии и llms-full получают тот же HTML, что и раньше
  const body = m[2].trim()
  const markdown = localizeLinks(withBlocks(body, lang, path, raw.slice(0, raw.indexOf(body)).split('\n').length - 1), lang)
  const text = texts[`/content/blog-text/${file}.md`]?.trim()
  // Формулы набираются только в постах с `math: true` во фронтматтере: в остальных знак $ — обычный текст (цены, примеры)
  const math = meta.math === 'true' ? hideMath(markdown) : { md: markdown, restore: (html: string) => html }
  const words = (text ?? markdown.replace(/<[^>]+>/g, ' ')).split(/\s+/).filter(Boolean).length
  return {
    slug,
    lang,
    title: meta.title,
    seoTitle: meta.seoTitle || undefined,
    description: meta.description ?? '',
    date: meta.date,
    updated: meta.updated,
    unrelated: (meta.unrelated ?? '').split(',').map((t) => t.trim()).filter(Boolean),
    tags: (meta.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
    category: category.slug,
    html: shieldEmails(localizeLinks(withBlogArt(math.restore(marked.parse(math.md, { async: false }) as string), baseOf(lang), isNewLang(lang) ? lang : undefined), lang)),
    markdown,
    // HTML-разметку внутри поста не считаем за слова
    minutes: Math.max(1, Math.round(words / (lang === 'ru' ? 180 : 220))),
    words,
    text,
    image: meta.image || undefined,
    mentions: (meta.mentions ?? '').split(',').map((t) => t.trim()).filter(Boolean),
    wide: meta.layout === 'wide',
    // toc: id=Подпись | id=Подпись
    toc: (meta.toc ?? '').split('|').map((s) => s.trim()).filter(Boolean).map((s) => {
      const i = s.indexOf('=')
      return { id: s.slice(0, i).trim(), label: s.slice(i + 1).trim() }
    }),
  }
}

// Порядок постов не зависит от того, какие пакеты языков загружены: по пути файла (как раньше шёл glob), затем по дате
const entries: { path: string; post: Post }[] = []
export const POSTS: Post[] = []
function resort() {
  entries.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
  POSTS.length = 0
  POSTS.push(...entries.map((e) => e.post).sort((a, b) => b.date.localeCompare(a.date)))
}
function add(found: Record<string, string>) {
  for (const [p, raw] of Object.entries(found)) {
    const post = parse(p, raw)
    if (post) entries.push({ path: p, post })
  }
  resort()
}
add(files)

/** Добавляет посты пакета языка (сырые тексты md и текстовые копии) */
export function addPosts(found: Record<string, string>, copies: Record<string, string>) {
  Object.assign(texts, copies)
  add(found)
}

export const formatDate = (iso: string, lang: Lang = 'ru') =>
  dateText(iso, lang, 'long')

export const postsFor = (lang: Lang): Post[] => POSTS.filter((p) => p.lang === lang)
export const findPost = (slug: string, lang: Lang): Post | undefined => POSTS.find((p) => p.slug === slug && p.lang === lang)

export const postsIn = (lang: Lang, category?: string): Post[] => postsFor(lang).filter((p) => !category || p.category === category)
export const pageCount = (n: number): number => Math.max(1, Math.ceil(n / PER_PAGE))

// Адреса ленты без языкового префикса: первая страница — без /page/1/
export const blogListPath = (category?: string, page = 1): string =>
  (category ? `/blog/category/${category}` : '/blog') + (page > 1 ? `/page/${page}` : '')
