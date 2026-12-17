<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '../shell/AppIcon.vue'

const props = withDefaults(
  defineProps<{
    to: string
    variant?: 'primary' | 'secondary' | 'soft'
    icon?: string
  }>(),
  { variant: 'primary' },
)

const variantClass = {
  primary:
    'bg-accent font-semibold text-white hover:opacity-90',
  secondary:
    'border border-line bg-surface-2 font-medium text-ink hover:border-accent/50',
  soft:
    'border border-accent/35 bg-accent-soft font-semibold text-accent-ink hover:border-accent',
}
const classes = computed(() => variantClass[props.variant])
</script>

<template>
  <RouterLink
    :to="props.to"
    class="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm transition"
    :class="classes"
  >
    <AppIcon v-if="props.icon" :name="props.icon" class="h-4 w-4" />
    <span><slot /></span>
  </RouterLink>
</template>
