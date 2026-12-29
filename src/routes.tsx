import { lazy, type ReactNode } from 'react'
import { HAS_ARTICLES } from './articles'
import { About } from './components/About'
import { Hero } from './components/Hero'
import { NextStep } from './components/NextStep'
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
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))

type NavKey =
  | 'about'
  | 'projects'
  | 'results'
  | 'volunteer'
  | 'take_part'
  | 'articles'
  | 'donate'
  | 'privacy'

export interface Route {
  path: string
  /** Nome em `nav`, usado no menu, no rodapé e no título da aba. A abertura não tem. */
  nav?: NavKey
  /** Onde o link aparece. Sem isto, no menu e no rodapé. */
  listed?: 'footer' | 'nowhere'
  /** Caminho, nos textos, da descrição para buscadores. */
  description?: string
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
    description: 'paths.about.text',
    render: () => (
      <>
        <About />
        <Place />
        <NextStep to="/projetos" label="projects" />
      </>
    ),
  },
  {
    path: '/projetos',
    nav: 'projects',
    description: 'projects_section.p',
    render: () => (
      <>
        <Projects />
        <NextStep to="/resultados" label="results" />
      </>
    ),
  },
  {
    path: '/resultados',
    nav: 'results',
    description: 'results.p',
    render: () => (
      <>
        <Results />
        <Partners />
        <NextStep to="/doar" label="donate" />
      </>
    ),
  },
  {
    path: '/voluntariado',
    nav: 'volunteer',
    description: 'volunteer_guide.p',
    render: () => <Volunteer />,
  },
  {
    path: '/participar',
    nav: 'take_part',
    description: 'take_part.lead',
    render: () => <TakePartPage />,
  },
  {
    path: '/artigos',
    // Fora do menu até o primeiro artigo ser publicado.
    nav: 'articles',
    listed: HAS_ARTICLES ? undefined : 'nowhere',
    description: 'articles.lead',
    render: (slug) => <ArticlesPage slug={slug} />,
  },
  { path: '/doar', nav: 'donate', description: 'give.lead', render: () => <DonatePage /> },
  {
    path: '/privacidade',
    nav: 'privacy',
    listed: 'footer',
    description: 'privacy.lead',
    render: () => <PrivacyPage />,
  },
]
