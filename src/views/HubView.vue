<template>
  <!-- 
    The HubView now renders the Dashboard as its background.
    This ensures that when you are on /hub, you still see the app context 
    underneath the global Hub overlay, and closing the hub feels seamless.
  -->
  <DashboardView />
</template>

<script setup>
import DashboardView from './DashboardView.vue'
</script>

<style scoped>
/* Any specific styles for the hub route shell */
</style>
