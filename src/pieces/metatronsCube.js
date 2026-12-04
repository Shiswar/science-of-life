import { alpha } from '../lib/palette.js'
import { clamp } from '../lib/ease.js'
import { caption } from '../lib/caption.js'

// 13 points: the centre, an inner hexagon (I0–I5) and an outer hexagon (O0–O5).
const PTS = [{ x: 0, y: 0 }]
for (const dist of [1, 2])
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 3
    PTS.push({ x: dist * Math.cos(a), y: dist * Math.sin(a) })
  }
const I = (k) => 1 + (k % 6)
const O = (k) => 7 + (k % 6)
const ring = (f) => [0, 1, 2, 3, 4, 5].map((k) => [f(k), f(k + 1)])
const tri = (f, s) => [[f(s), f(s + 2)], [f(s + 2), f(s + 4)], [f(s + 4), f(s)]]

// Flat "shadows" of 3D solids hidden in the 78 lines (as drawn in the classic diagram).
const SOLIDS = {
  cube: { name: 'Cube', edges: [...ring(O), [0, O(1)], [0, O(3)], [0, O(5)]] },
  star: { name: 'Star tetrahedron', edges: [...tri(O, 0), ...tri(O, 1)] },
  octa: { name: 'Octahedron', edges: [...ring(O), ...tri(O, 0), ...tri(O, 1)] },
  innerCube: { name: 'Cube within a cube', edges: [...ring(O), [0, O(1)], [0, O(3)], [0, O(5)], ...ring(I), [0, I(0)], [0, I(2)], [0, I(4)]] },
}
const ORDER = ['cube', 'star', 'octa', 'innerCube']

// every pair of the 13 points: 13 × 12 / 2 = 78 lines, drawn shortest first
const LINES = []
for (let a = 0; a < 13; a++) for (let b = a + 1; b < 13; b++) LINES.push([a, b, Math.hypot(PTS[a].x - PTS[b].x, PTS[a].y - PTS[b].y)])
LINES.sort((p, q) => p[2] - q[2])

export default {
  id: 'metatrons-cube',
  title: "Metatron's Cube - Sorry this one looks a bit like a jew star",
  group: 'Sacred geometry',
  blurb:
    "Thirteen equal circles (the Fruit of Life), then a straight line from every centre to every other: 78 lines. Hidden in the web are flat shadows of 3D solids, which is why it was linked to Plato's building blocks of the world.",
  tryThis: [
    'Let it cycle, or pick one solid to keep highlighted.',
    'Turn the circles off to see only the 78 lines.',
  ],
  thumbAt: 7,
  // words drawn on the canvas; translated in src/i18n/<lang>.js under pieces[id].labels
  labels: Object.fromEntries(ORDER.map((k) => [k, SOLIDS[k].name])),
  params: [
    { key: 'reveal', label: 'Highlight', type: 'select', options: [['cycle', 'Cycle'], ['none', 'None'], ...ORDER.map((k) => [k, SOLIDS[k].name])], default: 'cycle' },
    { key: 'circles', label: 'Circles', type: 'toggle', default: true },
    { key: 'spin', label: 'Rotation', type: 'range', min: 0, max: 1, step: 0.01, default: 0.1 },
  ],
  actions: [{ id: 'replay', label: 'Replay drawing' }],
  create() {
    let start = 0, last = 0, angle = 0
    return {
      action(id) { if (id === 'replay') start = last },
      draw({ ctx, t, dt, w, h, params, palette, labels }) {
        last = t
        angle += dt * params.spin * 0.3
        const tt = t - start
        const d = Math.min(w, h) * 0.17 // distance between neighbouring centres
        const r = d / 2
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.rotate(angle)
        const P = (i) => [PTS[i].x * d, PTS[i].y * d]

        if (params.circles) {
          ctx.lineWidth = 1.2
          ctx.strokeStyle = alpha(palette.line, 0.55)
          PTS.forEach((p, i) => {
            const k = clamp((tt - i * 0.08) / 0.6)
            if (k <= 0) return
            ctx.beginPath()
            ctx.arc(p.x * d, p.y * d, r, 0, Math.PI * 2 * k)
            ctx.stroke()
          })
        }

        ctx.lineWidth = 1
        ctx.strokeStyle = alpha(palette.line, 0.75)
        ctx.beginPath()
        LINES.forEach(([a, b], i) => {
          const k = clamp((tt - 1.2 - i * 0.045) / 0.5)
          if (k <= 0) return
          const [ax, ay] = P(a), [bx, by] = P(b)
          ctx.moveTo(ax, ay)
          ctx.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k)
        })
        ctx.stroke()

        // highlighted solid
        const drawnAt = 1.2 + LINES.length * 0.045 + 0.5
        let key = params.reveal
        let fade = 1
        if (key === 'cycle') {
          const u = Math.max(0, tt - drawnAt) / 3.5
          key = ORDER[Math.floor(u) % ORDER.length]
          fade = Math.sin((u % 1) * Math.PI) // fade in and out
          if (tt < drawnAt) fade = 0
        }
        if (key !== 'none' && fade > 0) {
          ctx.globalAlpha = fade
          ctx.lineWidth = 3
          ctx.lineJoin = 'round'
          ctx.strokeStyle = palette.accent
          ctx.beginPath()
          SOLIDS[key].edges.forEach(([a, b]) => { const [ax, ay] = P(a), [bx, by] = P(b); ctx.moveTo(ax, ay); ctx.lineTo(bx, by) })
          ctx.stroke()
          ctx.globalAlpha = 1
        }

        ctx.fillStyle = palette.line
        PTS.forEach((p) => { ctx.beginPath(); ctx.arc(p.x * d, p.y * d, 3, 0, Math.PI * 2); ctx.fill() })
        ctx.restore()
        if (key !== 'none' && fade > 0) caption(ctx, labels[key] ?? SOLIDS[key].name, h, palette, fade)
      },
    }
  },
}
