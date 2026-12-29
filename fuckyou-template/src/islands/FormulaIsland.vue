<script setup lang="ts">
import { computed } from 'vue'
import MathText from './MathText.vue'
import { renderTex } from '../markdown/tex'

const props = defineProps<{ tex: string; label?: string; number?: string }>()
const html = computed(() => renderTex(props.tex, true))
</script>

<template>
  <figure class="formula-block my-7">
    <div class="overflow-x-auto" v-html="html" />
    <figcaption
      v-if="props.label || props.number"
      class="mt-2.5 flex items-baseline gap-4 border-t border-line pt-1.5"
    >
      <div v-if="props.label" class="min-w-0 text-[calc(13px*var(--font-scale,1))] leading-relaxed text-muted">
        <MathText :text="props.label" />
      </div>
      <span v-if="props.number" class="ml-auto shrink-0 font-mono text-[calc(11px*var(--font-scale,1))] text-muted">
        ({{ props.number }})
      </span>
    </figcaption>
  </figure>
</template>
