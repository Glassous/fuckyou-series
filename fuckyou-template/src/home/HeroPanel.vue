<script setup lang="ts">
withDefaults(defineProps<{ glow?: boolean }>(), { glow: true })
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-10">
    <div
      v-if="glow"
      class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-[0.07]"
      style="background: radial-gradient(circle, var(--accent) 0%, transparent 70%)"
      aria-hidden="true"
    />
    <div class="relative">
      <slot />
    </div>
  </section>
</template>
