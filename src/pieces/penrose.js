import { alpha } from '../lib/palette.js'
import { PHI } from '../lib/ease.js'

// Penrose P3 tiling by "deflation": split each half-rhomb (Robinson triangle) into smaller
// ones by the golden ratio. Start: a wheel of 10 triangles. Type 0 = thin, 1 = thick.
function tiling(generations, R) {
  let tris = []
  for (let i = 0; i < 10; i++) {
    let B = { x: R * Math.cos(((2 * i - 1) * Math.PI) / 10), y: R * Math.sin(((2 * i - 1) * Math.PI) / 10) }
    let C = { x: R * Math.cos(((2 * i + 1) * Math.PI) / 10), y: R * Math.sin(((2 * i + 1) * Math.PI) / 10) }
    if (i % 2 === 0) [B, C] = [C, B]
    tris.push([0, { x: 0, y: 0 }, B, C])
  }
  const lerp = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k })
  for (let g = 0; g < generations; g++) {
    const out = []
    for (const [type, A, B, C] of tris) {
      if (type === 0) {
        const P = lerp(A, B, 1 / PHI)
        out.push([0, C, P, B], [1, P, C, A])
      } else {
        const Q = lerp(B, A, 1 / PHI), Rr = lerp(B, C, 1 / PHI)
        out.push([1, Rr, C, A], [1, Q, Rr, B], [0, Rr, Q, A])
      }
    }
    tris = out
  }
  return tris.map(([type, A, B, C]) => ({ type, A, B, C, cx: (A.x + B.x + C.x) / 3, cy: (A.y + B.y + C.y) / 3 }))
}

const BUCKETS = 8

export default {
  id: 'penrose',
  title: 'Penrose tiling',
  group: 'Anomalies',
  blurb:
    'Two rhombs, one thin and one thick, cover the plane forever without the pattern ever repeating. It has fivefold symmetry, which a repeating tiling cannot have. In 1982 the same order turned up in real metal alloys: quasicrystals.',
  tryThis: [
    'Count them: thick tiles outnumber thin ones by the golden ratio, 1.618 to 1.',
    'Raise the generations to watch each tile split into smaller copies of the two shapes.',
    'Hover to light up tiles near the pointer.',
  ],
  thumbAt: 3,
  params: [
    { key: 'gens', label: 'Generations', type: 'range', min: 1, max: 8, step: 1, default: 6 },
    { key: 'wave', label: 'Light wave', type: 'toggle', default: true },
    { key: 'spin', label: 'Rotation', type: 'range', min: 0, max: 1, step: 0.01, default: 0.08 },
  ],
  create({ w, h }) {
    let tris = [], key = '', angle = 0, hover = null
    const rebuild = (gens, W, H) => {
      const k = `${gens}:${W}:${H}`
      if (k === key) return
      key = k
      tris = tiling(gens, Math.hypot(W, H) * 0.55)
    }
    rebuild(6, w, h)
    return {
      pointer(e) { hover = e.type === 'pointerleave' ? null : { x: e.x, y: e.y } },
      draw({ ctx, t, dt, w, h, params, palette }) {
        rebuild(params.gens, w, h)
        angle += dt * params.spin * 0.2
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.rotate(angle)
        let hx = 1e9, hy = 1e9
        if (hover) {
          const dx = hover.x - w / 2, dy = hover.y - h / 2
          hx = dx * Math.cos(-angle) - dy * Math.sin(-angle)
          hy = dx * Math.sin(-angle) + dy * Math.cos(-angle)
        }
        // Bucket tiles by brightness: 2 types × 8 levels = 16 fills per frame instead of thousands.
        const paths = Array.from({ length: 2 * BUCKETS }, () => new Path2D())
        const edges = new Path2D()
        const span = Math.hypot(w, h) / 2
        for (const tr of tris) {
          const dist = Math.hypot(tr.cx, tr.cy) / span
          let lvl = params.wave ? 0.5 + 0.5 * Math.sin(dist * 9 - t * 1.6) : 0.5
          const hd = Math.hypot(tr.cx - hx, tr.cy - hy)
          if (hd < 120) lvl = Math.max(lvl, 1 - hd / 120)
          const b = Math.min(BUCKETS - 1, (lvl * BUCKETS) | 0)
          const p = paths[tr.type * BUCKETS + b]
          p.moveTo(tr.A.x, tr.A.y); p.lineTo(tr.B.x, tr.B.y); p.lineTo(tr.C.x, tr.C.y); p.closePath()
          // draw C→A→B, leaving out the shared base so each pair of triangles reads as one rhomb
          edges.moveTo(tr.C.x, tr.C.y); edges.lineTo(tr.A.x, tr.A.y); edges.lineTo(tr.B.x, tr.B.y)
        }
        for (let b = 0; b < BUCKETS; b++) {
          const k = b / (BUCKETS - 1)
          ctx.fillStyle = alpha(palette.line, 0.04 + 0.22 * k) // thick
          ctx.fill(paths[BUCKETS + b])
          ctx.fillStyle = alpha(palette.accent, 0.25 + 0.6 * k) // thin
          ctx.fill(paths[b])
        }
        ctx.lineWidth = 1
        ctx.lineJoin = 'round'
        ctx.strokeStyle = alpha(palette.line, 0.7)
        ctx.stroke(edges)
        ctx.restore()
      },
    }
  },
}
