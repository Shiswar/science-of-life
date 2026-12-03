import { alpha } from '../lib/palette.js'

export default {
  id: 'sunflower',
  title: 'Sunflower seeds',
  group: 'Proportion',
  blurb:
    'Each new seed is placed 137.5° round from the last: the golden angle, 360° divided by φ². It never repeats a direction, so seeds pack without gaps, and the eye picks out spiral arms in Fibonacci counts.',
  tryThis: [
    'Nudge the angle to 137.0° or 138.0°: straight spokes and gaps appear at once.',
    'Trace 21 arms, then 34: both families of spirals are there at once, one turning each way, just as in a real sunflower.',
  ],
  params: [
    { key: 'angle', label: 'Turn per seed', type: 'range', min: 130, max: 145, step: 0.01, default: 137.51, unit: '°' },
    { key: 'seeds', label: 'Seeds', type: 'range', min: 100, max: 3000, step: 50, default: 1400 },
    { key: 'arms', label: 'Trace spiral arms', type: 'select', options: [['0', 'Off'], ['13', '13'], ['21', '21'], ['34', '34'], ['55', '55']], default: '21' },
  ],
  thumbAt: 6,
  create() {
    return {
      draw({ ctx, t, w, h, params, palette }) {
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        const n = params.seeds
        const grown = Math.min(n, Math.floor((t * 260) % (n + 520))) // grow, hold, regrow
        const shown = grown === 0 ? n : grown
        const R = Math.min(w, h) * 0.46
        const c = R / Math.sqrt(n)
        const turn = (params.angle * Math.PI) / 180
        const arms = +params.arms
        const spin = t * 0.05
        ctx.save()
        ctx.translate(w / 2, h / 2)
        // all seeds go into one Path2D: one fill call instead of one per seed
        const seeds = new Path2D(), lines = new Path2D()
        const pos = (i) => { const r = c * Math.sqrt(i), a = i * turn + spin; return [r * Math.cos(a), r * Math.sin(a)] }
        for (let i = 1; i <= shown; i++) {
          const [x, y] = pos(i)
          const size = c * 0.42 * (0.6 + 0.4 * (i / n))
          seeds.moveTo(x + size, y)
          seeds.arc(x, y, size, 0, Math.PI * 2)
        }
        // Seeds i, i+arms, i+2·arms… sit on one spiral arm: join them up to show it.
        if (arms) {
          for (let k = 1; k <= arms; k++) {
            lines.moveTo(...pos(k))
            for (let i = k + arms; i <= shown; i += arms) lines.lineTo(...pos(i))
          }
          ctx.strokeStyle = palette.accent
          ctx.lineWidth = Math.max(1, c * 0.22)
          ctx.lineJoin = 'round'
          ctx.stroke(lines)
        }
        ctx.fillStyle = alpha(palette.line, 0.92)
        ctx.fill(seeds)
        ctx.restore()
      },
    }
  },
}
