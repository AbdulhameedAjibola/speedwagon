<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import EditorialRule from '@/components/EditorialRule.vue'
import PageMasthead from '@/components/PageMasthead.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { PRODUCTS } from '@/data/products'
import { SITE_CONFIG } from '@/data/site'

const meta = SITE_CONFIG.routeMeta.products

usePageSeo({
  title: meta.title,
  description: meta.description,
  path: meta.path,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: meta.path,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'Products', item: '/products' },
        ],
      },
      ...PRODUCTS.map((product) => ({
        '@type': 'SoftwareApplication',
        name: product.name,
        applicationCategory: product.category,
        description: `${product.tagline} ${product.summary}`,
        operatingSystem: product.targetPlatforms.join(', '),
        creator: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalName,
        },
      })),
    ],
  },
})

const licensingTracks = [
  {
    index: '01',
    title: 'Early access & beta testing',
    detail:
      'Try early builds, share honest feedback on real workflows, and help shape what launches first.',
  },
  {
    index: '02',
    title: 'Team & business licensing',
    detail:
      'Interested in deploying Property Management or Expense Tracking for your organization? Reach out to discuss custom rollout.',
  },
  {
    index: '03',
    title: 'Product partnerships',
    detail:
      'Have domain expertise or distribution and want to co-build a software product together? We are open to talking.',
  },
] as const
</script>

<template>
  <div class="labs-page">
    <div class="swiss-container">
      <PageMasthead
        folio="02 / PRODUCTS"
        title="Software we are building in-house"
        accent-word="in-house"
        lead="Alongside client projects, we build a small lineup of practical SaaS tools around everyday problems, including local meal nutrition tracking, property operations, and expense tracking."
      />

      <!-- Text-only Editorial Product Folios -->
      <section class="labs-catalog" aria-label="In-house software products">
        <article
          v-for="product in PRODUCTS"
          :id="product.slug"
          :key="product.slug"
          class="product-folio"
        >
          <EditorialRule :index="product.code" :label="product.category" weight="subtle" />

          <div class="swiss-grid product-folio__spread">
            <!-- Left column: Editorial identity & primary action -->
            <div class="product-folio__lead-col">
              <span class="product-folio__numeral font-mono-tech" aria-hidden="true">
                {{ product.code }}
              </span>
              <h2 class="product-folio__name">{{ product.name }}</h2>
              <p class="product-folio__tagline">{{ product.tagline }}</p>
              <p class="product-folio__summary">{{ product.summary }}</p>

              <div class="product-folio__actions">
                <RouterLink :to="product.inquiryHref" class="editorial-btn editorial-btn--primary">
                  <span>Inquire about {{ product.name }}</span>
                  <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>

            <!-- Right column: Problem, audience & capabilities -->
            <div class="product-folio__spec-col">
              <dl class="product-folio__facts">
                <div class="product-folio__fact">
                  <dt class="folio-label">Problem addressed</dt>
                  <dd class="product-folio__fact-body">{{ product.problemStatement }}</dd>
                </div>
                <div class="product-folio__fact">
                  <dt class="folio-label">Who it is for</dt>
                  <dd class="product-folio__fact-body">{{ product.targetUsers }}</dd>
                </div>
              </dl>

              <div class="product-folio__modules">
                <h3 class="folio-label product-folio__modules-heading">Key capabilities</h3>
                <ol class="module-grid">
                  <li
                    v-for="(mod, modIdx) in product.plannedModules"
                    :key="mod.name"
                    class="module-item"
                  >
                    <span class="font-mono-tech module-item__index">0{{ modIdx + 1 }}</span>
                    <div class="module-item__content">
                      <h4 class="module-item__title">{{ mod.name }}</h4>
                      <p class="module-item__detail">{{ mod.detail }}</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- Early Access & Partnerships Band -->
      <section class="labs-licensing swiss-section" aria-labelledby="licensing-heading">
        <div class="ink-plate">
          <div class="swiss-grid ink-plate__grid">
            <div class="ink-plate__lead-col">
              <p class="folio-label ink-plate__eyebrow">Get involved</p>
              <h2 id="licensing-heading" class="ink-plate__title">
                Interested in testing, licensing, or building together?
              </h2>
              <p class="ink-plate__body">
                Our products are built in the open with real users and operators. Whether you want
                early access to Levo, a pilot for Property Management, or a partner to help build a
                product of your own, drop us a note.
              </p>
              <div class="ink-plate__cta-row">
                <RouterLink
                  to="/contact?engagement=saas-product"
                  class="editorial-btn editorial-btn--on-ink"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
                </RouterLink>
                <RouterLink to="/about" class="ink-plate__secondary-link">
                  Learn how we work
                </RouterLink>
              </div>
            </div>

            <div class="ink-plate__tracks-col">
              <ol class="licensing-tracks">
                <li v-for="track in licensingTracks" :key="track.index" class="licensing-track">
                  <span class="font-mono-tech licensing-track__index">{{ track.index }}</span>
                  <div>
                    <h3 class="licensing-track__title">{{ track.title }}</h3>
                    <p class="licensing-track__detail">{{ track.detail }}</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.labs-page {
  padding-bottom: var(--section-space);
}

/* Product Folios */
.labs-catalog {
  display: flex;
  flex-direction: column;
  gap: clamp(3.5rem, 6vw, 5.5rem);
  padding-top: clamp(2rem, 4vw, 3rem);
}

.product-folio__spread {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  align-items: start;
}

.product-folio__lead-col {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.product-folio__spec-col {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 64rem) {
  .product-folio__lead-col {
    grid-column: 1 / span 5;
    padding-right: 1.5rem;
  }

  .product-folio__spec-col {
    grid-column: 6 / span 7;
  }
}

.product-folio__numeral {
  font-size: clamp(2.5rem, 4.5vw, 3.75rem);
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: var(--accent-primary);
}

.product-folio__name {
  margin: 0;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 600;
  line-height: 1.1;
}

.product-folio__tagline {
  margin: 0;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.25rem, 2vw, 1.625rem);
  line-height: 1.3;
  color: var(--text-primary);
}

.product-folio__summary {
  margin: 0;
  max-width: 36rem;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.6;
}

.product-folio__actions {
  margin-top: 0.75rem;
}

/* Spec facts */
.product-folio__facts {
  margin: 0;
  padding-bottom: 1.25rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem 1.5rem;
}

@media (min-width: 48rem) {
  .product-folio__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.product-folio__fact {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.product-folio__fact-body {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Key capabilities */
.product-folio__modules-heading {
  margin: 0 0 0.875rem;
}

.module-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .module-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.module-item {
  display: flex;
  gap: 0.75rem;
  padding: 1rem;
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.module-item__index {
  font-size: 0.75rem;
  color: var(--accent-primary);
  padding-top: 0.125rem;
  flex-shrink: 0;
}

.module-item__content {
  min-width: 0;
}

.module-item__title {
  margin: 0 0 0.3rem;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
}

.module-item__detail {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

/* Editorial buttons */
.editorial-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.625rem 1.25rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 500;
  border: 1px solid transparent;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.editorial-btn--primary {
  background-color: var(--accent-primary);
  color: var(--accent-primary-fg);
  border-color: var(--accent-primary);
}

.editorial-btn--primary:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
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

/* Commercialisation ink plate */
.labs-licensing {
  padding-bottom: 0;
}

.ink-plate {
  padding: clamp(1.75rem, 4vw, 3rem);
  background-color: var(--bg-ink-plate);
  color: var(--text-on-ink);
  border: 1px solid var(--border-ink-plate);
}

.ink-plate__grid {
  align-items: start;
}

.ink-plate__lead-col {
  grid-column: 1 / -1;
}

.ink-plate__tracks-col {
  grid-column: 1 / -1;
}

@media (min-width: 64rem) {
  .ink-plate__lead-col {
    grid-column: 1 / span 6;
  }

  .ink-plate__tracks-col {
    grid-column: 7 / span 6;
  }
}

.ink-plate__eyebrow {
  margin: 0 0 0.75rem;
  color: var(--accent-brand-cyan);
}

.ink-plate__title {
  margin: 0 0 1rem;
  font-size: var(--text-section-title);
  font-weight: 600;
  line-height: 1.15;
  color: var(--text-on-ink);
}

.ink-plate__body {
  margin: 0 0 1.75rem;
  max-width: 36rem;
  color: var(--text-on-ink-muted);
  line-height: 1.6;
}

.ink-plate__cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}

.ink-plate__secondary-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  color: var(--text-on-ink);
  border-bottom: 1px solid var(--border-ink-plate);
  transition: border-color var(--duration-fast) var(--ease-standard);
}

.ink-plate__secondary-link:hover {
  border-color: var(--accent-brand-cyan);
  color: var(--accent-brand-cyan);
}

.licensing-tracks {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-ink-plate);
}

.licensing-track {
  display: flex;
  gap: 1rem;
  padding-block: 1.125rem;
  border-bottom: 1px solid var(--border-ink-plate);
}

.licensing-track__index {
  font-size: 0.75rem;
  color: var(--accent-brand-cyan);
  padding-top: 0.15rem;
  flex-shrink: 0;
}

.licensing-track__title {
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-on-ink);
}

.licensing-track__detail {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--text-on-ink-muted);
}
</style>
