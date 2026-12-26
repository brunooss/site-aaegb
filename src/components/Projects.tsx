import { useTranslation } from 'react-i18next'
import type { PhotoName } from '../photos'
import { Photo } from './Photo'

const PROJECTS: { key: string; photo?: PhotoName }[] = [
  { key: 'school' },
  { key: 'canteen' },
  { key: 'housing' },
  { key: 'digital' },
  { key: 'radio' },
  { key: 'sports' },
]

const MORE_PROJECTS = ['library', 'teachers', 'tailoring', 'wells', 'mercy']

export function Projects() {
  const { t } = useTranslation()

  return (
    <section className="projects" id="projetos">
      <div className="section">
        <div className="section-head">
          <h2>{t('projects_section.h2')}</h2>
          <p className="lead">{t('projects_section.p')}</p>
        </div>

        <div className="project-grid">
          {PROJECTS.map(({ key, photo }) => (
            <article key={key} className="project-card">
              {photo && (
                <Photo name={photo} alt="" sizes="(min-width: 900px) 380px, (min-width: 620px) 50vw, 100vw" />
              )}
              <div>
                <h3>{t(`projects.${key}.title`)}</h3>
                <p>{t(`projects.${key}.text`)}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="more-title">{t('more_projects.title')}</h3>
        <dl className="more-projects">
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
