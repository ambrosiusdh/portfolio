import vue from '@vitejs/plugin-vue'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import { seoBuild } from './scripts/seo-build.ts'

export default defineConfig(({ mode }) => {
  const configuredUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl =
    configuredUrl || (productionHost ? `https://${productionHost}` : '')
  const siteOrigin = siteUrl ? new URL(siteUrl).origin : ''
  if (siteOrigin && !/^https?:\/\//.test(siteOrigin)) {
    throw new Error('VITE_SITE_URL must be an HTTP or HTTPS URL.')
  }

  return {
    plugins: [vue(), seoBuild(siteOrigin)],
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(siteOrigin),
      __VUE_I18N_FULL_INSTALL__: false,
      __VUE_I18N_LEGACY_API__: false,
    },
    test: {
      include: ['tests/unit/**/*.test.ts'],
      environment: 'jsdom',
    },
  }
})
