// "Life examples": real-world photos of the current piece's pattern.
// Images are served by Wikimedia Commons (hotlinking is allowed there); each card credits
// the author and licence and links back to the file page, as the licences require.

import { useI18n } from '../i18n/index.jsx'

const COMMONS = 'https://commons.wikimedia.org/wiki/'
// Commons serves thumbnails in fixed widths (250, 330, 500, 960, ...): ask for those
const imageUrl = (file, width = 500) => `${COMMONS}Special:FilePath/${encodeURIComponent(file)}?width=${width}`
const pageUrl = (file) => `${COMMONS}File:${encodeURIComponent(file.replaceAll(' ', '_'))}`

export default function LifeExamples({ examples }) {
  const { t } = useI18n()
  if (!examples?.length) return null
  return (
    <section className="life" aria-labelledby="life-title">
      <h2 id="life-title">{t('lifeExamples')}</h2>
      <ul className="life-grid">
        {examples.map((ex) => (
          <li key={ex.file}>
            <figure className="life-card">
              <a className="life-img" href={pageUrl(ex.file)} target="_blank" rel="noreferrer">
                <img
                  src={imageUrl(ex.file)}
                  srcSet={`${imageUrl(ex.file, 500)} 500w, ${imageUrl(ex.file, 960)} 960w`}
                  sizes="(max-width: 600px) 90vw, 320px"
                  alt={ex.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                <strong>{ex.title}</strong>
                <span className="life-where">{ex.where}</span>
                <span className="life-credit">
                  {ex.author}, <a href={ex.licenceUrl} target="_blank" rel="noreferrer">{ex.licence}</a>, {t('via')}{' '}
                  <a href={pageUrl(ex.file)} target="_blank" rel="noreferrer">Wikimedia Commons</a>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
