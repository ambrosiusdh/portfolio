<script setup lang="ts">
import { computed } from 'vue'
import { Translation, useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import BaseCard from '../components/common/BaseCard.vue'
import BaseTag from '../components/common/BaseTag.vue'
import ResumeDownload from '../components/portfolio/ResumeDownload.vue'
import {
  backendStack,
  experience,
  profileName,
  skillGroups,
} from '../data/portfolio'
import { bloomProject, projectRouteName } from '../data/projects'

const { t, locale } = useI18n()
const bloomRoute = { name: projectRouteName(bloomProject.slug) }
const featuredRoles = ['banking', 'authentication'] as const

const monthFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }),
)

function formatMonth(month: string) {
  return monthFormatter.value.format(new Date(`${month}-01T00:00:00Z`))
}
</script>

<template>
  <div class="portfolio-home">
    <section class="introduction" aria-labelledby="profile-role">
      <div class="intro-copy">
        <p class="profile-name" lang="id">{{ profileName }}</p>
        <h1 id="profile-role">{{ t('home.role') }}</h1>
        <p class="profile-stack" lang="en">{{ backendStack }}</p>
        <p class="profile-description">{{ t('home.description') }}</p>
        <p class="profile-location">
          {{ t('home.location') }} · {{ t('home.relocation') }}
        </p>
        <div class="home-links">
          <RouterLink class="action-link action-link--primary" :to="bloomRoute">
            {{ t('projects.items.bloom-app.title') }}
          </RouterLink>
          <ResumeDownload class="action-link">
            {{ t('home.resumeLink') }}
          </ResumeDownload>
        </div>
      </div>

      <aside class="outcome-card" aria-labelledby="premium-outcome">
        <h2 id="premium-outcome">
          <a href="#experience-banking">{{ t('home.outcome.title') }}</a>
        </h2>
        <div class="outcome-claim">
          <p class="outcome-value">
            <span class="outcome-qualifier">{{
              t('home.outcome.qualifier')
            }}</span>
            {{ t('home.outcome.value') }}
          </p>
          <p>{{ t('home.outcome.description') }}</p>
        </div>
      </aside>
    </section>

    <section class="selected-work" aria-labelledby="selected-work">
      <h2 id="selected-work">{{ t('home.proof.title') }}</h2>
      <ul class="proof-grid" role="list">
        <li v-for="role in featuredRoles" :key="role">
          <h3>
            <a :href="`#experience-${role}`">{{
              t(`home.proof.${role}.title`)
            }}</a>
          </h3>
          <p>{{ t(`home.proof.${role}.description`) }}</p>
        </li>
      </ul>
    </section>

    <nav class="section-links" :aria-label="t('home.sectionNavigation')">
      <a href="#experience">{{ t('home.experience.title') }}</a>
      <a href="#bloom">{{ t('home.projectSection') }}</a>
      <a href="#skills">{{ t('home.skills.title') }}</a>
    </nav>

    <section class="home-section" aria-labelledby="experience">
      <h2 id="experience" tabindex="-1">{{ t('home.experience.title') }}</h2>
      <ol class="experience-list" role="list">
        <li v-for="group in experience" :key="group.employer" class="employer">
          <h3>{{ group.employer }}</h3>
          <ol class="experience-list roles" role="list">
            <li v-for="position in group.roles" :key="position.id" class="role">
              <h4 :id="`experience-${position.id}`" tabindex="-1">
                <Translation
                  v-if="position.id === 'warehouse'"
                  keypath="home.experience.roles.warehouse.title"
                  scope="global"
                >
                  <template #squad>
                    <span class="warehouse-squad">{{
                      t('home.experience.roles.warehouse.squad')
                    }}</span>
                  </template>
                </Translation>
                <template v-else>{{
                  t(`home.experience.roles.${position.id}.title`)
                }}</template>
              </h4>
              <p class="experience-period">
                <time :datetime="position.startMonth">{{
                  formatMonth(position.startMonth)
                }}</time>
                {{ t('home.experience.periodSeparator') }}
                <time v-if="position.endMonth" :datetime="position.endMonth">{{
                  formatMonth(position.endMonth)
                }}</time>
                <span v-else>{{ t('home.experience.present') }}</span>
              </p>
              <ul class="experience-highlights">
                <li v-for="highlight in position.highlights" :key="highlight">
                  <Translation
                    v-if="highlight === 'reactivePerformance'"
                    keypath="home.experience.roles.banking.highlights.reactivePerformance"
                    scope="global"
                  >
                    <template #comparison>
                      <strong>{{
                        t(
                          'home.experience.roles.banking.responseTimeComparison',
                        )
                      }}</strong>
                    </template>
                  </Translation>
                  <template v-else>{{
                    t(
                      `home.experience.roles.${position.id}.highlights.${highlight}`,
                    )
                  }}</template>
                </li>
              </ul>
              <p class="role-stack" lang="en">
                {{ position.stack.join(' · ') }}
              </p>
            </li>
          </ol>
        </li>
      </ol>
      <p class="spoken-languages">{{ t('home.spokenLanguages') }}</p>
    </section>

    <section class="home-section" aria-labelledby="bloom">
      <h2 id="bloom" tabindex="-1">{{ t('home.projectSection') }}</h2>
      <BaseCard class="featured-project">
        <h3>
          <RouterLink :to="bloomRoute">{{
            t('projects.items.bloom-app.title')
          }}</RouterLink>
        </h3>
        <p>{{ t('projects.items.bloom-app.summary') }}</p>
        <p>{{ t('projects.items.bloom-app.backendSummary') }}</p>
        <a :href="bloomProject.repositories[0].url">{{
          t('projects.repositories.backend')
        }}</a>
      </BaseCard>
    </section>

    <section class="home-section" aria-labelledby="skills">
      <h2 id="skills" tabindex="-1">{{ t('home.skills.title') }}</h2>
      <div class="skill-grid">
        <BaseCard v-for="group in skillGroups" :key="group.id">
          <h3>{{ t(`home.skills.groups.${group.id}`) }}</h3>
          <ul class="skill-tags" role="list">
            <li v-for="skill in group.skills" :key="skill">
              <BaseTag lang="en">{{ skill }}</BaseTag>
            </li>
          </ul>
        </BaseCard>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.portfolio-home {
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
}

.introduction {
  display: grid;
  align-items: center;
  gap: var(--space-6);
}

h1,
h2,
h3,
h4,
p {
  margin: 0;
}

.intro-copy {
  min-inline-size: 0;
}

.profile-name,
.profile-stack,
h2,
.employer > h3 {
  color: var(--color-accent);
}

.profile-name,
.profile-stack {
  font-weight: 650;
}

h1 {
  margin-block: var(--space-2) var(--space-3);
  font-size: clamp(2.375rem, 1.85rem + 3vw, 4.6rem);
  line-height: var(--line-tight);
  letter-spacing: -0.05em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

h1:lang(ja) {
  line-height: 1.18;
  letter-spacing: -0.035em;
}

.profile-description {
  max-inline-size: 52ch;
  margin-block-start: var(--space-4);
  font-size: var(--text-lead);
}

.profile-location,
.role-stack,
.spoken-languages,
.experience-period {
  color: var(--color-muted);
  font-size: var(--text-small);
}

.profile-location {
  margin-block-start: var(--space-3);
}

.home-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-block-start: var(--space-5);
}

.outcome-card {
  padding: clamp(1.25rem, 4vw, 2.5rem);
  border: 1px solid var(--color-divider);
  border-block-start: 3px solid var(--color-accent);
  border-radius: var(--radius-card);
  background: var(--color-tint);
}

.outcome-card h2 {
  font-size: var(--text-small);
  font-weight: 700;
}

.outcome-card h2 a {
  display: inline-flex;
  min-block-size: 1.5rem;
  align-items: center;
}

.outcome-claim {
  display: grid;
  gap: var(--space-2);
  margin-block-start: var(--space-2);
}

.outcome-value {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-2);
  color: var(--color-accent);
  font-size: clamp(3rem, 9vw, 5.25rem);
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.055em;
}

.outcome-qualifier {
  font-size: var(--text-small);
  line-height: var(--line-body);
  letter-spacing: normal;
}

.featured-project > a,
.section-links a {
  display: inline-flex;
  min-block-size: var(--size-control);
  align-items: center;
}

.selected-work,
.home-section {
  padding-block-start: var(--space-5);
  border-block-start: 1px solid var(--color-divider);
}

.selected-work > h2,
.home-section > h2 {
  margin-block-end: var(--space-5);
  font-size: var(--text-heading);
  line-height: 1.2;
  letter-spacing: -0.035em;
}

h2,
h4 {
  scroll-margin-block-start: var(--space-4);
}

h3,
h4 {
  font-size: var(--text-lead);
  line-height: 1.4;
}

.proof-grid,
.experience-list,
.skill-tags {
  margin: 0;
  padding: 0;
  list-style: none;
}

.proof-grid,
.skill-grid {
  display: grid;
  gap: var(--space-3);
}

.proof-grid li {
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-divider);
  border-inline-start: 3px solid var(--color-accent);
  border-radius: var(--radius-card);
  background: var(--color-surface);
}

.proof-grid a {
  display: inline-flex;
  min-block-size: var(--size-control);
  align-items: center;
}

.proof-grid p,
.featured-project p {
  max-inline-size: 64ch;
  margin-block-start: var(--space-2);
}

.section-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-5);
  margin-block: calc(-1 * var(--space-4));
  font-size: var(--text-small);
}

.employer + .employer {
  margin-block-start: var(--space-6);
  padding-block-start: var(--space-5);
  border-block-start: 1px solid var(--color-divider);
}

.roles {
  display: grid;
  gap: var(--space-5);
  margin-block-start: var(--space-3);
}

.role {
  display: grid;
  column-gap: var(--space-5);
}

.experience-period {
  margin-block-start: var(--space-1);
  font-variant-numeric: tabular-nums;
}

.experience-highlights {
  display: grid;
  max-inline-size: 72ch;
  gap: var(--space-2);
  margin-block: var(--space-3) var(--space-2);
  padding-inline-start: 1.25em;
}

.spoken-languages {
  margin-block-start: var(--space-5);
}

.featured-project {
  padding: var(--space-5);
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-block-start: var(--space-3);
}

@media (width < 56rem) {
  .introduction {
    gap: var(--space-3);
  }

  h1 {
    margin-block-end: var(--space-2);
    font-size: clamp(2rem, 1.5rem + 2vw, 3.5rem);
  }

  .profile-description,
  .profile-location,
  .home-links {
    margin-block-start: var(--space-2);
  }

  .profile-description {
    font-size: 1rem;
    line-height: 1.5;
  }

  .home-links {
    gap: var(--space-2);
  }

  .home-links .action-link {
    padding-inline: var(--space-2);
    font-size: var(--text-small);
  }

  .outcome-card {
    padding: var(--space-3);
  }

  .outcome-claim {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    column-gap: var(--space-3);
  }

  .outcome-value {
    flex-direction: column;
    font-size: 2.5rem;
  }

  .selected-work {
    margin-block-start: calc(-1 * var(--space-3));
    padding-block-start: var(--space-3);
  }

  .selected-work > h2 {
    margin-block-end: var(--space-3);
  }

  .proof-grid li {
    padding: var(--space-3);
  }

  .proof-grid a {
    min-block-size: 1.5rem;
  }
}

@media (width < 42rem) {
  .warehouse-squad:lang(ja) {
    display: block;
  }
}

@media (min-width: 42rem) {
  .proof-grid,
  .skill-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .role {
    grid-template-columns: minmax(9.5rem, 1fr) minmax(0, 4fr);
  }

  .role > :is(h4, ul, .role-stack) {
    grid-column: 2;
  }

  .experience-period {
    grid-column: 1;
    grid-row: 1;
  }
}

@media (min-width: 56rem) {
  .introduction {
    grid-template-columns: minmax(0, 1fr) minmax(16rem, 23rem);
    gap: var(--space-7);
  }
}
</style>
