import { lazy, type ReactNode } from 'react'
import { HAS_ARTICLES } from './articles'
import { About } from './components/About'
import { Hero } from './components/Hero'
import { Partners } from './components/Partners'
import { Paths } from './components/Paths'
import { Place } from './components/Place'
import { Projects } from './components/Projects'
import { Results } from './components/Results'
import { Sponsor } from './components/Sponsor'
import { Story } from './components/Story'
import { Volunteer } from './components/Volunteer'

const DonatePage = lazy(() => import('./pages/DonatePage'))
const TakePartPage = lazy(() => import('./pages/TakePartPage'))
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'))

type NavKey =
  | 'about'
  | 'projects'
  | 'results'
  | 'volunteer'
  | 'take_part'
  | 'articles'
  | 'donate'

export interface Route {
  path: string
  /** Nome em `nav`, usado no menu, no rodapé e no título da aba. A abertura não tem. */
  nav?: NavKey
  /** `slug` é o segundo nível do endereço, como em `/artigos/meu-texto`. */
  render: (slug: string | null) => ReactNode
}

export const ROUTES: Route[] = [
  {
    path: '/',
    render: () => (
      <>
        <Hero />
        <Paths />
        <Sponsor />
        <Story />
      </>
    ),
  },
  {
    path: '/quem-somos',
    nav: 'about',
    render: () => (
      <>
        <About />
        <Place />
      </>
    ),
  },
  { path: '/projetos', nav: 'projects', render: () => <Projects /> },
  {
    path: '/resultados',
    nav: 'results',
    render: () => (
      <>
        <Results />
        <Partners />
      </>
    ),
  },
  { path: '/voluntariado', nav: 'volunteer', render: () => <Volunteer /> },
  { path: '/participar', nav: 'take_part', render: () => <TakePartPage /> },
  {
    path: '/artigos',
    // Fora do menu até o primeiro artigo ser publicado.
    nav: HAS_ARTICLES ? 'articles' : undefined,
    render: (slug) => <ArticlesPage slug={slug} />,
  },
  { path: '/doar', nav: 'donate', render: () => <DonatePage /> },
]
