<script setup lang="ts">
interface Props {
  weight?: 'subtle' | 'strong'
  label?: string
  index?: string
}

const props = withDefaults(defineProps<Props>(), {
  weight: 'subtle',
})
</script>

<template>
  <div
    class="editorial-rule"
    :class="props.weight === 'strong' ? 'editorial-rule--strong' : 'editorial-rule--subtle'"
    role="separator"
  >
    <div v-if="props.label || props.index" class="editorial-rule__meta">
      <span class="editorial-rule__mark" aria-hidden="true">+</span>
      <span v-if="props.index" class="editorial-rule__index">{{ props.index }}</span>
      <span v-if="props.label" class="editorial-rule__label">{{ props.label }}</span>
      <span class="editorial-rule__spacer" />
      <span class="editorial-rule__mark" aria-hidden="true">+</span>
    </div>
    <div v-reveal="{ variant: 'line' }" class="editorial-rule__line" aria-hidden="true" />
  </div>
</template>

<style scoped>
.editorial-rule {
  width: 100%;
}

.editorial-rule__meta {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.625rem;
  font-family: var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace);
  font-size: clamp(0.875rem, 1.15vw, 1.0625rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.editorial-rule__mark {
  color: var(--text-muted);
  user-select: none;
}

.editorial-rule__index {
  color: var(--accent-primary);
  font-weight: 600;
}

.editorial-rule__label {
  color: var(--text-primary);
}

.editorial-rule__spacer {
  flex: 1 1 auto;
}

.editorial-rule__line {
  width: 100%;
}

.editorial-rule--subtle .editorial-rule__line {
  border-top: 1px solid var(--border-subtle);
}

.editorial-rule--strong .editorial-rule__line {
  border-top: 2px solid var(--border-strong);
}
</style>
