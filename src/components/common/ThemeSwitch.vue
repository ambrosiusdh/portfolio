<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const root = document.documentElement
const systemTheme = window.matchMedia?.('(prefers-color-scheme: dark)')
const systemIsDark = ref(systemTheme?.matches ?? false)
const preference = ref(root.dataset.theme)
const isDark = computed(() =>
  preference.value ? preference.value === 'dark' : systemIsDark.value,
)

function updateSystemTheme(event: MediaQueryListEvent) {
  systemIsDark.value = event.matches
}

onMounted(() => systemTheme?.addEventListener('change', updateSystemTheme))
onUnmounted(() => systemTheme?.removeEventListener('change', updateSystemTheme))

function toggleTheme() {
  const theme = isDark.value ? 'light' : 'dark'
  preference.value = theme
  root.dataset.theme = theme
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    // The switch still applies the preference to the current page.
  }
}
</script>

<template>
  <button
    class="theme-switch"
    type="button"
    role="switch"
    :aria-checked="isDark"
    :aria-label="t('site.darkMode')"
    :title="t('site.darkMode')"
    @click="toggleTheme"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <template v-if="isDark">
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
        />
      </template>
      <path v-else d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z" />
    </svg>
  </button>
</template>

<style scoped lang="scss">
.theme-switch {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: var(--size-control);
  block-size: var(--size-control);
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-accent);
  cursor: pointer;
}

.theme-switch:hover {
  border-color: var(--color-accent);
  background: var(--color-tint);
}

.theme-switch svg {
  inline-size: 1.25rem;
  block-size: 1.25rem;
}
</style>
