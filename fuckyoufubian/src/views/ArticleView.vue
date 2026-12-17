<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { AppIcon, ArticlePage } from '@fuckyou/template'
import { MarkdownContent, MathText, type Heading } from '@fuckyou/template/markdown'
import {
  articleCount,
  articleNumber,
  exampleCount,
  getArticle,
  neighborsOf,
  readingMinutes,
} from '@/content'
import { getModule } from '@/content/modules'

const route = useRoute()

const id = computed(() => String(route.params.id ?? ''))
const article = computed(() => getArticle(id.value))
const module = computed(() => (article.value ? getModule(article.value.moduleId) : undefined))
const neighbors = computed(() => neighborsOf(id.value))
const related = computed(() =>
  (article.value?.relatedIds ?? [])
    .map((relatedId) => getArticle(relatedId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item)),
)
const minutes = computed(() => (article.value ? readingMinutes(article.value) : 0))
const examples = computed(() => (article.value ? exampleCount(article.value) : 0))
const toc = ref<Heading[]>([])

function onHeadings(headings: Heading[]) {
  toc.value = headings
}

watchEffect(() => {
  const base = '复变函数与积分变换 · 复习手册'
  document.title = article.value ? `${article.value.title} · ${base}` : `页面不存在 · ${base}`
})
</script>

<template>
  <ArticlePage
    v-if="article"
    :title="article.title"
    :summary="article.summary"
    :headings="toc"
    :read-id="article.id"
    :words="article.words"
    :prev="
      neighbors.prev
        ? { title: neighbors.prev.title, to: `/article/${neighbors.prev.id}` }
        : undefined
    "
    :next="
      neighbors.next
        ? { title: neighbors.next.title, to: `/article/${neighbors.next.id}` }
        : undefined
    "
    toc-title="本页目录"
  >
    <template #eyebrow>
      <nav class="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
        <RouterLink to="/" class="transition hover:text-accent">总目录</RouterLink>
        <AppIcon name="ChevronRight" class="h-3 w-3" />
        <span v-if="module">{{ module.numeral }} {{ module.name }}</span>
        <span v-if="module" class="text-line">·</span>
        <span class="font-mono">
          § {{ articleNumber(article.id) }} / {{ articleCount }}
        </span>
      </nav>
    </template>

    <template #meta>
      <div v-if="article.tags.length" class="mt-3 flex flex-wrap gap-1.5">
        <span
          v-for="tag in article.tags"
          :key="tag"
          class="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-muted"
        >
          {{ tag }}
        </span>
      </div>

      <div
        v-if="article.goals.length"
        class="mt-5 rounded-xl border border-line bg-surface p-4 sm:p-5"
      >
        <p class="text-[11px] font-semibold tracking-wider text-muted uppercase">读完能</p>
        <ul class="mt-2.5 space-y-1.5">
          <li
            v-for="(goal, index) in article.goals"
            :key="index"
            class="flex gap-2.5 text-[14px] leading-[1.8] text-ink-2"
          >
            <span class="mt-[3px] shrink-0 font-mono text-[10px] text-accent">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <span class="min-w-0"><MathText :text="goal" /></span>
          </li>
        </ul>
      </div>
    </template>

    <MarkdownContent :source="article.body" @headings="onHeadings" />

    <template #footer-meta>
      {{ examples }} 例 · 约 {{ minutes }} 分钟 · {{ article.words }} 字
    </template>

    <template v-if="related.length" #after>
      <section class="border-t border-line pt-6">
        <h2 class="text-sm font-bold text-ink">相关讲义</h2>
        <div class="mt-3 grid gap-3 sm:grid-cols-2">
          <RouterLink
            v-for="item in related"
            :key="item.id"
            :to="`/article/${item.id}`"
            class="card card-hover group flex flex-col p-4"
          >
            <span class="font-mono text-[11px] text-muted">
              § {{ articleNumber(item.id) }}
            </span>
            <span class="mt-1 text-sm font-semibold text-ink transition group-hover:text-accent">
              {{ item.title }}
            </span>
          </RouterLink>
        </div>
      </section>
    </template>
  </ArticlePage>

  <div v-else class="mx-auto max-w-2xl px-4 py-24 text-center sm:px-8">
    <p class="font-mono text-sm text-accent">404</p>
    <h1 class="mt-2 text-2xl font-bold text-ink">这一篇不在手册里</h1>
    <p class="mt-2 text-sm text-muted">
      链接可能已经失效。回到总目录，从 {{ articleCount }} 篇里重新选一篇。
    </p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
    >
      <AppIcon name="Compass" class="h-4 w-4" />
      <span>返回总目录</span>
    </RouterLink>
  </div>
</template>
