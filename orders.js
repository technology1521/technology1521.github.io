'use strict'
;(() => {
  for (const section of document.querySelectorAll('.orders .ord-lab')) {
    const tabs=section.querySelector('.ord-tabs')
    const buttons=[...tabs.querySelectorAll('[data-ord-select]')]
    const sheets=[...section.querySelectorAll('[data-ord-set]')]
    const live=section.querySelector('.ord-live')
    if(!tabs.hidden) continue
    function select(button,announce) {
      const id=button.dataset.ordSelect
      const selected=sheets.find(panel=>panel.dataset.ordSet===id)
      if(!selected) return
      for(const tab of buttons) tab.setAttribute('aria-pressed',String(tab===button))
      for(const panel of sheets) panel.hidden=panel!==selected
      if(announce){
        const result=[...selected.querySelectorAll('.ord-strip > *')].map(el=>el.textContent)
        live.textContent=[button.textContent,...result,selected.querySelector('p').textContent].join(' · ')
      }
    }
    for(const tab of buttons) tab.addEventListener('click',()=>select(tab,true))
    select(buttons[0],false)
    tabs.hidden=false
  }
})()
