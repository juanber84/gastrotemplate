<template>
  <div class="gtools-logo-container" :style="{ width: width + (typeof width === 'number' ? 'px' : ''), height: height + (typeof height === 'number' ? 'px' : '') }">
    <img src="/logo.svg" alt="GASTROGENIUS" class="logo-image" />
  </div>
</template>

<script setup>
defineProps({
  width: { type: [Number, String], default: 220 },
  height: { type: [Number, String], default: 40 },
  textColor: { type: String, default: '#1A1A1A' } // kept for compatibility but not used for SVG img
})
</script>

<style scoped>
.gtools-logo-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
}
.logo-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
