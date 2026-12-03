import { mix } from '../lib/palette.js'

export default {
  id: 'chaos-game',
  title: 'Chaos game',
  group: 'Recursion',
  blurb:
    'Pick a corner at random and jump halfway towards it. Again, and again. The dots never land at random: they build the Sierpiński triangle, a shape made of three half-size copies of itself, all the way down.',
  tryThis: [
    'Try 5 corners with a jump of 0.62 (1/φ): a pentagon of pentagons.',
    'Square with "no repeats" turns noise into a lace of nested squares.',
    'Most other jumps blur the shape into fog or overlapping copies.',
  ],
  simulate: true,
  thumbAt: 2,
  params: [
    { key: 'corners', label: 'Corners', type: 'range', min: 3, max: 8, step: 1, default: 3 },
    { key: 'jump', label: 'Jump towards corner', type: 'range', min: 0.3, max: 0.8, step: 0.01, default: 0.5 },
    { key: 'noRepeat', label: 'No repeats (never the same corner twice)', type: 'toggle', default: false },
    { key: 'rate', label: 'Dots per frame', type: 'range', min: 500, max: 40000, step: 500, default: 8000 },
  ],
  actions: [{ id: 'clear', label: 'Start again' }],
  create({ w, h, params }) {
    let W, H, count, owner, img, off, offCtx, verts, x, y, prev, key, total, maxCount
    const reset = () => {
      count = new Uint16Array(W * H)
      owner = new Uint8Array(W * H) // which corner the last jump went to, for colour
      verts = Array.from({ length: params.corners }, (_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / params.corners
        const R = Math.min(W, H) * 0.47
        return { x: W / 2 + R * Math.cos(a), y: H / 2 + (params.corners === 3 ? R * 0.18 : 0) + R * Math.sin(a) }
      })
      x = W / 2; y = H / 2; prev = -1; total = 0; maxCount = 1
    }
    const setup = (nw, nh, p) => {
      params = p
      W = Math.max(1, Math.floor(nw)); H = Math.max(1, Math.floor(nh))
      off = document.createElement('canvas')
      off.width = W; off.height = H
      offCtx = off.getContext('2d')
      img = offCtx.createImageData(W, H)
      key = `${p.corners}:${p.jump}:${p.noRepeat}`
      reset()
    }
    setup(w, h, params)
    return {
      resize(nw, nh) { setup(nw, nh, params) },
      action(id) { if (id === 'clear') reset() },
      draw({ ctx, dt, w, h, params: p, palette }) {
        if (`${p.corners}:${p.jump}:${p.noRepeat}` !== key) setup(w, h, p)
        const n = dt > 0 ? p.rate : 0
        const k = p.jump, V = verts.length
        for (let i = 0; i < n; i++) {
          let v = (Math.random() * V) | 0
          if (p.noRepeat && v === prev) v = (v + 1 + ((Math.random() * (V - 1)) | 0)) % V
          prev = v
          x += (verts[v].x - x) * k
          y += (verts[v].y - y) * k
          if (total++ < 20) continue // skip the first few jumps while the dot finds the shape
          const idx = (y | 0) * W + (x | 0)
          if (count[idx] < 65535) count[idx]++
          if (count[idx] > maxCount) maxCount = count[idx]
          owner[idx] = v
        }
        // colour each pixel by its corner (a sweep from pale ink to accent) and brightness by density
        const bg = palette.rgb.bg
        const cols = verts.map((_, i) => mix(palette.rgb.line, palette.rgb.accent, V > 1 ? i / (V - 1) : 0))
        const d = img.data, logMax = Math.log(maxCount + 1)
        for (let i = 0; i < count.length; i++) {
          const o = i * 4, c = count[i]
          if (!c) { d[o] = bg[0]; d[o + 1] = bg[1]; d[o + 2] = bg[2]; d[o + 3] = 255; continue }
          const a = 0.35 + 0.65 * (Math.log(c + 1) / logMax)
          const col = cols[owner[i]]
          d[o] = bg[0] + (col[0] - bg[0]) * a
          d[o + 1] = bg[1] + (col[1] - bg[1]) * a
          d[o + 2] = bg[2] + (col[2] - bg[2]) * a
          d[o + 3] = 255
        }
        offCtx.putImageData(img, 0, 0)
        ctx.drawImage(off, 0, 0, w, h)
      },
    }
  },
}
