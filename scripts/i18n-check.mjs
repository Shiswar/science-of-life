// Lists text each language is missing (it falls back to English on the page).
// Usage: npm run i18n:check
import { PIECES } from '../src/pieces/index.js'
import { LIFE_EXAMPLES } from '../src/lifeExamples.js'
import en from '../src/i18n/en.js'

const { readdirSync } = await import('node:fs')
const dir = new URL('../src/i18n/', import.meta.url)
const files = readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'en.js')
let total = 0
for (const f of files) {
  const loc = (await import(new URL(f, dir))).default
  const miss = []
  for (const k of Object.keys(en.ui)) if (!loc.ui?.[k]) miss.push(`ui.${k}`)
  for (const p of PIECES) {
    const L = loc.pieces?.[p.id] ?? {}
    for (const k of ['title', 'group', 'blurb']) if (!L[k]) miss.push(`pieces.${p.id}.${k}`)
    if ((p.tryThis?.length ?? 0) !== (L.tryThis?.length ?? 0)) miss.push(`pieces.${p.id}.tryThis`)
    for (const q of p.params) {
      if (!L.params?.[q.key]) miss.push(`pieces.${p.id}.params.${q.key}`)
      for (const [v, text] of q.options ?? []) if (!/^\d+$/.test(text) && !L.options?.[q.key]?.[v]) miss.push(`pieces.${p.id}.options.${q.key}.${v}`)
    }
    for (const a of p.actions ?? []) if (!L.actions?.[a.id]) miss.push(`pieces.${p.id}.actions.${a.id}`)
    for (const k of Object.keys(p.labels ?? {})) if (!L.labels?.[k]) miss.push(`pieces.${p.id}.labels.${k}`)
  }
  for (const ex of Object.values(LIFE_EXAMPLES).flat())
    for (const k of ['title', 'where', 'alt']) if (!loc.life?.[ex.file]?.[k]) miss.push(`life["${ex.file}"].${k}`)
  console.log(`${f}: ${miss.length ? `${miss.length} missing\n  ${miss.join('\n  ')}` : 'complete'}`)
  total += miss.length
}
process.exitCode = total ? 1 : 0
