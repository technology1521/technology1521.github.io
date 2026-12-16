'use strict'
const zh=document.documentElement.lang.startsWith('zh')
for (const outline of document.querySelectorAll('.transcript')) {
  const video=outline.closest('.clip').querySelector('video')
  const moments=[...outline.querySelectorAll('[data-at]')]
  const track=typeof VTTCue==='function' && typeof video.addTextTrack==='function'
    ?video.addTextTrack('subtitles',zh?'中文':'English',zh?'zh':'en'):null
  if (track) track.mode=zh||video.hasAttribute('data-bilingual')?'hidden':'showing'
  const rows=moments.map((stamp,i)=>{
    const item=stamp.parentNode
    const label=item.lastChild.textContent.trim()
    const start=Number(stamp.dataset.at)
    const end=Number(moments[i+1]?.dataset.at ?? video.dataset.end)
    if (track) track.addCue(new VTTCue(start,end,label))
    const jump=document.createElement('button')
    jump.type='button'
    jump.append(stamp,document.createTextNode(label))
    item.replaceChildren(jump)
    jump.addEventListener('click',()=>{
      video.currentTime=start
      video.play().catch(()=>video.focus())
      video.scrollIntoView({block:'nearest'})
    })
    return {jump,start,end}
  })
  function mark() {
    for (const {jump,start,end} of rows) {
      if (video.currentTime>=start && video.currentTime<end) jump.setAttribute('aria-current','time')
      else jump.removeAttribute('aria-current')
    }
  }
  video.addEventListener('timeupdate',mark)
  video.addEventListener('seeked',mark)
}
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
