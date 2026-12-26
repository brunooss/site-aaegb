import { useTranslation } from 'react-i18next'
import { LINKS } from '../contacts'
import { Photo } from './Photo'

export function Place() {
  const { t } = useTranslation()

  return (
    <section className="place">
      <Photo name="mural" className="place-photo" sizes="(min-width: 900px) 1250px, 100vw" />
      <div className="place-text">
        <h2>{t('place.h2')}</h2>
        <p className="lead">{t('place.p')}</p>
        <a className="button button-light" href={LINKS.schoolMap} target="_blank" rel="noreferrer">
          {t('place.map')}
        </a>
        <dl className="place-facts">
          <div>
            <dt>{t('place.villages')}</dt>
            <dd>{t('place.villages_value')}</dd>
          </div>
          <div>
            <dt>{t('place.people')}</dt>
            <dd>{t('place.people_value')}</dd>
          </div>
        </dl>
        <p className="place-note">
          {t('place.note')}{' '}
          <a href={LINKS.census} target="_blank" rel="noreferrer">
            {t('place.source')}
          </a>
        </p>
      </div>
    </section>
  )
}
