<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useReviewSite } from '../site/createReviewSite'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import SearchPalette from './SearchPalette.vue'

const site = useReviewSite()
const route = useRoute()
const sidebarOpen = ref(false)
const searchOpen = site.searchOpen

watch(
  () => route.fullPath,
  () => {
    sidebarOpen.value = false
    searchOpen.value = false
  },
)

function onKeydown(event: KeyboardEvent) {
  if (
    site.searchEnabled &&
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === 'k'
  ) {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
    return
  }
  if (event.key === 'Escape') sidebarOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="min-h-screen bg-paper text-ink">
    <AppHeader
      v-if="site.features.header"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
      @open-search="searchOpen = true"
    />
    <AppSidebar
      v-if="site.features.sidebar"
      :open="sidebarOpen"
      @close="sidebarOpen = false"
    />

    <main :class="site.features.sidebar ? 'lg:pl-72' : ''">
      <slot>
        <RouterView />
      </slot>
    </main>

    <SearchPalette
      v-if="site.searchEnabled"
      :open="searchOpen"
      @close="searchOpen = false"
    />
  </div>
</template>
