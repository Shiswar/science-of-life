import { mix } from '../lib/palette.js'
import { caption } from '../lib/caption.js'
import { format } from '../lib/format.js'

// Gosper glider gun: the first pattern found that grows forever (1970).
const GUN = [[24,0],[22,1],[24,1],[12,2],[13,2],[20,2],[21,2],[34,2],[35,2],[11,3],[15,3],[20,3],[21,3],[34,3],[35,3],[0,4],[1,4],[10,4],[16,4],[20,4],[21,4],[0,5],[1,5],[10,5],[14,5],[16,5],[17,5],[22,5],[24,5],[10,6],[16,6],[24,6],[11,7],[15,7],[12,8],[13,8]]
// Acorn: 7 cells that take 5,206 generations to settle.
const ACORN = [[1,0],[3,1],[0,2],[1,2],[4,2],[5,2],[6,2]]

export default {
  id: 'game-of-life',
  title: 'Game of Life',
  group: 'Emergence',
  blurb:
    'A grid of cells, each alive or dead. Every tick a live cell survives with 2 or 3 live neighbours, and a dead cell is born with exactly 3. Nothing else is programmed, yet gliders travel, guns fire and patterns can compute.',
  tryThis: [
    'Drag on the grid to draw cells, even while it runs.',
    'Load the glider gun and count: it fires a new glider every 30 generations.',
    'Acorn starts as 7 cells and keeps changing for over 5,000 generations.',
  ],
  touch: true,
  // words drawn on the canvas; translated in src/i18n/<lang>.js under pieces[id].labels
  labels: { generation: 'Generation {n}' },
  simulate: true,
  thumbAt: 4,
  params: [
    { key: 'speed', label: 'Generations / sec', type: 'range', min: 1, max: 60, step: 1, default: 18 },
    { key: 'cell', label: 'Cell size', type: 'range', min: 3, max: 16, step: 1, default: 6, unit: 'px' },
    { key: 'trails', label: 'Trails', type: 'toggle', default: true },
  ],
  actions: [
    { id: 'random', label: 'Random' },
    { id: 'gun', label: 'Glider gun' },
    { id: 'acorn', label: 'Acorn' },
    { id: 'clear', label: 'Clear' },
  ],
  create({ w, h, params }) {
    let cols, rows, cur, next, heat, cell, img, off, offCtx
    let acc = 0, generation = 0, painting = false

    // Typed arrays + one ImageData blit per frame: thousands of cells cost about the same as one.
    const build = (W, H) => {
      cell = params.cell
      cols = Math.max(8, Math.floor(W / cell))
      rows = Math.max(8, Math.floor(H / cell))
      cur = new Uint8Array(cols * rows)
      next = new Uint8Array(cols * rows)
      heat = new Float32Array(cols * rows) // 1 while alive, fades after death (trails)
      off = document.createElement('canvas')
      off.width = cols; off.height = rows
      offCtx = off.getContext('2d')
      img = offCtx.createImageData(cols, rows)
    }
    const set = (x, y, v = 1) => {
      x = ((x % cols) + cols) % cols; y = ((y % rows) + rows) % rows
      cur[y * cols + x] = v
      if (v) heat[y * cols + x] = 1
    }
    const clear = () => { cur.fill(0); heat.fill(0); generation = 0 }
    const random = () => { clear(); for (let i = 0; i < cur.length; i++) if (Math.random() < 0.28) { cur[i] = 1; heat[i] = 1 } }
    const stamp = (cells) => {
      clear()
      const mx = Math.max(...cells.map((c) => c[0])), my = Math.max(...cells.map((c) => c[1]))
      const ox = Math.floor((cols - mx) / 2), oy = Math.floor((rows - my) / 2)
      cells.forEach(([x, y]) => set(ox + x, oy + y))
    }

    const step = () => {
      for (let y = 0; y < rows; y++) {
        const up = ((y - 1 + rows) % rows) * cols, mid = y * cols, dn = ((y + 1) % rows) * cols
        for (let x = 0; x < cols; x++) {
          const l = (x - 1 + cols) % cols, r = (x + 1) % cols
          const n = cur[up + l] + cur[up + x] + cur[up + r] + cur[mid + l] + cur[mid + r] + cur[dn + l] + cur[dn + x] + cur[dn + r]
          const alive = cur[mid + x]
          next[mid + x] = n === 3 || (alive && n === 2) ? 1 : 0
        }
      }
      ;[cur, next] = [next, cur]
      generation++
    }

    build(w, h)
    random()

    return {
      resize(W, H) { build(W, H); random() },
      action(id) {
        if (id === 'random') random()
        if (id === 'clear') clear()
        if (id === 'gun') stamp(GUN)
        if (id === 'acorn') stamp(ACORN)
      },
      pointer(e) {
        if (e.type === 'pointerdown') painting = true
        if (e.type === 'pointerup' || e.type === 'pointerleave') painting = false
        if (painting) set(Math.floor(e.x / cell), Math.floor(e.y / cell))
      },
      draw({ ctx, dt, w, h, params, palette, labels, lang }) {
        if (params.cell !== cell) { build(w, h); random() }
        acc += dt * params.speed
        let steps = 0
        while (acc >= 1 && steps < 4) { step(); acc -= 1; steps++ }
        if (acc > 1) acc = 0

        const fade = params.trails ? 1 - dt * 2.2 : 0
        // 64-step colour table for fading trails, so the pixel loop does no colour maths
        const lut = new Uint8Array(65 * 3)
        for (let j = 0; j <= 64; j++) {
          const c = mix(palette.rgb.bg, palette.rgb.accent, (j / 64) * 0.85)
          lut[j * 3] = c[0]; lut[j * 3 + 1] = c[1]; lut[j * 3 + 2] = c[2]
        }
        const [lr, lg, lb] = palette.rgb.line
        const d = img.data
        for (let i = 0; i < cur.length; i++) {
          const o = i * 4
          if (cur[i]) { heat[i] = 1; d[o] = lr; d[o + 1] = lg; d[o + 2] = lb; d[o + 3] = 255; continue }
          if (heat[i] >= 1) heat[i] = params.trails ? 0.75 : 0 // just died
          else heat[i] *= fade
          const j = (heat[i] * 64) | 0
          d[o] = lut[j * 3]; d[o + 1] = lut[j * 3 + 1]; d[o + 2] = lut[j * 3 + 2]; d[o + 3] = 255
        }
        offCtx.putImageData(img, 0, 0)
        ctx.fillStyle = palette.bg
        ctx.fillRect(0, 0, w, h)
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(off, 0, 0, cols * cell, rows * cell)
        caption(ctx, format(labels.generation, { n: generation.toLocaleString(lang) }), h, palette)
      },
    }
  },
}
