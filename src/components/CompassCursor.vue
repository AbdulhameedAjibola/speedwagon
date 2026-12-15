<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isActive = ref(false)
const isVisible = ref(false)
const isHovering = ref(false)
const isPressed = ref(false)
const isTextInput = ref(false)

const dotRef = ref<HTMLElement | null>(null)
const ringRef = ref<HTMLElement | null>(null)

let targetX = -100
let targetY = -100
let currentX = -100
let currentY = -100
let rafId = 0

function isInteractiveElement(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return Boolean(
    target.closest('a, button, [role="tab"], [role="button"], label, summary, .clickable'),
  )
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
}

function tick(): void {
  currentX += (targetX - currentX) * 0.22
  currentY += (targetY - currentY) * 0.22

  if (dotRef.value) {
    dotRef.value.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
  }
  if (ringRef.value) {
    ringRef.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
  }

  rafId = window.requestAnimationFrame(tick)
}

function handlePointerMove(event: PointerEvent): void {
  if (event.pointerType !== 'mouse') return
  targetX = event.clientX
  targetY = event.clientY
  if (!isVisible.value) {
    currentX = targetX
    currentY = targetY
    isVisible.value = true
  }
  isTextInput.value = isEditableElement(event.target)
  isHovering.value = !isTextInput.value && isInteractiveElement(event.target)
}

function handlePointerDown(event: PointerEvent): void {
  if (event.pointerType !== 'mouse') return
  isPressed.value = true
}

function handlePointerUp(): void {
  isPressed.value = false
}

function handleMouseLeave(): void {
  isVisible.value = false
  isPressed.value = false
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!supportsFinePointer || prefersReduced) return

  isActive.value = true
  document.documentElement.classList.add('has-compass-cursor')

  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
  window.addEventListener('pointerup', handlePointerUp, { passive: true })
  document.documentElement.addEventListener('mouseleave', handleMouseLeave)

  rafId = window.requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (typeof window === 'undefined') return
  document.documentElement.classList.remove('has-compass-cursor')
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerdown', handlePointerDown)
  window.removeEventListener('pointerup', handlePointerUp)
  document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
  if (rafId) {
    window.cancelAnimationFrame(rafId)
  }
})
</script>

<template>
  <div v-if="isActive" class="compass-cursor-root" aria-hidden="true">
    <!-- Trailing mini compass ring -->
    <div
      ref="ringRef"
      class="compass-cursor__ring"
      :class="{
        'compass-cursor__ring--visible': isVisible && !isTextInput,
        'compass-cursor__ring--hover': isHovering,
        'compass-cursor__ring--pressed': isPressed,
      }"
    >
      <svg viewBox="0 0 44 44" class="compass-cursor__svg" focusable="false">
        <!-- Outer clockwise compass dial -->
        <g class="cc-spin cc-spin--cw">
          <circle cx="22" cy="22" r="18" class="cc-outer" />
          <line x1="22" y1="2" x2="22" y2="7" class="cc-tick cc-tick--north" />
          <line x1="42" y1="22" x2="37" y2="22" class="cc-tick" />
          <line x1="22" y1="42" x2="22" y2="37" class="cc-tick" />
          <line x1="2" y1="22" x2="7" y2="22" class="cc-tick" />
          <circle cx="22" cy="4" r="1.5" class="cc-node" />
          <circle cx="40" cy="22" r="1.2" class="cc-node" />
          <circle cx="22" cy="40" r="1.2" class="cc-node" />
          <circle cx="4" cy="22" r="1.2" class="cc-node" />
        </g>

        <!-- Inner counter-rotating gyroscope ring -->
        <g class="cc-spin cc-spin--ccw">
          <circle cx="22" cy="22" r="11" class="cc-inner" />
          <line x1="15" y1="15" x2="17.5" y2="17.5" class="cc-spoke" />
          <line x1="29" y1="15" x2="26.5" y2="17.5" class="cc-spoke" />
          <line x1="29" y1="29" x2="26.5" y2="26.5" class="cc-spoke" />
          <line x1="15" y1="29" x2="17.5" y2="26.5" class="cc-spoke" />
        </g>
      </svg>
    </div>

    <!-- Exact instant center pinpoint -->
    <div
      ref="dotRef"
      class="compass-cursor__dot"
      :class="{
        'compass-cursor__dot--visible': isVisible && !isTextInput,
        'compass-cursor__dot--hover': isHovering,
      }"
    />
  </div>
</template>

<style scoped>
.compass-cursor-root {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  overflow: hidden;
}

.compass-cursor__ring {
  position: fixed;
  top: -19px;
  left: -19px;
  width: 38px;
  height: 38px;
  opacity: 0;
  transition: opacity 180ms ease;
  will-change: transform, opacity;
}

.compass-cursor__ring--visible {
  opacity: 1;
}

.compass-cursor__svg {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.compass-cursor__ring--hover .compass-cursor__svg {
  transform: scale(1.36);
}

.compass-cursor__ring--pressed .compass-cursor__svg {
  transform: scale(0.86);
}

.compass-cursor__dot {
  position: fixed;
  top: -2.5px;
  left: -2.5px;
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background-color: var(--accent-primary);
  opacity: 0;
  transition:
    opacity 150ms ease,
    background-color 150ms ease;
  will-change: transform;
}

.compass-cursor__dot--visible {
  opacity: 1;
}

.compass-cursor__dot--hover {
  background-color: var(--accent-brand-cyan);
}

.cc-spin {
  transform-origin: 22px 22px;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.cc-spin--cw {
  animation-name: cc-rot-cw;
  animation-duration: 14s;
}

.cc-spin--ccw {
  animation-name: cc-rot-ccw;
  animation-duration: 8s;
}

.compass-cursor__ring--hover .cc-spin--cw {
  animation-duration: 4.5s;
}

.compass-cursor__ring--hover .cc-spin--ccw {
  animation-duration: 3s;
}

.cc-outer {
  fill: none;
  stroke: var(--border-strong);
  stroke-width: 1.1;
  opacity: 0.85;
}

.cc-inner {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1.25;
  stroke-dasharray: 9 4 3 4;
}

.cc-tick {
  stroke: var(--text-primary);
  stroke-width: 1.2;
}

.cc-tick--north {
  stroke: var(--accent-primary);
  stroke-width: 1.6;
}

.cc-spoke {
  stroke: var(--accent-primary);
  stroke-width: 1.1;
  opacity: 0.8;
}

.cc-node {
  fill: var(--accent-primary);
}

@keyframes cc-rot-cw {
  to {
    transform: rotate(360deg);
  }
}

@keyframes cc-rot-ccw {
  to {
    transform: rotate(-360deg);
  }
}
</style>
