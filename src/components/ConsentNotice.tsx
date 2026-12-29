import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { choose, useConsent } from '../consent'

/** Aviso das estatísticas. Aceitar e recusar têm o mesmo peso, e nada bloqueia a leitura. */
export function ConsentNotice() {
  const { t } = useTranslation()
  const { consent, isOpen } = useConsent()
  const notice = useRef<HTMLElement>(null)
  const opener = useRef<Element | null>(null)

  useEffect(() => {
    // Só recebe o foco quando a própria pessoa reabre o aviso, pelo rodapé.
    if (!isOpen || consent === null) return
    opener.current = document.activeElement
    notice.current?.focus()
  }, [isOpen, consent])

  if (!isOpen) return null

  const answer = (value: 'granted' | 'denied') => {
    choose(value)
    if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true })
    opener.current = null
  }

  return (
    <section className="notice" ref={notice} tabIndex={-1} aria-labelledby="notice-title">
      <div className="notice-inner">
        <div>
          <h2 id="notice-title">{t('consent.title')}</h2>
          <p>{t('consent.text')}</p>
          {consent && <p>{t(`consent.now_${consent}`)}</p>}
        </div>
        <div className="notice-actions">
          <button type="button" className="button button-outline" onClick={() => answer('denied')}>
            {t('consent.deny')}
          </button>
          <button type="button" className="button button-outline" onClick={() => answer('granted')}>
            {t('consent.accept')}
          </button>
        </div>
      </div>
    </section>
  )
}
