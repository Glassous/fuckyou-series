<script setup lang="ts">
import { provideReviewSite, type ReviewSite } from './createReviewSite'

const props = defineProps<{ site: ReviewSite }>()
provideReviewSite(props.site)
</script>

<template>
  <slot />
</template>
