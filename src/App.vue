<template>
  <div class="app-container" :class="{ 'auth-layout': isAuthPage }">
    <!-- Mobile Sidebar Overlay -->
    <div 
      v-if="!isAuthPage" 
      class="sidebar-overlay" 
      :class="{ active: isSidebarOpen }"
      @click="isSidebarOpen = false"
    ></div>

    <Sidebar v-if="!isAuthPage" :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />
    <main :class="isAuthPage ? 'auth-content' : 'main-content'">
      <Topbar v-if="!isAuthPage" @toggle-sidebar="isSidebarOpen = !isSidebarOpen" />
      <router-view v-slot="{ Component, route: r }">
        <transition name="fade" mode="out-in">
          <component 
            :is="r.path === '/hub' ? lastView : Component" 
            :key="r.path === '/hub' ? 'hub-bg' : r.path" 
          />
        </transition>
      </router-view>
    </main>

    <!-- Global Quick Action Button (CMD+K) -->
    <router-link v-if="!isAuthPage && !isHubPage" to="/hub" class="fab mobile-only" title="Hub Operativo">
      <i class="fa-solid fa-bolt"></i>
    </router-link>
    <router-link v-if="!isAuthPage && !isHubPage" to="/hub" class="fab desktop-only" title="Hub Operativo (CMD+K)">
      <i class="fa-solid fa-bolt"></i>
    </router-link>

    <!-- Operative Command Center (Overlay driven by /hub path) -->
    <DailyHub 
      :show="showHub" 
      :animate="animateHub"
      @close="closeHub" 
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, shallowRef } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import Topbar from './components/Topbar.vue'
import DailyHub from './components/DailyHub.vue'

const router = useRouter()
const route = useRoute()
const showHub = ref(false)
const lastView = shallowRef(null)
const lastPath = ref('/')

const isSidebarOpen = ref(false)

const isAuthPage = computed(() => route.path === '/login')
const isHubPage = computed(() => route.path === '/hub')
const animateHub = ref(false)
let isFirstLoad = true

// Capture the current view & path to show it behind the Hub and return to it
watch(
  () => route.matched,
  (matched) => {
    if (route.path !== '/hub' && matched.length > 0) {
      lastView.value = matched[0].components.default
      lastPath.value = route.path
    }
  },
  { immediate: true }
)

const closeHub = () => router.push(lastPath.value)

// Sync Hub overlay with route
watch(
  () => route.path,
  (path) => {
    showHub.value = (path === '/hub')
    isSidebarOpen.value = false // Close sidebar on route change
    // Only animate if it's NOT the first direct load of the hub
    if (path === '/hub' && isFirstLoad) {
      animateHub.value = false
      isFirstLoad = false
    } else {
      animateHub.value = true
    }
  },
  { immediate: true }
)

const handleKeyDown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    if (route.path === '/hub') {
      closeHub()
    } else {
      router.push('/hub')
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<style>
@import './assets/gtools.css';

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Auth Layout (Full width/height) */
.auth-layout {
  display: block !important;
}

.auth-content {
  width: 100%;
  height: 100vh;
  margin-left: 0 !important;
}
</style>
