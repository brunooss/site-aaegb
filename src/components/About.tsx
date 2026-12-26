import { useTranslation } from 'react-i18next'
import { Photo } from './Photo'

interface Milestone {
  year: string
  text: string
}

export function About() {
  const { t } = useTranslation()
  const milestones = t('about.milestones', { returnObjects: true }) as Milestone[]
  const areas = t('about.areas', { returnObjects: true }) as string[]
  const values = t('about.values', { returnObjects: true }) as string[]

  return (
    <section className="section about" id="quem-somos">
      <div className="about-intro">
        <h2>{t('about.h2')}</h2>
        <p className="lead">{t('about.p')}</p>
        <h3>{t('about.areas_title')}</h3>
        <ul className="plain-list">
          {areas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>{t('about.values_title')}</h3>
        <p>{values.join(', ')}.</p>
      </div>
      <div>
        <Photo name="facade" className="about-photo" sizes="(min-width: 900px) 600px, 100vw" />
        <h3>{t('about.history_title')}</h3>
        <ol className="timeline">
          {milestones.map(({ year, text }) => (
            <li key={year}>
              <strong>{year}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
