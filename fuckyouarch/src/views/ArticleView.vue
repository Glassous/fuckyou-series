<script setup lang="ts">
import { computed, nextTick, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  AppIcon,
  ArticlePage,
  renderMermaid,
  useReviewSite,
} from '@fuckyou/template'
import { MarkdownContent, enhanceCodeBlocks, type Heading } from '@fuckyou/template/markdown'
import {
  flatArticles,
  getArticle,
  getFirstArticle,
  getChapter,
  getNeighbors,
} from '@/content'

const route = useRoute()
const router = useRouter()
const site = useReviewSite()

const slug = computed(() => {
  const param = route.params.pathMatch
  return Array.isArray(param) ? param.join('/') : String(param ?? '')
})

const article = computed(() => getArticle(slug.value))
const isSuper = computed(() => Boolean(article.value?.tags.includes('超重要')))
const isKey = computed(() => Boolean(article.value?.tags.includes('重点')))
const metaTags = computed(() =>
  (article.value?.tags ?? []).filter((tag) => tag !== '超重要'),
)
const chapter = computed(() => getChapter(slug.value.split('/')[0] ?? ''))
const neighbors = computed(() => getNeighbors(slug.value))

const toc = ref<Heading[]>([])
const renderKey = ref(0)
const isDark = computed(() => site.theme.theme.value === 'dark')

function onHeadings(headings: Heading[]) {
  toc.value = headings
}

async function afterRender() {
  await nextTick()
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  const root = document.querySelector<HTMLElement>('.article')
  enhanceCodeBlocks(root)
  await renderMermaid(root, isDark.value)
}

watch(isDark, () => {
  renderKey.value++
})

watch(
  () => [article.value?.slug, renderKey.value, toc.value.length],
  () => {
    void afterRender()
  },
  { immediate: true, flush: 'post' },
)

/** 仅访问章节目录（如 /ch11）时跳到该章第一页 */
watch(
  slug,
  (value) => {
    if (!value || value.includes('/') || getArticle(value)) return
    const first = getFirstArticle(value)
    if (first) void router.replace(`/${first.slug}`)
  },
  { immediate: true },
)

const notFoundSuggestions = computed(() => flatArticles.slice(0, 8))

watchEffect(() => {
  const base = '软件体系结构与设计模式 · 期末复习手册'
  document.title = article.value ? `${article.value.title} · ${base}` : `页面不存在 · ${base}`
})
</script>

<template>
  <ArticlePage
    v-if="article"
    :title="article.title"
    :summary="article.desc"
    :meta="article.tags"
    :headings="toc"
    :read-id="article.slug"
    :words="article.words"
    :prev="
      neighbors.prev ? { title: neighbors.prev.title, to: `/${neighbors.prev.slug}` } : undefined
    "
    :next="
      neighbors.next ? { title: neighbors.next.title, to: `/${neighbors.next.slug}` } : undefined
    "
  >
    <template #eyebrow>
      <nav class="mb-3 flex items-center gap-1.5 text-xs text-muted">
        <RouterLink to="/" class="transition hover:text-accent">总目录</RouterLink>
        <AppIcon name="ChevronRight" class="h-3 w-3" />
        <RouterLink
          v-if="chapter"
          :to="`/${chapter.articles[0]?.slug ?? ''}`"
          class="transition hover:text-accent"
        >
          {{ chapter.label }} {{ chapter.title }}
        </RouterLink>
      </nav>
    </template>

    <template #title-prefix>
      <span
        v-if="isSuper"
        class="inline-flex flex-none text-[var(--c-warn)]"
        title="超重要"
        aria-label="超重要"
      >
        <AppIcon name="Flame" class="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
    </template>

    <template #meta>
      <div v-if="metaTags.length" class="mt-3 flex flex-wrap items-center gap-1.5">
        <span
          v-for="item in metaTags"
          :key="item"
          class="rounded-md border px-2 py-0.5 text-[11px] font-medium"
          :class="
            item === '重点'
              ? isSuper
                ? 'arch-badge-super font-semibold'
                : 'arch-badge-key font-semibold'
              : item === 'Java'
                ? 'arch-badge-java font-semibold'
                : item === '了解'
                  ? 'arch-badge-muted'
                  : 'border-line bg-surface-2 text-muted'
          "
        >
          {{ item }}
        </span>
        <span
          v-if="isSuper && !isKey"
          class="arch-badge-super rounded-md border px-2 py-0.5 text-[11px] font-semibold"
        >
          重点
        </span>
      </div>
    </template>

    <MarkdownContent
      :key="renderKey"
      :source="article.body"
      @headings="onHeadings"
    />
  </ArticlePage>

  <div v-else class="mx-auto max-w-2xl px-4 py-24 text-center sm:px-8">
    <p class="font-mono text-sm text-accent">404</p>
    <h1 class="mt-2 text-2xl font-bold text-ink">找不到这一页</h1>
    <p class="mt-2 text-sm text-muted">路径「/{{ slug }}」不存在，可能是链接输错了。</p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
    >
      <AppIcon name="Compass" class="h-4 w-4" />
      <span>返回总目录</span>
    </RouterLink>
    <ul class="mt-10 space-y-1.5 text-left">
      <li v-for="item in notFoundSuggestions" :key="item.slug">
        <RouterLink
          :to="`/${item.slug}`"
          class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-2 transition hover:bg-surface-2 hover:text-accent"
        >
          <AppIcon name="BookOpen" class="h-4 w-4 text-muted" />
          <span>{{ item.title }}</span>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
