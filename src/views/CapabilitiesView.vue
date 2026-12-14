<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import EditorialRule from '@/components/EditorialRule.vue'
import PageMasthead from '@/components/PageMasthead.vue'
import { buildCanonicalUrl, usePageSeo } from '@/composables/usePageSeo'
import { ENGAGEMENT_MODELS, SERVICES } from '@/data/capabilities'
import { SITE_CONFIG } from '@/data/site'
import type { EngagementOptionValue } from '@/lib/contactForm'

const siteUrl = import.meta.env.VITE_SITE_URL || 'https://speedwagonlabs.com'

usePageSeo({
  path: SITE_CONFIG.routeMeta.services.path,
  title: SITE_CONFIG.routeMeta.services.title,
  description: SITE_CONFIG.routeMeta.services.description,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: buildCanonicalUrl('/', siteUrl),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: buildCanonicalUrl('/services', siteUrl),
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Speedwagon Labs Software Services',
      numberOfItems: SERVICES.length,
      itemListElement: SERVICES.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.title,
        description: item.summary,
      })),
    },
  ],
})

const activeServiceId = ref<string>(SERVICES[0]?.id ?? '')
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  const sections = SERVICES.map((s) => document.getElementById(s.id)).filter(
    (el): el is HTMLElement => el !== null,
  )
  if (sections.length === 0) return

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) {
        activeServiceId.value = visible[0].target.id
      }
    },
    {
      rootMargin: '-18% 0px -65% 0px',
      threshold: 0,
    },
  )

  for (const section of sections) {
    observer.observe(section)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})

function engagementQueryForModel(modelId: string): EngagementOptionValue {
  switch (modelId) {
    case 'fixed-scope':
      return 'custom-software'
    case 'dedicated-team':
      return 'dedicated-team'
    case 'technical-advisory':
      return 'advisory'
    case 'sla-maintenance':
      return 'dedicated-team'
    default:
      return 'custom-software'
  }
}
</script>

<template>
  <div class="capabilities-view">
    <div class="swiss-container">
      <PageMasthead
        folio="01 / SERVICES"
        title="Software built around what you need to achieve"
        accent-word="need to achieve"
        lead="Whether you are launching your first product, connecting the systems your business runs on, or adding experienced engineers to your team, here is how we can help you get there."
      />
    </div>

    <!-- Main 4-col sticky index rail + 8-col structured breakdown -->
    <section class="capabilities-body" aria-label="Services breakdown">
      <div class="swiss-container">
        <div class="capabilities-layout">
          <aside class="index-rail">
            <div class="index-rail__sticky">
              <div class="index-rail__header">
                <span class="folio-label">SERVICES · 01–05</span>
              </div>

              <nav aria-label="Services index" class="index-rail__nav">
                <ol class="index-rail__list">
                  <li v-for="item in SERVICES" :key="item.id" class="index-rail__item">
                    <a
                      :href="`#${item.id}`"
                      class="index-rail__link"
                      :class="{ 'index-rail__link--active': activeServiceId === item.id }"
                      @click="activeServiceId = item.id"
                    >
                      <span class="index-rail__num">{{ item.index }}</span>
                      <span class="index-rail__name">{{ item.shortTitle }}</span>
                    </a>
                  </li>
                </ol>
              </nav>

              <div class="index-rail__cta">
                <p class="index-rail__cta-note">
                  Not sure which setup fits your project? Send a quick note and we will map it out.
                </p>
                <RouterLink to="/contact" class="rail-btn">
                  <span>Start a conversation</span>
                  <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>
          </aside>

          <ol class="capabilities-detail-list">
            <li v-for="item in SERVICES" :key="item.id" class="capability-entry-item">
              <article :id="item.id" class="capability-article">
                <div class="capability-article__folio">
                  <span class="capability-article__object">{{ item.index }}</span>
                </div>

                <h2 class="capability-article__title">{{ item.title }}</h2>
                <p class="capability-article__summary">{{ item.summary }}</p>

                <div class="capability-article__deliverables">
                  <h3 class="capability-article__subhead">What you get</h3>
                  <ul class="deliverables-list">
                    <li
                      v-for="deliverable in item.deliverables"
                      :key="deliverable"
                      class="deliverables-list__item"
                    >
                      {{ deliverable }}
                    </li>
                  </ul>
                </div>
              </article>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- Engagement Models Band -->
    <section class="swiss-section engagement-section" aria-labelledby="engagement-heading">
      <div class="swiss-container">
        <EditorialRule index="ENGAGEMENT" label="Ways we work together" weight="strong" />

        <div class="engagement-header">
          <h2 id="engagement-heading" class="engagement-title">
            Four clear ways to work with us.
          </h2>
          <p class="engagement-lead">
            Pick the structure that fits where your product is today: a full v1 build, steady
            monthly engineering, or a focused technical review.
          </p>
        </div>

        <ol class="models-grid">
          <li v-for="model in ENGAGEMENT_MODELS" :key="model.id" class="model-card">
            <div class="model-card__top">
              <span class="model-card__index">{{ model.index }}</span>
              <span class="model-card__cadence">{{ model.cadence }}</span>
            </div>

            <h3 class="model-card__title">{{ model.title }}</h3>
            <p class="model-card__summary">{{ model.summary }}</p>

            <div class="model-card__best-for">
              <span class="model-card__label">Best suited for</span>
              <p class="model-card__best-text">{{ model.bestFor }}</p>
            </div>

            <ul class="model-card__includes">
              <li v-for="point in model.includes" :key="point" class="model-card__include">
                {{ point }}
              </li>
            </ul>

            <div class="model-card__footer">
              <RouterLink
                :to="`/contact?engagement=${engagementQueryForModel(model.id)}`"
                class="model-card__link"
              >
                <span>Inquire about {{ model.title.toLowerCase() }}</span>
                <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
              </RouterLink>
            </div>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>

<style scoped>
.capabilities-body {
  padding-top: clamp(1rem, 2.5vw, 2rem);
  padding-bottom: var(--section-space);
}

.capabilities-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;
  align-items: stretch;
}

@media (min-width: 64rem) {
  .capabilities-layout {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: 3rem;
  }
}

/* Sticky Index Rail */
.index-rail {
  min-width: 0;
}

@media (min-width: 64rem) {
  .index-rail {
    position: sticky;
    top: calc(var(--header-offset) + 1.5rem);
    align-self: start;
  }
}

.index-rail__header {
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-strong);
}

.index-rail__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 40rem) and (max-width: 63.9375rem) {
  .index-rail__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 1.5rem;
  }
}

.index-rail__item {
  border-bottom: 1px solid var(--border-subtle);
}

.index-rail__link {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
  min-height: 2.75rem;
  padding: 0.625rem 0.25rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition:
    color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard);
}

.index-rail__link:hover,
.index-rail__link--active {
  color: var(--text-primary);
  background-color: var(--bg-surface-subtle);
}

.index-rail__link--active {
  font-weight: 600;
  box-shadow: inset 2px 0 0 var(--accent-primary);
  padding-left: 0.75rem;
}

.index-rail__num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.index-rail__name {
  min-width: 0;
}

.index-rail__cta {
  margin-top: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

.index-rail__cta-note {
  margin: 0 0 1rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.rail-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.5rem 1rem;
  background-color: var(--accent-primary);
  color: var(--accent-primary-fg);
  border: 1px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  font-size: 0.875rem;
  font-weight: 500;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.rail-btn:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

/* Capabilities Detail Breakdown */
.capabilities-detail-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.capability-entry-item {
  border-top: 1px solid var(--border-subtle);
}

.capability-entry-item:first-child {
  border-top: none;
}

.capability-entry-item:last-child {
  border-bottom: 1px solid var(--border-subtle);
}

.capability-article {
  padding-block: clamp(1.75rem, 3.5vw, 2.5rem);
}

.capability-article__folio {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-bottom: 0.875rem;
}

.capability-article__object {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.capability-article__title {
  margin: 0;
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  font-weight: 600;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.capability-article__summary {
  margin: 0.875rem 0 0;
  max-width: 44rem;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.capability-article__deliverables {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-subtle);
}

.capability-article__subhead {
  margin: 0 0 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.deliverables-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.625rem 1.75rem;
}

@media (min-width: 48rem) {
  .deliverables-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.deliverables-list__item {
  position: relative;
  padding-left: 1rem;
  font-size: 0.925rem;
  line-height: 1.5;
  color: var(--text-primary);
}

.deliverables-list__item::before {
  content: '+';
  position: absolute;
  left: 0;
  font-family: var(--font-mono);
  color: var(--accent-primary);
}

/* Engagement Models Band */
.engagement-section {
  background-color: var(--bg-surface-subtle);
}

.engagement-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem 2.5rem;
  margin-top: 2rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
  align-items: start;
}

@media (min-width: 64rem) {
  .engagement-header {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
}

.engagement-title {
  margin: 0;
  font-size: var(--text-section-title);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.engagement-lead {
  margin: 0;
  max-width: 40rem;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.models-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-strong);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .models-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.model-card {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: clamp(1.5rem, 3vw, 2rem);
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  min-width: 0;
}

.model-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid var(--border-subtle);
}

.model-card__index {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.model-card__cadence {
  font-family: var(--font-mono);
  font-size: 0.725rem;
  letter-spacing: 0.04em;
  color: var(--text-muted);
}

.model-card__title {
  margin: 0;
  font-size: 1.3125rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text-primary);
}

.model-card__summary {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.58;
  color: var(--text-secondary);
}

.model-card__best-for {
  padding: 0.75rem 0.875rem;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
}

.model-card__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.model-card__best-text {
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-primary);
}

.model-card__includes {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.model-card__include {
  position: relative;
  padding-left: 0.875rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.model-card__include::before {
  content: '+';
  position: absolute;
  left: 0;
  font-family: var(--font-mono);
  color: var(--accent-primary);
}

.model-card__footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
}

.model-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--accent-primary);
  transition: color var(--duration-fast) var(--ease-standard);
}

.model-card__link:hover {
  color: var(--accent-primary-hover);
}
</style>
