<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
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

const route = useRoute()

function resolveIndexFromHash(hash: string): number {
  const id = hash.replace(/^#/, '')
  const found = SERVICES.findIndex((s) => s.id === id)
  return found >= 0 ? found : 0
}

const activeIndex = ref(resolveIndexFromHash(route.hash))
const activeService = computed(() => SERVICES[activeIndex.value] ?? SERVICES[0]!)

watch(
  () => route.hash,
  (newHash) => {
    if (newHash) {
      activeIndex.value = resolveIndexFromHash(newHash)
    }
  },
)

function selectService(idx: number): void {
  activeIndex.value = idx
}

function stepService(delta: number): void {
  activeIndex.value = (activeIndex.value + delta + SERVICES.length) % SERVICES.length
}

function engagementQueryForService(serviceId: string): EngagementOptionValue {
  switch (serviceId) {
    case 'saas-products':
      return 'saas-product'
    case 'apis-integrations':
      return 'api-integration'
    case 'dedicated-engineering':
      return 'dedicated-team'
    case 'technical-advisory':
      return 'advisory'
    default:
      return 'custom-software'
  }
}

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
  <div class="services-view">
    <div class="swiss-container">
      <PageMasthead
        folio="01 / SERVICES"
        title="Software built around what you need to achieve"
        accent-word="need to achieve"
        lead="Whether you are launching your first product, connecting the systems your business runs on, or adding experienced engineers to your team, here is how we can help you get there."
      />
    </div>

    <!-- Interactive Split-Rail Dossier with Curtain Wipe Transition -->
    <section class="dossier-section" aria-label="Core services">
      <div class="swiss-container">
        <div v-reveal class="dossier-shell">
          <!-- Left 4-col vertical rail -->
          <div class="dossier-rail">
            <div class="dossier-rail__top">
              <span class="folio-label">SELECT A SERVICE</span>
              <span class="dossier-rail__counter font-mono-tech">
                0{{ activeIndex + 1 }} / 0{{ SERVICES.length }}
              </span>
            </div>

            <div class="dossier-rail__list" role="tablist" aria-label="Services">
              <button
                v-for="(item, idx) in SERVICES"
                :id="`svc-tab-${item.id}`"
                :key="item.id"
                type="button"
                role="tab"
                :aria-selected="activeIndex === idx"
                :aria-controls="`svc-panel-${item.id}`"
                class="rail-item"
                :class="{ 'rail-item--active': activeIndex === idx }"
                @click="selectService(idx)"
              >
                <span class="rail-item__index">{{ item.index }}</span>
                <span class="rail-item__title">{{ item.shortTitle }}</span>
                <ArrowRight :size="15" :stroke-width="1.75" class="rail-item__arrow" aria-hidden="true" />
              </button>
            </div>

            <div class="dossier-rail__controls">
              <button
                type="button"
                class="step-btn"
                aria-label="Previous service"
                @click="stepService(-1)"
              >
                <ArrowLeft :size="15" :stroke-width="1.75" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                class="step-btn"
                aria-label="Next service"
                @click="stepService(1)"
              >
                <span>Next</span>
                <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
              </button>
            </div>
          </div>

          <!-- Right 8-col Curtain-Wipe Stage -->
          <div
            :id="`svc-panel-${activeService.id}`"
            role="tabpanel"
            :aria-labelledby="`svc-tab-${activeService.id}`"
            class="dossier-stage"
          >
            <Transition name="curtain-wipe" mode="out-in">
              <article :key="activeService.id" class="dossier-card">
                <div class="dossier-card__header">
                  <span class="dossier-card__num font-mono-tech" aria-hidden="true">
                    {{ activeService.index }}
                  </span>
                  <div class="dossier-card__heading-group">
                    <h2 class="dossier-card__title">{{ activeService.title }}</h2>
                    <p class="dossier-card__summary">{{ activeService.summary }}</p>
                  </div>
                </div>

                <div class="dossier-card__body">
                  <h3 class="folio-label dossier-card__subhead">What you get</h3>
                  <ol class="deliverables-grid">
                    <li
                      v-for="(deliverable, dIdx) in activeService.deliverables"
                      :key="deliverable"
                      class="deliverable-cell"
                    >
                      <span class="deliverable-cell__num font-mono-tech">0{{ dIdx + 1 }}</span>
                      <span class="deliverable-cell__text">{{ deliverable }}</span>
                    </li>
                  </ol>
                </div>

                <div class="dossier-card__footer">
                  <RouterLink
                    :to="`/contact?engagement=${engagementQueryForService(activeService.id)}`"
                    class="dossier-cta"
                  >
                    <span>Discuss {{ activeService.shortTitle.toLowerCase() }}</span>
                    <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
                  </RouterLink>
                </div>
              </article>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- Compact 4-Column Engagement Band -->
    <section class="engagement-section" aria-labelledby="engagement-heading">
      <div class="swiss-container">
        <EditorialRule index="ENGAGEMENT" label="Ways we work together" weight="strong" />

        <div v-reveal class="engagement-header">
          <h2 id="engagement-heading" class="engagement-title">
            Four clear ways to work with us.
          </h2>
          <p class="engagement-lead">
            Pick the structure that fits where your product is today: a full v1 build, steady
            monthly engineering, or a focused technical review.
          </p>
        </div>

        <ol class="models-grid">
          <li
            v-for="(model, idx) in ENGAGEMENT_MODELS"
            :key="model.id"
            v-reveal="idx * 70"
            class="model-card"
          >
            <div class="model-card__top">
              <span class="model-card__index">{{ model.index }}</span>
              <span class="model-card__cadence">{{ model.cadence }}</span>
            </div>

            <h3 class="model-card__title">{{ model.title }}</h3>
            <p class="model-card__summary">{{ model.summary }}</p>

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
                <span>Inquire</span>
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
/* Split-Rail Dossier */
.dossier-section {
  padding-top: clamp(0.75rem, 2vw, 1.5rem);
  padding-bottom: clamp(3rem, 6vw, 4.75rem);
}

.dossier-shell {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

@media (min-width: 64rem) {
  .dossier-shell {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  }
}

/* Left Rail */
.dossier-rail {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

@media (min-width: 64rem) {
  .dossier-rail {
    border-bottom: none;
    border-right: 1px solid var(--border-subtle);
  }
}

.dossier-rail__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
}

.dossier-rail__counter {
  font-size: 0.75rem;
  color: var(--accent-primary);
}

.dossier-rail__list {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
}

.rail-item {
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 3.75rem;
  padding: 0.875rem 1.25rem;
  text-align: left;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  cursor: pointer;
  transition:
    background-color 180ms ease,
    color 180ms ease,
    box-shadow 180ms ease;
}

.rail-item:hover {
  background-color: var(--bg-surface);
  color: var(--text-primary);
}

.rail-item--active {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  box-shadow: inset 3px 0 0 var(--accent-primary);
}

.rail-item__index {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.rail-item--active .rail-item__index {
  color: var(--accent-primary);
}

.rail-item__title {
  font-size: 0.95rem;
  font-weight: 500;
}

.rail-item--active .rail-item__title {
  font-weight: 600;
}

.rail-item__arrow {
  opacity: 0;
  transform: translateX(-4px);
  color: var(--accent-primary);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.rail-item--active .rail-item__arrow {
  opacity: 1;
  transform: translateX(0);
}

.dossier-rail__controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.step-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 3rem;
  background: transparent;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
  cursor: pointer;
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.step-btn:first-child {
  border-right: 1px solid var(--border-subtle);
}

.step-btn:hover {
  background-color: var(--bg-surface);
  color: var(--accent-primary);
}

/* Right Stage + Curtain Wipe Transition */
.dossier-stage {
  position: relative;
  overflow: hidden;
  padding: clamp(1.75rem, 4vw, 3rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 26rem;
}

.curtain-wipe-enter-active {
  transition:
    clip-path 380ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 260ms ease,
    transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.curtain-wipe-leave-active {
  transition:
    clip-path 240ms cubic-bezier(0.65, 0, 0.35, 1),
    opacity 200ms ease,
    transform 240ms ease;
}

.curtain-wipe-enter-from {
  clip-path: inset(0 0 100% 0);
  opacity: 0.4;
  transform: translateY(12px);
}

.curtain-wipe-enter-to,
.curtain-wipe-leave-from {
  clip-path: inset(0 0 0 0);
  opacity: 1;
  transform: translateY(0);
}

.curtain-wipe-leave-to {
  clip-path: inset(100% 0 0 0);
  opacity: 0;
  transform: translateY(-8px);
}

.dossier-card {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.dossier-card__header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (min-width: 48rem) {
  .dossier-card__header {
    flex-direction: row;
    align-items: baseline;
    gap: 1.5rem;
  }
}

.dossier-card__num {
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: var(--accent-primary);
  flex-shrink: 0;
}

.dossier-card__heading-group {
  min-width: 0;
}

.dossier-card__title {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2.125rem);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.dossier-card__summary {
  margin: 0.75rem 0 0;
  max-width: 40rem;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.dossier-card__body {
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-subtle);
}

.dossier-card__subhead {
  margin: 0 0 1rem;
}

.deliverables-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .deliverables-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.deliverable-cell {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.95rem 1rem;
  background-color: var(--bg-canvas);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.deliverable-cell__num {
  font-size: 0.725rem;
  color: var(--accent-primary);
  flex-shrink: 0;
}

.deliverable-cell__text {
  font-size: 0.9125rem;
  line-height: 1.48;
  color: var(--text-primary);
}

.dossier-card__footer {
  padding-top: 0.25rem;
}

.dossier-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.625rem 1.25rem;
  background-color: var(--accent-primary);
  color: var(--accent-primary-fg);
  border: 1px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  font-size: 0.9375rem;
  font-weight: 500;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.dossier-cta:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

/* Compact 4-Column Engagement Band */
.engagement-section {
  padding-block: clamp(3rem, 6vw, 4.75rem);
  background-color: var(--bg-surface-subtle);
}

.engagement-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem 2.5rem;
  margin-top: 1.75rem;
  margin-bottom: clamp(1.75rem, 3.5vw, 2.5rem);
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
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .models-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 75rem) {
  .models-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.model-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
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
  gap: 0.4rem 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.model-card__index {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.model-card__cadence {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.04em;
  color: var(--text-muted);
}

.model-card__title {
  margin: 0;
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text-primary);
}

.model-card__summary {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.model-card__includes {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0.75rem 0 0;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.model-card__include {
  position: relative;
  padding-left: 0.875rem;
  font-size: 0.84rem;
  line-height: 1.48;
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
  padding-top: 0.75rem;
}

.model-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.5rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--accent-primary);
  transition: color var(--duration-fast) var(--ease-standard);
}

.model-card__link:hover {
  color: var(--accent-primary-hover);
}
</style>
