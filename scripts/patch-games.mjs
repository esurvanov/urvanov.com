// Выкладка игр: дописывает в их index.html описание, canonical, разметку VideoGame и счётчики.
// Запускается в workflow после копирования игр в dist/.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { analyticsHead, headTags, esc, SITE_URL } from './lib.mjs'

// entry — страница, где на самом деле идёт игра (если index.html лишь перенаправляет)
const LANDING = { 'age-of-empires': 'chronicles-of-kingdoms', berezovka: 'berezovka', sibiria: 'sibiria', 'ekho-razloma': 'echo-of-the-rift', 'severny-razlom': 'northern-rift', skhodka: 'skhodka', zhitie: 'zhitie', 'work-programmer': 'uptime', 'malenkie-bombery': 'little-bombers' }
const GAMES = [
  { dir: 'age-of-empires', title: 'Хроники Королевств — стратегия в браузере в духе Age of Empires II', description: 'Браузерная стратегия в реальном времени в духе Age of Empires II: 14 цивилизаций, строительство, добыча ресурсов и сражения. Без установки.', genre: 'Стратегия в реальном времени', entry: 'web/index.html' },
  { dir: 'berezovka', title: 'Березовка — 3D-игра в браузере: заснеженная деревня', description: '3D-игра в браузере: заснеженная русская деревня Березовка. Запускается без установки.', genre: 'Приключение' },
  { dir: 'sibiria', title: 'Сибирь — выживалка в тайге: играть онлайн бесплатно на русском', description: 'Не квест Syberia: «Сибирь» — выживалка в тайге 1993 года. Изба, мороз, волки, медведь-шатун, своё поселение. Играть онлайн бесплатно, без скачивания.', genre: 'Выживание' },
  { dir: 'ekho-razloma', title: 'Эхо Разлома — 3D-игра с открытым миром и сюжетом: полярный остров', description: '3D-игра с открытым миром и сюжетом: пилот разбился на полярном острове под северным сиянием. Станция, отшельник, три кристальных шпиля, поющий разлом во льду и два финала. Играть в браузере без установки.', genre: 'Приключение' },
  { dir: 'severny-razlom', title: 'Северный Разлом — 3D-аркада: полёт по бесконечному ледяному каньону', description: '3D-аркада в браузере: маленький корабль летит по бесконечному ледяному каньону под северным сиянием. Собирай осколки, пробивай лёд, держи множитель до ×8. Один файл, без установки.', genre: 'Аркада' },
  { dir: 'skhodka', title: 'Сходка — 3D-игра: субботняя IT-встреча в баре SushiGO, Батуми', description: '3D-игра в браузере: субботний вечер IT-сообщества в баре SushiGO в Батуми. Знакомься с гостями, находи общие темы, обменивайся контактами и своди тех, кто нужен друг другу. Без установки.', genre: 'Симулятор' },
  { dir: 'zhitie', title: 'Житьё — симулятор жизни в браузере в духе The Sims 1', description: 'Браузерная симуляция жизни в духе The Sims 1: изометрическое 3D в low-poly, район из десяти семей, потребности, карьера, навыки и отношения. Играть можно прямо в браузере без установки.', genre: 'Симулятор' },
  { dir: 'work-programmer', title: 'Аптайм — игра про работу инженера: собери сервис и переживи аварии', description: 'Игра в браузере про проектирование серверных систем: собери сервис из блоков, пусти поток пользователей и переживи аварии. 43 уровня от одного сервера до распила монолита. Без установки.', genre: 'Головоломка' },
  { dir: 'malenkie-bombery', title: 'Маленькие бомберы — играть онлайн в браузере без скачивания', description: 'Маленькие бомберы онлайн: бесплатный бомбермен в браузере без скачивания. 50 уровней, редактор своих уровней, 18 наград, 7 языков. На телефоне и компьютере.', genre: 'Аркада' },
]

// Теги — сразу после <head>. У некоторых игр нет <head>: тогда после <html> или <!doctype>
// (перед doctype страница ушла бы в режим совместимости), иначе в начало файла — браузер сам отнесёт их к head
// <meta charset> переносим в самое начало: браузер ищет кодировку только в первых 1024 байтах
function injectHead(html, block) {
  const charset = html.match(/<meta[^>]+charset=[^>]*>/i)
  if (charset) {
    html = html.replace(charset[0], '')
    block = `${charset[0]}\n    ${block}`
  }
  for (const re of [/<head[^>]*>/i, /<html[^>]*>/i, /^\s*<!doctype[^>]*>/i]) {
    if (re.test(html)) return html.replace(re, (m) => `${m}\n    ${block}`)
  }
  return `${block}\n${html}`
}

// Учёт игры: старт, активное время, рубежи и итог сессии. Игры — не React, поэтому автономный скрипт.
// Время считается тиками по 5 с: только пока вкладка видна и игрок что-то делал за последние 60 с.
// Без счётчиков (блокировщик) скрипт просто ничего не отправляет. Описание событий — docs/analytics.md.
function gameTracker(game) {
  return `<script>(function(){try{
var G=${JSON.stringify(game)},A=window.__ANALYTICS__||{},TICK=5000,IDLE=60000;
var MARKS=[[60,'game_play_1m'],[300,'game_play_5m'],[900,'game_play_15m'],[1800,'game_play_30m']];
var started=false,last=0,sec=0,reported=0,hit={};
function send(n,p,beacon){
  try{if(A.ym&&typeof window.ym==='function')window.ym(A.ym,'reachGoal',n,p)}catch(e){}
  try{if(A.gtag&&typeof window.gtag==='function'){var q={};for(var k in p)q[k]=p[k];if(beacon)q.transport_type='beacon';window.gtag('event',n,q)}}catch(e){}
}
function bucket(s){var m=s/60;return m<1?'0-1':m<5?'1-5':m<15?'5-15':m<30?'15-30':'30+'}
function touch(){last=Date.now();if(!started){started=true;send('game_start',{game:G})}}
function activity(){if(started)last=Date.now()}
['pointerdown','keydown','touchstart'].forEach(function(t){window.addEventListener(t,touch,{capture:true,passive:true})});
['pointermove','wheel'].forEach(function(t){window.addEventListener(t,activity,{capture:true,passive:true})});
setInterval(function(){
  if(!started||document.visibilityState!=='visible'||Date.now()-last>IDLE)return;
  sec+=TICK/1000;
  for(var i=0;i<MARKS.length;i++)if(sec>=MARKS[i][0]&&!hit[MARKS[i][1]]){hit[MARKS[i][1]]=1;send(MARKS[i][1],{game:G})}
},TICK);
function end(){
  if(sec<=reported)return;
  var d=sec-reported;reported=sec;
  send('game_session_end',{game:G,seconds:d,total_seconds:sec,minutes_bucket:bucket(sec)},true);
  try{if(A.ym&&typeof window.ym==='function'){var gs={};gs[G]=d;window.ym(A.ym,'params',{game_seconds:gs})}}catch(e){}
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')end()});
window.addEventListener('pagehide',end);
}catch(e){}})();</script>`
}

for (const g of GAMES) {
  const redirectFile = `dist/${g.dir}/index.html`
  if (!existsSync(redirectFile)) { console.warn(`нет ${redirectFile}`); continue }
  // У игр с entry index.html — только meta-refresh редирект без контента: описание, canonical
  // и разметка должны стоять на реальной посадочной странице, куда попадает бот (см. entry)
  const path = g.entry ? `/${g.dir}/${g.entry.replace(/index\.html$/, '')}` : `/${g.dir}/`
  const landingFile = g.entry ? `dist/${g.dir}/${g.entry}` : redirectFile
  if (g.entry && !existsSync(landingFile)) { console.warn(`нет ${landingFile}`); continue }

  // Индексируется посадочная страница, а не холст игры: canonical и og:url ведут на неё, разметка VideoGame/FAQ лежит там же.
  // Игры — на русском (inLanguage: 'ru'), поэтому и canonical — на русскую посадочную (/ru/materials/games/<игра>/).
  // С 06.11.2026 корень сайта — английский: canonical на /materials/games/… склеивал в Google русскую посадочную
  // с английской («Google выбрал другой канонический»), и на русские запросы выдавалась английская страница.
  // У игры без посадочной всё остаётся на её адресе.
  const landing = LANDING[g.dir] ? `/ru/materials/games/${LANDING[g.dir]}/` : null
  // Картинка превью 1200×630 (public/og/games/<dir>.jpg) — только если она есть у этой игры
  const ogImage = [`public/og/games/${g.dir}.jpg`, `dist/og/games/${g.dir}.jpg`].some((f) => existsSync(f)) ? `/og/games/${g.dir}.jpg` : undefined
  const head = headTags({
    title: g.title, description: g.description, path: landing ?? path, image: ogImage,
    jsonLd: landing ? undefined : [
      { '@type': ['VideoGame', 'WebApplication'], isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, gamePlatform: 'Web browser', name: g.title.split(' — ')[0], description: g.description, url: SITE_URL + path, ...(ogImage ? { image: SITE_URL + ogImage } : {}), genre: g.genre, inLanguage: 'ru', applicationCategory: 'Game', operatingSystem: 'Web browser', playMode: 'SinglePlayer', author: { '@type': 'Person', name: 'Егор Урванов', url: SITE_URL }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: 'Игры', item: SITE_URL + '/materials/games/' },
        { '@type': 'ListItem', position: 3, name: g.title.split(' — ')[0], item: SITE_URL + path } ] },
    ],
  })
  const fallback = `<noscript><h1>${esc(g.title)}</h1><p>${esc(g.description)}</p><p>${LANDING[g.dir] ? `<a href="/ru/materials/games/${LANDING[g.dir]}/">Об игре: описание, скриншоты, управление</a> · ` : ''}<a href="/ru/materials/games/">Все игры</a> · <a href="/">Егор Урванов</a></p></noscript>`

  // Посадочная страница (сама игра, либо index.html, если редиректа нет): полная разметка + трекер + fallback
  let landingHtml = readFileSync(landingFile, 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '')
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '')
  landingHtml = injectHead(landingHtml, `${head}\n    ${analyticsHead()}\n    ${gameTracker(g.dir)}`)
  landingHtml = /<\/body>/i.test(landingHtml) ? landingHtml.replace(/<\/body>/i, `${fallback}\n</body>`) : `${landingHtml}\n${fallback}\n`
  writeFileSync(landingFile, landingHtml)
  console.log(`patched ${landingFile}`)

  // Отдельная страница-редирект (meta refresh на посадочную): только canonical на неё + счётчики,
  // без дублирования title/description/JSON-LD (иначе canonical «на себя» противоречит редиректу)
  if (g.entry) {
    const redirectHtml = injectHead(
      readFileSync(redirectFile, 'utf8').replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, ''),
      `<link rel="canonical" href="${SITE_URL}${landing ?? path}" />\n    ${analyticsHead()}`,
    )
    writeFileSync(redirectFile, redirectHtml)
    console.log(`patched ${redirectFile} (redirect → ${path})`)
  }
}

// Интерактивные учебные страницы из репозитория project-euler (копируются в workflow рядом с играми):
// описание, canonical, разметка LearningResource, счётчики и fallback для ботов без JS
const LABS = [
  { dir: 'methods-lab', repoDir: 'methods-lab', title: 'Мастерская методов — 60 приёмов решения задач в 3D, шаг за шагом', description: '60 приёмов решения математических и алгоритмических задач в 3D: задача, решение в лоб, что замечаем и как решаем быстрее. Каждый шаг — сцена с понятным примером. На русском и английском, в браузере без установки.' },
  { dir: 'cayley-graph', repoDir: 'cayley-graph', title: 'Граф головоломки X, E, O — все расстановки ряда карт', description: 'Все расстановки ряда из 4–7 карт как точки графа: связь — один ход X, E или O. Две раскладки, пять раскрасок, путь до порядка и конструктор объёмного вида.' },
  { dir: 'hanoi', repoDir: 'hanoi', title: 'Ханойская башня онлайн — игра и карта всех положений', description: 'Ханойская башня от 3 до 7 колец в браузере: подсказка хода и карта всех положений, где видно ваш путь и сколько ходов осталось до цели.' },
  { dir: 'fifteen', repoDir: 'fifteen', title: 'Пятнашки онлайн — модель, где видно, почему 14 и 15 не переставить', description: 'Пятнашки онлайн: двигайте фишки и смотрите, где вы на карте всех 720 раскладок доски 2×3. Видно, почему 14 и 15 не переставить ходами.' },
]
for (const l of LABS) {
  const file = `dist/${l.dir}/index.html`
  if (!existsSync(file)) { console.warn(`нет ${file}`); continue }
  const path = `/${l.dir}/`
  // как у игр: индексируется посадочная /materials/interactive/<имя>/, а не сам интерактив
  const head = headTags({
    title: l.title, description: l.description, path: `/materials/interactive/${l.dir}/`,
  })
  const fallback = `<noscript><h1>${esc(l.title)}</h1><p>${esc(l.description)}</p><p><a href="/materials/">Материалы</a> · <a href="/">Егор Урванов</a></p></noscript>`
  let html = readFileSync(file, 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '')
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '')
  html = injectHead(html, `${head}\n    ${analyticsHead()}`)
  // Путь обратно на сайт: кнопка в стиле самой страницы, рядом с переключателем языка
  html = html.replace(/(<span class="lng")/, `<a class="btn" href="/materials/" data-track-label="back_to_site" style="text-decoration:none">← urvanov.com</a>\n  $1`)
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `${fallback}\n</body>`) : `${html}\n${fallback}\n`
  writeFileSync(file, html)
  console.log(`patched ${file}`)
}

// Честный lastmod игр в sitemap.xml: дата последнего коммита в их отдельном репозитории
// (главный prerender.mjs здесь ставит дату сборки — у него нет доступа к games/, он собирается раньше)
const sitemapFile = 'dist/sitemap.xml'
if (existsSync(sitemapFile) && existsSync('games')) {
  let sitemap = readFileSync(sitemapFile, 'utf8')
  for (const g of GAMES) {
    let date = null
    try {
      date = execSync(`git -C games log -1 --format=%cI -- ${g.dir}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().slice(0, 10) || null
    } catch { /* нет git-истории игр — оставляем дату сборки */ }
    if (!date) continue
    for (const prefix of ['', '/ru']) {
      const loc = (SITE_URL + `${prefix}/materials/games/${LANDING[g.dir]}/`).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      sitemap = sitemap.replace(new RegExp(`(<url><loc>${loc}</loc><lastmod>)[^<]+(</lastmod>)`), `$1${date}$2`)
    }
  }
  writeFileSync(sitemapFile, sitemap)
  console.log('sitemap.xml: даты игр обновлены из games/.git')
}
// То же для учебных страниц: дата последнего коммита в project-euler
if (existsSync(sitemapFile) && existsSync('project-euler')) {
  let sitemap = readFileSync(sitemapFile, 'utf8')
  for (const l of LABS) {
    let date = null
    try {
      date = execSync(`git -C project-euler log -1 --format=%cI -- ${l.repoDir}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().slice(0, 10) || null
    } catch { /* нет истории — оставляем дату сборки */ }
    if (!date) continue
    for (const prefix of ['', '/ru']) {
      const loc = (SITE_URL + `${prefix}/materials/interactive/${l.dir}/`).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      sitemap = sitemap.replace(new RegExp(`(<url><loc>${loc}</loc><lastmod>)[^<]+(</lastmod>)`), `$1${date}$2`)
    }
  }
  writeFileSync(sitemapFile, sitemap)
  console.log('sitemap.xml: даты учебных страниц обновлены из project-euler/.git')
}
