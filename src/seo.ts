import { backendStack, profileName } from './data/portfolio.ts'
import { projectRouteName, projects } from './data/projects.ts'
import {
  defaultLocale,
  languages,
  locales,
  localizedPath,
  type Locale,
} from './i18n/locales.ts'

export const seoPages = [
  {
    name: 'home',
    path: '/',
    titleKey: 'home.role',
    descriptionKey: 'home.description',
  },
  {
    name: 'projects',
    path: '/projects',
    titleKey: 'projects.title',
    descriptionKey: 'projects.description',
  },
  ...projects.map(({ slug }) => ({
    name: projectRouteName(slug),
    path: `/projects/${slug}`,
    titleKey: `projects.items.${slug}.title`,
    descriptionKey: `projects.items.${slug}.summary`,
  })),
  {
    name: 'contact',
    path: '/contact',
    titleKey: 'contact.title',
    descriptionKey: 'contact.description',
  },
  {
    name: 'design-system',
    path: '/design-system',
    titleKey: 'designSystem.title',
    descriptionKey: 'designSystem.description',
  },
]

export function pageMetadata(
  name: string | symbol | null | undefined,
  locale: Locale,
  translate: (key: string) => string,
  siteOrigin: string,
) {
  const page = seoPages.find((page) => page.name === name)
  const title =
    name === 'home'
      ? `${profileName} | ${translate('home.role')}`
      : `${translate(page?.titleKey ?? 'notFound.title')} | ${translate('site.name')}`
  const summary = translate(page?.descriptionKey ?? 'notFound.description')
  const description = name === 'home' ? `${backendStack}. ${summary}` : summary
  const tags: {
    element: 'meta' | 'link'
    attributes: Record<string, string>
  }[] = [
    {
      element: 'meta',
      attributes: { name: 'description', content: description },
    },
  ]

  if (!page) {
    tags.push({
      element: 'meta',
      attributes: { name: 'robots', content: 'noindex' },
    })
    return { title, tags }
  }

  tags.push(
    {
      element: 'meta',
      attributes: { property: 'og:type', content: 'website' },
    },
    { element: 'meta', attributes: { property: 'og:title', content: title } },
    {
      element: 'meta',
      attributes: { property: 'og:description', content: description },
    },
    {
      element: 'meta',
      attributes: {
        property: 'og:locale',
        content: languages[locale].openGraph,
      },
    },
  )

  if (siteOrigin) {
    const canonical = new URL(localizedPath(page.path, locale), siteOrigin).href
    tags.push(
      { element: 'link', attributes: { rel: 'canonical', href: canonical } },
      {
        element: 'meta',
        attributes: { property: 'og:url', content: canonical },
      },
    )

    for (const language of [...locales, 'x-default'] as const) {
      const path = localizedPath(
        page.path,
        language === 'x-default' ? defaultLocale : language,
      )
      tags.push({
        element: 'link',
        attributes: {
          rel: 'alternate',
          hreflang: language,
          href: new URL(path, siteOrigin).href,
        },
      })
    }
  }

  return { title, tags }
}
