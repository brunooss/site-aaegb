import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/gabarito/index.css'
import '@fontsource-variable/atkinson-hyperlegible-next/index.css'
import './index.css'
import './i18n'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// As estatísticas de visita carregam depois da página e nunca impedem que ela abra.
import('./firebase.ts')
  .then(({ startAnalytics }) => startAnalytics())
  .catch((error: unknown) => console.warn('Analytics indisponível:', error))
