export default function Controls({ piece, values, onChange, onAction }) {
  return (
    <div className="controls">
      {piece.params.map((p) => {
        const id = `${piece.id}-${p.key}`
        const v = values[p.key]
        if (p.type === 'range')
          return (
            <label className="ctl range" key={p.key} htmlFor={id}>
              <span className="ctl-head">
                <span>{p.label}</span>
                <output>{fmt(v, p)}</output>
              </span>
              <input id={id} type="range" min={p.min} max={p.max} step={p.step} value={v}
                onChange={(e) => onChange(p.key, +e.target.value)} />
            </label>
          )
        if (p.type === 'toggle')
          return (
            <label className="ctl toggle" key={p.key} htmlFor={id}>
              <input id={id} type="checkbox" checked={v} onChange={(e) => onChange(p.key, e.target.checked)} />
              <span className="switch" aria-hidden="true" />
              <span>{p.label}</span>
            </label>
          )
        if (p.type === 'select')
          return (
            <label className="ctl select" key={p.key} htmlFor={id}>
              <span className="ctl-head"><span>{p.label}</span></span>
              <select id={id} value={v} onChange={(e) => onChange(p.key, e.target.value)}>
                {p.options.map(([val, text]) => <option key={val} value={val}>{text}</option>)}
              </select>
            </label>
          )
        return null
      })}
      {piece.actions?.length > 0 && (
        <div className="actions">
          {piece.actions.map((a) => <button type="button" key={a.id} onClick={() => onAction(a.id)}>{a.label}</button>)}
        </div>
      )}
    </div>
  )
}

function fmt(v, p) {
  const decimals = String(p.step).split('.')[1]?.length ?? 0
  return `${Number(v).toFixed(decimals)}${p.unit ?? ''}`
}
