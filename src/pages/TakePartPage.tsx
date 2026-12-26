import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RequestForm } from '../components/RequestForm'
import { TAKE_PART } from '../forms'
import './pages.css'

function fromAddress() {
  const slug = new URLSearchParams(window.location.search).get('como')
  return TAKE_PART.find((way) => way.slug === slug) ?? TAKE_PART[0]
}

export default function TakePartPage() {
  const { t } = useTranslation()
  const [active, setActive] = useState(fromAddress)

  const choose = (way: (typeof TAKE_PART)[number]) => {
    setActive(way)
    const url = new URL(window.location.href)
    url.searchParams.set('como', way.slug)
    window.history.replaceState(window.history.state, '', url)
  }

  return (
    <>
      <div className="section page-intro">
        <h1>{t('take_part.h1')}</h1>
        <p className="lead">{t('take_part.lead')}</p>
      </div>
      <div className="section take-part-grid">
        <fieldset>
          <legend>{t('take_part.how')}</legend>
          <div className="choices choices-stacked">
            {TAKE_PART.map((way) => (
              <label key={way.key}>
                <input
                  type="radio"
                  name="como"
                  checked={active.key === way.key}
                  onChange={() => choose(way)}
                />
                <span>{t(`take_part.forms.${way.key}.option`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="pocket">
          <h2>{t(`take_part.forms.${active.key}.title`)}</h2>
          <p>{t(`take_part.forms.${active.key}.text`)}</p>
          <RequestForm key={active.key} form={active.key} />
        </div>
      </div>
    </>
  )
}
