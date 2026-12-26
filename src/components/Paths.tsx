import { useTranslation } from 'react-i18next'
import type { PhotoName } from '../photos'
import { Link } from './Link'
import { Photo } from './Photo'

const PATHS: { key: 'projects' | 'about' | 'results' | 'volunteer'; to: string; photo: PhotoName }[] = [
  { key: 'projects', to: '/projetos', photo: 'classroom' },
  { key: 'about', to: '/quem-somos', photo: 'facade' },
  { key: 'results', to: '/resultados', photo: 'secondary' },
  { key: 'volunteer', to: '/voluntariado', photo: 'computers' },
]

export function Paths() {
  const { t } = useTranslation()

  return (
    <section className="section paths">
      <h2>{t('paths.h2')}</h2>
      <ul>
        {PATHS.map(({ key, to, photo }) => (
          <li key={key}>
            <Photo name={photo} sizes="(min-width: 760px) 480px, 104px" />
            <div>
              <h3>
                <Link to={to}>{t(`paths.${key}.title`)}</Link>
              </h3>
              <p>{t(`paths.${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
