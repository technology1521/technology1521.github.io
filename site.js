'use strict'
const zh=document.documentElement.lang.startsWith('zh')
// Use the published guide URL even in a local checkout. Never copy its local path.
function setupClip(clip) {
  const video=clip.querySelector('video')
  if (location.protocol==='file:') {
    // The video already lives in the local checkout. Browsers may play a local
    // MP4 in the tab even when a download attribute is present.
    const local=clip.querySelector('a[download][href$=".mp4"]')
    if(local){
      local.removeAttribute('download')
      local.textContent=zh?'打开本地视频':'Open local video'
      local.target='_blank'
      local.rel='noopener'
    }
  }
  const button=clip.querySelector('.copy-time')
  const canonical=document.querySelector('link[rel=canonical]')?.href
  if (!button || !canonical) return
  const toggle=document.querySelector('a.translation')
  const alternate=toggle.href
  const action=button.querySelector('span')
  const initial=clip.closest('.screening')?(zh?'复制短片链接':'Copy film link'):action.textContent
  const notice=clip.querySelector('.link-result')
  const fallback=clip.querySelector('.link-field')
  const length=Number(video.dataset.end)
  const timeText=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
  const exactTime=s=>timeText(s)+String(s).replace(/^\d+/,'')
  const position=()=>{
    const t=Math.floor(video.currentTime*1000)/1000
    return !video.ended && t>0 && t<length ? t : 0
  }
  let clearing,revision=0,requested=null
  function refresh() {
    const t=position()
    const value=t ? (zh?'复制当前时间链接 ':'Copy link at ')+timeText(t) : initial
    if (action.textContent!==value) action.textContent=value
    if (video.paused && !video.seeking) toggle.href=alternate+(t?'#t='+t:'')
  }
  function seek() {
    if (requested===null) return
    const time=requested
    requested=null
    if (time>=video.duration) return
    video.pause()
    video.currentTime=time
    clip.scrollIntoView({block:'start'})
    refresh()
  }
  function openLink() {
    const stamp=/^#t=(\d{1,4}(?:\.\d{1,3})?)$/.exec(location.hash)
    const at=stamp ? Number(stamp[1]) : NaN
    requested=null
    toggle.href=alternate
    if (!(at>=0 && at<length)) return
    toggle.href=alternate+'#t='+at
    requested=at
    if (video.readyState>0) seek()
    else {
      video.preload='auto'
      video.load()
    }
  }
  function clear() {
    clearTimeout(clearing)
    fallback.hidden=true
    fallback.value=''
    notice.textContent=''
  }
  button.addEventListener('click',async()=>{
    const ticket=++revision
    clear()
    const at=position()
    const link=canonical+(at?'#t='+at:'')
    try {
      await navigator.clipboard.writeText(link)
      if (revision!==ticket) return
      notice.textContent=at
        ?(zh?'已复制，打开后从这里看 ':'Link copied · Opens at ')+exactTime(at)
        :(zh?'已复制链接':'Link copied')
      clearing=setTimeout(clear,3300)
    } catch {
      if (revision!==ticket) return
      notice.textContent=zh?'链接已选中，请手动复制。':'Link selected. Copy it manually.'
      fallback.value=link
      fallback.hidden=false
      fallback.focus()
      fallback.select()
    }
  })
  fallback.addEventListener('keydown',event=>{
    if(event.key==='Escape') {
      clear()
      button.focus()
    }
  })
  for(const name of ['timeupdate','seeked','pause','ended']) video.addEventListener(name,refresh)
  toggle.addEventListener('click',()=>{
    const at=position()
    if (requested===null) toggle.href=alternate+(at?'#t='+at:'')
  })
  video.addEventListener('loadedmetadata',seek)
  window.addEventListener('hashchange',openLink)
  button.hidden=false
  openLink()
  action.textContent=initial
}
for (const clip of document.querySelectorAll('.clip')) setupClip(clip)

for (const film of document.querySelectorAll('.screening')) {
  const video=film.querySelector('video')
  const shots=[...film.querySelectorAll('.stop')]
  const credits=Number([...film.querySelectorAll('.transcript [data-at]')].at(-1).dataset.at)
  const parts=shots.map((shot,i)=>{
    const start=Number(shot.dataset.from)
    const until=Number(shots[i+1]?.dataset.from ?? credits)
    const button=shot.querySelector('button')
    button.hidden=false
    button.addEventListener('click',()=>{
      video.currentTime=start
      video.play().catch(()=>video.focus())
      video.scrollIntoView({block:'nearest'})
    })
    return {button,start,until}
  })
  function update() {
    for(const {button,start,until} of parts){
      if(video.currentTime>=start && video.currentTime<until)button.setAttribute('aria-current','time')
      else button.removeAttribute('aria-current')
    }
  }
  video.addEventListener('timeupdate',update)
  video.addEventListener('seeked',update)
  update()
}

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
    if (track) {
      // Leave a millisecond before the next cue when a browser seeks to a boundary.
      const stop=i+1<moments.length && video.hasAttribute('data-bilingual') ? end-0.001 : end
      const cue=new VTTCue(start,stop,label)
      // The portrait Git film already has Chinese titles below the diagram.
      if (outline.closest('.calendar') && !zh) {
        cue.line=0
        cue.size=94
      }
      track.addCue(cue)
    }
    const jump=document.createElement('button')
    jump.type='button'
    jump.append(stamp,document.createTextNode(label))
    item.replaceChildren(jump)
    jump.addEventListener('click',()=>{
      video.currentTime=start
      video.play().catch(()=>video.focus())
      video.scrollIntoView({block:'nearest'})
    })
    return {jump,start,end,label}
  })
  // Browsers can open local .vtt links in the tab despite the download attribute.
  const captions=outline.closest('.clip').querySelector('a[download][href$=".vtt"]')
  if(captions && location.protocol==='file:'){
    const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23)
    const cues=rows.map(r=>stamp(r.start)+' --> '+stamp(r.end)+'\n'+r.label)
    captions.download=captions.href.split('/').at(-1)
    captions.href=URL.createObjectURL(new Blob(['WEBVTT\n\n'+cues.join('\n\n')+'\n'],{type:'text/vtt'}))
  }
  function mark() {
    for (const {jump,start,end} of rows) {
      if (video.currentTime>=start && video.currentTime<end) jump.setAttribute('aria-current','time')
      else jump.removeAttribute('aria-current')
    }
  }
  video.addEventListener('timeupdate',mark)
  video.addEventListener('seeked',mark)
}
// A file: link can open as text when the browser treats two local files as
// different origins. The listing is the same UTF-8 script shipped in data/.
if (location.protocol==='file:') {
  const source=document.querySelector('.script-source pre code')
  const file=document.querySelector('.data-files a[download="check_zip.py"]')
  const pattern=document.querySelector('#tabby-project')
  const savePattern=document.querySelector('a[download="five-orange-short.json"]')
  if(pattern && savePattern){
    savePattern.href=URL.createObjectURL(new Blob([pattern.content.textContent],{type:'application/json'}))
  }
  if(source&&file)file.href=URL.createObjectURL(new Blob([source.textContent],{type:'text/plain;charset=utf-8'}))
}
// Draw only the address field. The two PNGs below remain available without JS.
const stage=document.querySelector('.mask-stage')
if(stage){
  const slider=document.getElementById('edge')
  const crop=document.getElementById('mask-crop')
  const context=crop.getContext('2d')
  const card=new Image()
  const counts=slider.dataset.counts.split(',').map(Number)
  const presets=[...stage.querySelectorAll('[data-gap]')]
  function paint(){
    const n=slider.valueAsNumber
    const dark=counts[n]
    context.drawImage(card,44,80,144,56,0,0,144,56)
    context.fillStyle='#14151b'
    context.fillRect(28+n,10,316-n,36)
    document.getElementById('offset').textContent=n+' px'
    document.getElementById('solid').textContent=((316-n)*36).toLocaleString('en-US')
    document.getElementById('original').textContent=n*36
    document.getElementById('ink').textContent=dark
    const label=zh?n+' 像素，露出 '+dark+' 个字迹像素':n+' px, '+dark+' pixels of ink visible'
    slider.setAttribute('aria-valuetext',label)
    crop.setAttribute('aria-label',label)
    for(const preset of presets)preset.setAttribute('aria-pressed',String(+preset.dataset.gap===n))
  }
  card.onload=()=>{
    if (!context || card.naturalWidth!==464 || card.naturalHeight!==184) return
    slider.addEventListener('input',paint)
    for(const button of presets)button.addEventListener('click',()=>{
      slider.value=button.dataset.gap
      paint()
    })
    paint()
    stage.hidden=false
    document.querySelector('.simulation').hidden=false
  }
  card.src=document.getElementById('card-link').href
}

const yearDeck=document.querySelector('.year-deck')
if(yearDeck){
  const utc=document.getElementById('year-utc')
  const skip=document.getElementById('year-merge')
  const byCommitter=document.getElementById('year-field')
  const rows=yearDeck.querySelectorAll('.year-commit')
  function renderYears(){
    let total=0,older=0,omitted=0
    for(const row of rows){
      const data=row.dataset
      const ts=byCommitter.checked?data.committer:data.author
      const iso=utc.checked?new Date(ts).toISOString():ts
      const shown=iso.slice(0,4)
      const excluded=skip.checked&&Number(data.parents)>1
      if(excluded)omitted++
      else if(shown==='2025')total++
      else older++
      const zone=iso.endsWith('Z')||iso.endsWith('+00:00')?'UTC':iso.slice(-6)
      row.querySelector('span').textContent=iso.slice(5,10)+' '+iso.slice(11,19)+' '+zone
      row.querySelector('strong').textContent=excluded?(zh?'排除':'Skip'):shown
      row.dataset.which=excluded?'skip':shown
    }
    document.getElementById('year-column').textContent=byCommitter.checked?(zh?'提交者时间':'Committer'):(zh?'作者时间':'Author')
    yearDeck.querySelector('.year-total').textContent=total
    yearDeck.dataset.size=total
    const extra=omitted?(zh?' · 已排除 1 条':' · 1 skipped'):''
    document.getElementById('year-output').textContent=(zh?'2025 年 '+total+' 条 · 2024 年 '+older+' 条':'2025 · '+total+' / 2024 · '+older)+extra
    yearDeck.querySelector('code').textContent='git log '+(skip.checked?'--no-merges ':'')+'--format='+(byCommitter.checked?'%cI':'%aI')
    for(const button of yearDeck.querySelectorAll('[data-preset]')){
      const n=Number(button.dataset.preset)
      button.setAttribute('aria-pressed',String(!byCommitter.checked&&utc.checked===(n>0)&&skip.checked===(n===2)))
    }
  }
  yearDeck.addEventListener('change',renderYears)
  for(const button of yearDeck.querySelectorAll('[data-preset]'))button.addEventListener('click',()=>{
    const n=Number(button.dataset.preset)
    byCommitter.checked=false
    utc.checked=n>0
    skip.checked=n===2
    renderYears()
  })
  renderYears()
  yearDeck.hidden=false
}

const filters=document.querySelector('.filters')
if (filters) {
  const buttons=[...filters.querySelectorAll('[data-show]')]
  const cards=[...document.querySelectorAll('.tool')]
  const translation=document.querySelector('a.translation')
  const alternate=translation?.getAttribute('href')?.split('#')[0]
  const canonical=document.querySelector('link[rel=canonical]')?.getAttribute('href')
  const groups=new Map(buttons.map(button=>{
    const key=button.dataset.show
    return [key==='all'?'#tools':'#tools='+key,key]
  }))
  const destinations=new Set(['#main','#experiments','#guides',...cards.map(card=>'#'+card.id)])
  const share=filters.querySelector('a[data-filter-link]') || document.createElement('a')
  if (canonical?.startsWith('https://')) {
    share.dataset.filterLink=''
    share.textContent=zh?'本组链接':'Group link'
    share.title=zh?'右键或长按复制链接':'Right-click or press and hold to copy the link'
    if (!share.parentNode) filters.append(share)
    share.hidden=false
  } else share.hidden=true

  function restore() {
    const hash=location.hash
    const selected=groups.get(hash) || 'all'
    const fragment=groups.has(hash)||destinations.has(hash)?hash:hash.startsWith('#tools=')?'#tools':''
    if (fragment==='#tools' && hash!==fragment) history.replaceState(history.state,'',fragment)
    let shown=0
    for (const card of cards) {
      const topics=(card.dataset.topics || '').split(/\s+/)
      card.hidden=selected!=='all' && card.dataset.category!==selected && !topics.includes(selected)
      if (!card.hidden) shown++
    }
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.show===selected))
    filters.querySelector('output').textContent=zh?'共 '+shown+' 款':shown+(shown===1?' TOOL':' TOOLS')
    if (alternate) translation.setAttribute('href',alternate+fragment)
    // Share only a published URL and a whitelisted group. Never include a query or local path.
    if (!share.hidden) share.href=canonical.split(/[?#]/)[0]+(groups.has(hash)?hash:'#tools')
  }
  for (const button of buttons) button.addEventListener('click',()=>{
    const key=button.dataset.show
    const hash=key==='all'?'#tools':'#tools='+key
    // Setting location.hash would scroll to the filter bar when clearing a selection.
    if (hash!==location.hash) history.pushState(null,'',hash)
    restore()
  })
  window.addEventListener('popstate',restore)
  window.addEventListener('hashchange',restore)
  restore()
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
