import { useTranslation } from 'react-i18next'
import type { PhotoName } from '../photos'
import { Photo } from './Photo'

/** Projetos com foto, em destaque. `key` é o caminho do texto nos arquivos de idioma. */
const FEATURED: { key: string; photo: PhotoName }[] = [
  { key: 'projects.school', photo: 'classroom' },
  { key: 'more_projects.items.library', photo: 'library' },
  { key: 'more_projects.items.teachers', photo: 'teachers' },
  { key: 'projects.digital', photo: 'computers' },
  { key: 'projects.radio', photo: 'radio' },
  { key: 'more_projects.items.wells', photo: 'water' },
]

const PROJECTS = ['canteen', 'housing', 'sports']

const MORE_PROJECTS = ['tailoring', 'mercy']

export function Projects() {
  const { t } = useTranslation()

  return (
    <section className="projects" id="projetos">
      <div className="section">
        <div className="section-head">
          <h2>{t('projects_section.h2')}</h2>
          <p className="lead">{t('projects_section.p')}</p>
        </div>

        <div className="featured-projects">
          {FEATURED.map(({ key, photo }) => (
            <article key={key}>
              <Photo name={photo} sizes="(min-width: 900px) 740px, 100vw" />
              <h3>{t(`${key}.title`)}</h3>
              <p>{t(`${key}.text`)}</p>
            </article>
          ))}
        </div>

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
      </div>
    </section>
  )
}
