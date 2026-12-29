<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'

const props = withDefaults(defineProps<{ sidebarCollapsed?: boolean }>(), {
  sidebarCollapsed: false,
})
defineEmits<{
  (e: 'toggle-sidebar'): void
  (e: 'toggle-collapsed'): void
  (e: 'open-search'): void
}>()

const site = useReviewSite()
const homePath = computed(() => site.brand.homePath ?? '/')
const searchLabel = computed(() => site.config.search?.placeholder ?? '搜索考点、公式、题目…')
const progress = site.progress.overall

const themeMeta = computed(() => {
  const pref = site.theme.preference.value
  if (pref === 'system') return { icon: 'Monitor', label: '主题：跟随系统，点击切换到浅色' }
  if (pref === 'light') return { icon: 'Sun', label: '主题：浅色，点击切换到深色' }
  return { icon: 'Moon', label: '主题：深色，点击切换到跟随系统' }
})

const fontPopoverOpen = ref(false)
const fontPopoverRef = ref<HTMLElement | null>(null)
const fontPresets = [1, 1.25, 1.5, 2]
const isFontModified = computed(() => Math.abs(site.fontSize.scale.value - 1) > 0.001)

function onFontSliderInput(event: Event) {
  const target = event.target as HTMLInputElement
  site.fontSize.setScale(Number.parseFloat(target.value))
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!fontPopoverOpen.value) return
  if (fontPopoverRef.value && !fontPopoverRef.value.contains(event.target as Node)) {
    fontPopoverOpen.value = false
  }
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && fontPopoverOpen.value) {
    fontPopoverOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <header class="app-header no-print sticky top-0 z-40 h-16 bg-paper">
    <div class="mx-auto flex h-full max-w-[1680px] items-center gap-3 px-4 sm:px-6">
      <button
        v-if="site.features.sidebar"
        type="button"
        class="flex h-9 w-9 items-center justify-center rounded-lg text-ink-2 transition hover:bg-surface-2 lg:hidden"
        aria-label="打开目录"
        @click="$emit('toggle-sidebar')"
      >
        <svg
          viewBox="0 0 20 20"
          class="h-5 w-5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M3 6.5h14" />
          <path d="M3 13.5h8" />
        </svg>
      </button>

      <button
        v-if="site.features.sidebar"
        type="button"
        class="hidden h-9 w-9 items-center justify-center rounded-lg text-ink-2 transition hover:bg-surface-2 hover:text-ink lg:flex"
        :aria-label="props.sidebarCollapsed ? '展开目录' : '收起目录'"
        :aria-expanded="!props.sidebarCollapsed"
        @click="$emit('toggle-collapsed')"
      >
        <svg
          viewBox="0 0 20 20"
          class="h-5 w-5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M3 6.5h14" />
          <path d="M3 13.5h8" />
        </svg>
      </button>

      <RouterLink :to="homePath" class="flex min-w-0 items-center gap-2.5 lg:hidden">
        <BrandMark class="h-8 w-8 flex-none" />
        <span class="min-w-0">
          <span class="block truncate text-sm font-semibold tracking-tight text-ink sm:text-[15px]">
            {{ site.brand.title }}
          </span>
          <span v-if="site.brand.subtitle" class="hidden truncate text-[11px] text-muted sm:block">
            {{ site.brand.subtitle }}
          </span>
        </span>
      </RouterLink>

      <div class="flex-1" />

      <button
        v-if="site.searchEnabled"
        type="button"
        class="group flex h-9 min-w-0 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted transition hover:border-accent/50 hover:text-ink"
        aria-label="打开搜索"
        @click="$emit('open-search')"
      >
        <AppIcon name="Search" class="h-4 w-4 flex-none" />
        <span class="hidden max-w-[24rem] truncate lg:inline">{{ searchLabel }}</span>
        <span class="lg:hidden">搜索</span>
        <kbd
          class="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted md:inline-block"
        >
          Ctrl K
        </kbd>
      </button>

      <div
        v-if="site.progressEnabled"
        class="hidden items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 xl:flex"
        title="已读进度"
      >
        <AppIcon name="CircleCheck" class="h-4 w-4 text-accent" />
        <span class="font-mono text-xs text-muted">
          {{ progress.done }}/{{ progress.total }}
        </span>
        <span class="h-1.5 w-16 overflow-hidden rounded-full bg-surface-2">
          <span
            class="block h-full rounded-full bg-accent transition-all duration-300"
            :style="{ width: `${Math.round(progress.ratio * 100)}%` }"
          />
        </span>
      </div>

      <div v-if="site.fontSizeEnabled" ref="fontPopoverRef" class="relative">
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-lg border bg-surface transition hover:border-accent/50 hover:text-accent"
          :class="
            fontPopoverOpen || isFontModified
              ? 'border-accent/60 text-accent'
              : 'border-line text-ink-2'
          "
          :aria-label="`调整字号（当前 ${site.fontSize.percent.value}%）`"
          :aria-expanded="fontPopoverOpen"
          :title="`字号：${site.fontSize.percent.value}%`"
          @click="fontPopoverOpen = !fontPopoverOpen"
        >
          <AppIcon name="Type" class="h-4 w-4" />
        </button>

        <Transition name="fade">
          <div
            v-if="fontPopoverOpen"
            class="absolute top-full right-0 z-50 mt-2 w-60 rounded-xl border border-line bg-surface p-3 shadow-[var(--shadow-md)]"
            role="dialog"
            aria-label="字号调整"
          >
            <div class="mb-2.5 flex items-center justify-between">
              <span class="text-xs font-semibold text-ink">正文字号</span>
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs font-medium text-accent">
                  {{ site.fontSize.percent.value }}%
                </span>
                <button
                  v-if="isFontModified"
                  type="button"
                  class="text-[11px] text-muted transition hover:text-accent"
                  @click="site.fontSize.reset()"
                >
                  重置
                </button>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="flex h-7 w-7 flex-none items-center justify-center rounded-md border border-line bg-surface-2 text-ink-2 transition hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="减小字号"
                :disabled="site.fontSize.scale.value <= site.fontSize.min"
                @click="site.fontSize.decrease()"
              >
                <AppIcon name="Minus" class="h-3.5 w-3.5" />
              </button>

              <input
                type="range"
                class="font-size-slider min-w-0 flex-1"
                :min="site.fontSize.min"
                :max="site.fontSize.max"
                :step="0.05"
                :value="site.fontSize.scale.value"
                aria-label="字号滑块"
                @input="onFontSliderInput"
              />

              <button
                type="button"
                class="flex h-7 w-7 flex-none items-center justify-center rounded-md border border-line bg-surface-2 text-ink-2 transition hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="增大字号"
                :disabled="site.fontSize.scale.value >= site.fontSize.max"
                @click="site.fontSize.increase()"
              >
                <AppIcon name="Plus" class="h-3.5 w-3.5" />
              </button>
            </div>

            <div class="mt-2.5 grid grid-cols-4 gap-1.5">
              <button
                v-for="preset in fontPresets"
                :key="preset"
                type="button"
                class="rounded-md border px-1.5 py-1 font-mono text-[11px] font-medium transition"
                :class="
                  Math.abs(site.fontSize.scale.value - preset) < 0.001
                    ? 'border-accent bg-accent-soft text-accent-ink'
                    : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-ink'
                "
                @click="site.fontSize.setScale(preset)"
              >
                {{ Math.round(preset * 100) }}%
              </button>
            </div>
          </div>
        </Transition>
      </div>

      <button
        v-if="site.themeEnabled"
        type="button"
        class="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-2 transition hover:border-accent/50 hover:text-accent"
        :aria-label="themeMeta.label"
        :title="themeMeta.label"
        @click="site.theme.cycle()"
      >
        <AppIcon :name="themeMeta.icon" class="h-4 w-4" />
      </button>
    </div>
  </header>
</template>
