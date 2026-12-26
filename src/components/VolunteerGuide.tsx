import { useTranslation } from 'react-i18next'

const VOLUNTEER_EMAIL = 'aaegbissau@gmail.com'

interface Opportunity {
  place: string
  time: string
  roles: string
}

export function VolunteerGuide() {
  const { t } = useTranslation()
  const opportunities = t('volunteer_guide.opportunities', { returnObjects: true }) as Opportunity[]
  const requirements = t('volunteer_guide.requirements', { returnObjects: true }) as string[]
  const steps = t('volunteer_guide.steps', { returnObjects: true }) as string[]

  return (
    <section className="section" id="voluntariado">
      <div className="section-heading">
        <p className="eyebrow">{t('volunteer_guide.eyebrow')}</p>
        <h2>{t('volunteer_guide.h2')}</h2>
        <p>{t('volunteer_guide.p')}</p>
      </div>

      <div className="pillars-grid">
        {opportunities.map((item) => (
          <article key={item.place} className="pillar-card">
            <h3>{item.place}</h3>
            <p>{item.roles}</p>
            <strong className="volunteer-time">{item.time}</strong>
          </article>
        ))}
      </div>

      <div className="volunteer-rules-grid">
        <article className="pillar-card">
          <h3>{t('volunteer_guide.requirements_title')}</h3>
          <ul className="pillar-list">
            {requirements.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        </article>

        <article className="pillar-card">
          <h3>{t('volunteer_guide.steps_title')}</h3>
          <ul className="pillar-list">
            {steps.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="partner-notice-box">
        <span className="notice-icon">✉️</span>
        <p>
          {t('volunteer_guide.contact')} <a href={`mailto:${VOLUNTEER_EMAIL}`}>{VOLUNTEER_EMAIL}</a>
        </p>
      </div>
    </section>
  )
}
