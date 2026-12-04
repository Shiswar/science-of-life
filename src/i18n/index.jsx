// Languages. To add one: copy it.js to <code>.js, translate it, and add it to LOCALES below.
// Anything a locale leaves out falls back to English, so a partial translation still works.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './en.js'
import it from './it.js'
import { format } from '../lib/format.js'

export const LOCALES = [en, it]
const BY_CODE = Object.fromEntries(LOCALES.map((l) => [l.code, l]))
const STORE = 'sol-lang'


function initialLang() {
  try {
    const saved = localStorage.getItem(STORE)
    if (BY_CODE[saved]) return saved
  } catch { /* storage blocked */ }
  const browser = (navigator.languages ?? [navigator.language]).map((l) => l?.slice(0, 2))
  return browser.find((c) => BY_CODE[c]) ?? 'en'
}

const I18n = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const locale = BY_CODE[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(STORE, lang) } catch { /* storage blocked */ }
  }, [lang])

  const setLang = useCallback((code) => BY_CODE[code] && setLangState(code), [])
  const t = useCallback((key, vars) => format(locale.ui?.[key] ?? en.ui[key] ?? key, vars), [locale])
  const value = useMemo(() => ({ lang, locale, setLang, t }), [lang, locale, setLang, t])
  return <I18n.Provider value={value}>{children}</I18n.Provider>
}

export const useI18n = () => useContext(I18n)

/** A piece with its text swapped for the locale's, where the locale has it. */
export function localizePiece(piece, locale) {
  const L = locale.pieces?.[piece.id]
  if (!L) return piece
  return {
    ...piece,
    title: L.title ?? piece.title,
    group: L.group ?? piece.group,
    blurb: L.blurb ?? piece.blurb,
    tryThis: L.tryThis ?? piece.tryThis,
    params: piece.params.map((p) => ({
      ...p,
      label: L.params?.[p.key] ?? p.label,
      options: p.options?.map(([v, text]) => [v, L.options?.[p.key]?.[v] ?? text]),
    })),
    actions: piece.actions?.map((a) => ({ ...a, label: L.actions?.[a.id] ?? a.label })),
    labels: { ...piece.labels, ...L.labels },
  }
}

/** A Life example with its title, caption and alt text in the locale's language, keyed by file name. */
export function localizeExample(ex, locale) {
  const L = locale.life?.[ex.file]
  return L ? { ...ex, ...L } : ex
}
