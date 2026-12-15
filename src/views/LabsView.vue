<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PageMasthead from '@/components/PageMasthead.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { PRODUCTS, type ProductSlug } from '@/data/products'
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

const route = useRoute()

function resolveIndexFromHash(hash: string): number {
  const slug = hash.replace(/^#/, '') as ProductSlug
  const found = PRODUCTS.findIndex((p) => p.slug === slug)
  return found >= 0 ? found : 0
}

const activeIndex = ref(resolveIndexFromHash(route.hash))
const activeProduct = computed(() => PRODUCTS[activeIndex.value] ?? PRODUCTS[0]!)

watch(
  () => route.hash,
  (newHash) => {
    if (newHash) {
      activeIndex.value = resolveIndexFromHash(newHash)
    }
  },
)

function selectProduct(idx: number): void {
  activeIndex.value = idx
}

function stepProduct(delta: number): void {
  activeIndex.value = (activeIndex.value + delta + PRODUCTS.length) % PRODUCTS.length
}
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

      <!-- Interactive Product Folio Switcher (minimizes vertical scrolling) -->
      <section v-reveal class="product-switcher" aria-label="In-house software products">
        <div class="switcher-bar">
          <div class="switcher-tabs" role="tablist" aria-label="Select a product">
            <button
              v-for="(product, idx) in PRODUCTS"
              :id="`product-tab-${product.slug}`"
              :key="product.slug"
              type="button"
              role="tab"
              :aria-selected="activeIndex === idx"
              :aria-controls="`product-panel-${product.slug}`"
              class="switcher-tab"
              :class="{ 'switcher-tab--active': activeIndex === idx }"
              @click="selectProduct(idx)"
            >
              <span class="switcher-tab__code">{{ product.code }}</span>
              <span class="switcher-tab__name">{{ product.name }}</span>
            </button>
          </div>

          <div class="switcher-nav" aria-label="Previous or next product">
            <button
              type="button"
              class="switcher-arrow"
              aria-label="Previous product"
              @click="stepProduct(-1)"
            >
              <ArrowLeft :size="16" :stroke-width="1.75" aria-hidden="true" />
            </button>
            <span class="switcher-counter font-mono-tech">
              0{{ activeIndex + 1 }} / 0{{ PRODUCTS.length }}
            </span>
            <button
              type="button"
              class="switcher-arrow"
              aria-label="Next product"
              @click="stepProduct(1)"
            >
              <ArrowRight :size="16" :stroke-width="1.75" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          :id="`product-panel-${activeProduct.slug}`"
          role="tabpanel"
          :aria-labelledby="`product-tab-${activeProduct.slug}`"
          class="switcher-stage"
        >
          <Transition name="folio-swap" mode="out-in">
            <article :key="activeProduct.slug" class="swiss-grid product-folio__spread">
              <!-- Left column: Editorial identity & primary action -->
              <div class="product-folio__lead-col">
                <div class="product-folio__eyebrow">
                  <span class="product-folio__numeral font-mono-tech" aria-hidden="true">
                    {{ activeProduct.code }}
                  </span>
                  <span class="folio-label">{{ activeProduct.category }}</span>
                </div>
                <h2 class="product-folio__name">{{ activeProduct.name }}</h2>
                <p class="product-folio__tagline">{{ activeProduct.tagline }}</p>
                <p class="product-folio__summary">{{ activeProduct.summary }}</p>

                <div class="product-folio__actions">
                  <RouterLink
                    :to="activeProduct.inquiryHref"
                    class="editorial-btn editorial-btn--primary"
                  >
                    <span>Inquire about {{ activeProduct.name }}</span>
                    <ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
                  </RouterLink>
                </div>
              </div>

              <!-- Right column: Problem, audience & capabilities -->
              <div class="product-folio__spec-col">
                <dl class="product-folio__facts">
                  <div class="product-folio__fact">
                    <dt class="folio-label">Problem addressed</dt>
                    <dd class="product-folio__fact-body">{{ activeProduct.problemStatement }}</dd>
                  </div>
                  <div class="product-folio__fact">
                    <dt class="folio-label">Who it is for</dt>
                    <dd class="product-folio__fact-body">{{ activeProduct.targetUsers }}</dd>
                  </div>
                </dl>

                <div class="product-folio__modules">
                  <h3 class="folio-label product-folio__modules-heading">Key capabilities</h3>
                  <ol class="module-grid">
                    <li
                      v-for="(mod, modIdx) in activeProduct.plannedModules"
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
            </article>
          </Transition>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.labs-page {
  padding-bottom: var(--section-space);
}

/* Interactive Product Switcher */
.product-switcher {
  padding-top: clamp(1rem, 2.5vw, 1.75rem);
}

.switcher-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid var(--border-subtle);
  padding-bottom: 1rem;
}

.switcher-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.switcher-tab {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
  min-height: 2.875rem;
  padding: 0.5rem 1rem;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    color 180ms ease;
}

.switcher-tab:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.switcher-tab--active {
  background-color: var(--bg-ink-plate);
  border-color: var(--bg-ink-plate);
  color: var(--text-on-ink);
}

.switcher-tab__code {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.switcher-tab--active .switcher-tab__code {
  color: var(--accent-brand-cyan);
}

.switcher-nav {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.switcher-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background-color 150ms ease;
}

.switcher-arrow:hover {
  border-color: var(--border-strong);
  background-color: var(--bg-surface-subtle);
}

.switcher-counter {
  padding-inline: 0.5rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.switcher-stage {
  padding-top: clamp(2rem, 4vw, 3rem);
}

/* Folio swap transition */
.folio-swap-enter-active,
.folio-swap-leave-active {
  transition:
    opacity 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.folio-swap-enter-from {
  opacity: 0;
  transform: translateX(14px);
}

.folio-swap-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}

/* Product Folio */
.product-folio__spread {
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

.product-folio__eyebrow {
  display: flex;
  align-items: baseline;
  gap: 1rem;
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
</style>
