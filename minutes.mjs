import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { escape as e } from './notes.mjs'
import { citation } from './citation.mjs'

export const minutes = {
  id:'eight-minutes', note:'eight-minutes', name:'Prompt Race + Stream Tape',
  title:['Eight minutes plus one makes 81?', '八分钟加一分钟，怎么变成了 81？'],
  intro:['The queue estimate says eight minutes. The counter adds one minute for pickup. A pair of quotes turns a nine-minute wait into an 81-minute scare.',
    '取餐还要等八分钟。叫号屏给打包多留一分钟，却显示还要等 81 分钟。问题藏在接口返回的两个引号里。'],
  coverAlt:['Two queue tickets show the result of adding one to the number 8 and to the string "8".',
    '两张取餐小票对比数字 8 和字符串 "8" 加一后的结果。']
}

const dir='data/eight-minutes/'
const read=file=>readFileSync(new URL(dir+file,import.meta.url))
const kit=read('stream-replay-lab.zip')
const hash=createHash('sha256').update(kit).digest('hex')
if(read('SHA256SUMS.txt').toString().trim()!==hash+'  stream-replay-lab.zip')throw Error('Check the replay kit')
const record=read('regression.html').toString().match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)
const data=JSON.parse(record[1])
const indexOfCase=data.suite.cases.findIndex(item=>item.id==='queue-status')
const [first,second]=data.runs.map(run=>JSON.parse(run.rows[indexOfCase].output))
if(first.minutes!==8 || second.minutes!=='8' || first.reply!==second.reply)throw Error('Check the queue example')

export function minutesPage({lang,index,link,next,save}){
  const zh=lang==='zh'
  const t=(en,cn)=>zh?cn:en
  const report=name=>link(dir+name+'.html')+'?lang='+lang
  const choices=[second,first].map(({minutes},i)=>
    `<label><input type="radio" name="minutes" value="${e(JSON.stringify(minutes))}"${i?'':' checked'}><span><code>${e(JSON.stringify(minutes))}</code> ${i?t('Number','数字'):t('String','字符串')}</span></label>`).join('')
  const line=(m)=>`<tr><th scope="row"><code>${e(JSON.stringify(m))}</code></th><td><code>${e(JSON.stringify(m+1))}</code></td><td>${m===8?t('Pass','通过'):t('Fail','未通过')}</td></tr>`
  return `<article class="note queue-note">
  <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Prompt Race + Stream Tape</span></div>
  <h1>${minutes.title[Number(zh)]}</h1>
  <p class="intro">${minutes.intro[Number(zh)]}</p>
  <section class="queue" aria-label="${t('Try a queue display','模拟排队叫号屏')}">
    <div class="queue-meter" aria-live="polite" aria-atomic="true">
      <div class="queue-kicker"><span>${t('ESTIMATED WAIT','预计等候')}</span><span>№ 02</span></div>
      <div class="queue-time"><b id="wait">81</b><span>${t('MIN','分钟')}</span></div>
      <div class="queue-math"><code id="formula">"8" + 1 = "81"</code><span id="kind">string</span></div>
    </div>
    <div class="queue-inputs" hidden>
      <fieldset><legend>${t('Value of','接口字段')} <code>/minutes</code></legend>${choices}</fieldset>
      <label class="queue-label" for="padding">${t('Extra minutes','另加时间（分钟）')}<b id="extra" aria-hidden="true">+1</b></label>
      <input type="range" id="padding" min="0" max="15" value="1" step="1">
    </div>
  </section>
  <p>${t('Try <b>Number</b> with one extra minute. The display drops to 9. Set the extra time to zero and switch back to <b>String</b>. Even a zero can turn an eight-minute wait into 80.',
    '保留加一分钟，选「数字」，叫号屏就会显示 9 分钟。把另加时间调到 0，再选「字符串」。哪怕一分钟也没加，屏幕也会跳到 80。')}</p>
  <h2>${t('The sentence stayed the same','两份回答说的是同一句话')}</h2>
  <p>${t('Both recordings contain <q lang="en">'+e(first.reply)+'</q> The display reads <code>minutes</code> and runs <code>minutes + 1</code> in JavaScript. With a number it adds. With a string it appends the digit 1.',
    '两份记录里都有 <q lang="en">'+e(first.reply)+'</q>。叫号屏取出 <code>minutes</code>，在 JavaScript 里执行 <code>minutes + 1</code>。数字会参与加法，字符串会在末尾拼上字符 1。')}</p>
  <div class="scroll"><table class="queue-table"><caption>${t('The same one-minute buffer in both cases','两种输入都多留一分钟')}</caption>
    <thead><tr><th scope="col">/minutes</th><th scope="col">${t('Result','运算结果')}</th><th scope="col">${t('Exactly 8?','等于数字 8？')}</th></tr></thead>
    <tbody>${line(first.minutes)}${line(second.minutes)}</tbody>
  </table></div>
  <p>${t('The last column checks the original field. This example requires the number 8. In a real queue the estimate can change. Check that it is a nonnegative integer before doing the math.',
    '最后一列检查原始字段。这道题要求返回数字 8。实际排队时间会变，可以在计算前检查字段是不是非负整数。')}</p>
  <figure><figcaption><b>JavaScript</b><button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>function pickupTime({ minutes }) {
  if (!Number.isSafeInteger(minutes) || minutes &lt; 0 ||
      minutes === Number.MAX_SAFE_INTEGER) {
    throw new RangeError("Invalid wait time")
  }
  return minutes + 1
}</code></pre></figure>
  <h2>${t('Find the two quotes','去报告里找出两个引号')}</h2>
  <p>${t('Stream Tape 1.5.0 reconstructed six synthetic replies in three pairs. Prompt Race 1.5.0 tested each pair. Open the first report at <b>02 · queue-status</b> and search for <code>/minutes</code>. On a small screen, tap the match to see its checks. Only this case changed from pass to fail.',
    'Stream Tape 1.5.0 还原了三组共六份合成回答，Prompt Race 1.5.0 逐组检查。第一份报告会选中 <b>02 · queue-status</b>。搜索 <code>/minutes</code>，就能看到唯一一条从通过变成失败的用例。窄屏上点这条用例即可查看检查项。')}</p>
  <div class="actions queue-reports">
    <a class="open" href="${report('regression')}">${t('See the drop','看退步')} · 3/3 → 2/3 ${next}</a>
    <a href="${report('fixed')}">${t('Reverse the pair','反过来对比')} · 2/3 → 3/3 ${next}</a>
  </div>
  <p>${t('The second report swaps the same inputs. Pick case 02 there. The numeric answer now comes last, so all three checks pass. No second model run was needed.',
    '第二份报告把同一批输入的顺序调换了。点第 02 题，数字版现在排在后面，三道题都通过。整个过程使用已有记录，无需重新请求模型。')}</p>
  <div class="actions">
    <a class="open" href="${link(dir+'stream-replay-lab.zip')}" download>${t('Offline lab','下载离线练习包')} · ${Math.ceil(kit.length/1024)} KiB ${save}</a>
    <a href="${link(dir+'SHA256SUMS.txt')}">SHA-256</a>
  </div>
  <p>${t('Extract the ZIP and open <code>reports/regression.html</code> in any modern browser. To rebuild both reports, use Node.js 22 or later and follow the five commands in <code>README.md</code>. The last command exits with 1 because it caught the regression.',
    '解压后用浏览器打开 <code>reports/regression.html</code> 就能离线看报告。想自己跑一次，可用 Node.js 22 或以上版本，按 <code>README.md</code> 执行五条命令。最后一条会以状态码 1 退出，表示成功检出了退步。')}</p>
  <p>${t('Before scoring, check that each recording contains just one reply. <a href="https://technology1521.github.io/stream-tape/#sample=split&amp;event=2&amp;lang=en">See how two answers can become AB</a>.',
    '评分之前，先确认每份记录里只有一个回答。<a href="https://technology1521.github.io/stream-tape/#sample=split&amp;event=2&amp;lang=zh">看看两个回答是怎么拼成 AB 的</a>。')}</p>
  <a class="related" href="${index(lang,citation)}"><small>${t('Next experiment','下一篇实测')}</small><span>${citation.title[Number(zh)]}</span>${next}</a>
  <div class="end"><a href="https://github.com/technology1521/prompt-race">Prompt Race ${next}</a><a href="https://github.com/technology1521/stream-tape">Stream Tape ${next}</a></div>
</article>`
}
