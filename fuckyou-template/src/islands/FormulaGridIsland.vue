<script setup lang="ts">
import MathText from './MathText.vue'
import { renderTex } from '../markdown/tex'

defineProps<{ items: { label: string; tex: string }[] }>()
</script>

<template>
  <div class="formula-grid my-7 grid border-t border-line/80 sm:grid-cols-2">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="border-b border-line/70 py-3.5 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
    >
      <div class="text-[calc(12px*var(--font-scale,1))] font-medium text-muted"><MathText :text="item.label" /></div>
      <div
        class="mt-1.5 overflow-x-auto text-[calc(15px*var(--font-scale,1))] text-ink"
        v-html="renderTex(item.tex, true)"
      />
    </div>
  </div>
</template>
