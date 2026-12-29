import { useTranslation } from 'react-i18next'
import { EMAILS, LINKS } from '../contacts'
import { HAS_ANALYTICS, openConsent } from '../consent'
import { ROUTES } from '../routes'
import { Link } from './Link'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="section footer-inner">
        <div className="footer-brand">
          <img src="/images/logo-aaegb.webp" width={260} height={156} alt="" loading="lazy" />
          <strong>AAEGB</strong>
          <p>{t('footer.desc')}</p>
        </div>
        <nav className="footer-pages" aria-label={t('footer.pages')}>
          <h2>{t('footer.pages')}</h2>
          {ROUTES.map(
            ({ path, nav, listed }) =>
              nav &&
              listed !== 'nowhere' && (
                <Link key={path} to={path}>
                  {t(`nav.${nav}`)}
                </Link>
              ),
          )}
        </nav>
        <div className="footer-contact">
          <h2>{t('footer.association')}</h2>
          <a href={`mailto:${EMAILS.association}`}>{EMAILS.association}</a>
          <h2>{t('footer.school')}</h2>
          <a href={`mailto:${EMAILS.school}`}>{EMAILS.school}</a>
        </div>
        <div className="footer-contact">
          <h2>{t('footer.address_title')}</h2>
          <p>{t('footer.address')}</p>
        </div>
        <div className="footer-follow">
          <h2>{t('footer.follow')}</h2>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">
            {t('footer.instagram')}
          </a>
          <a href={LINKS.youtube} target="_blank" rel="noreferrer">
            YouTube
          </a>
          {HAS_ANALYTICS && (
            <button type="button" className="footer-consent" onClick={openConsent}>
              {t('footer.consent')}
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}
