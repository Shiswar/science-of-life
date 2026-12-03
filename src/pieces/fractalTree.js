import { alpha, mix } from '../lib/palette.js'

export default {
  id: 'fractal-tree',
  title: 'Recursive tree',
  group: 'Recursion',
  blurb:
    'One rule, applied to its own output: a branch ends by growing two smaller branches. Twelve levels deep that is 4,095 branches from a few lines of code, and the same shape shows up in rivers, lungs and lightning.',
  tryThis: [
    'Move across the picture to bend the branches; the angle follows your pointer.',
    'Set the angle to 90° and the ratio to 0.71 (1/√2): the tree becomes an H-tree, a fractal used to wire up chips.',
  ],
  touch: true,
  params: [
    { key: 'depth', label: 'Depth', type: 'range', min: 1, max: 13, step: 1, default: 11 },
    { key: 'angle', label: 'Branch angle', type: 'range', min: 5, max: 90, step: 1, default: 26, unit: '°' },
    { key: 'ratio', label: 'Shrink ratio', type: 'range', min: 0.5, max: 0.8, step: 0.01, default: 0.72 },
    { key: 'wind', label: 'Wind', type: 'range', min: 0, max: 1, step: 0.01, default: 0.35 },
  ],
  create() {
    let pointerAngle = null // set while the pointer is over the canvas
    let shown = null
    return {
      pointer(e) {
        if (e.type === 'pointerleave' || (e.type === 'pointerup' && e.pointerType !== 'mouse')) { pointerAngle = null; return }
        pointerAngle = { x: e.x }
      },
      draw({ ctx, t, dt, w, h, params, palette }) {
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        const depth = params.depth
        let target = params.angle
        if (pointerAngle) target = 5 + (pointerAngle.x / w) * 85
        shown = shown == null ? target : shown + (target - shown) * Math.min(1, dt * 6 || 1)
        const spread = (shown * Math.PI) / 180
        // Collect segments per depth, then stroke each depth once with its own width/colour.
        const levels = Array.from({ length: depth + 1 }, () => new Path2D())
        const trunk = Math.min(h * 0.3, w * 0.24)
        const grow = (x, y, ang, len, d) => {
          const sway = params.wind * 0.12 * Math.sin(t * 1.3 + d * 0.7) * (depth - d + 1) / depth
          const a = ang + sway
          const x2 = x + Math.sin(a) * len, y2 = y - Math.cos(a) * len
          const p = levels[depth - d]
          p.moveTo(x, y); p.lineTo(x2, y2)
          if (d === 0) return
          grow(x2, y2, a - spread, len * params.ratio, d - 1)
          grow(x2, y2, a + spread, len * params.ratio, d - 1)
        }
        grow(w / 2, h * 0.97, 0, trunk, depth)
        ctx.lineCap = 'round'
        levels.forEach((path, i) => {
          const k = depth ? i / depth : 1
          const [r, g, b] = mix(palette.rgb.line, palette.rgb.accent, k ** 2)
          ctx.strokeStyle = `rgb(${r | 0},${g | 0},${b | 0})`
          ctx.lineWidth = Math.max(0.6, 9 * (1 - k) ** 1.6)
          ctx.stroke(path)
        })
        ctx.fillStyle = alpha(palette.line, 0.25)
        ctx.fillRect(0, h * 0.97, w, 2)
      },
    }
  },
}
