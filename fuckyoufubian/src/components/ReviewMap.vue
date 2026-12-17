<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useReviewSite } from '@fuckyou/template'
import { articles, articleNumber, exampleCount, readingMinutes } from '@/content'
import { getModule, modules } from '@/content/modules'

/**
 * 复习地图：把阅读顺序放进复平面。
 * 从原点出发的阿基米德螺线，半径随进度增大——越往后，内容离起点越远。
 */
const VIEW_W = 540
const VIEW_H = 410
const CX = 270
const CY = 205
const R_START = 40
const R_END = 168
const T_START = -0.45 * Math.PI
const T_END = 2.4 * Math.PI
const K = (R_END - R_START) / (T_END - T_START)

const SAMPLES = 720
const samples = Array.from({ length: SAMPLES + 1 }, (_, i) => {
  const theta = T_START + ((T_END - T_START) * i) / SAMPLES
  const radius = R_START + K * (theta - T_START)
  return {
    theta,
    radius,
    x: CX + radius * Math.cos(theta),
    y: CY - radius * Math.sin(theta),
  }
})

const cumulative: number[] = [0]
for (let i = 1; i < samples.length; i += 1) {
  cumulative.push(
    cumulative[i - 1]! +
      Math.hypot(samples[i]!.x - samples[i - 1]!.x, samples[i]!.y - samples[i - 1]!.y),
  )
}
const totalLength = cumulative[cumulative.length - 1]!

function atFraction(fraction: number) {
  const target = fraction * totalLength
  let i = 1
  while (i < cumulative.length - 1 && cumulative[i]! < target) i += 1
  return samples[i]!
}

const spiralPath = samples
  .filter((_, i) => i % 3 === 0)
  .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
  .join(' ')

const points = articles.map((article, index) => {
  const point = atFraction(index / Math.max(1, articles.length - 1))
  return { article, index, ...point }
})

const moduleBadges = computed(() => {
  const groups = new Map<string, (typeof points)[number][]>()
  for (const point of points) {
    const list = groups.get(point.article.moduleId) ?? []
    list.push(point)
    groups.set(point.article.moduleId, list)
  }

  return modules
    .filter((meta) => groups.has(meta.id))
    .map((meta) => {
      const list = groups.get(meta.id)!
      const mid = list[Math.floor((list.length - 1) / 2)]!
      const radius = mid.radius + 14
      return {
        id: meta.id,
        numeral: meta.numeral,
        x: CX + radius * Math.cos(mid.theta),
        y: CY - radius * Math.sin(mid.theta) + 3,
      }
    })
})

const site = useReviewSite()
const router = useRouter()
const isVisited = site.progress.isRead
const visitedCount = computed(() => articles.filter((article) => isVisited(article.id)).length)
const hovered = ref<number | null>(null)
const active = computed(() => (hovered.value === null ? null : points[hovered.value]))

function enter(index: number) {
  hovered.value = index
}

function leave() {
  hovered.value = null
}

function go(id: string) {
  void router.push(`/article/${id}`)
}
</script>

<template>
  <div class="relative">
    <div class="relative overflow-hidden rounded-lg border border-line bg-surface">
      <svg
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        class="block w-full"
        role="group"
        aria-label="按阅读顺序排列的知识点地图"
      >
        <defs>
          <marker
            id="map-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L8,4 L0,8 z" class="map-arrow-head" />
          </marker>
        </defs>

        <line class="map-axis" x1="40" :y1="CY" x2="510" :y2="CY" marker-end="url(#map-arrow)" />
        <line class="map-axis" :x1="CX" y1="374" :x2="CX" y2="32" marker-end="url(#map-arrow)" />
        <text class="map-axis-label" x="514" :y="CY + 3.5">RE</text>
        <text class="map-axis-label" :x="CX - 5" y="40" text-anchor="end">IM</text>
        <circle :cx="CX" :cy="CY" r="1.8" class="map-origin" />

        <path class="map-path" :d="spiralPath" />

        <line
          v-if="active"
          :x1="CX"
          :y1="CY"
          :x2="active.x"
          :y2="active.y"
          stroke="var(--accent)"
          stroke-opacity="0.45"
          stroke-width="1"
          stroke-dasharray="2 4"
        />

        <text
          v-for="badge in moduleBadges"
          :key="badge.id"
          class="map-num"
          :x="badge.x"
          :y="badge.y"
          text-anchor="middle"
        >
          {{ badge.numeral }}
        </text>

        <a
          v-for="point in points"
          :key="point.article.id"
          :href="`#/article/${point.article.id}`"
          class="map-group"
          :data-active="hovered === point.index"
          :aria-label="`${articleNumber(point.article.id)} ${point.article.title}`"
          @click.prevent="go(point.article.id)"
          @mouseenter="enter(point.index)"
          @mouseleave="leave"
          @focus="enter(point.index)"
          @blur="leave"
        >
          <circle :cx="point.x" :cy="point.y" r="10.5" class="map-hit" />
          <circle
            :cx="point.x"
            :cy="point.y"
            r="3.6"
            class="map-dot"
            :data-visited="isVisited(point.article.id) ? 'true' : 'false'"
          />
          <circle :cx="point.x" :cy="point.y" r="8" class="map-ring" />
        </a>
      </svg>
    </div>

    <div class="mt-3 flex flex-wrap gap-x-4 gap-y-1">
      <span v-for="mod in modules" :key="mod.id" class="flex items-baseline gap-1.5">
        <span class="font-mono text-[10px] leading-none text-accent">{{ mod.numeral }}</span>
        <span class="text-[11px] leading-none text-muted">{{ mod.name }}</span>
      </span>
    </div>

    <div class="mt-3 flex min-h-[2.75rem] items-baseline gap-3 border-t border-line pt-2.5">
      <span class="shrink-0 font-mono text-[10px] text-accent">
        {{ active ? articleNumber(active.article.id) : '—' }}
      </span>
      <span class="min-w-0 flex-1 text-sm font-medium text-ink">
        {{ active ? active.article.title : '悬停查看知识点，点击进入讲义' }}
      </span>
      <span class="hidden shrink-0 text-[11px] text-muted sm:inline">
        <template v-if="active">
          {{ getModule(active.article.moduleId).numeral }}
          {{ getModule(active.article.moduleId).name }} ·
          {{ exampleCount(active.article) }} 例 · {{ readingMinutes(active.article) }} min
        </template>
        <template v-else>已读 {{ visitedCount }} / {{ articles.length }}</template>
      </span>
    </div>
  </div>
</template>

<style scoped>
.map-axis {
  fill: none;
  stroke: var(--line);
  stroke-width: 1;
}
.map-axis-label {
  fill: var(--muted);
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
}
.map-origin {
  fill: var(--muted);
}
.map-arrow-head {
  fill: var(--muted);
  opacity: 0.55;
}
.map-path {
  fill: none;
  stroke: var(--line);
  stroke-width: 1.6;
  stroke-dasharray: 2 5;
  stroke-linecap: round;
}
.map-num {
  fill: var(--muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
.map-group {
  cursor: pointer;
  outline: none;
}
.map-hit {
  fill: transparent;
}
.map-dot {
  fill: var(--surface);
  stroke: var(--muted);
  stroke-width: 1.6;
  transition:
    fill 0.16s ease,
    stroke 0.16s ease;
}
.map-dot[data-visited='true'] {
  fill: var(--accent);
  stroke: var(--accent);
}
.map-ring {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.4;
  opacity: 0;
  transition: opacity 0.15s ease;
}
.map-group[data-active='true'] .map-ring,
.map-group:focus-visible .map-ring {
  opacity: 0.55;
}
.map-group[data-active='true'] .map-dot {
  stroke: var(--accent-ink);
}
</style>
