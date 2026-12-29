import { useTranslation } from 'react-i18next'
import type { PhotoName } from '../photos'
import { Fold } from './Fold'
import { Photo } from './Photo'

/** Projetos com foto, em destaque. `key` é o caminho do texto nos arquivos de idioma. */
const FEATURED: { key: string; photo: PhotoName }[] = [
  { key: 'projects.school', photo: 'classroom' },
  { key: 'more_projects.items.library', photo: 'library' },
  { key: 'more_projects.items.teachers', photo: 'teachers' },
  { key: 'projects.digital', photo: 'computers' },
  { key: 'more_projects.items.tailoring', photo: 'tailoring' },
  { key: 'projects.radio', photo: 'radio' },
  { key: 'more_projects.items.wells', photo: 'water' },
]

const PROJECTS = ['canteen', 'housing', 'sports']

const MORE_PROJECTS = ['mercy']

export function Projects() {
  const { t } = useTranslation()

  return (
    <section className="projects">
      <div className="section">
        <div className="section-head">
          <h1>{t('projects_section.h2')}</h1>
          <p className="lead">{t('projects_section.p')}</p>
        </div>

        <div className="featured-projects">
          {FEATURED.map(({ key, photo }) => (
            <article key={key}>
              <Photo name={photo} sizes="(min-width: 900px) 740px, (min-width: 760px) 50vw, 104px" />
              <div>
                <h2>{t(`${key}.title`)}</h2>
                <p>{t(`${key}.text`)}</p>
              </div>
            </article>
          ))}
        </div>

        <Fold title={t('more_projects.title')} openOnDesktop>
          <dl className="more-projects">
            {PROJECTS.map((key) => (
              <div key={key}>
                <dt>{t(`projects.${key}.title`)}</dt>
                <dd>{t(`projects.${key}.text`)}</dd>
              </div>
            ))}
            {MORE_PROJECTS.map((key) => (
              <div key={key}>
                <dt>{t(`more_projects.items.${key}.title`)}</dt>
                <dd>{t(`more_projects.items.${key}.text`)}</dd>
              </div>
            ))}
          </dl>
        </Fold>
      </div>
    </section>
  )
}
