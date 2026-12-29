<script setup lang="ts">
import MathText from './MathText.vue'

defineProps<{ items: { title: string; text: string }[] }>()
</script>

<template>
  <div class="my-7 divide-y divide-line/80 border-t border-line/80">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="flex gap-4 py-3.5"
      role="listitem"
    >
      <span class="mt-0.5 shrink-0 font-mono text-[calc(11px*var(--font-scale,1))] font-semibold text-accent">
        {{ String(index + 1).padStart(2, '0') }}
      </span>
      <div class="min-w-0">
        <div class="text-[calc(14.5px*var(--font-scale,1))] font-semibold text-ink">
          <MathText :text="item.title" />
        </div>
        <div class="mt-1 text-[calc(15px*var(--font-scale,1))] leading-[1.85] text-ink-2">
          <MathText :text="item.text" />
        </div>
      </div>
    </div>
  </div>
</template>
