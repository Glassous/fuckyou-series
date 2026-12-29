<script setup lang="ts">
import { computed, useSlots, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import AppIcon from '../shell/AppIcon.vue'
import ArticleToc from './ArticleToc.vue'
import TocHeadingText from './TocHeadingText.vue'
import { isHashOnlyHref, jumpToHeading } from './heading'
import type { PageLink, TocHeading } from './types'

const props = withDefaults(
  defineProps<{
    title: string
    summary?: string
    eyebrow?: string
    meta?: string[]
    headings?: TocHeading[]
    /** Reading-progress id; also enables the read toggle. */
    readId?: string
    /** Optional reading length shown next to the read toggle. */
    words?: number | string
    prev?: PageLink
    next?: PageLink
    backTo?: PageLink
    showToc?: boolean
    showRead?: boolean
    tocTitle?: string
  }>(),
  {
    headings: () => [],
    meta: () => [],
    showToc: true,
    showRead: true,
    tocTitle: '本页目录',
  },
)

const site = useReviewSite()
const router = useRouter()
const slots = useSlots()

const canRead = computed(
  () => site.progressEnabled && props.showRead && Boolean(props.readId),
)
const isRead = computed(() =>
  props.readId && site.progressEnabled ? site.progress.isRead(props.readId) : false,
)
const hasAside = computed(
  () =>
    (props.showToc !== false && props.headings.length > 1) ||
    Boolean(slots.aside),
)
const showHeadings = computed(
  () => props.showToc !== false && props.headings.length > 1,
)

watch(
  () => props.readId,
  (id) => {
    if (id && site.progressEnabled && site.progress.markOnVisit) {
      site.progress.markRead(id)
    }
  },
  { immediate: true },
)

function onContentClick(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }
  const anchor = (event.target as HTMLElement | null)?.closest('a')
  if (!anchor || anchor.hasAttribute('target')) return
  const href = anchor.getAttribute('href')
  if (!href) return

  const headingId = isHashOnlyHref(href)
  if (headingId) {
    event.preventDefault()
    jumpToHeading(headingId, router)
    return
  }

  if (!href.startsWith('/')) return
  event.preventDefault()
  void router.push(href)
}

function jump(id: string) {
  jumpToHeading(id, router)
}
</script>

<template>
  <div class="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 sm:py-10">
    <div class="flex gap-8 xl:gap-10">
      <div class="min-w-0 flex-1">
        <nav v-if="props.backTo" class="mb-3 flex items-center gap-1.5 text-xs text-muted">
          <RouterLink :to="props.backTo.to" class="transition hover:text-accent">
            {{ props.backTo.title }}
          </RouterLink>
          <AppIcon name="ChevronRight" class="h-3 w-3" />
        </nav>

        <header class="mb-8">
          <slot name="eyebrow">
            <p
              v-if="props.eyebrow"
              class="mb-2 font-mono text-[calc(11px*var(--font-scale,1))] font-medium tracking-wider text-accent uppercase"
            >
              {{ props.eyebrow }}
            </p>
          </slot>

          <h1
            class="flex items-center gap-2 text-2xl font-bold tracking-tight text-ink sm:text-[calc(28px*var(--font-scale,1))] sm:leading-tight"
          >
            <slot name="title-prefix" />
            <span>{{ props.title }}</span>
          </h1>

          <slot name="summary">
            <p v-if="props.summary" class="mt-2 text-[calc(15px*var(--font-scale,1))] leading-relaxed text-muted">
              {{ props.summary }}
            </p>
          </slot>

          <slot name="meta">
            <div v-if="props.meta.length" class="mt-3 flex flex-wrap gap-1.5">
              <span
                v-for="item in props.meta"
                :key="item"
                class="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[calc(11px*var(--font-scale,1))] font-medium text-muted"
              >
                {{ item }}
              </span>
            </div>
          </slot>
        </header>

        <details v-if="showHeadings" class="fold mb-6 xl:hidden">
          <summary>
            <span class="fold-chevron" />
            <span>{{ props.tocTitle }}</span>
          </summary>
          <div class="fold-body">
            <ul class="space-y-1">
              <li v-for="heading in props.headings" :key="heading.id">
                <a
                  :href="`#${heading.id}`"
                  class="block py-0.5 text-sm text-muted hover:text-accent"
                  :class="heading.level === 3 ? 'pl-4' : ''"
                  @click.prevent="jump(heading.id)"
                >
                  <TocHeadingText :text="heading.text" />
                </a>
              </li>
            </ul>
          </div>
        </details>

        <article class="article" @click="onContentClick">
          <slot />
        </article>

        <div v-if="$slots.after" class="mt-10">
          <slot name="after" />
        </div>

        <footer class="mt-12 border-t border-line pt-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button
              v-if="canRead"
              type="button"
              class="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition"
              :class="
                isRead
                  ? 'border-accent bg-accent-soft text-accent-ink'
                  : 'border-line bg-surface text-ink-2 hover:border-accent/50'
              "
              :aria-pressed="isRead"
              @click="props.readId && site.progress.toggle(props.readId)"
            >
              <AppIcon :name="isRead ? 'CircleCheck' : 'Circle'" class="h-4 w-4" />
              <span>{{ isRead ? '已标记为已读' : '标记为已读' }}</span>
            </button>

            <span class="text-xs text-muted">
              <slot name="footer-meta">
                <template v-if="props.words !== undefined">约 {{ props.words }} 字</template>
              </slot>
            </span>
          </div>

          <nav
            v-if="props.prev || props.next"
            class="mt-6 grid gap-3 sm:grid-cols-2"
            aria-label="文章导航"
          >
            <RouterLink
              v-if="props.prev"
              :to="props.prev.to"
              class="card card-hover group flex flex-col p-4"
            >
              <span class="flex items-center gap-1 text-xs text-muted">
                <AppIcon name="ArrowLeft" class="h-3 w-3 transition group-hover:-translate-x-0.5" />
                上一篇
              </span>
              <span class="mt-1.5 text-sm font-semibold text-ink transition group-hover:text-accent">
                {{ props.prev.title }}
              </span>
            </RouterLink>
            <div v-else />

            <RouterLink
              v-if="props.next"
              :to="props.next.to"
              class="card card-hover group flex flex-col p-4 sm:items-end sm:text-right"
            >
              <span class="flex items-center gap-1 text-xs text-muted">
                下一篇
                <AppIcon name="ArrowRight" class="h-3 w-3 transition group-hover:translate-x-0.5" />
              </span>
              <span class="mt-1.5 text-sm font-semibold text-ink transition group-hover:text-accent">
                {{ props.next.title }}
              </span>
            </RouterLink>
          </nav>
        </footer>
      </div>

      <aside v-if="hasAside" class="no-print hidden w-52 shrink-0 xl:block">
        <div class="sticky top-24 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto">
          <ArticleToc
            v-if="showHeadings"
            :headings="props.headings"
            :title="props.tocTitle"
          />
          <slot name="aside" />
        </div>
      </aside>
    </div>
  </div>
</template>
