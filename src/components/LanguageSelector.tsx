import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n'

export function LanguageSelector({ onChoose }: { onChoose?: () => void }) {
  const { t, i18n } = useTranslation()

  return (
    <div className="lang-selector" role="group" aria-label={t('nav.language')}>
      {LANGUAGES.map(({ code, label, name, htmlLang }) => (
        <button
          key={code}
          type="button"
          lang={htmlLang}
          aria-label={`${label}, ${name}`}
          aria-pressed={i18n.language === code}
          onClick={() => {
            i18n.changeLanguage(code)
            onChoose?.()
          }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
