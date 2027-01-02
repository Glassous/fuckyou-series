<script setup lang="ts">
import { ReviewShell, ReviewSiteProvider } from '@fuckyou/template'
import { site } from './ui'
</script>

<template>
  <ReviewSiteProvider :site="site">
    <ReviewShell />
  </ReviewSiteProvider>
</template>
