import { useTranslation } from 'react-i18next'
import { LINKS } from '../contacts'

interface Partner {
  name: string
  country: string
  role: string
}

/** Na mesma ordem de `partners.items` nos arquivos de idioma. */
const PARTNER_URLS: (string | null)[] = [
  LINKS.instagram,
  'https://sermaisvalia.org',
  'https://mundoasorrir.org',
  // Gondviselés: o site deles foi invadido (visto em 29/12/2026). Religar quando estiver limpo.
  null,
  'https://www.cacine.se',
  null,
  null,
]

const OTHER_PARTNERS = [
  { name: 'Rádio Sol Mansi', url: 'https://www.radiosolmansi.net/' },
  { name: 'TeachBeyond', url: 'https://teachbeyond.org' },
  { name: 'gbissau-education.com', url: 'https://gbissau-education.com/' },
]

export function Partners() {
  const { t } = useTranslation()
  const partners = t('partners.items', { returnObjects: true }) as Partner[]

  return (
    <section className="section partners">
      <div className="section-head">
        <h2>{t('partners.h2')}</h2>
        <p className="lead">{t('partners.p')}</p>
      </div>
      <ul className="partner-list">
        {partners.map(({ name, country, role }, index) => {
          const url = PARTNER_URLS[index]
          return (
            <li key={name}>
              <strong>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer">
                    {name}
                  </a>
                ) : (
                  name
                )}
              </strong>
              <span>{country}</span>
              <p>{role}</p>
            </li>
          )
        })}
      </ul>
      <p className="other-partners">
        {t('partners.also')}{' '}
        {OTHER_PARTNERS.map(({ name, url }, index) => (
          <span key={name}>
            {index > 0 && ', '}
            <a href={url} target="_blank" rel="noreferrer">
              {name}
            </a>
          </span>
        ))}
      </p>
    </section>
  )
}
