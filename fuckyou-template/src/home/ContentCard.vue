<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
    padding?: 'none' | 'sm' | 'md'
    hover?: boolean
  }>(),
  { padding: 'md', hover: false },
)

const paddingClass = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
}
</script>

<template>
  <RouterLink
    v-if="to"
    :to="to"
    class="card block"
    :class="[paddingClass[padding], hover ? 'card-hover' : '']"
  >
    <slot />
  </RouterLink>
  <div v-else class="card" :class="[paddingClass[padding], hover ? 'card-hover' : '']">
    <slot />
  </div>
</template>
