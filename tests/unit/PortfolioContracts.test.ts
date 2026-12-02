import { expect, test } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { professionalProfiles } from '../../src/data/contact'
import { experience, skillGroups } from '../../src/data/portfolio'
import { projectRouteName, projects } from '../../src/data/projects'
import { i18n, loadLocale } from '../../src/i18n'
import { locales } from '../../src/i18n/locales'
import { router } from '../../src/router'

test.each(locales)(
  'has complete %s messages for the portfolio data',
  async (locale) => {
    await loadLocale(locale)

    const projectFields = [
      'title',
      'category',
      'summary',
      'problem',
      'contribution',
      'decisions',
      'outcome',
    ]
    const keys = [
      ...professionalProfiles.map(({ id }) => `contact.profiles.${id}`),
      ...skillGroups.map(({ id }) => `home.skills.groups.${id}`),
      ...experience.flatMap(({ roles }) =>
        roles.flatMap(({ id, highlights }) => [
          `home.experience.roles.${id}.title`,
          ...highlights.map(
            (highlight) =>
              `home.experience.roles.${id}.highlights.${highlight}`,
          ),
        ]),
      ),
      ...projects.flatMap(({ slug, repositories }) => [
        ...projectFields.map((field) => `projects.items.${slug}.${field}`),
        ...repositories.map(({ label }) => `projects.repositories.${label}`),
      ]),
    ]

    expect(keys.filter((key) => !i18n.global.te(key, locale))).toEqual([])
    expect(
      keys.filter((key) => !i18n.global.t(key, {}, { locale }).trim()),
    ).toEqual([])
  },
)

test.each([
  { path: '/projects', locale: '' },
  { path: '/ja/projects', locale: 'ja' },
  { path: '/id/projects', locale: 'id' },
])(
  'keeps the locale when resolving project links from $path',
  async ({ path, locale }) => {
    const memoryRouter = createRouter({
      history: createMemoryHistory(),
      routes: router.options.routes,
    })
    await memoryRouter.push(path)
    const from = memoryRouter.currentRoute.value
    const prefix = locale ? `/${locale}` : ''

    for (const { slug } of projects) {
      const name = projectRouteName(slug)
      const detail = memoryRouter.resolve({ name }, from)
      expect(detail.path).toBe(`${prefix}/projects/${slug}`)
      expect(detail.meta.titleKey).toBe(`projects.items.${slug}.title`)
      await memoryRouter.push(detail.path)
      expect(memoryRouter.currentRoute.value.name).toBe(name)
      expect(memoryRouter.resolve({ name: 'projects' }).path).toBe(path)
    }
  },
)

test.each(['ja', 'id'])(
  'keeps the %s locale on an unknown project URL',
  (locale) => {
    expect(router.resolve(`/${locale}/projects/missing-project`)).toMatchObject(
      {
        name: 'not-found',
        params: { locale },
        meta: { titleKey: 'notFound.title' },
      },
    )
  },
)
