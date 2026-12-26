import { useTranslation } from 'react-i18next'
import { About } from './components/About'
import { Donate } from './components/Donate'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Join } from './components/Join'
import { Partners } from './components/Partners'
import { Place } from './components/Place'
import { Projects } from './components/Projects'
import { Results } from './components/Results'
import { Story } from './components/Story'
import { Volunteer } from './components/Volunteer'

function App() {
  const { t } = useTranslation()

  return (
    <>
      <a className="skip-link" href="#top">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Results />
        <Donate />
        <Story />
        <Place />
        <Volunteer />
        <Join />
        <Partners />
      </main>
      <Footer />
    </>
  )
}

export default App
