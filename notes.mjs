import { home } from './catalogue.mjs'

export const examples = {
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
        p(t('Choose the year and ink before exporting. The SVG works in a README. The square PNG is 2400 pixels wide. Check the title and activity pattern before sharing.','选好年份和配色后导出。SVG 适合放在 README，正方形 PNG 宽 2400 像素。分享前检查封面标题和活动规律是否适合公开。'))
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
