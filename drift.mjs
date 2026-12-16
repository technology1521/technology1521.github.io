import { readFileSync } from 'node:fs'

export const drift={
  id:'subtitle-gap',note:'subtitle-gap',name:'technology1521',
  title:['The first and last subtitles match. Why is line four 714 ms late?', '字幕首尾都对上了，第 4 句怎么还晚了 714 毫秒？'],
  intro:['Seven lines in a bakery at night. One translation gradually falls behind. Another has one extra pause. Sync the ends and watch the middle.',
    '七句发生在深夜面包店的对白。两份译文，一份逐渐变慢，另一份只在中间多停了一次。对齐首尾，看看中间发生了什么。'],
  coverAlt:['Two subtitle tracks show the fourth line starting at 17.000 and 17.714 seconds, a gap of 714 milliseconds.',
    '两条字幕时间轴上，第 4 句分别从 17.000 秒和 17.714 秒开始，相差 714 毫秒。']
}
const directory='data/'+drift.id+'/'
const read=file=>readFileSync(new URL(directory+file,import.meta.url),'utf8')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const results=JSON.parse(read('observed.json'))
const captions=file=>read(file).trim().replace(/\r/g,'').replace(/^WEBVTT\n\n/,'').split('\n\n').map(block=>block.split('\n').at(-1))
const en=captions('bakery.en.srt'),zh=captions('bakery-pause.zh.vtt')
const starts=read('benchmarks.csv').trim().split(/\r?\n/).slice(1).map(row=>Number(row.split(',')[1]))
const trials=results.loom.map(({srtSHA256,...record})=>record)
const series=JSON.stringify({en,zh,starts,trials})

export function driftPage({lang,index,tool,link,open,next,save}){
  const i=Number(lang==='zh')
  const t=(a,b)=>i?b:a
  const file=(f,label,download=false)=>`<a href="${link(directory+f)}"${download?' download':''}>${label}</a>`
  const versions={
    drift:t('Steady drift','匀速漂移'),pause:t('Extra pause','片中停顿'),
    short:t('Short line 4','第 4 句缩短'),fixed:t('Fixed delay','固定偏移')
  }
  const modes={raw:t('Original','原始时间'),shift:'−500 ms',two:t('Two points','两点校时'),cuts:t('Scene cuts','分段校时')}
  const rows=trials.filter(r=>r.model!=='raw' && !(r.caseName==='fixed' && r.model==='two') &&
      !(r.caseName==='pause' && r.model==='shift')).map(r=>`<tr>
      <th scope="row">${versions[r.caseName]}</th><td>${modes[r.model]}</td>
      <td>${Math.max(...r.startErrorMs.map(Math.abs))}</td><td>${r.rows}</td><td>${r.unpaired}</td></tr>`).join('')
  const choices=Object.entries(versions).map(([k,v])=>`<button type="button" data-sample="${k}" aria-pressed="${k==='pause'}">${v}</button>`).join('')
  const options=Object.entries(modes).map(([k,v])=>`<option value="${k}"${k==='two'?' selected':''}>${v}</option>`).join('')
  const cues=starts.map((ms,n)=>`<button type="button" data-cue="${n}" aria-pressed="${n===3}"><b>${n+1}</b><span></span></button>`).join('')
  const row=(tag,lang)=>`<div class="gap-lane" data-lane="${tag}"><b>${tag}</b>
        <div><span class="gap-copy" lang="${lang}"></span><span class="gap-time"></span></div>
        <svg viewBox="0 0 5000 28" preserveAspectRatio="none" aria-hidden="true">
          <rect x="0" y="3" width="5000" height="22" class="gap-rail"/>
          <rect y="3" height="22" class="gap-bar"/><path d="M750 0v28" class="gap-zero"/>
        </svg></div>`
  return `<article class="note drift">
    <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Subtitle Loom</span></div>
    <h1>${drift.title[i]}</h1>
    <p class="intro">${drift.intro[i]}</p>
    <section class="gap-lab" data-series="${escape(series)}" aria-label="${t('Compare subtitle timing','对比字幕时间')}" hidden>
      <div class="gap-options" role="group" aria-label="${t('Chinese track B','中文 B 轨')}">${choices}</div>
      <div class="gap-control">
        <label>${t('Timing','校时方式')}<select id="gap-method">${options}</select></label>
        <button type="button" id="gap-reset">${t('Reset','重置')}</button>
      </div>
      <div class="gap-console">
        <div class="gap-score"><span id="gap-label"></span><strong id="gap-value"></strong></div>
        ${row('A','en')}${row('B','zh-CN')}
        <div class="gap-scale" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="gap-cues" role="group" aria-label="${t('Choose a line','选择台词')}">${cues}</div>
        <div class="gap-legend">${t('Select a line · B start minus A start, in ms','点选台词 · B 轨起点减去 A 轨起点，单位为毫秒')}</div>
      </div>
      <output id="gap-status" aria-live="polite" aria-atomic="true"></output>
      <p class="gap-hint" id="gap-hint"></p>
    </section>
    <noscript><img class="gap-cover" width="1200" height="630" src="${link('share/'+drift.id+'-'+lang+'.png')}" alt="${drift.coverAlt[i]}"></noscript>
    <p>${t('A is the English reference. B is the Chinese translation after the selected correction, before matching. Compare lines 3 and 4. A steady drift disappears after two-point sync. A pause leaves line 3 early by 476 ms and line 4 late by 714 ms.',
      'A 是英文基准，B 是按所选方法校时、尚未配对的中文译文。对比第 3、4 句。两点校时可以消除匀速漂移。换成片中停顿，第 3 句却早了 476 毫秒，第 4 句又晚了 714 毫秒。')}</p>
    <h2>${t('One pause changes the middle','中间多停了 1.5 秒')}</h2>
    <p>${t('In both translations the first line starts at 2.500 s and the last at 34.000 s. In English those lines start at 2.000 and 32.000 s. Fitting the ends scales 31.5 seconds to 30, a rate of 20/21.',
      '两份译文的首句都从 2.500 秒开始，末句都从 34.000 秒开始。英文对应的起点是 2.000 秒和 32.000 秒。对齐首尾，相当于把 31.5 秒压缩到 30 秒，速率为 20/21。')}</p>
    <p>${t('In the drift version the lines are 5.25 seconds apart. In the pause version they are five seconds apart except for the 6.5 seconds between lines 3 and 4. “Look under the counter” starts at 19.000 s on that Chinese track. After correction it starts at <code>2 + (19 − 2.5) × 20/21 ≈ 17.714 s</code>. English starts at 17.000 s.',
      '漂移版每隔 5.25 秒一句。停顿版每隔 5 秒一句，只有第 3 句到第 4 句隔了 6.5 秒。“看看柜台下面”原本从 19.000 秒开始，校时后变成 <code>2 + (19 − 2.5) × 20/21 ≈ 17.714 秒</code>。英文从 17.000 秒就开始了。')}</p>
    <h2>${t('Why seven pairs can turn into six','为什么七对字幕会变成六对')}</h2>
    <p>${t(`The two lines must overlap for at least half the shorter duration. In the pause version, line 4 overlaps for 1,086 ms. It clears the 857.5 ms threshold. Matched rows inherit A’s timing, so the drift and pause versions produce the ${file('matched.srt','same bilingual SRT')} after two-point sync.`,
      `两句至少要重叠到较短一句时长的一半。停顿版的第 4 句重叠了 1,086 毫秒，超过 857.5 毫秒的门槛。配对后采用 A 轨的时间，所以两点校时后的漂移版与停顿版导出了${file('matched.srt','相同的双语 SRT')}。`)} </p>
    <p>${t(`Shorten line 4 in both files from 1.8 s to 0.9 s. The start gap stays at 714 ms. Now just 186 ms overlap, below the 428.5 ms threshold. The ${file('split.srt','short version’s SRT')} contains two separate rows at 17.000 and 17.714 s.`,
      `把第 4 句在两份文件里的时长都从 1.8 秒缩短到 0.9 秒。起点仍相差 714 毫秒，重叠只剩 186 毫秒，低于 428.5 毫秒的门槛。${file('split.srt','短句版 SRT')} 里，中英文拆成了两行，分别从 17.000 秒和 17.714 秒开始。`)}</p>
    <table class="gap-table">
      <caption>${t('Subtitle Loom · Measured with seven fictional lines','Subtitle Loom · 七句虚构对白的实测结果')}</caption>
      <thead><tr>${[t('Track','样本'),t('Timing','校时'),t('Peak gap (ms)','最大误差 (ms)'),t('Rows','行数'),t('Unpaired','待匹配')].map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p>${t('Peak gap measures the largest absolute start difference before matching. Row counts come from the editor with unpaired lines kept. The timing is synthetic. This test measures matching, without recorded speech.',
      '最大误差取配对前七句起点差的绝对值中最大的一项。行数来自编辑器，保留全部待匹配行。样本使用合成时间，只测配对结果，没有录音。')}</p>
    <h2>${t('Try a repair at the cut','自己动手校准剪辑点')}</h2>
    <p>${t('Import the short English SRT on A and the short Chinese VTT on B. Apply the default two-point sync. Look for two unpaired rows. Next choose <strong>Reset B timing</strong>, then <strong>Scene cuts</strong>.',
      '把短句版英文 SRT 放在 A 轨，中文 VTT 放在 B 轨。用默认首尾时间做「两点校时」，找到两行待匹配字幕。接着点「重置 B 轨校时」，再打开「分段校时」。')}</p>
    <div class="actions">${open(tool)}${file('bakery-short.en.srt',t('Short English SRT','短句版英文 SRT'),true)}${file('bakery-short.zh.vtt',t('Short Chinese VTT','短句版中文 VTT'),true)}</div>
    <p>${t('Match the first line <code>00:02.500 → 00:02.000</code>. Choose <strong>Add cut</strong> for line 4 and enter <code>00:19.000 → 00:17.000</code>. Leave both omission fields empty. Preview and apply. You should get seven matched rows.',
      '先把首句对到 <code>00:02.500 → 00:02.000</code>。点「添加分段」，给第 4 句填入 <code>00:19.000 → 00:17.000</code>。两次都把「从此句排除」留空。预览并应用，七句应该全部配对。')}</p>
    <details class="key"><summary>${t('Other inputs and a chapter comparison','其他输入与章节对照')}</summary>
      <p>${file('bakery.en.srt',t('English reference','英文基准'),true)} · ${file('bakery-drift.zh.vtt',t('Steady drift','漂移版'),true)} · ${file('bakery-pause.zh.vtt',t('Extra pause','停顿版'),true)} · ${file('bakery-fixed.zh.vtt',t('Fixed delay','固定偏移版'),true)}</p>
      <p>${t(`Import the two Chinese pause versions into Cuefold’s 36 s demo separately. They produce the same ${file('chapters.vtt','chapter VTT')}. Chapter 4 lasts until the next start at 24 s. Keep the original subtitles to preserve dialogue durations.`,
        `在 Cuefold 的 36 秒示例里分别导入停顿版和短句版的中文 VTT。两者导出的${file('chapters.vtt','章节文件')}相同。第 4 章会一直延续到下一章起点 24 秒。要保留对白时长，请保存原字幕。`)}</p>
    </details>
    <p>${t('The lab includes the six inputs and three sample downloads. Unzip and run <code>node replay.cjs</code> with Node.js 20+ to check all 12 subtitle and four chapter exports offline.',
      '实验包内有六份输入和三份实际下载样例。解压后使用 Node.js 20 或以上版本运行 <code>node replay.cjs</code>，即可离线核对 12 次字幕导出和 4 次章节导出。')}</p>
    <div class="actions"><a class="open" href="${link(directory+'bakery-sync.zip')}" download>${t('Download lab · 13 KiB','下载实验包 · 13 KiB')} ${save}</a>
      ${file('benchmarks.csv',t('Hand calculations','手算基准'))}${file('observed.json',t('Measurements','实测记录'))}</div>
    <a class="related" href="${index(lang,tool)}"><small>Subtitle Loom</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
