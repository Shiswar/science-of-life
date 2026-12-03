import { useEffect, useRef, useState } from 'react'
import { renderThumb } from './Stage.jsx'

/** Horizontal strip of cards with live-rendered stills. */
export default function Catalogue({ pieces, current, onPick, themeKey }) {
  const [thumbs, setThumbs] = useState({})
  const stripRef = useRef(null)

  // Render stills one at a time, between frames, so the page stays responsive.
  useEffect(() => {
    let cancelled = false
    let i = 0
    const next = () => {
      if (cancelled || i >= pieces.length) return
      const p = pieces[i++]
      try { const url = renderThumb(p); setThumbs((t) => ({ ...t, [p.id]: url })) } catch (e) { console.error(e) }
      setTimeout(next, 30)
    }
    const timer = setTimeout(next, 150)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [pieces, themeKey])

  useEffect(() => {
    stripRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [current])

  const step = (dir) => {
    const i = pieces.findIndex((p) => p.id === current)
    onPick(pieces[(i + dir + pieces.length) % pieces.length].id)
  }

  return (
    <nav className="catalogue" aria-label="Catalogue">
      <div className="strip" ref={stripRef}>
        {pieces.map((p) => (
          <button type="button" key={p.id} className="card" aria-current={p.id === current} onClick={() => onPick(p.id)}>
            <span className="thumb">{thumbs[p.id] && <img src={thumbs[p.id]} alt="" />}</span>
            <span className="card-text">
              <span className="card-title">{p.title}</span>
              <span className="card-group">{p.group}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="strip-nav">
        <button type="button" onClick={() => step(-1)} aria-label="Previous piece">←</button>
        <button type="button" onClick={() => step(1)} aria-label="Next piece">→</button>
      </div>
    </nav>
  )
}
