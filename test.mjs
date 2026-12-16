import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { tools, home, demo, source, download } from './catalogue.mjs'
import { examples } from './notes.mjs'
import { labs, guides } from './labs.mjs'
const page=path=>readFileSync(new URL('./'+path,import.meta.url),'utf8')
const siteMap=[...page('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const urls=new Set(siteMap)
test('an English and Chinese page for each guide, plus both homepages',()=>{
  assert.equal(urls.size,2*(guides.length+1))
  assert.equal(urls.size,siteMap.length)
  for(const prefix of ['', 'zh/']){
    const index=page(prefix+'index.html')
    assert(urls.has(home+prefix))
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
test('captions cover each walkthrough continuously in both languages',()=>{
  const ms=s=>s.split(':').reduce((total,n)=>total*60+Number(n),0)
  for(const lab of labs)for(const lang of ['en','zh']){
    const blocks=page('captions/'+lab.note+'.'+lang+'.vtt').trim().split('\n\n')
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
    for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      const target=new URL(value,file)
      if(target.protocol==='file:'){
        assert(existsSync(target)&&statSync(target).isFile(),value)
        if(target.hash)assert(readFileSync(target,'utf8').includes('id="'+target.hash.slice(1)+'"'),value)
      }else assert.equal(target.protocol,'https:')
    }
    const image=html.match(/property="og:image" content="([^"]+)"/)[1]
    assert(image.startsWith(home+'share/'))
    assert(existsSync(new URL('./'+image.slice(home.length),import.meta.url)))
  }
})
test('worked examples reproduce the published numbers',()=>{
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
