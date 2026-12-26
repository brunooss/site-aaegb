import { useTranslation } from 'react-i18next'
import { Photo } from './Photo'

const NUMBERS = [
  { key: 'students', value: '845' },
  { key: 'passed', value: '704' },
  { key: 'meals', value: null },
  { key: 'boarding', value: '20' },
] as const

export function Hero() {
  const { t } = useTranslation()

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{t('hero.h1')}</h1>
          <p>{t('hero.lead')}</p>
          <div className="actions">
            <a className="button button-green" href="#doar">
              {t('hero.donate')}
            </a>
            <a className="button button-outline" href="#voluntariado">
              {t('hero.volunteer')}
            </a>
          </div>
        </div>
        <Photo
          name="students"
          className="hero-photo"
          alt={t('hero.photo_alt')}
          sizes="(min-width: 900px) 62vw, 100vw"
          priority
        />
      </section>

      <section className="numbers" aria-labelledby="numbers-title">
        <h2 id="numbers-title">{t('numbers.title')}</h2>
        <dl>
          {NUMBERS.map(({ key, value }) => (
            <div key={key}>
              <dt>{t(`numbers.items.${key}`)}</dt>
              <dd>{value ?? t('numbers.meals_value')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
