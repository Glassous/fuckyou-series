<script setup lang="ts">
import { computed } from 'vue'
import { renderTex } from '../markdown/tex'

interface Segment {
  type: 'text' | 'math' | 'bold'
  value: string
  html?: string
}

const props = defineProps<{ text: string }>()

function parse(input: string): Segment[] {
  const out: Segment[] = []
  const pattern = /(\$[^$]+\$|\*\*[^*]+\*\*)/g
  let cursor = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > cursor) {
      out.push({ type: 'text', value: input.slice(cursor, match.index) })
    }
    const token = match[0]
    if (token.startsWith('$')) {
      out.push({ type: 'math', value: token.slice(1, -1), html: renderTex(token.slice(1, -1)) })
    } else {
      out.push({ type: 'bold', value: token.slice(2, -2) })
    }
    cursor = match.index + token.length
  }

  if (cursor < input.length) out.push({ type: 'text', value: input.slice(cursor) })
  return out
}

const segments = computed(() => parse(props.text))
</script>

<template>
  <span>
    <template v-for="(segment, index) in segments" :key="index">
      <span v-if="segment.type === 'math'" class="math-inline" v-html="segment.html" />
      <strong v-else-if="segment.type === 'bold'" class="font-semibold text-ink">
        <MathText :text="segment.value" />
      </strong>
      <template v-else>{{ segment.value }}</template>
    </template>
  </span>
</template>
