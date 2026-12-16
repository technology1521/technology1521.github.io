import { readFileSync } from 'node:fs'
import { profile, demo } from './catalogue.mjs'
import { escape as e } from './notes.mjs'

export const report = {
  id: 'source-zip-vs-html',
  name: 'technology1521',
  note: 'source-zip-vs-html',
  title: ['Why is the source ZIP 5.4 times the size of the HTML?', '同一个工具，源码 ZIP 为什么比离线 HTML 大这么多？'],
  intro: [
    'I measured three releases. The Frame Delta archive weighed 301,499 bytes. Four PNGs took up 84.6% of that space, yet the demo opened offline without any of them.',
    '我实测了三个开源工具。Frame Delta 的源码 ZIP 有 301,499 字节，是离线 HTML 的 5.4 倍。四张 PNG 占了压缩包的 84.6%，去掉它们，断网仍能打开示例。'
  ],
  coverAlt: [
    'Four PNGs account for 254,931 of the 301,499 bytes in the Frame Delta source ZIP.',
    'Frame Delta 的 301,499 字节源码包中，四张 PNG 占了 254,931 字节。'
  ]
}
const dataDir = 'data/' + report.id + '/'
const num = n => Number(n).toLocaleString('en-US')
const names = { 'frame-delta':'Frame Delta', 'commit-vinyl':'Commit Vinyl', 'prompt-race':'Prompt Race' }

// The two measurement tables are plain, unquoted CSV. Reject shape changes at build time.
function read(file) {
  const [first,...rest] = readFileSync(new URL('./'+dataDir+file,import.meta.url),'utf8').trim().split(/\r?\n/)
  const headers = first.split(',')
  return rest.map(line=>{
    const values = line.split(',')
    if (values.length !== headers.length || line.includes('"')) throw Error('Check columns in '+file)
    return Object.fromEntries(headers.map((key,i)=>[key,values[i]]))
  })
}
const summary = read('results.csv')
const items = read('files.csv')
export const rows = Object.keys(names).map(id=>{
  const r = summary.find(s=>s.project===id)
  const files = items.filter(f=>f.project===id)
  return {...r, name:names[id], files}
})

export function study({lang,index,link,tool,next,save}) {
  const zh=lang==='zh'
  const i=+zh
  const t=(a,b)=>zh?b:a
  const asset=(file,label)=>`<a download="${file}" href="${link(dataDir+file)}">${label} ${save}</a>`
  const script=readFileSync(new URL('./'+dataDir+'check_zip.py',import.meta.url),'utf8')
  const max=Math.max(...rows.map(d=>Number(d.tag_zip_B)))
  const drawing=(r,scaled)=>{
    const width=scaled?max:+r.tag_zip_B
    const w=n=>(n/width*1000).toFixed(3)
    const bar=(x,y,n,fill)=>`<rect x="${w(x)}" y="${y}" width="${w(n)}" height="13" fill="${fill}"/>`
    return `<svg class="${scaled?'actual-size':'relative-size'}" width="100%" height="33" viewBox="0 0 1000 33" preserveAspectRatio="none" aria-hidden="true">
      ${bar(0,0,r.tag_zip_B,'#c4c6bf')}${bar(0,0,r.zip_img_B,'#cf4721')}
      ${bar(0,20,r.release_B,'#116c63')}
    </svg>`
  }
  const heading=r=>{
    const percent=(r.zip_img_B/r.tag_zip_B*100).toFixed(1)+'%'
    const ratio=(r.tag_zip_B/r.release_B).toFixed(1)+'×'
    return `<div class="reading">
      <div><strong>${r.name}</strong> <span>${r.tag}</span><b>${percent} ${t('images','图片')}</b></div>
      ${drawing(r,true)}${drawing(r,false)}
      <div class="measurements"><span>ZIP ${num(r.tag_zip_B)}</span><span>HTML ${num(r.release_B)}</span><b>${ratio}</b></div>
    </div>`
  }
  function table(r){
    const repo=profile+'/'+r.project
    const ref=repo+'/tree/'+r.sha
    const html=r.project+(r.project==='prompt-race'?'-demo':'')+'.html'
    const sizes = [
      [t('Tracked files','Git 跟踪文件'),r.tracked_files,r.tracked_B],
      [t('First open','首次打开'),r.first_files,r.first_B],
      [t('ZIP · images','压缩包内的图片'),r.images,r.zip_img_B],
      [t('ZIP · other files','压缩包内的其他文件'),r.tracked_files-r.images,r.zip_other_B],
      [t('ZIP · overhead','压缩包的封装开销'),'—',r.zip_headers_B]
    ]
    return `<details class="archive">
      <summary>${r.name} · ${r.tag}</summary>
      <div class="sources"><a href="${ref}">${r.sha.slice(0,10)}</a>
        <a href="${repo}/archive/refs/tags/${r.tag}.zip">${t('Source ZIP','源码 ZIP')}</a>
        <a href="${repo}/releases/download/${r.tag}/${html}">${t('Offline HTML','离线 HTML')}</a>
      </div>
      <table>
        <thead><tr><th scope="col">${t('Measurement','口径')}</th><th scope="col">${t('Files','文件数')}</th><th scope="col">${t('Bytes','字节')}</th></tr></thead>
        <tbody>${sizes.map(([label,n,size])=>`<tr><th scope="row">${label}</th><td>${n}</td><td>${num(size)}</td></tr>`).join('')}</tbody>
      </table>
      <p>${t('First open','首次打开')} · ${r.files.filter(f=>f.category==='opened').map(f=>`<code>${e(f.path)}</code>`).join(' ')}</p>
    </details>`
  }
  const commands = [
    'git clone --depth 1 --branch v1.0.0 '+profile+'/repo-loom.git',
    'git clone --depth 1 --branch v1.1.0 '+profile+'/frame-delta.git',
    'git -C frame-delta rev-parse HEAD',
    'node repo-loom/cli.cjs --git frame-delta',
    'curl -q -fL '+profile+'/frame-delta/archive/refs/tags/v1.1.0.zip -o frame.zip',
    'python check_zip.py frame.zip'
  ].join('\n')
  return `<article class="note study">
    <div class="crumb"><a href="${index(lang)}">← ${t('Offline tools','离线工具箱')}</a><span>${t('Measurements','实测笔记')}</span></div>
    <h1>${report.title[i]}</h1>
    <p class="intro">${report.intro[i]}</p>
    <fieldset class="sizes">
      <legend>${t('Download sizes in bytes','下载大小，单位为字节')}</legend>
      <input id="bytes" type="radio" name="scale" checked><label for="bytes">${t('Same scale','同一比例尺')}</label>
      <input id="percent" type="radio" name="scale"><label for="percent">${t('Each ZIP = 100%','按各自 ZIP 折算')}</label>
      <div class="legend">
        <span>${t('Images in ZIP','包内图片')}</span><span>${t('Rest of ZIP','其余部分')}</span><span>${t('Offline HTML','离线 HTML')}</span>
      </div>
      ${rows.map(heading).join('\n')}
    </fieldset>
    <p>${t('Each top bar is a tagged archive. The lower bar shows what you need to download to run that version. Switch scales to compare the share taken up by documentation and example images.', '上条是按版本标签下载的源码 ZIP，下条是可以直接使用的 HTML。切换到「按各自 ZIP 折算」，就能比较文档和示例图片在各个包中占了多少。')}</p>
    <h2>${t('Where did the bytes go?', '空间花在哪儿了？')}</h2>
    <p>${t('In <strong>Frame Delta</strong>, two screenshots under <code>docs/</code> contribute 250,861 bytes and two test images add 4,070. The rest is 42,246 bytes of files and 4,322 bytes of ZIP headers and directory records. The app draws its first scene in ', '<strong>Frame Delta</strong> 的两张说明截图压缩后占 250,861 字节，两张测试图占 4,070 字节。加上其他文件的 42,246 字节和 ZIP 封装的 4,322 字节，正好是 301,499 字节。首次打开时，页面用 ')}<a href="${profile}/frame-delta/blob/${rows[0].sha}/sample.js">sample.js</a>${t('.', ' 直接绘制示例。')}</p>
    <p>${t('The files in <strong>Commit Vinyl</strong> take up 2.35 times as much space as those in Frame Delta, but its ZIP is only 6.9% larger. Six SVG examples shrink from 623,918 bytes to 125,138. One WebP preview goes from 154,744 bytes to 153,632. I would start with that one preview to shrink the archive.', '<strong>Commit Vinyl</strong> 的工作区文件是 Frame Delta 的 2.35 倍，源码 ZIP 却只大了 6.9%。六张 SVG 从 623,918 字节压到了 125,138 字节，一张 WebP 预览图从 154,744 字节压到 153,632 字节。想精简这个包，我会先处理那张比六张 SVG 加起来还大的预览图。')}</p>
    <p>${t('<strong>Prompt Race</strong> puts all four documentation images in <code>docs/</code>. Removing the whole folder would also delete the app. I copied just <code>docs/index.html</code> into an empty folder and opened it offline. All eight answer pairs appeared in Chrome and Edge.', '<strong>Prompt Race</strong> 把四张说明图都放在 <code>docs/</code> 下。如果直接排除整个目录，工具也会消失。我只复制了 <code>docs/index.html</code> 到空目录，在 Chrome 和 Edge 断网打开，八组回答都能显示。')}</p>
    <h2>${t('Check a release','核对一个版本')}</h2>
    <p>${t('Expand a project for the exact commit, both downloads and the files the browser opened. The last three rows in each table add up to the source ZIP size.', '展开项目可以查看具体提交、两种下载文件和首次打开的文件名。每张表最后三行相加就是源码 ZIP 的大小。')}</p>
    ${rows.map(table).join('\n')}
    <div class="actions data-files">${asset('results.csv',t('Summary CSV','汇总 CSV'))}${asset('files.csv',t('78 files · CSV','78 个文件明细 CSV'))}${asset('check_zip.py',t('Check the ZIP · Python','下载复核脚本'))}</div>
    <details class="script-source"><summary>${t('Read the verification script','查看复核脚本源码')}</summary>
      <figure><figcaption>check_zip.py<button data-copy hidden>${t('Copy script','复制脚本')}</button></figcaption><pre tabindex="0"><code>${e(script)}</code></pre></figure>
    </details>
    <h2>${t('Explore the ZIP in your browser','直接拖进浏览器看看')}</h2>
    <p>${t('Download the ', '下载 ')}<a href="${profile}/frame-delta/archive/refs/tags/v1.1.0.zip">Frame Delta v1.1.0 ZIP</a>${t(' and drop it onto ', '，拖到 ')}<a href="${demo(tool,lang)}">Repo Loom</a>${t('. Select the compressed view and open <code>docs/</code>. Its two screenshots take up 84.4% of the compressed file data (250,861 of 297,177 bytes). In the chart above I counted two more PNGs and included the headers in the download size. That gives 84.6% (254,931 of 301,499 bytes).', ' 页面。按压缩后的大小看，<code>docs/</code> 下两张截图占全部文件压缩数据的 84.4%（250,861 / 297,177）。上图还包括两张测试图，并且用含封装的整包大小作分母，得到 84.6%（254,931 / 301,499）。')}</p>
    <p>${t('Using the ', '如果已下载 ')}<a href="${profile}/repo-loom/tree/v1.1.0">Repo Loom v1.1.0</a>${t(' CLI? Save the archive as <code>frame.zip</code> next to the <code>repo-loom</code> folder. Run <code>node repo-loom/cli.cjs --zip frame.zip</code>. Add <code>--original</code> to compare uncompressed sizes.', ' 源码，把源码目录命名为 <code>repo-loom</code>，把要分析的压缩包保存为同级的 <code>frame.zip</code>。运行 <code>node repo-loom/cli.cjs --zip frame.zip</code>，加上 <code>--original</code> 就能比较原始大小。')}</p>
    <h2>${t('Repeat the original measurement','复现当时的测量')}</h2>
    <p>${t('Save <code>check_zip.py</code> in an empty folder. From that folder, run these commands with Git, Node.js, curl and Python 3.7 or later. In Windows PowerShell use <code>curl.exe</code> for the download.', '先把 <code>check_zip.py</code> 保存到空目录，再在这个目录里用 Git、Node.js、curl 和 Python 3.7 或更高版本跑下面几行。Windows PowerShell 中可用 <code>curl.exe</code> 下载。')}</p>
    <figure><figcaption>Frame Delta v1.1.0<button data-copy hidden>${t('Copy','复制命令')}</button></figcaption><pre><code>${e(commands)}</code></pre></figure>
    <p>${t('The commit should start with <code>f025b965f8</code>. Repo Loom counts the files tracked by Git at their size on disk. The Python script measures the compressed entries. Here the four PNGs totaled 254,931 bytes. The script accepts only the three original tag ZIPs by SHA-256. If GitHub repacks an archive the hash may change, even if the files are identical.', '提交号应以 <code>f025b965f8</code> 开头。Repo Loom 统计 Git 跟踪文件在工作区中的字节数，Python 脚本读取 ZIP 内每个条目的压缩后大小。这次四张 PNG 共占 254,931 字节。脚本根据 SHA-256 识别本次实测的三个标签 ZIP。如果 GitHub 重新打包，即使内容一样，校验值变化后脚本也会拒绝这份文件。')}</p>
    <p>${t('For “first open” I counted each local file requested by the default example once, then tried the same scene with just those files in a fresh folder. The measurement covers these three versions only. It excludes network compression, caching, memory and later actions.', '「首次打开」只统计默认示例请求过的本地文件，每份文件计一次。我把这些文件分别复制到空目录后，重新打开了三个示例。结果只适用于这三个版本，未测网络传输压缩、缓存、内存或后续操作。')}</p>
    <a class="related" href="${index(lang,tool)}"><small>Repo Loom</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end"><a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
