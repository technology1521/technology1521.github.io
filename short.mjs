import { guides, subtitles } from './labs.mjs'
import { demo, source } from './catalogue.mjs'
import { escape as escapeHTML } from './notes.mjs'

// Film marks are seconds in the short. The guide mark opens a different,
// longer clip, paused at the step you can try in the corresponding editor.
export const stops = [
  [2.5, 'git-diff-card', 9.84, '9:05', 'Isolate the clock fix in a Git patch.', '只截取给分钟补零的那段代码。'],
  [9.5, 'share-sse-timing', 10.8, '820 ms', 'Show the pause without sharing the reply.', '标出 AI 回复停顿的位置，省去对话原文。'],
  [16.5, 'podcast-chapters', 8.45, '3 s', 'Check a podcast chapter that ends at 18 seconds.', '标出播客从第 15 秒到第 18 秒的一章。']
].map(([at,note,time,value,en,zh])=>({
  at, time, value, guide:guides.find(g=>g.note===note), description:[en,zh]
}))

export const short = {
  route:'watch/', name:'technology1521', id:'time-in-three',
  title:['Three ways to show time','时间里的三个细节'],
  coverAlt:['Patch Reel fixes 9:05, Stream Tape finds an 820 ms pause and Cuefold marks a 3 second chapter.',
    'Patch Reel 给 9:05 补零，Stream Tape 找出 820 毫秒停顿，Cuefold 标出 3 秒章节。'],
  intro:['Watch a clock get its zero back, find a pause in an AI response and mark a podcast chapter. Pick any of the three to try it yourself.',
    '给时钟补个零，找出 AI 回复里的停顿，再给播客加一章。看完 27 秒短片，选一个感兴趣的例子试试。'],
  duration:27,
  scenes:[
    [0,'A clock, a reply and a podcast.','时钟、回复、播客里的三个细节。'],
    [2.5,'The clock says 9:5. Two edits to check.','时钟少个零，补丁却改了两处。'],
    [5,'Pick the second hunk. Hide the file path.','选第 2 段，藏起文件名。'],
    [7.5,'Export just the 9:05 fix as a PNG.','补零的改动，单独存成一张图。'],
    [9.5,'The longest gap is before event 20.','点「最长间隔」，定位第 20 个事件。'],
    [12,'3,381 minus 2,561 gives 820 ms.','对照相邻的两个到达时间。'],
    [14.5,'Show the gap without sharing the reply.','报告保留间隔，省去回复原文。'],
    [16.5,'Press M to mark a podcast chapter.','在示例曲里按 M，加一章。'],
    [19,'Name it. Move its start to 15 seconds.','给它起名，把起点调到第 15 秒。'],
    [21.5,'The next chapter starts at 18s. A 3s cue.','下一章从 18 秒开始，正好 3 秒。'],
    [24,'Try 10 tools and 13 walkthroughs.','打开作品集，跟着示例试一次。']
  ]
}
export function filmTrack(lang) {
  return subtitles(short,lang)
}
export function screening({lang,index,film,arrow,next}) {
  const i=Number(lang==='zh')
  const t=(a,b)=>i?b:a
  const shot=({at,guide,time,value,description})=>{
    const mark='0:'+(at<10?'0':'')+at
    return '<section class="stop" data-from="'+at+'">'+
      '<div class="metric">'+(value==='3 s'?t(value,'3 秒'):value)+'</div><div class="shot-copy">'+
      '<h2><a href="'+escapeHTML(demo(guide,lang))+'">'+guide.name+' '+arrow+'</a></h2>'+
      '<p>'+description[i]+'</p><div class="shot-links">'+
      '<a href="'+index(lang,guide)+'#t='+time+'">'+t('See the result','看操作结果')+' '+next+'</a>'+
      '<a href="'+source(guide)+'">GitHub '+arrow+'</a>'+
      '<button type="button" hidden aria-label="'+t('Play','播放')+' '+guide.name+' '+mark+'"><span aria-hidden="true">▶</span> '+mark+'</button>'+
      '</div></div></section>'
  }
  return '<article class="screening"><div class="story">'+
    '<div class="deck"><small>'+t('SHORT FILM','竖屏短片')+' &nbsp; / &nbsp; 00:27</small><h1>'+short.title[i]+'<span class="dot">.</span></h1>'+
    '<p>'+short.intro[i]+'</p></div>'+
    film+
    '<div class="steps">'+stops.map(shot).join('')+
    '<a class="all-guides" href="'+index(lang)+'#guides">'+t('Explore all guides','浏览全部案例')+' '+next+'</a></div></div></article>'
}
