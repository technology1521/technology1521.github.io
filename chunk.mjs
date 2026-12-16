import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

export const chunk={
  id:'sse-byte-split',note:'sse-byte-split',name:'technology1521',
  title:['How did four SSE events turn into five?', '4 条 SSE 消息怎么变成了 5 条？'],
  intro:['Split an 83-byte ferry notice into two reads. Cut through 夜 at byte 24, then through a line ending at 52. The first cut can garble a character. The second can invent an event.',
    '把一条 83 字节的夜航通知分两次读完。在第 24 字节后切开，可能读出乱码。换到第 52 字节后，可能多出一条消息。'],
  coverAlt:['A ferry crosses the split between CR and LF. One extra blank line takes the SSE event count from four to five.',
    '渡船驶过 CR 和 LF 之间的切点。多出的空行让 SSE 消息从 4 条变成 5 条。']
}
const dir='data/'+chunk.id+'/'
const read=name=>readFileSync(new URL(dir+name,import.meta.url))
const results=JSON.parse(read('results.json'))
const wire=read('pier.sse')
if(createHash('sha256').update(wire).digest('hex')!==results.fileHashes['pier.sse']){
  throw Error('Preserve the original CRLF bytes of pier.sse')
}
const size=Math.ceil(read('sse-byte-split.zip').byteLength/1024)
export function chunkPage({lang,index,tool,link,open,next,save}){
  const i=Number(lang==='zh')
  const t=(a,b)=>i?b:a
  const file=(f,label,download=true)=>`<a href="${link(dir+f)}"${download?' download':''}>${label}</a>`
  const methods=[
    t('Decode each read','分段解码'),
    t('Normalize each read','分段转换换行'),
    t('Reset event parser','分段解析事件'),
    t('Carry all state','保留全部状态')
  ]
  const {expectedText,oneCut}=results
  const counts=['freshDecoder','localNewlines','localEvents','carriedState'].map((key,n)=>
    `<div class="chunk-summary"><span>${methods[n]}</span><b>${oneCut.failedOffsets[key].length} / ${oneCut.total}</b></div>`).join('')
  const output=[results.browser.checks['replaced.sse'].download,expectedText,'Pier 7 / Last\ncall',expectedText]
  const rows=output.map((text,n)=>{
    const same=text===expectedText
    return `<div class="chunk-result" data-result="${n}" data-exact="${same}">
      <div class="chunk-status"><span>${methods[n]}</span><output>${same?t('Match','相同'):t('Changed','有变化')} · ${n===2?3:4}${t(' events',' 条')}</output></div>
      <code>${text}</code>
    </div>`
  }).join('')
  const bytes=Array.from(wire.subarray(20,28),n=>`<span><b>${n.toString(16).toUpperCase().padStart(2,'0')}</b><small>${n===32?'SP':n>127?'·':String.fromCharCode(n)}</small></span>`).join('')
  const presets=[[16,t('Boundary','事件末尾')],[24,'夜'],[32,t('Ship','轮船')],[52,'CR | LF']]
  return `<article class="note chunk">
    <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Stream Tape</span></div>
    <h1>${chunk.title[i]}</h1>
    <p class="intro">${chunk.intro[i]}</p>
    <section class="chunk-lab" aria-label="${t('Simulated SSE reads','模拟分段读取 SSE')}" data-bytes="${wire.toString('hex')}">
      <div class="chunk-title"><b>${t('PIER 7 / NIGHT FERRY','7 号码头 / 夜航')}</b><span>UTF-8 · 83 B</span></div>
      <div class="chunk-amounts"><span>${t('First read','第一段')} · <b data-left>24</b> B</span><span>${t('Second read','第二段')} · <b data-right>59</b> B</span></div>
      <div class="chunk-bytes" role="group" aria-label="${t('Four bytes on each side of the cut','切点两侧各四个字节')}">${bytes}</div>
      <div class="chunk-controls" hidden>
        <div class="chunk-scrub"><span>1</span><input id="chunk-split" type="range" aria-label="${t('Split after byte','切点所在字节')}" min="1" max="82" step="1" value="24"><span>82</span></div>
        <div class="chunk-presets">${presets.map(([n,name])=>`<button type="button" data-cut="${n}" aria-pressed="${n===24}">${n} · ${name}</button>`).join('')}</div>
      </div>
      <p class="chunk-feedback" role="status">${t('Cut 24 splits the first byte of 夜 from its last two. Decoding the reads separately produces three replacement characters.','切点 24 把「夜」的第一个字节和后两个字节分开。分别解码就会出现三个替换字符。')}</p>
      <div class="chunk-output">${rows}</div>
    </section>
    <span class="chunk-guide">${t('The orange line marks the cut. SP is a space. A dot marks a non-ASCII byte. Counts include the final [DONE] message.','橙线标出切点。SP 表示空格，圆点表示非 ASCII 字节。条数包含末尾的 [DONE]。')}</span>
    <h2>${t('One line break, two events','一个换行怎么多出一条消息？')}</h2>
    <p>${t('The third message has two data lines. A single CRLF separates them. A blank line ends the message. At cut 52, one read ends in CR and the next starts with LF.',
      '第三条消息有两行 data，中间只有一次换行。SSE 遇到空行才会结束这条消息。切点 52 刚好把换行拆开，前一段末尾是 CR，后一段开头是 LF。')}</p>
    <figure><figcaption>${t('Byte 52 · the original split','第 52 字节后切开')}</figcaption><pre><code>data:  / Last\\r | \\ndata: call\\r\\n\\r\\n</code></pre></figure>
    <p>${t('Normalize each half on its own and you get two LFs. The extra blank line splits the message. The third and fourth events now join as <code>Lastcall</code> with no line break. The original end marker becomes event five.',
      '分别转换两边的换行，结果就成了两个 LF。多出的空行把一条消息拆成两条。导出时，第三、第四条直接拼成 <code>Lastcall</code>，中间的换行消失了。原来的结束标记排到了第五条。')}</p>
    <h2>${t('How many cuts changed the messages?','82 个切点中，有几处改变了消息？')}</h2>
    <p>${t('We compared the four expected payloads at every possible split into two reads. Even one missing space, changed line break or lost event counts as a mismatch.',
      '把同样的 83 字节从每个内部位置切成两段，逐条对照四条预期消息。少一个空格、换行有变化或丢掉整条消息，都算一次不匹配。')}</p>
    <div class="chunk-data">${counts}</div>
    <p>${t('Keep a single UTF-8 decoder across reads. Carry the unfinished line, pending data fields and a trailing CR into the next read. Flush the decoder at EOF. The same approach also passed with one byte per read.',
      '整条流共用一个 UTF-8 解码器。把未读完的行、已经读到的 data 字段和末尾的 CR 状态保留到下一段，最后刷新解码器。每次只读一个字节时，这种做法也通过了。')}</p>
    <details class="key"><summary>${t('Read the full synthetic input','查看完整合成输入')}</summary>
      <figure><figcaption>pier.sse · UTF-8 · CRLF</figcaption><pre><code>${wire.toString('utf8').replaceAll('\r\n','\n')}</code></pre></figure>
      <p>${t('A space immediately after the colon is removed. The second space in lines two and three of the payloads is intentional. This example uses data fields only. The application treats [DONE] as an end marker.',
        '冒号后的第一个空格会被移除。第二、三条消息开头特意保留了第二个空格。样例只用 data 字段，并约定用 [DONE] 表示结束。')}</p>
    </details>
    <h2>${t('What does Stream Tape see?','Stream Tape 能看出哪里出错吗？')}</h2>
    <p>${t('This page simulates reads. Stream Tape opens a saved capture. Download the original and either altered file, then use <strong>Import stream</strong> for each one. Compare the event count and <strong>Save .txt</strong> output.',
      '本页模拟分段读取。Stream Tape 检查已经保存的文件。下载原始记录和一份改写后的记录，在工具里分别点「导入记录」，对照事件数量和「保存 .txt」导出的正文。')}</p>
    <div class="actions">${open(tool)}${file('pier.sse',t('Original · 4 events','原始记录 · 4 条'))}${file('replaced.sse',t('Garbled · 4','乱码 · 4 条'))}${file('extra-line.sse',t('Extra line · 5','多出空行 · 5 条'))}</div>
    <p>${t('All three files showed <strong>Complete</strong>. Even the file with <code>���</code> contains valid UTF-8. A saved file cannot tell us where its bytes were originally split. These samples have no timestamps, so replay timing is simulated.',
      '实测三份文件都显示「已结束」。即使正文里已有 <code>���</code>，文件仍可能是合法的 UTF-8。原先在哪里分段，无法从保存的文件里推断。样例没有时间戳，回放使用模拟时序。')}</p>
    <p>${t('Try a fourth file with ','再试一份')}${file('missing-blank.sse',t('the closing blank line removed','末尾缺少空行的记录'))}${t('. Chrome EventSource delivered only three events. Stream Tape recovered the fourth and flagged the missing separator.','。Chrome 的 EventSource 只派发前三条消息。Stream Tape 保留了第四条，并提示末尾缺少空行。')}</p>
    <h2>${t('Repeat the experiment','在本地复跑')}</h2>
    <p>${t('Extract the lab and run <code>node experiment.cjs</code> with Node.js 20 or newer. The script generates six fictional captures and checks the 82 cuts using built-in modules. The JSON includes the failed offsets and the file import results from Stream Tape af430e2.',
      '解压后用 Node.js 20 或更新版本运行 <code>node experiment.cjs</code>。脚本只用内置模块，生成六份合成记录并检查 82 个切点。结果文件包含出错的切点和 Stream Tape af430e2 的导入实测。')}</p>
    <div class="actions"><a class="open" href="${link(dir+'sse-byte-split.zip')}" download>${t('Download lab','下载实验包')} · ${size} KiB ${save}</a>${file('results.json',t('Results · JSON','实测数据 · JSON'),false)}</div>
    <h2 id="pauses">${t('Why can the text pause for a second between 250 ms events?', '每隔 250 毫秒都有事件，文字为什么停了一秒？')}</h2>
    <p>${t('The two fictional streams end with the same sentence. In the first, events 2, 3 and 4 carry only metadata. The next word arrives at event 5, a full second after event 1. The second stream adds text every 250 ms.',
      '两份虚构记录的最终回复相同。第一份的第 2、3、4 条事件都只有元数据，第 5 条才接着写字。读者从第 1 条等到第 5 条，已经过去了整整一秒。另一份每隔 250 毫秒就能看到新文字。')}</p>
    <p>${t('Extract the whole ZIP, open <code>START.html</code> and select English. Use the included offline tool to compare both samples, then check the Markdown or PNG reports. The timestamps are illustrative.',
      '完整解压后打开 <code>START.html</code>。用包内的离线工具分别导入两份样本，再对照 Markdown 或 PNG 报告。时间戳是为实验设定的。')}</p>
    <div class="actions"><a class="open" href="${link('data/stream-tape-pauses/stream-tape-pauses-60140296ec.zip')}" download>${t('Text pause lab','文字停顿实验包')} · 502 KiB ${save}</a>
      <a href="${link('data/stream-tape-pauses/SHA256SUMS.txt')}">SHA-256</a></div>
    <a class="related" href="${index(lang,tool)}"><small>Stream Tape</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
