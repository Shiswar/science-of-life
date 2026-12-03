import { alpha } from './palette.js'

/** Small label in the bottom-left corner of the stage, on a backing pill so it reads over anything. */
export function caption(ctx, text, h, palette, opacity = 1) {
  ctx.save()
  ctx.globalAlpha = opacity
  ctx.font = '600 14px Inter, system-ui, sans-serif'
  const w = ctx.measureText(text).width
  ctx.fillStyle = alpha(palette.bg, 0.85)
  ctx.beginPath()
  ctx.roundRect(12, h - 44, w + 24, 32, 16)
  ctx.fill()
  ctx.fillStyle = palette.line
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 24, h - 28)
  ctx.restore()
}
