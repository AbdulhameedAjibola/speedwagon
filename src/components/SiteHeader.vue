<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Sun, X } from 'lucide-vue-next'
import BrandWheelIcon from '@/components/BrandWheelIcon.vue'
import { useTheme } from '@/composables/useTheme'
import { SITE_CONFIG } from '@/data/site'

const route = useRoute()
const { theme, toggleTheme } = useTheme()

const isDrawerOpen = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

function openDrawer(): void {
  isDrawerOpen.value = true
  nextTick(() => {
    closeButtonRef.value?.focus()
  })
}

function closeDrawer(restoreFocus = true): void {
  if (!isDrawerOpen.value) return
  isDrawerOpen.value = false
  if (restoreFocus) {
    nextTick(() => {
      menuButtonRef.value?.focus()
    })
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isDrawerOpen.value) {
    event.preventDefault()
    closeDrawer(true)
  }
}

watch(
  () => route.fullPath,
  () => {
    closeDrawer(false)
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

function isCurrentRoute(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <header class="site-header">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <!-- Top micro-folio utility bar -->
    <div class="site-header__utility">
      <div class="site-header__container site-header__utility-inner">
        <div class="site-header__folio-group">
          <span class="site-header__folio-brand">{{ SITE_CONFIG.name }}</span>
          <span class="site-header__folio-sep" aria-hidden="true">/</span>
          <span class="site-header__folio-desc">{{ SITE_CONFIG.descriptor }}</span>
        </div>

        <div class="site-header__controls">
          <button
            type="button"
            class="utility-btn"
            :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
          >
            <Sun v-if="theme === 'dark'" :size="14" :stroke-width="1.5" aria-hidden="true" />
            <Moon v-else :size="14" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Primary navigation bar -->
    <div class="site-header__main">
      <div class="site-header__container site-header__main-inner">
        <RouterLink
          to="/"
          class="brand-lockup"
          :aria-current="route.path === '/' ? 'page' : undefined"
        >
          <BrandWheelIcon :size="30" :inverted="theme === 'dark'" />
          <span class="brand-lockup__text">
            <span class="brand-lockup__primary">{{ SITE_CONFIG.wordmarkPrimary }}</span>
            <span class="brand-lockup__secondary">{{ SITE_CONFIG.wordmarkSecondary }}</span>
          </span>
        </RouterLink>

        <nav class="primary-nav" aria-label="Primary navigation">
          <ul class="primary-nav__list">
            <li v-for="link in SITE_CONFIG.navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="primary-nav__link"
                :class="{ 'primary-nav__link--active': isCurrentRoute(link.to) }"
                :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
              >
                <span class="primary-nav__folio" aria-hidden="true">{{ link.folio }}</span>
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <button
          ref="menuButtonRef"
          type="button"
          class="mobile-menu-trigger"
          :aria-expanded="isDrawerOpen"
          aria-controls="mobile-nav-drawer"
          aria-label="Open navigation menu"
          @click="openDrawer"
        >
          <Menu :size="20" :stroke-width="1.5" aria-hidden="true" />
          <span class="mobile-menu-trigger__label">Menu</span>
        </button>
      </div>
    </div>

    <!-- Accessible mobile drawer -->
    <div v-if="isDrawerOpen" class="drawer-backdrop" @click.self="closeDrawer(true)">
      <div
        id="mobile-nav-drawer"
        class="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div class="mobile-drawer__header">
          <span class="mobile-drawer__title">Menu</span>
          <button
            ref="closeButtonRef"
            type="button"
            class="mobile-drawer__close"
            aria-label="Close navigation menu"
            @click="closeDrawer(true)"
          >
            <X :size="20" :stroke-width="1.5" aria-hidden="true" />
          </button>
        </div>

        <nav class="mobile-drawer__nav" aria-label="Mobile navigation links">
          <ul class="mobile-drawer__list">
            <li>
              <RouterLink
                to="/"
                class="mobile-drawer__link"
                :class="{ 'mobile-drawer__link--active': route.path === '/' }"
                :aria-current="route.path === '/' ? 'page' : undefined"
              >
                <span class="mobile-drawer__folio" aria-hidden="true">00</span>
                <span>Home</span>
              </RouterLink>
            </li>
            <li v-for="link in SITE_CONFIG.navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="mobile-drawer__link"
                :class="{ 'mobile-drawer__link--active': isCurrentRoute(link.to) }"
                :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
              >
                <span class="mobile-drawer__folio" aria-hidden="true">{{ link.folio }}</span>
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="mobile-drawer__footer">
          <a :href="`mailto:${SITE_CONFIG.email}`" class="mobile-drawer__email">
            {{ SITE_CONFIG.email }}
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--bg-canvas);
  border-bottom: 1px solid var(--border-subtle);
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0.5rem;
  z-index: 60;
  padding: 0.625rem 1rem;
  background: var(--accent-primary);
  color: var(--accent-primary-fg);
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
}

.skip-link:focus {
  left: 1rem;
}

.site-header__container {
  width: 100%;
  max-width: 90rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2.5rem);
}

.site-header__utility {
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface-subtle);
}

.site-header__utility-inner {
  min-height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.site-header__folio-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  min-width: 0;
}

.site-header__folio-brand {
  color: var(--text-primary);
  font-weight: 500;
  white-space: nowrap;
}

.site-header__folio-sep,
.site-header__folio-desc {
  display: none;
}

@media (min-width: 640px) {
  .site-header__folio-sep,
  .site-header__folio-desc {
    display: inline;
  }
}

.site-header__controls {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.utility-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2rem;
  padding: 0.25rem 0.625rem;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 150ms ease, border-color 150ms ease, background-color 150ms ease;
}

.utility-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-subtle);
  background: var(--bg-surface);
}

.utility-btn--active {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: var(--bg-surface);
}

.site-header__main-inner {
  min-height: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  text-decoration: none;
  color: var(--text-primary);
}

.brand-lockup__text {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  line-height: 1;
}

.brand-lockup__primary {
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-primary);
}

.brand-lockup__secondary {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  color: var(--accent-primary);
}

.primary-nav {
  display: none;
}

@media (min-width: 768px) {
  .primary-nav {
    display: block;
  }
}

.primary-nav__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.primary-nav__link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  min-height: 2.75rem;
  padding: 0.5rem 0.875rem;
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: color 150ms ease, border-color 150ms ease;
}

.primary-nav__link:hover {
  color: var(--text-primary);
}

.primary-nav__link--active {
  color: var(--text-primary);
  border-bottom-color: var(--accent-primary);
}

.primary-nav__folio {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.6875rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.primary-nav__link--active .primary-nav__folio {
  color: var(--accent-primary);
}

.mobile-menu-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

@media (min-width: 768px) {
  .mobile-menu-trigger {
    display: none;
  }
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(9, 10, 12, 0.56);
  display: flex;
  justify-content: flex-end;
}

.mobile-drawer {
  width: min(21rem, 100%);
  height: 100%;
  background: var(--bg-surface);
  border-left: 1px solid var(--border-strong);
  display: flex;
  flex-direction: column;
}

.mobile-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
}

.mobile-drawer__title {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.mobile-drawer__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-primary);
  cursor: pointer;
}

.mobile-drawer__nav {
  flex: 1 1 auto;
  padding: 1rem 1.25rem;
  overflow-y: auto;
}

.mobile-drawer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

.mobile-drawer__link {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
  min-height: 3.25rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
}

.mobile-drawer__link--active {
  color: var(--text-primary);
}

.mobile-drawer__folio {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.75rem;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.mobile-drawer__footer {
  padding: 1.25rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface-subtle);
}

.mobile-drawer__email {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.8125rem;
  color: var(--accent-primary);
  text-decoration: none;
}

.mobile-drawer__email:hover {
  text-decoration: underline;
}
</style>
