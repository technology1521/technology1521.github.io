import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {aiQuiz,quizPage} from './ai-quiz.mjs'
import {home,profile} from './catalogue.mjs'
import {escape as e} from './notes.mjs'

const read=name=>readFileSync(new URL(name,import.meta.url),'utf8').replace(/\r\n?/g,'\n')
const hash=string=>"'sha256-"+createHash('sha256').update(string).digest('base64')+"'"

export function standalone(lang){
  const zh=lang==='zh'
  const t=(en,cn)=>zh?cn:en
  const style=read('site.css')+'\n'+read('ai-quiz.css')
  const scripts=['ai-quiz-poster.js','ai-quiz.js'].map(read)
  const source=profile+'/technology1521.github.io'
  const base=home+t('','zh/')
  const title=aiQuiz.title[+zh]+' · technology1521'
  const csp=`default-src 'none'; base-uri 'none'; form-action 'none'; style-src ${hash(style)}; script-src ${scripts.map(hash).join(' ')}`
  const notice=t('Play offline. Open the tools, guides or source when you are online.','离线就能答题。打开原工具、教程或源码需要联网。')
  return `<!doctype html>
<html lang="${t('en','zh-CN')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex">
<title>${e(title)}</title>
<link rel="canonical" href="${base}ai-quiz/">
<style>${style}</style>
</head>
<body>
<a href="#main" class="skip">${t('Skip to content','跳到正文')}</a>
<header>
  <a class="brand" href="${base}">technology1521</a>
  <nav><a href="${base}ai-quiz/">${t('Online version','在线版')} ↗</a></nav>
</header>
<main id="main">
  <p class="aq-offline">${notice}</p>
  ${quizPage({lang,offline:true})}
</main>
<footer><span>© technology1521</span><a href="${source}">${t('Source','源码')} ↗</a></footer>
<details class="aq-license"><summary>MIT License</summary><pre>${e(read('LICENSE'))}</pre></details>
${scripts.map(s=>'<script>'+s+'</script>').join('\n')}
</body>
</html>
`
}
