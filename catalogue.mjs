// All examples use fictional data, either built into the tool or supplied in the guide.
export const tools = [
  {
    id:'agent-wrapped', name:'Agent Wrapped', category:'developer', medium:'CLAUDE CODE + CODEX → PNG / SVG',
    topics:['ai'],
    coverAlt:['A year of prompts with 45 days in Claude Code alone, 78 in Codex alone and 127 in both.','全年日历上，45 天只用 Claude Code，78 天只用 Codex，127 天两者都用。'],
    description:['Turn your Claude Code and Codex logs into a year card and heatmap. Keep your hours off the image if you like.','用 Claude Code 和 Codex 本地记录做 AI 编程年报和热力图，分享海报时可以隐藏作息。'],
    title:['Why do 172 days plus 205 days make 250?','172 天加上 205 天，怎么只有 250 天？'],
    intro:['On January 7, a developer sent three prompts to Claude Code and four to Codex. That makes seven prompts, but only one square on the calendar. Try it with a fictional year.','1 月 7 日，开发者向 Claude Code 提问 3 次，又向 Codex 提问 4 次。7 次提问在日历上只亮了一格。用一份虚构的编程年报，算算两款助手有多少天同时在用。'],
    note:'overlapping-days',
    duration:12,
    scenes:[
      [0,'Choose Claude for 1,134 prompts.','选 Claude，查看 1,134 条提示。'],
      [2,'Switch to Codex for 1,529.','切到 Codex，共 1,529 条。'],
      [4,'Both agents total 2,663 prompts.','选 Both，两者合计 2,663 条。'],
      [6,'Pick the Periwinkle palette.','选择蓝紫色配色。'],
      [8,'Save the card as a PNG.','点击保存 PNG 海报。'],
      [10,'Review the image before sharing.','分享前请核对导出的图片。']
    ]
  },
  {
    id:'turn-folio', name:'Turn Folio', category:'developer', medium:'AI CHAT → HTML / MD / TXT',
    topics:['ai'],
    coverAlt:['Messages #3, #4 and #8 from an eight-message chat show the save rule, the code and the result of two rapid clicks.','八条对话中勾选了 #3、#4 和 #8，交接稿依次列出保存规则、代码和连点测试结果。'],
    description:['Pick messages from an AI chat and keep their original numbers. Save a handoff as HTML, Markdown or plain text.','从 AI 对话里挑出关键消息，保留原编号，导出 HTML、Markdown 或纯文本交接稿。'],
    title:['Which three messages would you hand off?','八条对话，交接时该留哪三条？'],
    intro:['Two clicks on Save created two drafts. Give a teammate the rule, the fix and the test result. Can you keep the original message numbers and leave out the rehearsal room name?','连点两次保存，生成了两份草稿。接手的同事需要知道保存规则、修复代码和测试结果。怎样保留原消息编号，又不带上排练室的名字？'],
    note:'three-of-eight',
    duration:12,
    scenes:[
      [0,'Start with 3 of 8 messages.','8 条消息，已选 3 条。'],
      [2,'Check #5 to include the room name.','勾选第 5 条，加入房间名。'],
      [4,'Uncheck #5 to leave it out.','取消勾选，去掉房间名。'],
      [6,'Choose Markdown.','选择 Markdown 格式。'],
      [8,'Preview the file.','预览导出文件。'],
      [10,'Review #8 and download.','核对第 8 条，下载文件。']
    ]
  },
  {
    id:'scroll-splice', name:'Scroll Splice', category:'visual', medium:'SCREENSHOTS → LONG PNG',
    topics:['screenshots'],
    coverAlt:['An octopus, sea turtle and humpback whale on three overlapping pages of an ocean guide.','章鱼、海龟和座头鲸出现在三张有重叠的海洋图册截图上。'],
    description:['Stitch scrolling screenshots into one long PNG. Compare the overlap and keep a single header and footer.','把滚动截图拼成长图。叠图对照接缝，只保留一次顶栏和底栏，导出 PNG。'],
    title:['Which row disappears when the overlap grows by one pixel?','重叠多算 1 像素，长图少了哪一行？'],
    intro:['Three screenshots should make a 1648 px page. Change the first overlap from 232 to 233 px. The turtle still looks fine, but the picture is now a row short.','三张截图应该拼成一张高 1648 像素的图。把第一处重叠从 232 调到 233，海龟看起来没变，图却少了一行。'],
    note:'one-pixel-join',
    duration:12,
    scenes:[
      [0,'The first overlap is 232 px.','第一处重叠 232 像素。'],
      [2,'At 233 px, one row disappears.','加到 233 像素，少了一行。'],
      [4,'Back to 232. Height returns to 1648.','调回 232，高度恢复为 1648。'],
      [6,'The second overlap is 176 px.','第二处重叠 176 像素。'],
      [8,'Remove the header and footer.','取消保留页首和页尾。'],
      [10,'The image is now 1536 px tall.','长图现在高 1536 像素。']
    ]
  },
  {
    id:'bead-ledger', name:'Bead Ledger', category:'visual', medium:'PHOTO → FUSE BEADS / A4',
    coverAlt:['A winking tabby made from 610 beads in nine colors on a 29 × 29 board.','一只眨眼橘猫，29 × 29 的拼板上用了 9 种颜色、610 颗拼豆。'],
    description:['Turn a picture into a fuse bead pattern. Check your colors, mark your progress and print a chart for each board.','把照片做成拼豆图纸，按颜色核对库存，标记进度，按拼板打印。'],
    title:['Why are 625 beads too few for a 610-bead cat?','手里有 625 颗，为什么拼不完 610 颗的橘猫？'],
    intro:['The first three beads are in place. One color has twenty to spare. Open the saved pattern to find the five beads still missing.','第一排已经拼了 3 颗。明明有一种颜色还富余 20 颗，清单却提醒要补 5 颗。打开这份存档找找缺的是哪种颜色。'],
    note:'five-orange-short',
    duration:12,
    scenes:[
      [0,'625 on hand. The cat needs 610.','手头有 625 颗，橘猫需要 610 颗。'],
      [2,'Color A has 20 to spare.','A 色多出 20 颗。'],
      [4,'Orange B needs 154 beads.','橘色 B 需要 154 颗。'],
      [6,'Only 149 on hand. Five short.','手头只有 149 颗，还差 5 颗。'],
      [8,'Add five orange beads.','补上 5 颗橘色拼豆。'],
      [10,'All nine colors are ready.','9 种颜色都已备齐。']
    ]
  },
  {
    id:'meeting-drift', name:'Meeting Drift', category:'time', medium:'TIME ZONES → ICS / PNG',
    coverAlt:['New York stays at 09:00 while London shifts from 14:00 to 13:00 and back on March 8, 15 and 29, 2027.','2027 年 3 月 8、15、29 日，纽约固定为 09:00，伦敦依次为 14:00、13:00、14:00。'],
    description:['See when a weekly meeting moves in another city. Find shared hours and save a calendar.','对照每周开会时间的变化，找出各地都合适的时段，保存日历或图片。'],
    title:['Why does London move twice in five Mondays?','纽约周会没变，伦敦为什么要调两次？'],
    intro:['New York stays at 09:00 while London moves from 14:00 to 13:00 and back. Can a 45-minute meeting finish by 21:00 in Shanghai every week?','纽约每周一 09:00 开会，伦敦从 14:00 提前到 13:00，又回到 14:00。怎样安排才能让上海每周都在 21:00 前开完 45 分钟的会？'],
    note:'five-mondays',
    duration:12,
    scenes:[
      [0,'New York stays at 09:00 for five Mondays.','五个周一，纽约都在 09:00 开会。'],
      [2,'London moves from 14:00 to 13:00 and back.','伦敦从 14:00 提前到 13:00，再回到 14:00。'],
      [4,'No half-hour start fits 08:00–20:00 in every city.','每半小时试一次，三地都在 08:00 到 20:00 开完会，排不开。'],
      [6,'Compare 07:00–21:00 instead.','把时段放宽到 07:00 至 21:00，再比较一次。'],
      [8,'Select 07:00 in New York. Only this start fits.','采用唯一合适的方案，纽约 07:00。'],
      [10,'Shanghai finishes by 20:45 every week.','上海最晚的一次会议在 20:45 结束。']
    ]
  },
  {
    id:'commit-vinyl', name:'Commit Vinyl', category:'visual', medium:'GIT → SVG / PNG',
    topics:['time'],
    coverAlt:['A vinyl record turns a year of Git commits into grooves.','一年的 Git 提交记录变成一张黑胶唱片。'],
    description:['Turn a year of Git commits into a record sleeve or a README banner.','把一年的 Git 提交日期做成黑胶唱片封面或 GitHub 主页横幅。'],
    title:['Which year gets the first groove?','元旦凌晨的提交，刻在哪一年的唱片上？'],
    intro:['A single commit at 12:20 am on January 1 can land on the previous record. Try a four-line history with two time zones.','把四条提交时间放进两张唱片里，看看时区怎样改变一年中最忙的那一天。'],
    anchor:lang=>'#'+lang,
    note:'year-in-git',
  },
  {
    id:'stream-tape', name:'Stream Tape', category:'developer', medium:'SSE / JSONL → TXT',
    topics:['ai'],
    coverAlt:['A stream timeline marks an 820 ms gap before event 20.','时间轴标出第 20 个事件之前的 820 毫秒停顿。'],
    description:['Replay a stream, compare event gaps with text pauses and save one reply at a time.','回放流式回复，分清事件间隔和文字停顿，按回复分段导出。'],
    title:['Where did those 820 milliseconds go?','AI 回复停了 820 毫秒，卡在哪两条事件之间？'],
    intro:['Play back four timestamped events. Separate the wait for the first word from the pause before the second.','用四条带时间戳的事件，分开看首段文字的等待时间和两段文字之间的停顿。'],
    anchor:lang=>'#sample=orbit&event=20&lang='+lang,
    note:'sse-timing',
  },
  {
    id:'token-receipt', name:'Token Receipt', category:'developer', medium:'USAGE JSON → PNG / JSON',
    topics:['ai'],
    description:['Check token counts and estimate costs from saved usage records at your own rates.','查看用量记录里的缓存和推理明细，按自己的单价估算费用并导出小票。'],
    title:['How did 11,000 tokens turn into 19,400?','11,000 个 token 怎么变成了 19,400 个？'],
    intro:['The Chat sample has 10,000 input tokens and 1,000 output tokens. Spot the two figures that are already included, then save a receipt.','Chat 示例里有 10,000 个输入和 1,000 个输出。找出已经计入总数的两项明细，再把小票保存下来。'],
    coverAlt:['A token receipt shows 11,000 with the duplicate count of 19,400 crossed out.','小票显示 11,000，划掉了重复累加的 19,400。'],
    note:'count-tokens-once',
    duration:12,
    scenes:[
      [0,'Open the Chat sample.','打开内置的 Chat 示例。'],
      [2,'Totals include 8,000 cached and 400 reasoning tokens.','输入已含 8,000 个缓存令牌，输出已含 400 个推理令牌。'],
      [5,'Adding them again gives 19,400.','重复相加才会得到 19,400。'],
      [7,'The sample rates give $0.014.','按示例费率估算为 0.014 美元。'],
      [9,'Save the 11,000-token receipt as a PNG.','把合计 11,000 个令牌的小票保存为 PNG。']
    ]
  },
  {
    id:'hueprint', name:'Hueprint', category:'visual', medium:'PHOTO → CSS / PNG',
    coverAlt:['Three pictures with swatches sampled from each one.','三幅图片旁列出从画面中提取的色板。'],
    description:['Pick colors from a photo and turn them into a print or CSS palette.','从照片中提取配色，排成海报或导出为 CSS 变量。'],
    title:['How do you keep one color across two photos?','换一张照片，怎么保留喜欢的那抹橙色？'],
    intro:['Take the orange from a coastal scene and hold it against the blues of a mountain lake. Then turn the result into a design palette.','先从海边取一抹橙色，给它配上山湖的蓝。用同一套配色制作海报和网页色板。'],
    note:'lock-a-color',
  },
  {
    id:'rowshift', name:'Rowshift', category:'data', medium:'CSV / TSV → CSV / JSON',
    coverAlt:['Two columns show a change in price and stock for item LS-102.','表格标出 LS-102 的价格与库存变化。'],
    description:['Match two spreadsheets by key and see which values changed.','用组合键对齐两张表，逐个查看变化的字段。'],
    title:['One SKU, two stores. Which stock count changed?','同款商品分两家店卖，哪家店的库存变了？'],
    intro:['Someone sorted the rows and moved a column. A two-column key still finds the store with two extra units.','有人调整了商品行序，还换了列的位置。用商品编号和门店两列一起匹配，就能找出多了两件的那家店。'],
    note:'compare-csv-by-key',
  },
  {
    id:'subtitle-loom', name:'Subtitle Loom', category:'visual', medium:'SRT / VTT → SRT / VTT',
    topics:['time'],
    coverAlt:['Two subtitle tracks align under a sunset scene.','日落画面下的两条字幕轨道按时间对齐。'],
    description:['Sync two drifting subtitle tracks and export a bilingual file.','用首尾两句对白校准逐渐错位的字幕，导出双语文件。'],
    title:['The first line is in sync. Why is the last one late?','片头对上了，片尾为什么还是慢一拍？'],
    intro:['In The Last Ferry, a fixed offset leaves almost a second of drift. Try two matching lines instead.','《末班渡轮》的两条字幕在片头相差 372 毫秒，到了片尾却差了 1,332 毫秒。用两句对应的对白试试。'],
    note:'subtitle-drift',
  },
  {
    id:'prompt-race', name:'Prompt Race', category:'developer', medium:'JSONL → HTML / JSON',
    topics:['ai'],
    coverAlt:['Two answers score 6/8 yet give return windows of 30 and 14 days.','两份回答同得 6 分，退货期限分别是 30 天和 14 天。'],
    description:['Compare saved model answers and find regressions one case at a time.','逐题比较两批模型回复，找出改提示词后答错的题。'],
    title:['Both scored 6/8. Which one changed the refund policy?','同样答对六道题，谁把退货期改短了？'],
    intro:['Two improvements can hide two regressions. Inspect the four answers that changed a pass into a fail or a fail into a pass.','两处进步恰好抵消两处退步。打开四个结果发生变化的样例，看看总分漏掉了什么。'],
    note:'same-score',
    file:'prompt-race-demo.html',
  },
  {
    id:'shape-merge', name:'Shape Merge', category:'developer', medium:'JSON → TYPESCRIPT / SCHEMA',
    topics:['data'],
    coverAlt:['A set of JSON records becomes a type with an optional role.','多条 JSON 记录合并成带可选 role 字段的类型。'],
    description:['Generate TypeScript and JSON Schema. Trace each optional field to the sample that left it out.','用多份 JSON 生成 TypeScript 和 JSON Schema，点开字段看哪份样本漏了它。'],
    title:['Why does role need both a question mark and null?','role 已经可选，为什么还要允许 null？'],
    intro:['Four crew members, three role fields and two job titles. Find the missing field and the explicit null, then change one sample to see what happens.','四名船员，三个 role 字段，只有两个职位名称。找出缺失和空值各出现在哪儿，改一处样本，再看看类型怎么变。'],
    note:'optional-or-null',
  },
  {
    id:'frame-delta', name:'Frame Delta', category:'developer', medium:'SCREENSHOTS → GIF / PNG',
    topics:['screenshots'],
    coverAlt:['Two ferry tickets have a different pier number under a magnifier.','放大镜圈出了两张船票的码头编号差异。'],
    description:['Find a small change in two screenshots. Share a close-up GIF or a two-color outline.','找出两张截图里的细小变化，导出局部对比动图或双色轮廓图。'],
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
    topics:['time'],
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
  },
  {
    id:'repo-loom', name:'Repo Loom', category:'developer', medium:'ZIP / FOLDER → TREEMAP',
    description:['Drop a ZIP or open a folder. Find the largest files and compare sizes before and after compression.','拖入 ZIP 或打开文件夹，找出最占空间的文件，对比压缩前后的大小。'],
    title:['How can one folder take up both 76.3% and 28.1%?','同一批文件，怎么既占 76.3% 又占 28.1%？'],
    intro:['Open the sea atlas and follow the largest block. The reef images take up most of one folder and just over a quarter of the whole project.','示例地图里有 185 个文件。沿着最大的色块点进去，看看 16 个珊瑚礁文件占了多少空间，再导出一张隐藏名称的图。'],
    coverAlt:['A treemap with a sailboat on the atlas folder at 36.9% and a waveform on sound at 26.2%.','矩形树图里，帆船标记的 atlas 目录占 36.9%，波形标记的 sound 目录占 26.2%。'],
    anchor:lang=>'#'+lang,
    note:'repo-size-map',
    duration:12,
    scenes:[
      [0,'The largest sample folder is atlas/ at 36.9%.','示例中，atlas/ 最大，占 36.9%。'],
      [2.25,'Open atlas/. Inside, reefs/ takes up 76.3%.','打开 atlas/，其中 76.3% 来自 reefs/。'],
      [4.42,'Click Export to share just this folder.','点击「导出」，只分享当前目录。'],
      [6.25,'Check “Hide all file and folder names”.','勾选「隐藏所有文件名与目录名」。'],
      [8.75,'Save the SVG with numbered labels.','保存 SVG，名称换成了编号。']
    ]
  },
  {
    id:'inkveil', name:'Inkveil', category:'visual', medium:'SCREENSHOT → PNG',
    topics:['screenshots'],
    description:['Mark a bug with numbered arrows and check every redacted pixel in the exported PNG.','用编号和箭头标出报错，导出 PNG 前逐个核验已遮挡的像素。'],
    title:['How can you check a redaction before sharing a screenshot?','发报错截图前，怎样确认邮箱已经遮住？'],
    intro:['A fictional build fails with a 413 error. Keep the upload size and limit visible while covering the email and preview URL.','这张虚构的构建截图里有一个 413 报错。保留上传大小和限制，遮住邮箱和预览地址，试着做一张可以放进 Issue 的配图。'],
    coverAlt:['A marker crosses out two private fields. A numbered arrow points to error 413.','记号笔遮住两个信息栏，编号箭头指向 413 报错。'],
    anchor:lang=>'#'+lang,
    note:'redact-a-screenshot',
    duration:12,
    scenes:[
      [0,'The 29.8 MB upload exceeds the 25 MB limit.','示例中 29.8 MB 的上传文件超过了 25 MB 限制。'],
      [2.25,'Move the first mask to reveal the fictional email.','拖开第一个遮挡块，查看虚构邮箱。'],
      [4.25,'Press Undo to cover the email again.','点击「撤销」，重新遮住邮箱。'],
      [6,'Review the PNG to check 24,938 masked pixels.','点击「检查 PNG」，核对 24,938 个遮挡像素。'],
      [8.75,'Inspect the edges, then save the 1440 × 912 PNG.','检查边缘，再保存 1440 × 912 的 PNG。']
    ]
  }
]
export const home = 'https://technology1521.github.io/'
export const profile = 'https://github.com/technology1521'
export const demo = (tool, lang) => home + tool.id + '/' + (tool.anchor?.(lang) ?? '?lang=' + lang)
export const source = tool => profile + '/' + tool.id
export const download = tool => source(tool) + '/releases/latest/download/' + (tool.file || tool.id + '.html')
