export const ferry = {
  id:'ferry-changes', note:'ferry-changes', name:'Frame Delta',
  title:["Can you spot all four changes?","这班渡轮，哪四处变了？"],
  intro:["The Gull Island ferry has an update. One change affects just 246 pixels and could leave you waiting in the wrong place. Can you find it before you check the diff?","去海鸥岛的渡轮更新了班次信息。有一处只变了 246 个像素，漏看就可能白等一场。先用眼睛找，再用 Frame Delta 核对。"],
  coverAlt:['A ferry passes an island by the departure board. Four details have changed.',
    '海鸥岛渡轮和班次卡，有四处细节发生了变化。']
}

export function ferryPage({lang,link,index,open,save,next,tool}) {
  const i=Number(lang==='zh')
  const t=(en,zh)=>i?zh:en
  const base=link('data/ferry-changes')+'/'
  return `<article class="note ferry">
  <div class="crumb"><a href="${index(lang)}#experiments">← ${t('Experiments','动手实测')}</a><span>Frame Delta · 800 × 400</span></div>
  <h1>${ferry.title[i]}</h1>
  <p class="intro">${ferry.intro[i]}</p>
  <section class="ferry-lab" aria-label="${t("Find four changes on the ferry board","找出渡轮班次卡上的四处变化")}">
    <div class="ferry-bar" hidden>
      <div class="ferry-switch" role="group" aria-label="${t("Choose a frame","选择画面")}">
        <button type="button" data-frame="a" aria-pressed="true">${t("A · Before","A · 原图")}</button>
        <button type="button" data-frame="b" aria-pressed="false">${t("B · After","B · 新图")}</button>
      </div>
      <button type="button" class="ferry-play" data-src="${base}ferry.gif" aria-pressed="false"><span>${t("Play GIF","播放动图")}</span></button>
      <b class="ferry-count">${t("Found","找到")} <span id="ferry-score">0</span> / 4</b>
    </div>
    <div id="ferry-board" role="group" aria-label="${t("Gull Island sailing","海鸥岛班次")}">
      <img id="ferry-a" width="800" height="400" src="${base}before.png" alt="A${t(". Gull Island ferry at 08:10 from Pier 03. On time under a clear sky."," 图。海鸥岛渡轮，08:10 从 03 号码头准点出发，天气晴朗。")}">
      <img id="ferry-b" width="800" height="400" src="${base}after.png" alt="B${t(". Gull Island ferry delayed until 08:40 at Pier 04. A cloud covers the sun."," 图。海鸥岛渡轮延误到 08:40，从 04 号码头出发，云遮住了太阳。")}" hidden>
      <noscript><img width="800" height="400" src="${base}after.png" alt="B${t(". Gull Island ferry delayed until 08:40 at Pier 04. A cloud covers the sun."," 图。海鸥岛渡轮延误到 08:40，从 04 号码头出发，云遮住了太阳。")}"></noscript>
    </div>
    <div class="ferry-response" hidden>
      <div id="ferry-live" role="status" aria-atomic="true">${t("Switch between A and B. Tap anything that changed.","切换 A、B 两张图，点出有变化的地方。")}</div>
      <button type="button" id="ferry-reset">${t("Start over","重来")}</button>
    </div>
  </section>
  <p class="ferry-keys" hidden>${t("On the board, use <kbd>A</kbd> or <kbd>B</kbd> to switch frames. Press <kbd>Tab</kbd> to move between areas and <kbd>Enter</kbd> to check one.","在图中按 <kbd>A</kbd> 或 <kbd>B</kbd> 切换画面，按 <kbd>Tab</kbd> 移动到下一处，按 <kbd>Enter</kbd> 核对。")}</p>
  <noscript><p>${t("Compare the two images above, then open the answer below.","对照上面两张图片，再展开下方答案。")}</p></noscript>
  <details id="ferry-key">
    <summary>${t("Reveal the four changes and pixel counts","揭晓四处变化和像素数")}</summary>
    <p>${t("The ferry leaves half an hour later. If you wait at <strong>Pier 03</strong>, the extra time won’t help. The smallest change moves boarding to <strong>Pier 04</strong>.","船晚开了半小时。要是还在 <strong>03 号码头</strong>等，多出的半小时也帮不上忙。最小的一处变化把上船地点改到了 <strong>04 号码头</strong>。")}</p>
    <table class="ferry-table">
      <caption>${t("Exact comparison of the two original PNGs","两张 PNG 原图逐像素比对结果")}</caption>
      <thead><tr><th scope="col">${t("Change</th><th scope=\"col\">Box in pixels</th><th scope=\"col\">Changed pixels","变化</th><th scope=\"col\">区域坐标</th><th scope=\"col\">变化像素")}</th></tr></thead>
      <tbody>
        <tr data-area="status" data-box="190,306,172,62"><th scope="row"><b>1</b>${t(" Status<span>On time → Delayed"," 状态<span>准点 → 延误")}</span></th><td><code>190,306,172,62</code></td><td>9,632</td></tr>
        <tr data-area="sky" data-box="601,71,158,75"><th scope="row"><b>2</b>${t(" Sky<span>A cloud covers the sun"," 天空<span>云遮住了太阳")}</span></th><td><code>601,71,158,75</code></td><td>8,248</td></tr>
        <tr data-area="time" data-box="198,164,67,89"><th scope="row"><b>3</b>${t(" Departure"," 开船时间")}<span>08:10 → 08:40</span></th><td><code>198,164,67,89</code></td><td>2,712</td></tr>
        <tr data-area="pier" data-box="118,327,18,24"><th scope="row"><b>4</b>${t(" Pier"," 码头")}<span>03 → 04</span></th><td><code>118,327,18,24</code></td><td>246</td></tr>
      </tbody>
      <tfoot><tr><th scope="row" colspan="2">${t("Total out of 320,000","总计，共比对 320,000 个像素")}</th><td>20,838</td></tr></tfoot>
    </table>
    <p>${t("Each box gives <code>x,y,width,height</code> from the top left of the original image. The pier digit fits inside 18 × 24 pixels. Only 246 of those 432 pixels changed, about <strong>0.077%</strong> of the entire board.","坐标从原图左上角起算，依次为 <code>x,y,宽,高</code>。码头末位数字的框是 18 × 24 像素。框内 432 个像素里只有 246 个发生变化，约占全图的 <strong>0.077%</strong>。")}</p>
  </details>
  <h2>${t("Can you isolate the smallest change?","能只留下最小的那处变化吗？")}</h2>
  <p>${t("Open the two original images in Frame Delta. The counter should show 20,838 changed pixels across four regions. Select a region to zoom in. Which three could you ignore to leave just 246 changed pixels?","点下面的按钮，Frame Delta 会直接载入这两张原图。你会看到四处差异，共 20,838 个变化像素。点选区域可以放大。忽略其中哪三处，就能只剩 246 个变化像素？")}</p>
  <div class="actions">
    ${open({...tool,anchor:lang=>lang==='zh'?'#ferry-zh':'#ferry',action:['Compare the ferry tickets','直接对比这两张船票']})}
    <a href="${base}before.png" download>before.png ${save}</a>
    <a href="${base}after.png" download>after.png ${save}</a>
  </div>
  <details class="key" id="ferry-cli">
    <summary>${t("Compare the PNGs and export a close-up GIF with Node.js","用 Node.js 复核结果，导出局部动图")}</summary>
    <p>${t("Extract the <a href=\"https://github.com/technology1521/frame-delta/archive/refs/tags/v1.2.0.zip\">Frame Delta source ZIP</a>. Both images are in <code>examples/</code>. Run these commands separately from the project root with Node.js 20 or newer. The first command exits with code 1 because the default budget allows zero changes.","解压 <a href=\"https://github.com/technology1521/frame-delta/archive/refs/tags/v1.2.0.zip\">Frame Delta 源码包</a>，两张原图就在 <code>examples/</code> 里。在项目根目录用 Node.js 20 或更高版本分别运行以下命令。默认允许的变化像素数为零，第一次比对超出限额，退出码为 1。")}</p>
    <figure><figcaption>${t("Four regions · 20,838 changed pixels","四处差异 · 20,838 个变化像素")}</figcaption><pre><code>node cli.cjs examples/ferry-before.png examples/ferry-after.png --json</code></pre></figure>
    <p>${t("Exclude the status, the cloud and the departure time. The three boxes cover 28,477 pixels, leaving 291,523 to compare. The remaining 246 meet the limit exactly. Set the limit to 245 and the check fails.","忽略班次状态、云层和开船时间。三个框盖住 28,477 个像素，还需比对 291,523 个。剩下的 246 个变化像素刚好达到限额。把限额改成 245，检查就会失败。")}</p>
    <figure><figcaption>${t("Only the pier · exit code","只剩码头编号 · 退出码")} 0</figcaption><pre><code>node cli.cjs examples/ferry-before.png examples/ferry-after.png --ignore 190,306,172,62 --ignore 601,71,158,75 --ignore 198,164,67,89 --max-changed 246 --json</code></pre></figure>
    <p>${t("A pixel budget sets how much change a test will accept. For a passenger, the last digit matters more than the entire cloud. In a regression test, keep the pier inside the comparison and check its value too.","像素限额决定测试能接受多大变化。对赶船的人来说，码头编号的最后一位比整片云更重要。实际做回归测试时，记得保留码头区域，并单独核对编号。")}</p>
    <p>${t("Now take the fourth region from the <strong>first</strong> report. Save a close-up to a new file named <code>pier.gif</code>. Can you see the edge of the status badge on the right? Check both frames before sharing. For exact counts, use the original PNGs because a GIF can change the colors.","再从<strong>第一次</strong>报告里取第 4 个区域，导出到新文件 <code>pier.gif</code>。你看到右边露出的班次状态标签了吗？分享前记得检查两帧各自带出了哪些内容。GIF 可能改变颜色，精确比对请用原始 PNG。")}</p>
    <p>${t('Try decoding the full GIF and comparing the frames again. The count drops from 20,838 to 20,785. The 256-color palette has merged 53 tiny differences.', '把完整动图解码为两帧再做一次比较，变化像素数从 20,838 降到 20,785。每帧最多 256 色，53 个细微变化在调色时消失了。')}</p>
    <div class="actions"><a href="${base}ferry.gif" download>ferry.gif · 41 KiB ${save}</a></div>
    <figure><figcaption>${t("Region 4 · 1.2 seconds per frame","第 4 处 · 每帧 1.2 秒")}</figcaption><pre><code>node cli.cjs examples/ferry-before.png examples/ferry-after.png --gif pier.gif --gif-region 4 --gif-delay 1200 --max-changed 20838</code></pre></figure>
  </details>
  <a class="related" href="${index(lang,tool)}"><small>Frame Delta</small><span>${t("Which 441 pixels can we ignore?","截图里哪 441 个像素可以忽略？")}</span>${next}</a>
  <div class="end"><a href="https://github.com/technology1521/frame-delta">${t('Frame Delta source','Frame Delta 源码')} ${next}</a><a href="${index(lang)}#tools">${t('Browse all tools','浏览全部工具')} ${next}</a></div>
</article>`
}
