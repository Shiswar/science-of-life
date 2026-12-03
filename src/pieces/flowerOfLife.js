import { alpha } from '../lib/palette.js'
import { clamp, easeInOut } from '../lib/ease.js'

// Circle centres on a hexagonal lattice: every circle passes through its six neighbours' centres.
function centres(rings) {
  const out = []
  for (let q = -rings; q <= rings; q++)
    for (let r = -rings; r <= rings; r++) {
      const s = -q - r
      const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(s))
      if (d > rings) continue
      out.push({ x: q + r / 2, y: (r * Math.sqrt(3)) / 2, ring: d, ang: Math.atan2(r * Math.sqrt(3) / 2, q + r / 2) })
    }
  return out.sort((a, b) => a.ring - b.ring || a.ang - b.ang)
}

export default {
  id: 'flower-of-life',
  title: 'Flower of Life',
  group: 'Sacred geometry',
  blurb:
    'Equal circles, each centred on the edge of the last. One ring of six around a centre is the Seed of Life; two rings make the 19-circle Flower of Life, found carved in temples from Egypt to China. The overlaps form almond "vesica" petals.',
  tryThis: [
    'Rings 1 shows the Seed of Life, rings 2 the classic Flower.',
    'Hover over a circle to trace it through the overlapping petals.',
  ],
  thumbAt: 9,
  params: [
    { key: 'rings', label: 'Rings', type: 'range', min: 1, max: 5, step: 1, default: 2 },
    { key: 'spin', label: 'Rotation', type: 'range', min: 0, max: 1, step: 0.01, default: 0.15 },
    { key: 'border', label: 'Bounding circle', type: 'toggle', default: true },
  ],
  actions: [{ id: 'replay', label: 'Replay drawing' }],
  create() {
    let start = 0, last = 0, hover = null, list = [], ringsFor = -1, angle = 0
    return {
      action(id) { if (id === 'replay') start = last },
      pointer(e) { hover = e.type === 'pointerleave' ? null : { x: e.x, y: e.y } },
      draw({ ctx, t, dt, w, h, params, palette }) {
        last = t
        if (params.rings !== ringsFor) { if (ringsFor !== -1) start = t; list = centres(params.rings); ringsFor = params.rings }
        angle += dt * params.spin * 0.4
        const R = Math.min(w, h) * 0.44 / (params.rings + 1) // circle radius = lattice spacing
        const each = 3.2 / list.length // whole drawing takes about 3–4 seconds
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.rotate(angle)

        // soft fills that add up where circles overlap: the petals glow brighter
        ctx.globalCompositeOperation = 'lighter'
        ctx.fillStyle = alpha(palette.line, 0.05)
        list.forEach((c, i) => {
          const p = clamp((t - start - i * each) / 0.6)
          if (p <= 0) return
          ctx.beginPath()
          ctx.arc(c.x * R, c.y * R, R, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalCompositeOperation = 'source-over'

        // find the circle under the pointer (pointer is in screen space, so undo the rotation)
        let hi = -1
        if (hover) {
          const dx = hover.x - w / 2, dy = hover.y - h / 2
          const lx = dx * Math.cos(-angle) - dy * Math.sin(-angle)
          const ly = dx * Math.sin(-angle) + dy * Math.cos(-angle)
          let best = Infinity
          list.forEach((c, i) => { const d = Math.hypot(lx - c.x * R, ly - c.y * R); if (d < best && d < R) { best = d; hi = i } })
        }

        ctx.lineWidth = 1.4
        ctx.strokeStyle = alpha(palette.line, 0.9)
        list.forEach((c, i) => {
          const p = easeInOut(clamp((t - start - i * each) / 0.9))
          if (p <= 0) return
          ctx.beginPath()
          ctx.arc(c.x * R, c.y * R, R, c.ang, c.ang + p * Math.PI * 2)
          ctx.stroke()
        })
        if (hi >= 0) {
          const c = list[hi]
          ctx.lineWidth = 3
          ctx.strokeStyle = palette.accent
          ctx.beginPath()
          ctx.arc(c.x * R, c.y * R, R, 0, Math.PI * 2)
          ctx.stroke()
        }
        if (params.border) {
          const p = easeInOut(clamp((t - start - 3.6) / 1.2))
          ctx.lineWidth = 2
          ctx.strokeStyle = palette.accent
          ctx.beginPath()
          ctx.arc(0, 0, R * (params.rings + 1), -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2)
          if (p > 0) ctx.stroke()
        }
        ctx.restore()
      },
    }
  },
}
