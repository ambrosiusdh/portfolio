import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
} from 'vue-router'
import { projectRouteName, projects } from '../data/projects'
import { i18n, loadLocale } from '../i18n'
import { localeFromRouteParam, localePrefix, locales } from '../i18n/locales'
import PortfolioPage from '../pages/PortfolioPage.vue'
import { pageMetadata } from '../seo'

const localizedPrefixes = locales.map(localePrefix).filter(Boolean).join('|')

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: `/:locale(${localizedPrefixes})?`,
      children: [
        { path: '', name: 'home', component: PortfolioPage },
        {
          path: 'projects',
          meta: { section: 'projects' },
          children: [
            {
              path: '',
              name: 'projects',
              component: () => import('../pages/ProjectsPage.vue'),
              meta: { titleKey: 'projects.title' },
            },
            ...projects.map((project) => ({
              path: project.slug,
              name: projectRouteName(project.slug),
              component: () => import('../pages/ProjectDetailPage.vue'),
              props: { project },
              meta: { titleKey: `projects.items.${project.slug}.title` },
            })),
          ],
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('../pages/ContactPage.vue'),
          meta: { titleKey: 'contact.title' },
        },
        {
          path: 'design-system',
          name: 'design-system',
          component: () => import('../pages/DesignSystemPage.vue'),
          meta: { titleKey: 'designSystem.title' },
        },
        {
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: () => import('../pages/NotFoundPage.vue'),
          meta: { titleKey: 'notFound.title' },
        },
      ],
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    const target = document.getElementById(to.hash.slice(1))
    if (!target || target.id === 'site-header') return { top: 0, left: 0 }

    const headerHeight =
      document.getElementById('site-header')?.offsetHeight ?? 0
    const targetMargin =
      Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    return {
      el: target,
      top: headerHeight + targetMargin,
    }
  },
})

function updateDocument({
  name,
  params,
}: Pick<RouteLocationNormalized, 'name' | 'params'>) {
  const { locale, t } = i18n.global
  locale.value = localeFromRouteParam(params.locale)

  document.documentElement.lang = locale.value
  const { title, tags } = pageMetadata(
    name,
    locale.value,
    t,
    import.meta.env.VITE_SITE_URL,
  )
  document.title = title
  document.head
    .querySelectorAll('[data-page-metadata]')
    .forEach((tag) => tag.remove())

  for (const { element, attributes } of tags) {
    const tag = document.createElement(element)
    tag.setAttribute('data-page-metadata', '')
    for (const [key, value] of Object.entries(attributes))
      tag.setAttribute(key, value)
    document.head.append(tag)
  }
}

export async function prepareInitialDocument() {
  const { name, params } = router.resolve(router.options.history.location)
  await loadLocale(localeFromRouteParam(params.locale))
  updateDocument({ name: name ?? undefined, params })
}

router.beforeEach(async ({ params }) => {
  await loadLocale(localeFromRouteParam(params.locale))
})

router.afterEach((to, _from, failure) => {
  if (!failure) updateDocument(to)
})
