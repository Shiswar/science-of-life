import { useCallback, useEffect, useRef, useState } from 'react'
import { PIECES } from './pieces/index.js'
import Stage from './components/Stage.jsx'
import Controls from './components/Controls.jsx'
import Catalogue from './components/Catalogue.jsx'
import LifeExamples from './components/LifeExamples.jsx'
import { LIFE_EXAMPLES } from './lifeExamples.js'
import { onThemeChange } from './lib/palette.js'

const defaults = (piece) => Object.fromEntries(piece.params.map((p) => [p.key, p.default]))
const fromHash = () => {
  const id = window.location.hash.slice(1)
  return PIECES.some((p) => p.id === id) ? id : PIECES[0].id
}
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const [currentId, setCurrentId] = useState(fromHash)
  const [allParams, setAllParams] = useState(() => Object.fromEntries(PIECES.map((p) => [p.id, defaults(p)])))
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const [restartKey, setRestartKey] = useState(0)
  const [themeKey, setThemeKey] = useState(0)
  const actionRef = useRef(null)
  const stageRef = useRef(null)

  const piece = PIECES.find((p) => p.id === currentId)
  const params = allParams[currentId]

  // the URL hash names the piece, so every piece has its own shareable link
  useEffect(() => {
    const onHash = () => setCurrentId(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => onThemeChange(() => setThemeKey((k) => k + 1)), [])

  const pick = useCallback((id) => {
    if (window.location.hash.slice(1) !== id) window.location.hash = id
    setCurrentId(id)
  }, [])

  // ← → switch pieces, space plays/pauses (unless you're using a control)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, select, textarea, button')) return
      const i = PIECES.findIndex((p) => p.id === currentId)
      if (e.key === 'ArrowRight') pick(PIECES[(i + 1) % PIECES.length].id)
      else if (e.key === 'ArrowLeft') pick(PIECES[(i - 1 + PIECES.length) % PIECES.length].id)
      else if (e.key === ' ') { e.preventDefault(); setPlaying((v) => !v) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentId, pick])

  const setParam = (key, value) =>
    setAllParams((all) => ({ ...all, [currentId]: { ...all[currentId], [key]: value } }))
  const resetParams = () => { setAllParams((all) => ({ ...all, [currentId]: defaults(piece) })); setRestartKey((k) => k + 1) }

  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await stageRef.current?.requestFullscreen()
    } catch { /* not allowed here; ignore */ }
  }

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <h1>Science of Life</h1>
          <h1 className="ml-2" style={{"margin-left": "100px"}}>Ciao Shey</h1>
          {/* <p>Moving studies in proportion, recursion and emergence. Pick a piece, then play with it.</p>*/}
        </div>
      </header>

      <Catalogue pieces={PIECES} current={currentId} onPick={pick} themeKey={themeKey} />

      <main className="view">
        <section className="stage" ref={stageRef} aria-label={`${piece.title}, animated`}>
          <Stage key={piece.id} piece={piece} params={params} playing={playing} actionRef={actionRef} restartKey={restartKey} />
          <div className="stage-bar">
            <button type="button" className="round" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button type="button" className="round" onClick={fullscreen} aria-label="Full screen"><FullIcon /></button>
          </div>
        </section>

        <aside className="panel">
          <p className="group">{piece.group}</p>
          <h2>{piece.title}</h2>
          <p className="blurb">{piece.blurb}</p>
          {piece.tryThis?.length > 0 && (
            <div className="try">
              <h3>Try this</h3>
              <ul>{piece.tryThis.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          <Controls piece={piece} values={params} onChange={setParam} onAction={(id) => actionRef.current?.(id)} />
          <button type="button" className="link" onClick={resetParams}>Reset to defaults</button>
        </aside>

        <LifeExamples key={piece.id} examples={LIFE_EXAMPLES[piece.id]} />
      </main>

      <footer className="foot">
        <p>Built with React and plain Canvas 2D. Every piece is one small file in <code>src/pieces</code>.</p>
      </footer>
    </div>
  )
}

const PlayIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
const PauseIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor" /></svg>
const FullIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
