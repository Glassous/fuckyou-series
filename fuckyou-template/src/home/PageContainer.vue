<script setup lang="ts">
withDefaults(defineProps<{ width?: 'wide' | 'article' | 'prose' }>(), { width: 'wide' })

const widthClass = {
  wide: 'max-w-[1240px]',
  article: 'max-w-[1320px]',
  prose: 'max-w-3xl',
}
</script>

<template>
  <div
    class="mx-auto w-full px-4 pt-8 pb-24 sm:px-8 sm:pt-12"
    :class="widthClass[width]"
  >
    <slot />
  </div>
</template>
