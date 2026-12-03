<script setup lang="ts">
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import ThemeSwitch from '../components/common/ThemeSwitch.vue'
import ResumeDownload from '../components/portfolio/ResumeDownload.vue'
import { professionalProfiles } from '../data/contact'
import { languages, localePrefix, locales } from '../i18n/locales'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const siteHeader = useTemplateRef<HTMLElement>('siteHeader')
const mainContent = useTemplateRef<HTMLElement>('mainContent')
let headerObserver: ResizeObserver | undefined
const fragment = ref(window.location.hash)
const languageLinks = computed(() =>
  locales.map((language) => {
    const prefix = localePrefix(language)
    const to =
      !route.name || route.name === 'not-found'
        ? { name: 'home', params: { locale: prefix } }
        : `${router.resolve({ name: route.name, params: { ...route.params, locale: prefix }, query: route.query }).fullPath}${fragment.value}`
    return { language, ...languages[language], to }
  }),
)

function updateFragment() {
  fragment.value = window.location.hash
}

function focusHeader() {
  requestAnimationFrame(() => siteHeader.value?.focus({ preventScroll: true }))
}

// Native section links and router navigation update the fragment independently.
onMounted(() => {
  window.addEventListener('hashchange', updateFragment)

  const header = siteHeader.value
  if (!header) return

  const updateScrollPadding = () => {
    document.documentElement.style.scrollPaddingBlockStart = `${header.offsetHeight}px`
  }
  updateScrollPadding()
  if (typeof ResizeObserver !== 'undefined') {
    headerObserver = new ResizeObserver(updateScrollPadding)
    headerObserver.observe(header)
  }
})
onUnmounted(() => {
  window.removeEventListener('hashchange', updateFragment)
  headerObserver?.disconnect()
  document.documentElement.style.removeProperty('scroll-padding-block-start')
})
watch(() => route.fullPath, updateFragment)

watch(
  () => (route.matched.length ? route.path : undefined),
  (_path, previousPath) => {
    if (previousPath !== undefined) {
      const anchor = document.getElementById(route.hash.slice(1))
      const target = anchor?.hasAttribute('tabindex')
        ? anchor
        : mainContent.value
      target?.focus({ preventScroll: true })
    }
  },
  { flush: 'post' },
)
</script>

<template>
  <div class="site-layout">
    <a class="skip-link" href="#main-content">{{ t('site.skipToMain') }}</a>

    <header id="site-header" ref="siteHeader" tabindex="-1">
      <nav
        class="site-container site-nav"
        :aria-label="t('site.primaryNavigation')"
      >
        <RouterLink class="site-name" :to="{ name: 'home' }">
          {{ t('site.name') }}
        </RouterLink>
        <div
          class="language-links"
          role="group"
          :aria-label="t('site.languageNavigation')"
        >
          <RouterLink
            v-for="link in languageLinks"
            :key="link.language"
            class="nav-link language-link"
            :to="link.to"
            :lang="link.language"
            :hreflang="link.language"
            :aria-label="
              link.shortLabel === link.label
                ? link.label
                : `${link.shortLabel} · ${link.label}`
            "
            :aria-current="link.language === locale ? 'page' : undefined"
            translate="no"
          >
            {{ link.shortLabel }}
          </RouterLink>
        </div>
        <div class="site-nav-links">
          <RouterLink
            class="nav-link"
            :to="{ name: 'projects' }"
            :aria-current="
              route.name === 'projects'
                ? 'page'
                : route.meta.section === 'projects'
                  ? 'location'
                  : undefined
            "
          >
            {{ t('projects.title') }}
          </RouterLink>
          <RouterLink class="nav-link" :to="{ name: 'contact' }">
            {{ t('contact.title') }}
          </RouterLink>
          <ThemeSwitch />
        </div>
      </nav>
    </header>

    <main
      id="main-content"
      ref="mainContent"
      class="site-container"
      tabindex="-1"
    >
      <slot />
    </main>

    <footer>
      <div class="site-container footer-content">
        <div class="footer-links">
          <ResumeDownload class="footer-link" />
          <a
            v-for="profile in professionalProfiles"
            :key="profile.id"
            class="footer-link"
            :href="profile.url"
          >
            {{ profile.label }}
          </a>
          <RouterLink class="footer-link" :to="{ name: 'design-system' }">
            {{ t('designSystem.title') }}
          </RouterLink>
        </div>
        <a class="footer-link" href="#top" @click="focusHeader">{{
          t('site.backToTop')
        }}</a>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.site-layout {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-block-size: 100vh;
  min-block-size: 100dvh;
}

.site-container {
  inline-size: 100%;
  max-inline-size: calc(var(--width-content) + 2 * var(--space-gutter));
  margin-inline: auto;
  padding-inline: var(--space-gutter);
}

header {
  position: sticky;
  z-index: 1;
  inset-block-start: 0;
  border-block-end: 1px solid var(--color-divider);
  background: var(--color-surface);
  outline-offset: -2px;
}

.site-nav {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: start;
  gap: 0 var(--space-4);
  padding-block: var(--space-2);
}

.site-nav-links {
  display: grid;
  // Keep the language switch in place when the navigation labels change.
  grid-template-columns: repeat(2, 5.5rem) var(--size-control);
  align-items: center;
  justify-items: center;
  column-gap: var(--space-2);
  text-align: center;
}

.language-links {
  display: grid;
  grid-template-columns: repeat(3, clamp(3.25rem, 15vw, 4rem));
  justify-self: end;
  gap: var(--space-1);
  padding-inline: var(--space-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
}

@media (max-width: 51rem) {
  .site-nav {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: var(--space-3);
  }

  .site-nav-links {
    display: flex;
    flex-wrap: wrap;
    grid-column: 1 / -1;
    justify-content: space-between;
  }
}

.site-nav a,
.footer-link {
  display: inline-flex;
  min-block-size: var(--size-control);
  align-items: center;
}

.site-nav a {
  color: var(--color-text);
  text-decoration: none;
}

.site-nav a[aria-current],
.site-nav a:hover {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 0.35em;
}

.site-nav .language-link {
  justify-content: center;
  border-radius: var(--radius-pill);
  color: var(--color-accent);
  font-weight: 650;
  text-decoration: none;
}

.site-nav .language-link:hover {
  background: var(--color-tint);
  text-decoration: none;
}

.site-nav .language-link[aria-current] {
  background: var(--color-accent);
  color: var(--color-on-accent);
  text-decoration: none;
}

.site-name {
  font-size: var(--text-lead);
  font-weight: 700;
}

.nav-link,
.footer-link {
  font-size: var(--text-small);
}

main {
  min-inline-size: 0;
  padding-block: clamp(2rem, 6vw, 5rem) var(--space-8);
  outline-offset: -2px;
}

main:has(.portfolio-home) {
  padding-block-start: clamp(var(--space-6), 5vw, var(--space-8));
}

footer {
  border-block-start: 1px solid var(--color-divider);
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 var(--space-4);
  padding-block: var(--space-2);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-4);
}

.footer-link {
  color: var(--color-muted);
}

.footer-link:hover {
  color: var(--color-accent);
}

@media (width < 42rem) {
  main:has(.portfolio-home) {
    padding-block-start: var(--space-4);
  }
}

.skip-link {
  position: fixed;
  z-index: 2;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-gutter);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-card);
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.skip-link:not(:focus) {
  clip-path: inset(50%);
}
</style>
