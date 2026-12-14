<script setup lang="ts">
import { computed } from 'vue'

export interface MastheadMetaItem {
  label: string
  value: string
}

interface Props {
  folio: string
  title: string
  accentWord?: string
  lead: string
  meta?: readonly MastheadMetaItem[]
}

const props = defineProps<Props>()

const titleSegments = computed(() => {
  if (!props.accentWord) {
    return { before: props.title, accent: '', after: '' }
  }

  const lowerTitle = props.title.toLowerCase()
  const lowerAccent = props.accentWord.toLowerCase()
  const matchIndex = lowerTitle.indexOf(lowerAccent)

  if (matchIndex === -1) {
    return { before: props.title, accent: '', after: '' }
  }

  return {
    before: props.title.slice(0, matchIndex),
    accent: props.title.slice(matchIndex, matchIndex + props.accentWord.length),
    after: props.title.slice(matchIndex + props.accentWord.length),
  }
})
</script>

<template>
  <header class="page-masthead">
    <div class="page-masthead__folio">
      <span class="page-masthead__crosshair" aria-hidden="true">+</span>
      <span class="page-masthead__folio-text">{{ props.folio }}</span>
    </div>

    <div
      class="page-masthead__grid"
      :class="{ 'page-masthead__grid--single': !props.meta || props.meta.length === 0 }"
    >
      <div class="page-masthead__primary">
        <h1 class="page-masthead__title">
          <template v-if="titleSegments.accent">
            {{ titleSegments.before }}<em class="page-masthead__accent">{{ titleSegments.accent }}</em>{{ titleSegments.after }}
          </template>
          <template v-else>
            {{ props.title }}
          </template>
        </h1>
        <p class="page-masthead__lead">
          {{ props.lead }}
        </p>
      </div>

      <dl v-if="props.meta && props.meta.length > 0" class="page-masthead__meta">
        <div v-for="item in props.meta" :key="item.label" class="page-masthead__meta-row">
          <dt class="page-masthead__meta-label">{{ item.label }}</dt>
          <dd class="page-masthead__meta-value">{{ item.value }}</dd>
        </div>
      </dl>
    </div>

    <div class="page-masthead__rule" aria-hidden="true" />
  </header>
</template>

<style scoped>
.page-masthead {
  padding-top: clamp(2.5rem, 5vw, 4.5rem);
  padding-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

.page-masthead__folio {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 1.25rem;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-primary);
  font-variant-numeric: tabular-nums;
}

.page-masthead__crosshair {
  color: var(--text-muted);
}

.page-masthead__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  align-items: end;
}

@media (min-width: 1024px) {
  .page-masthead__grid {
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: 2.5rem;
  }

  .page-masthead__grid--single {
    grid-template-columns: minmax(0, 1fr);
    max-width: 52rem;
  }
}

.page-masthead__title {
  margin: 0;
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: clamp(2.25rem, 5vw, 4.25rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.page-masthead__accent {
  font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.page-masthead__lead {
  margin: 1.25rem 0 0;
  max-width: 40rem;
  font-family: var(--font-sans, 'IBM Plex Sans', system-ui, sans-serif);
  font-size: clamp(1rem, 1.35vw, 1.1875rem);
  line-height: 1.6;
  color: var(--text-secondary);
}

.page-masthead__meta {
  margin: 0;
  border-top: 1px solid var(--border-subtle);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 0.75rem 1.5rem;
  padding-top: 0.875rem;
}

@media (min-width: 1024px) {
  .page-masthead__meta {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    border-top: 1px solid var(--border-subtle);
    padding-top: 0.875rem;
  }
}

.page-masthead__meta-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.page-masthead__meta-label {
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.page-masthead__meta-value {
  margin: 0;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.page-masthead__rule {
  margin-top: clamp(2rem, 4vw, 3rem);
  border-top: 2px solid var(--border-strong);
}
</style>
