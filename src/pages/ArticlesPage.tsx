import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Markdown from 'react-markdown'
import { loadArticles, type Article } from '../articles'
import { Link } from '../components/Link'
import { RequestForm } from '../components/RequestForm'
import './pages.css'

const HTML_LANG: Record<string, string> = { pt: 'pt-BR', en: 'en', sv: 'sv' }

function Byline({ article }: { article: Article }) {
  const { i18n } = useTranslation()
  const date = new Intl.DateTimeFormat(HTML_LANG[i18n.language], {
    dateStyle: 'long',
    timeZone: 'UTC',
  })
  return (
    <p className="byline">
      {article.author}
      {article.date && (
        <>
          {' · '}
          <time dateTime={article.date}>{date.format(new Date(article.date))}</time>
        </>
      )}
    </p>
  )
}

/** /artigos mostra a lista; /artigos/<slug> mostra um artigo. */
export default function ArticlesPage({ slug }: { slug: string | null }) {
  const { t, i18n } = useTranslation()
  const [articles, setArticles] = useState<Article[] | null>(null)
  const rules = t('articles.rules', { returnObjects: true }) as string[]

  useEffect(() => {
    let current = true
    loadArticles(i18n.language).then((loaded) => {
      if (current) setArticles(loaded)
    })
    return () => {
      current = false
    }
  }, [i18n.language])

  const article = slug ? articles?.find((item) => item.slug === slug) : undefined
  useEffect(() => {
    if (article) document.title = `${article.title} · AAEGB`
  }, [article])

  if (articles === null) return <div className="section page-intro" aria-busy="true" />

  if (slug) {
    return (
      <div className="section article-page">
        <Link to="/artigos">{t('articles.back')}</Link>
        {article ? (
          <article lang={HTML_LANG[article.language]}>
            <h1>{article.title}</h1>
            <Byline article={article} />
            {article.language !== i18n.language && (
              <p className="article-note" lang={HTML_LANG[i18n.language]}>
                {t('articles.untranslated')}
              </p>
            )}
            <Markdown>{article.body}</Markdown>
            {article.about && <p className="article-note">{article.about}</p>}
          </article>
        ) : (
          <h1>{t('articles.missing')}</h1>
        )}
      </div>
    )
  }

  return (
    <>
      <div className="section page-intro">
        <h1>{t('articles.h1')}</h1>
        <p className="lead">
          {t('articles.lead')} {articles.length === 0 && t('articles.empty')}
        </p>
        {articles.length > 0 && (
          <p className="lead">
            <a href="#escreva">{t('articles.write_title')}</a>
          </p>
        )}
      </div>
      {articles.length > 0 && (
        <div className="section article-list">
          {articles.map((article) => (
            <article key={article.slug} lang={HTML_LANG[article.language]}>
              <h2>
                <Link to={`/artigos/${article.slug}`}>{article.title}</Link>
              </h2>
              <Byline article={article} />
              <p>{article.summary}</p>
            </article>
          ))}
        </div>
      )}
      <div className="section take-part-grid" id="escreva">
        <div>
          <h2>{t('articles.write_title')}</h2>
          <p className="lead">{t('articles.write_text')}</p>
          <ul className="article-rules">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <div className="pocket">
          <h2>{t('take_part.forms.article.title')}</h2>
          <RequestForm form="article" />
        </div>
      </div>
    </>
  )
}
