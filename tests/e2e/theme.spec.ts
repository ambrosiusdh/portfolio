import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('follows the system theme until a keyboard choice overrides it', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  const root = page.locator('html')
  const themeSwitch = page.getByRole('switch', { name: 'Dark mode' })
  await expect(themeSwitch).not.toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'light')

  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(themeSwitch).toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'dark')

  await themeSwitch.focus()
  await themeSwitch.press('Space')
  await expect(themeSwitch).not.toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'light')

  await page.reload()
  await expect(themeSwitch).not.toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'light')

  await themeSwitch.click()
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/ja/design-system')
  await expect(page.getByRole('switch', { name: 'ダークモード' })).toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'dark')
})

test('passes accessibility checks with the system set to dark', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.setViewportSize({ width: 320, height: 812 })
  await page.goto('/design-system')
  await expect(page.getByRole('switch', { name: 'Dark mode' })).toBeChecked()

  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map(({ id }) => id)).toEqual([])
})
