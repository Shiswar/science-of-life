import { PHI } from '../lib/ease.js'
import { alpha } from '../lib/palette.js'

// Cut a square off a golden rectangle and what is left is another golden rectangle,
// turned 90° and smaller by φ. Repeat forever and the quarter-circles join into a spiral.
function buildSquares(count, size) {
  let x = 0, y = 0, w = size * PHI, h = size
  const sq = []
  for (let i = 0; i < count; i++) {
    const k = i % 4
    let s, sx, sy, cx, cy, a0
    if (k === 0) { s = h; sx = x; sy = y; x += s; w -= s; cx = sx + s; cy = sy + s; a0 = Math.PI }
    else if (k === 1) { s = w; sx = x; sy = y; y += s; h -= s; cx = sx; cy = sy + s; a0 = 1.5 * Math.PI }
    else if (k === 2) { s = h; sx = x + w - s; sy = y; w -= s; cx = sx; cy = sy; a0 = 0 }
    else { s = w; sx = x; sy = y + h - s; h -= s; cx = sx + s; cy = sy; a0 = 0.5 * Math.PI }
    sq.push({ s, x: sx, y: sy, cx, cy, a0 })
  }
  return { sq, limit: { x: x + w / 2, y: y + h / 2 } }
}

export default {
  id: 'golden-spiral',
  title: 'Golden spiral',
  group: 'Proportion',
  blurb:
    'Divide neighbouring Fibonacci numbers (8/5, 13/8, 21/13…) and the answer settles on φ ≈ 1.618. A rectangle in that ratio hides a square plus a smaller copy of itself, so the picture zooms forever without changing.',
  tryThis: [
    'Watch one full turn: the view has shrunk by exactly φ⁴ ≈ 6.85, yet nothing looks different.',
    'Hide the squares to see the spiral alone, then hide the spiral to see the tiling.',
  ],
  params: [
    { key: 'speed', label: 'Zoom speed', type: 'range', min: 0, max: 1, step: 0.01, default: 0.25 },
    { key: 'squares', label: 'Squares', type: 'toggle', default: true },
    { key: 'spiral', label: 'Spiral', type: 'toggle', default: true },
  ],
  create() {
    // Start huge so the zoom always has outer squares to fill the screen.
    const OUTER = 10
    const { sq, limit } = buildSquares(OUTER + 26, PHI ** OUTER)
    // Square i+1 is square i turned 90° and shrunk by φ around the limit point.
    // Work out which way it turns, so zooming by φ while turning back lines up exactly.
    const c = (q) => ({ x: q.x + q.s / 2 - limit.x, y: q.y + q.s / 2 - limit.y })
    const c0 = c(sq[0]), c1 = c(sq[1])
    const err = (sgn) => Math.hypot(-sgn * c1.y * PHI - c0.x, sgn * c1.x * PHI - c0.y)
    const turn = err(1) < err(-1) ? 1 : -1 // rotation that maps square 1 onto square 0
    let phase = 0

    return {
      draw({ ctx, dt, w, h, params, palette }) {
        // Zooming in by φ while turning 90° lands exactly on the starting picture,
        // so the phase can simply wrap from 1 back to 0.
        phase = (phase + dt * params.speed) % 1
        const scale = Math.min(w, h) * 0.2 * PHI ** phase
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.scale(scale, scale)
        ctx.rotate(turn * (Math.PI / 2) * phase)
        ctx.translate(-limit.x, -limit.y)
        const px = 1 / scale

        if (params.squares) {
          for (const q of sq) {
            const onScreen = q.s * scale
            if (onScreen < 1.5) break
            // tint by on-screen size, so the zoom stays seamless
            const a = Math.max(0, Math.min(0.16, 0.16 - Math.abs(Math.log(onScreen / 160)) * 0.05))
            ctx.fillStyle = alpha(palette.line, a)
            ctx.fillRect(q.x, q.y, q.s, q.s)
          }
          ctx.lineWidth = px
          ctx.strokeStyle = alpha(palette.line, 0.45)
          ctx.beginPath()
          for (const q of sq) { if (q.s * scale < 1.5) break; ctx.rect(q.x, q.y, q.s, q.s) }
          ctx.stroke()
        }
        if (params.spiral) {
          ctx.beginPath()
          for (const q of sq) {
            if (q.s * scale < 0.3) break
            ctx.arc(q.cx, q.cy, q.s, q.a0, q.a0 + Math.PI / 2)
          }
          ctx.lineCap = 'round'
          ctx.strokeStyle = alpha(palette.accent, 0.35)
          ctx.lineWidth = 9 * px
          ctx.stroke()
          ctx.strokeStyle = palette.accent
          ctx.lineWidth = 2.5 * px
          ctx.stroke()
        }
        ctx.restore()
      },
    }
  },
}
