'use strict'
;(()=>{
  // From a file URL some browsers navigate to the text instead of saving it.
  // A local Blob lets the reader keep the worksheet open while downloading.
  if(location.protocol==='file:'){
    for(const link of document.querySelectorAll('a[data-sample]')){
      const data=document.querySelector('template[data-file="'+link.download+'"]')
      if(data)link.href=URL.createObjectURL(new Blob([data.content.textContent],{type:'application/octet-stream'}))
    }
  }
  const cn=document.documentElement.lang.startsWith('zh')
  const el=id=>document.getElementById(id)
  const items=el('sheet-items')
  const ticket=document.querySelector('.math-ticket')
  const total=Number(ticket.dataset.base)
  const num=n=>n.toLocaleString('en-US')
  const money=n=>'$'+n/1e6
  function reconcile(){
    const extra=[...items.querySelectorAll(':checked')].reduce((n,input)=>n+Number(input.value),0)
    const ratio=Math.round(extra*1000/total)/10
    el('sheet-total').textContent=num(total+extra)
    el('sheet-state').textContent=extra?
      (cn?'多算 '+num(extra):num(extra)+' extra')+' · +'+ratio+'%':
      (cn?'和记录一致':'Matches the record')
    ticket.classList.toggle('balanced',extra===0)
  }

  const durations=el('lifetimes')
  function price(){
    const inputs=durations.querySelectorAll('input')
    const long=inputs[1].checked
    el('row-rate').textContent=long?(cn?'第 5 行 · 12 小时':'Line 5 · 12 hours'):(cn?'第 4 行 · 30 分钟':'Line 4 · 30 min')
    el('row-price').textContent=money(Number(inputs[Number(long)].value))
  }

  const assume=el('zero-write')
  const batch=assume.closest('.math-batch')
  function addRow(){
    const {subtotal,extra}=batch.dataset
    const use=assume.checked
    el('row-count').textContent=(cn?'小计':'Subtotal')+' · '+(use?6:5)+' / 7'
    el('subtotal').textContent=money(Number(subtotal)+(use?Number(extra):0))
    el('pending').textContent=use?(cn?'待核实 · 第 6 行':'Pending · line 6'):(cn?'待核实 · 第 6、7 行':'Pending · lines 6 and 7')
  }
  for(const [group,update] of [[items,reconcile],[durations,price],[assume.parentElement,addRow]]){
    group.addEventListener('change',update)
    window.addEventListener('pageshow',update)
    update()
    group.hidden=false
  }
})()
