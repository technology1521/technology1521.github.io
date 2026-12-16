(() => {
  const lab = document.querySelector('.cite-lab')
  const controls = lab.querySelector('.cite-controls')
  const cases = lab.querySelectorAll('[data-pair]')
  function show() {
    const selected = name => controls.querySelector('input[name="' + name + '"]:checked').value
    const key = selected('sender') + '-' + selected('reader')
    for (const panel of cases) panel.hidden = panel.dataset.pair !== key
  }
  controls.addEventListener('change', show)
  window.addEventListener('pageshow', show)
  show()
  controls.hidden = false
})()
