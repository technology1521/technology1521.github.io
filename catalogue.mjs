// The examples below contain only the tools’ built-in, synthetic data.
export const tools = [
  {
    id:'commit-vinyl', name:'Commit Vinyl', category:'visual', medium:'GIT → SVG / PNG',
    description:['Turn a year of Git commits into a record sleeve.','把一年的 Git 提交日期刻成黑胶唱片封面。'],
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
  }
]
export const home = 'https://technology1521.github.io/'
export const profile = 'https://github.com/technology1521'
export const demo = (tool, lang) => home + tool.id + '/' + (tool.anchor?.(lang) || '')
export const source = tool => profile + '/' + tool.id
export const download = tool => source(tool) + '/releases/latest/download/' + (tool.file || tool.id + '.html')
