import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 812 } })

test('opens the contact page and downloads the résumé as a PDF', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const homeResume = page
    .getByRole('main')
    .getByRole('link', { name: 'Download résumé (English PDF)' })
  const homeResumePath = await homeResume.getAttribute('href')
  await page
    .getByRole('navigation', { name: 'Primary' })
    .getByRole('link', { name: 'Contact' })
    .click()
  await expect(page).toHaveURL('/contact')
  await expect(page).toHaveTitle('Contact | Portfolio')
  await expect(
    page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Contact' }),
  ).toHaveAttribute('aria-current', 'page')

  const main = page.getByRole('main')
  await expect(main).toBeFocused()
  await expect(
    main.getByRole('link', { name: 'Message me on LinkedIn' }),
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ambrosius-david-haryono',
  )
  await expect(
    main.getByRole('link', { name: 'View my GitHub profile' }),
  ).toHaveAttribute('href', 'https://github.com/ambrosiusdh')

  const resume = main.getByRole('link', {
    name: 'Download résumé (English PDF)',
  })
  const assetPath = await resume.getAttribute('href')
  expect(assetPath).toBe(homeResumePath)
  expect(assetPath).toMatch(/\.pdf$/)
  const response = await request.get(assetPath ?? '')
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toMatch(/^application\/pdf\b/)
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')

  await resume.focus()
  const downloadPromise = page.waitForEvent('download')
  await page.keyboard.press('Enter')
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe(
    'Ambrosius_David_Haryono_Resume.pdf',
  )
  expect(await download.failure()).toBeNull()
})

test('keeps the résumé section and download when switching contact languages', async ({
  page,
}) => {
  await page.goto('/ja/contact#resume')
  await expect(page).toHaveTitle('お問い合わせ | ポートフォリオ')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
  await expect(page.locator('html')).toHaveJSProperty('scrollWidth', 320)
  await expect(
    page.getByRole('heading', { name: '英文履歴書' }),
  ).toBeInViewport()

  const japaneseDownload = page.getByRole('main').getByRole('link', {
    name: '英文履歴書をダウンロード（PDF）',
  })
  await expect(japaneseDownload).toHaveAttribute('hreflang', 'en')
  const assetPath = await japaneseDownload.getAttribute('href')

  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL('/contact#resume')
  await expect(
    page
      .getByRole('main')
      .getByRole('link', { name: 'Download résumé (English PDF)' }),
  ).toHaveAttribute('href', assetPath ?? '')
})
