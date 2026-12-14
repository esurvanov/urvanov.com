import { useParams } from 'react-router-dom'
import Page from '@/components/site/Page'
import Crumbs from '@/components/site/Crumbs'
import NotFoundView from '@/components/NotFoundView'
import { Link } from 'react-router-dom'
import { ActionLink } from '@/components/site/Links'
import { ICONS } from '@/components/site/icons'
import type { L } from '@/lib/i18n'
import { noCode, TERM_SETS, findTerm, glossaryPath, postsWithTerm, setOfTerm, splitTerms, termForTag, termShort } from '@/data/glossary'
import { findCategory, type Post } from '@/data/blog'
import { TERM_DATES } from '@/data/termDates'
import { baseOf, hasPage, isNewLang, useT, withLang, type Lang } from '@/lib/i18n'
import { plural } from '@/lib/plural'
import { termArt } from '@/lib/termArt'
import AgentMap from '@/components/AgentMap'
import LlmSteps from '@/components/LlmSteps'
import Formula from '@/components/site/Formula'
import Dates from '@/components/site/Dates'
import { splitMath } from '@/lib/math'

// Список статей: первые несколько на виду, остальное под «ещё N»
function PostLinks({ posts, shown, className, linkClass }: { posts: Post[]; shown: number; className?: string; linkClass?: string }) {
  const { t, to } = useT()
  const link = (p: Post) => <Link key={p.slug} className={linkClass} to={to(`/blog/${p.slug}`)}>{p.title.split(': ')[0]}</Link>
  const rest = posts.slice(shown)
  return (
    <span className={className}>
      <span className="g-ic" title={t({ ru: 'Статьи', en: 'Articles' })}>{ICONS.doc}</span>
      {posts.slice(0, shown).map(link)}
      {rest.length > 0 && (
        <details className="g-more">
          <summary>{t({ ru: 'ещё', en: 'more' })} {rest.length}</summary>
          {rest.map(link)}
        </details>
      )}
    </span>
  )
}

// Текст термина: первое упоминание другого термина — ссылка на него
// $так$ в тексте — формула, `так` — код: имена файлов, команды, флаги; ссылкой внутри кода становится только файл-термин вроде CLAUDE.md
function TermText({ text, self }: { text: string; self: string }) {
  const { lang, to } = useT()
  const words = (part: string, k: number) => splitTerms(part, lang, [self]).map((c, i) => c.slug
    ? <Link key={`${k}-${i}`} className="s-term" to={to(glossaryPath(c.slug))} title={noCode(termShort(findTerm(c.slug)!, lang))}>{c.text}</Link>
    : <span key={`${k}-${i}`}>{c.text}</span>)
  const plain = (part: string, k: number) => part.split('`').map((p, j) => j % 2 ? <code key={`${k}-${j}`} className="g-code">{/^[\w.-]+\.md$/.test(p) ? words(p, k * 100 + j) : p}</code> : words(p, k * 100 + j))
  // $…$ — формула: набирается тем же компонентом, что в статьях
  return <>{splitMath(text).map((part, k) => k % 2 ? <Formula key={`m${k}`} tex={part} /> : plain(part, k))}</>
}

// Пояснение под схемой термина: пустая строка делит его на абзацы
function ScreenText({ text, self }: { text: string; self: string }) {
  return <div className="s-gscreen">{text.split('\n\n').map((p, i) => <p key={i}><TermText text={p} self={self} /></p>)}</div>
}

const termWord = (n: number, lang: Lang) => plural(n, lang, ['термин', 'термина', 'терминов'], ['term', 'terms'])

// /materials/glossary/ — наборы терминов; у каждого термина своя страница со статьями, где он встречается
export function GlossaryView() {
  const { lang, t, to } = useT()
  // На новом языке — только переведённые термины и наборы, где они есть
  const sets = TERM_SETS.map((s) => ({ ...s, terms: isNewLang(lang) ? s.terms.filter((x) => hasPage(withLang(glossaryPath(x.slug), lang))) : s.terms })).filter((s) => s.terms.length > 0)
  const total = sets.reduce((n, s) => n + s.terms.length, 0)
  // Наборы одного раздела идут подряд
  const groups = sets.reduce<{ id: string; name: L; sets: typeof sets }[]>((acc, s) => { const last = acc[acc.length - 1]; if (last && last.id === s.group.id) last.sets.push(s); else acc.push({ id: s.group.id, name: s.group.name, sets: [s] }); return acc }, [])
  return (
    <Page>
      <Crumbs items={[{ to: to('/'), label: t({ ru: 'Главная', en: 'Home' }) }, { to: to('/materials'), label: t({ ru: 'Материалы', en: 'Materials' }) }, { label: t({ ru: 'Глоссарий', en: 'Glossary' }) }]} />
      <h1 className="s-page-title">{t({ ru: 'Глоссарий', en: 'Glossary' })}</h1>
      <p className="s-lead">{termWord(total, lang)} · {groups.length} {t({ ru: 'разделов', en: 'sections' })} · {sets.length} {t({ ru: 'наборов', en: 'sets' })}</p>
      <nav className="g-glos-groups" aria-label={t({ ru: 'Разделы глоссария', en: 'Glossary sections' })}>
        {groups.map((gr) => (
          <div className="g-glos-group" key={gr.id}>
            <p className="g-glos-group-title"><a href={`#g-${gr.id}`}>{t(gr.name)}</a> <span>· {gr.sets.reduce((n, s) => n + s.terms.length, 0)}</span></p>
            <ul className="s-chips g-glos-nav">
              {gr.sets.map((s) => <li key={s.slug}><a className="s-chip" href={`#${s.slug}`}>{ICONS[s.icon]}{t(s.name)}</a></li>)}
            </ul>
          </div>
        ))}
      </nav>
      {groups.map((gr) => (
        <div className="g-glos-section" id={`g-${gr.id}`} key={gr.id}>
          <h2 className="g-glos-group-head">{t(gr.name)}</h2>
          {gr.sets.map((s) => (
            <section className="s-section" id={s.slug} key={s.slug} aria-labelledby={`h-${s.slug}`}>
              <h3 className="s-label" id={`h-${s.slug}`}>{ICONS[s.icon]} {t(s.name)} · {s.terms.length}</h3>
              <p className="s-card-text g-glos-hint">{t(s.hint)}</p>
              <dl className="g-glos">
                {s.terms.map((x) => (
                  <div key={x.slug}>
                    <dt><Link to={to(glossaryPath(x.slug))}>{t(x.name)}</Link></dt>
                    <dd>
                      <TermText text={termShort(x, lang)} self={x.slug} />
                      <PostLinks posts={postsWithTerm(x.slug, lang)} shown={3} className="g-glos-posts" />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ))}
    </Page>
  )
}

export function TermView() {
  const { slug } = useParams()
  const term = findTerm(slug)
  const { lang, t, to } = useT()
  if (!term) return <NotFoundView />
  const set = setOfTerm(term.slug)
  const posts = postsWithTerm(term.slug, lang)
  // Схемы терминов нарисованы на двух языках; на новых языках подписи берутся из словаря переводов схем (нет перевода — английская)
  const art = termArt(term.slug, baseOf(lang), 0, isNewLang(lang) ? lang : undefined)
  const movedCompare = lang === 'ru' ? term.compare?.movedRu : undefined
  // Дополнительные экраны термина: схемы `slug/2`, `slug/3`… идут под основной
  const more = [2, 3, 4].map((n) => termArt(`${term.slug}/${n}`, baseOf(lang), 0, isNewLang(lang) ? lang : undefined)).filter((a) => a !== null)
  return (
    <Page className="s-gterm">
      <Crumbs items={[{ to: to('/'), label: t({ ru: 'Главная', en: 'Home' }) }, { to: to('/materials'), label: t({ ru: 'Материалы', en: 'Materials' }) }, { to: to('/materials/glossary'), label: t({ ru: 'Глоссарий', en: 'Glossary' }) }, { label: t(term.name) }]} />
      <h1 className="s-page-title">{t(term.name)}</h1>
      <div className="s-gmeta">
  <p className="s-gmeta-set">{ICONS[set.icon]} {t(set.name)}{term.aka && <> · {t(term.aka)}</>}</p>
  {TERM_DATES[term.slug] && <Dates created={TERM_DATES[term.slug][0]} updated={TERM_DATES[term.slug][1]} lang={lang} />}
      </div>
      <p className="s-lead"><TermText text={t(term.def)} self={term.slug} /></p>
      {art?.map && <AgentMap svg={art.svg} wide={art.wide} />}
      {art?.steps ? <LlmSteps /> : null}
      {art && !art.map && !art.steps && <div className={art.wide ? 's-art s-art-wide' : 's-art'} dangerouslySetInnerHTML={{ __html: art.svg }} />}
      {term.screens?.[0] && <ScreenText text={t(term.screens[0])} self={term.slug} />}
      {more.map((a, i) => (
        <div key={i}>
          <div className={a.wide ? 's-art s-art-wide' : 's-art'} dangerouslySetInnerHTML={{ __html: a.svg }} />
          {term.screens?.[i + 1] && <ScreenText text={t(term.screens[i + 1])} self={term.slug} />}
        </div>
      ))}

      {term.table && (
        <section className="s-section" aria-labelledby="t-tbl">
          <h2 className="s-label" id="t-tbl">{ICONS.links} {t(term.table.title)}</h2>
          <table className="g-table">
            <thead>
              <tr><th scope="col"></th>{t(term.table.head).map((h) => <th scope="col" key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {term.table.rows.map((r) => {
                const [label, ...cells] = t(r)
                return <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}><TermText text={c} self={term.slug} /></td>)}</tr>
              })}
            </tbody>
          </table>
        </section>
      )}

      {movedCompare && (
        <p className="s-section"><ActionLink to={to(`/blog/${movedCompare.post}`)} icon={ICONS.doc}>{movedCompare.label}</ActionLink></p>
      )}

      {term.compare && !movedCompare && (
        <section className="s-section" aria-labelledby="t-cmp">
          <h2 className="s-label" id="t-cmp">{ICONS.links} {t(term.compare.title)}</h2>
          {(() => {
            // Колонка самого термина (заголовок совпадает с названием) подсвечена
            const head = t(term.compare.head)
            const name = t(term.name).toLowerCase()
            const own = head.findIndex((h) => h.toLowerCase() === name || name.startsWith(h.toLowerCase()))
            return (
              <div className="g-cmp-wrap">
                <table className={`g-table g-cmp g-cmp-${head.length}`}>
                  <thead>
                    <tr><th scope="col"></th>{head.map((h, hi) => { const sl = term.compare!.headSlugs?.[hi]; return <th scope="col" key={h} className={hi === own ? 'is-own' : undefined}>{sl && sl !== term.slug ? <Link className="s-term" to={to(glossaryPath(sl))}>{h}</Link> : h}</th> })}</tr>
                  </thead>
                  <tbody>
                    {term.compare!.rows.map((r) => {
                      const row = t(r)
                      return <tr key={row[0]}><th scope="row">{term.compare!.linkRows ? <TermText text={row[0]} self={term.slug} /> : row[0]}</th>{row.slice(1).map((c, ci) => <td key={ci} className={ci === own ? 'is-own' : undefined}><TermText text={c} self={term.slug} /></td>)}</tr>
                    })}
                  </tbody>
                </table>
              </div>
            )
          })()}
        </section>
      )}

      {term.matrix && (
        <section className="s-section" aria-labelledby="t-mx">
          <h2 className="s-label" id="t-mx">{ICONS.links} {t(term.matrix.title)}</h2>
          <table className="g-table g-matrix">
            <thead>
              <tr><th scope="col"></th>{t(term.matrix.head).map((h, hi) => { const sl = term.matrix!.headSlugs?.[hi]; return <th scope="col" key={h}>{sl && sl !== term.slug ? <Link className="s-term" to={to(glossaryPath(sl))}>{h}</Link> : h}</th> })}</tr>
            </thead>
            <tbody>
              {term.matrix.rows.map((r, ri) => {
                const [label, ...cells] = t(r)
                const slugs = [...(term.matrix!.slugs?.[ri] ?? [])]
                const one = term.matrix!.rowSlugs?.[ri]
                if (!slugs.length && one) slugs.push(one)
                const parts = slugs.length && !one ? slugs.map((sl) => t(findTerm(sl)!.name)) : [label]
                return (
                  <tr key={label}>
                    <th scope="row">{parts.map((part, pi) => (
                      <span key={part}>{pi > 0 && ', '}{slugs[pi] ? <Link className="s-term" to={to(glossaryPath(slugs[pi]))}>{part}</Link> : part}</span>
                    ))}</th>
                    {cells.map((c, i) => (
                      <td key={i} className={`g-mx g-mx-${c}`} aria-label={c === 'yes' ? t({ ru: 'есть', en: 'has' }) : c === 'part' ? t({ ru: 'заготовки', en: 'blocks' }) : t({ ru: 'нет', en: 'none' })}>{c === 'yes' ? '✓' : c === 'part' ? '◐' : '✗'}</td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="s-card-text g-legend">
            {t(term.matrix.legend).split(/\s+(?=[✓◐✗])/u).map((part, i) => {
              const m = /^([✓◐✗])\s*(.*)$/u.exec(part)
              if (!m) return <span key={i}>{part.replace(/\s*·\s*$/u, '')}</span>
              const c = m[1] === '✓' ? 'yes' : m[1] === '◐' ? 'part' : 'no'
              return <span key={i} className="g-legend-i"><b className={`g-mx g-mx-${c}`}>{m[1]}</b>{m[2].replace(/\s*·\s*$/u, '')}</span>
            })}
          </p>
        </section>
      )}

      {term.notes && (
        <section className="s-section" aria-labelledby="t-notes">
          <h2 className="s-label" id="t-notes">{ICONS.links} {t(term.notes.title)}</h2>
          <ul className="g-list">
            {term.notes.items.map((x) => { const nt = termForTag(t(x.name), lang); return <li key={t(x.name)}>{nt && nt.slug !== term.slug ? <Link className="s-term" to={to(glossaryPath(nt.slug))}>{t(x.name)}</Link> : <b>{t(x.name)}</b>} <span className="s-card-text">· <TermText text={t(x.text)} self={term.slug} /></span></li> })}
          </ul>
        </section>
      )}

      {term.faq && (
        <section className="s-section" aria-labelledby="t-faq">
          <h2 className="s-label" id="t-faq">{ICONS.links} {t({ ru: 'Частые вопросы', en: 'Frequently asked questions' })}</h2>
          <div className="s-rich bk"><div className="bk-faq-cards">
            {term.faq.map((x) => <div key={t(x.q)}><h3 className="bk-faq-cards-q">{t(x.q)}</h3><TermText text={t(x.a)} self={term.slug} /></div>)}
          </div></div>
        </section>
      )}

      {term.parts && (
        <section className="s-section" aria-labelledby="t-parts">
          <h2 className="s-label" id="t-parts">{ICONS.links} {t(term.parts.title)} · {term.parts.slugs.length}</h2>
          <ul className="g-list g-links">
            {term.parts.slugs.map((sl) => findTerm(sl)!).map((x) => <li key={x.slug}><Link className="s-term" to={to(glossaryPath(x.slug))}>{t(x.name)}</Link> <span className="s-card-text">· {termShort(x, lang)}</span></li>)}
          </ul>
        </section>
      )}

      {term.source && (
        <p className="g-actions">
          <a className="s-link" href={term.source.url} target="_blank" rel="noopener noreferrer">{ICONS.ext} {t({ ru: 'Источник', en: 'Source' })}: {t(term.source.label)}</a>
        </p>
      )}

      {(term.site || term.sites) && (
        <p className="g-actions">
          {[...(term.site ? [term.site] : []), ...(term.sites ?? [])].map((x) => <a key={x.url} className="s-link" href={x.url} target="_blank" rel="noopener noreferrer">{ICONS.ext} {t(x.label)}</a>)}
        </p>
      )}

      {term.more && (
        <p className="g-actions">
          <ActionLink to={to(`/blog/${term.more.post}`)} icon={ICONS.doc} primary>{t({ ru: 'Подробнее', en: 'Read more' })}: {t(term.more.label)}</ActionLink>
          {term.also?.map((x) => <ActionLink key={x.post} to={to(`/blog/${x.post}`)} icon={ICONS.doc}>{t(x.label)}</ActionLink>)}
        </p>
      )}

      {posts.length > 0 && (
        <section className="s-section" aria-labelledby="t-posts">
          <h2 className="s-label" id="t-posts">{ICONS.doc} {t({ ru: 'Где встречается', en: 'Where it appears' })} · {posts.length}</h2>
          <ul className="g-list g-links">
            {posts.slice(0, 5).map((p) => <li key={p.slug}><Link className="s-link" to={to(`/blog/${p.slug}`)}>{p.title.split(': ')[0]}</Link> <span className="s-card-text">· {t(findCategory(p.category)!.name)}</span></li>)}
          </ul>
          {posts.length > 5 && (
            <details className="g-more g-more-block">
              <summary>{t({ ru: 'Ещё', en: 'More' })} {posts.length - 5}</summary>
              <ul className="g-list g-links">
                {posts.slice(5).map((p) => <li key={p.slug}><Link className="s-link" to={to(`/blog/${p.slug}`)}>{p.title.split(': ')[0]}</Link> <span className="s-card-text">· {t(findCategory(p.category)!.name)}</span></li>)}
              </ul>
            </details>
          )}
        </section>
      )}

      {term.related.length > 0 && (
        <section className="s-section" aria-labelledby="t-rel">
          <h2 className="s-label" id="t-rel">{ICONS.links} {t({ ru: 'Связанные термины', en: 'Related terms' })}</h2>
          <ul className="s-chips">
            {term.related.map((r) => findTerm(r)!).map((x) => <li key={x.slug}><Link className="s-chip" to={to(glossaryPath(x.slug))}>{t(x.name)}</Link></li>)}
          </ul>
        </section>
      )}

      <p className="g-actions">
        <ActionLink to={to('/materials/glossary')} icon={ICONS.prev}>{t({ ru: 'Весь глоссарий', en: 'Whole glossary' })}</ActionLink>
      </p>
    </Page>
  )
}
