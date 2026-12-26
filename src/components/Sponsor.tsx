import { useTranslation } from 'react-i18next'
import { LINKS } from '../contacts'
import { Link } from './Link'

/** Chamada curta para a página de doação, na abertura. */
export function Sponsor() {
  const { t } = useTranslation()

  return (
    <section className="donate">
      <div className="section sponsor">
        <h2>{t('donate.h2')}</h2>
        <p className="lead">{t('sponsor.p')}</p>
        <div className="actions">
          <Link to="/doar" className="button button-green">
            {t('sponsor.action')}
          </Link>
          <a
            className="button button-outline"
            href={LINKS.instagram}
            target="_blank"
            rel="noreferrer"
          >
            {t('sponsor.instagram')}
          </a>
        </div>
      </div>
    </section>
  )
}
