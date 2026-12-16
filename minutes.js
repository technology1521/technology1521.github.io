(() => {
  const lab = document.querySelector('.queue')
  const controls = lab.querySelector('.queue-inputs')
  const delay = lab.querySelector('#padding')
  function show() {
    const minutes = JSON.parse(controls.querySelector('input[name="minutes"]:checked').value)
    const extra = delay.valueAsNumber
    const wait = minutes + extra
    lab.querySelector('#extra').textContent = '+' + extra
    lab.querySelector('#wait').textContent = wait
    lab.querySelector('#formula').textContent = JSON.stringify(minutes) + ' + ' + extra + ' = ' + JSON.stringify(wait)
    lab.querySelector('#kind').textContent = typeof wait
    lab.dataset.type = typeof minutes
  }
  controls.addEventListener('input', show)
  window.addEventListener('pageshow', show)
  show()
  controls.hidden = false
})()
