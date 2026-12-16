(() => {
  'use strict'
  const $ = q => document.querySelector(q)
  const zh = document.documentElement.lang === 'zh-CN'
  const t = (en, cn) => zh ? cn : en
  const lab = $('.ferry-lab'), board = $('#ferry-board'), key = $('#ferry-key')
  const play = $('.ferry-play'), score = $('#ferry-score'), live = $('#ferry-live')
  const states = {a: $('#ferry-a'), b: $('#ferry-b')}
  const controls = lab.querySelectorAll('[data-frame]')
  const start = live.textContent
  const found = new Set(), markers = new Map(), buttons = []
  let frame = 'a', gif = null
  const progress = () => t(found.size + ' of 4 found.', '已找到 ' + found.size + ' 处，共 4 处。')

  // Use the field as a tap target, even when just one digit has changed.
  // Exact measured bounds come from the answer table.
  const areas = [
    ['logo', [0,0,400,81], t('Island Ferry logo','渡轮标志')],
    ['route',[0,81,400,72],t('Destination, Gull Island','目的地，海鸥岛')],
    ['time',[0,153,400,131],t('Departure','开船时间'),'08:10','08:40'],
    ['pier',[0,284,174,116],t('Pier','码头'),'03','04'],
    ['status',[174,284,226,116],t('Status','状态'),t('On time','准点'),t('Delayed','延误')],
    ['birds',[400,0,175,150],t('Two birds','两只飞鸟')],
    ['sky',[575,0,225,150],t('Sky','天空'),t('Clear','晴朗'),t('Cloudy','多云')],
    ['boat',[400,150,400,159],t('Ferry with a red flag','挂红旗的渡轮')],
    ['waves',[400,309,400,91],t('Waves','海浪')]
  ]
  function position(el,[x,y,w,h]) {
    el.style.left = x/8+'%'
    el.style.top = y/4+'%'
    el.style.width = w/8+'%'
    el.style.height = h/4+'%'
  }
  function label([id,,name,a,b]) {
    const value = gif ? '' : frame === 'a' ? a : b
    return [name, value, found.has(id) ? t('found','已找到') : ''].filter(Boolean).join(' · ')
  }
  function update() {
    for (const control of controls) control.setAttribute('aria-pressed', String(!gif && control.dataset.frame === frame))
    play.setAttribute('aria-pressed', String(!!gif))
    play.firstElementChild.textContent = gif ? t('Stop GIF','停止动图') : t('Play GIF','播放动图')
    for (const [i, button] of buttons.entries()) button.setAttribute('aria-label', label(areas[i]))
    for (const [id, {marker}] of markers) {
      marker.hidden = !found.has(id) && !key.open
      marker.classList.toggle('is-answer', !found.has(id))
    }
    score.textContent = found.size
  }
  function still(next) {
    if (gif) {
      gif.remove()
      gif = null
    }
    frame = next
    for (const [name, img] of Object.entries(states)) img.hidden = name !== frame
    update()
  }
  function choose(next) {
    still(next)
    const area = buttons.indexOf(document.activeElement)
    const title = next === 'a' ? t('A · Before','A · 原图') : t('B · After','B · 新图')
    live.textContent = title + ' · ' + (area >= 0 ? label(areas[area]) : progress())
  }
  function check(id) {
    const hit = markers.get(id)
    if (!hit) {
      live.textContent = t('That area stayed the same. Try another.','这里没变，再看看别处。')
      return
    }
    if (found.has(id)) {
      live.textContent = t('Already found. ','这处已找到。') + hit.name
      return
    }
    if (key.open) {
      live.textContent = hit.name + t(' · Close the answers to resume.',' · 收起答案后继续。')
      return
    }
    found.add(id)
    if (found.size === markers.size) {
      key.open = true
      live.textContent = t('All four found. Compare the pixel counts below.','四处都找到了。看看下方的像素数。')
    } else {
      live.textContent = hit.name + ' · ' + progress()
    }
    update()
  }
  for (const [id,box] of areas) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'ferry-zone'
    button.dataset.zone = id
    button.onclick = () => check(id)
    position(button, box)
    buttons.push(button)
    board.append(button)
  }
  for (const row of key.querySelectorAll('[data-area]')) {
    const marker = document.createElement('span')
    marker.className = 'ferry-mark'
    marker.setAttribute('aria-hidden','true')
    marker.dataset.index = row.querySelector('b').textContent
    position(marker, row.dataset.box.split(',').map(Number))
    const name = row.querySelector('th span').textContent
    markers.set(row.dataset.area, {marker, name})
    board.append(marker)
  }
  for (const control of controls) control.onclick = () => choose(control.dataset.frame)
  lab.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
    const code = event.key.toLowerCase()
    if (code === 'a' || code === 'b') {
      event.preventDefault()
      choose(code)
    } else if (code === 'escape' && gif) choose(frame)
  })
  play.onclick = () => {
    if (gif) { choose(frame); return }
    const movie = new Image(800,400)
    gif = movie
    movie.alt = t('Alternating views of the ferry board','交替显示两张渡轮班次卡')
    movie.className = 'ferry-gif'
    movie.onerror = () => {
      if (gif !== movie) return
      still(frame)
      live.textContent = t('GIF unavailable. Switch with A and B.','动图暂时无法加载，可用 A、B 切换。')
    }
    movie.src = play.dataset.src
    board.append(movie)
    update()
    live.textContent = t('GIF playing. Choose A or B to stop.','动图播放中。点 A 或 B 可停止。')
  }
  key.addEventListener('toggle', () => {
    update()
    if (found.size < markers.size && key.open) {
      live.textContent = t('Dashed boxes mark the answers. Close to resume.','虚线框标出答案。收起后可继续找。')
    } else if (!key.open) live.textContent = found.size ? progress() : start
  })
  $('#ferry-reset').onclick = () => {
    found.clear()
    key.open = false
    $('#ferry-cli').open = false
    still('a')
    live.textContent = start
  }
  still('a')
  for (const el of document.querySelectorAll('.ferry-bar,.ferry-response,.ferry-keys')) el.hidden = false
})()
