'use strict'

;(() => {
  const quiz=document.querySelector('.ai-quiz')
  if (!quiz) return
  const zh=document.documentElement.lang.startsWith('zh')
  const t=(en,cn)=>zh?cn:en
  const url='https://technology1521.github.io/'+t('','zh/')+'ai-quiz/'
  const questions=Array.from(quiz.querySelectorAll('[data-right]'))
  const status=quiz.querySelector('#aqCount')
  const result=quiz.querySelector('.aq-result')
  const invite=quiz.querySelector('#aqShare')
  const canvasBox=quiz.querySelector('#aqCard')
  const summary=quiz.querySelector('#aqPoints')
  const toast=quiz.querySelector('.aq-toast')
  const next=t('Next question','下一题')+' ↓'
  const solved=new Map()
  let timer
  const choose=idx=>questions[idx].querySelectorAll('[data-answer]')
  const step=idx=>quiz.querySelector('[data-tab="'+idx+'"]')
  const count=()=>Array.from(solved.values()).filter(Boolean).length
  const focus=target=>{
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'center'})
  }

  function announce(message){
    clearTimeout(timer)
    toast.textContent=message
    toast.hidden=false
    timer=setTimeout(()=>toast.hidden=true,2700)
  }
  async function copy(value,root){
    const manual=root.querySelector('.aq-manual')
    try {
      await navigator.clipboard.writeText(value)
      manual.hidden=true
      announce(t('Copied','已复制'))
    } catch {
      manual.hidden=false
      const input=manual.querySelector('textarea')
      input.value=value
      focus(input)
      input.select()
    }
  }
  function resultCard(){
    const score=count()
    summary.textContent=score+' / '+questions.length
    result.hidden=false
    quiz.querySelector('#aqNext').textContent=score===questions.length?
      t('Three checks passed. Can a friend spot the same mistakes?','三处都找到了。朋友也能看出来吗？'):
      t('Use the links under each answer to replay the examples.','打开每道题下方的链接，复算刚才没答对的数字。')
    const save=quiz.querySelector('#aqDownload')
    save.hidden=true
    try {
      const flags=questions.map((_,i)=>solved.get(i))
      const card=window.drawQuizCard(t('en','zh'),flags)
      card.setAttribute('role','img')
      card.setAttribute('aria-label',summary.textContent+' · '+flags.map((ok,i)=>
        step(i).textContent.trim()+' '+(ok?t('correct','正确'):t('missed','待复习'))).join(' · '))
      canvasBox.replaceChildren(card)
      // Prepare the download before the click so the browser can handle it as a regular link.
      const png=card.toDataURL('image/png')
      if (!png.startsWith('data:image/png;base64,')) throw Error('Could not encode PNG')
      save.href=png
      save.hidden=false
    } catch {
      canvasBox.textContent=t('You can still copy your result as text.','可用文字复制成绩。')
    }
  }
  function progress(){
    status.textContent=t(solved.size+' of 3 answered','已答 '+solved.size+' / 3')
    const done=solved.size===questions.length
    questions.forEach((q,i)=>{
      const advance=q.querySelector('[data-advance]')
      advance.hidden=!solved.has(i)
      advance.textContent=done?t('View score','查看成绩')+' ↓':next
    })
    if (done) resultCard()
  }
  function answer(i,button){
    if (solved.has(i)) return
    const q=questions[i]
    const ok=button.dataset.answer===q.dataset.right
    solved.set(i,ok)
    step(i).querySelector('span').textContent=ok?' ✓':' ×'
    for (const option of choose(i)){
      option.disabled=true
      const right=option.dataset.answer===q.dataset.right
      if (right || option===button){
        option.setAttribute('data-choice',right?'right':'wrong')
        option.querySelector('em').textContent=right?t('Correct','正确'):t('Your pick','你的选择')
      }
    }
    const details=q.querySelector('details')
    details.hidden=false
    details.open=true
    const feedback=details.querySelector('summary')
    feedback.textContent=ok?t('Right · See why','答对了 · 查看原因'):t('Check the calculation','核对一下')
    q.classList.add('aq-answered')
    progress()
    const heading=details.querySelector('h3')
    heading.focus({preventScroll:true})
    if (heading.getBoundingClientRect().bottom>innerHeight-20) heading.scrollIntoView({block:'center'})
  }
  questions.forEach((q,i)=>{
    const group=q.querySelector('.aq-options')
    group.hidden=false
    q.querySelector('details').hidden=true
    for(const btn of choose(i))btn.addEventListener('click',()=>answer(i,btn))
    q.querySelector('[data-advance]').addEventListener('click',()=>{
      const upcoming=questions.find((_,j)=>!solved.has(j)&&j>i)||questions.find((_,j)=>!solved.has(j))
      focus((upcoming||result).querySelector('h2'))
    })
  })
  invite.hidden=false
  invite.addEventListener('click',()=>copy(url,quiz))
  quiz.querySelector('#aqCopy').addEventListener('click',()=>{
    const text=t('I got '+count()+'/3 on Three AI numbers. Try it yourself.','「三个 AI 数字」我答对了 '+count()+' 题，共 3 题。你也来试试。')
    copy(text+'\n'+url,result)
  })
  quiz.querySelector('#aqAgain').addEventListener('click',()=>{
    solved.clear()
    result.hidden=true
    canvasBox.replaceChildren()
    quiz.querySelector('#aqDownload').removeAttribute('href')
    toast.hidden=true
    for(const n of quiz.querySelectorAll('.aq-manual')){
      n.hidden=true
      n.querySelector('textarea').value=''
    }
    questions.forEach((q,i)=>{
      q.classList.remove('aq-answered')
      const detail=q.querySelector('details')
      detail.open=false
      detail.hidden=true
      step(i).querySelector('span').textContent=''
      for(const btn of choose(i)){
        btn.disabled=false
        btn.removeAttribute('data-choice')
        btn.querySelector('em').textContent=''
      }
    })
    progress()
    focus(questions[0].querySelector('h2'))
  })

  const language=document.querySelector('a.translation')
  if (language){
    const other=language.getAttribute('href').split('#')[0]
    const translate=()=>{
      const key=location.hash.slice(1)
      language.setAttribute('href',other+(questions.some(q=>q.id===key)?'#'+key:''))
    }
    window.addEventListener('hashchange',translate)
    translate()
  }
  progress()
})()
