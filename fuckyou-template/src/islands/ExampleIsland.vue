<script setup lang="ts">
import { computed } from 'vue'
import MathText from './MathText.vue'

const props = withDefaults(
  defineProps<{
    title: string
    problem: string
    steps?: string[]
    answer: string
    note?: string
    index?: number
  }>(),
  { steps: () => [] },
)

const label = computed(() =>
  props.index ? String(props.index).padStart(2, '0') : '',
)
</script>

<template>
  <article class="my-8 overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-sm)]">
    <header class="flex flex-wrap items-baseline gap-2.5 border-b border-line bg-surface-2 px-4 py-3 sm:px-5">
      <span v-if="label" class="font-mono text-[calc(11px*var(--font-scale,1))] font-semibold text-accent">
        例 {{ label }}
      </span>
      <div class="text-[calc(15px*var(--font-scale,1))] font-bold text-ink">
        <MathText :text="props.title" />
      </div>
    </header>

    <div class="space-y-3 px-4 py-4 sm:px-5">
      <div class="flex gap-3">
        <span
          class="mt-0.5 shrink-0 rounded bg-surface-2 px-1.5 py-0.5 text-[calc(11px*var(--font-scale,1))] font-semibold text-muted"
        >
          题目
        </span>
        <div class="min-w-0 flex-1 text-[calc(16px*var(--font-scale,1))] leading-[1.85] text-ink">
          <MathText :text="props.problem" />
        </div>
      </div>

      <div v-if="props.steps.length" class="flex gap-3">
        <span
          class="mt-0.5 shrink-0 rounded bg-surface-2 px-1.5 py-0.5 text-[calc(11px*var(--font-scale,1))] font-semibold text-muted"
        >
          解析
        </span>
        <div class="min-w-0 flex-1 space-y-2">
          <div v-for="(step, i) in props.steps" :key="i" class="flex gap-2.5">
            <span class="mt-[5px] shrink-0 font-mono text-[calc(11px*var(--font-scale,1))] text-muted">({{ i + 1 }})</span>
            <div class="min-w-0 text-[calc(15.5px*var(--font-scale,1))] leading-[1.85] text-ink-2">
              <MathText :text="step" />
            </div>
          </div>
        </div>
      </div>

      <div
        class="flex gap-3 rounded-lg border-l-[3px] border-accent bg-accent-soft/60 px-3.5 py-2.5"
      >
        <span class="mt-0.5 shrink-0 text-[calc(11px*var(--font-scale,1))] font-semibold text-accent-ink">答</span>
        <div class="min-w-0 text-[calc(15.5px*var(--font-scale,1))] leading-[1.85] font-medium text-ink">
          <MathText :text="props.answer" />
        </div>
      </div>

      <div
        v-if="props.note"
        class="flex gap-2 border-t border-dashed border-line pt-2.5 text-[calc(13px*var(--font-scale,1))] leading-relaxed text-muted"
      >
        <span class="shrink-0">注</span>
        <div class="min-w-0"><MathText :text="props.note" /></div>
      </div>
    </div>
  </article>
</template>
