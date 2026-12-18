<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../shell/AppIcon.vue'
import { jumpToHeading } from './heading'
import TocHeadingText from './TocHeadingText.vue'
import type { TocHeading } from './types'

const router = useRouter()
const props = withDefaults(
  defineProps<{ headings: TocHeading[]; title?: string; scrollOffset?: number }>(),
  { title: '本页目录', scrollOffset: 120 },
)

const activeId = ref('')
let raf = 0

function update() {
  let current = props.headings[0]?.id ?? ''
  for (const heading of props.headings) {
    const el = document.getElementById(heading.id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= props.scrollOffset) current = heading.id
    else break
  }
  activeId.value = current
}

function onScroll() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})

watch(
  () => props.headings,
  () => {
    activeId.value = ''
    requestAnimationFrame(update)
  },
)

function jump(id: string) {
  activeId.value = id
  jumpToHeading(id, router)
}
</script>

<template>
  <nav v-if="props.headings.length > 1" class="text-sm" aria-label="本页目录">
    <div
      class="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-muted uppercase"
    >
      <AppIcon name="ListTree" class="h-3.5 w-3.5" />
      <span>{{ props.title }}</span>
    </div>
    <ul class="space-y-px border-l border-line">
      <li v-for="heading in props.headings" :key="heading.id">
        <a
          :href="`#${heading.id}`"
          class="block border-l-2 py-1 pr-2 transition"
          :class="[
            heading.level === 3 ? 'pl-5 text-[12.5px]' : 'pl-3',
            activeId === heading.id
              ? 'border-accent font-semibold text-accent'
              : 'border-transparent text-muted hover:text-ink',
          ]"
          @click.prevent="jump(heading.id)"
        >
          <TocHeadingText :text="heading.text" />
        </a>
      </li>
    </ul>
  </nav>
</template>
