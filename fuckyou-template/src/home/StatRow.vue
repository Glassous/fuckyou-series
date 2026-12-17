<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  items: { label: string; value: string | number }[]
  columns?: 2 | 3 | 4
}>()

const gridClass = computed(() => {
  const columns = props.columns ?? (props.items.length <= 3 ? 3 : 4)
  if (columns === 2) return 'grid-cols-2'
  if (columns === 3) return 'grid-cols-3 sm:max-w-md'
  return 'grid-cols-2 sm:grid-cols-4'
})
</script>

<template>
  <dl class="mt-8 grid gap-3 border-t border-line pt-6" :class="gridClass">
    <div v-for="item in props.items" :key="item.label">
      <dt class="text-xs text-muted">{{ item.label }}</dt>
      <dd class="mt-1 font-mono text-xl font-bold text-ink sm:text-2xl">{{ item.value }}</dd>
    </div>
  </dl>
</template>
