import { createI18n } from 'vue-i18n'
import { defaultLocale, type Locale } from './locales.ts'
import en from './messages/en.json' with { type: 'json' }

const localeLoaders = {
  ja: () => import('./messages/ja.json', { with: { type: 'json' } }),
  id: () => import('./messages/id.json', { with: { type: 'json' } }),
} satisfies Record<
  Exclude<Locale, typeof defaultLocale>,
  () => Promise<{ default: typeof en }>
>

const initialMessages: Partial<Record<Locale, typeof en>> = { en }

export const i18n = createI18n({
  legacy: false,
  globalInjection: false,
  locale: defaultLocale,
  fallbackLocale: defaultLocale,
  messages: initialMessages,
})

export async function loadLocale(locale: Locale) {
  if (locale === defaultLocale || i18n.global.availableLocales.includes(locale))
    return

  const { default: messages } = await localeLoaders[locale]()
  i18n.global.setLocaleMessage(locale, messages)
}
