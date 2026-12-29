import { useTranslation } from 'react-i18next'
import { EMAILS } from '../contacts'
import './pages.css'

export default function PrivacyPage() {
  const { t } = useTranslation()
  const sections = t('privacy.sections', { returnObjects: true }) as { h: string; p: string }[]

  return (
    <div className="section privacy-page">
      <h1>{t('privacy.h1')}</h1>
      <p className="lead">{t('privacy.lead')}</p>
      {sections.map(({ h, p }) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{p}</p>
        </section>
      ))}
      <section>
        <h2>{t('privacy.contact_title')}</h2>
        <p>
          {t('privacy.contact')} <a href={`mailto:${EMAILS.association}`}>{EMAILS.association}</a>
        </p>
      </section>
      <p className="article-note">{t('privacy.updated')}</p>
    </div>
  )
}
