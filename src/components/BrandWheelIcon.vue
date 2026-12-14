<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  size?: number
  inverted?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 32,
  inverted: false,
})

const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const

const inkStroke = computed(() => (props.inverted ? '#090A0C' : '#0D0E10'))
const cyanFill = 'var(--accent-brand-cyan, #00C8FF)'
const cyanHighlight = '#7CE8FF'
</script>

<template>
  <svg
    :width="props.size"
    :height="props.size"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    class="brand-wheel-icon shrink-0"
  >
    <!-- Outer structural outline and double cyan rim -->
    <circle cx="50" cy="50" r="39.5" :stroke="inkStroke" stroke-width="5.2" />
    <circle cx="50" cy="50" r="39.2" :stroke="cyanFill" stroke-width="2.3" />

    <!-- Inner cyan rim with white inner bevel highlight -->
    <circle cx="50" cy="50" r="33.8" :stroke="inkStroke" stroke-width="5.6" />
    <circle cx="50" cy="50" r="33.8" :stroke="cyanFill" stroke-width="3.2" />
    <circle cx="50" cy="50" r="31.3" stroke="#FFFFFF" stroke-width="1.35" />

    <!-- 8 tapered spokes -->
    <g v-for="angle in SPOKE_ANGLES" :key="`spoke-${angle}`" :transform="`rotate(${angle} 50 50)`">
      <polygon
        points="46.4,37 53.6,37 52.1,16.5 47.9,16.5"
        :fill="cyanFill"
        :stroke="inkStroke"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <line
        x1="50"
        y1="35.5"
        x2="50"
        y2="18.2"
        :stroke="cyanHighlight"
        stroke-width="1.05"
        stroke-linecap="round"
      />
    </g>

    <!-- 8 perimeter wheel nodes -->
    <g v-for="angle in SPOKE_ANGLES" :key="`node-${angle}`" :transform="`rotate(${angle} 50 50)`">
      <circle
        cx="50"
        cy="12.2"
        r="6.8"
        :fill="cyanFill"
        :stroke="inkStroke"
        stroke-width="2.4"
      />
    </g>

    <!-- Central hub: dark outer frame, crisp white ring, dark inner ring, cyan core -->
    <circle cx="50" cy="50" r="14.5" :fill="inkStroke" />
    <circle cx="50" cy="50" r="12.1" fill="#FFFFFF" />
    <circle cx="50" cy="50" r="9.3" :fill="inkStroke" />
    <circle cx="50" cy="50" r="7.5" :fill="cyanFill" />
  </svg>
</template>
