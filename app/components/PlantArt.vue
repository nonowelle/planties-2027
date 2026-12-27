<script setup lang="ts">
// A drawing of a potted plant, shown when there is no photo and as decoration.
// `seed` varies the pot, the direction and the leaves, so neighbours don't look the same.
const { family, seed = 0 } = defineProps<{ family: PlantFamily, seed?: number }>()

const POTS = [
  { base: '#e2704f', shade: '#c4573a' },
  { base: '#fffdf4', shade: '#dfe3d3' },
  { base: '#3f66d9', shade: '#2f4fb3' },
]
const pot = computed(() => POTS[seed % POTS.length]!)

const LEAF = 'M0 0C-48-28-46-104 0-150C46-104 48-28 0 0Z'
const HALF_LEAF = 'M0 0C48-28 46-104 0-150Z'

const leaves = [
  { x: 200, y: 330, turn: -78, size: 0.95 },
  { x: 200, y: 330, turn: 78, size: 0.95 },
  { x: 196, y: 290, turn: -48, size: 1.15 },
  { x: 204, y: 290, turn: 50, size: 1.15 },
  { x: 198, y: 230, turn: -24, size: 1.05 },
  { x: 202, y: 240, turn: 22, size: 1.15 },
]
const roundLeaves = [
  { x: 95, y: 260, r: 42 }, { x: 305, y: 250, r: 44 }, { x: 130, y: 165, r: 46 },
  { x: 275, y: 150, r: 48 }, { x: 200, y: 105, r: 44 }, { x: 165, y: 270, r: 34 }, { x: 238, y: 240, r: 38 },
]
const blooms = [
  { x: 115, y: 205, size: 0.85 }, { x: 290, y: 180, size: 0.95 }, { x: 200, y: 110, size: 1.15 },
]

// Palm fronds: small leaves on both sides of a curved stem, joined into one path.
const fronds = [-150, -112, -60, 0, 58, 108, 150].map((reach, index) => {
  const tip = { x: 200 + reach, y: 70 + Math.abs(reach) * 1.05 }
  const bend = { x: 200 + reach * 0.35, y: 60 + Math.abs(reach) * 0.3 }
  const at = (t: number) => ({
    x: (1 - t) ** 2 * 200 + 2 * t * (1 - t) * bend.x + t ** 2 * tip.x,
    y: (1 - t) ** 2 * 355 + 2 * t * (1 - t) * bend.y + t ** 2 * tip.y,
  })
  let path = ''
  for (let step = 7; step <= 20; step++) {
    const from = at(step / 20)
    const before = at(step / 20 - 0.05)
    const direction = Math.atan2(from.y - before.y, from.x - before.x)
    const length = 58 * Math.sin(Math.PI * (step / 20) * 0.85) + 8
    for (const side of [-0.75, 0.75]) {
      const point = (angle: number, distance: number) =>
        `${(from.x + Math.cos(angle) * distance).toFixed(1)} ${(from.y + Math.sin(angle) * distance).toFixed(1)}`
      const angle = direction + side
      path += `M${point(0, 0)}Q${point(angle - 0.25, length * 0.5)} ${point(angle, length)}Q${point(angle + 0.25, length * 0.5)} ${point(0, 0)}Z`
    }
  }
  return {
    path,
    stem: `M200 355Q${bend.x.toFixed(1)} ${bend.y.toFixed(1)} ${tip.x.toFixed(1)} ${tip.y.toFixed(1)}`,
    color: index % 2 ? '#2f8f4e' : '#1f7340',
  }
})
</script>

<template>
  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g :transform="seed % 2 ? 'translate(400 0) scale(-1 1)' : undefined">
      <g v-if="family === 'Cacti'">
        <g fill="none" stroke="#2f8f4e" stroke-width="46" stroke-linecap="round">
          <path d="M165 290H122Q98 290 98 266V222" />
          <path d="M235 245H280Q304 245 304 221V176" stroke="#1f7340" />
        </g>
        <rect x="145" y="105" width="110" height="265" rx="55" fill="#2f8f4e" />
        <path d="M205 105Q255 108 255 160V370H205Z" fill="#1f7340" />
        <path d="M172 150V340M200 135V340M228 150V340M98 225V262M304 180V216" fill="none" stroke="#8fd98a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 17" />
        <g fill="#ff6f91">
          <ellipse v-for="turn in [-60, -20, 20, 60]" :key="turn" cx="200" cy="88" rx="13" ry="27" :transform="`rotate(${turn} 200 110)`" />
        </g>
        <circle cx="200" cy="102" r="10" fill="#ffd04a" />
      </g>

      <g v-else-if="family === 'Palm'">
        <g v-for="frond in fronds" :key="frond.stem">
          <path :d="frond.stem" fill="none" stroke="#6b8f3a" stroke-width="6" />
          <path :d="frond.path" :fill="frond.color" />
        </g>
      </g>

      <g v-else-if="family === 'Flower'">
        <path d="M200 360Q190 270 115 205M200 360Q215 260 290 180M200 360V110" fill="none" stroke="#1f7340" stroke-width="8" />
        <path :d="LEAF" fill="#2f8f4e" transform="translate(198 350) rotate(-62) scale(.85)" />
        <path :d="LEAF" fill="#1f7340" transform="translate(202 350) rotate(62) scale(.85)" />
        <g v-for="bloom in blooms" :key="bloom.x" :transform="`translate(${bloom.x} ${bloom.y}) scale(${bloom.size})`">
          <ellipse v-for="petal in 8" :key="petal" cy="-36" rx="18" ry="32" :fill="petal % 2 ? '#f0496b' : '#ff7a93'" :transform="`rotate(${petal * 45})`" />
          <circle r="19" fill="#ffd04a" />
        </g>
      </g>

      <g v-else-if="seed % 2">
        <path v-for="leaf in roundLeaves" :key="leaf.x" :d="`M200 360Q200 ${leaf.y + 40} ${leaf.x} ${leaf.y}`" fill="none" stroke="#6b8f3a" stroke-width="5" />
        <g v-for="(leaf, index) in roundLeaves" :key="leaf.x">
          <circle :cx="leaf.x" :cy="leaf.y" :r="leaf.r" :fill="index % 2 ? '#2f8f4e' : '#1f7340'" />
          <circle :cx="leaf.x" :cy="leaf.y - 6" r="5" fill="#b5eaa0" />
        </g>
      </g>

      <g v-else>
        <path d="M200 360V210" stroke="#6b8f3a" stroke-width="9" />
        <g v-for="leaf in leaves" :key="leaf.turn" :transform="`translate(${leaf.x} ${leaf.y}) rotate(${leaf.turn}) scale(${leaf.size})`">
          <path :d="LEAF" fill="#1f7340" />
          <path :d="HALF_LEAF" fill="#2f8f4e" />
          <path d="M0 0V-128" stroke="#8fd98a" stroke-width="3" />
        </g>
      </g>
    </g>

    <path d="M138 372H262L247 500H153Z" :fill="pot.base" />
    <path d="M214 372H262L247 500H206Z" :fill="pot.shade" />
    <rect x="126" y="346" width="148" height="34" rx="9" :fill="pot.base" />
    <path d="M214 346H265Q274 346 274 355V371Q274 380 265 380H214Z" :fill="pot.shade" />
  </svg>
</template>
