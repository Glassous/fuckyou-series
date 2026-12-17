<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useReviewSite } from '../site/createReviewSite'
import DefaultBrandMark from './DefaultBrandMark.vue'

const site = useReviewSite()
const mark = computed<Component>(() => site.brand.mark ?? DefaultBrandMark)
</script>

<template>
  <component :is="mark" />
</template>
