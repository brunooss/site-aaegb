import { useSyncExternalStore } from 'react'

/**
 * Consentimento para as estatísticas de visita. Nada do Google Analytics é
 * carregado antes de a pessoa aceitar, e a escolha pode ser mudada no rodapé.
 */
export type Consent = 'granted' | 'denied' | null

const KEY = 'aaegb-analytics'

/** Sem as chaves do Firebase não há estatísticas e, portanto, nada a perguntar. */
export const HAS_ANALYTICS = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
)

interface State {
  consent: Consent
  isOpen: boolean
}

function readSaved(): Consent {
  try {
    const saved = localStorage.getItem(KEY)
    return saved === 'granted' || saved === 'denied' ? saved : null
  } catch {
    return null
  }
}

const saved = readSaved()
let state: State = { consent: saved, isOpen: HAS_ANALYTICS && saved === null }
let started = false
const listeners = new Set<() => void>()

function update(next: State) {
  state = next
  listeners.forEach((listener) => listener())
}

function apply(consent: Consent) {
  if (!HAS_ANALYTICS) return
  if (consent !== 'granted') clearCookies()
  // Quem nunca aceitou nem chega a baixar o código das estatísticas.
  if (consent !== 'granted' && !started) return
  started = true
  import('./firebase')
    // Lê a escolha de novo: ela pode ter mudado enquanto o arquivo carregava.
    .then(({ setAnalytics }) => setAnalytics(() => state.consent === 'granted'))
    .catch((error: unknown) => console.warn('Analytics indisponível:', error))
}

/** Apaga os cookies do Analytics, inclusive os de visitas anteriores ao aviso. */
export function clearCookies() {
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!/^_ga(_|$)/.test(name)) continue
    document.cookie = `${name}=; Max-Age=0; Path=/`
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`
  }
}

export function startConsent() {
  apply(state.consent)
  // A escolha feita em uma aba vale também nas outras que estão abertas.
  window.addEventListener('storage', (event) => {
    if (!HAS_ANALYTICS || (event.key !== KEY && event.key !== null)) return
    const consent = readSaved()
    update({ consent, isOpen: consent === null })
    apply(consent)
  })
}

export function choose(consent: 'granted' | 'denied') {
  try {
    localStorage.setItem(KEY, consent)
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
  update({ consent, isOpen: false })
  apply(consent)
}

export function openConsent() {
  update({ ...state, isOpen: true })
}

export function useConsent(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}
