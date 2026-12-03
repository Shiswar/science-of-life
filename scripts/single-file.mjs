// Bundles dist/ into one self-contained HTML file (handy for sharing a preview).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const dir = 'dist/assets'
const files = readdirSync(dir)
const css = files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(`${dir}/${f}`, 'utf8')).join('\n')
const js = files.filter((f) => f.endsWith('.js')).map((f) => readFileSync(`${dir}/${f}`, 'utf8')).join('\n').replace(/<\/script/gi, '<\\/script')
const html = `<title>Science of Life</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=Inter:wght@400;500;600&display=swap">
<style>${css}</style>
<div id="root"></div>
<script type="module">${js}</script>
`
writeFileSync(process.argv[2] || 'dist/single.html', html)
console.log('wrote', process.argv[2] || 'dist/single.html', html.length, 'bytes')
