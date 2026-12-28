import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import ptBase from './locales/pt.json'
import enBase from './locales/en.json'
import svBase from './locales/sv.json'
import ptPages from './locales/pages/pt.json'
import enPages from './locales/pages/en.json'
import svPages from './locales/pages/sv.json'

// Doação, formulários e artigos ficam em locales/pages.
const pt = { ...ptBase, ...ptPages }

// O português define a estrutura: se faltar um texto em outro idioma, o build falha.
const en: typeof pt = { ...enBase, ...enPages }
const sv: typeof pt = { ...svBase, ...svPages }

export const LANGUAGES = [
  { code: 'pt', label: 'PT', name: 'Português', htmlLang: 'pt-BR' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en' },
  { code: 'sv', label: 'SV', name: 'Svenska', htmlLang: 'sv' },
] as const

const STORAGE_KEY = 'aaegb-lang'

function readSaved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function initialLanguage(): string {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  const wanted = [fromUrl, readSaved()].find((code) => LANGUAGES.some((l) => l.code === code))
  if (wanted) return wanted
  // Primeira visita: português, inglês ou sueco, conforme o aparelho; inglês para os demais.
  const device = navigator.languages.map((tag) => tag.slice(0, 2).toLowerCase())
  return device.find((code) => LANGUAGES.some((l) => l.code === code)) ?? 'en'
}

function applyToDocument(code: string) {
  const language = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0]
  document.documentElement.lang = language.htmlLang
}

/** Quem chegou por um link com `?lang=` e trocou o idioma não volta ao anterior ao recarregar. */
function dropLanguageFromUrl(code: string) {
  const url = new URL(window.location.href)
  const fromUrl = url.searchParams.get('lang')
  if (!fromUrl || fromUrl === code) return
  url.searchParams.delete('lang')
  window.history.replaceState(null, '', url)
}

i18n.on('languageChanged', (code) => {
  applyToDocument(code)
  dropLanguageFromUrl(code)
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // Sem armazenamento, o idioma vale só para esta visita.
  }
})

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
    sv: { translation: sv },
  },
  lng: initialLanguage(),
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})

export default i18n
