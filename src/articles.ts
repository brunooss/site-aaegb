/**
 * Cada artigo é um arquivo src/content/artigos/<endereco>.<idioma>.md.
 * Arquivos que começam com "_" são modelos ou rascunhos e não vão para o site.
 */
const FILES = import.meta.glob<string>(['./content/artigos/*.md', '!./content/artigos/_*.md'], {
  query: '?raw',
  import: 'default',
})

export interface Article {
  slug: string
  language: string
  title: string
  author: string
  about: string
  /** AAAA-MM-DD */
  date: string
  summary: string
  body: string
}

const ENTRIES = Object.keys(FILES).flatMap((path) => {
  const match = /([a-z0-9-]+)\.(pt|en|sv)\.md$/.exec(path)
  return match ? [{ path, slug: match[1], language: match[2] }] : []
})

/** O menu só mostra "Artigos" quando existe algum publicado. */
export const HAS_ARTICLES = ENTRIES.length > 0

export function parseArticle(slug: string, language: string, source: string): Article {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
  if (!match) throw new Error(`Artigo sem cabeçalho: ${slug}.${language}.md`)
  const meta = Object.fromEntries(
    match[1].split(/\r?\n/).map((line) => {
      const colon = line.indexOf(':')
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    }),
  )
  return {
    slug,
    language,
    title: meta.titulo ?? slug,
    author: meta.autor ?? '',
    about: meta.sobre ?? '',
    date: meta.data ?? '',
    summary: meta.resumo ?? '',
    body: match[2].trim(),
  }
}

/** Um por artigo, no idioma pedido; se faltar a tradução, usa o português. Mais novos primeiro. */
export async function loadArticles(language: string): Promise<Article[]> {
  const slugs = [...new Set(ENTRIES.map((entry) => entry.slug))]
  const chosen = slugs.map((slug) => {
    const versions = ENTRIES.filter((entry) => entry.slug === slug)
    return (
      versions.find((entry) => entry.language === language) ??
      versions.find((entry) => entry.language === 'pt') ??
      versions[0]
    )
  })
  const articles = await Promise.all(
    chosen.map(async (entry) =>
      parseArticle(entry.slug, entry.language, await FILES[entry.path]()),
    ),
  )
  return articles.sort((a, b) => b.date.localeCompare(a.date))
}
