import { useSyncExternalStore } from 'react'

/** Links antigos da página única continuam funcionando. */
const OLD_ANCHORS: Record<string, string> = {
  '#quem-somos': '/quem-somos',
  '#projetos': '/projetos',
  '#resultados': '/resultados',
  '#voluntariado': '/voluntariado',
  '#doar': '/doar',
}

const oldAnchor = window.location.pathname === '/' && OLD_ANCHORS[window.location.hash]
if (oldAnchor) window.history.replaceState(null, '', oldAnchor + window.location.search)

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

export function navigate(to: string) {
  window.history.pushState(null, '', to)
  listeners.forEach((listener) => listener())
  window.scrollTo({ top: 0, behavior: 'instant' })
  // Leitores de tela seguem para a página nova em vez de ficar no link tocado.
  requestAnimationFrame(() => document.getElementById('top')?.focus({ preventScroll: true }))
}

/** `/artigos/meu-texto` → `{ page: '/artigos', slug: 'meu-texto' }` */
export function useRoute() {
  const pathname = useSyncExternalStore(subscribe, () => window.location.pathname)
  const [first = '', slug = null] = pathname.split('/').filter(Boolean)
  return { page: `/${first}`, slug }
}

/** Parte do endereço depois de `?`. */
export function useSearch() {
  return useSyncExternalStore(subscribe, () => window.location.search)
}

/** Atualiza o `?` do endereço sem trocar de página nem rolar a tela. */
export function replaceSearch(search: string) {
  window.history.replaceState(null, '', `${window.location.pathname}?${search}`)
  listeners.forEach((listener) => listener())
}
