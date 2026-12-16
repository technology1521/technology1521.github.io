import { readFileSync } from 'node:fs'
import { profile } from './catalogue.mjs'
import { escape as e } from './notes.mjs'

export const calendar={
  id:'git-year-count', note:'git-year-count', name:'technology1521',
  title:['Why did four Git commits become one, then zero?', 'Git 年度提交数怎么从 4 变成了 1，又变成了 0？'],
  intro:['Five fictional commits, one branch tip. Change the time zone and three commits move into December. Exclude the merge and January is empty.',
    '用同一组虚构提交，按作者日期算，2025 年有 4 条。换成 UTC，只剩 1 条。再排除合并提交，那一年就空了。'],
  coverAlt:['Three records show the number of commits in 2025 going from four to one and then zero.',
    '三张唱片对照 2025 年的提交数。按作者日期是 4，换成 UTC 是 1，再排除合并提交是 0。']
}
const dir='data/'+calendar.note+'/'
const read=name=>readFileSync(new URL(dir+name,import.meta.url),'utf8')
export const commits=JSON.parse(read('fixture.json'))
export const results=JSON.parse(read('result.json'))
const inputs={author:read('author.txt'),committer:read('committer.txt'),plain:read('no-merges.txt')}

export const yearFilm={
  id:'git-year', name:'Commit Vinyl', portrait:true, music:true, duration:36,
  scenes:[
    [0.0, "Why did four commits in 2025 turn into zero in the same Git history?", "2025 年的提交，怎么从 4 次变成了 0 次？"],
    [3.6, "Let’s run Git on five fictional commits.", "用这五条虚构记录，在 Git 里实际跑一遍。"],
    [7.2, "Use each author’s local date. B, C, D and E all fall in 2025.", "先按作者当地日期算，B、C、D、E 都在 2025 年。"],
    [10.8, "B was written at 00:01 on Jan 1, UTC+8. Subtract eight hours to get UTC.", "东八区元旦零点零一分，换成 UTC，要往回拨八小时。"],
    [14.4, "In UTC it was still 16:01 on December 31 of the previous year.", "按 UTC 算，还是上一年 12 月 31 日下午四点零一分。"],
    [18.0, "B, C and D move back to 2024. Only E remains in 2025.", "B、C、D 都算到 2024 年了。2025 年只剩 E。"],
    [21.6, "E joins two branches. Add --no-merges to skip merge commits.", "E 合并了两条分支。加上 --no-merges，排除合并。"],
    [25.2, "Count again in UTC without E. Now 2025 has zero commits.", "排除 E 再数一遍，2025 年就剩 0 次了。"],
    [28.8, "All five commits are still there. Only the time zone and filter changed.", "五条提交一条没丢。变的是时区和筛选条件。"],
    [32.4, "Scan for the sample data and commands to try it yourself.", "想试试？扫码就能拿到样例和复现命令。"]
  ]
}

export function calendarPage({lang,index,tool,link,open,next,save,film}) {
  const i=Number(lang==='zh')
  const t=(a,b)=>i?b:a
  const file=(f,label)=>`<a href="${link(dir+f)}">${label}</a>`
  const caption=t('Copy','复制')
  const codeBlock=(name,code)=>`<figure><figcaption>${name}<button data-copy hidden>${caption}</button></figcaption><pre><code>${e(code.trim())}</code></pre></figure>`
  const sample=commits.map(c=>{
    const stamp=c.author.replace('T',' ').replace(':00+', ' +').replace(' +00:00',' UTC')
    return `<div class="year-commit" data-id="${c.id}" data-author="${c.author}" data-committer="${c.committer}" data-parents="${c.parents.length}">
      <b>${c.id}</b><span>${stamp}</span><strong>${c.author.slice(0,4)}</strong>
    </div>`
  }).join('')
  const names={
    author:t('Author date','作者日期'),utc:t('Author · UTC','作者 · UTC'),utcNoMerges:t('Author · UTC, no merges','作者 · UTC，排除合并'),
    authorNoMerges:t('Author date, no merges','作者日期，排除合并'),committerUtc:t('Committer · UTC','提交者 · UTC')
  }
  const describe=ids=>ids.length?ids.length+' · '+ids.split('').join(' '):'0'
  const counts=results.rows.map(row=>`<tr><th scope="row">${names[row.key]}</th><td>${describe(row.y24)}</td><td>${describe(row.y25)}</td></tr>`).join('')
  return `<article class="note calendar">
    <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Commit Vinyl · v1.3.0</span></div>
    <h1>${calendar.title[i]}</h1>
    <p class="intro">${calendar.intro[i]}</p>
    <section class="year-deck" aria-label="${t('Count the commits','统计提交')}" hidden>
      <fieldset>
        <legend>${t('Which time should count?','用哪个时间统计？')}</legend>
        <div class="year-options">
          <label><input type="checkbox" id="year-utc">${t('Group by UTC','按 UTC 分组')}</label>
          <label><input type="checkbox" id="year-merge">${t('Exclude merges','排除合并')}</label>
          <label><input type="checkbox" id="year-field">${t('Use committer time','改用提交者时间')}</label>
        </div>
      </fieldset>
      <div class="year-main">
        <div class="record-panel">
          <div class="record"><div><span>2025</span><b class="year-total">4</b></div></div>
          <output id="year-output" for="year-utc year-merge year-field" aria-live="polite"></output>
        </div>
        <div class="year-matrix">
          <div class="year-caption"><span>Git</span><span id="year-column">${t('Author','作者')}</span><span>${t('Year','年份')}</span></div>
          ${sample}
        </div>
      </div>
      <div class="year-footer"><button data-preset="0" type="button">${t('Reset','重置')}</button>
        <button data-preset="1" type="button">${t('Try UTC','切换 UTC')}</button>
        <button data-preset="2" type="button">${t('UTC without merges','UTC 并排除合并')}</button></div>
      <p class="current-command"><code>git log --format=%aI</code></p>
    </section>
    <noscript><img class="year-poster" width="1200" height="630" src="${link('share/'+calendar.id+'-'+lang+'.png')}" alt="${calendar.coverAlt[i]}"></noscript>
    <h2>${t('Follow commit B across midnight','跟着 B 跨过零点')}</h2>
    <p>${t('B was written at 00:01 on January 1, 2025 at +08:00. Subtract eight hours and you get 16:01 on December 31, 2024 UTC. C and D move with it. A was already in December. Only E, the merge of C and D, stays in January.',
      'B 的作者时间是东八区 2025 年 1 月 1 日 00:01。减去 8 小时，换成 UTC 就是 2024 年 12 月 31 日 16:01。C 和 D 也一起回到了 12 月。A 原本就在 12 月，留在 1 月的只有合并 C、D 的那条记录 E。')}</p>
    <p>${t('What if you keep UTC but change the field? C was authored at 16:02 UTC on December 31 and committed at 00:01:30 UTC on January 1. Using <code>%cI</code> instead of <code>%aI</code> puts C back into 2025, even with merges excluded.',
      '保留 UTC，再换一个时间字段。C 的作者时间是 12 月 31 日 16:02 UTC，提交者时间却是 1 月 1 日 00:01:30 UTC。把 <code>%aI</code> 换成 <code>%cI</code>，C 又回到了 2025 年，即使排除合并也算一次。')}</p>
    <table class="year-table">
      <thead><tr><th scope="col">${t('Measured with Git','Git 实测')}</th><th scope="col">2024</th><th scope="col">2025</th></tr></thead>
      <tbody>${counts}</tbody>
    </table>
    <p>${t('Each letter names one commit. The Git commands choose the timestamps and filter out merges when requested. The display groups those timestamps into years. A line like <code>2025-01-01</code> has lost its time and offset. All four January dates stay in 2025 if you paste dates alone.',
      '每个字母代表一次提交。Git 命令负责选取时间字段和筛掉合并记录，页面再按年份分组。只留下 <code>2025-01-01</code> 这样的日期，时间和时区就丢了。把日期单独贴进去，切到 UTC 后仍有 4 条归在 2025 年。')}</p>
    <h2 id="film">${t('Watch the clock go back eight hours','36 秒看懂这八小时')}</h2>
    <div class="edge-film">
      ${film}
      <div class="edge-copy">
        <p>${t('Watch the same five commits move between years. The animation has Chinese labels and English subtitles.','短片里每一个圆点都是上表里的一条提交。试着先猜一猜，最后留在右边的是哪一个？')}</p>
        <p><a href="#t=9.6">0:09.6</a> ${t('Start with the four January dates. Look for the orange dot, E.','先看一月的四条记录，记住橙色的 E。')}</p>
        <p><a href="#t=12.6">0:12.6</a> ${t('Follow B as the hour hand moves from January back into December.','跟着 B 看时针往回走，从一月退回十二月。')}</p>
        <p><a href="#t=20.6">0:20.6</a> ${t('Switch to UTC. B, C and D cross the line together.','切到 UTC，B、C、D 一起到了左边。')}</p>
        <p><a href="#t=27.8">0:27.8</a> ${t('Skip the merge. E disappears from the count. The repository still holds all five commits.','排除合并，右边的 E 也不计入统计。仓库里的五条记录都还在。')}</p>
      </div>
    </div>
    <h2>${t('Try these five timestamps','复制这五行，自己试一次')}</h2>
    ${codeBlock(t('Author time · git log --format=%aI','作者时间 · git log --format=%aI'),inputs.author)}
    <p>${t('Paste the five lines into Commit Vinyl, select 2025 and turn on <strong>Group by UTC</strong>. Now try the four lines without the merge. In v1.3.0 a year with zero records disappears from the menu.',
      '把五行时间贴进 Commit Vinyl，选 2025，勾选「按 UTC 分组」。接着换成下方排除合并的四行，保留 UTC 选项。v1.3.0 会从菜单中移除没有记录的年份，这时只剩 2024。')}</p>
    <div class="actions">${open(tool)}${file('author.txt','author.txt')}${file('no-merges.txt','no-merges.txt')}${file('committer.txt','committer.txt')}</div>
    <details class="key"><summary>${t('Try the other two inputs','换一组输入')}</summary>
      ${codeBlock('git log --no-merges --format=%aI',inputs.plain)}
      ${codeBlock('git log --format=%cI',inputs.committer)}
    </details>
    <h2>${t('Rebuild the five commits','在本地重建五次提交')}</h2>
    <p>${t('Extract the lab and run <code>node replay.cjs</code> with Node.js 22 or newer and Git. The script creates a new bare repository under <code>work/</code> and checks the five rows above. Every run uses the same fictional names, times and empty tree. The tip starts with <code>159884688b</code>.',
      '解压实验包，在目录里用 Node.js 22 或更新版本和 Git 运行 <code>node replay.cjs</code>。脚本在 <code>work/</code> 下新建独立的裸仓库并核对上表的五行。每次都使用同样的虚构身份、时间和空文件树，最后一条提交的哈希以 <code>159884688b</code> 开头。')}</p>
    <div class="actions">
      <a class="open" href="${link(dir+'git-new-year.zip')}" download>${t('Download lab · 91 KiB','下载实验包 · 91 KiB')} ${save}</a>
      ${file('fixture.json',t('Input data','原始数据'))}${file('result.json',t('Results','统计结果'))}
      <a href="${profile}/commit-vinyl/tree/564466c0e8d9e29fefef920a76bde1ea049694d6">Commit Vinyl v1.3.0</a>
    </div>
    <a class="related" href="${index(lang,tool)}"><small>Commit Vinyl</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
