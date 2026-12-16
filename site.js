'use strict'
const zh=document.documentElement.lang.startsWith('zh')
const filters=document.querySelector('.filters')
if (filters) {
  const buttons=[...filters.querySelectorAll('[data-show]')]
  const cards=[...document.querySelectorAll('.tool')]
  function show(category) {
    const selected=buttons.some(b=>b.dataset.show===category)?category:'all'
    let shown=0
    for (const card of cards) {
      card.hidden=selected!=='all'&&card.dataset.category!==selected
      if (!card.hidden) shown++
    }
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.show===selected))
    filters.querySelector('output').textContent=zh?'共 '+shown+' 款':shown+(shown===1?' TOOL':' TOOLS')
  }
  for (const button of buttons) button.addEventListener('click',()=>show(button.dataset.show))
  function reveal() {
    const match=cards.find(card=>'#'+card.id===location.hash)
    if (match&&match.hidden) {
      show('all')
      match.scrollIntoView()
    }
  }
  window.addEventListener('hashchange',reveal)
  show('all')
  filters.hidden=false
}
for (const button of document.querySelectorAll('button[data-copy]')) {
  const code=button.closest('figure').querySelector('code')
  const label=button.textContent
  let timer
  button.hidden=false
  button.addEventListener('click',async()=>{
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(code.textContent)
      button.textContent=zh?'已复制':'Copied'
    } catch {
      const range=document.createRange()
      range.selectNodeContents(code)
      const selection=window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      button.textContent=zh?'已选中，请手动复制':'Selected · copy manually'
    }
    timer=setTimeout(()=>{button.textContent=label},2800)
  })
}
