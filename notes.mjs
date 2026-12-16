import { home } from './catalogue.mjs'

export const examples = {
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
        p(t('Switch to <b>Outline</b> to preview the PNG. It contains only the edges of changed shapes. Text might still be recognizable, so inspect the preview before sharing. The JSON and Markdown reports contain counts and region coordinates.','切到「轮廓」预览 PNG。导出图只画变化的边缘，部分文字仍可能被认出，分享前先检查预览。JSON 和 Markdown 报告只包含统计和区域坐标。'))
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
        p(t('Temporarily switch to SKU alone to see the duplicate group. Rowshift keeps ambiguous records out of the export. Restore the two-column key, then export JSON to preserve the original text, including any leading zeros.','临时改为只选 SKU，查看重复键分组。有歧义的记录会被排除在导出范围外。恢复双列组合键，再导出 JSON，就能保留原始文本，包括编号开头的零。'))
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
