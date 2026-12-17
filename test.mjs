import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { tools, home, demo, source, download } from './catalogue.mjs'
import { examples } from './notes.mjs'
import { labs, guides } from './labs.mjs'
import { short, stops } from './short.mjs'
import { report, rows } from './report.mjs'
import { mask, fieldFilm, ink, full, gap } from './mask.mjs'
import { calendar, commits, results, yearFilm } from './calendar.mjs'
import { createHash } from 'node:crypto'
import { studies, feedPath } from './experiments.mjs'
import { questions } from './challenge.mjs'
import { quizItems } from './ai-quiz.mjs'
const page=path=>readFileSync(new URL('./'+path,import.meta.url),'utf8')
const siteMap=[...page('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const urls=new Set(siteMap)
test('the two-agent year counts shared dates once and the two-line sample crosses midnight in UTC',()=>{
  const tool=tools.find(t=>t.id==='agent-wrapped')
  assert.equal(tool.note,'overlapping-days')
  const prompts=page('data/agent-wrapped/midnight.jsonl').trim().split(/\r?\n/).map(line=>JSON.parse(line))
  assert.deepEqual(prompts.map(p=>p.type),['user','event_msg'])
  assert.equal(prompts[1].payload.type,'user_message')
  const dates=prompts.map(p=>new Date(p.timestamp))
  assert.equal(dates[1]-dates[0],600000)
  for(const [timeZone, expected] of [['UTC',['2025-12-31','2026-01-01']],['Asia/Shanghai',['2026-01-01']],['America/New_York',['2025-12-31']]]){
    const fmt=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',timeZone})
    assert.deepEqual([...new Set(dates.map(date=>fmt.format(date)))],expected)
  }
  for(const lang of ['en','zh']){
    const zh=lang==='zh', dir=zh?'zh/':''
    const slug=dir+'notes/'+tool.note+'/'
    const guide=page(slug+'index.html')
    assert(urls.has(home+slug))
    assert(page(dir+'index.html').includes('href="'+demo(tool,lang)+'"'))
    for(const term of ['1,134','1,529','2,663','172','205','127','250','--hide-hours','23:55','08:05','19:05','data/agent-wrapped/midnight.jsonl" download="midnight.jsonl"','captions/agent-wrapped.'+lang+'.vtt','share/agent-wrapped'+(zh?'-zh':'')+'.png'])assert(guide.includes(term),term)
    assert.equal(172+205-127,250)
    assert.equal(1134+1529,2663)
  }
})
test('check all three AI answers against the bilingual samples and preserve offline playback',()=>{
  for(const lang of ['en','zh']){
    const prefix=lang==='zh'?'zh/':''
    const items=quizItems(lang)
    const [score,pause,tokens]=items
    assert.equal(score.answer,1)
    assert('130 days'.includes('30 days') && Number.parseInt('130 days')!==30)
    const times=pause.timeline.times
    const intervals=times.slice(1).map((v,i)=>v-times[i])
    assert.equal(Math.max(...intervals),820)
    assert.equal(times[2]-times[0],prefix?1013:895)
    assert.equal(pause.options[pause.answer],(times[2]-times[0]).toLocaleString('en-US')+' ms')
    assert.equal(tokens.options[tokens.answer],(10000+1000).toLocaleString('en-US'))
    assert.equal(new Set(items.map(x=>x.answer)).size,3)
    const route=prefix+'ai-quiz/'
    const published=page(route+'index.html')
    const download='data/ai-quiz/three-numbers-'+lang+'.html'
    const standalone=page(download)
    assert(urls.has(home+route))
    assert(page(prefix+'index.html').includes('href="ai-quiz/index.html"'))
    assert(published.includes(download+'"'))
    assert(published.includes('property="og:image" content="'+home+'share/ai-quiz-'+lang+'.png"'))
    assert(standalone.includes('rel="canonical" href="'+home+route+'"'))
    assert(!/<(?:script|img|video)\b[^>]*\bsrc=|rel="stylesheet"/.test(standalone))
    const policy=standalone.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]
    assert(policy.includes("default-src 'none'"))
    const inline=Array.from(standalone.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g))
    assert.deepEqual(inline.map(m=>m[1]),['style','script','script'])
    for (const [,kind,body] of inline){
      const hash=createHash('sha256').update(body).digest('base64')
      assert(policy.split(';').some(s=>s.trim().startsWith(kind+'-src ')&&s.includes("'sha256-"+hash+"'")))
    }
    for(const q of items){
      const guide=page(prefix+'notes/'+q.slug+'/index.html')
      assert(guide.includes('ai-quiz/index.html#'+q.key+'"'))
      assert(standalone.includes('href="'+home+prefix+'notes/'+q.slug+'/"'))
      assert(published.includes('href="../notes/'+q.slug+'/index.html"'))
      for(const html of [published,standalone]){
        assert(html.includes('id="'+q.key+'" data-right="'+q.answer+'"'))
        assert(html.replaceAll('&amp;','&').includes('href="'+home+q.demo+'"'))
        assert(html.includes('href="https://github.com/technology1521/'+q.repo+'"'))
      }
    }
  }
})
test('puzzles lead to the matching experiment in both languages and the kit is intact',()=>{
  const ids=questions.map(q=>q.id)
  assert.equal(new Set(ids).size,6)
  const workshop=['csv-order-lines','git-year-count','mask-check','source-zip-vs-html','sse-byte-split','subtitle-gap']
  assert.deepEqual(ids.slice().sort(),workshop)
  assert(workshop.every(id=>studies.some(s=>s.article.note===id)))
  const file='debugging-workshop-v1.zip'
  const data=readFileSync(new URL('./data/challenge/'+file,import.meta.url))
  const sha=createHash('sha256').update(data).digest('hex')
  assert.equal(page('data/challenge/debugging-workshop-v1-sha256.txt'),sha+'  '+file+'\n')
  for(const prefix of ['','zh/']){
    const path=prefix+'challenge/'
    assert(urls.has(home+path))
    const html=page(path+'index.html')
    assert(html.includes('data-address="'+home+path+'"'))
    assert(html.includes('data/challenge/'+file+'" download'))
    assert(html.includes((data.length/1e6).toFixed(2)+' MB'))
    assert(page(prefix+'index.html').includes('href="challenge/index.html"'))
    assert(page(prefix+'experiments/index.html').includes('href="../challenge/index.html"'))
    const cards=html.match(/<article class="q-problem"[\s\S]+?<\/article>/g)
    assert.equal(cards.length,6)
    for(const [n,card] of cards.entries()){
      assert(card.includes('id="'+ids[n]+'"'))
      assert(card.includes('href="../notes/'+ids[n]+'/index.html'+(questions[n].hash||'')+'"'))
      assert.equal((card.match(/data-option="/g)||[]).length,3)
      assert(card.includes('data-answer="'+[2,0,1,2,1,0][n]+'"'))
    }
  }
})
test('links to a shared moment use a public route and a timestamp within the clip',()=>{
  const links=[...page('README.md').matchAll(/\]\((https:[^\s()]+\/)#t=(\d+(?:\.\d{1,3})?)\)/g)]
  assert(links.length>=2)
  for(const [,url,at] of links) {
    assert(urls.has(url))
    const doc=page(url.slice(home.length)+'index.html')
    assert(doc.includes('rel="canonical" href="'+url+'"'))
    const duration=Number(doc.match(/<video [^>]*data-end="(\d+)"/)[1])
    assert(+at>=0 && +at<duration)
  }
})
test('an English and Chinese page for each guide, the short and the homepages',()=>{
  assert.equal(urls.size,2*(guides.length+studies.length+5))
  assert.equal(urls.size,siteMap.length)
  for(const prefix of ['', 'zh/']){
    const index=page(prefix+'index.html')
    assert(urls.has(home+prefix))
    assert(urls.has(home+prefix+'watch/'))
    assert(urls.has(home+prefix+'experiments/'))
    assert(index.includes('href="experiments/index.html"'))
    assert(index.includes('href="watch/index.html"'))
    assert(urls.has(home+prefix+'notes/'+report.note+'/'))
    assert(index.includes('href="notes/'+report.note+'/index.html"'))
    assert(urls.has(home+prefix+'notes/'+mask.note+'/'))
    assert(index.includes('href="notes/'+mask.note+'/index.html"'))
    assert(urls.has(home+prefix+'notes/'+calendar.note+'/'))
    assert(index.includes('href="notes/'+calendar.note+'/index.html"'))
    for(const tool of guides){
      assert(urls.has(home+prefix+'notes/'+tool.note+'/'))
      assert(index.includes('href="notes/'+tool.note+'/index.html"'))
      const detail=page(prefix+'notes/'+tool.note+'/index.html')
      for(const url of [source(tool),download(tool),demo(tool,prefix?'zh':'en')]){
        const anchor='href="'+url+'"'
        assert(detail.replaceAll('&amp;','&').includes(anchor),url)
        if(tools.includes(tool)) assert(index.replaceAll('&amp;','&').includes(anchor),url)
      }
    }
  }
})
test('the five Git objects and three text inputs produce the years recorded by Git',()=>{
  const route='data/'+calendar.note+'/'
  for(const [name,field,merges] of [['author','author',true],['committer','committer',true],['no-merges','author',false]]){
    const stamps=page(route+name+'.txt').trim().split('\n').map(Date.parse)
    const wanted=commits.filter(c=>merges||c.parents.length<2).map(c=>Date.parse(c[field]))
    assert.deepEqual(stamps.sort(),wanted.sort())
  }
  for(const row of results.rows){
    const select=commits.filter(c=>!row.key.endsWith('NoMerges')||c.parents.length<2)
    for(const year of [2024,2025]){
      const ids=select.filter(c=>{
        const date=row.key==='committerUtc'?c.committer:c.author
        const when=row.key.startsWith('author')?Number(date.slice(0,4)):new Date(date).getUTCFullYear()
        return when===year
      }).map(c=>c.id)
      assert.equal(ids.join(''),row['y'+String(year).slice(-2)])
    }
  }
})
test('the short links each segment to its own editor and the same step in the full walkthrough',()=>{
  assert.equal(stops.length,3)
  for(const prefix of ['', 'zh/']){
    const article=page(prefix+'watch/index.html')
    const film=article.match(/<video [^>]*>/)[0]
    assert(!film.includes('data-bilingual'))
    assert(film.includes('width="1080" height="1920"'))
    assert(film.includes('video/time-in-three.mp4'))
    assert(article.includes('content="'+home+'share/time-in-three.png"'))
    for(const {at,time,guide} of stops){
      const section=article.split('data-from="'+at+'">')[1].split('</section>')[0]
      assert(short.scenes.some(([start])=>start===at))
      assert(guide.scenes.some(([start])=>start===time))
      assert(section.includes('notes/'+guide.note+'/index.html#t='+time+'"'))
      assert(section.includes('href="'+source(guide)+'"'))
      assert(section.replaceAll('&amp;','&').includes('href="'+demo(guide,prefix?'zh':'en')+'"'))
    }
  }
})
test('measurements reconcile all 78 tracked paths with the three tagged ZIPs',()=>{
  assert.equal(rows.flatMap(r=>r.files).length,78)
  const sum=(files,attr)=>files.reduce((n,f)=>n+Number(f[attr]),0)
  for(const r of rows) {
    const images=r.files.filter(f=>f.category.endsWith('_image'))
    const opened=r.files.filter(f=>f.category==='opened')
    assert.equal(new Set(r.files.map(f=>f.path)).size,+r.tracked_files)
    assert.equal(sum(r.files,'bytes'),+r.tracked_B)
    assert.equal(sum(images,'zip_payload_bytes'),+r.zip_img_B)
    assert.equal(sum(r.files,'zip_payload_bytes')+Number(r.zip_headers_B),+r.tag_zip_B)
    assert.equal(+r.zip_img_B+Number(r.zip_other_B)+Number(r.zip_headers_B),+r.tag_zip_B)
    assert.equal(sum(opened,'bytes'),+r.first_B)
    for(const prefix of ['', 'zh/']){
      const html=page(prefix+'notes/'+report.note+'/index.html')
      assert(html.includes(r.sha))
      assert(html.includes((r.zip_img_B/r.tag_zip_B*100).toFixed(1)+'%'))
      for(const f of opened) assert(html.includes('<code>'+f.path+'</code>'))
    }
  }
  assert.equal(rows[0].zip_img_B,'254931')
  assert.equal((rows[0].tag_zip_B/rows[0].release_B).toFixed(1),'5.4')
})
test('the first stroke appears five columns in and both saved PNGs match the audit',()=>{
  const root='data/'+mask.note+'/'
  const audit=JSON.parse(page(root+'results.json'))
  const hash=file=>createHash('sha256').update(readFileSync(new URL(root+file,import.meta.url))).digest('hex')
  for(const f of ['card.png',full.export,gap.export])assert.equal(hash(f),audit.images[f].sha256)
  assert.equal(hash('inkveil-png-lab.zip'),'cf3edabe71a25b9933d695d27c333796710cc154751a214d2da890af84af5c5c')
  assert.equal(ink.length,25)
  assert.equal(ink.findIndex(n=>n>0),5)
  assert.equal(ink.at(-1),176)
  assert.equal(full.selected-gap.selected,gap.strip.unchanged)
  assert.equal(gap.strip.unchanged,864)
  for (const prefix of ['', 'zh/']){
    const html=page(prefix+'notes/'+mask.note+'/index.html')
    assert(html.includes('video/'+fieldFilm.id+'.mp4'))
    assert(html.includes('width="1080" height="1920"'))
    assert(html.includes('data-counts="'+ink.join(',')+'"'))
    assert(page(prefix+'notes/redact-a-screenshot/index.html').includes('../'+mask.note+'/index.html'))
  }
})
test('the same missing footnote calls for review or a regression depending on the original events',()=>{
  const dir='data/missing-citation/'
  const results=JSON.parse(page(dir+'outcomes.json'))
  const byKey=new Map(results.map(r=>[r.source+'-'+r.mode,r]))
  assert.equal(byKey.size,6)
  const ambiguous=byKey.get('citation-auto')
  const absent=byKey.get('omitted-auto')
  assert.equal(ambiguous.text,absent.text)
  assert.deepEqual([ambiguous.issue,ambiguous.event,ambiguous.state],['ambiguousArray',2,'review'])
  assert.equal(absent.state,'regression')
  assert.equal(byKey.get('omitted-plain').state,'regression')
  for(const key of ['delta-auto','citation-plain']){
    const r=byKey.get(key)
    assert.deepEqual([r.text,r.state],['See[1].','passed'])
  }
  assert.equal(byKey.get('delta-plain').state,'regression')
  const kit=readFileSync(new URL(dir+'missing-citation.zip',import.meta.url))
  const sha=createHash('sha256').update(kit).digest('hex')
  assert.equal(page(dir+'SHA256SUMS.txt').trim(),sha+'  missing-citation.zip')
  for(const prefix of ['','zh/']){
    const html=page(prefix+'notes/missing-citation/index.html')
    for(const key of byKey.keys())assert(html.includes('data-pair="'+key+'"'))
    assert(html.includes('node replay.mjs --save citation plain kept'))
    assert(html.includes('node replay.mjs --save omitted auto missing'))
    for(const guide of ['same-score','sse-timing']){
      assert(page(prefix+'notes/'+guide+'/index.html').includes('../missing-citation/index.html'))
    }
  }
})

test('the replay reports score the same two queue replies in opposite orders',()=>{
  const dir='data/eight-minutes/'
  const kit=readFileSync(new URL(dir+'stream-replay-lab.zip',import.meta.url))
  const digest=createHash('sha256').update(kit).digest('hex')
  assert.equal(page(dir+'SHA256SUMS.txt').trim(),digest+'  stream-replay-lab.zip')
  for(const [name,state,scores,values] of [['regression','regression',[3,2],[8,'8']],['fixed','improved',[2,3],['8',8]]]){
    const report=JSON.parse(page(dir+name+'.html').match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1])
    const i=report.suite.cases.findIndex(c=>c.id==='queue-status')
    assert.equal(i,1)
    assert.deepEqual(report.suite.cases[i].checks,[{pointer:'/minutes',is:8}])
    assert.deepEqual(report.comparisons[0].states,['passed',state,'passed'])
    assert.equal(report.blocked,name==='regression')
    assert.deepEqual(report.runs.map(r=>r.summary.passed),scores)
    const pair=report.runs.map(r=>JSON.parse(r.rows[i].output))
    assert.deepEqual(pair.map(p=>p.minutes),values)
    assert.equal(pair[0].reply,pair[1].reply)
    for(const lang of ['en','zh']){
      const prefix=lang==='zh'?'zh/':''
      const lab=page(prefix+'notes/eight-minutes/index.html')
      assert(lab.includes(dir+name+'.html?lang='+lang+'"'))
      assert(lab.includes(pair[0].reply))
      assert(lab.includes('href="../missing-citation/index.html"'))
      assert(lab.includes('stream-tape/#sample=split&amp;event=2&amp;lang='+lang))
    }
  }
})

test('both rule experiments link to the exact public demo and explain the control group',()=>{
  for(const prefix of ['','zh/']){
    const html=page(prefix+'notes/check-the-checks/index.html')
    assert(urls.has(home+prefix+'notes/check-the-checks/'))
    assert(html.includes(home+'prompt-race/#checks'+(prefix?'-zh':'')+'"'))
    assert(html.includes('node examples/check-the-checks/days.mjs'))
    for(const path of ['same-score','blind-review']) {
      assert(page(prefix+'notes/'+path+'/index.html').includes('../check-the-checks/index.html'))
    }
    const rows=Array.from(html.matchAll(/<td>(\d) \/ 3<\/td>/g),row=>Number(row[1]))
    assert.deepEqual(rows,[3,0,2,3])
    assert(html.includes('1<mark>30 days</mark>'))
  }
})
test('the ferry board uses the same PNG inputs and GIF as the published Frame Delta example',()=>{
  for(const [file,digest] of Object.entries({
    'before.png':'e21a517e0a98e7eb3f3bb852b1dc85afe21b040e5d4f894ec6a91726e5e23d80',
    'after.png':'b311007373e4e9aa5f94935cd385cb7102872cf8751c07cad46d40c9172b2bdc',
    'ferry.gif':'eda103eed2bbed71d7e8cc0354c6701557e4ad1e4137d63bf86e145df5e75140'
  })){
    const data=readFileSync(new URL('./data/ferry-changes/'+file,import.meta.url))
    assert.equal(createHash('sha256').update(data).digest('hex'),digest)
  }
  for(const prefix of ['','zh/']){
    assert(urls.has(home+prefix+'notes/ferry-changes/'))
    const html=page(prefix+'notes/ferry-changes/index.html')
    assert.equal((html.match(/data-area="/g)||[]).length,4)
    assert(html.includes(home+'frame-delta/#ferry'+(prefix?'-zh':'')+'"'))
    assert(html.includes('data-src="') && html.includes('ferry.gif'))
    assert(!/<img [^>]*src="[^"]*\.gif"/.test(html))
    const order=page(prefix+'notes/csv-order-lines/index.html')
    for(const preset of ['id','line','reordered'])assert(order.includes(home+'rowshift/#'+(prefix?'zh':'en')+'/orders-'+preset+'"'))
  }
})
test('each reader gets the same studies as the site in the language they selected',()=>{
  for(const lang of ['en','zh']){
    const root=lang==='en'?'':'zh/'
    const list=page(root+'experiments/index.html')
    const atom=page(feedPath(lang))
    assert.equal((atom.match(/<entry>/g)||[]).length,studies.length)
    const ids=new Set([...atom.matchAll(/<entry>\s+<id>([^<]+)<\/id>/g)].map(m=>m[1]))
    assert.equal(ids.size,studies.length)
    for(const {article} of studies){
      const path='notes/'+article.note+'/'
      assert(ids.has(home+root+path))
      assert(list.includes('href="../'+path+'index.html"'))
      assert(page(root+path+'index.html').includes('href="'+home+feedPath(lang)+'"'))
    }
  }
})
test('seven usage records reproduce the two partial estimates with integer microdollars',()=>{
  const dir='data/token-math/'
  const kit=readFileSync(new URL(dir+'token-math.zip',import.meta.url))
  const sha=createHash('sha256').update(kit).digest('hex')
  assert.equal(page(dir+'SHA256SUMS.txt').trim(),sha+'  token-math.zip')
  const records=page(dir+'usage.jsonl').trim().split(/\r?\n/).map(line=>JSON.parse(line))
  const rates=JSON.parse(page(dir+'rates.json'))
  const [header,...lines]=page(dir+'expected.csv').trimEnd().split(/\r?\n/)
  assert.equal(lines.length,7)
  assert.equal(records.length,7)
  const asMicros=usd=>usd===''?null:Math.round(Number(usd)*1e6)
  const totals=[[],[]]
  for(const [i,{id,usage:u,type}] of records.entries()){
    const ref=Object.fromEntries(header.split(',').map((key,j)=>[key,lines[i].split(',')[j]]))
    const raw=u.prompt_tokens??u.input_tokens
    const out=u.completion_tokens??u.output_tokens
    const fields=u.prompt_tokens_details??u.input_tokens_details
    const reads=fields?.cached_tokens??u.cache_read_input_tokens
    const thoughts=(u.completion_tokens_details??u.output_tokens_details)?.reasoning_tokens
    const fmt=type==='message'?'messages':u.prompt_tokens?'chat':'responses'
    const writes=fmt==='messages'?u.cache_creation_input_tokens:fmt==='chat'?0:fields.cache_write_tokens
    const input=raw+(fmt==='messages'?reads+writes:0)
    const price=rates[fmt]
    const ttl=fields?.cache_write_tokens_details
    assert.equal(ref.case,id)
    assert.equal(input+out,15000)
    assert.equal(String(input+out+reads+(thoughts??0)+(writes??0)),ref.duplicate_total)
    assert.equal(ref.reasoning,thoughts?.toString()??'')
    for(const assume of [0,1]){
      const missing=writes===undefined&&!assume
      const amount=missing||writes&&!ttl?null:
        (input-reads-(writes??0))*Number(price.regular)+reads*Number(price.read)+out*Number(price.output)+
        (ttl?ttl.ttl_30m_tokens*Number(price.writeShort)+ttl.ttl_12h_tokens*Number(price.writeLong):0)
      assert.equal(amount,asMicros(assume?ref.usd_assume_no_writes:ref.usd),id)
      if(amount!==null)totals[assume].push(amount)
    }
  }
  assert.deepEqual(totals.map(v=>[v.length,v.reduce((sum,n)=>sum+n,0)]),[[5,155000],[6,183000]])
  assert.equal(totals[0][4]-totals[0][3],6000)
  for(const prefix of ['','zh/']){
    const detail=page(prefix+'notes/token-math/index.html')
    for(const name of ['token-math.zip','rates.json','usage.jsonl','expected.csv','SHA256SUMS.txt'])assert(detail.includes(dir+name+'"'))
    for(const name of ['usage.jsonl','rates.json','expected.csv'])assert(detail.includes('<template data-file="'+name+'">'+
      page(dir+name).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')+'</template>'))
    assert(detail.includes('href="../count-tokens-once/index.html"'))
  }
})
test('token receipts use three pricing models and keep the offline examples reachable',()=>{
  const tool=tools.find(t=>t.id==='token-receipt')
  for(const lang of ['en','zh']){
    const html=page((lang==='zh'?'zh/':'')+'notes/'+tool.note+'/index.html')
    for(const n of ['11,000','19,400','8,400','0.014','0.01875'])assert(html.includes(n))
    for(const name of ['messages','responses','review'])assert(html.includes(demo(tool,lang)+'&amp;sample='+name))
    assert(html.includes(download(tool)))
    const track=page('captions/token-receipt.'+lang+'.vtt')
    for(const scene of tool.scenes)assert(track.includes(scene[lang==='en'?1:2]))
    assert(html.includes('captions/token-receipt.'+lang+'.vtt'))
  }
})
test('the handoff keeps the original three message numbers and omits the room in both examples',()=>{
  const tool=tools.find(t=>t.id==='turn-folio')
  assert.equal(tool.note,'three-of-eight')
  assert.equal(tool.category,'developer')
  assert(tool.topics.includes('ai'))
  for(const lang of ['en','zh']){
    const zh=lang==='zh'
    const file='save-'+lang+'.json'
    const room=zh?'杜松':'Juniper'
    const {messages}=JSON.parse(page('data/turn-folio/'+file))
    assert.equal(messages.length,8)
    const rows=messages.map(({content},i)=>[i+1,content])
    assert.deepEqual(rows.filter(([,s])=>s.includes(room)).map(([n])=>n),[5])
    assert.deepEqual(rows.filter(([,s])=>s.includes('```')).map(([n])=>n),[4])
    const html=page((zh?'zh/':'')+'notes/'+tool.note+'/index.html')
    const ids=Array.from(html.matchAll(/<th scope="row">#(\d+)<\/th>/g),m=>Number(m[1]))
    assert.deepEqual(ids,[3,4,8])
    const selected=ids.map(id=>messages[id-1].content)
    assert(!selected.join('\n').includes(room))
    assert(selected[0].includes(zh?'同一时间':'one save at a time'))
    assert(selected[1].includes('finally'))
    assert(selected[2].includes(zh?'80 毫秒':'80 ms'))
    assert(selected[2].includes(zh?'再点一次':'next click'))
    assert(html.includes('data/turn-folio/'+file+'" download="'+file+'"'))
    assert(html.includes('share/turn-folio'+(zh?'-zh':'')+'.png'))
    for(const text of [room,'#5','3-4, 8',zh?'按编号添加':'Add by number',zh?'预览文件':'Preview file','captions/turn-folio.'+lang+'.vtt'])assert(html.includes(text),text)
    const vtt=page('captions/turn-folio.'+lang+'.vtt')
    for(const scene of tool.scenes)assert(vtt.includes(scene[zh?2:1]))
  }
})
test('the ocean guide removes the right row and ships the original image set',()=>{
  const tool=tools.find(t=>t.id==='scroll-splice')
  const kit='data/scroll-splice/ocean-joins.zip'
  const raw=readFileSync(new URL('./'+kit,import.meta.url))
  assert.equal(createHash('sha256').update(raw).digest('hex'),'b08e8faa4dd9e799d5457453fcf05205c52077ffdb61521bd567717b08c7a7d0')
  const body=760-68-44
  const complete=3*body-232-176+68+44
  assert.equal(complete*560,922880)
  for(const lang of ['en','zh']){
    const prefix=lang==='zh'?'zh/':''
    const html=page(prefix+'notes/'+tool.note+'/index.html')
    for(const value of ['560 × '+complete,'560 × '+(complete-1),String(760-44+1),'68 + 232 = 300','68 + 233 = 301','922,880',kit,'whole.png'])assert(html.includes(value),value)
    assert(html.includes('download="ocean-joins.zip"'))
    assert(html.includes('share/scroll-splice'+(lang==='zh'?'-zh':'')+'.png'))
    const vtt=page('captions/scroll-splice.'+lang+'.vtt')
    for(const scene of tool.scenes)assert(vtt.includes(scene[lang==='zh'?2:1]))
  }
})
test('the actual cat download has three marked beads and a five-bead shortage in B only',()=>{
  const tool=tools.find(t=>t.id==='bead-ledger')
  const data=JSON.parse(page('data/bead-ledger/five-orange-short.json'))
  assert.equal(data.format,'bead-ledger/1')
  assert.equal(data.cols*data.rows,data.cells.length)
  assert.equal(data.cells.length,841)
  const need=data.palette.map((color,id)=>data.cells.filter(cell=>cell===id).length)
  const sum=arr=>arr.reduce((a,b)=>a+b,0)
  assert.deepEqual(need.slice(0,2),[188,154])
  assert.equal(sum(need.slice(2)),268)
  assert.equal(sum(need),610)
  assert.equal(sum(data.stock),625)
  assert.deepEqual(data.stock.map((n,i)=>n-need[i]),[20,-5,0,0,0,0,0,0,0])
  const firstRow=data.cells.slice(0,data.cols).flatMap((n,i)=>n===-1?[]:[i])
  assert.deepEqual(data.done,firstRow.slice(0,3))
  assert(firstRow.length>=4)
  for(const lang of ['en','zh']){
    const prefix=lang==='zh'?'zh/':''
    const html=page(prefix+'notes/'+tool.note+'/index.html')
    for(const k of ['cat','coast','cherry'])assert(html.includes(demo(tool,lang)+'&amp;sample='+k))
    for(const f of ['cat-'+lang,'lighthouse-zh'])assert(html.includes(home+'bead-ledger/'+f+'.pdf'))
    assert(html.includes('download="five-orange-short.json"'))
    for(const fact of ['625','610','154 − 149 = 5','807','4 / 610'])assert(html.includes(fact))
    const vtt=page('captions/bead-ledger.'+lang+'.vtt')
    for(const scene of tool.scenes)assert(vtt.includes(scene[lang==='zh'?2:1]))
    assert(html.includes('share/bead-ledger'+(lang==='zh'?'-zh':'')+'.png'))
  }
})
test('the five Mondays guide opens the original, wider hours and the proposed meeting',()=>{
  const meeting=tools.find(t=>t.id==='meeting-drift')
  for(const lang of ['en','zh']){
    const html=page((lang==='zh'?'zh/':'')+'notes/'+meeting.note+'/index.html')
    const links=Array.from(html.matchAll(/href="([^"]+meeting-drift\/\?lang=\w+#date=[^"]+)"/g),m=>new URL(m[1].replaceAll('&amp;','&')))
    assert.deepEqual(links.map(link=>{
      assert.equal(link.searchParams.get('lang'),lang)
      const p=new URLSearchParams(link.hash.slice(1))
      assert.equal(p.get('date'),'2027-03-08')
      assert.equal(p.get('zones'),'America/New_York,Europe/London,Asia/Shanghai')
      return ['time','open','close','duration','weeks'].map(k=>p.get(k))
    }),[['09:00','480','1200','45','5'],['09:00','420','1260','45','5'],['07:00','420','1260','45','5']])
    assert(html.includes('20:45')&&html.includes('19:45'))
    const track=page('captions/meeting-drift.'+lang+'.vtt')
    for (const scene of meeting.scenes)assert(track.includes(scene[lang==='zh'?2:1]))
    assert(html.includes('share/meeting-drift'+(lang==='zh'?'-zh':'')+'.png'))
  }
})
test('captions cover each walkthrough continuously in both languages',()=>{
  const ms=s=>s.split(':').reduce((total,n)=>total*60+Number(n),0)
  for(const lab of [...labs,short,fieldFilm,yearFilm,...tools.filter(t=>['meeting-drift','bead-ledger','scroll-splice','turn-folio','agent-wrapped'].includes(t.id))])for(const lang of ['en','zh']){
    const blocks=page('captions/'+(lab.clip||lab.id)+'.'+lang+'.vtt').trim().split('\n\n')
    assert.equal(blocks.shift(),'WEBVTT')
    let time=0
    for(const block of blocks) {
      const [line,text]=block.split('\n')
      assert.match(line,/^\d\d:\d\d:\d\d\.\d{3} --> \d\d:\d\d:\d\d\.\d{3}$/)
      const [a,b]=line.split(' --> ').map(ms)
      assert.equal(a,time)
      assert(a<b && text.length>2)
      time=b
    }
    assert.equal(time,lab.duration)
  }
})
test('relative links work from a local checkout and translations agree',()=>{
  for(const url of urls){
    assert(url.startsWith(home))
    const file=new URL('./'+url.slice(home.length)+'index.html',import.meta.url)
    const html=readFileSync(file,'utf8')
    assert(html.includes('rel="canonical" href="'+url+'"'))
    assert.equal((html.match(/<h1>/g)||[]).length,1)
    const alternate=[...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    assert.equal(alternate.length,3)
    for(const [,lang,target] of alternate){
      assert(urls.has(target))
      assert.equal(target,home+(lang==='zh-CN'?'zh/':'')+url.slice(home.length).replace(/^zh\//,''))
    }
    for(const [,value] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
      const target=new URL(value,file)
      if(target.protocol==='file:'){
        assert(existsSync(target)&&statSync(target).isFile(),value)
        if(target.hash.startsWith('#t=')){
          assert.match(target.hash,/^#t=\d+(?:\.\d{1,3})?$/)
          const video=readFileSync(target,'utf8').match(/<video [^>]*data-end="(\d+)"/)
          assert(video && Number(target.hash.slice(3))<Number(video[1]),value)
        }else if(target.hash.startsWith('#cut=')){
          assert(target.pathname.endsWith('/notes/sse-byte-split/index.html'))
          assert.match(target.hash,/^#cut=[1-9]\d?$/)
          assert(+target.hash.slice(5)<statSync(new URL('./data/sse-byte-split/pier.sse',import.meta.url)).size)
        }else if(target.hash.startsWith('#tools=')){
          const root=readFileSync(target,'utf8')
          assert(root.includes('id="tools"')&&root.includes('data-show="'+target.hash.slice(7)+'"'),value)
        }else if(target.hash)assert(readFileSync(target,'utf8').includes('id="'+target.hash.slice(1)+'"'),value)
      }else assert.equal(target.protocol,'https:')
    }
    const image=html.match(/property="og:image" content="([^"]+)"/)[1]
    assert(image.startsWith(home+'share/'))
    assert(existsSync(new URL('./'+image.slice(home.length),import.meta.url)))
  }
})
test('worked examples reproduce the published numbers',()=>{
  const inventory=JSON.parse(examples['repo-size-map'])
  const total=rows=>rows.reduce((sum,file)=>sum+file.bytes,0)
  const atlas=inventory.filter(file=>file.path.startsWith('atlas/'))
  const reef=atlas.find(f=>f.path.endsWith('/reefs.webp'))
  assert.equal(total(inventory),31340487)
  assert.equal(total(atlas),11560823)
  const share=rows=>(100*reef.bytes/total(rows)).toFixed(1)
  assert.equal(share(atlas),'76.3')
  assert.equal(share(inventory),'28.1')
  inventory.find(f=>f.path==='rest.bin').bytes=0
  assert.equal(share(inventory),'76.3')
  const statusLight=21*21
  assert.equal(1104*684-statusLight,754695)
  const crew=examples['optional-or-null'].split('\n').map(s=>JSON.parse(s)).flatMap(v=>v.crew)
  assert.deepEqual(crew.filter(p=>!Object.hasOwn(p,'role')).map(p=>p.name),['Kai'])
  assert.deepEqual(crew.filter(p=>p.role===null).map(p=>p.name),['Jin'])
  const dates=examples['year-in-git'].split('\n')
  assert.equal(dates.filter(x=>x.startsWith('2026')).length,3)
  assert.equal(dates.filter(x=>new Date(x).getUTCFullYear()===2026).length,1)
  const times=Array.from(examples['sse-timing'].matchAll(/: t_ms=(\d+)/g),m=>Number(m[1]))
  assert.deepEqual(times.slice(1).map((x,i)=>x-times[i]),[240,820,30])
  const mapped=600+(8520-972)*(48600-600)/(49932-972)
  assert.equal(mapped,8000)
})
test('the clock patch has two valid hunks and the second changes only the minute formatting',()=>{
  const parts=examples['git-diff-card'].trimEnd().split(/^@@ /m)
  assert.equal(parts.length,3)
  const groups=parts.slice(1).map(part=>{
    const [header,...rows]=part.trimEnd().split('\n')
    const [,oldCount,newCount]=header.match(/^-\d+,(\d+) \+\d+,(\d+) @@$/)
    assert(rows.every(line=>/^[ +-]/.test(line)))
    assert.equal(rows.filter(line=>!line.startsWith('+')).length,Number(oldCount))
    assert.equal(rows.filter(line=>!line.startsWith('-')).length,Number(newCount))
    return rows
  })
  assert(groups[0].some(row=>row.includes('Local time')))
  assert.deepEqual(groups[1].filter(row=>row.startsWith('+')),['+  const mm = String(m).padStart(2, "0")','+  return h + ":" + mm'])
  assert.deepEqual(groups[1].filter(row=>row.startsWith('-')),['-  return h + ":" + m'])
  assert.equal('9:'+String(5).padStart(2,'0'),'9:05')
})
test('the bilingual case studies preserve the copyable input and the three-second chapter',()=>{
  const chapter=examples['podcast-chapters']
  assert.equal(chapter,'00:00:15.000 --> 00:00:18.000\nHarbor Lights')
  for(const prefix of ['','zh/'])for(const id of ['patch-reel','cuefold']){
    const tool=tools.find(t=>t.id===id)
    const html=page(prefix+'notes/'+tool.note+'/index.html')
    const code=html.match(/<pre[^>]*><code>([\s\S]*?)<\/code>/)[1]
    assert.equal(code.replaceAll('&gt;','>').replaceAll('&quot;','"'),examples[tool.note])
    assert(html.includes('href="'+home+id+'/#'+(prefix?'zh':'en')+'"'))
    assert(html.includes('property="og:image" content="'+home+'share/'+id+'.png"'))
    const cover=readFileSync(new URL('./share/'+id+'.png',import.meta.url))
    assert.deepEqual([cover.readUInt32BE(16),cover.readUInt32BE(20)],[1200,630])
    assert(cover.length<1000000)
    const starts=[...html.matchAll(/data-at="([\d.]+)"/g)].map(m=>Number(m[1]))
    assert(starts.length>=4&&starts[0]===0)
    assert(starts.every((t,i)=>t<12&&(!i||t>starts[i-1])))
  }
})
