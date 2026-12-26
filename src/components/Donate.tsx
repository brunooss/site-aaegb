import { useTranslation } from 'react-i18next'
import { EMAILS, LINKS, PIX_KEY, mailto } from '../contacts'
import { CopyButton } from './CopyButton'

interface Amount {
  value: string
  text: string
}

export function Donate() {
  const { t } = useTranslation()
  const amounts = t('donate.amounts', { returnObjects: true }) as Amount[]
  const steps = t('donate.steps', { returnObjects: true }) as string[]

  return (
    <section className="donate">
      <div className="section donate-inner">
        <div>
          <h1>{t('donate.h2')}</h1>
          <p className="lead">{t('donate.p')}</p>
          <ul className="amounts" aria-label={t('donate.amounts_label')}>
            {amounts.map(({ value, text }) => (
              <li key={value}>
                <strong>{value}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pocket">
          <h2>{t('donate.pix_title')}</h2>
          <p>{t('donate.any_amount')}</p>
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
          <h3>{t('donate.bank')}</h3>
          <p>{t('donate.bank_line')}</p>
          <p className="holder">{t('donate.holder')}</p>
          <h3>{t('donate.receipt_title')}</h3>
          <p className="receipt-address">{EMAILS.school}</p>
          <CopyButton
            text={EMAILS.school}
            label={t('donate.copy_email')}
            doneLabel={t('donate.email_copied')}
            failedLabel={t('form.copy_failed')}
            className="button button-outline button-block"
          />
          <div className="pocket-links">
            <a href={mailto(EMAILS.school, t('form.subjects.receipt'))}>{t('donate.receipt')}</a>
            <a href={mailto(EMAILS.association, t('form.subjects.abroad'))}>{t('donate.abroad')}</a>
          </div>
        </div>

        <div className="donate-steps">
          <ol className="steps">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            {t('donate.accounts')}{' '}
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">
              @maosquecompartilham
            </a>
          </p>
          <p>{t('donate.fund')}</p>
        </div>
      </div>
    </section>
  )
}
