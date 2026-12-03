import { expect, test } from '@playwright/test'

test.describe('HTML metadata', () => {
  test.use({ javaScriptEnabled: false })

  test('serves localized titles and descriptions before JavaScript runs', async ({
    page,
  }) => {
    await page.goto('/ja/projects/bloom-app')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
    await expect(page).toHaveTitle('Bloom App | ポートフォリオ')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /在庫管理システム/,
    )
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      'ja_JP',
    )

    await page.goto('/id/projects/bloom-app')
    await expect(page.locator('html')).toHaveAttribute('lang', 'id')
    await expect(page).toHaveTitle('Bloom App | Portofolio')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /pengelolaan persediaan/,
    )
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      'id_ID',
    )

    await page.goto('/contact')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page).toHaveTitle('Contact | Portfolio')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Get in touch on LinkedIn to discuss my work or potential opportunities.',
    )

    await page.goto('/404')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    )
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
  })

  test('uses the configured production origin for canonicals, alternates, and a sitemap', async ({
    page,
    request,
  }) => {
    const siteUrl = process.env.VITE_SITE_URL
    test.skip(!siteUrl, 'Requires a build with VITE_SITE_URL set')
    const origin = new URL(siteUrl ?? '').origin

    await page.goto('/id/projects/bloom-app?ref=showcase#decisions')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${origin}/id/projects/bloom-app`,
    )
    await expect(
      page.locator('link[rel="alternate"][hreflang="id"]'),
    ).toHaveAttribute('href', `${origin}/id/projects/bloom-app`)
    await expect(
      page.locator('link[rel="alternate"][hreflang="ja"]'),
    ).toHaveAttribute('href', `${origin}/ja/projects/bloom-app`)
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
    ).toHaveAttribute('href', `${origin}/projects/bloom-app`)
    await expect(
      page.locator('link[rel="alternate"][hreflang="x-default"]'),
    ).toHaveAttribute('href', `${origin}/projects/bloom-app`)

    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.ok()).toBe(true)
    const xml = await sitemap.text()
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1],
    )
    expect(urls).toHaveLength(18)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls).toContain(`${origin}/ja/projects/bloom-app`)
    expect(urls).toContain(`${origin}/id/projects/bloom-app`)
    expect(urls).toContain(`${origin}/contact`)
    expect(await (await request.get('/robots.txt')).text()).toContain(
      `Sitemap: ${origin}/sitemap.xml`,
    )
  })
})

test('clears noindex and updates metadata when navigating away from an unknown route', async ({
  page,
}) => {
  await page.goto('/ja/missing-page')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
  await page.getByRole('link', { name: 'ポートフォリオに戻る' }).click()
  await expect(page).toHaveURL('/ja')
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
    'content',
    'ja_JP',
  )
})
