import { home } from './catalogue.mjs'
import { readFileSync } from 'node:fs'

export const examples = {
  'repo-size-map':[
    '[',
    '  {"path":"atlas/reefs.webp","bytes":8818659},',
    '  {"path":"atlas/other.bin","bytes":2742164},',
    '  {"path":"rest.bin","bytes":19779664}',
    ']'
  ].join('\n'),
  'git-diff-card':[
    'diff --git a/src/clock.js b/src/clock.js',
    '--- a/src/clock.js',
    '+++ b/src/clock.js',
    '@@ -1,3 +1,3 @@',
    ' export function label() {',
    '-  return "Time"',
    '+  return "Local time"',
    ' }',
    '@@ -12,3 +12,4 @@',
    ' export function time(h, m) {',
    '-  return h + ":" + m',
    '+  const mm = String(m).padStart(2, "0")',
    '+  return h + ":" + mm',
    ' }',
    ''
  ].join('\n'),
  'podcast-chapters':'00:00:15.000 --> 00:00:18.000\nHarbor Lights',
  'optional-or-null':[
    '{"voyage":"HB-17","pier":"D4","eta":"08:55","fare":9,"crew":[{"name":"Ada","role":"pilot"},{"name":"Kai"}]}',
    '{"voyage":"HB-21","eta":null,"fare":"12.50","crew":[{"name":"Jin","role":null}]}',
    '{"voyage":"HB-29","pier":"B2","eta":"09:40","fare":7.5,"crew":[]}',
    '{"voyage":"HB-32","eta":"10:15","fare":11,"crew":[{"name":"Liv","role":"guide"}]}'
  ].join('\n'),
  'year-in-git':'2025-12-31T21:10:00+00:00\n2026-01-01T00:20:00+08:00\n2026-01-01T00:55:00+08:00\n2026-01-02T17:10:00+00:00',
  'sse-timing':': t_ms=100\ndata: {"choices":[{"delta":{"role":"assistant"}}]}\n\n: t_ms=340\ndata: {"choices":[{"delta":{"content":"Hello"}}]}\n\n: t_ms=1160\ndata: {"choices":[{"delta":{"content":" world"}}]}\n\n: t_ms=1190\ndata: [DONE]\n\n'
}

export const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function note(tool, lang) {
  const zh=lang==='zh'
  const t=(a,b)=>zh?b:a
  const h=text=>`<h2>${text}</h2>`
  const p=text=>`<p>${text}</p>`
  const table=(labels,rows)=>`<div class="scroll"><table><thead><tr>${labels.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  const block=(label,value)=>`<figure><figcaption><b>${label}</b><button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>${escape(value)}</code></pre></figure>`
  const tryLink=(anchor,label)=>`<a href="${escape(home+tool.id+'/#'+anchor+'&lang='+lang)}">${label} ↗</a>`
  switch (tool.note) {
    case 'overlapping-days': {
      const root=zh?'../../../':'../../'
      const preview=root+'share/agent-wrapped'+(zh?'-zh':'')+'.png'
      const sample='<a href="'+root+'data/agent-wrapped/midnight.jsonl" download="midnight.jsonl">'+t('Download the two fictional prompts','下载两条虚构提问')+' · midnight.jsonl</a>'
      return [
        h(t('Count the dates the two agents share','把两边都亮的格子找出来')),
        p(t('Open Agent Wrapped. In the fictional demo, set the year to <b>2026</b> and the time zone to <b>UTC</b>. Switch from Claude to Codex and then to Both. Look at the active days below the poster.','打开 Agent Wrapped，使用内置的虚构示例，选 <b>2026</b> 年和 <b>UTC</b> 时区。依次选择 Claude、Codex 和全部，观察海报上的活跃天数。')),
        '<a class="wrapped-calendar" href="'+preview+'"><img src="'+preview+'" alt="'+escape(tool.coverAlt[Number(zh)])+'" width="1200" height="630"></a>',
        p(t('The orange circles mark 45 days with Claude Code alone. The blue diamonds mark 78 days with Codex alone. The lime squares mark <b>127 shared days</b>. Each appears once in the 172 and again in the 205. Subtract one copy of each shared date to get <b>172 + 205 − 127 = 250</b>.','橙色圆点是只用 Claude Code 的 45 天，蓝色菱形是只用 Codex 的 78 天。黄绿色方块代表<b>两者都用的 127 天</b>。这 127 天在 172 天和 205 天里各出现了一遍。减去多算的那一份，<b>172 ＋ 205 − 127 ＝ 250 天</b>。')),
        p(t('All the prompts still count. Claude Code received 1,134 and Codex received 1,529, for a total of <b>2,663</b>. Select January 7 in each calendar to check the three, four and seven prompts.','提问次数可以直接相加，1,134 ＋ 1,529 ＝ <b>2,663 次</b>。依次切换编程助手，点选 1 月 7 日，核对当天的 3 次、4 次和 7 次。')),
        h(t('Move midnight by changing the time zone','换个时区，跨年了吗？')),
        p(sample+t('. Choose <b>Open session logs</b> and load that file. One prompt draws a lighthouse on a map. Ten minutes later, the other turns the light on. Change the time zone and check the year selector.','。点「导入会话记录」，选择刚下载的文件。第一条提问让 Claude Code 在地图上画座灯塔，10 分钟后第二条让 Codex 点亮灯塔。切换时区，看看年份选项会发生什么变化。')),
        table([t('Time zone','时区'),t('Local times','当地时间'),t('Active dates','活跃日期')],[
          ['UTC','23:55 → 00:05','2025-12-31 + 2026-01-01'],
          ['Asia/Shanghai','07:55 → 08:05','2026-01-01'],
          ['America/New_York','18:55 → 19:05','2025-12-31']
        ]),
        p(t('UTC puts the two prompts in different years. In Shanghai they both land on January 1. In New York they both land on December 31. Pick one time zone before comparing reports.','UTC 下，两次提问分别落在两年。上海和纽约都只亮一格，一个落在元旦，一个落在前一年的最后一天。比较两份年报前，先统一时区。')),
        h(t('Keep your hours off a public card','分享时隐藏作息')),
        p(t('Choose <b>Clear data</b> to return to the demo. Check <b>Hide my hourly pattern on PNG and SVG</b>. The spiral changes to a fixed design and all four counts stay the same. Open the image before posting it. The JSON summary still contains exact dates and times of peak activity.','点击「清除数据」回到示例，勾选「在 PNG 和 SVG 海报上隐藏作息规律」。螺旋图案换成固定样式，四个数字保持不变。分享前先打开图片检查。统计 JSON 仍保留活跃日期和高峰时段。')),
        block(t('Generate a sample SVG with Node.js 20+ and Git','用 Node.js 20+ 和 Git 生成示例海报'),'npx "github:technology1521/agent-wrapped#v1.0.0" --demo --year 2026 --lang '+lang+' --svg demo-'+lang+'.svg --hide-hours')
      ].join('')
    }
    case 'three-of-eight': {
      const file='save-'+lang+'.json'
      const sample='<a href="'+(zh?'../../../':'../../')+'data/turn-folio/'+file+'" download="'+file+'">'+t('Download the fictional chat','下载虚构对话')+' · '+file+'</a>'
      return [
        h(t('Start with the last message','先看最后一条')),
        p(t('Open Turn Folio. The built-in example has three of eight messages selected. Read <b>#8</b> first. It reports one write, but how do you know the button did not just stay disabled? The second test checks that a failed save still allows a retry.','打开 Turn Folio，内置示例的八条消息里已经勾选了三条。先读 <b>#8</b>。只写入一次，会不会是因为按钮一直点不了？接着看第二个测试，模拟保存失败后，再点一次仍能成功。')),
        table([t('Original','原编号'),t('What the next developer needs','接手的人需要知道什么')],[
          ['#3',t('Allow one save at a time and allow retries after failure.','同一时间只允许保存一次，失败后还能重试。')],
          ['#4',t('The code sets <code>saving</code> before the write. The <code>finally</code> block clears the flag and enables the button.','写入前设置 <code>saving</code>，在 <code>finally</code> 里清除标记，让按钮恢复可用。')],
          ['#8',t('Two clicks 80 ms apart produced one write. A retry after a failed save succeeded.','相隔 80 毫秒连点两次，只写入了一次。模拟保存失败后重试成功。')]
        ]),
        h(t('See what comes along with #5','多选一条，看看带进了什么')),
        p(t('Check <b>#5</b>. The handoff now contains four messages. The request to omit the room name actually spells it out, <b>Juniper</b>. Try the <b>With code</b> filter. Only #4 is visible in the conversation, but all four messages remain in the handoff.','勾选 <b>#5</b>，交接稿变成四条。提醒你省去排练室名字的那句话，恰好写出了「<b>杜松</b>」。试着筛选「含代码块」，原始对话里只看得见 #4，交接稿里却仍有四条。')),
        p(t('Switch back to <b>All messages</b> and uncheck #5. On a phone, tap <b>Handoff</b>. Choose <b>Markdown</b> and <b>Preview file</b>, then <b>Download</b>. Open the saved file and search for <code>Juniper</code>. There should be zero matches. The three headings still carry <b>#3, #4 and #8</b>.','切回「全部消息」，取消勾选 #5。用手机时，点「交接稿」。选择 <b>Markdown</b>，点「预览文件」，再点「下载文件」。打开下载的文件，搜索「<code>杜松</code>」，应该找不到。三个小标题的编号依然是 <b>#3、#4、#8</b>。')),
        h(t('Rebuild the handoff from an empty selection','从空白交接稿再做一次')),
        p(t(sample+'. In a fresh tab, choose <b>Open file</b> in Turn Folio and load the JSON. A manual import starts with nothing selected. Choose <b>Add by number</b>, enter <code>3-4, 8</code> and click <b>Add to handoff</b>. Check the same three numbers in the Markdown preview.',sample+'。在新标签页打开 Turn Folio，点「打开文件」导入这份 JSON。手动导入后默认一条也没选。点「按编号添加」，输入 <code>3-4, 8</code>，再点「加入交接稿」。切到 Markdown 预览，核对这三个编号。')),
        p(t('Numbers refer to the readable messages in this file. A different export of the same chat can change them. Check the full text, title and note for private details before sharing.','编号按这份文件中可读消息的顺序排列。同一段对话换一种方式导出，编号可能会变。分享前请通读预览，连同标题和说明一起检查，避免带上隐私信息。'))
      ].join('')
    }
    case 'one-pixel-join': {
      const zip='<a href="'+(zh?'../../../':'../../')+'data/scroll-splice/ocean-joins.zip" download="ocean-joins.zip">'+t('Download the ocean screenshots','下载海洋图册截图')+' · ZIP · 1.2 MiB</a>'
      return [
        h(t('Move the join across the turtle','从海龟身上的接缝开始')),
        p(t('Open Scroll Splice. The ocean sample loads with a dashed line across the turtle. Choose <b>Compare</b>, then click <b>+</b> once. The first overlap grows to <b>233 px</b>. The result shrinks from 560 × 1648 to <b>560 × 1647</b>.','打开 Scroll Splice，示例图上第一条虚线穿过海龟。点「叠图对照」，再按一次加号。第一处重叠变成 <b>233 像素</b>，整张图从 560 × 1648 缩到 <b>560 × 1647</b>。')),
        p(t('The editor keeps the first screenshot up to the start of its footer. That gives you <b>760 − 44 = 716</b> rows, counting the header. The next row should come from the second screenshot.','拼接时用第一张截图覆盖重叠区。去掉底栏后，第一张连同顶栏共留下 <b>760 − 44 = 716</b> 行。接下来该从第二张的哪一行继续？')),
        table([t('First overlap','第一处重叠'),t('Skip in image 2','第二张跳过'),t('First row used','接着使用')],[
          ['232 px','68 + 232 = 300',t('Row 301','第 301 行')],
          ['233 px','68 + 233 = 301',t('Row 302','第 302 行')]
        ]),
        p(t('Counting from 1, the lost row is <b>row 717</b> of the long image. It corresponds to row 301 of the second input. Press <b>−</b> to restore it. The second join, near the whale, still overlaps by 176 px.','从第 1 行开始数，漏掉的是长图的<b>第 717 行</b>，对应第二张截图的第 301 行。按减号把它补回来。点右箭头，座头鲸附近的第二处重叠依然是 176 像素。')),
        h(t('Check the height without the bars','再算一遍正文高度')),
        p(t('Each screenshot has a 68 px header and a 44 px footer. Its body is 760 − 68 − 44 = 648 px tall. Uncheck <b>Keep the first header and last footer</b>. The body measures <b>648 × 3 − 232 − 176 = 1536</b> px. Add the outer bars once to get 1648 px.','每张都有 68 像素的顶栏和 44 像素的底栏，正文高度是 760 − 68 − 44 = 648 像素。取消勾选「保留首张顶栏和末张底栏」，正文应为 <b>648 × 3 − 232 − 176 = 1536</b> 像素。把首尾栏各加回一次，就得到 1648 像素。')),
        h(t('Use the original as a check','用完整原图核对')),
        p(t(zip+'. Unzip the files, select <b>Open images</b> and load only <code>01.png</code>, <code>02.png</code> and <code>03.png</code>, in order. Check the suggested cuts of 68 and 44. Keep the outer bars, then save the PNG. Compare it with <code>whole.png</code>. In this sample all 922,880 pixels match.',zip+'。解压后点「打开图片」，只按顺序载入 <code>01.png</code>、<code>02.png</code> 和 <code>03.png</code>。核对固定栏的 68 和 44 两个数，保留首尾栏并保存 PNG。用压缩包中的 <code>whole.png</code> 作对照，这个例子的 922,880 个像素全部相同。')),
        p(t('For your own screenshots, start with a line of text that appears only once. If letters look doubled in Compare, try a different overlap. Blank areas and repeating lists may need a manual choice.','拼自己的截图时，先找一句只出现一次的话。如果叠图时文字出现重影，就调整重叠高度。遇到大段空白或重复列表，请逐一核对接缝。'))
      ].join('')
    }
    case 'five-orange-short': {
      const base=home+'bead-ledger/'
      const sample=(id,label)=>`<a href="${base}?lang=${lang}&amp;sample=${id}">${label} ↗</a>`
      const folder=zh?'../../../':'../../'
      const source=readFileSync(new URL('./data/bead-ledger/five-orange-short.json',import.meta.url),'utf8')
      const save=`<a download="five-orange-short.json" href="${folder}data/bead-ledger/five-orange-short.json">${t('Download the saved pattern','下载橘猫存档')} · JSON</a>`
      const pdf=(name,label)=>`<a href="${base}${name}.pdf">${label} · PDF ↗</a>`
      return [
        '<template id="tabby-project">'+escape(source)+'</template>',
        h(t('Count by color','先按颜色分一分')),
        p(t(save+'. In '+sample('cat','Bead Ledger')+', choose <b>Open project</b> and select <code>five-orange-short.json</code>. Choose <b>Check stock</b> to see the quantities you had before starting.',save+'。在'+sample('cat','拼豆工作台')+'里点「打开存档」，选中 <code>five-orange-short.json</code>。点「核对库存」，查看开工前每种颜色各有多少颗。')),
        table([t('Color','色号'),t('Need','用量'),t('On hand','开工库存'),t('Buy','补货')],[
          ['A','188','208','0'],
          [t('B · Orange','B · 橘色'),'154','149','<b>5</b>'],
          [t('C to I','C 至 I'),'268','268','0'],
          [t('Total','合计'),'610','625','<b>5</b>']
        ]),
        p(t('Tap <b>B</b> in the list. The highlighted patches all use orange. The 20 spare A beads cannot fill those spaces without changing the picture. You need <b>154 − 149 = 5</b> orange beads. Tap B again to see the whole cat.','在清单里点一下 <b>B</b>，亮起来的格子都需要橘色。把富余的 20 颗 A 填进去会改变图案。要保留原图，需要再补 <b>154 − 149 = 5</b> 颗橘色。再点一下 B 看全图。')),
        h(t('Buy five, then mark one','补齐 5 颗，再拼 1 颗')),
        p(t('Change B from 149 to 154. All nine colors now have enough. Choose <b>Done</b>, then <b>Mark</b>. The first three beads on the top row are already marked. Tap the next occupied square on the same row. Progress goes from <b>3 / 610</b> to <b>4 / 610</b>.','把 B 的开工库存从 149 改成 154，9 种颜色就都够了。点「完成」，再选「标记」。第一行最左边的 3 颗已经标好，点同一行接下来的第一颗豆子。进度从 <b>3 / 610</b> 变成 <b>4 / 610</b>。')),
        p(t('The stock check compares the full design with your starting supply. Marking beads only changes how much work remains. Use <b>Save project</b> to keep the new quantities and marks.','备料时用整张图的用量和开工时的库存比较。标记已拼的格子只改变剩余工作量。点「保存进度」，把新库存和标记一起存下来。')),
        h(t('Print one board or two','一块板和两块板怎么打')),
        p(t('The '+pdf('cat-en','tabby chart')+' fits on one 29 × 29 board. Use the letters to tell similar colors apart. Count squares on your board, as print scaling can change the spacing.','这份'+pdf('cat-zh','眨眼橘猫图纸')+'只用一块 29 × 29 的拼板。颜色相近时按字母区分。打印时纸面间距可能会变，请对着底板数格子。')),
        p(t('Open the '+sample('coast','sunset beacon')+' and choose 29 × 29 boards. Its 58 columns split into A1 and B1. Each board uses 807 beads. The '+pdf('lighthouse-zh','Chinese printout')+' has an overview and one page per board. For a smaller project, try the '+sample('cherry','202-bead cherries')+'.','打开'+sample('coast','落日灯塔')+'，选择 29 × 29 拼板。58 列正好分成 A1 和 B1，每块各用 807 颗。'+pdf('lighthouse-zh','灯塔图纸')+'有一页总览和两页分板图。想先拼个小图案，也可以试试只用 202 颗的'+sample('cherry','双生樱桃')+'。'))
      ].join('')
    }
    case 'five-mondays': {
      const loadPlan=(start,open,close,label)=>{
        const query=new URLSearchParams({
          date:'2027-03-08',time:start,zones:'America/New_York,Europe/London,Asia/Shanghai',
          weeks:'5',duration:'45',fold:'earlier',open:String(open),close:String(close)
        })
        return `<a href="${escape(home+tool.id+'/?lang='+lang+'#'+query)}">${label} ↗</a>`
      }
      return [
        h(t('Check the next five Mondays','先看连续五个周一')),
        p(t('The first call starts at 14:00 in London. Book that same room for 14:00 every Monday and you will miss two meetings. Open <b>Show offsets</b> and read across the two highlighted dates.','第一次开会，伦敦是下午两点。如果每周一都订两点的会议室，就会错过两场。点「显示 UTC 偏移」，对照下面两次变化。')),
        table([t('Date in 2027','2027 年'),t('New York','纽约'),t('London','伦敦'),t('Shanghai','上海')],[
          [t('Mar 8','3 月 8 日'),'09:00','14:00','22:00'],
          [t('Mar 15','3 月 15 日'),'09:00','<b>13:00</b>','<b>21:00</b>'],
          [t('Mar 22','3 月 22 日'),'09:00','13:00','21:00'],
          [t('Mar 29','3 月 29 日'),'09:00','<b>14:00</b>','21:00'],
          [t('Apr 5','4 月 5 日'),'09:00','14:00','21:00']
        ]),
        p(t('By March 15, New York has moved from UTC−05:00 to UTC−04:00. Its 09:00 meeting now starts at 13:00 UTC. London still uses UTC until its own switch. By March 29, London is on UTC+01:00. Shanghai stays on UTC+08:00 throughout.','3 月 15 日，纽约已经从 UTC−05:00 切到 UTC−04:00。当地上午九点改为世界时 13:00，伦敦还在用世界时。到 3 月 29 日，伦敦也进入夏令时，变成 UTC+01:00，开会时间就回到了两点。上海始终是 UTC+08:00。')),
        h(t('Count the last 45 minutes','别漏算最后 45 分钟')),
        p(t('Start with '+loadPlan('09:00',480,1200,'08:00–20:00 in every city')+'. Press <b>Compare times</b>. The first Monday alone rules out every option. When New York reaches 08:00, Shanghai is already at 21:00.','先要求'+loadPlan('09:00',480,1200,'三地都在 08:00 到 20:00 开完会')+'。点「比较时间」。只看第一个周一就知道为什么排不开，纽约刚到早上八点，上海已经是晚上九点。')),
        p(t('Now try '+loadPlan('09:00',420,1260,'07:00–21:00')+'. On March 8 the earliest start in New York is 07:00. Shanghai needs to start by 20:15, so New York has until 07:15. Only <b>07:00</b> lands on a half hour.','再试'+loadPlan('09:00',420,1260,'放宽到 07:00 至 21:00')+'。3 月 8 日，纽约最早 07:00 能开会。上海最迟 20:15 就得开始，对应纽约 07:15。这个区间里，整点或半点的选择只有 <b>07:00</b>。')),
        p(t('Open '+loadPlan('07:00',420,1260,'the five-week answer')+'. Shanghai finishes at 20:45 on March 8 and 19:45 on the other four Mondays. Change the duration to 61 minutes and repeat the comparison. Even 07:00 now finishes one minute late that first week.','打开'+loadPlan('07:00',420,1260,'调整后的五周排期')+'。上海第一周 20:45 结束，之后四周都是 19:45。把会议时长改成 61 分钟再比较，第一周哪怕 07:00 开始，也会晚一分钟结束。')),
        h(t('Share the checked schedule','分享核对过的时间表')),
        p(t('Save a PNG for the team or export five UTC events. Recheck time zone rules on your device before importing. Each export uses new IDs, so import the calendar only once.','可以把五周时间表保存为图片，也可以导出五个 UTC 日历事件。导入前请在设备上核对时区规则。每次导出的编号不同，同一份安排只需导入一次。'))
      ].join('')
    }
    case 'count-tokens-once': {
      const sample=(name,label)=>`<a href="${home}token-receipt/?lang=${lang}&amp;sample=${name}">${label} ↗</a>`
      return [
        h(t('Which columns can you add?','哪些列可以相加？')),
        p(t('Imagine a usage export with four columns. Add all four and the spreadsheet reports 19,400 tokens. The last two columns describe subsets of the first two.','假设用量表里有下面四列。对整行求和会得到 19,400。看一眼字段的层级，后两列其实在前两列里面。')),
        table([t('Input','输入'),t('Output','输出'),t('Cache reads','缓存读取'),t('Reasoning','推理')],[['10,000','1,000','8,000','400']]),
        p(t('Cross out the 8,000 reads already in input and the 400 reasoning tokens already in output. The total is <b>10,000 + 1,000 = 11,000</b>. The extra 8,400 tells you about the spreadsheet formula. Only a provider statement can tell you what you paid.','先划掉已经计入输入的 8,000 个缓存读取，再划掉已经计入输出的 400 个推理 token。总量为 <b>10,000 + 1,000 = 11,000</b>。多出的 8,400 说明求和公式算重了，实际扣款还要看账单。')),
        h(t('Keep cache reads when pricing','算费用时要保留缓存读取')),
        p(t('Expand <b>Cost breakdown</b>. At fictional rates of $2 for ordinary input, $0.50 for reads and $6 for output per million tokens, the three costs are $0.004, $0.004 and $0.006. The receipt adds up to <b>$0.014</b>.','展开「查看分项费用」。普通输入、缓存读取、输出的虚构单价分别为每百万 2、0.5、6 美元。对应的三笔费用是 0.004、0.004、0.006 美元，小票合计 <b>0.014 美元</b>。')),
        p(t('Change the read rate from 0.5 to 0. The amount drops to $0.010 while the count stays at 11,000. Clear the rate instead and the amount disappears until you enter a price.','把缓存读取单价从 0.5 改成 0，费用降至 0.01 美元，总数仍是 11,000。再把单价删空，小票会等你补齐价格才显示金额。')),
        h(t('Where did the other 8,000 go?','另一个输入字段为什么少了 8,000？')),
        table([t('Open sample','打开示例'),'input_tokens',t('Read + write','读取 + 写入'),t('Full input','输入总量')],[
          [sample('responses','Responses'),'10,000','6,000 + 2,000','10,000'],
          [sample('messages','Messages'),'2,000','6,000 + 2,000','10,000']
        ]),
        p(t('Responses includes the cache in its input field. Messages gives ordinary input separately, so add both cache counts. With the sample rates each receipt shows $0.01875. Check the field definition before combining exports from different APIs.','Responses 已把缓存算进输入。Messages 单列普通输入，要再加上缓存读取和写入。按内置示例单价，两张小票都是 0.01875 美元。合并不同接口的导出表之前，先核对输入字段的含义。')),
        h(t('Find the one row you can price','找出唯一能计价的一行')),
        p(t('Open '+sample('review','Bad rows')+'. Row 2 repeats an ID. Row 3 omits its cache read count. Row 4 reports 12 reads in just 10 inputs. Only row 1 can be priced. Look for <code>complete: false</code> in the downloaded JSON before using a subtotal.','打开'+sample('review','异常行')+'。第 2 行重复了 ID，第 3 行缺少缓存读取量，第 4 行只有 10 个输入却命中了 12 个。只有第 1 行能计价。下载 JSON 后留意 <code>complete: false</code>，这时的小计只覆盖部分记录。'))
      ].join('')
    }
    case 'redact-a-screenshot':
      return [
        h(t('Keep the evidence in view','留下复现问题的线索')),
        p(t('Open the sample. The first arrow points to <b>Run again</b>. The second marks <b>413 Content Too Large</b>. You can see that the 29.8 MB archive is 4.8 MB over the limit without seeing who ran the build.', '打开示例。编号 1 指向 <b>Run again</b>，编号 2 指向 <b>413 Content Too Large</b>。仅凭 29.8 MB 和 25 MB 这两个数字就能算出超了 4.8 MB，排查时用不到提交人的邮箱。')),
        h(t('Try moving the mask','试着拖动遮挡块')),
        p(t('With <b>Move</b> selected, drag the first mask down. The fictional email reappears. Choose <b>Undo</b> to cover it. The editor keeps the original in memory so you can adjust the marks. Share the finished PNG and keep the editing session private.', '选择「移动」，向下拖动第一个黑块，虚构邮箱又会出现。点击「撤销」重新遮住它。编辑器在内存中保留原图，方便调整标注。分享时请附上最终的 PNG，录屏可能暴露被遮住的内容。')),
        p(t('Try loading the sample again while you still have an edit to undo or redo. Choose <b>Keep editing</b> or press Esc. Check that your marks and history remain. A downloaded PNG cannot restore those editable layers.','在还可以撤销或重做时，再点一次「示例」。选「继续编辑」或按 Esc，检查刚才的标注和操作记录是否还在。下载的 PNG 无法还原可编辑的标注。')),
        h(t('Check the actual file','核对成图')),
        p(t('Select <b>Review PNG</b>. Inkveil draws opaque masks last, creates a flat PNG and opens that file again. It checks each selected pixel for the same solid color at full opacity. Overlapping pixels count once.', '点击「检查 PNG」。Inkveil 在最上层画实心遮挡块，合成一张 PNG，再重新打开这个文件，检查遮挡区域的每个像素是否都是完全不透明的同一种颜色。两块重叠时，相交部分只算一次。')),
        table([t('Mask','遮挡区域'),t('Size','尺寸'),t('Pixels','像素数')],[
          [t('Email','邮箱'),'300 × 37','11,100'],
          [t('Preview URL','预览网址'),'374 × 37','13,838'],
          [t('Total','合计'),t('No overlap','互不重叠'),'24,938']]),
        p(t('Zoom to <b>100%</b>. Inspect all four edges, the address bar, browser tabs and avatars. The count only covers the rectangles you drew. When you are satisfied, download <code>inkveil.png</code>.', '切到 <b>100%</b>，仔细查看遮挡块四周、地址栏、浏览器标签和头像。核验只覆盖选中的矩形，漏选的文字仍然可见。确认后下载 <code>inkveil.png</code>。'))
      ].join('')
    case 'repo-size-map':
      return [
        h(t('Follow the largest block','沿着最大的色块点进去')),
        p(t('Open the <b>tide-atlas</b> sample. Repo Loom draws a rectangle for each file or folder. The area represents its share of the bytes in the current view. Choose <b>atlas/</b>, the largest rectangle. The view now covers 26 files, down from 185.','打开内置示例 <b>tide-atlas</b>。每个色块代表文件或目录，面积表示它占当前视图总字节数的比例。点击最大的 <b>atlas/</b>，顶部的文件数从 185 变成了 26。')),
        table([t('Location','范围'),t('Files','文件数'),t('Bytes','字节数')],[['tide-atlas','185','31,340,487'],['atlas/','26','11,560,823'],['atlas/reefs/','16','8,818,659']]),
        h(t('What changed in the calculation?','占比的分母变了')),
        p(t('The 16 files under <code>reefs/</code> account for <b>76.3%</b> of <code>atlas/</code>. Divide the same 8,818,659 bytes by 31,340,487 and you get <b>28.1%</b> of the entire project. Use the byte counts for this calculation. The displayed percentages are rounded.','<code>reefs/</code> 的 16 个文件一共 8,818,659 字节。除以 <code>atlas/</code> 的 11,560,823，结果是 <b>76.3%</b>。改用整个项目的 31,340,487 作分母，结果是 <b>28.1%</b>。画面上的百分比经过四舍五入，复算时用字节数更准确。')),
        h(t('Share one folder','只分享一个目录')),
        p(t('While inside <b>atlas/</b>, choose <b>Export</b> and check <b>Hide all file and folder names</b>. Select <b>Save SVG</b>. Place the image next to README.md and copy the Markdown. The map still shows sizes, proportions and file counts. Check them before sharing.','停在 <b>atlas/</b>，点「导出」，勾选「隐藏所有文件名与目录名」，再点「下载 SVG」。把图放到 README.md 旁边，复制面板里的 Markdown。图里仍能看到大小、占比和文件数，分享前记得检查。')),
        h(t('Try changing just one number','改一个数字看看')),
        p(t('These three fictional files group the same bytes into three totals. Choose <b>Import list</b>, paste the JSON and build the map. Change the size of <code>rest.bin</code> to 0 and rebuild. The share of <code>reefs.webp</code> inside <code>atlas/</code> stays at 76.3%. Now its share of the whole project is also 76.3%.','下面把相同的字节数归成三个虚构文件。点「导入清单」，粘贴 JSON 后生成图。再把 <code>rest.bin</code> 的大小改为 0，重新生成。<code>reefs.webp</code> 在 <code>atlas/</code> 里仍占 76.3%，它在整个项目里的占比也变成了 76.3%。')),
        block('inventory.json',examples[tool.note]),
        p(t('For your own data, choosing a folder can include untracked and ignored files. To measure only Git-tracked working files, run <code>node cli.cjs --git ../my-project</code> from the Repo Loom source. Both methods measure logical file bytes and exclude Git history.','换成自己的项目时，直接选目录可能会计入未跟踪和已忽略的文件。只想统计 Git 跟踪的工作文件，可在 Repo Loom 源码目录运行 <code>node cli.cjs --git ../my-project</code>。两种方式都按文件字节数计算，均不包含 Git 历史。'))
      ].join('')
    case 'git-diff-card':
      return [
        h(t('Start with two changes in one file','同一个文件里有两处修改')),
        p(t('Copy the entire sample below. Open Patch Reel and replace the contents of <b>Unified diff</b> with it. Keep the leading spaces. The editor should show <b>1 file · 2 hunks</b>.','复制下面的完整补丁。打开 Patch Reel，选中「代码补丁」框里的全部内容，再粘贴替换。保留行首空格，编辑器会显示「1 个文件 · 2 个片段」。')),
        block('clock.diff',examples[tool.note]),
        h(t('Pick the change that fixes the clock','选出修正时间的那一段')),
        p(t('A hunk groups nearby edits. The first hunk changes the label from “Time” to “Local time”. In <b>Hunk</b>, select <b>2 / 2</b>. Look for <code>padStart(2, "0")</code>. It pads a single minute digit with a zero, so five past nine reads <code>9:05</code>.','一个片段包含位置相近的改动。第一段把 “Time” 改成 “Local time”。在「改动片段」里选 <b>2 / 2</b>，找到 <code>padStart(2, "0")</code>。它会在个位数分钟前补一个零，这样九点零五分就显示为 <code>9:05</code>。')),
        p(t('Set <b>Card title</b> to <code>9:5 → 9:05</code>. Clear <b>Show path</b>. The filename <code>src/clock.js</code> disappears from the card and the Markdown alt text. It remains visible in the editor. Check the code and title for private information before sharing.','把「卡片标题」改为 <code>9:5 → 9:05</code>。取消勾选「显示路径」，卡片和 Markdown 替代文字里就看不到 <code>src/clock.js</code> 了。编辑区仍显示文件名。分享前记得检查代码和标题里是否有敏感信息。')),
        h(t('Put the PNG next to your README','把图片和 README 放在一起')),
        p(t('Click <b>Save PNG</b>. The image should be 2400 × 1266 pixels with two additions, one deletion and two unchanged lines. Save it in the same folder as your README and use <b>Copy Markdown</b>. If your browser renames the file, update the reference.','点击「下载 PNG」。图片尺寸为 2400 × 1266 像素，能看到新增 2 行、删除 1 行，还有 2 行原样保留。把图片放进 README 所在的目录，点击「复制 Markdown」再粘贴到 README 里。如果浏览器给文件改了名，记得同步修改引用。'))
      ].join('')
    case 'podcast-chapters':
      return [
        h(t('Mark a chapter without playing the track','音频暂停时也能打点')),
        p(t('Open Cuefold. The built-in sample <b>Low Tide Radio</b> has four chapters and starts paused at <code>00:14.250</code>. Press <b>M</b> or click <b>Add chapter</b>. The count rises to five. The new chapter is third in the list, between <i>A buoy answers</i> and <i>Turning tide</i>.','打开 Cuefold，内置示例曲 <b>Low Tide Radio</b> 有四章，播放位置停在 <code>00:14.250</code>。按 <b>M</b> 或点击「添加章节」。总数变成五章，新章排在第 3 行，前面是 <i>A buoy answers</i>，后面是 <i>Turning tide</i>。')),
        h(t('Move the start by 750 milliseconds','把起点往后移 750 毫秒')),
        p(t('In row 3, enter <b>Harbor Lights</b> as the chapter title and press Enter. Set the start time to <code>00:15</code> and press Enter again. Choose <b>WebVTT</b> and find these two lines in the preview.','在第 3 行把章节标题改成 <b>Harbor Lights</b>，按回车确认。把开始时间改为 <code>00:15</code>，再按一次回车。切换到 <b>WebVTT</b>，在预览里找到下面两行。')),
        block(t('Excerpt from cuefold.vtt','cuefold.vtt 节选'),examples[tool.note]),
        h(t('Check the next marker','看下一章从哪里开始')),
        p(t('Each chapter ends when the next one starts. <i>Turning tide</i> still starts at 18 seconds, so <i>Harbor Lights</i> lasts exactly three seconds. The final chapter ends with the track at 36 seconds. Click <b>Download</b> to save all five chapters.','每一章都在下一章开始时结束。<i>Turning tide</i> 仍从第 18 秒开始，所以 <i>Harbor Lights</i> 正好持续 3 秒。最后一章跟着音轨在第 36 秒结束。点击「下载」即可保存全部五章。')),
        p(t('To resume editing later, switch to <b>Project</b> and download the JSON. Keep the original recording. Reopen the audio, choose <b>Import</b>, review the preview and click <b>Replace chapters</b> to restore the project.','想下次接着改，切换到「工程」并下载 JSON。音频需单独保留。下次先打开原音频，点「导入章节」，核对预览后点「替换章节」恢复工程。')),
        h(t('Paste a running order','从节目单批量加入章节')),
        p(t('Choose <b>Paste notes → Try a sample</b>. Change the third time to <code>00:09</code>. Click the duplicate warning to select the line. Cancel to keep your edit, or restore <code>00:15.250</code> and replace all chapters in one undoable step.','点「粘贴笔记 → 填入示例」，将第三行时间改为 <code>00:09</code>，点重复时间提示可选中原文。点「取消」保留当前编辑，或改回 <code>00:15.250</code> 再替换章节。整次替换可以一次撤销。'))
      ].join('')
    case 'blind-review':
      return [
        h(t('Start with one promise','先找出一句不能改的承诺')),
        p(t('Try the four pairs before watching the video if you want to vote independently. The positions can change each time you start. Choose by meaning, even when your screen looks different.','想自己投票，可以先打开四题盲评，再看视频。每次开始时两份回答的位置可能变化，按内容选择即可。')),
        block(t('The first prompt','第一题的原始要求'),'Rewrite this for a customer in one sentence. The parcel arrives before noon on Friday.'),
        p(t('Which sentence would you send? Record your reason in the note field before voting. Once you vote, Prompt Race opens the next pair.','哪句可以直接发给客户？先把判断依据写进备注，再投票。投完一票，页面会自动打开下一题。')),
        '<details class="key"><summary>'+t('Check the reasoning behind these four votes','展开查看视频里四次选择的理由')+'</summary>'+
        table([t('Pair','题目'),t('Decision','选择依据'),t('Outcome','结果')],[
          [t('Delivery','送达时间'),t('Keep Friday. “Next week” changes the promise.','保留周五。“下周”改变了原定日期。'),'Alder'],
          [t('Returns','退货条款'),t('Allow a return request within 30 days. A guaranteed refund goes further.','允许在 30 天内申请退货。保证退款超出了要求。'),'Birch'],
          [t('Ferry','渡轮'),t('Both keep 9 pm. This reviewer had no style preference.','两边都保留了晚上九点。评审人暂时拿不准更喜欢哪种写法。'),t('Skip','跳过')],
          [t('Summary','摘要'),t('Both say “Fog delays ferry.”','两边都是 “Fog delays ferry.”。'),t('Tie','平局')]
        ])+'</details>',
        h(t('Keep ties and skips separate','分清平局与跳过')),
        p(t('Use the case list to revisit your notes. Choose <b>Lock &amp; reveal</b> once you have a decision for each pair. In this example Alder and Birch each win once. One pair was judged equal and one was left undecided. A different reviewer may reasonably choose a different tone for the ferry announcement.','用题目列表回看备注，四题都有选择后点「锁定并揭晓」。视频里 Alder 和 Birch 各赢一题。一题判为同样好，一题没有作出判断。对渡轮广播的语气有偏好时，你也可以投出不同的一票。')),
        h(t('Use your own pairs','换成自己的回答')),
        p(t('Start with two JSONL files. Give each question the same ID and prompt on both sides, and put each answer in <code>output</code>. These two files each contain one line.','准备两份 JSONL。每题的 ID 和提示词保持一致，回答填在 <code>output</code> 里。下面两份文件各有一行。')),
        block('a.jsonl','{"id":"gate","prompt":"Repeat the gate number D4.","output":"Gate D4."}'),
        block('b.jsonl','{"id":"gate","prompt":"Repeat the gate number D4.","output":"Gate B4."}'),
        p(t('Use <b>Save progress JSON</b> before closing the tab and <b>Open review JSON</b> to resume. Keep this file private. It contains names, assignments, full answers and notes in plain text.','关掉网页前点「保存进度 JSON」，下次从「打开盲评 JSON」继续。请妥善保管这个文件，里面用明文保存了组名、位置分配、完整回答和备注。')),
        h(t('Share only the counts','只分享统计数字')),
        p(t('After revealing the votes, use <b>Save SVG</b> or <b>Save Markdown</b> to share a summary. A and B correspond to the original inputs. In the example all four rows show 1 / 4. In a small review, the counts may still reveal individual choices. Keep the full JSON to reopen the review.','揭晓后点「下载 SVG」或「下载 Markdown」。A 和 B 对应原始导入顺序。按本例投票，四行数字都是 1 / 4。题数很少时，别人仍可能从票数推断个人选择。要恢复评审，请另存完整 JSON。'))
      ].join('')
    case 'compare-git-years':
      return [
        h(t('Give both years the same cutoff','让两年用同一个截止日')),
        p(t('Open <b>Compare</b> with the built-in dates. Set A to 2025 and B to 2026. Enter <code>09-30</code> in the cutoff field. The window includes both January 1 and September 30. Each side now covers 273 calendar days.','用示例数据打开「年度对照」。A 面选 2025 年，B 面选 2026 年，截止日填 <code>09-30</code>。两边都包含 1 月 1 日和 9 月 30 日，共 273 个日历日。')),
        p(t('Move the slider to June 24. Both sides have three commits. Read the numbers below the records to see how the rest of the year differs.','把滑块移到 6 月 24 日，两年都是三次提交。再看唱片下方的统计，找出其余日期累计起来的差距。')),
        table([t('Jan–Sep','1 至 9 月'),'2025','2026',t('Change','变化')],[
          [t('Commits','提交次数'),'690','698','+8'],
          [t('Active days','活跃天数'),'176','196','+20'],
          [t('Longest streak','最长连续天数'),'11','15','+4']
        ]),
        p(t('Both records use one scale. The second year has 20 more active days, even though the commit counts differ by only eight. A count says little about the size or value of a change.','两张唱片按同一尺度刻纹。第二年只多了八次提交，却多了二十个活跃日。提交次数很难说明改动的规模或价值。')),
        h(t('Try a leap year','试试闰年')),
        block(t('Daily totals','逐日提交数'),'2024-02-29,5\n2024-03-01,4\n2025-03-01,2'),
        p(t('Replace the example dates with these three lines. Choose 2024 and 2025 through <code>03-01</code>. February 29 shows a dash in 2025. March 1 still lines up, and the totals are nine and two.','把日期换成这三行，选择 2024 年和 2025 年，截止日设为 <code>03-01</code>。2025 年在 2 月 29 日的位置显示横线。两年的 3 月 1 日依然对齐，累计提交分别为九次和两次。')),
        h(t('Save the image and the dates','保存图片与统计口径')),
        p(t('Download the 2880 × 1640 PNG for a post, or save the SVG beside your README and copy the generated Markdown. Keep the cutoff in the caption. If your history stops midway through a month, set that date yourself. A quiet day and a missing export can look identical.','下载 2880 × 1640 的 PNG，或将 SVG 放在 README 旁边，再复制生成的 Markdown。图注里保留截止日期。如果只导出了半个月的数据，请手动填上最后覆盖的日期。没有提交和缺少导出记录会看起来一样。')),
        block(t('From the Commit Vinyl source folder','在 Commit Vinyl 源码目录运行'),t('node cli.cjs --sample --compare 2025 --year 2026 --through 09-30 --theme lagoon --title "Tide Radio" --out pair.svg','node cli.cjs --sample --zh --compare 2025 --year 2026 --through 09-30 --theme lagoon --title "潮汐电台" --out pair.svg'))
      ].join('')
    case 'share-sse-timing':
      return [
        h(t('Step back one event','先往回退一个事件')),
        p(t('The demo opens at event 20. Step back to event 19, then forward again. The previous event arrived 2,561 ms after the first recorded event. The next arrived at 3,381 ms.','示例打开时停在第 20 个事件。退到第 19 个，再前进一次。前一个事件在首条记录之后 2,561 毫秒到达，后一个事件在 3,381 毫秒到达。')),
        block(t('Time between arrivals','相邻事件的时间差'),'3,381 ms − 2,561 ms = 820 ms'),
        h(t('When did the next word appear?', '下一个字是何时出现的？')),
        p(t('In the Chinese sample, event 20 contains only line breaks. Jump between <b>#19</b> and <b>#21</b> beside Longest text pause. In English, the blank event is number 19. Jump between <b>#18</b> and <b>#20</b> instead.','中文示例第 20 个事件只有换行。点击「最长文字停顿」旁的 <b>#19</b> 和 <b>#21</b> 查看两端。英文版的空白出现在第 19 个事件，选择 <b>#18</b> 和 <b>#20</b> 就能复核。')),
        table([t('Sample','示例'),t('Text events','文字事件'),t('Time between words','文字停顿')],[
          [t('Chinese','中文'),'19 → 21','3,574 − 2,561 = <b>1,013 ms</b>'],
          [t('English','英文'),'18 → 20','3,381 − 2,486 = <b>895 ms</b>']
        ]),
        p(t('Choose <b>Issue report</b>. Green marks the first text. Orange shows the longest interval between events. The blue bracket in version 1.3 shows the longest interval between text updates that include a non-whitespace character. These are arrival times in the capture. Screen rendering can add its own delay.','打开「脱敏报告」。绿色标出首段文字，橙色表示最长事件间隔。1.3 版新增的蓝色标线显示两次含非空白字符的文字更新之间最长的一段时间。这些时间以记录中的到达时刻为准，屏幕渲染还可能引入额外延迟。')),
        table([t('Demo','示例'),t('Events','事件数'),t('First text','首段文字'),t('Duration','记录时长')],[
          [t('Chinese','中文'),'38','310 ms','6,106 ms'],
          [t('English','英文'),'43','310 ms','6,881 ms']
        ]),
        p(t('The video uses the Chinese sample. The English reply breaks into more events. Both samples share the same 820 ms interval between events 19 and 20. Time before the first event is unknown.','视频采用中文示例。英文示例拆成了更多事件。两版从第 19 到第 20 个事件都相隔 820 毫秒。第一条记录之前的等待时间未知。')),
        h(t('Pick an attachment','挑选要分享的附件')),
        p(t('Use <b>Save timeline PNG</b> for the image or <b>Save .md</b> for the table. Both exclude prompts, answers, file names, model names and raw errors. Inspect the timing and counts before sharing. <b>Save .txt</b> includes the full reply.','用「保存时间轴 PNG」下载图片，或用「保存 .md」下载表格。两者都省去了提示词、回答、文件名、模型名和原始报错。分享前请确认时间和统计可以公开。「保存 .txt」会包含完整的回复。')),
        h(t('Give the reader a way to check','让别人也能核对')),
        block(t('A short report for this fictional sample','可复用的虚构示例说明'),t('First text at +310 ms. Longest gap 820 ms between events 19 and 20. Measured from the first observed event. Cause unknown.','从首条记录起算，310 毫秒后收到首段文字。最长间隔 820 毫秒，出现在第 19 和第 20 个事件之间。原因待查。')),
        p(t('Change one event time in a fictional capture and reopen the report. If a timestamp is missing or moves backwards, the replay uses simulated timing. Keep that distinction in the report.','可以用虚构记录改动一个到达时间，再打开报告。如果时间戳缺失或倒退，回放会改用模拟计时。记录问题时请保留这项说明。'))
      ].join('')
    case 'ignore-moving-pixels':
      return [
        h(t('Check the four marks','先找出四处变化')),
        p(t('Load the example and leave the color threshold at zero. The ticket button changed color, the departure pier gained an underline and two small squares appeared. Select region 4 to zoom in on the 21 × 21 status indicator in the top right.','载入示例，把色差阈值设为 0。船票的按钮换了颜色，出发地多了一条下划线，画面上还多了两个小方块。点第 4 个区域，放大右上角的状态灯。')),
        p(t('Choose the zoom percentage to fit the image again. Expand <b>Enter an ignore box by coordinates</b>, enter the values below and add the box. You can also drag to mark an area.','点击缩放百分比恢复全图。展开「按坐标添加忽略区域」，填入下表的数值，点「添加区域」。也可以选择「框选忽略」，直接拖出矩形。')),
        table(['X','Y',t('Width','宽度'),t('Height','高度')],[['856','135','21','21']]),
        h(t('What should change?','该少掉多少像素？')),
        p(t('Coordinates start at the top left. The box includes columns 856 through 876 and rows 135 through 155. All 441 pixels in the box changed. The count of changed pixels and the count of compared pixels should both fall by 441. The three other edits stay visible.','坐标从左上角起算。矩形包含第 856 至 876 列和第 135 至 155 行。这里的 441 个像素都发生了变化，因此变化像素数和比较像素数各减少 441。其余三处仍然可见。')),
        block(t('Compared pixels','参与比较的像素数'),'1104 × 684 = 755136\n755136 − 21 × 21 = 754695'),
        p(t('The status indicator is expected to change. Leave the button in the comparison if its color matters. Raising the threshold would also hide small differences elsewhere.','如果允许状态灯变化，只排除这个方块。按钮颜色需要验收时就保留它。调高全局阈值也会隐藏别处的细微色差。')),
        h(t('Choose what to share','选择分享内容')),
        p(t('Switch to <b>Outline</b> to preview the PNG. It contains only the edges of changed shapes. Text might still be recognizable, so inspect the preview before sharing. For a reproducible comparison, check the <code>ignore</code> array in JSON or reuse the CLI options from the Markdown report.','切到「轮廓」预览 PNG。导出图只画变化的边缘，部分文字仍可能被认出，分享前先检查预览。需要复现时，可查看 JSON 中 <code>ignore</code> 数组里的坐标，或复用 Markdown 里的命令行参数。')),
        block(t('Options for the ticket example','船票样例对应参数'),'--threshold 0 --ignore 856,135,21,21')
      ].join('')
    case 'optional-or-null':
      return [
        h(t('Look inside the crew list','先看船员名单')),
        p(t('Open the ferry example and select <code>$.crew[].role</code>. Click <b>#1[1]</b> to find Kai, the second crew member of the first arrival. Kai has a name but no role field. Click <b>#2[0]</b> to find Jin. That field exists and its value is null.','打开渡轮示例，选择 <code>$.crew[].role</code>。点 <b>#1[1]</b> 找到第一趟船的第二名船员 Kai。这条记录只有姓名，缺少 role 字段。再点 <b>#2[0]</b> 找到 Jin。这次字段存在，值为 null。')),
        block(t('Four arrivals · JSONL','四份到港记录 · JSONL'),examples[tool.note]),
        table([t('Crew member','船员'),t('Has role?','含 role 字段'),t('Observed value','观察到的值')],[['Ada',t('Yes','是'),'“pilot”'],['Kai',t('No','否'),'—'],['Jin',t('Yes','是'),'<code>null</code>'],['Liv',t('Yes','是'),'“guide”']]),
        p(t('The third arrival has an empty list. It contributes zero crew members, so it cannot add a missing role. There are four people in total. The field occurs three times, once with a null value.','第三趟船的名单是空数组，没有船员，也就没有人缺少职位。四名船员中有三人的记录含 role 字段，其中一个值为 null。')),
        h(t('Change one fact at a time','每次只改一处')),
        block('TypeScript','role?: string | null;'),
        p(t('In <b>Edit samples</b>, add <code>,"role":"mate"</code> after <code>"Kai"</code> inside the first line. Select <b>Generate</b>. Every person now has the field, so the question mark disappears. Jin still needs <code>null</code>. Replace that null with <code>"pilot"</code> and generate again to get <code>role: string</code>.','点「编辑样本」，在第一行的 <code>"Kai"</code> 后、右花括号前加上 <code>,"role":"mate"</code>。点「生成结果」，四个人都填了字段，问号就消失了。Jin 的值仍是 <code>null</code>。把它改为 <code>"pilot"</code> 再生成，结果变成 <code>role: string</code>。')),
        h(t('Check another field','再看另一个字段')),
        p(t('The ticket price <code>fare</code> appears in all four arrivals. Three values are numbers and one is a quoted string. Decide whether your API intends to allow both before using the inferred schema to validate new data.','票价 <code>fare</code> 在四份记录里都有。三个值是数字，一个带引号，是字符串。用生成的 Schema 校验新数据前，请先核实接口约定是否允许这两种类型。'))
      ].join('')
    case 'compare-csv-by-key':
      return [
        h(t('Copy these two small tables','复制两张小表')),
        p(t('Choose <b>Compare files</b> and paste each block into its own panel. In these snapshots both stores sell A-10, so the product code alone cannot identify a row.','打开「对比文件」，把两段内容分别粘贴到前后两个输入框。两家店都卖 A-10，只用商品编号无法唯一确定一条记录。')),
        block(t('Before','变更前'),'SKU,Store,Stock\nA-10,NY,12\nA-10,LA,9'),
        block(t('After','变更后'),'Store,SKU,Stock\nLA,A-10,9\nNY,A-10,14'),
        h(t('Choose a key that survives a stock change','选择库存变化后也能对上的键')),
        p(t('Use <b>Match by</b> to select <b>SKU</b> and <b>Store</b>. Store alone happens to be unique today. That would stop working as soon as a second product arrived. Stock itself changes, so it would be an unreliable key.','在「匹配键」里选中 <b>SKU</b> 和 <b>Store</b>。当前样例里光用门店也能配上，但每家店多卖一种商品就会重复。库存会变化，把它作为键又会导致前后两行匹配不上。')),
        table(['SKU','Store',t('Before','变更前'),t('After','变更后')],[['A-10','NY','12','<ins>14</ins>'],['A-10','LA','9','9']]),
        p(t('Look for one modified row, one unchanged row and no additions or removals. The NY row moved from line 2 to line 3. The two-unit increase is the only value change.','应该看到一行修改、一行不变，新增和删除数都为零。NY 店的记录从第 2 行移到第 3 行，库存增加两件是唯一的数值变化。')),
        h(t('Try the larger example in a terminal','在命令行里试试更大的例子')),
        p(t('The <a href="https://github.com/technology1521/rowshift/archive/refs/heads/main.zip">source ZIP</a> includes two exports with prices and inventory. With Node.js 20+ in the extracted folder, compare the CSV with the reordered TSV.','<a href="https://github.com/technology1521/rowshift/archive/refs/heads/main.zip">源码 ZIP</a> 带有两份含单价和库存的表格。解压后用 Node.js 20 或更高版本在根目录运行下面这条命令，把 CSV 和调整过列序的 TSV 对齐。')),
        block('Rowshift','node cli.cjs examples/before.csv examples/after.tsv --key SKU --key Store --summary-json'),
        p(t('Two rows changed, one was added, one was removed and one stayed the same. Exit code 1 means differences were found. Remove <code>--key Store</code> and four ambiguous rows are excluded. The exit code becomes 3 and <code>complete</code> becomes false.','两条修改，一条新增，一条删除，一条不变。退出码 1 表示发现差异。去掉 <code>--key Store</code> 后，有四行无法唯一定位，退出码变成 3，<code>complete</code> 为 false。')),
        h(t('Check before exporting','导出前再检查')),
        p(t('Use only SKU for the two-store example above. The two rows on each side share the same key. Save JSON and inspect the report. An empty list of changes can still leave four rows unresolved.','用上方两家门店的小样本，只选 SKU。两张表各有两行的键相同。保存 JSON 检查结果，变更列表为空时仍有四行没有完成比对。')),
        block(t('Three fields from the JSON report','JSON 报告中的三个字段'),'{ "complete": false, "excluded": 4, "changes": [] }'),
        p(t('The <code>issues</code> list points to lines 2 and 3 in each file. Add Store back to the key and check that <code>complete</code> becomes true. Now search for NY and export the one change. If a search matches nothing, you must explicitly select <b>All changes</b> to export rows outside the filter.','<code>issues</code> 会指向两个文件中的第 2、3 行。把 Store 加回匹配键，确认 <code>complete</code> 变成 true，再搜索 NY 导出这一处修改。搜索结果为空时，只有明确选择「全部变更」才会导出筛选范围之外的记录。'))
      ].join('')
    case 'lock-a-color':
      return [
        h(t('Sample a pixel','点选一个像素')),
        p(t('Open <b>Citrus coast</b> and select the first swatch. Click an orange in the bowl at the bottom of the illustration. A lock appears. Copy the hex code so you can check it after changing scenes.','打开「柑橘海岸」，选中第一个色块，再点插画底部盘子里的一颗橙子。看到锁定标记后复制色值，方便换图后核对。')),
        h(t('Try the same orange at dusk','试试暮色里的橙色')),
        p(t('Switch to <b>Blue hour</b>. Check that the first swatch still has the same code. The other slots now sample the lake, mountains and sky. Switch between <b>Balanced</b> and <b>Vivid</b> to compare two interpretations of the same photo.','切到「暮色山湖」。第一个色块的色值应该和刚才一致，其余位置会从湖面、山和天空重新提取。切换取色模式，比较同一张图的两种配色。')),
        p(t('The automatic picker reads the whole source, including areas outside the print crop. Click a specific part of the image when that detail matters. Click the lock again when you want to replace the swatch.','自动取色会考虑整张原图，包括海报裁切范围之外的部分。需要某个细节的颜色时，可以直接点选。想让这个色块重新参与自动取色时，再次点击锁定按钮。')),
        h(t('Share the five colors','把五种颜色发给朋友')),
        p(t('Choose five swatches and select <b>Copy palette link</b>. The URL contains just the five hex values after the hash. <a href="https://technology1521.github.io/hueprint/#182F29-396D63-C7DDB2-F5C66A-E7502B">Open a shared example</a>, change the fifth color and export a color card. The recipient can also copy CSS.','将色块数量调到 5 个，点「复制色板链接」。地址中的井号后只有五个 HEX 色值。<a href="https://technology1521.github.io/hueprint/#182F29-396D63-C7DDB2-F5C66A-E7502B">试试收到的配色</a>，改掉第五个颜色，导出一张独立色卡。收件人也能直接复制 CSS。')),
        h(t('Use the palette on a page','把配色用到网页上')),
        p(t('Move the selected color to the first slot and export CSS. Load the downloaded stylesheet first, then add this rule. The accent follows the first swatch.','把保留的颜色移到第一位，导出 CSS。网页先加载下载的样式表，再加下面这条规则。左侧的色条会采用第一个色块。')),
        block('CSS','.photo-caption {\n  border-inline-start: 6px solid var(--color-1);\n  padding-inline-start: 1rem;\n}'),
        p(t('For a square print, choose 1:1 and export a 3000 × 3000 PNG. Check the crop and the caption before closing the tab.','想分享方形海报时，选择 1:1，导出 3000 × 3000 的 PNG。关闭页面前记得核对构图和说明文字。'))
      ].join('')
    case 'year-in-git':
      return [
        h(t('Start with four commits','从四次提交开始')),
        p(t('Paste these dates into <b>Commit dates</b>. Leave <b>Group by UTC</b> off. Select 2026, then move the slider between the first two days.','把下面四行粘贴到「提交日期」，先关闭「按 UTC 分组」。选中 2026 年，拖动滑块看前两天的记录。')),
        block(t('Example history','示例提交时间'),examples[tool.note]),
        p(t('Two commits share January 1. That day gets the longest groove on the 2026 record. Now turn UTC on and inspect each year again.','1 月 1 日有两次提交，是 2026 年刻纹最长的一天。现在勾选「按 UTC 分组」，再分别查看这两年。')),
        table([t('Calendar','日期口径'),'2025','2026'],[[t('Author date','作者当地日期'),'1','3'],['UTC','3','1']]),
        h(t('The line that crosses midnight','跨过午夜的两次提交')),
        p(t('00:20 on January 1 at UTC+08 is 16:20 on December 31 in UTC. The 00:55 commit also moves back a day. Only January 2 remains on the new record. Date-only lines have no offset, so the switch leaves them alone.','东八区 1 月 1 日 00:20 对应 UTC 的 12 月 31 日 16:20。00:55 的那条也会回到前一天，2026 年只剩 1 月 2 日的一条。只有日期的行没有时区信息，切换分组时保持原样。')),
        h(t('Make your own sleeve','制作自己的封面')),
        block(t('Run inside a repository','在 Git 仓库中运行'),'git --no-pager log --format=%aI'),
        p(t('This prints author timestamps for the history reachable from the current commit, including merges. To focus on one contributor, add <code>--author="Your Name"</code>. Git treats the name as a regular expression.','这条命令会输出当前提交所能追溯到的历史中每条记录的作者时间，包含合并提交。要限定某位作者，可加上 <code>--author="Your Name"</code>，Git 会将名字当作正则表达式。')),
        p(t('Choose the year and ink before exporting. The square PNG is 2400 pixels wide. Check the title and activity pattern before sharing.','选好年份和配色后导出。方形 PNG 宽 2400 像素。分享前检查封面标题和活动规律是否适合公开。')),
        h(t('Put a banner on your GitHub profile','把横幅放进 GitHub 主页')),
        p(t('Choose <a href="https://technology1521.github.io/commit-vinyl/?layout=banner#en">README banner</a> for a 3:1 record with a monthly chart. Save the SVG or PNG beside <code>README.md</code>, then choose <b>Copy Markdown</b>. Paste the snippet and commit both files. If you rename the image, update the snippet too.','打开<a href="https://technology1521.github.io/commit-vinyl/?layout=banner#zh">横幅编辑器</a>，把唱片和每月提交数排成 3:1 的长图。下载 SVG 或 PNG，放在 <code>README.md</code> 旁边，然后点击「复制 Markdown」。把代码粘进 README，提交这两个文件。改了图片名也要同步修改代码。'))
      ].join('')
    case 'sse-timing':
      return [
        h(t('Replay a smaller example','把例子缩短到四条事件')),
        p(t('The demo opens on event 20 of a longer example. Choose <b>Import stream</b> and paste these four blocks into the editor. Keep the blank lines between them.','演示链接会停在较长示例的第 20 个事件。打开导入窗口，粘贴下面四段记录。保留段落之间的空行。')),
        block(t('Synthetic SSE stream','模拟 SSE 记录'),examples[tool.note]),
        p(t('Read the two <code>content</code> fields in order. The space before “world” belongs to the second chunk. The recovered text is <b>Hello world</b>.','按顺序读取两个 <code>content</code> 字段。world 前的空格属于第二段，恢复出的文本是 <b>Hello world</b>。')),
        table([t('Event','事件'),t('Arrival','到达时间'),t('Since previous','相邻间隔')],[[t('Role','角色'),'100 ms','—'],['Hello','340 ms','240 ms'],['world','1,160 ms','<b>820 ms</b>'],['[DONE]','1,190 ms','30 ms']]),
        h(t('Three clocks, three questions','三个时间分别说明什么')),
        p(t('The first text arrives 240 ms after the first event. The longest gap is 1,160 − 340 = 820 ms. The captured span is 1,190 − 100 = 1,090 ms. The request start is absent, so this capture alone cannot measure the full wait from sending the request.','从第一条记录到首段文字经过了 240 毫秒。最长停顿为 1,160 − 340 = 820 毫秒。整段记录跨度为 1,190 − 100 = 1,090 毫秒。记录里没有请求发出时刻，无法得知从发出请求起总共等了多久。')),
        p(t('Remove one <code>t_ms</code> comment and import the stream again. Event order survives, but timing becomes simulated. A pause alone cannot tell you whether a model, network or client buffer caused it.','删掉任意一条 <code>t_ms</code> 注释，再导入一次。事件顺序依然可见，时间轴改为模拟。仅凭一段停顿，无法区分模型计算、网络延迟和客户端缓冲。')),
        h(t('Check the same recording in a terminal','在终端里核对同一段记录')),
        p(t('Download and extract the <a href="https://github.com/technology1521/stream-tape/archive/refs/heads/main.zip">source ZIP</a>. Run this command from its root with Node.js 20 or newer.','下载并解压<a href="https://github.com/technology1521/stream-tape/archive/refs/heads/main.zip">源码 ZIP</a>，用 Node.js 20 或更高版本在解压目录运行下面的命令。')),
        block(t('Timing and event numbers','查看计时和事件号'),'node cli.cjs --json examples/pause.sse'),
        p(t('The longest gap is 820 ms before event 3. The report leaves out message content. With incomplete timestamps the measured values are null.','第 3 条事件之前有 820 毫秒的停顿。报告省去消息原文，时间戳不完整时实测字段为空值。')),
        h(t('Compare two other endings','再对照两种结尾')),
        p(tryLink('sample=cut&event=10',t('Broken final event','末条记录残缺'))+' · '+tryLink('sample=error&event=8',t('Reported server error','明确的服务错误'))),
        p(t('Select the last raw event before drawing a conclusion. Share the fictional sample link or a diagnostic summary and keep private transcripts on your computer.','先看末尾事件的原文，再判断发生了什么。需要向别人说明时，可以分享模拟案例链接或诊断摘要，把含有私人内容的记录留在本地。'))
      ].join('')
    case 'subtitle-drift':
      return [
        h(t('Find the same words twice','找出对应的首尾对白')),
        p(t('Open the built-in story and choose <b>Two-point sync</b>. The English track A is the reference. The Chinese track B runs slightly slower. Here are three pairs from the story.','打开内置故事，选择「两点校时」。以英文轨 A 为基准，中文轨 B 稍慢。下面三组对应时间都取自示例。')),
        table([t('Line','对白'),'A','B',t('Delay','延迟')],[[t('Last ferry','末班渡轮'),'0.600 s','0.972 s','372 ms'],[t('Water','水面'),'8.000 s','8.520 s','520 ms'],[t('Our stop','到站了'),'48.600 s','49.932 s','1,332 ms']]),
        h(t('Why a single offset falls short','为什么只平移不够')),
        p(t('Subtract 372 ms from B. The first line lands perfectly. The last one is still 960 ms late. The interval between the anchors is 48 seconds on A and 48.96 on B.','把 B 轨提前 372 毫秒，第一句刚好对齐，最后一句仍然慢 960 毫秒。两句对白在 A 轨相隔 48 秒，在 B 轨却相隔 48.96 秒。')),
        block(t('Times in seconds','时间单位为秒'),'rate = (48.600 - 0.600) / (49.932 - 0.972)\nA = 0.600 + (B - 0.972) × rate'),
        p(t('The line at 8.520 seconds now maps to 8.000. Checking an unused line helps catch a bad anchor. A missing scene or an extra title card can also break the linear assumption.','套用公式，8.520 秒处的对白正好回到 8.000 秒。最好再用一条没参与校时的对白复查。两版视频若有删减或插片，整片按同一比例调整可能仍有偏差。')),
        h(t('The two lines left over','为什么还剩两条')),
        p(t('Apply the two original anchors with zero extra offset. The unpaired count falls from five to two. A horn is only in A, a laugh only in B. Check each one before deciding whether to add a translation.','额外偏移设为零，应用示例中的两组校时点。未配对数会从五条降到两条。一条是 A 轨独有的汽笛声，另一条是 B 轨独有的轻笑声。逐条查看，再决定是否补译。')),
        p(t('Keeping both sound cues yields 15 entries. Excluding them yields 13. Export a subtitle file for playback, or save the project to keep editing later.','保留两个声音提示会导出 15 条字幕，排除它们会导出 13 条。导出字幕文件可直接播放，保存工程则可以日后继续编辑。'))
      ].join('')
    case 'same-score':
      return [
        p(t('Want to judge the answers yourself? <a href="https://technology1521.github.io/prompt-race/#blind">Review four shuffled pairs</a>. Compare the promised delivery time before revealing the two names.','也可以先<a href="https://technology1521.github.io/prompt-race/#blind-zh">盲评四组回答</a>。看看哪份回答改了约好的送达日期，评完再揭晓来源。')),
        h(t('Find the trade','先看是哪几题变了')),
        p(t('Select <b>swift</b> in the sample report. Both runs pass six of eight cases. Look at the four that changed before reading the totals.','在示例报告里选中 <b>swift</b>。两版都通过了八题中的六题。先看看是哪四道题的结果发生了变化。')),
        table([t('Case','样例'),'baseline','swift'],[[t('Refund window','退货期限'),'30 days','<del>14 days</del>'],[t('Priority','工单优先级'),'high','<del>normal</del>'],[t('Shop name','店名'),'<del>Cafe 🥐</del>','<ins>Café 🥐</ins>'],[t('Weekends','周末说明'),t('Omitted','缺失'),'<ins>'+t('Included','已说明')+'</ins>']]),
        h(t('Write a rule for each promise','把每项承诺拆成一条规则')),
        p(t('In the refund case, both answers still mention a receipt. Looking only for that word would miss the shorter window. The example checks three independent parts of the answer.','在退货样例中，两版都提到了收据。只检查这个词就会漏掉期限缩短的问题。示例把要求拆成了三条。')),
        block('refund-window',JSON.stringify([{contains:'30 days'},{contains:'receipt',ignoreCase:true},{excludes:'guaranteed',ignoreCase:true}],null,2)),
        p(t('These are literal checks. “Not eligible within 30 days” could still satisfy the first one. Read the sentence before treating a pass as correct.','这些规则检查字面文本。“Not eligible within 30 days” 也能通过第一条。确认是否正确，仍需要读完整的句子。')),
        h(t('Reproduce the result locally','在本地复现')),
        p(t('From the extracted Prompt Race folder, use Node.js 22 or newer. The fixtures contain synthetic responses.','解压 Prompt Race 源码，在项目目录用 Node.js 22 或更新版本运行。示例文件里的回答都是模拟数据。')),
        block('CLI','node race.mjs examples/support.json examples/baseline.jsonl examples/swift.jsonl --html review.html'),
        p(t('The command writes the report and exits with code 1 because previously passing checks failed. Open <code>review.html</code> to inspect the two regressions. Use a fresh output name if the file already exists.','命令会生成报告，并因原先通过的检查出现失败而返回退出码 1。打开 <code>review.html</code> 就能查看两处退步。若文件已存在，请换用新的输出文件名。'))
      ].join('')
    default: throw Error('Missing worked example for '+tool.id)
  }
}
