import { expect, test } from '@playwright/test'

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
