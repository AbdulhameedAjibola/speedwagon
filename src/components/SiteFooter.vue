<script setup lang="ts">
import { RouterLink } from 'vue-router'
import logoFullUrl from '@/assets/brand/speedwagon-logo-full.jpg'
import { SERVICES } from '@/data/capabilities'
import { SITE_CONFIG } from '@/data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__container">
      <div class="site-footer__grid">
        <!-- Brand specimen plate (5 cols on desktop) -->
        <div class="site-footer__brand-col">
          <div class="specimen-plate">
            <div class="specimen-plate__media">
              <img
                :src="logoFullUrl"
                alt="Speedwagon Labs logo"
                width="360"
                height="202"
                loading="lazy"
                decoding="async"
                class="specimen-plate__img"
              />
            </div>
          </div>

          <p class="site-footer__tagline">
            {{ SITE_CONFIG.tagline }}
          </p>

          <dl class="site-footer__contact">
            <div class="site-footer__contact-row">
              <dt>Direct email</dt>
              <dd>
                <a :href="`mailto:${SITE_CONFIG.email}`" class="site-footer__email">
                  {{ SITE_CONFIG.email }}
                </a>
              </dd>
            </div>
            <div class="site-footer__contact-row">
              <dt>Delivery</dt>
              <dd>{{ SITE_CONFIG.location }}</dd>
            </div>
            <div class="site-footer__contact-row">
              <dt>Response</dt>
              <dd>{{ SITE_CONFIG.responseWindow }}</dd>
            </div>
          </dl>
        </div>

        <!-- Navigation column (3 cols on desktop) -->
        <div class="site-footer__nav-col">
          <h2 class="site-footer__heading">Navigation</h2>
          <ul class="site-footer__list">
            <li>
              <RouterLink to="/" class="site-footer__link">
                <span class="site-footer__idx" aria-hidden="true">00</span>
                <span>Home</span>
              </RouterLink>
            </li>
            <li v-for="link in SITE_CONFIG.navLinks" :key="link.to">
              <RouterLink :to="link.to" class="site-footer__link">
                <span class="site-footer__idx" aria-hidden="true">{{ link.folio }}</span>
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Services column (4 cols on desktop) -->
        <div class="site-footer__cap-col">
          <h2 class="site-footer__heading">Services</h2>
          <ul class="site-footer__list">
            <li v-for="service in SERVICES" :key="service.id">
              <RouterLink :to="`/services#${service.id}`" class="site-footer__link">
                <span class="site-footer__idx" aria-hidden="true">{{ service.index }}</span>
                <span>{{ service.shortTitle }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="site-footer__colophon">
        <p class="site-footer__copyright">
          &copy; {{ SITE_CONFIG.establishedYear }} {{ SITE_CONFIG.legalName }}. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: clamp(4rem, 8vw, 7rem);
  border-top: 2px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
}

.site-footer__container {
  width: 100%;
  max-width: 90rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2.5rem);
  padding-top: clamp(2.5rem, 5vw, 4rem);
  padding-bottom: 2rem;
}

.site-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .site-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .site-footer__brand-col {
    grid-column: span 2;
  }
}

@media (min-width: 1024px) {
  .site-footer__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 2rem;
  }

  .site-footer__brand-col {
    grid-column: span 5;
  }

  .site-footer__nav-col {
    grid-column: span 3;
  }

  .site-footer__cap-col {
    grid-column: span 4;
  }
}

.specimen-plate {
  border: 1px solid var(--border-strong);
  background: #090a0c;
  color: #f4f3ee;
  max-width: 24rem;
}

.specimen-plate__bar {
  display: flex;
  justify-content: space-between;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid rgba(244, 243, 238, 0.14);
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: #858b98;
}

.specimen-plate__media {
  padding: 0.75rem 1rem;
  background: #000000;
}

.specimen-plate__img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.site-footer__tagline {
  margin: 1.25rem 0 0;
  max-width: 24rem;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.site-footer__contact {
  margin: 1.25rem 0 0;
  max-width: 24rem;
  border-top: 1px solid var(--border-subtle);
}

.site-footer__contact-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.8125rem;
}

.site-footer__contact-row dt {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.site-footer__contact-row dd {
  margin: 0;
  color: var(--text-primary);
  text-align: right;
}

.site-footer__email {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  color: var(--accent-primary);
  text-decoration: none;
}

.site-footer__email:hover {
  text-decoration: underline;
}

.site-footer__heading {
  margin: 0 0 1rem;
  padding-bottom: 0.625rem;
  border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.725rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.site-footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

.site-footer__link {
  display: flex;
  align-items: baseline;
  gap: 0.625rem;
  padding: 0.45rem 0;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 150ms ease;
}

.site-footer__link:hover {
  color: var(--accent-primary);
}

.site-footer__idx {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.7rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.site-footer__colophon {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem 1.5rem;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.725rem;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.site-footer__copyright {
  margin: 0;
}
</style>
