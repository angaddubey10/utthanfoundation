import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { directoryPath, programmeHref, programmes, programmesPath } from './src/data/programmes'
import { careerHref, careersMetadata, careersPath, careersRoles } from './src/data/careers'

const pages = [
  { path: '/', title: 'Utthan Foundation', description: "Explore Utthan Foundation's programmes in mentorship, career guidance, practical AI learning and academic support." },
  { path: programmesPath, title: 'Our Programmes | Utthan Foundation', description: 'Explore our education and guidance programmes, who they are for, what they cover and how to enquire.' },
  { path: careersPath, ...careersMetadata },
  ...careersRoles.map((role) => ({
    path: careerHref(role.slug),
    title: `${role.title} | Utthan Foundation`,
    description: role.metaDescription,
  })),
  ...programmes.map((p) => ({
    path: programmeHref(p.slug),
    title: `${p.title} | Utthan Foundation`,
    description: p.summary,
  })),
]
const notFound = { path: '/404.html', title: 'Page not found | Utthan Foundation', description: 'This page is not available. Browse our programmes or return to the homepage.' }
const movedPages = programmes.flatMap((p) => p.previousSlug
  ? [{ from: programmeHref(p.previousSlug), to: programmeHref(p.slug) }]
  : [])

function redirectHtml(to: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Programme moved | Utthan Foundation</title>
<link rel="canonical" href="https://utthanfoundation.org${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript>
</head><body><a href="${to}">Continue to the programme</a></body></html>`
}

function pageHtml(template: string, page: typeof notFound) {
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const title = escape(page.title)
  const description = escape(page.description)
  const url = `https://utthanfoundation.org${page.path}`
  return template.replace('<!-- page-metadata -->', [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    ...(page === notFound ? ['<meta name="robots" content="noindex" />'] : [
      `<meta property="og:url" content="${url}" />`,
      `<link rel="canonical" href="${url}" />`,
    ]),
  ].join('\n    '))
}

// GitHub Pages serves directory indexes, not SPA rewrites.
function programmePages(): Plugin {
  return {
    name: 'programme-pages',
    enforce: 'post',
    transformIndexHtml(html, context) {
      if (!context.server) return
      const path = directoryPath(new URL(context.originalUrl ?? context.path, 'http://localhost').pathname)
      const moved = movedPages.find((page) => page.from === path)
      if (moved) return redirectHtml(moved.to)
      return pageHtml(html, pages.find((page) => page.path === path) ?? notFound)
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset' || typeof index.source !== 'string') {
        this.error('Missing built index.html for programme pages')
      }
      const template = index.source
      for (const page of pages) {
        const source = pageHtml(template, page)
        if (page.path === '/') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}index.html`, source })
      }
      for (const { from, to } of movedPages) {
        this.emitFile({ type: 'asset', fileName: `${from.slice(1)}index.html`, source: redirectHtml(to) })
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: pageHtml(template, notFound) })
    },
  }
}

export default defineConfig({
  plugins: [react(), programmePages()],
  base: '/'
})
