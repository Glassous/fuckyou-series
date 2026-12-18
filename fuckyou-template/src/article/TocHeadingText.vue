<script setup lang="ts">
import { computed } from 'vue'
import { defaultMarkdown } from '../markdown/core'

const props = defineProps<{ text: string }>()

/** 渲染标题里的行内 Markdown/公式；链接在目录内层退化为纯文本，避免嵌套 <a>。 */
const html = computed(() =>
  defaultMarkdown.renderInline(props.text).replace(/<\/?a\b[^>]*>/g, ''),
)
</script>

<template>
  <span class="toc-heading-text" v-html="html" />
</template>
