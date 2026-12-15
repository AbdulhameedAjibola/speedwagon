<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import EditorialRule from '@/components/EditorialRule.vue'
import PageMasthead from '@/components/PageMasthead.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { SITE_CONFIG } from '@/data/site'
import {
  DELIVERY_PHASES,
  PARTNER_TYPES,
  STUDIO_PRINCIPLES,
} from '@/data/studio'

const meta = SITE_CONFIG.routeMeta.about

usePageSeo({
  title: meta.title,
  description: meta.description,
  path: meta.path,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: meta.title,
        description: meta.description,
        url: meta.path,
      },
      {
        '@type': 'Organization',
        name: SITE_CONFIG.legalName,
        description: SITE_CONFIG.tagline,
        email: SITE_CONFIG.email,
        foundingDate: SITE_CONFIG.establishedYear,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'About', item: '/about' },
        ],
      },
    ],
  },
})

const mastheadMeta = [
  { label: 'Established', value: SITE_CONFIG.establishedYear },
  { label: 'Working style', value: SITE_CONFIG.location },
  { label: 'Focus', value: 'Client software & in-house products' },
] as const
</script>

<template>
  <div class="studio-page">
    <div class="swiss-container">
      <PageMasthead
        folio="03 / ABOUT"
        title="A software agency that ships what it promises"
        accent-word="ships what it promises"
        lead="Speedwagon Labs builds web apps, mobile apps, and backend systems for clients alongside a small lineup of software products of our own. We focus on clear thinking, readable code, and software that holds up in daily use."
        :meta="mastheadMeta"
      />

      <!-- 01: Principles -->
      <section class="studio-section" aria-labelledby="principles-heading">
        <EditorialRule index="01" label="How we think about software" weight="subtle" />

        <div class="swiss-grid studio-split">
          <div class="studio-split__left">
            <h2 id="principles-heading" class="type-section-title studio-heading">
              Practical craft over buzzwords
            </h2>
            <p class="studio-prose">
              Good software is predictable in the best way: data stays clean, interfaces make sense
              on the first try, and releases do not break on Friday evening. That is the standard we
              hold ourselves to on every project.
            </p>
          </div>

          <div class="studio-split__right">
            <ol class="principles-list">
              <li
                v-for="(principle, idx) in STUDIO_PRINCIPLES"
                :key="principle.index"
                v-reveal="idx * 65"
                class="principle-row"
              >
                <span class="font-mono-tech principle-row__index">{{ principle.index }}</span>
                <div class="principle-row__body">
                  <h3 class="principle-row__title">{{ principle.title }}</h3>
                  <p class="principle-row__summary">{{ principle.summary }}</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <!-- 02: 4-Stage Delivery Process -->
      <section class="studio-section" aria-labelledby="delivery-heading">
        <EditorialRule index="02" label="How a project runs" weight="subtle" />

        <div class="section-intro">
          <h2 id="delivery-heading" class="type-section-title studio-heading">
            From first conversation to live software
          </h2>
          <p class="studio-prose">
            Every build moves through four straightforward stages so you always know what is being
            worked on and what comes next.
          </p>
        </div>

        <ol class="phases-grid">
          <li
            v-for="(phase, idx) in DELIVERY_PHASES"
            :key="phase.index"
            v-reveal="idx * 70"
            class="phase-cell"
          >
            <div class="phase-cell__top">
              <span class="font-mono-tech phase-cell__index">{{ phase.index }}</span>
              <span class="font-mono-tech phase-cell__duration">{{ phase.duration }}</span>
            </div>
            <h3 class="phase-cell__title">{{ phase.title }}</h3>
            <p class="phase-cell__summary">{{ phase.summary }}</p>
            <div class="phase-cell__outputs">
              <span class="folio-label">Outputs</span>
              <ul class="phase-cell__output-list">
                <li v-for="output in phase.outputs" :key="output">{{ output }}</li>
              </ul>
            </div>
          </li>
        </ol>
      </section>

      <!-- 03: Who We Work With -->
      <section class="studio-section" aria-labelledby="partners-heading">
        <EditorialRule index="03" label="Who we work with" weight="subtle" />

        <div class="swiss-grid studio-split">
          <div class="studio-split__left">
            <h2 id="partners-heading" class="type-section-title studio-heading">
              Teams that care about shipping real software
            </h2>
            <p class="studio-prose">
              We work with founders launching their first product, growing businesses modernizing
              operations, and remote teams that need extra engineering muscle.
            </p>
            <RouterLink to="/services" class="studio-inline-link">
              <span>See all services</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
            </RouterLink>
          </div>

          <div class="studio-split__right">
            <ol class="partners-grid">
              <li
                v-for="(partner, idx) in PARTNER_TYPES"
                :key="partner.index"
                v-reveal="idx * 70"
                class="partner-cell"
              >
                <span class="font-mono-tech partner-cell__index">{{ partner.index }}</span>
                <h3 class="partner-cell__title">{{ partner.title }}</h3>
                <p class="partner-cell__summary">{{ partner.summary }}</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <!-- Closing Callout -->
      <section class="studio-closing" aria-labelledby="studio-cta-heading">
        <div v-reveal class="ink-plate">
          <div class="ink-plate__inner">
            <div>
              <p class="folio-label ink-plate__eyebrow">Next step</p>
              <h2 id="studio-cta-heading" class="ink-plate__title">
                Have something you want to build?
              </h2>
              <p class="ink-plate__body">
                Send a short note about what you are working on and your timeline. We usually reply
                right away, and always within 2 business days.
              </p>
            </div>
            <div class="ink-plate__actions">
              <RouterLink to="/contact" class="editorial-btn editorial-btn--on-ink">
                <span>Start a project</span>
                <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
              </RouterLink>
              <RouterLink to="/products" class="ink-plate__secondary-link">
                See our products
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.studio-page {
  padding-bottom: var(--section-space);
}

.studio-section {
  padding-top: clamp(3rem, 5vw, 4.75rem);
}

.studio-split {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  align-items: start;
}

.studio-split__left {
  grid-column: 1 / -1;
}

.studio-split__right {
  grid-column: 1 / -1;
}

@media (min-width: 64rem) {
  .studio-split__left {
    grid-column: 1 / span 4;
  }

  .studio-split__right {
    grid-column: 5 / span 8;
  }
}

.studio-heading {
  margin: 0 0 0.875rem;
  font-weight: 600;
}

.studio-prose {
  margin: 0;
  max-width: 38rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.studio-inline-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.25rem;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--accent-primary);
  border-bottom: 1px solid var(--accent-primary);
  transition: color var(--duration-fast) var(--ease-standard);
}

.studio-inline-link:hover {
  color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

/* Principles list */
.principles-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-strong);
}

.principle-row {
  display: grid;
  grid-template-columns: 3.5rem minmax(0, 1fr);
  gap: 1rem;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.principle-row__index {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--accent-primary);
  padding-top: 0.2rem;
}

.principle-row__title {
  margin: 0 0 0.45rem;
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1.25;
}

.principle-row__summary {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.6;
}

/* Delivery phases */
.section-intro {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  margin-bottom: 1.75rem;
}

.phases-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-strong);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .phases-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .phases-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.phase-cell {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.phase-cell__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid var(--border-subtle);
}

.phase-cell__index {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--accent-primary);
}

.phase-cell__duration {
  font-size: 0.725rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.phase-cell__title {
  margin: 0 0 0.625rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.25;
}

.phase-cell__summary {
  margin: 0 0 1.25rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.phase-cell__outputs {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
}

.phase-cell__output-list {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.84rem;
  color: var(--text-primary);
}

.phase-cell__output-list li {
  position: relative;
  padding-left: 0.875rem;
}

.phase-cell__output-list li::before {
  content: '+';
  position: absolute;
  left: 0;
  color: var(--accent-primary);
}

/* Partner types */
.partners-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-strong);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .partners-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.partner-cell {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding: 1.5rem;
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.partner-cell__index {
  font-size: 0.75rem;
  color: var(--accent-primary);
}

.partner-cell__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.partner-cell__summary {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Closing ink plate */
.studio-closing {
  padding-top: clamp(3rem, 5vw, 4.75rem);
}

.ink-plate {
  padding: clamp(1.75rem, 4vw, 3rem);
  background-color: var(--bg-ink-plate);
  color: var(--text-on-ink);
  border: 1px solid var(--border-ink-plate);
}

.ink-plate__inner {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 64rem) {
  .ink-plate__inner {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.5rem;
  }
}

.ink-plate__eyebrow {
  margin: 0 0 0.625rem;
  color: var(--accent-brand-cyan);
}

.ink-plate__title {
  margin: 0 0 0.75rem;
  font-size: var(--text-section-title);
  font-weight: 600;
  color: var(--text-on-ink);
}

.ink-plate__body {
  margin: 0;
  max-width: 36rem;
  color: var(--text-on-ink-muted);
}

.ink-plate__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  flex-shrink: 0;
}

.editorial-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.625rem 1.25rem;
  font-size: 0.9375rem;
  font-weight: 500;
  border: 1px solid transparent;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.editorial-btn--on-ink {
  background-color: var(--accent-brand-cyan);
  color: #090a0c;
  border-color: var(--accent-brand-cyan);
}

.editorial-btn--on-ink:hover {
  background-color: #38d5ff;
  border-color: #38d5ff;
}

.ink-plate__secondary-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  color: var(--text-on-ink);
  border-bottom: 1px solid var(--border-ink-plate);
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.ink-plate__secondary-link:hover {
  border-color: var(--accent-brand-cyan);
  color: var(--accent-brand-cyan);
}
</style>
