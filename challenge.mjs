import { escape as e } from './notes.mjs'

export const challenge={
  route:'challenge/', id:'challenge', name:'technology1521',
  title:['Six debugging puzzles','六道排错题'],
  intro:['A ferry notice, an order sheet and four more cases. Make a prediction, check the evidence and open the original experiment.',
    '从一条夜航通知到一张打包单。先用题目里的线索判断，再打开原始实验验证。'],
  coverAlt:['Six illustrated puzzles with a ferry, receipt, subtitles, record, mask and archive.',
    '六道题的线索，渡船、收据、字幕、唱片、遮挡和压缩包。']
}

export const questions=[
  {
    id:'sse-byte-split',key:'sse',topic:['Streaming text','流式文本'],
    title:['How many messages reach the dock?', '码头会收到几条消息？'],
    setup:['A notice contains four SSE events, including [DONE]. One event spans two data lines. The reader cuts between CR and LF, then turns each half into a line break. A blank line ends an event.',
      '夜航通知原有 4 条 SSE 消息，含最后的 [DONE]。其中一条有两行 data。读取时正好切在两行之间的 CR 和 LF 中间，程序把两边各转成一次换行。空行会结束一条消息。'],
    caption:['One line ending, split across two reads.', '原来只有一个换行，分两次读入。'],
    options:[['Three events','三条'],['Four events','四条'],['Five events','五条']],
    answer:2,
    why:['The two new line breaks form a blank line. The two data lines become separate events, moving [DONE] from fourth to fifth. In the experiment, choose byte 52.',
      '两次换行形成一个空行，把原来同一条消息的两行拆成了两条。[DONE] 从第 4 条变成第 5 条。打开实测，选第 52 字节就能复现。'],
    action:['Keep the previous CR until you have seen the next byte.','记录上一段末尾的 CR，读到下一个字节再处理。'],
    hash:'#cut=52'
  },
  {
    id:'csv-order-lines',key:'csv',topic:['Order data','订单对账'],
    title:['Which columns identify a line?', '用哪几列才能认出同一条明细？'],
    setup:['Both sheets list eight lines and 27 items. An order can contain several lines. The same line number appears on different orders. Line numbers stay fixed, but quantities and row positions can change.',
      '两张表各有 8 条明细、27 件商品。一笔订单有多条明细，不同订单会重复使用相同的明细号。明细号固定，数量和行的位置都可能变。'],
    caption:['Order IDs are text. Keep the leading zeros.', '订单号是文本，要保留前导零。'],
    options:[['Order ID and line number','订单号和明细号'],['Order ID only','只用订单号'],['Line number and quantity','明细号和数量']],
    answer:0,
    why:['Order 0012 contains lines 01 and 02. Order 0042 also has a line 01. Pairing both fields finds two edits, one addition and one deletion even though the totals match.',
      '订单 0012 有 01 和 02 两条明细，0042 也有 01。用两列一起配对，能找到两处修改、一处新增和一处删除，尽管总件数没变。'],
    action:['Check for duplicate keys and excluded rows before trusting a zero-change report.','看到零变更时，先检查有没有重复键和被排除的行。']
  },
  {
    id:'subtitle-gap',key:'sub',topic:['Subtitles','字幕校时'],
    title:['How late is the fourth line?', '第 4 句还晚了多久？'],
    setup:['On the reference track, the first and last cues start at 2 and 32 seconds. The corresponding starts are 2.5 and 34 seconds on the translation. After aligning both ends, the translation runs on the scale 30 ÷ 31.5. Cue four starts at 19 seconds before correction and at 17 seconds in the reference.',
      '基准首句和末句从 2 秒和 32 秒开始，译文从 2.5 秒和 34 秒开始。对齐首尾时，把译文经过的时间乘以 30 ÷ 31.5。第 4 句译文原本从 19 秒开始，基准从 17 秒开始。'],
    caption:['Corrected start = 2 + (19 − 2.5) × 30 ÷ 31.5', '新起点 = 2 + (19 − 2.5) × 30 ÷ 31.5'],
    options:[['The lines match exactly','完全对齐'],['About 714 ms late','约晚 714 毫秒'],['Two seconds late','晚 2 秒']],
    answer:1,
    why:['The corrected line starts at 17.714 seconds. A single pause in the middle of this translation survives the two-point adjustment. The two lines can still overlap enough to form a pair.',
      '校时后的起点是 17.714 秒。两点校时没有消除译文中途多出的一次停顿。即使偏晚，这两句仍可能因为重叠够长而成功配对。'],
    action:['Check one cue on each side of a scene change.','在场景切换前后各选一句，分别检查。']
  },
  {
    id:'git-year-count',key:'git',topic:['Git history','Git 记录'],
    title:['How many commits stay in 2025?', '还有几条提交算在 2025 年？'],
    setup:['A is already in December. B, C and D were written just after midnight on January 1 at UTC+8. E merges two branches at 00:04 UTC. Count from the author timestamps in UTC and exclude merge commits.',
      'A 已在 12 月。B、C、D 写于东八区元旦零点刚过，E 在 UTC 元旦 00:04 合并两条分支。按作者时间换成 UTC，再排除合并提交，2025 年还剩几条？'],
    caption:['January 1, 2025 · times as written by the authors', '2025 年 1 月 1 日 · 作者记录的时间'],
    options:[['Four','4 条'],['One','1 条'],['Zero','0 条']],
    answer:2,
    why:['Subtract eight hours from B, C and D. They move to December 31. E is the only January event in UTC and the merge filter skips it. The repository still has five commits.',
      'B、C、D 减去 8 小时都回到了 12 月 31 日。UTC 下唯一还在 1 月的是 E，排除合并后它也被跳过了。仓库里依然有五条记录。'],
    action:['Write down the timestamp field, zone and merge policy next to the count.','在统计数字旁写清时间字段、时区和合并规则。']
  },
  {
    id:'mask-check',key:'png',topic:['Screenshot review','截图遮挡'],
    title:['When does the first stroke appear?', '露出几列时能看到第一笔？'],
    setup:['A black mask covers a fictional email. Under its left edge there are four white columns, followed by the first column of dark ink. Slide the left edge to the right one pixel at a time. Every pixel still inside the mask stays solid black.',
      '虚构邮箱上盖了一块纯黑遮挡。左边缘下方的前四列像素是白色，第五列出现字迹。把左边缘每次往右收 1 像素，框内仍然全部是纯黑。'],
    caption:['Magnified source · each square is one pixel', '原图局部放大 · 一格代表一个像素'],
    options:[['After exposing four columns','露出 4 列时'],['After exposing five columns','露出 5 列时'],['Never, since the mask passes','只要检查通过就看不到']],
    answer:1,
    why:['The first four columns expose background. The fifth exposes ink. A pixel check covers the selected area only. The full digit becomes legible in this sample at a 24-pixel gap.',
      '前四列只能看到背景，第五列开始露出笔画。核验只覆盖选中的范围。这份样本的缺口扩大到 24 像素时，已经能认出数字 7。'],
    action:['Inspect the edges of each rectangle, then reopen the saved image.','沿每个遮挡框的四边查看，再重新打开导出的图片。']
  },
  {
    id:'source-zip-vs-html',key:'zip',topic:['Download size','下载体积'],
    title:['How much of the ZIP is artwork?', '四张图占了下载包的多少？'],
    setup:['A source ZIP weighs 301,499 bytes including headers. Four PNG entries account for 254,931 compressed bytes. Find their share of the entire download, rounded to one decimal place.',
      '源码 ZIP 含文件头等开销，共 301,499 字节。四张 PNG 压缩后的内容共 254,931 字节。它们占整个下载包多少？结果保留一位小数。'],
    caption:['Frame Delta v1.1.0 · compressed bytes', 'Frame Delta v1.1.0 · 压缩后字节数'],
    options:[['84.6%','84.6%'],['15.4%','15.4%'],['54.0%','54.0%']],
    answer:0,
    why:['254,931 ÷ 301,499 × 100 rounds to 84.6%. The remaining 15.4% includes the other entries and the ZIP structure. All four PNGs are separate from the standalone HTML.',
      '254,931 ÷ 301,499 × 100 约为 84.6%。余下 15.4% 包括其他文件和 ZIP 封装开销。四张 PNG 都在独立 HTML 之外。'],
    action:['Measure the actual download and say whether archive headers count.','测量实际下载文件，说明是否计入压缩包的封装开销。']
  }
]

function graphic(key,zh){
  const ink='#132e32',accent='#fa7146',cream='#fff7db',mint='#9be4ca',sun='#ffd06a'
  const text=(x,y,words,size=22,color=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${e(words)}</text>`
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const line=(d,c,w=2,attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${attrs}/>`
  const dot=(cx,cy,r,fill)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const draw=()=>{
    switch(key){
      case 'sse':return `${rect(0,0,500,302,ink)}${dot(393,57,30,sun)}${dot(406,45,29,ink)}
        ${times(3,i=>line('M-10 '+(156+11*i)+' q 14 12 28 0'+' t28 0'.repeat(18),'#428786',2))}
        ${rect(160,91,152,37,cream,5)}${rect(221,64,72,37,cream,3)}${rect(236,48,27,16,accent)}
        ${times(6,i=>rect(171+23*i,99,14,14,ink,2))}${times(3,i=>rect(231+20*i,72,13,11,ink,2))}
        <path fill="${accent}" d="M112 119h251l-37 37H151Z"/>${times(5,i=>dot(188+25*i,136,4,cream))}
        ${line('M250 167V282',sun,3,'stroke-dasharray="5 5"')}
        ${text(125,208,'01 / 52 B',17,mint)}${text(375,208,'02 / 31 B',17,mint)}
        ${text(125,256,'Last  CR',30,cream)}${text(375,256,'LF  data:',30,cream)}`
      case 'csv':return `${rect(0,0,500,302,mint)}${rect(59,35,388,238,ink,6)}${rect(53,28,388,238,cream,6)}
        ${times(18,i=>dot(67+21*i,27,6,mint))}${times(18,i=>dot(67+21*i,265,6,ink))}
        ${[[0,'OrderID','Line','Qty'],[1,'0012','01','2'],[2,'0012','02','1'],[3,'0042','01','9'],[4,'12','01','4']].map(([i,a,b,c])=>[a,b,c].map((v,j)=>text([148,279,377][j],70+41*i,v,i?25:19,i?ink:'#81521f')).join('')).join('')}
        ${line('M73 84H420',ink,1,'stroke-dasharray="5 5"')}`
      case 'sub':return `${rect(0,0,500,302,ink)}
        ${times(11,i=>line('M'+(69+36*i)+' 50v174','#36585b',1))}
        ${text(31,94,'A',25,mint)}${text(31,185,'B',25,sun)}
        ${rect(68,69,365,38,mint,4)}${rect(68,160,365,38,sun,4)}
        ${text(253,95,'2 s  →  32 s',24)}${text(253,186,'2.5 s  →  34 s',24)}
        ${line('M250 53v60',cream,3)}${line('M260 141v80',cream,3)}
        ${text(250,138,'17 s',22,mint)}${text(260,246,'19 s',22,sun)}
        ${text(250,281,zh?'校时前':'BEFORE SYNC',17,cream)}`
      case 'git':return `${rect(0,0,500,302,sun)}${dot(147,150,123,ink)}
        ${times(11,i=>`<circle cx="147" cy="150" r="${64+i*5}" fill="none" stroke="#47615a"/>`)}
        ${dot(147,150,60,accent)}${dot(147,122,6,ink)}${text(147,168,'2025',32)}
        ${['B 00:01 +08','C 00:02 +08','D 00:03 +08','E 00:04 UTC'].map((v,i)=>text(385,78+i*51,v,22)).join('')}
        ${line('M290 201h187',ink,2)}`
      case 'png':return `${rect(0,0,500,302,'#fdc3ae')}
        ${times(10,i=>text(70+i*40,47,i+1,19))}
        ${['0000111111','0000111111','0000000011','0000000110','0000001100'].map((row,y)=>times(10,i=>rect(51+i*40,63+y*40,38,38,row[i]==='1'?ink:'#fff',1))).join('')}
        ${line('M49 56v216',ink,4)}${line('M50 282h150m-10-10 11 10-11 10',ink,3)}`
      case 'zip':return `${rect(0,0,500,302,'#a4cee4')}${rect(48,55,401,211,ink,12)}
        ${rect(42,48,401,211,cream,12)}${rect(42,28,142,53,cream,9)}
        ${text(77,67,'ZIP',23)}${text(420,79,'301,499 B',25,ink,'end')}
        ${times(4,i=>rect(66+90*i,107,78,78,i%2?mint:accent,4)+dot(85+90*i,126,8,cream)+line('M'+(73+90*i)+' 171l19-19 13 10 16-26 17 35',ink,4))}
        ${text(244,231,'4 PNG  /  254,931 B',26)}`
      default:throw Error(key)
    }
  }
  return `<svg class="q-illustration" viewBox="0 0 500 302" aria-hidden="true" focusable="false">${draw()}</svg>`
}

export function practicePage({lang,index,link,next,arrow,offline=false,resources=''}){
  const zh=lang==='zh'
  const i=+zh
  const t=(a,b)=>i?b:a
  const published='https://technology1521.github.io/'+(zh?'zh/':'')+'challenge/'
  const study=question=>link((zh?'zh/':'')+'notes/'+question.id+'/index.html')+(question.hash||'')
  const id=n=>String(n+1).padStart(2,'0')
  const jump=questions.map((q,n)=>`<a href="#${q.id}" class="q-jump"><b>${id(n)}</b><span>${q.topic[i]}</span></a>`).join('')
  const cards=questions.map((q,n)=>{
    const choices=q.options.map((o,num)=>`<button type="button" data-option="${num}"><b>${'ABC'[num]}</b><span>${e(o[i])}</span><span class="q-status"></span></button>`).join('')
    const staticRows=q.options.map((o,num)=>`<p>${'ABC'[num]} · ${e(o[i])}</p>`).join('')
    return `<article class="q-problem" id="${q.id}" data-answer="${q.answer}">
      <section class="q-prompt">
        <small>${id(n)} / 06　·　${q.topic[i]}</small>
        <h2 tabindex="-1">${e(q.title[i])}</h2>
        <p>${e(q.setup[i])}</p>
      </section>
      <div class="q-media">${graphic(q.key,zh)}<p>${e(q.caption[i])}</p></div>
      <div class="q-options">
        <div class="q-picks" role="group" aria-label="${t('Choose one answer','选择一个答案')}" hidden>${choices}</div>
        <div class="q-static">${staticRows}</div>
        <details class="q-explain"><summary>${t('Show answer','查看答案')}</summary>
          <div class="q-response" tabindex="-1">
            <strong>${t('Answer','答案')} ${'ABC'[q.answer]} · ${e(q.options[q.answer][i])}</strong>
            <p>${e(q.why[i])}</p>
            <p class="q-habit">${e(q.action[i])}</p>
            <div class="q-links"><a href="${study(q)}" target="_blank" rel="noopener">${t('Open experiment','打开实验')} ${arrow}</a>
              <button data-next hidden>${t('Next problem','下一题')} ${next}</button></div>
          </div>
        </details>
      </div>
    </article>`
  }).join('\n')
  return `<div class="challenge" data-address="${published}">
    <div class="q-header">
      <div><h1>${challenge.title[i]}<span class="dot">.</span></h1>
        <p>${t('Choose an answer, then check it against the files.','先选答案，再用原始文件核对。')}</p></div>
      <div class="q-tools" hidden><output class="q-score" aria-live="polite"></output>
        <button class="q-copy">${t('Copy puzzle link','复制本题链接')}</button>
      </div>
    </div>
    <div class="q-fallback" hidden><input readonly aria-label="${t('Public puzzle address','公开题目链接')}"></div>
    <nav class="q-map" aria-label="${t('Choose a puzzle','选题')}">${jump}</nav>
    <div class="q-deck">${cards}</div>
    <section class="q-finish" hidden>
      <h2 tabindex="-1"></h2>
      <p>${t('Open any problem above to check your answer again.','点上方任意题号，就能回看你的选择和解释。')}</p>
      <div class="q-recap"></div>
      <div class="q-links">
        <button class="q-replay">${t('Start over','重新练习')}</button>
        <button class="q-save">${t('Save review sheet','保存复习笔记')}</button>
      </div>
    </section>
    <p class="q-footnote" hidden>${t('Your first choice counts. Reloading or changing language clears your score. Shared links include only the current puzzle.','按首次选择计分。刷新或切换语言会清空成绩，分享链接只包含本题地址。')}</p>
    <noscript><p class="q-footnote">${t('Use “Show answer” under each puzzle to review it.','展开每道题下方的“查看答案”，即可自行核对。')}</p></noscript>
    <div class="q-extras">${resources}</div>
    ${offline?'':`<div class="q-out"><a href="${link((zh?'zh/':'')+'experiments/index.html')}">${t('All experiments','全部实测')} ${next}</a><a href="${index(lang)}">${t('See all tools','查看全部工具')} ${next}</a></div>`}
  </div>`
}
