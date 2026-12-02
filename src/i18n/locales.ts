export const languages = {
  en: { label: 'English', shortLabel: 'EN', openGraph: 'en_US' },
  ja: { label: '日本語', shortLabel: '日本語', openGraph: 'ja_JP' },
  id: { label: 'Bahasa Indonesia', shortLabel: 'ID', openGraph: 'id_ID' },
} as const

export type Locale = keyof typeof languages
export const locales = Object.keys(languages) as Locale[]
export const defaultLocale = 'en'

export function localePrefix(locale: Locale) {
  return locale === defaultLocale ? '' : locale
}

export function localeFromRouteParam(value: unknown): Locale {
  const prefix = typeof value === 'string' ? value.toLowerCase() : ''
  return (
    locales.find((locale) => localePrefix(locale) === prefix) ?? defaultLocale
  )
}

export function localizedPath(path: string, locale: Locale) {
  const prefix = localePrefix(locale)
  if (!prefix) return path
  return `/${prefix}${path === '/' ? '' : path}`
}
