<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import type { SearchHit } from '../site/types'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const router = useRouter()
const site = useReviewSite()
const { query, hits, indexReady, prepare } = site.search

const inputEl = ref<HTMLInputElement>()
const panelEl = ref<HTMLElement>()
const activeIndex = ref(0)
let restoreTo: HTMLElement | null = null

const placeholder =
  site.config.search?.placeholder ?? '搜索考点、公式、题目…'
const hint =
  site.config.search?.hint ?? '输入关键词开始搜索 · 支持标题、小节标题与正文'

watch(
  () => props.open,
  async (open) => {
    if (!open) {
      restoreTo?.focus()
      restoreTo = null
      return
    }
    restoreTo = document.activeElement as HTMLElement | null
    prepare()
    query.value = ''
    activeIndex.value = 0
    await nextTick()
    inputEl.value?.focus()
  },
)

watch(hits, () => {
  activeIndex.value = 0
})

function go(hit: SearchHit) {
  const target = hit.hash
    ? { path: hit.path, hash: hit.hash.startsWith('#') ? hit.hash : `#${hit.hash}` }
    : { path: hit.path }
  void router.push(target)
  emit('close')
}

function close() {
  emit('close')
}

function move(delta: number) {
  const total = hits.value.length
  if (total === 0) return
  activeIndex.value = (activeIndex.value + delta + total) % total
  document.getElementById(`search-hit-${activeIndex.value}`)?.scrollIntoView({ block: 'nearest' })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if (event.key === 'ArrowDown' || (event.key === 'n' && event.ctrlKey)) {
    event.preventDefault()
    move(1)
    return
  }
  if (event.key === 'ArrowUp' || (event.key === 'p' && event.ctrlKey)) {
    event.preventDefault()
    move(-1)
    return
  }
  if (event.key === 'Enter') {
    event.preventDefault()
    const hit = hits.value[activeIndex.value]
    if (hit) go(hit)
    return
  }
  if (event.key === 'Tab') {
    const panel = panelEl.value
    if (!panel) return
    const nodes = Array.from(panel.querySelectorAll<HTMLElement>('input, button'))
    if (nodes.length === 0) return
    const first = nodes[0]!
    const last = nodes[nodes.length - 1]!
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    }
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="props.open"
        class="fixed inset-0 z-[60] flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-[2px]"
        @click.self="close"
      >
        <div
          ref="panelEl"
          class="w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-lg)]"
          role="dialog"
          aria-modal="true"
          aria-label="搜索"
          @keydown="onKeydown"
        >
          <div class="flex items-center gap-3 border-b border-line px-4">
            <AppIcon name="Search" class="h-4 w-4 flex-none text-muted" />
            <input
              ref="inputEl"
              v-model="query"
              type="text"
              :placeholder="placeholder"
              class="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              aria-label="搜索关键词"
            />
            <button
              type="button"
              class="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
              @click="close"
            >
              Esc
            </button>
          </div>

          <div class="max-h-[56vh] overflow-y-auto">
            <p v-if="!query.trim()" class="px-4 py-8 text-center text-sm text-muted">
              {{ hint }}
            </p>

            <p v-else-if="!indexReady" class="px-4 py-8 text-center text-sm text-muted">
              正在建立索引，稍候即可搜索…
            </p>

            <p v-else-if="!hits.length" class="px-4 py-8 text-center text-sm text-muted">
              {{ site.config.search?.emptyText ?? `没有找到「${query}」相关内容` }}
            </p>

            <ul v-else class="divide-y divide-line">
              <li v-for="(hit, i) in hits" :key="hit.id">
                <button
                  :id="`search-hit-${i}`"
                  type="button"
                  class="flex w-full items-start gap-3 px-4 py-3 text-left transition"
                  :class="i === activeIndex ? 'bg-accent-soft' : 'hover:bg-surface-2'"
                  @mouseenter="activeIndex = i"
                  @click="go(hit)"
                >
                  <AppIcon
                    :name="hit.section ? 'ListTree' : 'BookOpen'"
                    class="mt-0.5 h-4 w-4 flex-none text-muted"
                  />
                  <span class="min-w-0 flex-1">
                    <span class="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span class="text-sm font-semibold text-ink">{{ hit.title }}</span>
                      <span class="text-[11px] text-muted">
                        {{ hit.group }}
                        <template v-if="hit.section && hit.section !== hit.title">
                          › {{ hit.section }}
                        </template>
                      </span>
                    </span>
                    <span class="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">
                      {{ hit.snippet }}
                    </span>
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div
            class="flex items-center gap-4 border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-muted"
          >
            <span><kbd class="font-mono">↑↓</kbd> 选择</span>
            <span><kbd class="font-mono">Enter</kbd> 打开</span>
            <span><kbd class="font-mono">Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
