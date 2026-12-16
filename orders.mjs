import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { home, profile } from './catalogue.mjs'
import { escape as e } from './notes.mjs'

export const orders = {
  id:'csv-order-lines', note:'csv-order-lines', name:'technology1521',
  title:['Both CSVs total 27 units. What changed?', '两份 CSV 都是 27 件，打包清单哪里变了？'],
  intro:['Both packing lists have eight lines. Compare them by order number and the report shows zero changes. Add the line number and four changes appear.',
    '两份打包清单各有 8 条明细。只按订单号比对，变更数是 0。加上明细号，立刻能找出 4 条变更。'],
  coverAlt:['Two packing slips total 27 units each. Tea goes from 2 to 4 and labels from 9 to 7.',
    '两张打包单总数都是 27 件，茶样从 2 件增到 4 件，标签从 9 件减到 7 件。']
}

const dir='data/'+orders.note+'/'
const bytes=file=>readFileSync(new URL(dir+file,import.meta.url))
const json=file=>JSON.parse(bytes(file).toString('utf8'))
const {files,comparisons,numericOrderIDSimulation}=json('expected.json')
const {version,commit,cli}=json('verified.json')
const hash=b=>createHash('sha256').update(b).digest('hex')

// Read the fixed, hash-checked examples at build time. A quoted note covers two lines.
function sample(file) {
  const source=bytes(file)
  if(hash(source)!==files[file].sha256) throw Error('Unexpected fixture bytes in '+file)
  const rows=[]
  let row=[]
  for(const [,quoted,plain,end] of source.toString('utf8').matchAll(/(?:"((?:[^"]|"")*)"|([^",\n]*))([,\n])/g)){
    row.push(quoted===undefined?plain:quoted.replaceAll('""','"'))
    if(end==='\n'){rows.push(row);row=[]}
  }
  const headers=rows.shift()
  if(rows.length!==files[file].rows||rows.some(r=>r.length!==headers.length)) throw Error(file)
  return rows.map(r=>Object.fromEntries(headers.map((key,i)=>[key,r[i]])))
}
const before=sample('before.csv')
const after=sample('after.csv')
const shuffled=sample('reordered.csv')
const details=json('changes.json').changes
if(hash(bytes('changes.json'))!==cli.order_and_line.exportSHA256) throw Error('Unexpected changes.json')
const orderKey=row=>row.OrderID+'/'+row.Line
const total=rows=>rows.reduce((n,r)=>n+Number(r.Qty),0)
const rowsById=rows=>new Map(rows.map(r=>[orderKey(r),r]))
const rowValues=rows=>rows.map(r=>[r.OrderID,r.Line,r.Item,r.Qty,r.Note])
if(JSON.stringify(rowValues(before).sort())!==JSON.stringify(rowValues(shuffled).sort())) throw Error('Control differs')

export function ordersPage({lang,index,tool,link,open,next,save}) {
  const i=Number(lang==='zh')
  const t=(en,zh)=>i?zh:en
  const item=r=>e(r.Item.split(' / ')[1-i])
  const file=(f,label=f)=>`<a href="${link(dir+f)}" download>${label}</a>`
  const names={
    order_only:t('Order only','只用订单号'),
    order_and_line:t('Order + line','加上明细号'),
    reordered:t('Reorder only','只重排行列')
  }
  const notes={
    order_only:t('Only four pairs match. The five shaded lines account for four excluded records in each file. Add the line number.',
      '只配上 4 对。标为排除的 5 个明细号在原表和新表各占 4 条，共排除 8 条。试试加上明细号。'),
    order_and_line:t('Seven pairs match. Two changed and five stayed the same. One line left and another arrived.',
      '配上了 7 对，其中 2 条修改、5 条不变。另有 1 条删除、1 条新增。'),
    reordered:t('All eight positions moved. The same eight lines still match when you use both keys.',
      '8 条明细的位置全变了。用两个字段一起匹配，8 条都对得上。')
  }
  const tag={same:t('Same','未变'),removed:t('Removed','删除'),added:t('Added','新增'),modified:t('Edited','修改'),issue:t('Set aside','排除')}
  const scenarios=Object.keys(names)
  const buttons=scenarios.map(k=>`<button type="button" data-ord-select="${k}" aria-pressed="${k==='order_only'}" aria-controls="ord-readout">${names[k]}</button>`).join('')
  function sheet(key){
    const result=comparisons[key],c=result.counts,control=key==='reordered'
    const a=rowsById(before),b=rowsById(control?shuffled:after)
    const conflicts=new Set(result.excludedGroups.map(g=>g.key[0]))
    const changes=new Map(result.changes.map(r=>[r.key.join('/'),r.status]))
    const count=changes.size
    const tickets=[...new Set([...a.keys(),...b.keys()])].sort().map(id=>{
      const left=a.get(id),right=b.get(id),r=left||right
      const status=conflicts.has(r.OrderID)?'issue':changes.get(id)||'same'
      return `<tr data-ord-kind="${status}"><th scope="row">${e(id)}</th><td>${item(r)}</td><td>${left?.Qty??'–'}</td><td>${right?.Qty??'–'}</td><td>${tag[status]}</td></tr>`
    }).join('')
    const label=control?'reordered.csv':'after.csv'
    return `<div class="ord-sheet" data-ord-set="${key}" ${key==='order_and_line'?'':'hidden'}>
      <div class="ord-strip">
        <b>${count} ${t('changes','条变更')}</b>
        <span>${c.excluded} ${t('excluded','条排除')}</span>
        <code>complete: ${c.complete}</code>
      </div>
      <div class="ord-meta"><span>before.csv → ${label}</span><b>${result.keys.join(' + ')}</b></div>
      <table aria-label="${names[key]}">
        <thead><tr><th scope="col">${t('Order/line','单号/明细')}</th><th scope="col">${t('Item','品名')}</th><th scope="col">${t('Old','原')}</th><th scope="col">${t('New','新')}</th><th scope="col">${t('Result','结果')}</th></tr></thead>
        <tbody>${tickets}</tbody>
        <tfoot><tr><th scope="row" colspan="2">${t('Total units','合计件数')}</th><td>${total(before)}</td><td>${total(control?shuffled:after)}</td><td></td></tr></tfoot>
      </table>
      <p>${notes[key]}</p>
    </div>`
  }
  const note=details.find(r=>r.key.join('/')==='0012/01')
  const text=note.fields.find(f=>f.name==='Note')
  const slip=(key,line,word)=>`<div><strong>${key}.csv · ${t('line','第')} ${line}${t('',' 行')}</strong><span>${e(word.split('\n')[0])}</span><b>${e(word.split('\n')[1])}</b></div>`
  const collisions=numericOrderIDSimulation.counts.excluded
  const command='node ../rowshift/cli.cjs before.csv after.csv --key OrderID --key Line --summary-json'
  return `<article class="note orders">
    <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Rowshift · ${version}</span></div>
    <h1>${orders.title[i]}</h1>
    <p class="intro">${orders.intro[i]}</p>
    <section class="ord-lab" aria-label="${t('Compare the packing lists','对照打包单')}">
      <div class="ord-tabs" hidden role="group" aria-label="${t('Choose a test','选择对照方式')}">${buttons}</div>
      <div id="ord-readout">${scenarios.map(sheet).join('')}</div>
      <div class="ord-live" role="status" aria-live="polite" aria-atomic="true"></div>
    </section>
    <p class="ord-caption">${t('These fictional orders show three measured runs. The table groups lines by their full IDs so you can see what each run counted. A dash means the line was absent.',
      '这是三次实测用的虚构订单。上表按完整编号对齐，方便查看每次统计包含了哪些明细。短横线表示那一侧没有这条记录。')}</p>
    <h2>${t('Why zero changes can be misleading','为什么会报零变更？')}</h2>
    <p>${t('Orders <code>0012</code> and <code>0042</code> each have two lines in each file. With only <code>OrderID</code>, Rowshift sets both groups aside. That leaves four identical pairs. The CLI reports <code>changed: false</code> and <strong>exits with 3</strong>. Check <code>complete</code> before trusting a zero.',
      '订单 <code>0012</code> 和 <code>0042</code> 在两份表中各有两条明细。只用 <code>OrderID</code>，Rowshift 会把这两组都排除，剩下的 4 对恰好全都没变。命令行返回 <code>changed: false</code>，<strong>退出码是 3</strong>。看到零变更，先检查 <code>complete</code>。')}</p>
    <p>${t('Add <code>Line</code>, the stable line number within each order. Tea goes up by two and labels go down by two. Three black clips leave and three silver clips arrive. The total stays at 27. The two edited records contain three changed cells, including this packing instruction.',
      '再加上订单内固定的明细号 <code>Line</code>。茶样多 2 件，标签少 2 件，3 件黑夹换成了 3 件银夹，总数仍是 27 件。两条修改记录共改了 3 个单元格，其中一个是打包备注。')}</p>
    <div class="ord-notes">${slip('before',note.beforeLine,text.before)}${slip('after',note.afterLine,text.after)}</div>
    <p>${t('The tea note contains a comma, double quotes and a line break. Each CSV has ten physical lines, including the header, but only eight records. A CSV parser keeps the two lines of this note together.',
      '茶样备注里有逗号、双引号和换行。每份 CSV 连表头共 10 个物理行，却只有 8 条明细。用 CSV 解析器读取，备注的两行才会留在同一个单元格里。')}</p>
    <h2>${t('Try it with the original files','下载原表，亲手比一遍')}</h2>
    <p>${t('Open a preloaded comparison in Rowshift. Each link selects both files and the matching columns.','在 Rowshift 里直接打开下面三种对比。每个链接都已选好两份表和匹配键。')}</p>
    <div class="actions">
      <a class="open" href="${home}rowshift/#${lang}/orders-id">${t('Order ID only','只用订单号')}</a>
      <a href="${home}rowshift/#${lang}/orders-line">${t('Order ID + line','加上明细号')}</a>
      <a href="${home}rowshift/#${lang}/orders-reordered">${t('Reorder only','仅重排行列')}</a>
    </div>
    <div class="actions">${file('before.csv')}${file('after.csv')}${file('reordered.csv')}</div>
    <p>${t('Load <code>before.csv</code> and <code>after.csv</code> in Rowshift. Under <strong>Match by</strong>, select only <code>OrderID</code>. Check the excluded rows, then add <code>Line</code>. Go back and use <code>reordered.csv</code> as the second file. All eight positions differ after aligning the headers. With both keys, all eight records match.',
      '在 Rowshift 里打开 <code>before.csv</code> 和 <code>after.csv</code>。手动只选 <code>OrderID</code> 作为匹配键，查看排除的行，再勾选 <code>Line</code>。接着把第二份文件换成 <code>reordered.csv</code>。即使按列名对齐，按顺序逐条比也有 8 处不同。用这两个键一起比，8 条记录全部一致。')}</p>
    <p>${t('Keep the IDs as text. The reference script also tests converting order numbers to integers. This makes <code>0012/01</code> collide with <code>12/01</code>, excluding '+collisions+' input rows even with both keys. Rowshift preserves the zeros when opening the original CSVs.',
      '把编号保留为文本。参考脚本还模拟了把订单号转成整数的后果。<code>0012/01</code> 和 <code>12/01</code> 撞在一起，即使用组合键也会排除 '+collisions+' 条输入记录。Rowshift 直接打开原文件时会保留前导零。')}</p>
    <details class="key">
      <summary>${t('Check the results with Python and Node.js','用 Python 和 Node.js 核对实测结果')}</summary>
      <p>${t('Unzip the lab and run <code>python replay.py</code> in its folder. The independent reference uses Python 3.8+ and the standard library. For the CLI check, put the extracted <a href="'+profile+'/rowshift/archive/'+commit+'.zip">Rowshift '+version+' source</a> in a sibling folder named <code>rowshift</code>. Use Node.js 20+.',
        '解压实验包，在解压目录执行 <code>python replay.py</code>。独立参考脚本只用 Python 3.8 及以上版本的标准库。核对命令行结果还需要 Node.js 20 及以上版本。解压 <a href="'+profile+'/rowshift/archive/'+commit+'.zip">Rowshift '+version+' 源码</a>，把含有 cli.cjs 的目录命名为 <code>rowshift</code>，与实验目录并列。')}</p>
      <figure><figcaption>${t('Verify all three runs','核对三次实测')}</figcaption><pre><code>python replay.py --rowshift ../rowshift</code></pre></figure>
      <figure><figcaption>${t('Run the full comparison · exit 1','直接比对两列组合键 · 退出码 1')}</figcaption><pre><code>${command}</code></pre></figure>
      <p>${t('The CLI exits with 0 for the reorder, 3 for an incomplete comparison and 1 for the four changes. Its full JSON export matches the English and Chinese browser downloads byte for byte.',
        '只重排时，退出码为 0。比对不完整时为 3。找出 4 条变更时为 1。完整比对导出的 JSON 与中英文网页下载的文件逐字节相同。')}</p>
    </details>
    <div class="actions">
      <a class="open" href="${link(dir+'csv-order-lines.zip')}" download>${t('Download lab · 12 KiB','下载实验包 · 12 KiB')} ${save}</a>
      ${file('changes.json',t('Changes','变更明细'))}${file('expected.json',t('Expected results','预期结果'))}${file('verified.json',t('Test results','验证记录'))}
    </div>
    <a class="related" href="${index(lang,tool)}"><small>Rowshift</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
