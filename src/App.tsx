import { Suspense, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Link } from './components/Link'
import { LoadBoundary } from './components/LoadBoundary'
import { useRoute } from './router'
import { ROUTES } from './routes'

function App() {
  const { t } = useTranslation()
  const { page, slug } = useRoute()
  const route = ROUTES.find(({ path }) => path === page)
  const title = route?.nav ? `${t(`nav.${route.nav}`)} · AAEGB` : t('meta.title')

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <a className="skip-link" href="#top">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="top" tabIndex={-1}>
        {route ? (
          <LoadBoundary key={page}>
            <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
              {route.render(slug)}
            </Suspense>
          </LoadBoundary>
        ) : (
          <section className="section">
            <h1>{t('not_found.h1')}</h1>
            <p className="lead">{t('not_found.p')}</p>
            <p className="lead">
              <Link to="/">{t('not_found.home')}</Link>
            </p>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
