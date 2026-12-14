<script setup lang="ts">
import { ref } from 'vue'

const CENTER = 240
const WHEEL_RADIUS = 118

interface Point {
  x: number
  y: number
}

function polar(radius: number, angleDeg: number): Point {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: CENTER + radius * Math.sin(rad),
    y: CENTER - radius * Math.cos(rad),
  }
}

const nodes = Array.from({ length: 8 }, (_, i) => ({ i, ...polar(WHEEL_RADIUS, i * 45) }))

// {8/3} star polygon linking every third node, drawn as one continuous path.
const constellationPath = (() => {
  const order: number[] = []
  let current = 0
  for (let step = 0; step < 8; step += 1) {
    order.push(current)
    current = (current + 3) % 8
  }
  const pts = order.map((idx) => nodes[idx] as Point)
  const [first, ...rest] = pts
  if (!first) return ''
  return `M ${first.x.toFixed(2)} ${first.y.toFixed(2)} ${rest
    .map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ')} Z`
})()

const ticks = Array.from({ length: 72 }, (_, i) => {
  const angle = i * 5
  const major = angle % 45 === 0
  const outer = polar(204, angle)
  const inner = polar(major ? 188 : 197, angle)
  return { angle, major, x1: outer.x, y1: outer.y, x2: inner.x, y2: inner.y }
})

const bearings = [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => ({
  angle,
  label: String(angle).padStart(3, '0'),
  ...polar(222, angle),
}))

// Deterministic star field so server and client render identical markup.
function seeded(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rand = seeded(42)
const stars = Array.from({ length: 46 }, (_, i) => {
  const angle = rand() * 360
  const radius = 140 + rand() * 96
  const p = polar(radius, angle)
  return {
    i,
    x: p.x,
    y: p.y,
    r: 0.6 + rand() * 1.4,
    delay: (rand() * 6).toFixed(2),
    duration: (3 + rand() * 4).toFixed(2),
  }
})

const sweepPath = (() => {
  const a = polar(200, -28)
  const b = polar(200, 0)
  return `M ${CENTER} ${CENTER} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 200 200 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`
})()

const root = ref<HTMLElement | null>(null)

function handlePointerMove(event: PointerEvent): void {
  const el = root.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const mx = (event.clientX - rect.left) / rect.width - 0.5
  const my = (event.clientY - rect.top) / rect.height - 0.5
  el.style.setProperty('--mx', mx.toFixed(3))
  el.style.setProperty('--my', my.toFixed(3))
}

function handlePointerLeave(): void {
  const el = root.value
  if (!el) return
  el.style.setProperty('--mx', '0')
  el.style.setProperty('--my', '0')
}
</script>

<template>
  <div
    ref="root"
    class="constellation"
    aria-hidden="true"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <div class="constellation__stage">
      <svg viewBox="0 0 480 480" class="constellation__svg" focusable="false">
      <defs>
        <linearGradient id="sweep-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0" />
          <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0.22" />
        </linearGradient>
      </defs>

      <!-- Star field (deepest layer) -->
      <g class="layer layer--stars">
        <circle
          v-for="star in stars"
          :key="star.i"
          :cx="star.x"
          :cy="star.y"
          :r="star.r"
          class="star"
          :style="{ animationDelay: `${star.delay}s`, animationDuration: `${star.duration}s` }"
        />
      </g>

      <!-- Bearing labels (static) -->
      <g class="layer layer--bearings">
        <text
          v-for="b in bearings"
          :key="b.angle"
          :x="b.x"
          :y="b.y"
          text-anchor="middle"
          dominant-baseline="middle"
          class="bearing"
          :class="{ 'bearing--north': b.angle === 0 }"
        >
          {{ b.angle === 0 ? 'N' : b.label }}
        </text>
      </g>

      <!-- Compass dial, slow clockwise -->
      <g class="layer layer--dial">
        <g class="spin spin--dial">
          <circle :cx="CENTER" :cy="CENTER" r="204" class="ring ring--outer" />
          <line
            v-for="t in ticks"
            :key="t.angle"
            :x1="t.x1"
            :y1="t.y1"
            :x2="t.x2"
            :y2="t.y2"
            class="tick"
            :class="{ 'tick--major': t.major }"
          />
        </g>
      </g>

      <!-- Radar sweep -->
      <g class="layer layer--sweep">
        <g class="spin spin--sweep">
          <path :d="sweepPath" fill="url(#sweep-fade)" />
          <line :x1="CENTER" :y1="CENTER" :x2="CENTER" y2="40" class="sweep-edge" />
        </g>
      </g>

      <!-- Orbit with satellite, counter-clockwise -->
      <g class="layer layer--orbit">
        <g class="spin spin--orbit">
          <circle :cx="CENTER" :cy="CENTER" r="158" class="ring ring--orbit" />
          <circle :cx="CENTER" cy="82" r="4.5" class="satellite" />
          <circle :cx="CENTER" cy="398" r="2.5" class="satellite satellite--small" />
        </g>
      </g>

      <!-- The wheel: rim, spokes, constellation, nodes -->
      <g class="layer layer--wheel">
        <g class="spin spin--wheel">
          <circle :cx="CENTER" :cy="CENTER" :r="WHEEL_RADIUS + 12" class="ring ring--rim-outer" />
          <circle :cx="CENTER" :cy="CENTER" :r="WHEEL_RADIUS" class="ring ring--rim" />

          <line
            v-for="n in nodes"
            :key="`spoke-${n.i}`"
            :x1="CENTER"
            :y1="CENTER"
            :x2="n.x"
            :y2="n.y"
            class="spoke"
          />

          <path :d="constellationPath" pathLength="1" class="constellation-line" />

          <g v-for="n in nodes" :key="`node-${n.i}`">
            <circle
              :cx="n.x"
              :cy="n.y"
              r="11"
              class="node-halo"
              :style="{ animationDelay: `${(n.i * 0.35).toFixed(2)}s` }"
            />
            <circle :cx="n.x" :cy="n.y" r="9" class="node" />
            <circle
              :cx="n.x"
              :cy="n.y"
              r="4"
              class="node-core"
              :style="{ animationDelay: `${(n.i * 0.35).toFixed(2)}s` }"
            />
          </g>
        </g>
      </g>

      <!-- Counter-rotating inner ring for 3D gyroscope depth -->
      <g class="layer layer--inner-gyro">
        <g class="spin spin--inner-ccw">
          <circle :cx="CENTER" :cy="CENTER" r="76" class="ring ring--inner-gyro" />
          <circle :cx="CENTER" :cy="CENTER" r="56" class="ring ring--inner-dashed" />
          <line :x1="CENTER" :y1="164" :x2="CENTER" :y2="184" class="inner-tick" />
          <line :x1="CENTER" :y1="296" :x2="CENTER" :y2="316" class="inner-tick" />
          <line :x1="164" :y1="CENTER" :x2="184" :y2="CENTER" class="inner-tick" />
          <line :x1="296" :y1="CENTER" :x2="316" :y2="CENTER" class="inner-tick" />
          <circle :cx="CENTER" :cy="164" r="3" class="satellite" />
          <circle :cx="CENTER" :cy="316" r="3" class="satellite" />
        </g>
      </g>

      <!-- Hub (counter-rotating inner detail) -->
      <g class="layer layer--hub">
        <g class="spin spin--hub-ccw">
          <circle :cx="CENTER" :cy="CENTER" r="32" class="hub-ring" />
          <circle :cx="CENTER" :cy="CENTER" r="24" class="hub-orbit" />
          <circle :cx="CENTER" :cy="CENTER" r="18" class="hub" />
          <circle :cx="CENTER" :cy="CENTER" r="5.5" class="hub-dot" />
          <circle :cx="CENTER" :cy="216" r="2.2" class="hub-dot" />
        </g>
      </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.constellation {
  --mx: 0;
  --my: 0;
  position: relative;
  width: 100%;
  max-width: 34rem;
  margin-inline: auto;
  aspect-ratio: 1;
  cursor: crosshair;
  perspective: 900px;
}

.constellation__stage {
  width: 100%;
  height: 100%;
  transform: rotateX(calc(var(--my) * -20deg)) rotateY(calc(var(--mx) * 20deg));
  transition: transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.constellation__svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Pointer parallax: deeper layers move less */
.layer {
  transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.layer--stars {
  transform: translate(calc(var(--mx) * -12px), calc(var(--my) * -12px));
}

.layer--bearings,
.layer--dial {
  transform: translate(calc(var(--mx) * 4px), calc(var(--my) * 4px));
}

.layer--orbit,
.layer--sweep {
  transform: translate(calc(var(--mx) * 9px), calc(var(--my) * 9px));
}

.layer--wheel {
  transform: translate(calc(var(--mx) * 15px), calc(var(--my) * 15px));
}

.layer--inner-gyro {
  transform: translate(calc(var(--mx) * 20px), calc(var(--my) * 20px));
}

.layer--hub {
  transform: translate(calc(var(--mx) * 24px), calc(var(--my) * 24px));
}

/* Rotation groups pivot on the SVG centre */
.spin {
  transform-origin: 240px 240px;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.spin--dial {
  animation-name: rotate-cw;
  animation-duration: 140s;
}

.spin--sweep {
  animation-name: rotate-cw;
  animation-duration: 9s;
}

.spin--orbit {
  animation-name: rotate-ccw;
  animation-duration: 48s;
}

.spin--wheel {
  animation-name: rotate-cw;
  animation-duration: 64s;
}

.spin--inner-ccw {
  animation-name: rotate-ccw;
  animation-duration: 26s;
}

.spin--hub-ccw {
  animation-name: rotate-ccw;
  animation-duration: 18s;
}

.constellation:hover .spin--wheel {
  animation-duration: 18s;
}

.constellation:hover .spin--inner-ccw {
  animation-duration: 10s;
}

.constellation:hover .spin--hub-ccw {
  animation-duration: 7s;
}

.constellation:hover .spin--sweep {
  animation-duration: 4s;
}

/* Shapes */
.ring {
  fill: none;
}

.ring--outer {
  stroke: var(--border-strong);
  stroke-width: 1;
}

.ring--orbit {
  stroke: var(--border-subtle);
  stroke-width: 1;
  stroke-dasharray: 2 7;
}

.ring--rim-outer {
  stroke: var(--border-strong);
  stroke-width: 1.5;
}

.ring--rim {
  stroke: var(--accent-primary);
  stroke-width: 2.5;
}

.ring--inner-gyro {
  stroke: var(--accent-primary);
  stroke-width: 1.5;
  stroke-dasharray: 18 8 4 8;
  opacity: 0.85;
}

.ring--inner-dashed {
  stroke: var(--border-strong);
  stroke-width: 1;
  stroke-dasharray: 3 6;
  opacity: 0.7;
}

.inner-tick {
  stroke: var(--accent-primary);
  stroke-width: 1.5;
}

.hub-orbit {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1;
  stroke-dasharray: 6 4;
  opacity: 0.75;
}

.tick {
  stroke: var(--text-muted);
  stroke-width: 1;
  opacity: 0.55;
}

.tick--major {
  stroke: var(--text-primary);
  stroke-width: 1.5;
  opacity: 1;
}

.bearing {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  fill: var(--text-muted);
}

.bearing--north {
  font-size: 12px;
  font-weight: 600;
  fill: var(--accent-primary);
}

.sweep-edge {
  stroke: var(--accent-primary);
  stroke-width: 1;
  opacity: 0.5;
}

.satellite {
  fill: var(--accent-primary);
}

.satellite--small {
  fill: var(--text-muted);
}

.spoke {
  stroke: var(--border-strong);
  stroke-width: 1.25;
}

.constellation-line {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  stroke-linejoin: round;
  animation: draw-constellation 9s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

.node {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 1.75;
}

.node-core {
  fill: var(--accent-primary);
  transform-box: fill-box;
  transform-origin: center;
  animation: core-pulse 2.8s ease-in-out infinite;
}

.node-halo {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1.25;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: halo-ping 2.8s ease-out infinite;
}

.hub-ring {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 2;
}

.hub {
  fill: var(--accent-primary);
}

.hub-dot {
  fill: var(--bg-surface);
}

.star {
  fill: var(--text-primary);
  opacity: 0.2;
  animation-name: twinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes rotate-cw {
  to {
    transform: rotate(360deg);
  }
}

@keyframes rotate-ccw {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.12;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes halo-ping {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(2.2);
  }
}

@keyframes core-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  15% {
    transform: scale(1.35);
  }
}

@keyframes draw-constellation {
  0% {
    stroke-dashoffset: 1;
    opacity: 1;
  }
  45% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  80% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spin,
  .star,
  .node-core,
  .node-halo,
  .constellation-line {
    animation: none;
  }

  .constellation-line {
    stroke-dashoffset: 0;
    opacity: 0.6;
  }

  .constellation__stage,
  .layer {
    transform: none;
    transition: none;
  }
}
</style>
