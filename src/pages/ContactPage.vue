<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseCard from '../components/common/BaseCard.vue'
import ResumeDownload from '../components/portfolio/ResumeDownload.vue'
import { professionalProfiles } from '../data/contact'

const { t } = useI18n()
</script>

<template>
  <div>
    <header class="page-intro">
      <h1>{{ t('contact.title') }}</h1>
      <p>{{ t('contact.description') }}</p>
    </header>

    <div class="contact-grid">
      <BaseCard class="contact-card">
        <h2>{{ t('contact.profilesTitle') }}</h2>
        <ul class="profile-links" role="list">
          <li v-for="profile in professionalProfiles" :key="profile.id">
            <a :href="profile.url">{{ t(`contact.profiles.${profile.id}`) }}</a>
          </li>
        </ul>
      </BaseCard>

      <BaseCard class="contact-card">
        <h2 id="resume" tabindex="-1">{{ t('contact.resumeTitle') }}</h2>
        <p>{{ t('contact.resumeDescription') }}</p>
        <ResumeDownload class="action-link" />
      </BaseCard>
    </div>
  </div>
</template>

<style scoped lang="scss">
.contact-grid {
  display: grid;
  gap: var(--space-4);
  margin-block-start: var(--space-6);
}

.contact-card {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--space-3);
  padding: clamp(1.5rem, 4vw, 2.5rem);
}

.contact-card h2 {
  margin: 0;
  scroll-margin-block-start: var(--space-4);
  font-size: var(--text-heading);
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.contact-card p {
  max-inline-size: 44ch;
  margin: 0;
  color: var(--color-muted);
}

.profile-links {
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-links a {
  display: inline-flex;
  min-block-size: var(--size-control);
  align-items: center;
  font-weight: 600;
}

@media (min-width: 42rem) {
  .contact-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
