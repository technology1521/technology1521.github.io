(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const input = byId('days')
  if (!input) return
  const zh = document.documentElement.lang.startsWith('zh')
  const buttons = document.querySelectorAll('[data-day]')
  function verdict(id, pass) {
    const target = byId(id)
    target.dataset.pass = String(pass)
    target.textContent = pass ? (zh ? '✓ 通过' : '✓ Pass') : (zh ? '× 失败' : '× Fail')
  }
  function show() {
    const n = input.valueAsNumber
    const answer = n + ' days'
    const fragment = '30 days'
    const from = answer.indexOf(fragment)
    const result = byId('daysText')
    if (from < 0) result.textContent = answer
    else {
      const highlight = document.createElement('mark')
      highlight.textContent = fragment
      result.replaceChildren(answer.slice(0, from), highlight)
    }
    byId('nDays').value = String(n)
    for (const button of buttons) button.setAttribute('aria-pressed', String(n === Number(button.dataset.day)))
    verdict('literal', from >= 0)
    verdict('number', n === 30)
  }
  for (const button of buttons) button.addEventListener('click', () => {
    input.value = button.dataset.day
    show()
  })
  input.addEventListener('input', show)
  window.addEventListener('pageshow', show)
  show()
  document.querySelector('.rule-edit').hidden = false
})()
