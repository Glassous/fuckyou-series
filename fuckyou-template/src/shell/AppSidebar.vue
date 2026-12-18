<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import type { NavItem, NavTag, NavTagTone } from '../site/types'
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'

const props = withDefaults(defineProps<{ open: boolean; collapsed?: boolean }>(), {
  collapsed: false,
})
const emit = defineEmits<{ (e: 'close'): void }>()

const site = useReviewSite()
const route = useRoute()

const homePath = computed(() => site.brand.homePath ?? '/')
const home = computed(() => {
  const value = site.navigation.value.home
  if (value === false) return null
  return {
    title: value?.title ?? '总目录 · 复习路线',
    icon: value?.icon ?? 'Compass',
    to: value?.to ?? homePath.value,
  }
})
const homeTarget = computed(() => home.value?.to ?? null)
const groups = computed(() => site.navigation.value.groups)
const links = computed(() => site.navigation.value.links ?? [])
const groupsLabel = computed(() => site.navigation.value.groupsLabel ?? '章节目录')

const currentGroupId = computed(() => {
  const active = groups.value.find((group) =>
    group.items.some((item) => item.to === route.path),
  )
  return active?.id ?? ''
})

const collapsed = ref<Set<string>>(
  new Set(groups.value.filter((group) => group.defaultCollapsed).map((group) => group.id)),
)

watch(
  currentGroupId,
  (id) => {
    if (!id || !collapsed.value.has(id)) return
    const next = new Set(collapsed.value)
    next.delete(id)
    collapsed.value = next
  },
  { immediate: true },
)

function toggleGroup(id: string) {
  const next = new Set(collapsed.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  collapsed.value = next
}

function tagOf(tag: string | NavTag | undefined): NavTag | null {
  if (!tag) return null
  return typeof tag === 'string' ? { text: tag, tone: 'muted' } : tag
}

const tagClass: Record<NavTagTone, string> = {
  danger: 'text-[var(--c-warn)] bg-[var(--c-warn-soft)]',
  key: 'text-[var(--c-key)] bg-[var(--c-key-soft)]',
  accent: 'text-accent-ink bg-accent-soft',
  muted: 'text-muted bg-surface-2',
  super: 'text-white bg-[var(--c-warn)] shadow-[0_0_0_1px_color-mix(in_oklab,var(--c-warn)_45%,transparent)]',
}

function isActive(item: NavItem | { to: string }) {
  return route.path === item.to
}

function groupProgress(items: NavItem[]) {
  return site.progress.groupProgress(items)
}

function close() {
  emit('close')
}
</script>

<template>
  <Transition name="fade">
    <div
      v-if="props.open"
      class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
      @click="close"
    />
  </Transition>

  <aside
    class="no-print fixed top-0 z-50 flex h-screen w-80 max-w-[85vw] shrink-0 flex-col border-r border-line bg-paper transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:z-20 lg:w-72 lg:max-w-none"
    :class="[
      props.open ? 'translate-x-0' : '-translate-x-full',
      props.collapsed ? 'lg:-translate-x-full' : 'lg:translate-x-0',
    ]"
  >
    <RouterLink
      :to="homePath"
      class="flex h-16 flex-none items-center gap-2.5 px-5"
      @click="close"
    >
      <BrandMark class="h-8 w-8 flex-none" />
      <span class="min-w-0">
        <span class="block truncate text-[15px] font-semibold tracking-tight text-ink">
          {{ site.brand.title }}
        </span>
        <span v-if="site.brand.subtitle" class="block truncate text-[11px] text-muted">
          {{ site.brand.subtitle }}
        </span>
      </span>
    </RouterLink>

    <nav class="min-h-0 flex-1 overflow-y-auto px-3 py-4">
      <RouterLink
        v-if="homeTarget !== null"
        :to="homeTarget"
        class="mb-3 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition"
        :class="
          route.path === homeTarget
            ? 'bg-accent-soft font-semibold text-accent-ink'
            : 'text-ink-2 hover:bg-surface-2'
        "
        @click="close"
      >
        <AppIcon :name="home?.icon ?? 'Compass'" class="h-4 w-4 flex-none" />
        <span>{{ home?.title ?? '总目录 · 复习路线' }}</span>
      </RouterLink>

      <template v-for="link in links" :key="link.id">
        <RouterLink
          :to="link.to"
          class="mb-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition"
          :class="
            isActive(link)
              ? 'bg-accent-soft font-semibold text-accent-ink'
              : 'text-ink-2 hover:bg-surface-2'
          "
          @click="close"
        >
          <AppIcon :name="link.icon ?? 'Compass'" class="h-4 w-4 flex-none" />
          <span class="min-w-0 flex-1 truncate">{{ link.title }}</span>
          <span
            v-if="site.progressEnabled && link.progress !== false && site.progress.isRead(link.id)"
            class="h-1.5 w-1.5 flex-none rounded-full bg-accent"
          />
        </RouterLink>
      </template>

      <div
        v-if="groups.length"
        class="mt-3 mb-2 px-2.5 text-[11px] font-semibold tracking-wider text-muted uppercase"
      >
        {{ groupsLabel }}
      </div>

      <ul class="space-y-1">
        <li v-for="group in groups" :key="group.id">
          <button
            type="button"
            class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition hover:bg-surface-2"
            :class="currentGroupId === group.id ? 'text-ink' : 'text-ink-2'"
            :aria-expanded="!collapsed.has(group.id)"
            @click="toggleGroup(group.id)"
          >
            <AppIcon
              :name="group.icon ?? 'BookOpen'"
              class="h-4 w-4 flex-none"
              :class="currentGroupId === group.id ? 'text-accent' : 'text-muted'"
            />
            <span class="min-w-0 flex-1">
              <span class="flex items-center gap-1.5">
                <span v-if="group.label" class="font-mono text-[11px] text-muted">
                  {{ group.label }}
                </span>
                <span
                  v-if="tagOf(group.tag)"
                  class="rounded px-1 py-px text-[10px] font-semibold"
                  :class="tagClass[tagOf(group.tag)?.tone ?? 'muted']"
                >
                  {{ tagOf(group.tag)?.text }}
                </span>
              </span>
              <span class="block truncate text-sm font-medium">{{ group.title }}</span>
            </span>
            <span class="flex flex-none items-center gap-1.5">
              <span
                v-if="
                  site.progressEnabled &&
                  groupProgress(group.items).total > 0 &&
                  groupProgress(group.items).done > 0
                "
                class="font-mono text-[10px] text-muted"
              >
                {{ groupProgress(group.items).done }}/{{ groupProgress(group.items).total }}
              </span>
              <AppIcon
                name="ChevronDown"
                class="h-3.5 w-3.5 text-muted transition-transform duration-150"
                :class="collapsed.has(group.id) ? '-rotate-90' : ''"
              />
            </span>
          </button>

          <ul
            v-show="!collapsed.has(group.id)"
            class="mt-0.5 mb-1.5 ml-4 space-y-px border-l border-line pl-3"
          >
            <li v-for="item in group.items" :key="item.id">
              <RouterLink
                :to="item.to"
                class="group flex items-start gap-2 rounded-md px-2 py-1.5 text-[13px] leading-snug transition"
                :class="
                  isActive(item)
                    ? 'bg-accent-soft font-semibold text-accent-ink'
                    : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                "
                @click="close"
              >
                <span
                  v-if="site.progressEnabled && item.progress !== false"
                  class="mt-1.5 h-1.5 w-1.5 flex-none rounded-full transition"
                  :class="site.progress.isRead(item.id) ? 'bg-accent' : 'bg-line group-hover:bg-muted'"
                />
                <span class="min-w-0 flex-1">
                  <span class="flex items-start gap-1.5">
                    <span
                      v-if="tagOf(item.tag)?.tone === 'super'"
                      class="mt-0.5 inline-flex flex-none text-[var(--c-warn)]"
                      :title="tagOf(item.tag)?.text || '超重要'"
                      :aria-label="tagOf(item.tag)?.text || '超重要'"
                    >
                      <AppIcon name="Flame" class="h-3.5 w-3.5" />
                    </span>
                    <span class="min-w-0 flex-1">{{ item.title }}</span>
                  </span>
                  <span
                    v-if="tagOf(item.tag) && tagOf(item.tag)?.tone !== 'super'"
                    class="mt-0.5 inline-block rounded px-1 py-px text-[10px] font-semibold"
                    :class="tagClass[tagOf(item.tag)?.tone ?? 'muted']"
                  >
                    {{ tagOf(item.tag)?.text }}
                  </span>
                </span>
              </RouterLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </aside>
</template>
