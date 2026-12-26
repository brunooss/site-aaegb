import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSelector } from './LanguageSelector'

const NAV_ITEMS = [
  { href: '#quem-somos', key: 'about' },
  { href: '#projetos', key: 'projects' },
  { href: '#resultados', key: 'results' },
  { href: '#voluntariado', key: 'volunteer' },
] as const

export function Header() {
  const { t } = useTranslation()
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
        <a className="brand" href="#top" aria-label={t('nav.home')} onClick={close}>
          <img src="/images/logo-aaegb.png" width={480} height={288} alt="" />
          <span>AAEGB</span>
        </a>

        <nav
          id="menu"
          className={isOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label={t('nav.label')}
        >
          {NAV_ITEMS.map(({ href, key }) => (
            <a key={key} href={href} onClick={close}>
              {t(`nav.${key}`)}
            </a>
          ))}
          <LanguageSelector />
        </nav>

        <a className="button button-red header-donate" href="#doar" onClick={close}>
          {t('nav.donate')}
        </a>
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
