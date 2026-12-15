<script setup lang="ts">
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from 'lucide-vue-next'
import { computed, ref } from 'vue'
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

// Hero pointer tracking for full-screen 3D constellation tilt
const heroRef = ref<HTMLElement | null>(null)
const pointerX = ref(0)
const pointerY = ref(0)

function handleHeroPointerMove(event: PointerEvent): void {
  const el = heroRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  pointerX.value = (event.clientX - rect.left) / rect.width - 0.5
  pointerY.value = (event.clientY - rect.top) / rect.height - 0.5
}

function handleHeroPointerLeave(): void {
  pointerX.value = 0
  pointerY.value = 0
}

// Interactive Service Spotlight state (minimizes vertical scrolling)
const activeServiceIndex = ref(0)
const activeService = computed(() => SERVICES[activeServiceIndex.value] ?? SERVICES[0]!)
</script>

<template>
  <div class="home-view">
    <!-- FULL-VIEWPORT HERO WITH LIVE CONSTELLATION BACKGROUND -->
    <section
      ref="heroRef"
      class="hero-section"
      aria-labelledby="hero-heading"
      @pointermove="handleHeroPointerMove"
      @pointerleave="handleHeroPointerLeave"
    >
      <HeroConstellation :mx="pointerX" :my="pointerY" />
      <div class="hero-scrim" aria-hidden="true" />

      <div class="swiss-container hero-inner">
        <div class="hero-copy">
          <h1 id="hero-heading" class="hero-title">
            The engineering partner you have
            <em class="hero-title__accent">been looking for.</em>
          </h1>

          <p class="hero-lead">
            Web apps, mobile apps, and APIs built cleanly from day one, by engineers who stay until
            it works.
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

        <a href="#what-we-do" class="scroll-cue" aria-label="Scroll to services">
          <span class="scroll-cue__label">Explore</span>
          <ArrowDown :size="14" :stroke-width="1.75" class="scroll-cue__icon" aria-hidden="true" />
        </a>
      </div>
    </section>

    <!-- SECTION 01: Interactive Service Spotlight (compact, zero endless scrolling) -->
    <section id="what-we-do" class="home-band" aria-labelledby="capabilities-index-heading">
      <div class="swiss-container">
        <EditorialRule index="01" label="What we do" weight="strong" />

        <div v-reveal class="band-header">
          <h2 id="capabilities-index-heading" class="section-title">
            Everything you need to ship and keep shipping.
          </h2>
          <RouterLink to="/services" class="inline-action">
            <span>All services</span>
            <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
          </RouterLink>
        </div>

        <div v-reveal="80" class="service-spotlight">
          <div class="service-tabs" role="tablist" aria-label="Core services">
            <button
              v-for="(item, idx) in SERVICES"
              :id="`service-tab-${item.id}`"
              :key="item.id"
              type="button"
              role="tab"
              :aria-selected="activeServiceIndex === idx"
              :aria-controls="`service-panel-${item.id}`"
              class="service-tab"
              :class="{ 'service-tab--active': activeServiceIndex === idx }"
              @click="activeServiceIndex = idx"
              @mouseenter="activeServiceIndex = idx"
            >
              <span class="service-tab__index">{{ item.index }}</span>
              <span class="service-tab__title">{{ item.title }}</span>
              <ArrowRight :size="15" :stroke-width="1.75" class="service-tab__arrow" aria-hidden="true" />
            </button>
          </div>

          <div
            :id="`service-panel-${activeService.id}`"
            role="tabpanel"
            :aria-labelledby="`service-tab-${activeService.id}`"
            class="service-stage"
          >
            <Transition name="panel-swap" mode="out-in">
              <div :key="activeService.id" class="service-stage__inner">
                <div class="service-stage__top">
                  <span class="service-stage__num">{{ activeService.index }}</span>
                  <h3 class="service-stage__title">{{ activeService.title }}</h3>
                </div>
                <p class="service-stage__summary">{{ activeService.summary }}</p>
                <ul class="service-stage__list">
                  <li
                    v-for="deliverable in activeService.deliverables.slice(0, 3)"
                    :key="deliverable"
                    class="service-stage__item"
                  >
                    {{ deliverable }}
                  </li>
                </ul>
                <div class="service-stage__footer">
                  <RouterLink :to="`/services#${activeService.id}`" class="inline-action">
                    <span>See full scope</span>
                    <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
                  </RouterLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 02: Horizontal Product Deck -->
    <section class="home-band home-band--tinted" aria-labelledby="labs-preview-heading">
      <div class="swiss-container">
        <EditorialRule index="02" label="In-house products" weight="strong" />

        <div v-reveal class="band-header">
          <div>
            <h2 id="labs-preview-heading" class="section-title">
              Products we build for <em class="font-editorial italic">ourselves.</em>
            </h2>
          </div>
          <RouterLink to="/products" class="inline-action">
            <span>Explore all products</span>
            <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
          </RouterLink>
        </div>

        <ol class="products-deck">
          <li
            v-for="(product, idx) in PRODUCTS"
            :key="product.slug"
            v-reveal="idx * 90"
            class="product-tile"
          >
            <div class="product-tile__top">
              <span class="product-tile__code">{{ product.code }}</span>
              <span class="product-tile__category">{{ product.category }}</span>
            </div>
            <h3 class="product-tile__name">{{ product.name }}</h3>
            <p class="product-tile__tagline">{{ product.tagline }}</p>
            <div class="product-tile__footer">
              <RouterLink :to="`/products#${product.slug}`" class="inline-action">
                <span>View product</span>
                <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
              </RouterLink>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- SECTION 03: Compact Horizontal 4-Step Timeline -->
    <section class="home-band" aria-labelledby="practice-heading">
      <div class="swiss-container">
        <EditorialRule index="03" label="How we work" weight="strong" />

        <div v-reveal class="band-header">
          <h2 id="practice-heading" class="section-title">
            Four clear stages from idea to launch.
          </h2>
          <RouterLink to="/about" class="inline-action">
            <span>More about us</span>
            <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="timeline-wrap">
          <div v-reveal="{ variant: 'line', delay: 120 }" class="timeline-track" aria-hidden="true" />
          <ol class="timeline-grid">
            <li
              v-for="(phase, idx) in DELIVERY_PHASES"
              :key="phase.index"
              v-reveal="idx * 80"
              class="timeline-step"
            >
              <div class="timeline-step__head">
                <span class="timeline-step__dot" aria-hidden="true" />
                <span class="timeline-step__index">{{ phase.index }}</span>
                <span class="timeline-step__duration">{{ phase.duration }}</span>
              </div>
              <h3 class="timeline-step__title">{{ phase.title }}</h3>
              <p class="timeline-step__summary">{{ phase.summary }}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- SECTION 04: Closing Dark Editorial Plate -->
    <section class="closing-section" aria-labelledby="closing-cta-heading">
      <div class="swiss-container">
        <div v-reveal class="ink-plate">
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
/* Full-Viewport Immersive Hero */
.hero-section {
  position: relative;
  min-height: calc(100svh - 6.25rem);
  display: flex;
  align-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--border-subtle);
}

.hero-scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    var(--bg-canvas) 0%,
    color-mix(in srgb, var(--bg-canvas) 88%, transparent) 38%,
    color-mix(in srgb, var(--bg-canvas) 35%, transparent) 68%,
    transparent 100%
  );
}

@media (max-width: 63.9375rem) {
  .hero-scrim {
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--bg-canvas) 88%, transparent) 0%,
      color-mix(in srgb, var(--bg-canvas) 78%, transparent) 60%,
      color-mix(in srgb, var(--bg-canvas) 92%, transparent) 100%
    );
  }
}

.hero-inner {
  position: relative;
  z-index: 2;
  padding-block: clamp(3.5rem, 8vw, 6rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100svh - 6.25rem);
}

.hero-copy {
  max-width: 40rem;
  animation: hero-enter 720ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.hero-title {
  margin: 0;
  font-family: var(--font-sans);
  font-size: clamp(2.5rem, 5.6vw, 4.75rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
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
  max-width: 34rem;
  font-size: clamp(1.0625rem, 1.4vw, 1.25rem);
  line-height: 1.55;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.scroll-cue {
  position: absolute;
  bottom: 1.5rem;
  left: var(--gutter);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.725rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-standard);
}

.scroll-cue:hover {
  color: var(--accent-primary);
}

.scroll-cue__icon {
  animation: cue-bob 2.2s ease-in-out infinite;
}

@keyframes hero-enter {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes cue-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(4px);
  }
}

/* Compact Bands */
.home-band {
  padding-block: clamp(3rem, 6vw, 4.75rem);
}

.home-band--tinted {
  background-color: var(--bg-surface-subtle);
}

.band-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem 2rem;
  margin-top: 1.5rem;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

.section-title {
  margin: 0;
  font-size: var(--text-section-title);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--text-primary);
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
  background-color: color-mix(in srgb, var(--bg-surface) 85%, transparent);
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
  min-height: 2.5rem;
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

/* Section 01: Interactive Service Spotlight */
.service-spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

@media (min-width: 64rem) {
  .service-spotlight {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
}

.service-tabs {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--border-subtle);
}

@media (min-width: 64rem) {
  .service-tabs {
    border-bottom: none;
    border-right: 1px solid var(--border-subtle);
  }
}

.service-tab {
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
  cursor: pointer;
  color: var(--text-secondary);
  transition:
    background-color 180ms ease,
    color 180ms ease,
    box-shadow 180ms ease;
}

.service-tab:last-child {
  border-bottom: none;
}

.service-tab:hover {
  background-color: var(--bg-surface-subtle);
  color: var(--text-primary);
}

.service-tab--active {
  background-color: var(--bg-surface-subtle);
  color: var(--text-primary);
  box-shadow: inset 3px 0 0 var(--accent-primary);
}

.service-tab__index {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.service-tab--active .service-tab__index {
  color: var(--accent-primary);
}

.service-tab__title {
  font-size: 0.975rem;
  font-weight: 500;
}

.service-tab--active .service-tab__title {
  font-weight: 600;
}

.service-tab__arrow {
  opacity: 0;
  transform: translateX(-4px);
  color: var(--accent-primary);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.service-tab--active .service-tab__arrow {
  opacity: 1;
  transform: translateX(0);
}

.service-stage {
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 19rem;
}

.service-stage__inner {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.service-stage__top {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
}

.service-stage__num {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.service-stage__title {
  margin: 0;
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  font-weight: 600;
  line-height: 1.18;
  color: var(--text-primary);
}

.service-stage__summary {
  margin: 0;
  max-width: 38rem;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.service-stage__list {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 1rem 0 0;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.service-stage__item {
  position: relative;
  padding-left: 1rem;
  font-size: 0.925rem;
  color: var(--text-primary);
}

.service-stage__item::before {
  content: '+';
  position: absolute;
  left: 0;
  font-family: var(--font-mono);
  color: var(--accent-primary);
}

.service-stage__footer {
  margin-top: 0.5rem;
}

/* Panel swap transition */
.panel-swap-enter-active,
.panel-swap-leave-active {
  transition:
    opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.panel-swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.panel-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* Section 02: Horizontal Product Deck */
.products-deck {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
}

@media (min-width: 64rem) {
  .products-deck {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.product-tile {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: clamp(1.5rem, 3vw, 2rem);
  background-color: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color 180ms ease;
}

.product-tile:hover {
  background-color: var(--bg-canvas);
}

.product-tile__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid var(--border-subtle);
}

.product-tile__code {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.product-tile__category {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.product-tile__name {
  margin: 0;
  font-size: 1.4375rem;
  font-weight: 600;
  line-height: 1.15;
  color: var(--text-primary);
}

.product-tile__tagline {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.product-tile__footer {
  margin-top: auto;
  padding-top: 0.75rem;
}

/* Section 03: Animated Horizontal Timeline */
.timeline-wrap {
  position: relative;
}

.timeline-track {
  display: none;
}

@media (min-width: 64rem) {
  .timeline-track {
    display: block;
    position: absolute;
    top: 0.5625rem;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent-primary) 0%, var(--border-subtle) 100%);
  }
}

.timeline-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.75rem 2rem;
}

@media (min-width: 48rem) {
  .timeline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .timeline-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.timeline-step {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.timeline-step__head {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 0.25rem;
}

.timeline-step__dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 9999px;
  background-color: var(--bg-canvas);
  border: 2px solid var(--accent-primary);
  position: relative;
  z-index: 1;
  flex-shrink: 0;
}

.timeline-step__index {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.timeline-step__duration {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.timeline-step__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.timeline-step__summary {
  margin: 0;
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Closing Dark Editorial Plate */
.closing-section {
  padding-top: 1rem;
  padding-bottom: var(--section-space);
}

.ink-plate {
  padding: clamp(2rem, 5vw, 3.75rem);
  background-color: var(--bg-ink-plate);
  color: var(--text-on-ink);
  border: 1px solid var(--border-ink-plate);
  border-top: 2px solid var(--accent-brand-cyan);
}

.ink-plate__folio {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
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
  margin: 1rem 0 0;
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
