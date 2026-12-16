(() => {
  'use strict'
  const lab=document.querySelector('.gap-lab')
  if(!lab) return
  const {starts,en,zh,trials}=JSON.parse(lab.dataset.series)
  const chinese=document.documentElement.lang.startsWith('zh')
  const t=(a,b)=>chinese?b:a
  const get=selector=>lab.querySelector(selector)
  const samples=lab.querySelectorAll('[data-sample]')
  const lines=lab.querySelectorAll('[data-cue]')
  const timing=get('#gap-method')
  const signed=ms=>ms>0?'+'+ms:ms<0?'−'+Math.abs(ms):'0'
  const seconds=ms=>(ms/1000).toFixed(3)
  let sample='pause',cue=3

  function show(){
    const choices=trials.filter(row=>row.caseName===sample)
    for(const option of timing.options) option.disabled=!choices.some(row=>row.model===option.value)
    const row=choices.find(row=>row.model===timing.value) || choices.find(row=>row.model==='two')
    timing.value=row.model
    const {startErrorMs,endErrorMs,rows,unpaired}=row
    const a=starts[cue],end=a+(sample==='short' && cue===3?900:1800)
    const delta=startErrorMs[cue],b=a+delta,stop=end+endErrorMs[cue]
    const overlap=Math.max(0,Math.min(end,stop)-Math.max(a,b))
    const needed=Math.min(end-a,stop-b)/2
    const paired=overlap>=needed
    for(const button of samples) button.setAttribute('aria-pressed',String(button.dataset.sample===sample))
    for(const [n,button] of lines.entries()){
      const gap=signed(startErrorMs[n])
      button.setAttribute('aria-pressed',String(n===cue))
      button.setAttribute('aria-label',t('Line '+(n+1)+', '+gap+' ms','第 '+(n+1)+' 句，'+gap+' 毫秒'))
      button.querySelector('span').textContent=gap
    }
    get('#gap-label').textContent=t('Line '+(cue+1)+' / 7 · Start gap','第 '+(cue+1)+' / 7 句 · 起点差')
    get('#gap-value').textContent=signed(delta)+' ms'
    // Both lanes share a five-second window starting 750 ms before A.
    for(const [track,text,start,finish] of [['A',en[cue],a,end],['B',zh[cue],b,stop]]){
      const lane=get('[data-lane="'+track+'"]')
      lane.querySelector('.gap-copy').textContent=text
      lane.querySelector('.gap-time').textContent=seconds(start)+' – '+seconds(finish)+' s'
      const bar=lane.querySelector('.gap-bar')
      bar.setAttribute('x',start-a+750)
      bar.setAttribute('width',finish-start)
    }
    lab.querySelectorAll('.gap-scale span').forEach((el,n)=>{el.textContent=seconds(a-750+n*2500)})
    const match=paired?t('Paired','已配对'):t('Unpaired','待匹配')
    get('#gap-status').textContent=t(
      `Line ${cue+1} · ${signed(delta)} ms · ${match}. ${overlap} ms overlap, ${needed} ms needed. ${rows} rows, ${unpaired} unpaired.`,
      `第 ${cue+1} 句 · ${signed(delta)} 毫秒 · ${match}。重叠 ${overlap} 毫秒，至少需要 ${needed} 毫秒。共 ${rows} 行，待匹配 ${unpaired} 行。`)
    get('#gap-hint').textContent={
      pause:t('Try Short line 4. The same pause affects a shorter subtitle.','试试「第 4 句缩短」，看看同一段停顿对短句的影响。'),
      short:t('Switch between Two points and Scene cuts. Line 4 is 0.9 s in both source files.','切换「两点校时」和「分段校时」。两份原字幕的第 4 句都只有 0.9 秒。'),
      drift:t('Compare −500 ms with Two points. Check the seventh line.','对比「−500 ms」和「两点校时」，留意第 7 句的误差。'),
      fixed:t('Try −500 ms. The same shift works on all seven lines.','试试「−500 ms」，一次平移就能对齐全部七句。')
    }[sample]
  }
  for(const button of samples) button.onclick=()=>{
    sample=button.dataset.sample
    if(sample==='short') cue=3
    show()
  }
  for(const button of lines) button.onclick=()=>{cue=Number(button.dataset.cue);show()}
  timing.onchange=show
  get('#gap-reset').onclick=()=>{sample='pause';cue=3;timing.value='two';show()}
  show()
  lab.hidden=false
})()
