import { useId, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { mailto } from '../contacts'
import { FORM_ENDPOINT, FORMS, submitForm, type FormKey, type FormSpec } from '../forms'
import { CopyButton } from './CopyButton'

type Status = 'editing' | 'sending' | 'sent' | 'email' | 'failed'

/** Envia para a planilha da associação ou, sem ela, prepara o e-mail da pessoa. */
export function RequestForm({ form }: { form: FormKey }) {
  const { t, i18n } = useTranslation()
  const id = useId()
  const { to, fields }: FormSpec = FORMS[form]
  const [values, setValues] = useState<Record<string, string>>({})
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('editing')

  const subject = t(`take_part.forms.${form}.subject`)
  const answers = fields
    .filter(({ name }) => values[name]?.trim())
    .map(({ name }): [string, string] => [t(`take_part.fields.${name}`), values[name].trim()])
  const body = answers.map(([label, value]) => `${label}: ${value}`).join('\n')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!FORM_ENDPOINT) {
      setStatus('email')
      window.location.href = mailto(to, subject, body)
      return
    }
    setStatus('sending')
    try {
      await submitForm({ form, subject, language: i18n.language, answers, website })
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-ready" role="status">
        <h3>{t('take_part.sent')}</h3>
        <p>{t('take_part.sent_text')}</p>
      </div>
    )
  }

  if (status === 'email' || status === 'failed') {
    return (
      <div className="form-ready" role="status">
        <h3>{t(status === 'failed' ? 'take_part.failed' : 'form.ready')}</h3>
        <p>
          {t(status === 'failed' ? 'take_part.failed_text' : 'form.ready_text')}{' '}
          <a href={mailto(to, subject, body)}>{to}</a>
        </p>
        <pre>{body}</pre>
        <div className="actions">
          <CopyButton
            text={body}
            label={t('form.copy')}
            doneLabel={t('form.copied')}
            failedLabel={t('form.copy_failed')}
            className="button button-green"
          />
          <button type="button" className="link-button" onClick={() => setStatus('editing')}>
            {t('form.edit')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {fields.map(({ name, type = 'text', required = false, autoComplete, hint }) => {
        const fieldId = `${id}-${name}`
        const shared = {
          id: fieldId,
          name,
          required,
          value: values[name] ?? '',
          'aria-describedby': hint ? `${fieldId}-hint` : undefined,
          onChange: (event: { target: { value: string } }) =>
            setValues((current) => ({ ...current, [name]: event.target.value })),
        }
        return (
          <div className="field" key={name}>
            <label htmlFor={fieldId}>
              {t(`take_part.fields.${name}`)}
              {!required && <span> ({t('form.optional')})</span>}
            </label>
            {type === 'textarea' ? (
              <textarea rows={4} maxLength={10000} {...shared} />
            ) : type === 'select' ? (
              <select {...shared}>
                <option value="">{t('take_part.choose')}</option>
                {(t(`take_part.options.${name}`, { returnObjects: true }) as string[]).map(
                  (option) => (
                    <option key={option}>{option}</option>
                  ),
                )}
              </select>
            ) : (
              <input type={type} autoComplete={autoComplete} maxLength={300} {...shared} />
            )}
            {hint && <small id={`${fieldId}-hint`}>{t(`take_part.hints.${name}`)}</small>}
          </div>
        )
      })}
      <div className="field-trap" aria-hidden="true">
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <label className="consent">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        <span>{t('take_part.consent')}</span>
      </label>
      <button type="submit" className="button button-green" disabled={status === 'sending'}>
        {t(
          FORM_ENDPOINT
            ? status === 'sending'
              ? 'take_part.sending'
              : 'take_part.submit'
            : 'form.submit',
        )}
      </button>
      <p className="form-note">
        {!FORM_ENDPOINT && <>{t('form.how')} </>}
        {t('take_part.privacy')} <a href={`mailto:${to}`}>{to}</a>
      </p>
    </form>
  )
}
