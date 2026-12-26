import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { mailto } from '../contacts'
import { CopyButton } from './CopyButton'

export type FieldName = 'name' | 'email' | 'phone' | 'area' | 'church' | 'message'

interface Props {
  to: string
  subject: string
  fields: { name: FieldName; required?: boolean }[]
}

const INPUT_TYPES: Partial<Record<FieldName, { type: string; autoComplete: string }>> = {
  name: { type: 'text', autoComplete: 'name' },
  email: { type: 'email', autoComplete: 'email' },
  phone: { type: 'tel', autoComplete: 'tel' },
}

/** Monta um e-mail com os dados e abre o programa de e-mail; o site não guarda nada. */
export function ContactForm({ to, subject, fields }: Props) {
  const { t } = useTranslation()
  const id = useId()
  const [values, setValues] = useState<Partial<Record<FieldName, string>>>({})
  const [prepared, setPrepared] = useState<string | null>(null)
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prepared === null) return
    result.current?.scrollIntoView({ block: 'start' })
    result.current?.focus({ preventScroll: true })
  }, [prepared])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const body = fields
      .filter(({ name }) => values[name]?.trim())
      .map(({ name }) => `${t(`form.${name}`)}: ${values[name]!.trim()}`)
      .join('\n')
    setPrepared(body)
    window.location.href = mailto(to, subject, body)
  }

  if (prepared !== null) {
    return (
      <div className="form-ready" ref={result} tabIndex={-1}>
        <h3>{t('form.ready')}</h3>
        <p>
          {t('form.ready_text')} <a href={mailto(to, subject, prepared)}>{to}</a>
        </p>
        <pre>{prepared}</pre>
        <div className="actions">
          <CopyButton
            text={prepared}
            label={t('form.copy')}
            doneLabel={t('form.copied')}
            failedLabel={t('form.copy_failed')}
            className="button button-green"
          />
          <button type="button" className="link-button" onClick={() => setPrepared(null)}>
            {t('form.edit')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {fields.map(({ name, required = false }) => {
        const fieldId = `${id}-${name}`
        const shared = {
          id: fieldId,
          name,
          required,
          value: values[name] ?? '',
          onChange: (event: { target: { value: string } }) =>
            setValues((current) => ({ ...current, [name]: event.target.value })),
        }
        return (
          <div className="field" key={name}>
            <label htmlFor={fieldId}>
              {t(`form.${name}`)}
              {!required && <span> ({t('form.optional')})</span>}
            </label>
            {name === 'message' ? (
              <textarea rows={4} {...shared} />
            ) : (
              <input
                {...(INPUT_TYPES[name] ?? { type: 'text' })}
                {...shared}
                aria-describedby={name === 'area' ? `${fieldId}-hint` : undefined}
              />
            )}
            {name === 'area' && (
              <small id={`${fieldId}-hint`}>{t('form.area_hint')}</small>
            )}
          </div>
        )
      })}
      <button type="submit" className="button button-green">
        {t('form.submit')}
      </button>
      <p className="form-note">{t('form.how')}</p>
    </form>
  )
}
