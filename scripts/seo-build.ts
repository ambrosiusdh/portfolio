import type { Plugin } from 'vite'
import { createI18n } from 'vue-i18n'
import {
  defaultLocale,
  locales,
  localizedPath,
  type Locale,
} from '../src/i18n/locales.ts'
import en from '../src/i18n/messages/en.json' with { type: 'json' }
import id from '../src/i18n/messages/id.json' with { type: 'json' }
import ja from '../src/i18n/messages/ja.json' with { type: 'json' }
import { pageMetadata, seoPages } from '../src/seo.ts'

const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: defaultLocale,
  messages: { en, ja, id } satisfies Record<Locale, typeof en>,
})

function escapeMarkup(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderHtml(
  template: string,
  name: string,
  locale: Locale,
  siteOrigin: string,
) {
  const { title, tags } = pageMetadata(
    name,
    locale,
    (key) => i18n.global.t(key, {}, { locale }),
    siteOrigin,
  )
  const head = tags.map(({ element, attributes }) => {
    const values = Object.entries(attributes)
      .map(([key, value]) => `${key}="${escapeMarkup(value)}"`)
      .join(' ')
    return `    <${element} ${values} data-page-metadata>`
  })

  return template
    .replace('<html lang="en">', `<html lang="${locale}">`)
    .replace(
      /<title>[^<]*<\/title>/,
      () => `<title>${escapeMarkup(title)}</title>\n${head.join('\n')}`,
    )
}

export function seoBuild(siteOrigin: string): Plugin {
  return {
    name: 'portfolio-seo',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset' || typeof index.source !== 'string') {
          this.error('Vite did not emit index.html for portfolio metadata.')
        }

        const template = index.source
        const sitemapUrls: string[] = []
        for (const page of seoPages) {
          for (const locale of locales) {
            const path = localizedPath(page.path, locale)
            const html = renderHtml(template, page.name, locale, siteOrigin)
            if (path === '/') {
              index.source = html
            } else {
              this.emitFile({
                type: 'asset',
                fileName: `${path.slice(1)}.html`,
                source: html,
              })
            }
            if (siteOrigin) sitemapUrls.push(new URL(path, siteOrigin).href)
          }
        }

        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: renderHtml(template, 'not-found', defaultLocale, siteOrigin),
        })
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n${siteOrigin ? `Sitemap: ${siteOrigin}/sitemap.xml\n` : ''}`,
        })
        if (siteOrigin) {
          const urls = sitemapUrls
            .map((url) => `  <url><loc>${escapeMarkup(url)}</loc></url>`)
            .join('\n')
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          })
        }
      },
    },
  }
}
