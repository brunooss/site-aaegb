import { useTranslation } from 'react-i18next'

const MORE_PROJECTS = [
  { key: 'library', icon: '📚' },
  { key: 'teachers', icon: '👩‍🏫' },
  { key: 'tailoring', icon: '🧵' },
  { key: 'wells', icon: '🚰' },
  { key: 'mercy', icon: '🤲' },
]

export function MoreProjects() {
  const { t } = useTranslation()

  return (
    <div className="more-projects">
      <h3>{t('more_projects.title')}</h3>
      <div className="pillars-grid">
        {MORE_PROJECTS.map(({ key, icon }) => (
          <article key={key} className="pillar-card">
            <div className="pillar-header">
              <span className="pillar-icon">{icon}</span>
            </div>
            <h3>{t(`more_projects.items.${key}.title`)}</h3>
            <p>{t(`more_projects.items.${key}.text`)}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
