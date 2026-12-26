import { useTranslation } from 'react-i18next'
import { Fold } from './Fold'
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
    <section className="section about">
      <div className="about-intro">
        <h1>{t('about.h2')}</h1>
        <p className="lead">{t('about.p')}</p>
        <Photo name="facade" className="about-photo" sizes="(min-width: 900px) 600px, 100vw" />
      </div>
      <div>
        <Fold title={t('about.history_title')} openOnDesktop>
          <ol className="timeline">
            {milestones.map(({ year, text }) => (
              <li key={year}>
                <strong>{year}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </Fold>
        <Fold title={t('about.areas_title')}>
          <ul>
            {areas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Fold>
        <Fold title={t('about.values_title')}>
          <p>{values.join(', ')}.</p>
        </Fold>
      </div>
    </section>
  )
}
