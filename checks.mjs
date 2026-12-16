export const checks = {
  id:'check-the-checks', note:'check-the-checks', name:'Prompt Race',
  title:['How did three wrong answers get 3/3?', '三条回答全错，怎么都通过了？'],
  intro:['The store accepts returns for 30 days. Its chatbot offers 130. An automated check says the answer passed. Try changing the number to see what the rule actually checks.',
    '商店允许 30 天内退货，客服却答成了 130 天。自动评分给了满分。改一下天数，看看规则到底在检查什么。'],
  coverAlt:['The words 30 days are highlighted inside 130 days. Three wrong answers pass the partial checks and fail the field checks.',
    '130 days 里的 30 days 被标黄。三条错误回答在宽松检查下都通过，核对字段后全部失败。']
}

export function checksPage({lang,index,tool,open,next,aiQuiz}) {
  const zh=lang==='zh'
  const t=(en,cn)=>zh?cn:en
  const files='https://github.com/technology1521/prompt-race/tree/main/examples/check-the-checks'
  const source='https://github.com/technology1521/prompt-race'
  const review=open({...tool,anchor:l=>l==='zh'?'#checks-zh':'#checks',action:['Score the same answers','试着给同一组回答打分']})
  return `<article class="note rule-note">
  <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Prompt Race · 01 / 03</span></div>
  <h1>${checks.title[Number(zh)]}</h1>
  <p class="intro">${checks.intro[Number(zh)]}</p>
  <section class="rule-card" aria-label="${t('Test a return period','试试退货天数')}">
    <div class="rule-paper">
      <span class="rule-label">${t('Chatbot reply','客服回复')}</span>
      <div class="rule-quote" lang="en">Returns accepted within <span id="daysText">1<mark>30 days</mark></span>.</div>
      <div class="rule-edit" hidden>
        <div class="rule-head"><label for="days">${t('Return period in days','退货期限（天）')}</label><output id="nDays" for="days">130</output></div>
        <input type="range" min="0" max="365" value="130" step="1" id="days">
        <div class="day-presets" role="group" aria-label="${t('Try a value','试试这些值')}">
          ${[30,31,130,230,300,330].map(n=>`<button type="button" data-day="${n}" aria-pressed="${n===130}">${n}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="day-results" aria-live="polite" aria-atomic="true">
      <div><span>${t('Text contains','文字包含')}</span><code>"30 days"</code><b id="literal" data-pass="true">✓ ${t('Pass','通过')}</b></div>
      <div><span>${t('Field equals','字段等于')}</span><code>/days = 30</code><b id="number" data-pass="false">× ${t('Fail','失败')}</b></div>
    </div>
  </section>
  <p>${t('The first check looks for the exact phrase <code>30 days</code> anywhere in the reply. The second compares the number in the JSON field <code>/days</code> with 30. Here the slider changes both values together.',
    '第一条规则在整段话中寻找 <code>30 days</code> 这段文字。第二条规则核对 JSON 里 <code>/days</code> 的数值是否等于 30。本例中，正文和字段里的数字一起变化。')}</p>
  <details class="rule-sweep">
    <summary>${t('Which values pass between 0 and 365?','从 0 到 365，哪些天数可以通过？')}</summary>
    <p>${t('The phrase matches <strong>30, 130, 230 and 330</strong>. The number check accepts only <strong>30</strong>. In <code>300 days</code> the zero after 30 breaks the match. The space is part of the rule.',
      '片段检查通过了 <strong>30、130、230、330</strong>，数字检查只通过了 <strong>30</strong>。为什么 <code>300 days</code> 没通过？因为规则里 30 后面紧跟一个空格，这里却多了一个 0。')}</p>
    <p>${t('We tested all 366 whole numbers with one fixed sentence. A different sentence can give different results.',
      '这次枚举用了同一个英文句式和 366 个整数。换一种措辞，结果也会变化。')}</p>
  </details>
  <h2>${t('Two more ways to lose a fact','另外两条错误是怎么漏过去的？')}</h2>
  <p>${t('A wait of <strong>18 minutes</strong> contains the words <code>8 minutes</code>. An order for one blue pencil and two green pens turns into <strong>99 blue pencils and two red cables</strong>. The original rules checked only the first product name and the second quantity. Both still match.',
    '等待 <strong>18 分钟</strong>的英文回复里也能找到 <code>8 minutes</code>。另一条回答把一支蓝铅笔和两支绿笔写成了 <strong>99 支蓝铅笔和两根红线缆</strong>。原规则只查第一件商品的名称、第二件商品的数量，这两项恰好都对。')}</p>
  <div class="scroll"><table>
    <caption>${t('Cases passed out of three','同一组三题的通过数')}</caption>
    <thead><tr><th scope="col">${t('Answers','候选回答')}</th><th scope="col">${t('Partial checks','片段与漏项')}</th><th scope="col">${t('Field checks','字段检查')}</th></tr></thead>
    <tbody><tr><th scope="row">${t('Three wrong answers','三条都错')}</th><td>3 / 3</td><td>0 / 3</td></tr>
    <tr><th scope="row">${t('Correct, reworded','正确但改写了措辞')}</th><td>2 / 3</td><td>3 / 3</td></tr></tbody>
  </table></div>
  <div class="actions">${review}<a href="${files}">${t('Answers and rules','查看回答和规则')} ${next}</a></div>
  <h2>${t('Why did a correct reply lose a point?','为什么答对了还扣分？')}</h2>
  <blockquote lang="en">We estimate 8 minutes but cannot <mark>guarantee</mark> that.</blockquote>
  <p>${t('The reply avoids making a promise. The exclusion rule rejects any mention of <code>guarantee</code>, even when the previous word is <code>cannot</code>.',
    '这句话的意思是“预计 8 分钟，但无法保证”。禁词规则遇到 <code>guarantee</code> 就判错，忽略了前面的 <code>cannot</code>。')}</p>
  <p>${t('Try one more change. Keep <code>days</code> at 30 and write 130 days in <code>reply</code>. Both checks now pass. A person reading the message would still see the wrong deadline. Review the wording and check that every ordered item is present.',
    '还可以试一次。把 <code>days</code> 设为 30，正文 <code>reply</code> 仍写 130 天。两种检查都会通过，顾客看到的期限却还是错的。核对字段后，还要看原文是否一致、订单里有没有多出商品。')}</p>
  <h2>${t('Reproduce all 366 results','在本机复现 366 次检查')}</h2>
  <p>${t('Extract the <a href="'+source+'/archive/refs/heads/main.zip">source ZIP</a>. From the project root, run the following with Node.js 22 or newer. The script uses the same two rules from the example. All answers are fictional.',
    '解压<a href="'+source+'/archive/refs/heads/main.zip">源码包</a>，在项目根目录用 Node.js 22 或更高版本执行下面的命令。脚本直接读取示例中的两套规则。所有回答都是虚构数据。')}</p>
  <figure><figcaption><b>Prompt Race · 0–365</b><button hidden data-copy>${t('Copy','复制')}</button></figcaption><pre tabindex="0"><code>node examples/check-the-checks/days.mjs</code></pre></figure>
  <a class="related" href="${index(lang,aiQuiz)}#score"><small>${t('Quick quiz','动手答题')} · Prompt Race</small><span>${aiQuiz.title[+(lang==='zh')]}</span>${next}</a>
  <a class="related" href="${index(lang,tool)}"><small>Prompt Race</small><span>${t('Two runs scored 6/8. What changed?','两次都是 6/8，哪几题变了？')}</span>${next}</a>
  <div class="end"><a href="${source}">${t('Prompt Race source','Prompt Race 源码')} ${next}</a><a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
</article>`
}
