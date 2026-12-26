import type { ReactNode } from 'react'
import { About } from './components/About'
import { Donate } from './components/Donate'
import { Hero } from './components/Hero'
import { Join } from './components/Join'
import { Partners } from './components/Partners'
import { Paths } from './components/Paths'
import { Place } from './components/Place'
import { Projects } from './components/Projects'
import { Results } from './components/Results'
import { Sponsor } from './components/Sponsor'
import { Story } from './components/Story'
import { Volunteer } from './components/Volunteer'

type NavKey = 'about' | 'projects' | 'results' | 'volunteer' | 'donate'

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
  {
    path: '/doar',
    nav: 'donate',
    render: () => (
      <>
        <Donate />
        <Join />
      </>
    ),
  },
]
