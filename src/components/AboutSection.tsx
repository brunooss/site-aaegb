import { useTranslation } from 'react-i18next'

interface Milestone {
  year: string
  text: string
}

export function AboutSection() {
  const { t } = useTranslation()
  const milestones = t('about.milestones', { returnObjects: true }) as Milestone[]
  const values = t('about.values', { returnObjects: true }) as string[]
  const areas = t('about.areas', { returnObjects: true }) as string[]

  return (
    <section className="section" id="quem-somos">
      <div className="section-heading">
        <p className="eyebrow">{t('about.eyebrow')}</p>
        <h2>{t('about.h2')}</h2>
        <p>{t('about.p')}</p>
      </div>

      <div className="pillars-grid">
        <article className="pillar-card">
          <h3>{t('about.history_title')}</h3>
          <ul className="pillar-list">
            {milestones.map((item) => (
              <li key={item.year}>
                <strong>{item.year}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </article>

        <article className="pillar-card">
          <h3>{t('about.areas_title')}</h3>
          <ul className="pillar-list">
            {areas.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        </article>

        <article className="pillar-card">
          <h3>{t('about.values_title')}</h3>
          <ul className="pillar-list">
            {values.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
