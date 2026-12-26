import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EMAILS } from '../contacts'
import { ContactForm, type FieldName } from './ContactForm'
import { Dialog } from './Dialog'

interface Way {
  key: 'student' | 'church' | 'pray'
  to: string
  fields: { name: FieldName; required?: boolean }[]
}

const WAYS: Way[] = [
  {
    key: 'student',
    to: EMAILS.school,
    fields: [
      { name: 'name', required: true },
      { name: 'email', required: true },
      { name: 'phone' },
      { name: 'message' },
    ],
  },
  {
    key: 'church',
    to: EMAILS.association,
    fields: [
      { name: 'name', required: true },
      { name: 'email', required: true },
      { name: 'church', required: true },
      { name: 'message' },
    ],
  },
  {
    key: 'pray',
    to: EMAILS.association,
    fields: [{ name: 'name' }, { name: 'message', required: true }],
  },
]

export function Join() {
  const { t } = useTranslation()
  const [active, setActive] = useState<Way | null>(null)

  return (
    <section className="section join">
      <h2>{t('join.h2')}</h2>
      <div className="join-grid">
        {WAYS.map((way) => (
          <article key={way.key}>
            <h3>{t(`join.${way.key}.title`)}</h3>
            <p>{t(`join.${way.key}.text`)}</p>
            <button type="button" className="button button-outline" onClick={() => setActive(way)}>
              {t(`join.${way.key}.action`)}
            </button>
          </article>
        ))}
      </div>

      {active && (
        <Dialog label={t(`join.${active.key}.title`)} onClose={() => setActive(null)}>
          <h3>{t(`join.${active.key}.title`)}</h3>
          <p>{t(`join.${active.key}.text`)}</p>
          <ContactForm
            to={active.to}
            subject={t(`form.subjects.${active.key}`)}
            fields={active.fields}
          />
        </Dialog>
      )}
    </section>
  )
}
