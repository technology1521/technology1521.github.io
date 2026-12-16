// Run inside the extracted kit with Node.js 22 or newer.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import StreamTape from './tape.cjs'
import { parseSuite, parseRun, evaluate } from './evaluate.mjs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const suite = parseSuite(read('case.json'))
const before = read('before.jsonl')
const rows = []
for (const source of ['citation', 'delta', 'omitted']) {
  const input = read(source + '.sse')
  for (const plainSSE of [false, true]) {
    const tape = StreamTape.parse(input, { plainSSE })
    const row = {
      source,
      mode: plainSSE ? 'plain' : 'auto',
      input,
      text: tape.text,
      events: tape.events.length,
      issue: tape.issues[0]?.code || null,
      event: tape.issues.length ? tape.issues[0].index + 1 : null,
      state: 'review'
    }
    // This experiment knows the producer format of its three synthetic files.
    // Never treat a partial reconstruction as a new candidate.
    if (tape.status === 'complete' && !tape.issues.length &&
        tape.segments.length === 1 && tape.text.trim()) {
      const after = JSON.stringify({ id: 'footnote', output: tape.text }) + '\n'
      const comparison = evaluate(suite, [parseRun(before, 'before', suite), parseRun(after, 'after', suite)])
      row.state = comparison.comparisons[0].states[0]
    }
    rows.push(row)
  }
}

const args = process.argv.slice(2)
if (!args.length) {
  console.table(rows.map(({ source, mode, text, events, state }) => ({ source, mode, text, events, state })))
} else if (args.length === 1 && args[0] === '--json') {
  console.log(JSON.stringify(rows, null, 2))
} else if (args.length === 4 && args[0] === '--save' && args[3]) {
  const row = rows.find(r => r.source === args[1] && r.mode === args[2])
  if (!row || row.state === 'review') {
    console.error('Choose a recognized pair with a complete, unambiguous transcript.')
    process.exitCode = 2
  } else {
    try {
      const folder = resolve(args[3])
      mkdirSync(folder)
      writeFileSync(resolve(folder, 'before.jsonl'), before, { flag: 'wx' })
      writeFileSync(resolve(folder, 'after.jsonl'), JSON.stringify({ id: 'footnote', output: row.text }) + '\n', { flag: 'wx' })
      writeFileSync(resolve(folder, 'case.json'), read('case.json'), { flag: 'wx' })
      console.log('Saved before.jsonl, after.jsonl and case.json')
    } catch {
      console.error('Choose a new, writable folder. Discard incomplete output after an error.')
      process.exitCode = 2
    }
  }
} else {
  console.error('Usage: node replay.mjs [--json | --save citation|delta|omitted auto|plain NEW_FOLDER]')
  process.exitCode = 2
}
