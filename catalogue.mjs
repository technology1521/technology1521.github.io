// The examples below contain only the tools’ built-in, synthetic data.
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
  }
]
export const home = 'https://technology1521.github.io/'
export const profile = 'https://github.com/technology1521'
export const demo = (tool, lang) => home + tool.id + '/' + (tool.anchor?.(lang) ?? '?lang=' + lang)
export const source = tool => profile + '/' + tool.id
export const download = tool => source(tool) + '/releases/latest/download/' + (tool.file || tool.id + '.html')
