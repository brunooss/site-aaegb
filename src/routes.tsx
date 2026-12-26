import type { ReactNode } from 'react'
import { About } from './components/About'
import { Donate } from './components/Donate'
import { Hero } from './components/Hero'
import { Join } from './components/Join'
import { NextStep } from './components/NextStep'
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
    path: '/doar',
    nav: 'donate',
    description: 'donate.p',
    render: () => (
      <>
        <Donate />
        <Join />
      </>
    ),
  },
]
