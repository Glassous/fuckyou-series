<script setup lang="ts">
import { computed, type Component, watch } from 'vue'
import { defaultMarkdown, type Heading, type MarkdownRenderer } from '../markdown/core'
import ExampleIsland from '../islands/ExampleIsland.vue'
import FormulaGridIsland from '../islands/FormulaGridIsland.vue'
import FormulaIsland from '../islands/FormulaIsland.vue'
import StepsIsland from '../islands/StepsIsland.vue'
import TableIsland from '../islands/TableIsland.vue'

const props = withDefaults(
  defineProps<{
    source: string
    renderer?: MarkdownRenderer
    /** Extra or overriding island components, keyed by the name used in `::: island Name`. */
    islands?: Record<string, Component>
  }>(),
  { islands: () => ({}) },
)

const emit = defineEmits<{ (e: 'headings', headings: Heading[]): void }>()

const builtIn: Record<string, Component> = {
  Example: ExampleIsland,
  Steps: StepsIsland,
  FormulaGrid: FormulaGridIsland,
  Formula: FormulaIsland,
  Table: TableIsland,
}

const registry = computed<Record<string, Component>>(() => ({
  ...builtIn,
  ...props.islands,
}))

const renderer = computed(() => props.renderer ?? defaultMarkdown)
const rendered = computed(() => renderer.value.renderParts(props.source))
const parts = computed(() => rendered.value.parts)
const headings = computed(() => rendered.value.headings)

watch(
  headings,
  (value) => emit('headings', value),
  { immediate: true },
)

function resolve(name: string): Component | undefined {
  return registry.value[name]
}
</script>

<template>
  <template v-for="(part, index) in parts" :key="part.kind === 'island' ? part.id : `html-${index}`">
    <div v-if="part.kind === 'html'" class="md-segment" v-html="part.html" />
    <template v-else>
      <component
        :is="resolve(part.name)"
        v-if="!part.error && resolve(part.name)"
        v-bind="part.props"
        :body-html="part.bodyHtml"
      />
      <div v-else class="callout callout-warning">
        <div class="callout-title">
          <span class="callout-icon" />
          <span>未渲染的组件：{{ part.name }}</span>
        </div>
        <div class="callout-body">
          {{ part.error ?? `没有注册名为 ${part.name} 的岛组件。` }}
        </div>
      </div>
    </template>
  </template>
</template>
