import { useTranslation } from 'react-i18next'
import { EMAILS, mailto } from '../contacts'
import { Photo } from './Photo'

interface ResultItem {
  area: string
  text: string
  status: 'done' | 'progress'
}

export function Results() {
  const { t } = useTranslation()
  const items = t('results.items', { returnObjects: true }) as ResultItem[]

  return (
    <section className="section results" id="resultados">
      <div className="split-head">
        <div className="section-head">
          <h2>{t('results.h2')}</h2>
          <p className="lead">{t('results.p')}</p>
          <a
            className="button button-outline"
            href={mailto(EMAILS.school, t('form.subjects.report'))}
          >
            {t('results.report')}
          </a>
        </div>
        <Photo name="secondary" sizes="(min-width: 900px) 560px, 100vw" />
      </div>
      <ul className="result-list">
        {items.map(({ area, text, status }) => (
          <li key={area}>
            <strong>{area}</strong>
            <span>{text}</span>
            <em className={`status status-${status}`}>{t(`results.${status}`)}</em>
          </li>
        ))}
      </ul>
    </section>
  )
}
