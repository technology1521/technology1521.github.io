import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { escape as e } from './notes.mjs'
import { source } from './catalogue.mjs'

export const math={
  id:'token-math',note:'token-math',name:'Token Receipt',
  title:['Where did the extra 9,000 tokens come from?','怎么多算了 9,000 个 token？'],
  intro:['A usage record says 15,000. A spreadsheet says 24,000. Uncheck the two details that the sheet added twice.',
    '一条用量记录合计 15,000，表格却算出 24,000。试着取消勾选两项已经算过的明细，把数字对上。'],
  coverAlt:['Counting 8,000 cache reads and 1,000 reasoning tokens twice inflates the total by 60%.',
    '重复加上 8,000 个缓存读取和 1,000 个推理 token，合计虚增 60%。']
}

const dir='data/token-math/'
const read=file=>readFileSync(new URL(dir+file,import.meta.url))
const kit=read('token-math.zip')
const hash=createHash('sha256').update(kit).digest('hex')
if(read('SHA256SUMS.txt').toString().trim()!==hash+'  token-math.zip')throw Error('Check the token lab ZIP')
const records=read('usage.jsonl').toString().trim().split(/\r?\n/).map(s=>JSON.parse(s))
const rates=JSON.parse(read('rates.json'))
const num=n=>n.toLocaleString('en-US')
const money=micros=>String(micros/1e6)
const [chat,responses,messages]=records.map(r=>r.usage)
const inputs=chat.prompt_tokens
const outputs=chat.completion_tokens
const reads=chat.prompt_tokens_details.cached_tokens
const reasoning=chat.completion_tokens_details.reasoning_tokens
const total=inputs+outputs
const inflated=total+reads+reasoning
const [short,long]=records.slice(3,5).map(r=>r.usage.input_tokens_details)
const bill=(regular,hit,output,writes=0,rate=0)=>regular*rates.responses.regular+
  hit*rates.responses.read+output*rates.responses.output+writes*rate
const base=bill(inputs-reads,reads,outputs)
const writing=(row,rate)=>bill(inputs-row.cached_tokens-row.cache_write_tokens,
  row.cached_tokens,outputs,row.cache_write_tokens,rate)
const halfHour=writing(short,rates.responses.writeShort)
const halfDay=writing(long,rates.responses.writeLong)
const subtotal=base*3+halfHour+halfDay
if(total!==15000||inflated!==24000||responses.input_tokens!==inputs||
   messages.input_tokens+messages.cache_read_input_tokens!==inputs||
   short.cache_write_tokens_details.ttl_30m_tokens!==2000||
   long.cache_write_tokens_details.ttl_12h_tokens!==2000||
   halfDay-halfHour!==6000||subtotal!==155000||subtotal+base!==183000)
  throw Error('Token lab fixtures no longer match the walkthrough')

export function mathPage({lang,index,link,tool,next,save}){
  const zh=lang==='zh'
  const t=(en,cn)=>zh?cn:en
  const option=(id,label,amount)=>`<label for="${id}"><input type="checkbox" id="${id}" value="${amount}" checked><span>${label}</span><b>+${num(amount)}</b></label>`
  const rows=[['Chat',inputs,'—',num(reasoning)],['Responses',responses.input_tokens,'—',num(reasoning)],
    ['Messages',messages.input_tokens,'+ '+num(messages.cache_read_input_tokens),t('Unknown','未报告')]]
  const numbers=rows.map(([name,input,extra,thoughts])=>`<tr><th scope="row">${name}</th><td>${num(input)}</td><td>${extra}</td><td>${num(outputs)}</td><td>${thoughts}</td></tr>`).join('')
  const sample=(name,caption)=>`<a data-sample download="${name}" href="${link(dir+name)}">${caption}</a>`
  const originals=['usage.jsonl','rates.json','expected.csv'].map(name=>
    `<template data-file="${name}">${e(read(name).toString())}</template>`).join('')
  return `<article class="note math-note">
  <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Token Receipt</span></div>
  <h1>${math.title[Number(zh)]}</h1>
  <p class="intro">${math.intro[Number(zh)]}</p>
  <section class="math-lead" aria-label="${t('Reconcile the first row','核对第 1 行')}">
    <div class="math-ticket" data-base="${total}">
      <div class="math-code"><span>CHAT / 01</span><span>${t('TOKENS','用量')}</span></div>
      <div class="math-value" aria-live="polite" aria-atomic="true">
        <span>${t('Spreadsheet','表格合计')}</span>
        <b id="sheet-total">${num(inflated)}</b>
        <span id="sheet-state">${t('9,000 extra','多算 9,000')} · +60%</span>
      </div>
      <div class="math-sum"><span>${t('Record','记录合计')}</span><b>${num(total)}</b></div>
    </div>
    <div class="math-lines">
      <div class="math-pair"><span>${t('Input','输入')}</span><b>${num(inputs)}</b></div>
      <div class="math-pair"><span>${t('Output','输出')}</span><b>${num(outputs)}</b></div>
      <fieldset hidden id="sheet-items">
        <legend>${t('Add these details again?','还要再加这些明细吗？')}</legend>
        ${option('double-cache',t('Cache reads','缓存读取'),reads)}
        ${option('double-reason',t('Reasoning','推理'),reasoning)}
      </fieldset>
      <noscript>${t('The sheet also adds 8,000 reads and 1,000 reasoning tokens.','表格又加了 8,000 个缓存读取和 1,000 个推理 token。')}</noscript>
    </div>
  </section>
  <p>${t('Of the 12,000 input tokens, 8,000 came from cache. Of the 3,000 output tokens, 1,000 went to reasoning. The two smaller counts describe parts of the larger ones. The record still has <b>15,000 tokens</b>.',
    '12,000 个输入里有 8,000 个来自缓存，3,000 个输出里有 1,000 个用于推理。把这两项明细各加一次，就会多出 60%。这条记录实际共 <b>15,000 个 token</b>。')}</p>
  <details class="math-raw"><summary>${t('See the original usage fields','查看第 1 行的用量字段')}</summary>
    <figure><figcaption>Chat · usage<button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>${e(JSON.stringify(chat,null,2))}</code></pre></figure>
  </details>
  <h2>${t('Why does line 3 start at 4,000?','第 3 行怎么只写了 4,000？')}</h2>
  <p>${t('These three synthetic examples describe the same volume of text tokens. In the Messages row, the input field counts only fresh input. Add the 8,000 cache reads once to reach 12,000. All three rows have zero cache writes.',
    '前三条合成记录的文本 token 数相同。Messages 把缓存读取单列，输入字段只写普通输入，要加上单列的 8,000 才是完整输入。这三行的缓存写入都是零。')}</p>
  <div class="scroll" tabindex="0" role="region" aria-label="${t('Compare three formats','对照三种格式')}"><table class="math-table">
    <caption>${t('Lines 1–3 · Each has 12,000 input and 3,000 output tokens','第 1 至 3 行 · 输入均为 12,000，输出均为 3,000')}</caption>
    <thead><tr>${[t('Format','格式'),t('Input field','输入字段'),t('Separate reads','另加读取'),t('Output','输出'),t('Of which reasoning','其中推理')].map(s=>'<th scope="col">'+s+'</th>').join('')}</tr></thead>
    <tbody>${numbers}</tbody>
  </table></div>
  <p>${t('A dash means the reads are already in the input field. Line 3 omits the reasoning count. Counting all known details twice gives 23,000 there. You cannot infer how many tokens went to reasoning.',
    '表中的横线表示读取已包含在输入字段中。第 3 行没报告推理数，若把已知明细再加一遍，这一行会得到 23,000。无法据此推断推理用了多少 token。')}</p>
  <h2>${t('Same total, different estimate','用量相同，估价也相同吗？')}</h2>
  <p>${t('Try fictional rates of $2 per million fresh input tokens, $0.25 for cache reads and $6 for output. The first three rows each cost an estimated <b>$0.028</b>. These numbers illustrate the arithmetic. Actual charges depend on your provider and plan.',
    '假设每百万 token 的普通输入、缓存读取和输出分别为 2、0.25 和 6 美元。前三行每行估价都是 <b>0.028 美元</b>。这里用虚构费率演示算法，实际金额以服务商账单为准。')}</p>
  <div class="math-equation"><code>(4,000 × 2 + 8,000 × 0.25 + 3,000 × 6) ÷ 1,000,000 = ${money(base)}</code></div>
  <p>${t('Now turn 2,000 of those reads into writes. Lines 4 and 5 differ only in how long the cache lasts. Switch the duration to see what changes.',
    '把其中 2,000 个缓存读取改成写入。第 4、5 行只差一个条件，缓存保存多久。切换时长，观察估价的变化。')}</p>
  <div class="math-cost">
    <fieldset id="lifetimes" hidden>
      <legend>${t('Cache lifetime','缓存保存时长')}</legend>
      <label><input name="ttl" type="radio" value="${halfHour}" checked><span>${t('30 min','30 分钟')}</span></label>
      <label><input name="ttl" type="radio" value="${halfDay}"><span>${t('12 hours','12 小时')}</span></label>
    </fieldset>
    <div aria-live="polite" aria-atomic="true">
      <span id="row-rate">${t('Line 4 · 30 min','第 4 行 · 30 分钟')}</span><b id="row-price">$${money(halfHour)}</b>
    </div>
  </div>
  <p>${t('At $2.50 per million writes, line 4 comes to $0.0325. At $5.50, line 5 reaches $0.0385. The difference is <b>$0.006</b> for 2,000 writes. Both records still have 15,000 tokens.',
    '每百万写入按 2.5 美元计，第 4 行是 0.0325 美元。按 5.5 美元计，第 5 行是 0.0385 美元。2,000 个写入的价差是 <b>0.006 美元</b>，两条记录各有 15,000 个 token。')}</p>
  <h2>${t('Two blanks with different meanings','两个空白，能补哪一个？')}</h2>
  <p>${t('Line 6 reports 2,000 writes but leaves out the lifetime. Line 7 omits the write count. Try treating only a missing count as zero and watch which row you can add.',
    '第 6 行写明有 2,000 个写入，却没有时长。第 7 行连写入数也没给。试着只把缺失的写入数当成零，看看小计能补上哪一行。')}</p>
  <div class="math-batch" data-subtotal="${subtotal}" data-extra="${base}">
    <label hidden><input type="checkbox" id="zero-write">${t('Assume zero writes when the count is missing','假设缺失的写入数为零')}</label>
    <div aria-live="polite" aria-atomic="true">
      <div class="math-pair"><span id="row-count">${t('Subtotal','小计')} · 5 / 7</span><b id="subtotal">$${money(subtotal)}</b></div>
      <span id="pending">${t('Pending · lines 6 and 7','待核实 · 第 6、7 行')}</span>
    </div>
  </div>
  <p>${t('The subtotal rises from $0.155 to $0.183 when you include line 7 under that assumption. Line 6 still needs the lifetime. Neither number covers the entire batch.',
    '按这个假设计入第 7 行后，小计从 0.155 增至 0.183 美元。第 6 行仍需补充写入时长，两次都无法算出整批金额。')}</p>
  <h2>${t('Run the seven rows yourself','自己复算这七行')}</h2>
  <p>${t('Start with the','先看')} ${sample('usage.jsonl',t('seven JSONL records','七条 JSONL 记录'))}${t(' and the ','和')}${sample('rates.json',t('example rates','示例费率'))}${t('. Check your totals against the ', '，再对照')}${sample('expected.csv',t('answer sheet','参考答案'))}${t('.','。')}</p>
  ${originals}
  <div class="actions">
    <a class="open" href="${link(dir+'token-math.zip')}" download>${t('Offline lab','离线练习包')} · ${Math.ceil(kit.length/1024)} KiB ${save}</a>
    <a href="${link(dir+'SHA256SUMS.txt')}">SHA-256</a>
  </div>
  <p>${t('Extract the ZIP. Run the first command in that folder using Python 3.7 or later. With Node.js 22 or later, the second command also compares all seven rows and both batches to the bundled Token Receipt CLI.',
    '完整解压后，在该目录执行第一条命令，用 Python 3.7 或以上版本复算。装有 Node.js 22 或以上版本时，第二条命令还能调用随包提供的 Token Receipt 命令行程序，逐行核对七条记录和两种批量结果。')}</p>
  <figure><figcaption>${t('Offline check','离线核对')}<button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>python compare.py
python compare.py --cli</code></pre></figure>
  <a class="related" href="${index(lang,tool)}"><small>${t('Try a different receipt','换一条记录试试')} · Token Receipt</small><span>${e(tool.title[Number(zh)])}</span>${next}</a>
  <div class="end"><a href="${source(tool)}">Token Receipt · GitHub ${next}</a><a href="${index(lang)}#experiments">${t('More experiments','更多实测')} ${next}</a></div>
</article>`
}
