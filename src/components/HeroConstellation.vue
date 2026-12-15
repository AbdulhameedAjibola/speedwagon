<script setup lang="ts">
interface Props {
  mx?: number
  my?: number
}

const props = withDefaults(defineProps<Props>(), {
  mx: 0,
  my: 0,
})

const CX = 960
const CY = 420
const WHEEL_RADIUS = 162

interface Point {
  x: number
  y: number
}

function polar(radius: number, angleDeg: number, cx = CX, cy = CY): Point {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + radius * Math.sin(rad),
    y: cy - radius * Math.cos(rad),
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
  const medium = angle % 15 === 0 && !major
  const outer = polar(278, angle)
  const inner = polar(major ? 254 : medium ? 264 : 270, angle)
  return { angle, major, x1: outer.x, y1: outer.y, x2: inner.x, y2: inner.y }
})

const bearings = [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => ({
  angle,
  label: angle === 0 ? 'N' : String(angle).padStart(3, '0'),
  ...polar(300, angle),
}))

// Deterministic PRNG so SSR and client markup match identically.
function seeded(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rand = seeded(108)
const stars = Array.from({ length: 92 }, (_, i) => ({
  i,
  x: Number((30 + rand() * 1380).toFixed(1)),
  y: Number((25 + rand() * 790).toFixed(1)),
  r: Number((0.8 + rand() * 1.9).toFixed(2)),
  accent: i % 7 === 0,
  delay: (rand() * 6).toFixed(2),
  duration: (2.6 + rand() * 4.2).toFixed(2),
}))

// Subtle background star-chart constellation links across the full canvas
const starClusters = [
  'M 120 140 L 245 190 L 340 118 L 460 175',
  'M 180 650 L 310 590 L 420 670 L 560 610',
  'M 1220 120 L 1320 190 L 1385 110',
  'M 1260 660 L 1360 610 L 1395 720',
]

const sweepPath = (() => {
  const a = polar(274, -34)
  const b = polar(274, 0)
  return `M ${CX} ${CY} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 274 274 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`
})()

const crosshairs = [
  { x: 140, y: 120 },
  { x: 480, y: 120 },
  { x: 140, y: 720 },
  { x: 480, y: 720 },
  { x: 1320, y: 120 },
  { x: 1320, y: 720 },
]
</script>

<template>
  <div
    class="constellation-bg"
    aria-hidden="true"
    :style="{
      '--mx': props.mx.toFixed(3),
      '--my': props.my.toFixed(3),
    }"
  >
    <div class="constellation-bg__stage">
      <svg
        viewBox="0 0 1440 840"
        preserveAspectRatio="xMidYMid slice"
        class="constellation-bg__svg"
        focusable="false"
      >
        <defs>
          <radialGradient id="compass-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--accent-brand-cyan)" stop-opacity="0.24" />
            <stop offset="55%" stop-color="var(--accent-primary)" stop-opacity="0.08" />
            <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0" />
          </radialGradient>

          <linearGradient id="sweep-fade-bg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0" />
            <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0.28" />
          </linearGradient>

          <linearGradient id="arc-fade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.45" />
            <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0.05" />
          </linearGradient>
        </defs>

        <!-- Subtle celestial glow centered on the compass -->
        <circle :cx="CX" :cy="CY" r="390" fill="url(#compass-aura)" class="aura-pulse" />

        <!-- Full-bleed architectural coordinate guides -->
        <g class="layer layer--guides">
          <line x1="0" :y1="CY" x2="1440" :y2="CY" class="guide-line guide-line--dashed" />
          <line :x1="CX" y1="0" :x2="CX" y2="840" class="guide-line guide-line--dashed" />
          <circle :cx="CX" :cy="CY" r="460" class="guide-ring" />
          <circle :cx="CX" :cy="CY" r="640" class="guide-ring guide-ring--faint" />

          <!-- Star chart constellation lines -->
          <path
            v-for="(d, idx) in starClusters"
            :key="`cluster-${idx}`"
            :d="d"
            class="cluster-line"
          />

          <!-- Registration crosshairs -->
          <g v-for="(c, idx) in crosshairs" :key="`ch-${idx}`" class="crosshair">
            <line :x1="c.x - 6" :y1="c.y" :x2="c.x + 6" :y2="c.y" />
            <line :x1="c.x" :y1="c.y - 6" :x2="c.x" :y2="c.y + 6" />
          </g>
        </g>

        <!-- Deep twinkling star field -->
        <g class="layer layer--stars">
          <circle
            v-for="star in stars"
            :key="star.i"
            :cx="star.x"
            :cy="star.y"
            :r="star.r"
            class="star"
            :class="{ 'star--accent': star.accent }"
            :style="{ animationDelay: `${star.delay}s`, animationDuration: `${star.duration}s` }"
          />
        </g>

        <!-- Outer drifting orbit with twin satellites (CCW) -->
        <g class="layer layer--outer-orbit">
          <g class="spin spin--outer-ccw">
            <circle :cx="CX" :cy="CY" r="365" class="ring ring--outer-orbit" />
            <circle :cx="CX" :cy="CY - 365" r="5" class="satellite" />
            <circle :cx="CX" :cy="CY - 365" r="12" class="satellite-halo" />
            <circle :cx="CX + 365" :cy="CY" r="3.5" class="satellite satellite--muted" />
          </g>
        </g>

        <!-- Bearing labels -->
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
            {{ b.label }}
          </text>
        </g>

        <!-- Compass dial (slow CW) -->
        <g class="layer layer--dial">
          <g class="spin spin--dial">
            <circle :cx="CX" :cy="CY" r="278" class="ring ring--outer" />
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
            <path :d="sweepPath" fill="url(#sweep-fade-bg)" />
            <line :x1="CX" :y1="CY" :x2="CX" :y2="CY - 274" class="sweep-edge" />
          </g>
        </g>

        <!-- Mid orbit with counter-rotating satellites -->
        <g class="layer layer--orbit">
          <g class="spin spin--orbit">
            <circle :cx="CX" :cy="CY" r="218" class="ring ring--orbit" />
            <circle :cx="CX" :cy="CY - 218" r="5.5" class="satellite" />
            <circle :cx="CX" :cy="CY + 218" r="3" class="satellite satellite--muted" />
          </g>
        </g>

        <!-- Main 8-point Speedwagon Wheel & Constellation (CW) -->
        <g class="layer layer--wheel">
          <g class="spin spin--wheel">
            <circle :cx="CX" :cy="CY" :r="WHEEL_RADIUS + 14" class="ring ring--rim-outer" />
            <circle :cx="CX" :cy="CY" :r="WHEEL_RADIUS" class="ring ring--rim" />

            <line
              v-for="n in nodes"
              :key="`spoke-${n.i}`"
              :x1="CX"
              :y1="CY"
              :x2="n.x"
              :y2="n.y"
              class="spoke"
            />

            <path :d="constellationPath" pathLength="1" class="constellation-line" />

            <g v-for="n in nodes" :key="`node-${n.i}`">
              <circle
                :cx="n.x"
                :cy="n.y"
                r="14"
                class="node-halo"
                :style="{ animationDelay: `${(n.i * 0.35).toFixed(2)}s` }"
              />
              <circle :cx="n.x" :cy="n.y" r="11" class="node" />
              <circle
                :cx="n.x"
                :cy="n.y"
                r="5"
                class="node-core"
                :style="{ animationDelay: `${(n.i * 0.35).toFixed(2)}s` }"
              />
            </g>
          </g>
        </g>

        <!-- Counter-rotating inner gyroscope rings (CCW) -->
        <g class="layer layer--inner-gyro">
          <g class="spin spin--inner-ccw">
            <circle :cx="CX" :cy="CY" r="102" class="ring ring--inner-gyro" />
            <circle :cx="CX" :cy="CY" r="76" class="ring ring--inner-dashed" />
            <line :x1="CX" :y1="CY - 102" :x2="CX" :y2="CY - 76" class="inner-tick" />
            <line :x1="CX" :y1="CY + 76" :x2="CX" :y2="CY + 102" class="inner-tick" />
            <line :x1="CX - 102" :y1="CY" :x2="CX - 76" :y2="CY" class="inner-tick" />
            <line :x1="CX + 76" :y1="CY" :x2="CX + 102" :y2="CY" class="inner-tick" />
            <circle :cx="CX" :cy="CY - 102" r="4" class="satellite" />
            <circle :cx="CX" :cy="CY + 102" r="4" class="satellite" />
          </g>
        </g>

        <!-- Counter-rotating hub -->
        <g class="layer layer--hub">
          <g class="spin spin--hub-ccw">
            <circle :cx="CX" :cy="CY" r="42" class="hub-ring" />
            <circle :cx="CX" :cy="CY" r="32" class="hub-orbit" />
            <circle :cx="CX" :cy="CY" r="22" class="hub" />
            <circle :cx="CX" :cy="CY" r="7" class="hub-dot" />
            <circle :cx="CX" :cy="CY - 32" r="2.8" class="hub-dot" />
          </g>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.constellation-bg {
  --mx: 0;
  --my: 0;
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  perspective: 1100px;
}

.constellation-bg__stage {
  width: 100%;
  height: 100%;
  transform: scale(1.04) rotateX(calc(var(--my) * -10deg)) rotateY(calc(var(--mx) * 12deg));
  transition: transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.constellation-bg__svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* Layered pointer parallax */
.layer {
  transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.layer--guides {
  transform: translate(calc(var(--mx) * -6px), calc(var(--my) * -6px));
}

.layer--stars {
  transform: translate(calc(var(--mx) * -14px), calc(var(--my) * -14px));
}

.layer--outer-orbit,
.layer--bearings,
.layer--dial {
  transform: translate(calc(var(--mx) * 6px), calc(var(--my) * 6px));
}

.layer--orbit,
.layer--sweep {
  transform: translate(calc(var(--mx) * 12px), calc(var(--my) * 12px));
}

.layer--wheel {
  transform: translate(calc(var(--mx) * 18px), calc(var(--my) * 18px));
}

.layer--inner-gyro {
  transform: translate(calc(var(--mx) * 24px), calc(var(--my) * 24px));
}

.layer--hub {
  transform: translate(calc(var(--mx) * 30px), calc(var(--my) * 30px));
}

/* Rotations centered on CX=960, CY=420 */
.spin {
  transform-origin: 960px 420px;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.spin--outer-ccw {
  animation-name: rotate-ccw;
  animation-duration: 90s;
}

.spin--dial {
  animation-name: rotate-cw;
  animation-duration: 130s;
}

.spin--sweep {
  animation-name: rotate-cw;
  animation-duration: 8s;
}

.spin--orbit {
  animation-name: rotate-ccw;
  animation-duration: 42s;
}

.spin--wheel {
  animation-name: rotate-cw;
  animation-duration: 58s;
}

.spin--inner-ccw {
  animation-name: rotate-ccw;
  animation-duration: 22s;
}

.spin--hub-ccw {
  animation-name: rotate-ccw;
  animation-duration: 14s;
}

/* Visual styling */
.aura-pulse {
  transform-origin: 960px 420px;
  animation: aura-breathe 7s ease-in-out infinite;
}

.guide-line {
  stroke: var(--border-subtle);
  stroke-width: 1;
  opacity: 0.7;
}

.guide-line--dashed {
  stroke-dasharray: 4 8;
}

.guide-ring {
  fill: none;
  stroke: var(--border-subtle);
  stroke-width: 1;
  opacity: 0.65;
}

.guide-ring--faint {
  stroke-dasharray: 2 10;
  opacity: 0.45;
}

.cluster-line {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1;
  stroke-dasharray: 3 5;
  opacity: 0.35;
}

.crosshair {
  stroke: var(--text-muted);
  stroke-width: 1.2;
  opacity: 0.5;
}

.ring {
  fill: none;
}

.ring--outer-orbit {
  stroke: var(--border-subtle);
  stroke-width: 1;
  stroke-dasharray: 6 10;
}

.ring--outer {
  stroke: var(--border-strong);
  stroke-width: 1.2;
  opacity: 0.65;
}

.ring--orbit {
  stroke: var(--border-strong);
  stroke-width: 1;
  stroke-dasharray: 2 8;
  opacity: 0.55;
}

.ring--rim-outer {
  stroke: var(--border-strong);
  stroke-width: 1.6;
}

.ring--rim {
  stroke: var(--accent-primary);
  stroke-width: 3;
}

.ring--inner-gyro {
  stroke: var(--accent-primary);
  stroke-width: 1.75;
  stroke-dasharray: 24 10 6 10;
  opacity: 0.9;
}

.ring--inner-dashed {
  stroke: var(--border-strong);
  stroke-width: 1.2;
  stroke-dasharray: 3 7;
  opacity: 0.75;
}

.inner-tick {
  stroke: var(--accent-primary);
  stroke-width: 1.75;
}

.tick {
  stroke: var(--text-muted);
  stroke-width: 1;
  opacity: 0.55;
}

.tick--major {
  stroke: var(--text-primary);
  stroke-width: 1.75;
  opacity: 0.9;
}

.bearing {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  fill: var(--text-muted);
}

.bearing--north {
  font-size: 14px;
  font-weight: 700;
  fill: var(--accent-primary);
}

.sweep-edge {
  stroke: var(--accent-primary);
  stroke-width: 1.5;
  opacity: 0.7;
}

.satellite {
  fill: var(--accent-primary);
}

.satellite--muted {
  fill: var(--text-muted);
}

.satellite-halo {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1.25;
  opacity: 0.45;
}

.spoke {
  stroke: var(--border-strong);
  stroke-width: 1.4;
  opacity: 0.8;
}

.constellation-line {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1.35;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  stroke-linejoin: round;
  animation: draw-constellation 8.5s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

.node {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 2;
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
  stroke-width: 1.5;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: halo-ping 2.8s ease-out infinite;
}

.hub-ring {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 2.2;
}

.hub-orbit {
  fill: none;
  stroke: var(--accent-primary);
  stroke-width: 1.25;
  stroke-dasharray: 7 5;
  opacity: 0.85;
}

.hub {
  fill: var(--accent-primary);
}

.hub-dot {
  fill: var(--bg-surface);
}

.star {
  fill: var(--text-primary);
  opacity: 0.25;
  animation-name: twinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.star--accent {
  fill: var(--accent-primary);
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

@keyframes aura-breathe {
  0%,
  100% {
    opacity: 0.8;
    transform: scale(0.96);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.14;
  }
  50% {
    opacity: 0.85;
  }
}

@keyframes halo-ping {
  0% {
    opacity: 0.8;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(2.35);
  }
}

@keyframes core-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  15% {
    transform: scale(1.38);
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
  .aura-pulse,
  .node-core,
  .node-halo,
  .constellation-line {
    animation: none;
  }

  .constellation-line {
    stroke-dashoffset: 0;
    opacity: 0.65;
  }

  .constellation-bg__stage,
  .layer {
    transform: none;
    transition: none;
  }
}
</style>
