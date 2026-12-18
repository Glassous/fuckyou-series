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
const sidebarCollapsed = ref(false)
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
    <AppSidebar
      v-if="site.features.sidebar"
      :open="sidebarOpen"
      :collapsed="sidebarCollapsed"
      @close="sidebarOpen = false"
    />

    <div
      class="min-h-screen transition-[padding-left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :class="site.features.sidebar && !sidebarCollapsed ? 'lg:pl-72' : ''"
    >
      <AppHeader
        v-if="site.features.header"
        :sidebar-collapsed="sidebarCollapsed"
        @toggle-sidebar="sidebarOpen = !sidebarOpen"
        @toggle-collapsed="sidebarCollapsed = !sidebarCollapsed"
        @open-search="searchOpen = true"
      />

      <main>
        <slot>
          <RouterView />
        </slot>
      </main>
    </div>

    <SearchPalette
      v-if="site.searchEnabled"
      :open="searchOpen"
      @close="searchOpen = false"
    />
  </div>
</template>
