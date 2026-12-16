import { tools } from './catalogue.mjs'

function make(id, data) {
  const tool = tools.find(item => item.id === id)
  if (!tool) throw Error('Unknown tool ' + id)
  return { ...tool, ...data, base: tool, clip: data.note }
}

export const labs = [
  make('prompt-race', {
    note: 'blind-review',
    coverAlt: ['Two anonymous replies give different delivery dates, this Friday and next week.','两份匿名回答分别承诺周五中午前和下周内送达。'],
    title: ['Which answer moved the delivery date?', '哪份回答把周五送达改成了下周？'],
    intro: ['Vote on four pairs before you see who wrote them. One answer changes a date. Another quietly guarantees a refund.', '先盲评四组回答，再揭晓来源。一份回答改了送达日期，还有一份把申请退货写成了保证退款。'],
    anchor: lang => lang === 'zh' ? '#blind-zh' : '#blind',
    action: ['Review four pairs', '试评四组回答'],
    duration: 21,
    scenes: [
      [0, 'Friday or next week?', '说好周五送达，谁改了日期？'],
      [2.1, 'Note why Friday matters. Pick the answer that keeps it.', '记下判断依据，选保留周五的回答。'],
      [4.3, 'Allow a return within 30 days. Avoid promising a refund.', '允许 30 天内申请退货，避开保证退款的回答。'],
      [7.55, 'Both say 9 pm. Skip if unsure.', '两边都写了晚上九点。拿不准就跳过。'],
      [9.95, 'Identical wording. Vote for a tie.', '回答一字不差，选平局。'],
      [12.35, 'Lock the four votes and reveal the names.', '锁定四个选择，揭晓组名。'],
      [14.45, 'One win each, one tie and one skip.', '两组各赢一题，一题平局，一题跳过。'],
      [17.2, 'Review your note. The JSON includes the answers and notes.', '回到第一题复核。保存的 JSON 包含回答原文和备注。']
    ]
  }),
  make('commit-vinyl', {
    note: 'compare-git-years',
    coverAlt: ['By September 30, the sample has 690 commits in 2025 and 698 in 2026, with 20 more active days.','两张唱片比较截至 9 月 30 日的记录，2025 年有 690 次提交，2026 年有 698 次。'],
    title: ['How do two years of Git activity compare by September?', '同样到九月底，两年的 Git 提交差了多少？'],
    intro: ['Give both records the same start and end dates. Compare daily activity and turn the result into a single image for your README.', '给两张唱片设定相同的起止月日，先看同一天的提交次数，再把同期统计导成一张可以放进 README 的图。'],
    anchor: lang => '?layout=compare#' + lang,
    action: ['Compare two years', '打开年度对照'],
    duration: 20,
    scenes: [
      [0, 'Choose Compare to see both records.', '打开年度对照，把两张唱片放在一起。'],
      [2.25, 'Set side A to 2025 and side B to 2026.', '左边选 2025 年，右边选 2026 年。'],
      [4.55, 'Enter 09-30 to include September 30 on both sides.', '输入 09-30，两边都统计到 9 月 30 日当天。'],
      [7.12, 'Change the ink color.', '换一个配色。'],
      [9.2, 'Drag the day slider to compare the same date.', '拖动滑块，同时查看两年同一天的提交数。'],
      [11.98, 'June 24 has three commits in each year.', '6 月 24 日，两年各提交 3 次。'],
      [14, 'Save both records in one PNG.', '下载双唱片 PNG。'],
      [16, '698 commits in 2026, up eight from 690 in 2025.', '两年同期分别提交 690 次和 698 次，相差 8 次。']
    ]
  }),
  make('stream-tape', {
    note: 'share-sse-timing',
    coverAlt: ['Events 19 and 20 are 820 ms apart. The text pause from 18 to 20 is 895 ms.','第 19、20 个事件相隔 820 毫秒，从 2,561 毫秒到 3,381 毫秒。'],
    title: ['How can you show a pause without sharing the reply?', '怎样展示一段停顿，又不公开回复原文？'],
    intro: ['Step through events 19 and 20, then save a timeline and a Markdown table. Both reports leave out the conversation.', '逐条查看第 19 和第 20 个事件，导出一张时间轴和一份 Markdown 表格。两份报告都省去了对话原文。'],
    action: ['Inspect event 20', '查看第 20 个事件'],
    duration: 19,
    scenes: [
      [0, 'Jump to the longest gap in the replay.', '点击最长间隔，找到停顿。'],
      [2.8, 'The 820 ms pause ends at event 20.', '第 20 个事件到达前等了 820 毫秒。'],
      [6.45, 'Event 19 arrives at 2,561 ms.', '第 19 个事件在 2,561 毫秒到达。'],
      [8.45, 'Event 20 arrives at 3,381 ms.', '第 20 个事件在 3,381 毫秒到达。'],
      [10.8, 'Green marks the first text. Orange marks the gap.', '绿点表示首段文字，橙色区间表示最长间隔。'],
      [13.65, 'Save the Markdown and PNG without the transcript.', '保存 Markdown 表格和时间轴图片，两者都省去了回复原文。'],
      [16.84, 'Timing begins with event 1. The earlier wait is unknown.', '计时从首个记录事件开始，之前等了多久仍然未知。']
    ]
  })
]

export const guides = [...tools, ...labs]

export function subtitles(lab, lang) {
  const stamp = seconds => new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23)
  return 'WEBVTT\n\n' + lab.scenes.map(([from,en,zh],i) => {
    const until = lab.scenes[i + 1]?.[0] ?? lab.duration
    return stamp(from) + ' --> ' + stamp(until) + '\n' + (lang === 'zh' ? zh : en)
  }).join('\n\n') + '\n'
}
