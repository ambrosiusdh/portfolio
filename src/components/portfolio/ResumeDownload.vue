<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import resumeUrl from '../../assets/ambrosius-david-haryono-resume.pdf?url&no-inline'
import { resumeFilename } from '../../data/contact'

const { t } = useI18n()
</script>

<template>
  <a :href="resumeUrl" :download="resumeFilename" hreflang="en">
    <slot>{{ t('contact.resumeDownload') }}</slot>
  </a>
</template>
