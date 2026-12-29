import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SITE = 'https://site-aaegb.web.app'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const pt = {
  ...JSON.parse(read('./src/i18n/locales/pt.json')),
  ...JSON.parse(read('./src/i18n/locales/pages/pt.json')),
}

/** Artigos publicados em português; o endereço vem do nome do arquivo. */
const ARTICLES = readdirSync(new URL('./src/content/artigos', import.meta.url))
  .filter((file) => /^[a-z0-9-]+\.pt\.md$/.test(file))
  .map((file) => {
    const source = read(`./src/content/artigos/${file}`)
    const meta = (name: string) => new RegExp(`^${name}:(.*)$`, 'm').exec(source)?.[1].trim() ?? ''
    return [
      `artigos/${file.replace('.pt.md', '')}`,
      { title: meta('titulo'), description: meta('resumo') },
    ] as const
  })

/** Páginas de `src/routes.tsx`, com o título e o texto que aparecem ao compartilhar o link. */
const PAGES: Record<string, { title: string; description: string }> = {
  'quem-somos': { title: pt.nav.about, description: pt.paths.about.text },
  projetos: { title: pt.nav.projects, description: pt.projects_section.p },
  resultados: { title: pt.nav.results, description: pt.results.p },
  voluntariado: { title: pt.nav.volunteer, description: pt.volunteer_guide.p },
  participar: { title: pt.nav.take_part, description: pt.take_part.lead },
  doar: { title: pt.give.h1, description: pt.give.lead },
  artigos: { title: pt.nav.articles, description: pt.articles.lead },
  privacidade: { title: pt.privacy.h1, description: pt.privacy.lead },
  ...Object.fromEntries(ARTICLES),
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Gera um HTML por página. Redes sociais e buscadores leem o título e o endereço
 * daqui, porque não esperam o React carregar.
 */
function pageMetadata(): Plugin {
  return {
    name: 'page-metadata',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('index.html não foi gerado')
      const html = String(index.source)

      for (const [path, page] of Object.entries(PAGES)) {
        const title = escape(`${page.title} · AAEGB`)
        const description = escape(page.description)
        const url = `${SITE}/${path}`
        const swap = (source: string, pattern: RegExp, value: string) => {
          if (!pattern.test(source)) throw new Error(`Falta ${pattern} no index.html`)
          return source.replace(pattern, (_match, before, after) => before + value + after)
        }
        let source = swap(html, /(<title>)[^<]*(<\/title>)/, title)
        source = swap(source, /(<meta name="description" content=")[^"]*(")/, description)
        source = swap(source, /(<link rel="canonical" href=")[^"]*(")/, url)
        source = swap(source, /(<meta property="og:url" content=")[^"]*(")/, url)
        source = swap(source, /(<meta property="og:title" content=")[^"]*(")/, title)
        source = swap(source, /(<meta property="og:description" content=")[^"]*(")/, description)
        this.emitFile({ type: 'asset', fileName: `${path}.html`, source })
      }

      // Endereço desconhecido: o Firebase entrega este arquivo com código 404.
      const notFound = html
        .replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
        .replace(/(<title>)[^<]*/, `$1${escape(pt.not_found.h1)} · AAEGB`)
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFound })

      // Sem artigos publicados, a página existe, mas ainda não é divulgada.
      const listed = Object.keys(PAGES).filter((path) => path !== 'artigos' || ARTICLES.length > 0)
      const urls = ['', ...listed].map((path) => `  <url><loc>${SITE}/${path}</loc></url>`)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), pageMetadata()],
})
