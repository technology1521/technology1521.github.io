import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, posix } from 'node:path'
import { tools, home, profile, demo, source, download } from './catalogue.mjs'
import { labs, guides, subtitles } from './labs.mjs'
import { short, filmTrack, screening } from './short.mjs'
import { report, study } from './report.mjs'
import { mask, fieldFilm, experiment } from './mask.mjs'
import { calendar, calendarPage, yearFilm } from './calendar.mjs'
import { note, escape as e } from './notes.mjs'
import { directory, studies, feed, feedPath, feedTitle, readingRoom, coverFor } from './experiments.mjs'
import { chunk, chunkPage } from './chunk.mjs'
import { orders, ordersPage } from './orders.mjs'
import { drift, driftPage } from './drift.mjs'
import { ferry, ferryPage } from './ferry.mjs'
import { checks, checksPage } from './checks.mjs'
import { citation, citationPage } from './citation.mjs'
import { minutes, minutesPage } from './minutes.mjs'
import { math, mathPage } from './token-math.mjs'
import { challenge, practicePage } from './challenge.mjs'
import { aiQuiz, quizPage } from './ai-quiz.mjs'
import { standalone } from './ai-quiz-offline.mjs'
const root=dirname(fileURLToPath(import.meta.url))
const check=process.argv.includes('--check')
const pages=[]
const pathFor=(lang,tool)=>(lang==='zh'?'zh/':'')+(tool?.route ?? (tool?'notes/'+tool.note+'/':''))
const langs=['en','zh']
function emit(file, text) {
  const target=join(root,file)
  if (check) {
    if (!existsSync(target)||readFileSync(target,'utf8')!==text) throw Error('Run node build.mjs to refresh '+file)
  } else {
    mkdirSync(dirname(target),{recursive:true})
    writeFileSync(target,text)
  }
}
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const save='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v13m-6-6 6 6 6-6M3 17v4h18v-4"/></svg>'
const github='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/></svg>'
const next='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const serial=index=>String(index+1).padStart(2,'0')

function page(lang, current) {
  const zh=lang==='zh'
  const i=+zh
  const t=(a,b)=>zh?b:a
  const dir=pathFor(lang,current)
  const link=target=>posix.relative(dir||'.',target)||'.'
  const index=(lng,tool)=>link(pathFor(lng,tool)+'index.html')
  const title=current?current.title[i]+' · '+current.name:t('Offline tools for local files','离线工具箱')+' · technology1521'
  const summary=current?current.intro[i]:t(
    tools.length+' offline tools for Claude Code and Codex year cards, AI chat handoffs, screenshot stitching, fuse bead patterns, meeting times, redaction and comparison, folder sizes, Git diff images, podcast chapters, CSV, token usage, AI evaluation, JSON types, SSE logs, Git art, palettes and subtitles.',
    tools.length+' 款开源离线工具。做 Claude Code 和 Codex 编程年报、从 AI 对话里整理交接稿、拼接长图、制作拼豆图纸、安排跨时区周会、遮挡截图隐私、查找大文件夹、用 Git 改动做配图、标记播客章节、对比 CSV 和截图、核对 token 用量、盲评 AI 回复、从 JSON 推导类型、回放流式日志、制作 Git 唱片封面、从照片取色和校正字幕。')
  const alt=t('zh','en')
  const langName=t('zh-CN','en')
  const categories={all:t('All tools','全部工具'),ai:'AI',time:t('Time','时间'),screenshots:t('Screenshots','截图'),data:t('Data','数据'),visual:t('Creative','创作'),developer:t('Developer','开发')}
  const href=home+dir
  const cover=current===aiQuiz?'ai-quiz-'+lang:current===challenge?'challenge-'+lang:coverFor(current,lang)
  const coverAlt=current?.coverAlt?.[i]??t('Six illustrated tools for Git, streams, screenshots, subtitles, CSV and model comparisons.','六款工具的插图展示 Git、流式回复、截图、字幕、CSV 和模型对比。')
  const moduleName=new Map([[chunk,'chunk'],[orders,'orders'],[drift,'drift'],[challenge,'challenge'],[aiQuiz,'ai-quiz'],[ferry,'ferry'],[checks,'checks'],[citation,'citation'],[minutes,'minutes'],[math,'token-math']]).get(current)
  const allStudies=`<a class="see-studies" href="${index(lang,directory)}">${t('All experiments','全部实测')} ${next}</a>`
  const quiz=`<a class="see-studies" href="${index(lang,challenge)}">${t('Try six puzzles','挑战六道题')} ${next}</a>`
  const three=`<a class="see-studies" href="${index(lang,aiQuiz)}">${t('Three AI numbers','三个 AI 数字')} ${next}</a>`
  const image=tool=>`<img width="1000" height="510" alt="" src="${link('art/'+tool.id+'.webp')}">`
  const notesLink=tool=>index(lang,tool)
  const open=tool=>`<a class="open" href="${e(demo(tool,lang))}">${tool.action?.[i] || t('Open','打开')+' '+tool.name} ${arrow}</a>`
  const actions=tool=>`<a href="${source(tool)}" aria-label="${tool.name} ${t('on GitHub','源码')}">${github} GitHub</a><a href="${download(tool)}" aria-label="${tool.name} ${t('offline HTML','离线 HTML')}">${save} ${t('Offline HTML','离线 HTML')}</a>`
  const tile=(tool,n)=>`<article class="tool" data-category="${tool.category}" id="${tool.id}"${tool.topics?' data-topics="'+tool.topics.join(' ')+'"':''}>
    <a href="${e(demo(tool,lang))}" class="poster" aria-label="${t('Open','打开')} ${tool.name}">${image(tool)}<span>${arrow}</span></a>
    <div class="row label"><span>${tool.medium}</span><span>№ ${serial(n)}</span></div>
    <h2><a href="${e(demo(tool,lang))}">${tool.name}</a></h2>
    <p>${tool.description[i]}</p>
    <div class="actions"><a href="${notesLink(tool)}" aria-label="${tool.name} ${t('guide','案例')}">${t('Guide','看案例')} ${next}</a>${actions(tool)}</div>
  </article>`
  const entry=(tool,n)=>`<li><a href="${notesLink(tool)}"><small>${serial(n)} &nbsp; ${tool.name}</small><span>${tool.title[i]}</span>${next}</a></li>`
  const tasks=`<details class="jump">
    <summary>${t('Find a task','按用途查找')} ${next}</summary>
    <div>${guides.map((guide,n)=>`<a href="${notesLink(guide)}"><small>${serial(n)} &nbsp; ${guide.name}</small>${guide.title[i]}</a>`).join('')}</div>
  </details>`
  const fieldNote=`<a class="related research" href="${notesLink(report)}"><small>${t('Measurements · 3 releases','实测笔记 · 3 个版本')}</small><span>${report.title[i]}</span>${next}</a>`
  const maskNote=`<a class="related research" href="${notesLink(mask)}"><small>${t('PNG · Pixel by pixel','PNG · 逐像素对照')}</small><span>${mask.title[i]}</span>${next}</a>`
  const yearNote=`<a class="related research" href="${notesLink(calendar)}"><small>${t('Git · Five commits','Git · 五条提交')}</small><span>${calendar.title[i]}</span>${next}</a>`
  const experimentLink=({article,topic,source})=>`<a class="related research" href="${notesLink(article)}"><small>${e(topic[i])} · ${e(source)}</small><span>${e(article.title[i])}</span>${next}</a>`
  const start=`<section class="headline">
    <div><h1>${t('Offline tools','离线工具箱')}<span class="dot">.</span></h1>
      <a class="watch" href="${index(lang,short)}"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M10 7v10l7-5Z" fill="white"/></svg>${t('Watch three examples in 27 seconds','27 秒看三个例子')}</a>
      <a class="see-studies" href="${e(demo(tools.find(t=>t.id==='agent-wrapped'),lang))}">${t('Make your AI year card','生成 AI 编程年报')} ${arrow}</a>
      ${allStudies}
      ${quiz}
      ${three}
    </div>
    <div class="takeaway">
      <p>${t('Try '+tools.length+' open-source tools in your browser or download the collection. Your files stay on your device.','在线试用 '+tools.length+' 款开源工具，或下载离线合集。文件只在本机处理。')}</p>
      <div class="bundle">
        <a href="${profile}/technology1521.github.io/releases/latest/download/offline-tools.zip">${save} ${t('Download ZIP','下载离线合集')}</a>
        <a href="${profile}/technology1521.github.io/releases/latest">${t('Setup & checksums','使用与校验')} ${arrow}</a>
      </div>
    </div>
  </section>
  ${tasks}
  <div id="tools" class="filters" hidden><div role="group" aria-label="${t('Filter tools','筛选工具')}">${Object.entries(categories).map(([id,caption])=>`<button data-show="${id}" aria-pressed="${id==='all'}">${caption}</button>`).join('')}</div><output aria-live="polite"></output></div>
  <section class="tools" aria-label="${t('Tools','工具')}">${tools.map(tile).join('\n')}</section>
  <section class="fieldwork" id="experiments">
    <div class="study-title"><h2>${t('Experiments','动手实测')}<span class="dot">.</span></h2>${allStudies}</div>
    <div>${studies.filter(s=>![calendar,mask,report].includes(s.article)).map(experimentLink).join('')}${yearNote}${maskNote}${fieldNote}</div>
  </section>
  <section id="guides" class="guides">
    <h2>${t('Worked examples','动手复现')}<span class="dot">.</span></h2>
    <ol>${guides.map(entry).join('\n')}</ol>
  </section>
  <aside><small>${t('More projects','更多项目')}</small><a href="${profile}/esp32-first-fault/blob/main/CASE.md">ESP32 First Fault &nbsp; · &nbsp; ${t('Read a Wi-Fi disconnect log','读懂一次 Wi-Fi 断开日志')} ${arrow}</a></aside>`
  const nextGuide=tool=>{
    if(tool.id==='inkveil')return maskNote
    if(tool.id==='repo-loom')return fieldNote
    if(tool.id==='frame-delta')return experimentLink(studies.find(s=>s.article===ferry))+fieldNote
    const study=studies.find(s=>s.source===tool.name)
    const other=tool.base || labs.find(g=>g.base===tool)
    const linked=other ? `<a class="related" href="${notesLink(other)}"><small>${t('Also in','更多案例')} · ${tool.name}</small><span>${other.title[i]}</span>${next}</a>` : ''
    const bridge=tool.id==='stream-tape' || tool.id==='prompt-race' ? studies.filter(s=>[minutes,citation].includes(s.article)).map(experimentLink).join('') : ''
    const topic=({'prompt-race':'score','stream-tape':'pause','token-receipt':'tokens'})[tool.id]
    const quizLink=topic?`<a class="related" href="${index(lang,aiQuiz)}#${topic}"><small>${t('Quick quiz','动手答题')} · ${tool.name}</small><span>${aiQuiz.title[i]}</span>${next}</a>`:''
    return quizLink+linked+(tool.note==='year-in-git'?yearNote:study && study.article!==calendar?experimentLink(study):'')+bridge
  }
  const chapters=tool=>{
    if(!tool.scenes)return ''
    const lines=tool.scenes.map(([time,en,cn])=>`<li><span data-at="${time}">0:${time<10?'0':''}${time}</span> ${e(t(en,cn))}</li>`).join('')
    return `<details class="transcript"><summary>${t('Read the steps or jump to a scene','逐步说明与分段跳转')}</summary><ol>${lines}</ol></details>`
  }
  const clip=tool=>{
    const file=link('video/'+(tool.clip||tool.id)+'.mp4')
    const length=tool.duration||12
    const poster=link(tool.clip?'share/'+coverFor(tool,lang)+'.png':'art/'+tool.id+'.webp')
    const portrait=tool===short||tool.portrait
    const track=portrait?tool.id:tool.clip
    const captionFile=['token-receipt','meeting-drift','bead-ledger','scroll-splice','turn-folio','agent-wrapped'].includes(tool.id)?tool.id:track
    const caption=captionFile?`<a href="${link('captions/'+captionFile+'.'+lang+'.vtt')}" download>${t('English subtitles','中文字幕')} ${save}</a>`:''
    const size=portrait?'width="1080" height="1920"':'width="1920" height="1080"'
    const name=tool===short?short.title[i]:tool.name+' '+t('demonstration','操作演示')
    const details=tool.music?t('seconds · Music and effects · No speech','秒 · 配乐和音效 · 无人声'):t('seconds · Sample data · No audio','秒 · 示例数据 · 静音')
    return `<div class="clip">
      <video ${size} preload="none" controls playsinline${tool.music?'':' muted'}${tool.scenes&&!track?' data-bilingual':''} data-end="${length}" poster="${poster}" src="${file}" aria-label="${e(name)}"></video>
      <div class="row"><span>${length} ${details}</span>
        <button type="button" class="copy-time" hidden><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M10 6l1.8-1.8a5.65 5.65 0 0 1 8 8L16 16a5.65 5.65 0 0 1-8 0M14 18l-1.8 1.8a5.65 5.65 0 0 1-8-8L8 8a5.65 5.65 0 0 1 8 0"/></svg><span>${t('Copy guide link','复制案例链接')}</span></button>
        ${caption}<a href="${file}" download>${t('Save video','下载视频')} ${save}</a>
      </div>
      <div class="link-result" role="status" aria-live="polite" aria-atomic="true"></div>
      <input class="link-field" type="text" readonly hidden aria-label="${t('Public guide link','公开案例链接')}">
      ${chapters(tool)}</div>`
  }
  const article=tool=>`<article class="note">
    <div class="crumb"><a href="${index(lang)}#guides">← ${t('Worked examples','动手复现')}</a><span>${tool.name}</span></div>
    <h1>${tool.title[i]}</h1>
    <p class="intro">${tool.intro[i]}</p>
    <div class="actions">${open(tool)}${actions(tool)}</div>
    ${clip(tool)}
    ${note(tool,lang)}
    ${nextGuide(tool)}<div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
    <p class="feedback">${t('Got a different result?','结果和示例不同？')} <a href="${source(tool)}/issues">${t('Report it to','反馈给')} ${tool.name}</a>${t('. Include the sample name, steps and what you saw. Use fictional data only.', '。请写明示例名、操作步骤、预期和实际结果，只附虚构数据。')}</p>
  </article>`
  const articleFor=id=>({lang,index,link,tool:tools.find(t=>t.id===id),next,save,open})
  function content(){
    if(current===aiQuiz)return quizPage({lang,index,link})
    if(current===directory)return readingRoom({lang,index,link,arrow,next,quiz})
    if(current===challenge){
      const materials='data/challenge/debugging-workshop-v1'
      const resources=`<h2>${t('Run a 12-minute workshop','带大家练 12 分钟')}</h2>
        <p>${t('Get the six experiments in this quiz, 12 slides, printable A4 cards and presenter notes in English and Chinese. Unzip the entire folder and open index.html.','包含这六道题对应的实测、12 页投屏讲解、A4 题卡和主持人讲稿，均有中英文版。完整解压后打开 zh/index.html。')}</p>
        <a href="${link(materials+'.zip')}" download>${save} ${t('Offline workshop','离线工作坊')} · ZIP · 6.24 MB</a>
        <a href="${link(materials+'-sha256.txt')}">SHA-256</a>`
      return practicePage({lang,index,link,arrow,next,resources})
    }
    if(current===ferry)return ferryPage(articleFor('frame-delta'))
    if(current===checks)return checksPage({...articleFor('prompt-race'),aiQuiz})
    if(current===citation)return citationPage(articleFor('stream-tape'))
    if(current===minutes)return minutesPage(articleFor('prompt-race'))
    if(current===math)return mathPage(articleFor('token-receipt'))
    if(current===chunk)return chunkPage(articleFor('stream-tape'))
    if(current===orders)return ordersPage(articleFor('rowshift'))
    if(current===drift)return driftPage(articleFor('subtitle-loom'))
    if(current===report)return study(articleFor('repo-loom'))
    if(current===calendar)return calendarPage({...articleFor('commit-vinyl'),film:clip(yearFilm)})
    if(current===mask)return experiment({...articleFor('inkveil'),film:clip(fieldFilm)})
    if(current===short)return screening({lang,index,film:clip(short),arrow,next})
    return current?article(current):start
  }
  return `<!doctype html>
<html lang="${t('en','zh-CN')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; media-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<title>${e(title)}</title>
<meta name="description" content="${e(summary)}">
<link rel="canonical" href="${href}">
<link rel="alternate" type="application/atom+xml" title="${e(feedTitle(lang))}" href="${home+feedPath(lang)}">
<link rel="alternate" hreflang="en" href="${home+pathFor('en',current)}">
<link rel="alternate" hreflang="zh-CN" href="${home+pathFor('zh',current)}">
<link rel="alternate" hreflang="x-default" href="${home+pathFor('en',current)}">
<meta property="og:type" content="${current&&current!==directory?'article':'website'}">
<meta property="og:locale" content="${t('en_US','zh_CN')}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(summary)}">
<meta property="og:url" content="${href}">
<meta property="og:image" content="${home}share/${cover}.png">
<meta property="og:image:alt" content="${e(coverAlt)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${link('icon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${link('site.css')}">${current===directory?`
<link rel="stylesheet" href="${link('experiments.css')}">`:''}
<script src="${link('site.js')}" defer></script>${moduleName?`
<link rel="stylesheet" href="${link(moduleName+'.css')}">${current===aiQuiz?`
<script src="${link('ai-quiz-poster.js')}" defer></script>`:''}
<script src="${link(moduleName+'.js')}" defer></script>`:''}
</head>
<body>
<a href="#main" class="skip">${t('Skip to content','跳到正文')}</a>
<header>
  <a class="brand" href="${index(lang)}"><img src="${link('icon.svg')}" alt="" width="36" height="36">technology1521</a>
  <nav aria-label="${t('Main','主导航')}">
    <a class="wide" href="${index(lang,directory)}"${current===directory?' aria-current="page"':''}>${t('Experiments','实测')}</a>
    <a class="wide" href="${index(lang)}#guides">${t('Guides','案例')}</a>
    <a class="translation" href="${index(alt,current)}" lang="${langName}" hreflang="${langName}">${t('中文','EN')}</a>
    <a href="${profile}">GitHub ${arrow}</a>
  </nav>
</header>
<main id="main">${content()}</main>
<footer><span>© technology1521</span><a href="${index(lang,directory)}">${t('Experiments','动手实测')}</a><a href="${link(feedPath(lang))}">${t('Subscribe via Atom','订阅实测 · Atom')}</a><a href="${profile}/technology1521.github.io">${t('Site source','站点源码')} ${arrow}</a></footer>
</body>
</html>
`
}
for (const lang of langs) {
  emit(feedPath(lang),feed(lang))
  for (const lab of labs) emit('captions/'+lab.clip+'.'+lang+'.vtt',subtitles(lab,lang))
  emit('captions/'+short.id+'.'+lang+'.vtt',filmTrack(lang))
  emit('captions/'+fieldFilm.id+'.'+lang+'.vtt',subtitles(fieldFilm,lang))
  emit('captions/'+yearFilm.id+'.'+lang+'.vtt',subtitles(yearFilm,lang))
  for (const tool of tools.filter(t=>['meeting-drift','bead-ledger','scroll-splice','turn-folio','agent-wrapped'].includes(t.id))) {
    emit('captions/'+tool.id+'.'+lang+'.vtt',subtitles(tool,lang))
  }
  emit('data/ai-quiz/three-numbers-'+lang+'.html',standalone(lang))
  for (const tool of [null,short,directory,challenge,aiQuiz,...studies.map(s=>s.article),...guides]) {
    const path=pathFor(lang,tool)
    pages.push(home+path)
    emit(path+'index.html',page(lang,tool))
  }
}
emit('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log(check?'Verified':'Built',pages.length,'pages and sitemap')
