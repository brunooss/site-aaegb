import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useRoute } from '../router'
import { ROUTES } from '../routes'
import { LanguageSelector } from './LanguageSelector'
import { Link } from './Link'

export function Header() {
  const { t } = useTranslation()
  const { page } = useRoute()
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label={t('nav.home')} onClick={close}>
          <img src="/images/logo-aaegb.png" width={480} height={288} alt="" />
          <span>AAEGB</span>
        </Link>

        <nav
          id="menu"
          className={isOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label={t('nav.label')}
        >
          {ROUTES.map(
            ({ path, nav }) =>
              nav &&
              nav !== 'donate' && (
                <Link
                  key={path}
                  to={path}
                  aria-current={path === page ? 'page' : undefined}
                  onClick={close}
                >
                  {t(`nav.${nav}`)}
                </Link>
              ),
          )}
          <LanguageSelector />
        </nav>

        <Link className="button button-red header-donate" to="/doar" onClick={close}>
          {t('nav.donate')}
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="menu"
          aria-label={isOpen ? t('nav.close') : t('nav.open')}
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d={isOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
