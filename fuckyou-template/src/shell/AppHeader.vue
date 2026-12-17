<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'

defineEmits<{ (e: 'toggle-sidebar'): void; (e: 'open-search'): void }>()

const site = useReviewSite()
const homePath = computed(() => site.brand.homePath ?? '/')
const searchLabel = computed(() => site.config.search?.placeholder ?? '搜索考点、公式、题目…')
const progress = site.progress.overall
</script>

<template>
  <header
    class="no-print sticky top-0 z-40 h-16 border-b border-line bg-paper/85 backdrop-blur-md"
    :class="site.features.sidebar ? 'lg:ml-72' : ''"
  >
    <div class="mx-auto flex h-full max-w-[1680px] items-center gap-3 px-4 sm:px-6">
      <button
        v-if="site.features.sidebar"
        type="button"
        class="flex h-9 w-9 items-center justify-center rounded-lg text-ink-2 transition hover:bg-surface-2 lg:hidden"
        aria-label="打开目录"
        @click="$emit('toggle-sidebar')"
      >
        <AppIcon name="Menu" class="h-5 w-5" />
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

      <button
        v-if="site.themeEnabled"
        type="button"
        class="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-2 transition hover:border-accent/50 hover:text-accent"
        :aria-label="site.theme.theme.value === 'dark' ? '切换到浅色' : '切换到深色'"
        :aria-pressed="site.theme.theme.value === 'dark'"
        @click="site.theme.toggle()"
      >
        <AppIcon :name="site.theme.theme.value === 'dark' ? 'Sun' : 'Moon'" class="h-4 w-4" />
      </button>
    </div>
  </header>
</template>
