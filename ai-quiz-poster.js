(function () {
  'use strict'

  window.drawQuizCard = function drawQuizCard(lang, results) {
    if (lang !== 'en' && lang !== 'zh') throw new RangeError('Choose en or zh.')
    if (!Array.isArray(results) || results.length !== 3 ||
        !Array.from(results).every(value => typeof value === 'boolean')) {
      throw new TypeError('Expected three quiz results.')
    }

    const zh = lang === 'zh'
    const score = results.filter(Boolean).length
    const title = zh ? '三个 AI 数字' : 'Three AI numbers'
    const labels = zh ? ['评测', '文字停顿', 'Token 用量'] : ['Evaluation', 'Text pauses', 'Token usage']
    const states = zh ? ['答错', '答对'] : ['Missed', 'Correct']
    const invitation = zh
      ? ['下次再来，换你试试！', '我答对了一题，换你试试！', '还差一题，换你试试！', '三题全对，换你试试！'][score]
      : ['I’ll try again. Your turn!', 'I got one. Your turn!', 'One to go. Your turn!', 'Three for three. Your turn!'][score]
    const url = 'technology1521.github.io/' + (zh ? 'zh/' : '') + 'ai-quiz/'
    const paper = '#faf8ef', ink = '#18362f', orange = '#eb6a4e', green = '#cde7cf'
    const ui = '"Segoe UI","PingFang SC","Microsoft YaHei",Arial,sans-serif'
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 630
    canvas.lang = zh ? 'zh-CN' : 'en'
    canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', [title, score + '/3',
      ...labels.map((name, i) => name + ' ' + states[+results[i]]), invitation, url].join(' · '))
    const ctx = canvas.getContext('2d')
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    function label(value, x, y, size, weight, width, color = ink, align = 'left', face = ui) {
      ctx.fillStyle = color
      ctx.font = weight + ' ' + size + 'px ' + face
      ctx.textAlign = align
      ctx.textBaseline = 'middle'
      ctx.fillText(value, x, y, width)
    }
    function bar(x, y, w, h, color) {
      ctx.fillStyle = color
      ctx.fillRect(x, y, w, h)
    }
    function circle(x, y, radius, color) {
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }
    function line(points, width, color = ink) {
      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.moveTo(...points[0])
      for (const p of points.slice(1)) ctx.lineTo(...p)
      ctx.stroke()
    }

    bar(0, 0, 1200, 630, paper)
    // Three overlapping counters echo the three questions.
    circle(81, 82, 22, ink)
    circle(111, 82, 22, green)
    circle(141, 82, 22, orange)
    label(title, 187, 79, 55, 750, 824)
    line([[1085, 104], [1132, 57]], 7)
    line([[1094, 57], [1132, 57], [1132, 95]], 7)
    bar(60, 142, 1080, 3, ink)

    // Score numerals are drawn independently so the slash keeps its angle
    // across fonts and every score has the same optical centre.
    label(String(score), 156, 313, 302, 800, 187, ink, 'center', 'Arial,sans-serif')
    line([[257, 421], [358, 205]], 20, orange)
    label('3', 454, 313, 302, 800, 187, ink, 'center', 'Arial,sans-serif')

    for (let i = 0; i < 3; i++) {
      const correct = results[i]
      const y = 213 + i * 103
      label('0' + (i + 1), 630, y, 27, 700, 53, ink, 'left', 'Consolas,monospace')
      label(labels[i], 698, y - 2, 36, 650, 235)
      label(states[+correct], 1052, y - 1, 27, 600, 108, ink, 'right')
      circle(1108, y, 31, correct ? green : orange)
      if (correct) {
        line([[1094, y], [1104, y + 10], [1123, y - 11]], 7)
      } else {
        line([[1098, y - 10], [1118, y + 10]], 6)
        line([[1118, y - 10], [1098, y + 10]], 6)
      }
      if (i < 2) bar(630, y + 50, 510, 2, ink)
    }

    bar(0, 491, 1200, 139, ink)
    label(invitation, 60, 557, zh ? 36 : 35, 700, 486, paper)
    label(url, 1140, 559, 29, 600, 565, green, 'right', 'Consolas,"Courier New",monospace')
    return canvas
  }
})()
