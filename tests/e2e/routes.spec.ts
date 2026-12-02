import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { locales, localizedPath } from '../../src/i18n/locales'

const publicPages = [
  {
    path: '/',
    en: 'Ambrosius David Haryono',
    ja: 'Ambrosius David Haryono',
    id: 'Ambrosius David Haryono',
  },
  { path: '/projects', en: 'Projects', ja: '制作実績', id: 'Proyek' },
  {
    path: '/projects/bloom-app',
    en: 'Bloom App',
    ja: 'Bloom App',
    id: 'Bloom App',
  },
  {
    path: '/projects/portfolio',
    en: 'Multilingual Portfolio',
    ja: '多言語対応ポートフォリオ',
    id: 'Portofolio Multibahasa',
  },
  { path: '/contact', en: 'Contact', ja: 'お問い合わせ', id: 'Kontak' },
  {
    path: '/design-system',
    en: 'Design system',
    ja: 'デザインシステム',
    id: 'Sistem desain',
  },
] as const

const viewports = [
  { width: 320, height: 812 },
  { width: 1440, height: 900 },
]

for (const locale of locales) {
  test(`${locale} public pages pass automated accessibility checks`, async ({
    page,
  }) => {
    await page.setViewportSize(viewports[0])

    for (const route of publicPages) {
      const path = localizedPath(route.path, locale)
      await test.step(path, async () => {
        await page.goto(path)
        await expect(
          page.getByRole('heading', { level: 1, name: route[locale] }),
        ).toBeVisible()
        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(
          violations.map(({ id, nodes }) => ({
            id,
            targets: nodes.map(({ target }) => target),
          })),
        ).toEqual([])
      })
    }
  })

  for (const viewport of viewports) {
    test(`${locale} pages render on direct visits at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport)
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))

      for (const route of publicPages) {
        const path = localizedPath(route.path, locale)
        await test.step(path, async () => {
          const response = await page.goto(path)
          expect(response?.status()).toBe(200)
          await expect(page.locator('html')).toHaveAttribute('lang', locale)
          const main = page.getByRole('main')
          await expect(main).toHaveCount(1)
          const heading = main.getByRole('heading', { level: 1 })
          await expect(heading).toBeVisible()
          await expect(heading).toHaveText(route[locale])
          await expect(page.locator('html')).toHaveJSProperty(
            'scrollWidth',
            viewport.width,
          )
          expect(errors).toEqual([])
        })
      }
    })
  }
}
