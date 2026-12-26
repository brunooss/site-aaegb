import { useTranslation } from 'react-i18next'
import { EMAILS, PIX_KEY, mailto } from '../contacts'
import { CopyButton } from './CopyButton'

interface Amount {
  value: string
  text: string
}

export function Donate() {
  const { t } = useTranslation()
  const amounts = t('donate.amounts', { returnObjects: true }) as Amount[]

  return (
    <section className="donate" id="doar">
      <div className="section donate-inner">
        <div>
          <h2>{t('donate.h2')}</h2>
          <p className="lead">{t('donate.p')}</p>
          <ul className="amounts" aria-label={t('donate.amounts_label')}>
            {amounts.map(({ value, text }) => (
              <li key={value}>
                <strong>{value}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p>{t('donate.fund')}</p>
        </div>

        <div className="pocket">
          <h3>{t('donate.pix_title')}</h3>
          <p className="pix-key">
            <span>{t('donate.pix_key')}</span>
            <strong>{PIX_KEY}</strong>
          </p>
          <CopyButton
            text={PIX_KEY}
            label={t('donate.copy')}
            doneLabel={t('donate.copied')}
            failedLabel={t('form.copy_failed')}
            className="button button-green button-block"
          />
          <h4>{t('donate.bank')}</h4>
          <p>{t('donate.bank_line')}</p>
          <p className="holder">{t('donate.holder')}</p>
          <div className="pocket-links">
            <a href={mailto(EMAILS.school, t('form.subjects.receipt'))}>{t('donate.receipt')}</a>
            <a href={mailto(EMAILS.association, t('form.subjects.abroad'))}>{t('donate.abroad')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
