import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from '../components/Link'
import { Photo } from '../components/Photo'
import { RequestForm } from '../components/RequestForm'
import { TAKE_PART } from '../forms'
import { replaceSearch, useSearch } from '../router'
import './pages.css'

export default function TakePartPage() {
  const { t } = useTranslation()
  const slug = new URLSearchParams(useSearch()).get('como')
  const active = TAKE_PART.find((way) => way.slug === slug) ?? TAKE_PART[0]
  const answers = useState<Record<string, string>>({})
  const formRef = useRef<HTMLDivElement>(null)

  /** No celular, o formulário fica abaixo das opções. */
  const showForm = () => {
    if (window.matchMedia('(max-width: 899px)').matches) formRef.current?.scrollIntoView()
  }

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('como')) showForm()
  }, [])

  return (
    <>
      <div className="page-band">
        <div className="section page-intro">
          <div>
            <h1>{t('take_part.h1')}</h1>
            <p className="lead">{t('take_part.lead')}</p>
          </div>
          <Photo name="library" sizes="(min-width: 900px) 420px, 1px" />
        </div>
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
                  onChange={() => replaceSearch(`como=${way.slug}`)}
                  onClick={(event) => {
                    // Pelo teclado, detail é 0: rolar a cada seta atrapalharia a escolha.
                    if (event.detail > 0) requestAnimationFrame(showForm)
                  }}
                />
                <span>{t(`take_part.forms.${way.key}.option`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="pocket" ref={formRef}>
          <h2>{t(`take_part.forms.${active.key}.title`)}</h2>
          <p>{t(`take_part.forms.${active.key}.text`)}</p>
          {active.key === 'student' && (
            <p>
              {t('take_part.sponsor_now')} <Link to="/doar">{t('take_part.sponsor_link')}</Link>
            </p>
          )}
          <RequestForm key={active.key} form={active.key} shared={answers} />
        </div>
      </div>
    </>
  )
}
