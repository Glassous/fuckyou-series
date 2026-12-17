<script setup lang="ts">
defineProps<{ title: string; hint?: string }>()
</script>

<template>
  <div class="mb-4 flex items-baseline justify-between gap-3">
    <h2 class="text-lg font-bold text-ink">{{ title }}</h2>
    <slot name="hint">
      <span v-if="hint" class="text-right text-xs text-muted">{{ hint }}</span>
    </slot>
  </div>
</template>
