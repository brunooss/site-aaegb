import { useTranslation } from 'react-i18next'
import { EMAILS } from '../contacts'
import { ContactForm } from './ContactForm'
import { Fold } from './Fold'
import { Photo } from './Photo'

interface Opportunity {
  place: string
  time: string
  roles: string
}

export function Volunteer() {
  const { t } = useTranslation()
  const opportunities = t('volunteer_guide.opportunities', { returnObjects: true }) as Opportunity[]
  const requirements = t('volunteer_guide.requirements', { returnObjects: true }) as string[]
  const steps = t('volunteer_guide.steps', { returnObjects: true }) as string[]

  return (
    <section className="volunteer">
      <div className="section">
        <div className="split-head">
          <div className="section-head">
            <h1>{t('volunteer_guide.h2')}</h1>
            <p className="lead">{t('volunteer_guide.p')}</p>
          </div>
          <Photo name="english" sizes="(min-width: 900px) 560px, 100vw" />
        </div>

        <div className="volunteer-grid">
          <div>
            <Fold title={t('volunteer_guide.roles_title')} openOnDesktop>
              <ul className="opportunities">
                {opportunities.map(({ place, time, roles }) => (
                  <li key={place}>
                    <strong>{place}</strong>
                    <span>{roles}</span>
                    <em>{time}</em>
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title={t('volunteer_guide.requirements_title')}>
              <ul>
                {requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Fold>
            <Fold title={t('volunteer_guide.steps_title')}>
              <ul>
                {steps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Fold>
          </div>

          <div className="pocket">
            <h3>{t('volunteer_form.title')}</h3>
            <ContactForm
              to={EMAILS.association}
              subject={t('form.subjects.volunteer')}
              fields={[
                { name: 'name', required: true },
                { name: 'email', required: true },
                { name: 'phone' },
                { name: 'area', required: true },
                { name: 'message' },
              ]}
            />
            <p className="form-note">
              {t('volunteer_guide.contact')}{' '}
              <a href={`mailto:${EMAILS.association}`}>{EMAILS.association}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
