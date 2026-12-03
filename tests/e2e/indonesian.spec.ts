import { expect, test } from '@playwright/test'
import { createServer } from 'vite'

test.describe('development language switching', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 800 } })

  test('opens both alternate languages from the English header', async ({
    page,
  }) => {
    const server = await createServer({
      server: { host: '127.0.0.1', port: 0 },
    })
    try {
      await server.listen()
      const home = server.resolvedUrls?.local[0]
      if (!home) throw new Error('Vite did not provide a local development URL')

      for (const [name, locale] of [
        ['Bahasa Indonesia', 'id'],
        ['日本語', 'ja'],
      ]) {
        await page.goto(home)
        await page.getByRole('link', { name }).tap()
        await expect(page).toHaveURL(new URL(`/${locale}`, home).href)
        await expect(page.locator('html')).toHaveAttribute('lang', locale)

        await page.reload()
        await expect(page.getByRole('link', { name: 'English' })).toBeVisible()
      }
    } finally {
      await server.close()
    }
  })
})

test('switches to Indonesian while keeping a project, query, and section focus', async ({
  page,
}) => {
  await page.goto('/ja/projects/portfolio?ref=showcase#decisions')
  const indonesian = page.getByRole('link', { name: 'Bahasa Indonesia' })
  await expect(indonesian).toHaveAttribute('hreflang', 'id')
  await indonesian.press('Enter')

  await expect(page).toHaveURL('/id/projects/portfolio?ref=showcase#decisions')
  await expect(page).toHaveTitle('Portofolio Multibahasa | Portofolio')
  await expect(page.locator('html')).toHaveAttribute('lang', 'id')
  await expect(
    page.getByRole('heading', { name: 'Keputusan teknis' }),
  ).toBeFocused()
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute(
    'href',
    '/projects/portfolio?ref=showcase#decisions',
  )
})

test('links back to the Indonesian home from an unknown page', async ({
  page,
}) => {
  await page.goto('/id/missing-page')
  await expect(
    page.getByRole('heading', { name: 'Halaman tidak ditemukan' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Kembali ke portofolio' }).click()
  await expect(page).toHaveURL('/id')
  await expect(
    page.getByRole('heading', { name: 'Pengalaman kerja' }),
  ).toBeVisible()
})

test('keeps the language choices in stable header positions', async ({
  page,
}) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    if (width === 1440) {
      // Exercise wider Japanese navigation text independently of the installed fonts.
      await page.addStyleTag({
        content:
          'html[lang="ja"] .site-nav-links .nav-link { font-size: 1.25rem }',
      })
    }
    const header = page.getByRole('banner')
    const english = header.getByRole('link', { name: /English/ })
    const japanese = header.getByRole('link', { name: '日本語' })
    const indonesian = header.getByRole('link', { name: /Bahasa Indonesia/ })
    await expect(english).toHaveAttribute('aria-current', 'page')
    const position = await indonesian.boundingBox()
    if (!position)
      throw new Error('The Indonesian language link must be visible')
    expect(position.width).toBeGreaterThan(position.height)
    if (width === 1440) {
      const projects = await header
        .getByRole('link', { name: 'Projects' })
        .boundingBox()
      if (!projects) throw new Error('The Projects link must be visible')
      const gap = projects.x - (position.x + position.width)
      expect(gap).toBeGreaterThan(0)
      expect(gap).toBeLessThan(48)
    }

    await japanese.click()
    await expect(japanese).toHaveAttribute('aria-current', 'page')
    await expect(english).not.toHaveAttribute('aria-current', 'page')
    expect(await indonesian.boundingBox()).toEqual(position)

    await indonesian.click()
    await expect(indonesian).toHaveAttribute('aria-current', 'page')
    expect(await indonesian.boundingBox()).toEqual(position)
  }
})
