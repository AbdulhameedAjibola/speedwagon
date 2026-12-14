<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import EditorialRule from '@/components/EditorialRule.vue'
import HeroConstellation from '@/components/HeroConstellation.vue'
import { buildCanonicalUrl, usePageSeo } from '@/composables/usePageSeo'
import { SERVICES } from '@/data/capabilities'
import { PRODUCTS } from '@/data/products'
import { SITE_CONFIG } from '@/data/site'
import { DELIVERY_PHASES } from '@/data/studio'

const siteUrl = import.meta.env.VITE_SITE_URL || 'https://speedwagonlabs.com'
const homeUrl = buildCanonicalUrl('/', siteUrl)

usePageSeo({
  path: SITE_CONFIG.routeMeta.home.path,
  title: SITE_CONFIG.routeMeta.home.title,
  description: SITE_CONFIG.routeMeta.home.description,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      legalName: SITE_CONFIG.legalName,
      url: homeUrl,
      email: SITE_CONFIG.email,
      description: SITE_CONFIG.routeMeta.home.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: homeUrl,
    },
  ],
})

</script>

<template>
  <div class="home-view">
    <!-- HERO: Poster-inspired asymmetric 12-column editorial spread -->
    <section class="hero-section" aria-labelledby="hero-heading">
      <div class="swiss-container">
        <div class="hero-grid">
          <div class="hero-copy">
            <h1 id="hero-heading" class="hero-title">
              Software built around
              <em class="hero-title__accent">how your business runs.</em>
            </h1>

            <p class="hero-lead">
              Speedwagon Labs is a software development agency. We design and build web apps,
              mobile apps, and APIs for startups and growing businesses, then stay on to keep them
              running well.
            </p>

            <div class="hero-actions">
              <RouterLink to="/contact" class="btn-primary">
                <span>Start a project</span>
                <ArrowUpRight :size="17" :stroke-width="1.75" aria-hidden="true" />
              </RouterLink>
              <RouterLink to="/services" class="btn-secondary">
                <span>See our services</span>
                <ArrowRight :size="16" :stroke-width="1.6" aria-hidden="true" />
              </RouterLink>
            </div>

          </div>

          <div class="hero-plate">
            <HeroConstellation />
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 01: Services -->
    <section class="swiss-section" aria-labelledby="capabilities-index-heading">
      <div class="swiss-container">
        <EditorialRule index="01" label="What we do" weight="strong" />

        <div class="section-header">
          <div class="section-header__main">
            <h2 id="capabilities-index-heading" class="section-title">
              From a first product build to long-term engineering support.
            </h2>
          </div>
          <div class="section-header__aside">
            <p class="section-intro">
              Whether you need a new application built from scratch, an integration sorted out, or
              dependable engineers working alongside your team, we keep the work practical and easy
              to follow.
            </p>
            <RouterLink to="/services" class="inline-action">
              <span>View all services</span>
              <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>

        <ol class="capabilities-index">
          <li v-for="item in SERVICES" :key="item.id" class="capability-row">
            <RouterLink :to="`/services#${item.id}`" class="capability-row__link">
              <div class="capability-row__top">
                <span class="capability-row__index">{{ item.index }}</span>
              </div>
              <h3 class="capability-row__title">{{ item.title }}</h3>
              <p class="capability-row__summary">{{ item.summary }}</p>
              <span class="capability-row__arrow" aria-hidden="true">
                <ArrowUpRight :size="16" :stroke-width="1.6" />
              </span>
            </RouterLink>
          </li>
        </ol>
      </div>
    </section>

    <!-- SECTION 02: In-house Products -->
    <section class="swiss-section labs-preview-section" aria-labelledby="labs-preview-heading">
      <div class="swiss-container">
        <EditorialRule index="02" label="In-house products" weight="strong" />

        <div class="labs-spread">
          <div class="labs-spread__intro">
            <h2 id="labs-preview-heading" class="section-title">
              Products we build for <em class="font-editorial italic">ourselves.</em>
            </h2>
            <p class="section-intro">
              Alongside client work, we build our own software around everyday problems we want to
              see solved properly. Here is what we are working on now.
            </p>
            <RouterLink to="/products" class="btn-secondary">
              <span>Explore our products</span>
              <ArrowRight :size="16" :stroke-width="1.6" aria-hidden="true" />
            </RouterLink>
          </div>

          <ol class="products-list">
            <li v-for="product in PRODUCTS" :key="product.slug" class="product-row">
              <div class="product-row__meta">
                <span class="product-row__code">{{ product.code }}</span>
                <span class="product-row__category">{{ product.category }}</span>
              </div>

              <div class="product-row__body">
                <div class="product-row__text">
                  <h3 class="product-row__name">{{ product.name }}</h3>
                  <p class="product-row__tagline">{{ product.tagline }}</p>
                </div>

                <div class="product-row__action">
                  <RouterLink :to="`/products#${product.slug}`" class="inline-action">
                    <span>Read more</span>
                    <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
                  </RouterLink>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- SECTION 03: How we work -->
    <section class="swiss-section" aria-labelledby="practice-heading">
      <div class="swiss-container">
        <EditorialRule index="03" label="How we work" weight="strong" />

        <div class="section-header">
          <div class="section-header__main">
            <h2 id="practice-heading" class="section-title">
              How a project goes from idea to live software.
            </h2>
          </div>
          <div class="section-header__aside">
            <p class="section-intro">
              No long slide decks or vague timelines. Every build moves through four clear stages,
              with working software you can test along the way.
            </p>
            <RouterLink to="/about" class="inline-action">
              <span>More about how we work</span>
              <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>

        <ol class="phases-grid">
          <li v-for="phase in DELIVERY_PHASES" :key="phase.index" class="phase-card">
            <div class="phase-card__top">
              <span class="phase-card__index">{{ phase.index }}</span>
              <span class="phase-card__duration">{{ phase.duration }}</span>
            </div>
            <h3 class="phase-card__title">{{ phase.title }}</h3>
            <p class="phase-card__summary">{{ phase.summary }}</p>
            <ul class="phase-card__outputs">
              <li v-for="output in phase.outputs" :key="output" class="phase-card__output">
                {{ output }}
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>

    <!-- SECTION 04: Closing Dark Editorial Plate -->
    <section class="closing-section" aria-labelledby="closing-cta-heading">
      <div class="swiss-container">
        <div class="ink-plate">
          <div class="ink-plate__folio">
            <span class="ink-plate__crosshair" aria-hidden="true">+</span>
            <span>LET'S WORK TOGETHER</span>
          </div>

          <div class="ink-plate__grid">
            <div class="ink-plate__copy">
              <h2 id="closing-cta-heading" class="ink-plate__title">
                Got something you want to <em class="ink-plate__accent">build?</em>
              </h2>
              <p class="ink-plate__lead">
                Tell us about the app, integration, or extra engineering help you need. We usually
                reply right away, and always within 2 business days.
              </p>
            </div>

            <div class="ink-plate__actions">
              <RouterLink to="/contact" class="btn-cyan">
                <span>Start a project</span>
                <ArrowUpRight :size="17" :stroke-width="1.8" aria-hidden="true" />
              </RouterLink>
              <a :href="`mailto:${SITE_CONFIG.email}`" class="btn-ink-outline">
                <Mail :size="15" :stroke-width="1.6" aria-hidden="true" />
                <span>{{ SITE_CONFIG.email }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.hero-section {
  padding-top: clamp(3rem, 7vw, 5rem);
  padding-bottom: 0;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3rem);
  align-items: start;
}

@media (min-width: 64rem) {
  .hero-grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: clamp(2rem, 3.5vw, 3.5rem);
    align-items: center;
  }
}

.hero-copy {
  min-width: 0;
}

.hero-title {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.hero-title__accent {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.01em;
}

.hero-lead {
  margin: 1.5rem 0 0;
  max-width: 38rem;
  font-size: var(--text-lead);
  line-height: 1.58;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.hero-plate {
  display: none;
  min-width: 0;
}

@media (min-width: 64rem) {
  .hero-plate {
    display: block;
  }
}

/* Buttons & Links */
.btn-primary,
.btn-secondary,
.btn-cyan,
.btn-ink-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.875rem;
  padding: 0.625rem 1.25rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 500;
  border-radius: var(--radius-xs);
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.btn-primary {
  background-color: var(--accent-primary);
  color: var(--accent-primary-fg);
  border: 1px solid var(--accent-primary);
}

.btn-primary:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.btn-secondary {
  background-color: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}

.btn-secondary:hover {
  background-color: var(--bg-surface-subtle);
}

.btn-cyan {
  background-color: var(--accent-brand-cyan);
  color: var(--bg-ink-plate);
  border: 1px solid var(--accent-brand-cyan);
  font-weight: 600;
}

.btn-cyan:hover {
  background-color: var(--text-on-ink);
  border-color: var(--text-on-ink);
}

.btn-ink-outline {
  background-color: transparent;
  color: var(--text-on-ink);
  border: 1px solid var(--border-ink-plate);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
}

.btn-ink-outline:hover {
  border-color: var(--accent-brand-cyan);
  color: var(--accent-brand-cyan);
}

.inline-action {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--accent-primary);
  border-bottom: 1px solid transparent;
  transition:
    color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.inline-action:hover {
  color: var(--accent-primary-hover);
  border-bottom-color: var(--accent-primary-hover);
}

/* Shared Section Headers */
.section-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem 2.5rem;
  margin-top: 2rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
  align-items: start;
}

@media (min-width: 64rem) {
  .section-header {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
}

.section-title {
  margin: 0;
  font-size: var(--text-section-title);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.section-intro {
  margin: 0;
  max-width: 40rem;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.section-header__aside {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

/* Capabilities Index (01-08) */
.capabilities-index {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .capabilities-index {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.capability-row {
  border-bottom: 1px solid var(--border-subtle);
  min-width: 0;
}

@media (min-width: 48rem) {
  .capability-row:nth-child(odd) {
    border-right: 1px solid var(--border-subtle);
  }
}

.capability-row__link {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  height: 100%;
  padding: 1.375rem 1.25rem;
  background-color: transparent;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

@media (min-width: 48rem) {
  .capability-row__link {
    padding: 1.5rem 1.75rem;
  }
}

.capability-row__link:hover {
  background-color: var(--bg-surface);
}

.capability-row__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-right: 1.75rem;
}

.capability-row__index {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.capability-row__title {
  margin: 0;
  padding-right: 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text-primary);
}

.capability-row__summary {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.capability-row__arrow {
  position: absolute;
  top: 1.375rem;
  right: 1.25rem;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-standard);
}

.capability-row__link:hover .capability-row__arrow {
  color: var(--accent-primary);
}

/* Labs Preview */
.labs-preview-section {
  background-color: var(--bg-surface-subtle);
}

.labs-spread {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.25rem 3rem;
  margin-top: 2rem;
  align-items: start;
}

@media (min-width: 64rem) {
  .labs-spread {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  }
}

.labs-spread__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.products-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-strong);
  background-color: var(--bg-surface);
  border-inline: 1px solid var(--border-subtle);
}

.product-row {
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

@media (min-width: 48rem) {
  .product-row {
    padding: 1.75rem 2rem;
  }
}

.product-row__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem 1rem;
  margin-bottom: 0.875rem;
}

.product-row__code {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.product-row__category {
  font-family: var(--font-mono);
  font-size: 0.725rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.product-row__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem 1.5rem;
  align-items: end;
}

@media (min-width: 48rem) {
  .product-row__body {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

.product-row__name {
  margin: 0;
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--text-primary);
}

.product-row__tagline {
  margin: 0.5rem 0 0;
  max-width: 36rem;
  font-size: 0.975rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Engineering Practice (4-column hairline band) */
.phases-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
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

.phase-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
  min-width: 0;
}

.phase-card__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid var(--border-subtle);
}

.phase-card__index {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.phase-card__duration {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.phase-card__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text-primary);
}

.phase-card__summary {
  margin: 0;
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.phase-card__outputs {
  list-style: none;
  margin: auto 0 0;
  padding: 0.875rem 0 0;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.phase-card__output {
  position: relative;
  padding-left: 0.875rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.45;
  color: var(--text-muted);
}

.phase-card__output::before {
  content: '+';
  position: absolute;
  left: 0;
  color: var(--accent-primary);
}

/* Closing Dark Editorial Plate */
.closing-section {
  padding-bottom: var(--section-space);
}

.ink-plate {
  padding: clamp(2rem, 5vw, 4rem);
  background-color: var(--bg-ink-plate);
  color: var(--text-on-ink);
  border: 1px solid var(--border-ink-plate);
  border-top: 2px solid var(--accent-brand-cyan);
}

.ink-plate__folio {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  font-family: var(--font-mono);
  font-size: 0.725rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--accent-brand-cyan);
}

.ink-plate__crosshair {
  color: var(--text-on-ink-muted);
}

.ink-plate__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  align-items: end;
}

@media (min-width: 64rem) {
  .ink-plate__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 3rem;
  }
}

.ink-plate__title {
  margin: 0;
  font-size: var(--text-page-title);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: var(--text-on-ink);
}

.ink-plate__accent {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  color: var(--accent-brand-cyan);
}

.ink-plate__lead {
  margin: 1.125rem 0 0;
  max-width: 38rem;
  font-size: 1.03125rem;
  line-height: 1.6;
  color: var(--text-on-ink-muted);
}

.ink-plate__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

@media (min-width: 64rem) {
  .ink-plate__actions {
    align-items: flex-end;
  }
}
</style>
