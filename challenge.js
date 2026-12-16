'use strict'
;(()=>{
  const root=document.querySelector('.challenge')
  if(!root)return
  const zh=document.documentElement.lang.startsWith('zh')
  const t=(en,cn)=>zh?cn:en
  const find=selector=>root.querySelector(selector)
  const collect=selector=>Array.from(root.querySelectorAll(selector))
  const items=collect('.q-problem')
  const nav=collect('.q-jump')
  const copy=find('.q-copy')
  const copyText=copy.textContent
  const fallback=find('.q-fallback')
  const finish=find('.q-finish')
  const alt=document.querySelector('a.translation')
  const locale=alt?.href
  const choices=Array(items.length).fill(-1)
  const label=n=>items[n].querySelector('h2').textContent
  const isCorrect=(choice,n)=>choice===Number(items[n].dataset.answer)
  const correctCount=()=>choices.filter(isCorrect).length
  const completed=()=>choices.filter(n=>n>=0).length
  let current=0,copyRevision=0
  function clearCopy(){
    copyRevision++
    copy.textContent=copyText
    fallback.hidden=true
    fallback.querySelector('input').value=''
  }
  function show(n,move=true,update=true){
    clearCopy()
    current=n
    const done=n===items.length
    const target=done?finish:items[n]
    finish.hidden=!done
    copy.hidden=done
    items.forEach((card,k)=>{
      card.hidden=n!==k
      if(n===k)nav[k].setAttribute('aria-current','step')
      else nav[k].removeAttribute('aria-current')
    })
    const fragment=done?'#results':'#'+target.id
    if(alt)alt.href=locale+(done?'':fragment)
    if(update&&location.hash!==fragment){
      try{history.replaceState(null,'',fragment)}catch{}
    }
    if(move){
      const heading=target.querySelector('h2')
      heading.focus({preventScroll:true})
      if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})
    }
  }
  function readPosition(){
    const n=items.findIndex(el=>'#'+el.id===location.hash)
    if(n<0&&location.hash==='#results'&&completed()===items.length)show(items.length,false,false)
    else show(Math.max(0,n),false,false)
  }
  function score(){
    const count=completed(),total=items.length
    find('.q-score').textContent=t(count+' of '+total+' answered','已答 '+count+' / '+total)
    items.forEach((card,n)=>{
      const set=choices[n]>=0
      const ok=set&&isCorrect(choices[n],n)
      const state=!set?'open':ok?'right':'wrong'
      nav[n].dataset.state=state
      nav[n].setAttribute('aria-label',label(n)+' · '+t(!set?'Unanswered':ok?'Correct':'Review',!set?'未答':ok?'正确':'待复习'))
      const next=card.querySelector('[data-next]')
      next.hidden=!set
      if(set)next.firstChild.textContent=count===total?t('See results ','查看结果 '):t('Next open problem ','下一道未答题 ')
    })
  }
  function summary(){
    const points=correctCount(),total=items.length
    finish.querySelector('h2').textContent=t(points+' of '+total+' correct','答对 '+points+' / '+total+' 题')
    const list=find('.q-recap')
    list.replaceChildren()
    for(const [i,card] of items.entries()){
      const row=document.createElement('div')
      const review=document.createElement('button')
      review.textContent=(isCorrect(choices[i],i)?'✓ ':'× ')+label(i)
      review.addEventListener('click',()=>show(i))
      const note=document.createElement('p')
      note.textContent=card.querySelector('.q-habit').textContent
      row.append(review,note)
      list.append(row)
    }
    show(total)
  }
  function choose(n,value){
    if(n!==current||choices[n]>=0)return
    choices[n]=value
    const card=items[n]
    const ok=isCorrect(value,n)
    const details=card.querySelector('.q-explain')
    const response=details.querySelector('.q-response')
    const strong=response.querySelector('strong')
    strong.textContent=t(ok?'Correct. ':'Look again. ',ok?'答对了。':'再看一眼。')+strong.dataset.base
    details.open=true
    details.dataset.result=ok?'correct':'review'
    card.querySelectorAll('[data-option]').forEach((btn,i)=>{
      const answer=isCorrect(i,n)
      const selected=i===value
      btn.disabled=true
      btn.dataset.outcome=answer?'correct':selected?'wrong':'unused'
      btn.querySelector('.q-status').textContent=answer?(selected?t('✓ Yours','✓ 已选'):t('✓ Answer','✓ 答案')):selected?t('× Yours','× 已选'):''
    })
    score()
    response.focus({preventScroll:true})
    response.scrollIntoView({block:'nearest'})
  }
  items.forEach((card,n)=>{
    nav[n].addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
      event.preventDefault()
      show(n)
    })
    const strong=card.querySelector('.q-response strong')
    strong.dataset.base=strong.textContent
    card.querySelector('.q-static').hidden=true
    card.querySelector('.q-explain summary').hidden=true
    card.querySelector('.q-picks').hidden=false
    card.querySelectorAll('[data-option]').forEach((btn,i)=>btn.addEventListener('click',()=>choose(n,i)))
    card.querySelector('[data-next]').addEventListener('click',()=>{
      const candidates=items.map((_,idx)=>(idx+n+1)%items.length)
      const pending=candidates.find(k=>choices[k]===-1)
      if(pending===undefined)summary()
      else show(pending)
    })
  })
  copy.addEventListener('click',async()=>{
    if(!items[current])return
    const revision=++copyRevision
    const url=root.dataset.address+'#'+items[current].id
    try{
      await navigator.clipboard.writeText(url)
      if(revision===copyRevision)copy.textContent=t('Link copied','链接已复制')
    }catch{
      if(revision!==copyRevision)return
      const box=fallback.querySelector('input')
      fallback.hidden=false
      box.value=url
      box.focus()
      box.select()
      copy.textContent=t('Selected · copy manually','已选中，请手动复制')
    }
  })
  fallback.addEventListener('keydown',event=>{
    if(event.key==='Escape'){clearCopy();copy.focus()}
  })
  find('.q-save').addEventListener('click',()=>{
    const sheet=['# '+t('Six debugging puzzles','六道排错题')+' · '+correctCount()+' / '+items.length,'']
    items.forEach((card,n)=>{
      const picked=card.querySelectorAll('[data-option] span:first-of-type')[choices[n]]
      sheet.push('## '+(n+1)+'. '+label(n),'',t('Your choice','你的选择')+' · '+picked.textContent,'',card.querySelector('.q-response strong').dataset.base,'',card.querySelector('.q-response p').textContent,'',card.querySelector('.q-habit').textContent,'',root.dataset.address+'#'+card.id,'')
    })
    const url=URL.createObjectURL(new Blob([sheet.join('\n')],{type:'text/markdown;charset=utf-8'}))
    const file=document.createElement('a')
    file.href=url
    file.download=t('debugging-notes.md','六道排错题-复习笔记.md')
    file.click()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  })
  find('.q-replay').addEventListener('click',()=>{
    choices.fill(-1)
    for(const card of items){
      const details=card.querySelector('.q-explain')
      details.open=false
      delete details.dataset.result
      const strong=details.querySelector('strong')
      strong.textContent=strong.dataset.base
      card.querySelectorAll('[data-option]').forEach(btn=>{
        btn.disabled=false
        delete btn.dataset.outcome
        btn.querySelector('.q-status').textContent=''
      })
    }
    find('.q-recap').replaceChildren()
    score()
    show(0)
  })
  find('.q-tools').hidden=false
  find('.q-footnote').hidden=false
  root.classList.add('is-ready')
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#main'||location.hash==='#workshop')return
    readPosition()
  })
  score()
  readPosition()
})()
