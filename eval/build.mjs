import { readFile, writeFile } from 'node:fs/promises'
import { randomInt } from 'node:crypto'

const cases = await load(process.argv.slice(2).find(arg => arg !== '--compare-versions') ?? 'eval/cases.json')
const compareVersions = process.argv.includes('--compare-versions')
const drafts = await Promise.all([compareVersions ? 'previous' : 'plain', 'styled'].map(name => load('runs/' + name + '.json')))
for (const batch of drafts) {
  if (!Array.isArray(batch) || batch.length !== cases.length || batch.some(s => typeof s !== 'string' || !s.trim())) {
    throw new Error('Expected one nonempty string per brief, in order.')
  }
}

const items = cases.map(([title, brief], i) => {
  const styled = randomInt(2)
  return { title, brief, styled, options: [drafts[1 - styled][i], drafts[styled][i]] }
})
const page = await readFile('eval/review.html', 'utf8')
await writeFile('runs/review.html', page.replace('/*VERSIONS*/', String(compareVersions)).replace('/*DATA*/', () => JSON.stringify(items).replaceAll('<', '\\u003c')))

async function load(path) {
  return JSON.parse(await readFile(path, 'utf8'))
}
