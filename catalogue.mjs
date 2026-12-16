// All examples use fictional data, either built into the tool or supplied in the guide.
export const tools = [
  {
    id:'commit-vinyl', name:'Commit Vinyl', category:'visual', medium:'GIT → SVG / PNG',
    description:['Turn a year of Git commits into a record sleeve or a README banner.','把一年的 Git 提交日期做成黑胶唱片封面或 GitHub 主页横幅。'],
    title:['Which year gets the first groove?','元旦凌晨的提交，刻在哪一年的唱片上？'],
    intro:['A single commit at 12:20 am on January 1 can land on the previous record. Try a four-line history with two time zones.','把四条提交时间放进两张唱片里，看看时区怎样改变一年中最忙的那一天。'],
    anchor:lang=>'#'+lang,
    note:'year-in-git',
  },
  {
    id:'stream-tape', name:'Stream Tape', category:'developer', medium:'SSE / JSONL → TXT',
    description:['Replay an AI response and find the longest pause between events.','逐条回放 AI 回复，找到两条事件之间最长的停顿。'],
    title:['Where did those 820 milliseconds go?','AI 回复停了 820 毫秒，卡在哪两条事件之间？'],
    intro:['Play back four timestamped events. Separate the wait for the first word from the pause before the second.','用四条带时间戳的事件，分开看首段文字的等待时间和两段文字之间的停顿。'],
    anchor:lang=>'#sample=orbit&event=20&lang='+lang,
    note:'sse-timing',
  },
  {
    id:'hueprint', name:'Hueprint', category:'visual', medium:'PHOTO → CSS / PNG',
    description:['Pick colors from a photo and turn them into a print or CSS palette.','从照片中提取配色，排成海报或导出为 CSS 变量。'],
    title:['How do you keep one color across two photos?','换一张照片，怎么保留喜欢的那抹橙色？'],
    intro:['Take the orange from a coastal scene and hold it against the blues of a mountain lake. Then turn the result into a design palette.','先从海边取一抹橙色，给它配上山湖的蓝。用同一套配色制作海报和网页色板。'],
    note:'lock-a-color',
  },
  {
    id:'rowshift', name:'Rowshift', category:'data', medium:'CSV / TSV → CSV / JSON',
    description:['Match two spreadsheets by key and see which values changed.','用组合键对齐两张表，逐个查看变化的字段。'],
    title:['One SKU, two stores. Which stock count changed?','同款商品分两家店卖，哪家店的库存变了？'],
    intro:['Someone sorted the rows and moved a column. A two-column key still finds the store with two extra units.','有人调整了商品行序，还换了列的位置。用商品编号和门店两列一起匹配，就能找出多了两件的那家店。'],
    note:'compare-csv-by-key',
  },
  {
    id:'subtitle-loom', name:'Subtitle Loom', category:'visual', medium:'SRT / VTT → SRT / VTT',
    description:['Sync two drifting subtitle tracks and export a bilingual file.','用首尾两句对白校准逐渐错位的字幕，导出双语文件。'],
    title:['The first line is in sync. Why is the last one late?','片头对上了，片尾为什么还是慢一拍？'],
    intro:['In The Last Ferry, a fixed offset leaves almost a second of drift. Try two matching lines instead.','《末班渡轮》的两条字幕在片头相差 372 毫秒，到了片尾却差了 1,332 毫秒。用两句对应的对白试试。'],
    note:'subtitle-drift',
  },
  {
    id:'prompt-race', name:'Prompt Race', category:'developer', medium:'JSONL → HTML / JSON',
    description:['Compare saved model answers and find regressions one case at a time.','逐题比较两批模型回复，找出改提示词后答错的题。'],
    title:['Both scored 6/8. Which one changed the refund policy?','同样答对六道题，谁把退货期改短了？'],
    intro:['Two improvements can hide two regressions. Inspect the four answers that changed a pass into a fail or a fail into a pass.','两处进步恰好抵消两处退步。打开四个结果发生变化的样例，看看总分漏掉了什么。'],
    note:'same-score',
    file:'prompt-race-demo.html',
  },
  {
    id:'shape-merge', name:'Shape Merge', category:'developer', medium:'JSON → TYPESCRIPT / SCHEMA',
    description:['Generate TypeScript and JSON Schema. Trace each optional field to the sample that left it out.','用多份 JSON 生成 TypeScript 和 JSON Schema，点开字段看哪份样本漏了它。'],
    title:['Why does role need both a question mark and null?','role 已经可选，为什么还要允许 null？'],
    intro:['Four crew members, three role fields and two job titles. Find the missing field and the explicit null, then change one sample to see what happens.','四名船员，三个 role 字段，只有两个职位名称。找出缺失和空值各出现在哪儿，改一处样本，再看看类型怎么变。'],
    note:'optional-or-null',
  },
  {
    id:'frame-delta', name:'Frame Delta', category:'developer', medium:'SCREENSHOTS → PNG / JSON',
    description:['Compare two screenshots and exclude moving details from the pixel count.','给两张截图标出差异，框掉动态内容，导出变化轮廓和统计。'],
    title:['Which 441 pixels can we ignore?','截图里哪 441 个像素可以忽略？'],
    intro:['A status light changes every time a boarding pass loads. Exclude its 21 × 21 square and inspect three remaining edits.','船票右上角的状态灯每次加载都会变。排除这个 21 × 21 的小方块，再看还剩哪三处变化。'],
    anchor:lang=>'#'+lang,
    note:'ignore-moving-pixels',
  },
  {
    id:'patch-reel', name:'Patch Reel', category:'developer', medium:'GIT DIFF → SVG / PNG',
    description:['Choose one change from a Git diff and save it as an image for your README.','从 Git 补丁里选一段改动，导出 SVG 或 PNG 插进 README。'],
    title:['How do you show one Git change in a README?','怎么把一段 Git 改动放进 README？'],
    intro:['A clock shows 9:5 instead of 9:05. Pick the fix from a two-part Git diff, hide the filename and export a PNG for your README.','时钟把九点零五分显示成了 9:5。用 Patch Reel 从两处改动里选出让分钟补零的那一段，隐藏文件名，做成 README 配图。'],
    coverAlt:['A filmstrip shows the clock display changing from 9:5 to 9:05.','胶片上的翻页时钟从 9:5 变成 9:05。'],
    anchor:lang=>'#'+lang,
    note:'git-diff-card',
    duration:12,
    scenes:[
      [0, 'Choose the second hunk in clock.diff.', '在 clock.diff 里选第 2 段改动。'],
      [2.46, 'Enter the card title 9:5 → 9:05.', '把卡片标题改为 9:5 → 9:05。'],
      [5.1, 'Clear Show path to hide the filename on the card.', '取消勾选「显示路径」，从卡片上隐藏文件名。'],
      [7.53, 'Save the double-size PNG.', '点击「下载 PNG」，保存两倍尺寸的图片。'],
      [9.84, 'Check the result for two additions and one deletion.', '核对下载结果，新增 2 行、删除 1 行。']
    ]
  },
  {
    id:'cuefold', name:'Cuefold', category:'visual', medium:'AUDIO → TXT / VTT',
    description:['Mark podcast chapters on a waveform and export timestamps or WebVTT.','听播客时在波形上标出章节，导出时间戳列表或 WebVTT。'],
    title:['Where does a new podcast chapter end?','给播客补一章，结束时间怎么算？'],
    intro:['Add Harbor Lights to a 36-second sample. Move its start to 15 seconds and check why the WebVTT chapter ends at 18 seconds.','给 36 秒的示例曲补上 Harbor Lights 这一章。把起点改到第 15 秒，再看导出的 WebVTT 为什么在第 18 秒结束这一章。'],
    coverAlt:['A lighthouse above five waveform markers. Chapter 3 starts at 00:15.','灯塔下的波形有五处标记，第 3 章从 00:15 开始。'],
    anchor:lang=>'#'+lang,
    note:'podcast-chapters',
    duration:12,
    scenes:[
      [0, 'Press M at 00:14.250 to add a chapter.', '在 00:14.250 按 M 添加章节。'],
      [3, 'Name the new chapter Harbor Lights.', '把新章节命名为 Harbor Lights。'],
      [5.75, 'Change its start time to 00:15 and press Enter.', '把开始时间改成 00:15，按回车确认。'],
      [8.45, 'Check that Harbor Lights runs from 15 to 18 seconds in WebVTT.', '在 WebVTT 中核对 Harbor Lights 从第 15 秒到第 18 秒。']
    ]
  }
]
export const home = 'https://technology1521.github.io/'
export const profile = 'https://github.com/technology1521'
export const demo = (tool, lang) => home + tool.id + '/' + (tool.anchor?.(lang) ?? '?lang=' + lang)
export const source = tool => profile + '/' + tool.id
export const download = tool => source(tool) + '/releases/latest/download/' + (tool.file || tool.id + '.html')
