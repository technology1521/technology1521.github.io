import { profile } from './catalogue.mjs'
import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'

export const mask={
  id:'mask-check', note:'mask-check', name:'technology1521',
  title:['Both redactions passed. Why can I still read a digit?', '两次遮挡都通过检查，怎么还能读出一个字？'],
  intro:[
    'I covered the same fictional email twice in Inkveil. Both PNGs had solid black rectangles. Moving the left edge by 24 pixels exposed the first digit.',
    '我用 Inkveil 遮了两次同一个虚构邮箱。两份 PNG 里的黑块都完全不透明。第二次把左边缘向右收了 24 像素，邮箱的第一个字就露了出来。'
  ],
  coverAlt:[
    'Two actual exports at three times their size. A gap of 24 pixels leaves the digit 7 visible beside a solid rectangle.',
    '两个实际导出文件的三倍放大图。右图漏遮了 24 像素，黑块左边清楚地露出数字 7。'
  ]
}

export const fieldFilm={
  id:'inkveil-edge', name:'Inkveil', duration:27, portrait:true, note:mask.note,
  scenes:[
    [0,'An email is still visible in this fictional screenshot.','这张虚构截图核对过了，邮箱怎么还在？'],
    [2.75,'A 29.8 MB upload exceeds the 25 MB limit.','上传 29.8 MB，超过 25 MB 上限，页面报错 413。'],
    [6,'Drag the mask down, then review the PNG.','把黑块往下拖，露出邮箱，再点「检查 PNG」。'],
    [9.25,'All 24,938 pixels pass. The email is outside the mask.','24,938 个遮挡像素都已核对，邮箱却留在了框外。'],
    [12.75,'Undo the move to cover the email again.','回到编辑页，撤销拖动，让黑块重新盖住邮箱。'],
    [16.25,'Same count. Both fields are covered this time.','核对的像素数没变。这次两处都盖住了。'],
    [19.5,'Zoom in along the edges before saving the PNG.','放大看边缘，扫一遍整张截图，再下载 PNG。'],
    [23,'Inkveil by technology1521.','Inkveil · 作者 technology1521。']
  ]
}
const dir='data/mask-check/'
const json=JSON.parse(readFileSync(new URL(dir+'results.json',import.meta.url),'utf8'))
export const [harbor,full,gap]=json.comparisons

// Count the original ink in each possible gap at build time. The fixture created
// by make_card.py has one IDAT chunk, unfiltered RGBA rows and a white field.
function countInk(){
  const png=readFileSync(new URL(dir+'card.png',import.meta.url))
  const start=png.indexOf('IDAT')
  const stride=464*4+1
  const rgba=inflateSync(png.subarray(start+4,start+4+png.readUInt32BE(start-4)),{maxOutputLength:184*stride})
  const [x,y,w,h]=gap.strip.xywh
  const counts=[0]
  for(let column=x;column<x+w;column++){
    let dark=0
    for(let row=y;row<y+h;row++){
      if(rgba[row*stride]!==0) throw Error('Expected an unfiltered row in card.png')
      const color=rgba.readUInt32BE(row*stride+1+4*column)
      if(color===0x19344dff)dark++
      else if(color!==0xffffffff) throw Error('Unexpected pixel in the first character')
    }
    counts.push(counts.at(-1)+dark)
  }
  if(counts.at(-1)!==gap.masks.email.surviving_source_pixels)throw Error('Measured ink and original pixels disagree')
  return counts
}
export const ink=countInk()
const num=n=>n.toLocaleString('en-US')

export function experiment({lang,index,link,tool,film,next,save,open}) {
  const i=Number(lang==='zh')
  const t=(en,zh)=>i?zh:en
  const data=f=>link(dir+f)
  const png=(f,label,alt)=>`<a href="${data(f)}"><img width="464" height="184" src="${data(f)}" alt="${alt}"><span>${label} · ${f}</span></a>`
  const choice=(n,label)=>`<button type="button" data-gap="${n}">${label}</button>`
  return `<article class="note lab-note">
    <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Inkveil · v1.0.0</span></div>
    <h1>${mask.title[i]}</h1>
    <p class="intro">${mask.intro[i]}</p>
    <section class="mask-stage" aria-label="${t('Simulated left edge','左边缘模拟')}" hidden>
      <div class="row"><label for="edge">${t('Move the left edge','拖动左边缘')}</label><output for="edge" id="offset">24 px</output></div>
      <canvas id="mask-crop" width="144" height="56" role="img" aria-label="${t('Magnified view of the left edge','遮挡框左边缘放大图')}"></canvas>
      <input id="edge" type="range" min="0" max="24" step="1" value="24" data-counts="${ink.join(',')}" aria-describedby="edge-hint">
      <div class="row mask-presets">${choice(0,t('Full mask','完整遮挡'))}${choice(5,t('First ink · 5 px','刚露字 · 5 px'))}${choice(24,t('Gap · 24 px','漏遮 24 px'))}</div>
      <div class="mask-tally">
        <span><b id="solid">10,512</b>${t('Masked pixels','遮挡像素')}</span>
        <span><b id="original">864</b>${t('Exposed pixels','露出的原像素')}</span>
        <span><b id="ink">176</b>${t('Of those, ink','其中的字迹像素')}</span>
      </div>
    </section>
    <p id="edge-hint">${t('The first four columns are white. At five pixels the first stroke appears. At 24 you can read a <strong>7</strong>. <span class="simulation" hidden>The slider simulates this crop from the original. </span>Below are the two actual exports.', '前四列是白边。移到第 5 个像素就能看见笔画，移到 24 像素就能认出数字 <strong>7</strong>。<span class="simulation" hidden>上面的滑块用原图模拟局部变化，</span>下面两张是实际导出的 PNG。')}</p>
    <div class="mask-exports">
      ${png('covered.png',t('Full mask','完整遮挡'),t('No email characters are visible.','邮箱字符完全被遮住。'))}
      ${png('missed.png',t('24 px gap','漏遮 24 像素'),t('The first digit, 7, remains visible.','邮箱开头的数字 7 依然可见。'))}
    </div>
    <h2>${t('What did the check measure?', '检查到底量了什么？')}</h2>
    <p>${t('Each pixel inside the rectangle must be the same opaque color, <code>#14151b</code>. The test has no way to know where the email starts. For this ', '检查逐个核对框内的像素，确认它们都是完全不透明的 <code>#14151b</code>。邮箱从哪儿开始，得由人来判断。这张')}<a href="${data('card.png')}" id="card-link">${t('original card','原始测试卡')}</a>${t(', I held the right edge at x = 388 and the height at 36 pixels.', '中，遮挡框右边缘固定在 x = 388，高度始终是 36 像素。')}</p>
    <table class="mask-table">
      <thead><tr><th scope="col">${t('In the saved PNG','导出结果')}</th><th scope="col">${t('Full mask','完整遮挡')}</th><th scope="col">${t('24 px gap','漏遮 24 px')}</th></tr></thead>
      <tbody>${[
        [t('Left edge','左边缘'),72,96],
        [t('Solid pixels','纯色像素'),full.selected,gap.selected],
        [t('Unchanged in the 24 × 36 strip','窄条内未变的像素'),full.strip.unchanged,gap.strip.unchanged],
        [t('Visible ink pixels','残留字迹像素'),full.masks.email.surviving_source_pixels,gap.masks.email.surviving_source_pixels]
      ].map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${num(a)}</td><td>${num(b)}</td></tr>`).join('')}</tbody>
    </table>
    <p>${t('The missed strip contained 176 dark pixels and 688 white ones. The script counts matching pixels at known coordinates. I recognized the 7 by looking at the export.', '漏掉的 24 × 36 窄条里，176 个深色像素和 688 个白色像素都保留了原值。脚本逐点比对已知坐标上的颜色。我打开导出图，才认出这些点组成了数字 7。')}</p>
    <p>${t('I also added an EXIF description and a PNG text comment to the original. Neither marker survived either export. Both files contain only <code>IHDR</code>, <code>IDAT</code> and <code>IEND</code>. A character can still be visible in the image itself.', '我还给原图加了 EXIF 描述和 PNG 文字注释。两份导出都去掉了这两个标记，只保留 <code>IHDR</code>、<code>IDAT</code> 和 <code>IEND</code>。图像里的字迹仍可能露出来。')}</p>
    <h2>${t('Same area, different result','遮挡面积一样，结果还会变吗？')}</h2>
    <div class="edge-film">
      ${film}
      <div class="edge-copy">
        <p>${t('In this second test I moved a whole rectangle down. Pause at ', '第二次实验里，我把虚构报错截图中的整块遮挡往下拖。分别停在 ')}<a href="#t=9.25">0:09.25</a> ${t('and','和')} <a href="#t=16.25">0:16.25</a>${t('. The number stays at <strong>24,938</strong> in both frames. Only one covers the email.', '，两次核对的像素数都是 <strong>24,938</strong>，只有一次遮住了邮箱。')}</p>
        <p>${t('In the corrected PNG, every pixel inside the two rectangles is solid. All 1,504 pixels in the one-pixel rings around them match the original.', '我又检查了修正后的 PNG。两个框里每个像素都是不透明的纯色，紧邻框外一圈的 1,504 个像素都和原图相同。')}</p>
        <p><strong>${t('Before sharing,','发图前，')}</strong> ${t('reopen the exported file at 100%. Check both ends of each line and scan the rest of the screenshot for repeated details.', '重新打开导出的文件，在 100% 下看清每行文字的两端，再扫一眼整张图，找找其他位置有没有重复出现同一条信息。')}</p>
      </div>
    </div>
    <h2>${t('Reproduce the two tests','自己复核这两组图片')}</h2>
    <p>${t('The ZIP includes five PNGs, the pixel checker and the exact coordinates used with ', '实验包里有五张 PNG、复核脚本和具体坐标。导出使用 ')}<a href="${profile}/inkveil/releases/download/v1.0.0/inkveil.html">Inkveil v1.0.0</a>${t('. Extract everything into one folder and run this command there with Python 3.8 or later. The script runs offline and expects the exposed digit in the second card.', '。解压到同一文件夹，在其中用 Python 3.8 或更高版本运行下方命令即可离线核对。通过检查代表重现了实测结果，其中包括故意漏出的那个 7。')}</p>
    <div class="actions data-files">
      <a class="open" href="${data('inkveil-png-lab.zip')}" download>${t('Download lab · 457 KiB','下载实验包 · 457 KiB')} ${save}</a>
      <a href="${data('results.json')}">${t('Read the measurements','查看数据')} · JSON</a>
      <a href="${data('check_png.py')}">${t('Read the script','查看脚本')} · Python</a>
    </div>
    <figure><figcaption>Python 3.8+<button data-copy hidden>${t('Copy','复制命令')}</button></figcaption><pre><code>python check_png.py</code></pre></figure>
    <a href="${index(lang,tool)}" class="related"><small>Inkveil</small><span>${tool.title[i]}</span>${next}</a>
    <div class="end">${open(tool)}<a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
  </article>`
}
