import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/gabarito/index.css'
import '@fontsource-variable/atkinson-hyperlegible-next/index.css'
import './index.css'
import './i18n'
import App from './App.tsx'

// Aba aberta antes de uma publicação: se um arquivo antigo sumiu, recarrega uma vez.
window.addEventListener('vite:preloadError', (event) => {
  const key = 'aaegb-reloaded'
  try {
    if (Date.now() - Number(sessionStorage.getItem(key)) < 60_000) return
    sessionStorage.setItem(key, String(Date.now()))
  } catch {
    return
  }
  event.preventDefault()
  window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// As estatísticas de visita carregam depois da página e nunca impedem que ela abra.
import('./firebase.ts')
  .then(({ startAnalytics }) => startAnalytics())
  .catch((error: unknown) => console.warn('Analytics indisponível:', error))
