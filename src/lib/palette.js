// Canvas can't read CSS variables directly, so we resolve them through a hidden
// probe element: the browser turns var(--x) / light-dark() into a plain rgb() colour.
const KEYS = { bg: '--stage', line: '--stage-line', accent: '--accent', accent2: '--accent-2' }

export function readPalette() {
  const probe = document.createElement('span')
  probe.style.display = 'none'
  document.body.appendChild(probe)
  const out = {}
  for (const [name, cssVar] of Object.entries(KEYS)) {
    probe.style.color = `var(${cssVar})`
    out[name] = getComputedStyle(probe).color
  }
  probe.remove()
  out.rgb = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, parseRgb(v)]))
  return out
}

export function parseRgb(str) {
  const m = str.match(/[\d.]+/g) || [0, 0, 0]
  return [+m[0], +m[1], +m[2]]
}

/** "rgb(1,2,3)" + alpha -> "rgba(1,2,3,a)" */
export function alpha(color, a) {
  const [r, g, b] = parseRgb(color)
  return `rgba(${r},${g},${b},${a})`
}

/** Mix two [r,g,b] arrays, t in 0..1 */
export function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

/** Calls fn whenever the page theme (OS setting or data-theme attribute) changes. */
export function onThemeChange(fn) {
  const mq = matchMedia('(prefers-color-scheme: dark)')
  mq.addEventListener('change', fn)
  const mo = new MutationObserver(fn)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })
  return () => { mq.removeEventListener('change', fn); mo.disconnect() }
}
