import { home } from './catalogue.mjs'
import { escape as e } from './notes.mjs'
import { report } from './report.mjs'
import { calendar } from './calendar.mjs'
import { mask } from './mask.mjs'
import { chunk } from './chunk.mjs'
import { orders } from './orders.mjs'
import { drift } from './drift.mjs'
import { ferry } from './ferry.mjs'
import { checks } from './checks.mjs'
import { citation } from './citation.mjs'
import { minutes } from './minutes.mjs'
import { math } from './token-math.mjs'

export const directory={
  id:'experiments',route:'experiments/',name:'technology1521',
  title:['Experiments','动手实测'],
  intro:['Change one thing, compare the results and take the files home. Each experiment comes with sample data and a way to check the result yourself.',
    '动手改一个条件，看看结果怎么变。每篇都有样本和复现步骤，下载后就能自己验证。'],
  coverAlt:['Three experiments with a Git record, a redacted PNG and a ZIP archive.',
    '用一张 Git 唱片、一块截图遮挡和一份 ZIP 文件做三次实验。']
}

// Fixed publication dates keep a rebuild from resurfacing old entries.
export const studies=[
  {article:math,source:'Token Receipt',published:'2026-12-17T06:24:00+08:00',topic:['Token usage','用量核算'],
    summary:['A spreadsheet counts 60% too many tokens. Fix the sum, then see why only five of seven records have enough data to estimate a cost.',
      '表格把用量多算了 60%。改好合计，再看看为什么七条记录里只有五条能直接估价。']},
  {article:minutes,source:'Prompt Race + Stream Tape',published:'2026-12-17T05:27:00+08:00',topic:['JSON types','JSON 类型'],
    summary:['A queue display needs to add a minute for pickup. Switch between 8 and "8", try adding zero and find the two quotes in a real test report.',
      '排队还要等八分钟。把数字换成字符串，试试多留一分钟和零分钟，再去评测报告里找出那两个引号。']},
  {article:citation,source:'Stream Tape + Prompt Race',published:'2026-12-17T04:56:00+08:00',topic:['SSE parsing','SSE 解析'],
    summary:['A reply lost its footnote. Compare three recordings with two readers to find out where the marker disappeared.',
      '导出回答后，引用编号消失了。用两种方式读三份记录，看看脚注是在哪一步丢的。']},
  {article:checks,source:'Prompt Race',published:'2026-12-17T04:27:00+08:00',topic:['LLM evaluation','AI 评测'],
    summary:['Does “130 days” contain “30 days”? Try all 366 return periods and see which wrong answers get a perfect score.',
      '客服把 30 天写成 130 天，检查怎么还通过了？试试 366 种退货期限，看看有哪些错误被放过了。']},
  {article:ferry,source:'Frame Delta',published:'2026-12-17T04:04:00+08:00',topic:['Spot the changes','找不同'],
    summary:['Switch between two ferry tickets. Four things changed. The smallest edit affects 246 pixels and could leave you waiting in the wrong place.',
      '在两张船票间切换，点出四处变化。最小的一处只改了 246 个像素，漏看它可能让你白等一场。']},
  {article:chunk,source:'Stream Tape',published:'2026-12-17T03:08:00+08:00',topic:['Streaming text','流式文本'],
    summary:['Split a ferry announcement into two reads. One cut changes a character. Another adds an event. Try all 82 places to split.',
    '一份 83 字节的夜航通知，切在汉字中间会乱码，切在换行中间可能多出一条消息。试试全部 82 个切点。']},
  {article:orders,source:'Rowshift',published:'2026-12-17T03:08:00+08:00',topic:['Spreadsheets','表格对账'],
    summary:['Compare eight order lines twice. A second column reveals two edits, a new line and a deletion. The total stays the same.',
    '两份打包单各有 8 条明细。只看订单号，工具报告 0 条变更。加上明细号，找出漏掉的 4 处变化。']},
  {article:drift,source:'Subtitle Loom',published:'2026-12-17T03:08:00+08:00',topic:['Subtitles','字幕校时'],
    summary:['Seven pairs of subtitles matched. One line was still late. Shorten the line to see why its duration matters.',
    '七句全部配对，片中仍有一句晚了 714 毫秒。把这句缩短一半，再看两条字幕能不能对上。']},
  {article:calendar,source:'Commit Vinyl',published:'2026-12-17T02:49:00+08:00',updated:'2026-12-17T03:02:11+08:00',
    topic:['Git history','Git 记录'],summary:['Turn on UTC, then skip the merge. Five records stay in the repository. How many land in 2025?',
    '同一批记录，按作者日期统计有 4 条，改按 UTC 只剩 1 条。试着找出哪一条让它最后变成了 0。'],film:[12.6,'Watch the clock rewind','看时针回拨']},
  {article:mask,source:'Inkveil',published:'2026-12-17T02:33:13+08:00',topic:['Screenshots','截图'],
    summary:['Move a black rectangle one pixel at a time. Where does the first stroke of a hidden digit appear?',
    '两张图的黑框内都是纯黑。每次挪一像素，看看数字的第一笔在哪里露出来。'],film:[9.25,'See the misplaced mask','看偏移的黑框']},
  {article:report,source:'Repo Loom',published:'2026-12-17T02:15:01+08:00',topic:['File sizes','文件体积'],
    summary:['Across three source ZIPs there are 78 files. In one of them, just four PNGs account for 84.6% of the download.',
    '对照三个源码包里的 78 个文件。Frame Delta 的压缩包中，四张 PNG 就占了 84.6%。']}
]

export const coverFor=(item,lang)=>[directory,calendar,chunk,orders,drift,ferry,checks,citation,minutes,math].includes(item)
  ?item.id+'-'+lang:['meeting-drift','bead-ledger','scroll-splice','turn-folio','agent-wrapped'].includes(item?.id)&&lang==='zh'?item.id+'-zh':item?.clip?item.clip+(lang==='zh'?'':'-en'):item?.id||'collection'
export const feedPath=lang=>(lang==='zh'?'zh/':'')+'feed.xml'
export const feedTitle=lang=>'technology1521 · '+directory.title[Number(lang==='zh')]

export function feed(lang){
  const i=Number(lang==='zh')
  const locale=i?'zh-CN':'en'
  const base=home+(i?'zh/':'')
  const newest=studies.map(s=>s.updated||s.published).sort((a,b)=>Date.parse(b)-Date.parse(a))[0]
  const entries=studies.map(({article,topic,source,published,updated,summary})=>{
    const url=base+'notes/'+article.note+'/'
    return `  <entry>
    <id>${url}</id>
    <title>${e(article.title[i])}</title>
    <link rel="alternate" type="text/html" href="${url}"/>
    <published>${published}</published>
    <updated>${updated||published}</updated>
    <category term="${e(topic[i])}"/>
    <category term="${e(source)}"/>
    <summary>${e(summary[i])}</summary>
  </entry>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${locale}">
  <id>${base}experiments/</id>
  <title>${e(feedTitle(lang))}</title>
  <subtitle>${e(directory.intro[i])}</subtitle>
  <updated>${newest}</updated>
  <author><name>technology1521</name><uri>${home}</uri></author>
  <icon>${home}icon.svg</icon>
  <link rel="self" type="application/atom+xml" href="${home+feedPath(lang)}"/>
  <link rel="alternate" type="text/html" href="${base}experiments/"/>
${entries.join('\n')}
</feed>
`
}

export function readingRoom({lang,index,link,arrow,next,quiz}){
  const i=Number(lang==='zh')
  const t=(en,zh)=>i?zh:en
  const atom=home+'<wbr>'+feedPath(lang)
  const ed=studies.map(({article,source,topic,summary,film},n)=>{
    const dest=index(lang,article)
    const cover=link('share/'+coverFor(article,lang)+'.png')
    return `<article class="journal-row">
      <a class="journal-image" href="${dest}" aria-label="${e(article.title[i])}"><img ${n?'loading="lazy" ':''}width="1200" height="630" alt="${e(article.coverAlt[i])}" src="${cover}"></a>
      <div>
        <div class="journal-line"><small>№ ${String(studies.length-n).padStart(2,'0')} / ${e(topic[i])}</small><span>${e(source)}</span></div>
        <h2><a href="${dest}">${e(article.title[i])}</a></h2>
        <p>${e(summary[i])}</p>
        <div class="journal-links"><a href="${dest}">${t('Try the experiment','动手试试')} ${next}</a>${film?`<a href="${dest}#t=${film[0]}">${film[i+1]} ${arrow}</a>`:''}</div>
      </div>
    </article>`
  }).join('\n')
  return `<div class="journal">
    <div class="journal-head">
      <div>
        <a class="return" href="${index(lang)}">← ${t('Offline tools','离线工具箱')}</a>
        <h1>${directory.title[i]}<span class="dot">.</span></h1>
        <p>${directory.intro[i]}</p>
        ${quiz}
      </div>
      <div class="journal-sub">
        <a href="${link(feedPath(lang))}"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="5" cy="19" r="2" fill="currentColor"/><path d="M3 11a10 10 0 0 1 10 10M3 4a17 17 0 0 1 17 17" stroke="currentColor" stroke-width="3" fill="none"/></svg>${t('Subscribe in English','订阅中文实测')}</a>
        <p>${t('Add this address to your feed reader.','把这个地址加到订阅阅读器里。')}</p>
        <figure><figcaption><span>Atom</span><button data-copy hidden>${t('Copy feed URL','复制订阅地址')}</button></figcaption><pre><code>${atom}</code></pre></figure>
      </div>
    </div>
    ${ed}
    <a class="journal-end" href="${index(lang)}#guides">${t('Browse the walkthroughs','查看全部操作案例')} ${next}</a>
  </div>`
}
