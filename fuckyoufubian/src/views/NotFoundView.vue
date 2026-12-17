<script setup lang="ts">
import { AppIcon } from '@fuckyou/template'
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-24 text-center sm:px-8">
    <p class="font-mono text-sm text-accent">404</p>
    <h1 class="mt-2 text-2xl font-bold text-ink">找不到这一页</h1>
    <p class="mt-2 text-sm text-muted">链接可能已经失效，回到总目录重新选择一篇。</p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
    >
      <AppIcon name="Compass" class="h-4 w-4" />
      <span>返回总目录</span>
    </RouterLink>
  </div>
</template>
