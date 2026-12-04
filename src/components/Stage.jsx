import { useEffect, useRef } from 'react'
import { readPalette, onThemeChange } from '../lib/palette.js'

/**
 * Hosts one piece on a <canvas>.
 * - sizes the canvas for the screen's pixel density (capped at 2x: a big win on phones)
 * - runs a single requestAnimationFrame loop, and stops drawing while paused
 * - forwards pointer events in CSS pixels
 *
 * A piece is a plain object: { create({ ctx, w, h, params, palette }) -> instance }
 * and the instance has draw(frame), plus optional resize, pointer and action.
 */
export default function Stage({ piece, params, playing, actionRef, restartKey, labels, lang }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const live = useRef({})
  live.current.params = params
  live.current.playing = playing
  live.current.labels = labels ?? piece.labels ?? {} // canvas words, in the current language
  live.current.lang = lang
  live.current.dirty = true // any prop change asks for a redraw

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const L = live.current
    let palette = readPalette()
    let inst = null
    let w = 0, h = 0, dpr = 1, t = 0, last = performance.now(), raf = 0

    const resize = () => {
      const r = wrap.getBoundingClientRect()
      if (r.width < 2 || r.height < 2) return
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!inst) inst = piece.create({ ctx, w, h, params: L.params, palette })
      else inst.resize?.(w, h)
      L.dirty = true
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!inst) return
      if (!L.playing && !L.dirty) return
      if (L.playing) t += dt
      L.dirty = false
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      inst.draw({ ctx, t, dt: L.playing ? dt : 0, w, h, params: L.params, palette, labels: L.labels, lang: L.lang })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    resize()
    raf = requestAnimationFrame(loop)

    const offTheme = onThemeChange(() => {
      palette = readPalette()
      inst?.palette?.(palette)
      L.dirty = true
    })

    const toLocal = (e) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onPointer = (e) => {
      if (!inst?.pointer) return
      if (e.type === 'pointerdown') canvas.setPointerCapture(e.pointerId)
      inst.pointer({ type: e.type, pointerType: e.pointerType, ...toLocal(e), down: e.buttons > 0 })
      L.dirty = true
    }
    const evs = ['pointerdown', 'pointermove', 'pointerup', 'pointerleave']
    evs.forEach((n) => canvas.addEventListener(n, onPointer))

    actionRef.current = (id) => { inst?.action?.(id); L.dirty = true }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      offTheme()
      evs.forEach((n) => canvas.removeEventListener(n, onPointer))
      actionRef.current = null
    }
  }, [piece, restartKey, actionRef])

  return (
    <div className="stage-canvas" ref={wrapRef}>
      <canvas ref={canvasRef} style={{ touchAction: piece.touch ? 'none' : 'auto' }} />
    </div>
  )
}

/** Renders a still of a piece into a small offscreen canvas, for the catalogue cards. */
export function renderThumb(piece, width = 320, height = 200, lang) {
  const c = document.createElement('canvas')
  c.width = width; c.height = height
  const ctx = c.getContext('2d')
  const params = Object.fromEntries(piece.params.map((p) => [p.key, p.default]))
  const palette = readPalette()
  const inst = piece.create({ ctx, w: width, h: height, params, palette })
  const fps = 30, until = piece.thumbAt ?? 5
  for (let i = 1; i <= until * fps; i++) {
    const t = i / fps
    // only the last frame needs drawing for most pieces, but simulations need every step
    if (piece.simulate || i === until * fps) inst.draw({ ctx, t, dt: 1 / fps, w: width, h: height, params, palette, labels: piece.labels ?? {}, lang })
  }
  return c.toDataURL('image/png')
}
