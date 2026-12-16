import {home,profile} from './catalogue.mjs'
import {escape as e} from './notes.mjs'

export const aiQuiz={
  route:'ai-quiz/',id:'ai-quiz',name:'technology1521',
  title:['Three AI numbers','三个 AI 数字'],
  intro:['Can a wrong answer pass? Does a blank event end a text pause? Try three examples, then open the original tools and check the numbers.','答错为什么能得分？收到空行算不算等到新字？先试三题，再打开原工具复算。'],
  coverAlt:['Three examples with 30 and 130 days, an 820 ms gap and two token counts.','三张题卡分别展示 30 和 130 天、820 毫秒间隔与两种 token 计数。']
}

const samples = {
  en:{events:[18,19,20],times:[2486,2561,3381],middle:75},
  zh:{events:[19,20,21],times:[2561,3381,3574],middle:193}
}
const number=value=>value.toLocaleString('en-US')
export function quizItems(lang){
  const t=(a,b)=>lang==='zh'?b:a
  const timeline=samples[lang]
  const [a,b,c]=timeline.times
  const [first,blank,last]=timeline.events
  const answer=number(c-a)
  return [
    {
      key:'score', name:'Prompt Race', topic:t('Scoring','评测'),
      question:t('Which check accepts this wrong answer?','哪条规则会给这份错答打勾？'),
      note:t('The policy allows returns for 30 days. A model wrote 130 days.','退货期是 30 天，模型把它写成了 130 天。'),
      options:[t('The day count equals 30','天数等于 30'),t('The text contains “30 days”','文字中包含 “30 days”'),t('The full text equals “30 days”','全文等于 “30 days”')],
      answer:1,
      why:t('Start at the second character of “130 days”. The remaining text is “30 days”, so a substring check passes. Comparing the entire number rejects 130.','把 “130 days” 的第一个字符挡住，剩下的就是 “30 days”。只检查是否包含这段文字会给分，完整比较天数才会发现 130 不符合要求。'),
      action:t('Switch from Partial checks to Field checks. The number of passing answers drops from 3/3 to 0/3.','从「片段与漏项」切换到「字段检查」。三条回答的通过数从 3/3 变为 0/3。'),
      demo:'prompt-race/#checks'+t('','-zh'), slug:'check-the-checks', repo:'prompt-race'
    },
    {
      key:'pause', name:'Stream Tape', topic:t('Streaming','流式响应'),
      question:t('How far apart were the two text updates?','两次有新字的事件相隔多久？'),
      note:t('Times are measured from the start of the replay. Ignore whitespace.','时间从回放开始时算起。只含空白的事件没有带来新字。'),
      options:['820 ms',number(timeline.middle)+' ms',answer+' ms'],
      answer:2,timeline,
      why:t(`Event ${blank} has no visible text. From event ${first} to ${last}, the pause is ${number(c)} − ${number(a)} = ${answer} ms. The 820 ms gap only covers one pair of neighboring events.`,
            `第 ${blank} 个事件只有换行。从第 ${first} 个事件到第 ${last} 个事件，文字停顿为 ${number(c)} − ${number(a)} = ${answer} 毫秒。820 毫秒只覆盖其中一对相邻事件。`),
      action:t(`Jump to #${first} and #${last} under Longest text pause. The English and Chinese samples split the story differently.`,
               `点击「最长文字停顿」旁的 #${first} 和 #${last}。中英文示例的文字分段不同，停顿也不同。`),
      demo:'stream-tape/#sample=orbit&event=20&lang='+lang, slug:'share-sse-timing', repo:'stream-tape'
    },
    {
      key:'tokens', name:'Token Receipt', topic:t('Usage','用量'),
      question:t('How many tokens did this call use?','这次调用一共用了多少 token？'),
      note:t('This Chat record includes details for the input and output. Count each token once.','这条 Chat 记录给出输入、输出和各自的明细。每个 token 只算一次。'),
      options:['11,000','19,400','10,600'],answer:0,
      why:t('10,000 + 1,000 = 11,000. The 8,000 cache reads sit inside the input. The 400 reasoning tokens sit inside the output. Adding the details again overcounts by 8,400.',
            '10,000 + 1,000 = 11,000。8,000 个缓存命中已计入输入，400 个推理 token 已计入输出。再加明细会多算 8,400。'),
      action:t('Switch from Chat to Messages. Both samples total 11,000. The Messages sample has no reasoning breakdown.','从 Chat 切换到 Messages，两条记录的总量都是 11,000。Messages 这条记录没列出推理明细。'),
      demo:'token-receipt/?lang='+lang+'&sample=chat', slug:'count-tokens-once', repo:'token-receipt'
    }
  ]
}

function evidence(q,t) {
  if(q.key==='score') return `<div class="aq-paper aq-rule">
    <p>${t('Return policy','退货政策')}</p><strong>30 days</strong>
    <p>${t('Model answer','模型回答')}</p><strong><span>1</span><span>30 days</span></strong>
  </div>`
  if(q.key==='pause'){
    const {events,times}=q.timeline
    return `<div class="aq-paper aq-tape">
      <div class="aq-tape-top"><span>${t('Event','事件')}</span><span>${t('Arrived at','到达时刻')}</span><span>${t('Content','内容')}</span></div>
      ${events.map((n,i)=>`<div><b>#${n}</b><strong>${number(times[i])} <small>ms</small></strong><span>${i===1?t('Blank','空行'):t('Text','有字')}</span></div>`).join('')}
    </div>`
  }
  return `<div class="aq-paper aq-slip">
    <div>${t('Input','输入')}<strong>10,000</strong></div>
    <div>↳ ${t('Cached','缓存')}<b>8,000</b></div>
    <div>${t('Output','输出')}<strong>1,000</strong></div>
    <div>↳ ${t('Reasoning','推理')}<b>400</b></div>
  </div>`
}

export function quizPage({lang,index,link,offline=false}){
  const t=(a,b)=>lang==='zh'?b:a
  const questions=quizItems(lang)
  const guide=slug=>offline?home+t('','zh/')+'notes/'+slug+'/':link(t('','zh/')+'notes/'+slug+'/index.html')
  const menu=questions.map((q,i)=>`<a href="#${q.key}" data-tab="${i}"><b>0${i+1}</b> ${q.topic}<span></span></a>`).join('')
  const sections=questions.map((q,i)=>`<section class="aq-problem" id="${q.key}" data-right="${q.answer}" aria-labelledby="question-${i}">
    <div class="aq-evidence">
      <div class="aq-meta"><span>0${i+1} / 03</span><b>${q.name}</b></div>
      ${evidence(q,t)}
    </div>
    <div class="aq-question">
      <h2 id="question-${i}" tabindex="-1">${e(q.question)}</h2>
      <p>${e(q.note)}</p>
      <div class="aq-options" role="group" aria-labelledby="question-${i}" hidden>${q.options.map((o,n)=>`<button type="button" data-answer="${n}"><b>${'ABC'[n]}</b><span>${e(o)}</span><em></em></button>`).join('')}</div>
      <noscript><ol type="A">${q.options.map(o=>`<li>${e(o)}</li>`).join('')}</ol></noscript>
      <details class="aq-solution">
        <summary>${t('Check the answer','核对答案')}</summary>
        <div class="aq-explain"><h3 tabindex="-1">${t('Correct choice','正确选项')} ${'ABC'[q.answer]} · ${e(q.options[q.answer])}</h3>
          <p>${e(q.why)}</p><p>${e(q.action)}</p>
          <div class="aq-links">
            <a href="${e(home+q.demo)}" target="_blank" rel="noreferrer">${t('Try ','打开 ')}${q.name} ↗</a>
            <a href="${guide(q.slug)}" target="_blank" rel="noreferrer">${t('Steps','复算过程')} ↗</a>
            <a href="${profile+'/'+q.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </details>
      <button type="button" data-advance hidden>${t('Next question','下一题')} ↓</button>
    </div>
  </section>`).join('\n')
  return `<div class="ai-quiz">
    <div class="aq-intro">
      <div><p class="aq-small">${t('A QUICK CHECK','动手核对')} &nbsp; / &nbsp; 01 — 03</p>
        <h1>${aiQuiz.title[lang==='zh'?1:0]}</h1>
        <p>${t('Can you spot the mistakes? Pick an answer and check it against the source.','你能看出哪里算错了吗？选完就能打开原始示例，自己算一遍。')}</p>
      </div>
      <div class="aq-tools">${offline?'':`<a download href="${link('data/ai-quiz/three-numbers-'+lang+'.html')}">${t('Offline quiz · HTML','离线答题 · HTML')} ↓</a>`}
        <button id="aqShare" hidden>${t('Copy quiz link','复制题目链接')}</button>
      </div>
    </div>
    <div class="aq-manual" hidden><label>${t('Select and copy','选中后复制')}<textarea rows="2" readonly></textarea></label></div>
    <div class="aq-progress"><div>${menu}</div><span role="status" id="aqCount"></span></div>
    ${sections}
    <section class="aq-result" hidden>
      <div>
        <h2 tabindex="-1">${t('Your result','你的成绩')} <span id="aqPoints"></span></h2>
        <p id="aqNext"></p>
        <p>${t('The card shows your score and which questions you got right. It leaves the solutions out.','成绩图包含得分和每题对错，朋友可以从头自己答题。')}</p>
        <div class="aq-links">
          <a id="aqDownload" download="three-ai-numbers-${lang}.png">${t('Save card · PNG','保存成绩图 · PNG')} ↓</a>
          <button id="aqCopy">${t('Copy score and link','复制成绩和链接')}</button>
          <button id="aqAgain">${t('Start over','再试一次')}</button>
        </div>
        <div class="aq-manual" hidden><label>${t('Select and copy','选中后复制')}<textarea rows="5" readonly></textarea></label></div>
      </div>
      <div id="aqCard"></div>
    </section>
    <div class="aq-end">
      <p>${t('Fictional samples. Answers stay in this tab. Reload to clear them.','题目使用虚构样例。作答记录仅留在当前页面，刷新即可清空。')}</p>
      <a href="${offline?home+t('','zh/')+'#tools=ai':index(lang)+'#tools=ai'}">${t('Browse tools','浏览工具')} ↗</a>
    </div>
    <div class="aq-toast" hidden role="status"></div>
  </div>`
}
