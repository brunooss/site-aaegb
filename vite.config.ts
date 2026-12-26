import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SITE = 'https://site-aaegb.web.app'

const pt = JSON.parse(readFileSync(new URL('./src/i18n/locales/pt.json', import.meta.url), 'utf8'))

/** Páginas de `src/routes.tsx`, com o título e o texto que aparecem ao compartilhar o link. */
const PAGES: Record<string, { title: string; description: string }> = {
  'quem-somos': { title: pt.nav.about, description: pt.paths.about.text },
  projetos: { title: pt.nav.projects, description: pt.projects_section.p },
  resultados: { title: pt.nav.results, description: pt.results.p },
  voluntariado: { title: pt.nav.volunteer, description: pt.volunteer_guide.p },
  doar: { title: pt.donate.h2, description: pt.donate.p },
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

      const urls = ['', ...Object.keys(PAGES)].map((path) => `  <url><loc>${SITE}/${path}</loc></url>`)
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
