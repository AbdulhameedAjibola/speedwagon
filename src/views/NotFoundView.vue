<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { usePageSeo } from '@/composables/usePageSeo'
import { SITE_CONFIG } from '@/data/site'

usePageSeo({
  path: SITE_CONFIG.routeMeta['not-found'].path,
  title: SITE_CONFIG.routeMeta['not-found'].title,
  description: SITE_CONFIG.routeMeta['not-found'].description,
  noindex: true,
})

const recoveryLinks = [
  {
    index: '00',
    label: 'Return to homepage',
    detail: 'Overview of Speedwagon Labs, our services, and in-house products.',
    to: '/',
  },
  {
    index: '01',
    label: 'Browse our services',
    detail: 'Custom software, SaaS builds, APIs, dedicated engineering, and advisory.',
    to: '/services',
  },
  {
    index: '02',
    label: 'Explore our products',
    detail: 'Levo nutrition tracking, Property Management, and Expense Tracking.',
    to: '/products',
  },
  {
    index: '03',
    label: 'Get in touch',
    detail: 'Start a project conversation or ask about one of our products.',
    to: '/contact',
  },
] as const
</script>

<template>
  <section class="not-found-view" aria-labelledby="not-found-heading">
    <div class="swiss-container">
      <div class="not-found__folio">
        <span class="not-found__crosshair" aria-hidden="true">+</span>
        <span>ERR. 404 / ROUTE NOT FOUND</span>
      </div>

      <div class="not-found__grid">
        <div class="not-found__code-col" aria-hidden="true">
          <span class="not-found__numeral">404</span>
        </div>

        <div class="not-found__copy-col">
          <h1 id="not-found-heading" class="not-found__title">
            This page could not be <em class="font-editorial italic">found.</em>
          </h1>
          <p class="not-found__lead">
            The address you requested does not match an active route on Speedwagon Labs, or the page
            has moved. Use the index below to return to an available section.
          </p>

          <nav aria-label="Recovery navigation" class="not-found__nav">
            <ol class="recovery-list">
              <li v-for="item in recoveryLinks" :key="item.to" class="recovery-item">
                <RouterLink :to="item.to" class="recovery-link">
                  <span class="recovery-link__index">{{ item.index }}</span>
                  <span class="recovery-link__body">
                    <span class="recovery-link__label">{{ item.label }}</span>
                    <span class="recovery-link__detail">{{ item.detail }}</span>
                  </span>
                  <ArrowUpRight
                    :size="16"
                    :stroke-width="1.6"
                    class="recovery-link__arrow"
                    aria-hidden="true"
                  />
                </RouterLink>
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found-view {
  padding-block: clamp(3rem, 7vw, 6rem);
}

.not-found__folio {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding-bottom: 1rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
  border-bottom: 2px solid var(--border-strong);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.not-found__crosshair {
  color: var(--text-muted);
}

.not-found__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem 3rem;
  align-items: start;
}

@media (min-width: 64rem) {
  .not-found__grid {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  }
}

.not-found__numeral {
  display: block;
  font-family: var(--font-mono);
  font-size: clamp(4rem, 11vw, 8.5rem);
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.04em;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.not-found__title {
  margin: 0;
  font-size: var(--text-page-title);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.not-found__lead {
  margin: 1.25rem 0 0;
  max-width: 38rem;
  font-size: var(--text-lead);
  line-height: 1.58;
  color: var(--text-secondary);
}

.not-found__nav {
  margin-top: clamp(2rem, 4vw, 2.75rem);
}

.recovery-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-strong);
}

.recovery-item {
  border-bottom: 1px solid var(--border-subtle);
}

.recovery-link {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 1rem;
  min-height: 3.5rem;
  padding: 1rem 0.75rem;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

.recovery-link:hover {
  background-color: var(--bg-surface);
}

.recovery-link__index {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.recovery-link__body {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.recovery-link__label {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.recovery-link__detail {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.recovery-link__arrow {
  color: var(--text-muted);
  align-self: center;
  transition: color var(--duration-fast) var(--ease-standard);
}

.recovery-link:hover .recovery-link__arrow {
  color: var(--accent-primary);
}
</style>
