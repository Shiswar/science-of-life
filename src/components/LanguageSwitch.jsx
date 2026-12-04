import { LOCALES, useI18n } from '../i18n/index.jsx'

/** One button per language in src/i18n: adding a locale adds a button. */
export default function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="lang" role="group" aria-label={t('language')}>
      {LOCALES.map((l) => (
        <button key={l.code} type="button" lang={l.code} title={l.name} aria-label={l.name}
          aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>
          {l.short ?? l.code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
