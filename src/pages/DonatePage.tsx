import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CopyButton } from '../components/CopyButton'
import { Link } from '../components/Link'
import { PixQr } from '../components/PixQr'
import { RequestForm } from '../components/RequestForm'
import { EMAILS, LINKS, PIX_KEY, mailto } from '../contacts'
import {
  CARD_LINKS,
  PIX_RECEIVER,
  PURPOSES,
  SUGGESTED_AMOUNTS,
  type Frequency,
  type Purpose,
} from '../giving'
import { parseAmount, pixCode } from '../pix'
import './pages.css'

const FREQUENCIES: Frequency[] = ['monthly', 'once']

export default function DonatePage() {
  const { t, i18n } = useTranslation()
  const id = useId()
  const [origin, setOrigin] = useState<'brazil' | 'abroad'>('brazil')
  const [frequency, setFrequency] = useState<Frequency>('monthly')
  const [purpose, setPurpose] = useState<Purpose>('student')
  const [grade, setGrade] = useState(0)
  const [preset, setPreset] = useState<number | null>(SUGGESTED_AMOUNTS[1])
  const [custom, setCustom] = useState('')

  const grades = t('donate.amounts', { returnObjects: true }) as { value: string; text: string }[]
  const isStudent = purpose === 'student'
  const plan = isStudent ? 'student' : frequency
  const amount = isStudent ? parseAmount(grades[grade].value) : (preset ?? parseAmount(custom))
  const invalid = !isStudent && preset === null && custom.trim() !== '' && amount === null
  const money = new Intl.NumberFormat(i18n.language === 'pt' ? 'pt-BR' : i18n.language, {
    style: 'currency',
    currency: 'BRL',
    currencyDisplay: 'narrowSymbol',
    trailingZeroDisplay: 'stripIfInteger',
  } as Intl.NumberFormatOptions)
  const amountText = amount ? money.format(amount) : t('give.any_amount')
  const code = pixCode({ ...PIX_RECEIVER, amount: amount ?? undefined })
  const steps = t('give.monthly_steps', { returnObjects: true }) as string[]
  const questions = t('give.questions', { returnObjects: true }) as { q: string; a: string }[]
  const receiptBody = [
    t(`give.purposes.${purpose}`) + (isStudent ? ` (${grades[grade].text})` : ''),
    `${amountText}, ${t(isStudent ? 'give.per_year' : `give.${frequency}`).toLowerCase()}`,
    `${t('give.receipt_name')}: `,
    `${t('give.receipt_phone')}: `,
  ].join('\n')
  const cardLink = origin === 'abroad' ? CARD_LINKS.abroad : CARD_LINKS[plan]

  return (
    <div className="give-page">
      <div className="section page-intro">
        <h1>{t('give.h1')}</h1>
        <p className="lead">{t('give.lead')}</p>
      </div>

      <div className="section give-grid">
        <div className="give-choices">
          <fieldset>
            <legend>{t('give.origin')}</legend>
            <div className="choices">
              {(['brazil', 'abroad'] as const).map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`${id}-origin`}
                    checked={origin === option}
                    onChange={() => setOrigin(option)}
                  />
                  <span>{t(`give.${option}`)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {origin === 'brazil' && (
            <>
              <fieldset>
                <legend>{t('give.purpose')}</legend>
                <div className="choices choices-stacked">
                  {PURPOSES.map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={`${id}-purpose`}
                        checked={purpose === option}
                        onChange={() => setPurpose(option)}
                      />
                      <span>{t(`give.purposes.${option}`)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {isStudent ? (
                <fieldset>
                  <legend>{t('donate.amounts_label')}</legend>
                  <div className="choices choices-stacked">
                    {grades.map(({ value, text }, index) => (
                      <label key={text}>
                        <input
                          type="radio"
                          name={`${id}-grade`}
                          checked={grade === index}
                          onChange={() => setGrade(index)}
                        />
                        <span className="choice-split">
                          {text} <b>{value}</b>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <>
                  <fieldset>
                    <legend>{t('give.frequency')}</legend>
                    <div className="choices">
                      {FREQUENCIES.map((option) => (
                        <label key={option}>
                          <input
                            type="radio"
                            name={`${id}-frequency`}
                            checked={frequency === option}
                            onChange={() => setFrequency(option)}
                          />
                          <span>{t(`give.${option}`)}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend>{t('give.amount')}</legend>
                    <div className="choices">
                      {SUGGESTED_AMOUNTS.map((value) => (
                        <label key={value}>
                          <input
                            type="radio"
                            name={`${id}-amount`}
                            checked={preset === value}
                            onChange={() => setPreset(value)}
                          />
                          <span>{money.format(value)}</span>
                        </label>
                      ))}
                      <label>
                        <input
                          type="radio"
                          name={`${id}-amount`}
                          checked={preset === null}
                          onChange={() => setPreset(null)}
                        />
                        <span>{t('give.other')}</span>
                      </label>
                    </div>
                    {preset === null && (
                      <div className="field custom-amount">
                        <label htmlFor={`${id}-custom`}>{t('give.custom')}</label>
                        <input
                          id={`${id}-custom`}
                          inputMode="decimal"
                          value={custom}
                          aria-invalid={invalid}
                          aria-describedby={invalid ? `${id}-custom-error` : undefined}
                          onChange={(event) => setCustom(event.target.value)}
                        />
                        {invalid && (
                          <small id={`${id}-custom-error`} role="alert">
                            {t('give.invalid')}
                          </small>
                        )}
                      </div>
                    )}
                  </fieldset>
                </>
              )}
            </>
          )}
        </div>

        <div className="pocket">
          {origin === 'abroad' ? (
            <>
              <h2>{t('give.abroad_title')}</h2>
              <p>{t('give.abroad_text')}</p>
              {cardLink && (
                <a className="button button-red button-block" href={cardLink}>
                  {t('give.card')}
                </a>
              )}
              <RequestForm form="abroad" />
            </>
          ) : (
            <>
              <h2>{t(`give.${plan}_title`)}</h2>
              <p className="give-total">
                {amountText} {isStudent && <small>{t('give.per_year')}</small>}
              </p>
              {cardLink && (
                <a className="button button-red button-block" href={cardLink}>
                  {t('give.card')}
                </a>
              )}
              {plan !== 'monthly' && !invalid && (
                <>
                  <PixQr code={code} label={t('give.qr')} />
                  <p>{t('give.once_text')}</p>
                  <CopyButton
                    text={code}
                    label={t('give.copy_code')}
                    doneLabel={t('give.code_copied')}
                    failedLabel={t('form.copy_failed')}
                    className="button button-green button-block"
                  />
                  <p className="pix-code">{code}</p>
                </>
              )}
              {plan === 'monthly' && (
                <>
                  <ol className="give-steps">
                    {steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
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
                </>
              )}
              <h3>{t('donate.bank')}</h3>
              <p>{t('donate.bank_line')}</p>
              <p className="holder">{t('donate.holder')}</p>
              <h3>{t('give.receipt_title')}</h3>
              <p>{t(isStudent ? 'give.student_receipt' : 'give.receipt_text')}</p>
              <a
                className="button button-outline button-block"
                href={mailto(EMAILS.school, t('form.subjects.receipt'), receiptBody)}
              >
                {t('donate.receipt')}
              </a>
            </>
          )}
        </div>
      </div>

      <div className="section give-questions">
        <h2>{t('give.questions_title')}</h2>
        {questions.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p>
          {t('donate.accounts')}{' '}
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">
            @maosquecompartilham
          </a>
        </p>
        <p>
          {t('give.more')} <Link to="/participar">{t('give.more_link')}</Link>
        </p>
      </div>
    </div>
  )
}
