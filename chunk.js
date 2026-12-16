'use strict'
;(() => {
  const root=document.querySelector('.chunk')
  if(!root || !window.TextDecoder)return
  const zh=document.documentElement.lang.startsWith('zh')
  const t=(en,cn)=>zh?cn:en
  const find=selector=>root.querySelector(selector)
  const range=find('#chunk-split')
  const wire=Uint8Array.from(find('.chunk-lab').dataset.bytes.match(/../g),x=>parseInt(x,16))
  const buttons=Array.from(root.querySelectorAll('[data-cut]'))
  const cells=Array.from(root.querySelectorAll('.chunk-bytes span'))
  const toggle=document.querySelector('a.translation')
  const alternate=toggle?.getAttribute('href')?.split('#')[0]
  const normalize=s=>s.replace(/\r\n?/g,'\n')
  function parse(text) {
    // This example uses only data fields. Wait for a blank line before dispatch.
    const lines=normalize(text).split('\n')
    lines.pop()
    const events=[]
    let data=[]
    for(const line of lines) {
      if(line.startsWith('data:'))data.push(line.slice(5).replace(/^ /,''))
      else if(line==='data')data.push('')
      else if(line==='') {
        if(data.length)events.push(data.join('\n'))
        data=[]
      }
    }
    return events
  }
  const expected=parse(new TextDecoder().decode(wire))
  const hex=n=>n.toString(16).toUpperCase().padStart(2,'0')
  const glyph=n=>n===13?'CR':n===10?'LF':n===32?'SP':n>127?'·':String.fromCharCode(n)
  function render(cut) {
    const a=wire.subarray(0,cut), b=wire.subarray(cut)
    const decoder=new TextDecoder('utf-8',{fatal:true})
    const left=decoder.decode(a,{stream:true})
    const right=decoder.decode(b)
    const results=[
      parse(new TextDecoder().decode(a)+new TextDecoder().decode(b)),
      parse(normalize(left)+normalize(right)),
      [...parse(left),...parse(right)],
      parse(left+right)
    ]
    range.value=String(cut)
    range.setAttribute('aria-valuetext',t('First read '+cut+' bytes, second read '+b.length+' bytes','首次读取 '+cut+' 字节，第二次读取 '+b.length+' 字节'))
    for(const btn of buttons)btn.setAttribute('aria-pressed',String(Number(btn.dataset.cut)===cut))
    find('[data-left]').textContent=cut
    find('[data-right]').textContent=b.length
    cells.forEach((cell,i)=>{
      const n=wire[cut+i-4]
      cell.querySelector('b').textContent=n===undefined?'–':hex(n)
      cell.querySelector('small').textContent=n===undefined?' ':glyph(n)
    })
    const changed=[]
    results.forEach((events,i)=>{
      const same=JSON.stringify(events)===JSON.stringify(expected)
      const row=find('[data-result="'+i+'"]')
      const text=events.filter(s=>s!=='[DONE]').join('')
      row.dataset.exact=String(same)
      row.querySelector('code').textContent=text
      row.querySelector('output').textContent=(same?t('Match','相同'):t('Changed','有变化'))+' · '+events.length+t(' events',' 条')
      if(!same)changed.push(i)
    })
    const message=changed.includes(0)?t('This cut splits a UTF-8 character. Decoding each read alone writes replacement characters into the message.','这里切开了一个 UTF-8 字符。分别解码两段时，原字会被替换字符占据。'):
      changed.includes(1)?t('CR ends the first read. LF starts the second. Normalizing them separately creates a blank line and a fifth event.','第一段末尾是 CR，第二段开头是 LF。分别转换换行会多出一个空行，消息从 4 条变成 5 条。'):
      changed.length?t('The first read ends inside a message. A fresh parser for each read loses part of the event sequence.','第一段停在一条消息中间。每次读取都重新解析，未完成的内容就丢了。'):
      t('All four methods preserve these events at this cut. Try 24 or 52.','在这个位置切开，四种方法都保留了完整消息。再试试 24 或 52。')
    find('.chunk-feedback').textContent=message
    if(alternate)toggle.setAttribute('href',alternate+'#cut='+cut)
  }
  function start(){
    const match=/^#cut=([1-9]\d?)$/.exec(location.hash)
    render(match && Number(match[1])<wire.length?Number(match[1]):24)
  }
  range.addEventListener('input',()=>render(range.valueAsNumber))
  for(const btn of buttons)btn.addEventListener('click',()=>render(Number(btn.dataset.cut)))
  window.addEventListener('hashchange',start)
  start()
  find('.chunk-controls').hidden=false
})()
