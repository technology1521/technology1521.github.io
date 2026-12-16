import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { escape as e } from './notes.mjs'

export const citation = {
  id:'missing-citation', note:'missing-citation', name:'Stream Tape + Prompt Race',
  title:['The missing [1]','消失的 [1]'],
  intro:['A stream sends “See”, “[1]” and a full stop. The transcript reads “See.” Did the writer forget the footnote, or did the reader drop it?',
    '发送端依次发来 See、[1] 和句号，导出的文字却只有 See.。引用是发送时就缺了，还是读取时丢的？'],
  coverAlt:['The same data field with [1] becomes See[1]. as plain text and See. with an array warning in automatic mode.',
    '同一个 [1] 在纯文本模式下保留下来，在自动解析时被读成数组，工具提示需要核对。']
}

const dir = 'data/missing-citation/'
const read = file => readFileSync(new URL(dir + file, import.meta.url))
const rows = JSON.parse(read('outcomes.json'))
const size = read('missing-citation.zip').byteLength
const hash = createHash('sha256').update(read('missing-citation.zip')).digest('hex')
if (read('SHA256SUMS.txt').toString().trim() !== hash + '  missing-citation.zip') throw Error('Check the citation kit')

const sources = ['citation', 'delta', 'omitted']
const modes = ['auto', 'plain']

export function citationPage({lang,index,link,tool,next,save}) {
  const zh=lang==='zh'
  const t=(en,cn)=>zh?cn:en
  const kind={citation:t('Separate [1]','单独发 [1]'),delta:t('JSON fields','放进 JSON'),omitted:t('No [1] sent','没有发 [1]')}
  const label={auto:t('Automatic','自动解析'),plain:t('Plain text','纯文本')}
  const verdict={review:t('Check event 2','核对事件 2'),passed:t('Exact match','整句相同'),regression:t('Changed','整句不同')}
  const why={
    'citation-auto':t('An array is valid JSON. Stream Tape flags line 3 and skips the array. Scoring pauses until you choose how to read it.',
      '第 3 行的 [1] 是合法的 JSON 数组。Stream Tape 跳过数组并提示核对。此时先暂停评分。'),
    'citation-plain':t('This sender uses plain text. The brackets and number survive. All seven characters match.',
      '发送方用纯文本传递脚注。保留方括号和数字后，七个字符全部吻合。'),
    'delta-auto':t('The field names tell the parser which strings to join. The footnote stays in the sentence.',
      '字段名明确了要拼接的文字，引用编号也会保留。'),
    'delta-plain':t('The JSON wrappers became part of the reply. Switch to automatic mode to read the fields.',
      '整段 JSON 都进了回答。切回自动解析，才能只读取字段里的文字。'),
    'omitted-auto':t('The full stop follows “See” directly. There was no footnote in this recording.',
      'See 后面直接就是句号。原始记录里没有脚注。'),
    'omitted-plain':t('There were only three events. Changing the reader cannot restore text the sender left out.',
      '记录里只有三个事件。发送方漏掉的内容，换一种读取方式也补不回来。')
  }
  function choose(name,items,labels,title) {
    return `<fieldset><legend>${title}</legend><div class="cite-choices">${items.map((id,i)=>
      `<label><input type="radio" name="${name}" value="${id}"${i?'':' checked'}><span>${labels[id]}</span></label>`).join('')}</div></fieldset>`
  }
  function panel(row,i){
    const key=row.source+'-'+row.mode
    const parts=row.input.trimEnd().split('\n\n')
    return `<div class="cite-case" data-pair="${key}"${i?' hidden':''}>
      <div class="cite-flow">
        <div class="cite-wire"><strong>${row.events} ${t('events','个事件')}</strong>
          <ol>${parts.map((part,j)=>`<li${j===1 && row.source!=='omitted'?' class="cite-focus"':''}><code>${e(part)}</code></li>`).join('')}</ol>
        </div>
        <div class="cite-text"><strong>${t('Transcript','还原文字')}</strong>
          <code class="cite-answer${row.text.length>10?' cite-long':''}">${e(row.text).replace('[1]','<mark>[1]</mark>')}</code>
          <strong class="cite-state ${row.state}">${verdict[row.state]}</strong>
        </div>
      </div>
      <p class="cite-why">${why[key]}</p>
    </div>`
  }
  return `<article class="note cite-note">
  <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Stream Tape + Prompt Race</span></div>
  <h1>${citation.title[Number(zh)]}</h1>
  <p class="intro">${citation.intro[Number(zh)]}</p>
  <section class="cite-lab" aria-label="${t('Read a saved SSE response','读取一份 SSE 记录')}">
    <div class="cite-controls" hidden>
      ${choose('sender',sources,kind,t('1. How was it sent?','1. 发送方式'))}
      ${choose('reader',modes,label,t('2. How should we read it?','2. 读取方式'))}
    </div>
    <div class="cite-ref">${t('Expected reply','期望回答')} <code>See[1].</code></div>
    <div aria-live="polite" aria-atomic="true">${rows.map(panel).join('')}</div>
  </section>
  <p>${t('Start with <b>Separate [1]</b> and switch to <b>Plain text</b>. Now try <b>JSON fields</b> with the same reader. The brackets are still there, but so are the field names.',
    '选「单独发 [1]」，切到「纯文本」。再保持这个选项，把发送方式改成「放进 JSON」。这次方括号还在，字段名也一起出现了。')}</p>
  <h2>${t('Two identical transcripts, two different causes','同样是 See.，原因有两种')}</h2>
  <p>${t('In the first capture the parser warns about a skipped array. Treating that partial transcript as a complete answer would blame the writer for a reading error. In the third capture the sender omitted the marker entirely. Only the third one is evidence of a missing citation.',
    '第一份记录里，解析器提示跳过了一个数组。拿这段不完整的文字直接评分，会把读取时丢失的内容算到回答者头上。第三份记录从发送时就缺少引用，才有依据判定漏写。')}</p>
  <div class="scroll"><table class="cite-matrix">
    <caption>${t('Six recorded outcomes against the same exact-match rule','同一条整句匹配规则下的六种实测结果')}</caption>
    <thead><tr><th scope="col">${t('Sender','发送方式')}</th><th scope="col">${label.auto}</th><th scope="col">${label.plain}</th></tr></thead>
    <tbody>${sources.map(id=>`<tr><th scope="row">${kind[id]}</th>${modes.map(mode=>`<td>${verdict[rows.find(r=>r.source===id&&r.mode===mode).state]}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>
  <p>${t('These are three fictional SSE recordings. Stream Tape 1.4.0 reads the messages. Prompt Race 1.4.0 checks the complete text against <code>See[1].</code> when there is one finished reply without warnings. This tests the spelling of a reference. It says nothing about the source behind it.',
    '三份 SSE 都是虚构记录。Stream Tape 1.4.0 还原文字。只有收到一段完整回答且没有解析异常时，实验才交给 Prompt Race 1.4.0 和 <code>See[1].</code> 整句比较。这个检查只能确认引用标记写对了，无法判断来源是否可信。')}</p>
  <h2>${t('Run the same six comparisons','在本机跑一遍')}</h2>
  <div class="actions"><a class="open" href="${link(dir+'missing-citation.zip')}" download>${t('Download lab','下载实验包')} · ${Math.ceil(size/1024)} KiB ${save}</a>
    <a href="${link(dir+'SHA256SUMS.txt')}">SHA-256</a><a href="${link(dir+'outcomes.json')}">${t('All results','实测记录')}</a></div>
  <p>${t('Extract the ZIP, open the folder containing <code>replay.mjs</code> and use Node.js 22 or newer. Both tools’ functions and the three captures are included. The last two commands create new folders.',
    '完整解压后，进入 <code>replay.mjs</code> 所在文件夹，用 Node.js 22 或更高版本逐条运行。包里已有两个工具的相关代码和三份记录。后两条命令分别创建一个新文件夹。')}</p>
  <figure><figcaption><b>Node.js · ${t('Offline','离线运行')}</b><button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>node replay.mjs
node replay.mjs --save citation plain kept
node replay.mjs --save omitted auto missing</code></pre></figure>
  <p>${t('Open <a href="https://technology1521.github.io/prompt-race/">Prompt Race</a> and choose <b>Compare JSONL</b>. In each folder, use <code>before.jsonl</code> for A, <code>after.jsonl</code> for B and <code>case.json</code> for optional checks. The first pair passes. The second shows exactly which characters are missing.',
    '打开 <a href="https://technology1521.github.io/prompt-race/?lang=zh">Prompt Race</a>，选择「对比 JSONL」。在同一文件夹里，把 <code>before.jsonl</code> 放入 A，<code>after.jsonl</code> 放入 B，在可选规则里加入 <code>case.json</code>。「kept」通过检查，「missing」显示具体缺失的字符。')}</p>
  <a class="related" href="${index(lang,tool)}"><small>Stream Tape</small><span>${t('Read the time between events','看懂流式回答的时间间隔')}</span>${next}</a>
  <div class="end"><a href="https://github.com/technology1521/stream-tape">Stream Tape ${next}</a><a href="https://github.com/technology1521/prompt-race">Prompt Race ${next}</a></div>
</article>`
}
