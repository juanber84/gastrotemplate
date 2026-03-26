<template>
  <aside class="sidebar" :class="{ open: isOpen }">
    <div class="sidebar-header">
      <GtoolsLogo width="200" height="24" />
    </div>

    <nav class="sidebar-nav">
      <router-link to="/" class="nav-item" active-class="active">
        <i class="fa-solid fa-chart-line"></i>
        Dashboard
      </router-link>
      <router-link to="/ventas" class="nav-item" active-class="active">
        <i class="fa-solid fa-cash-register"></i>
        Ventas
      </router-link>
      <router-link to="/compras" class="nav-item" active-class="active">
        <i class="fa-solid fa-cart-shopping"></i>
        Compras
      </router-link>
      <router-link to="/personal" class="nav-item" active-class="active">
        <i class="fa-solid fa-users"></i>
        Personal
      </router-link>
      <router-link to="/escandallos" class="nav-item" active-class="active">
        <i class="fa-solid fa-utensils"></i>
        Escandallos
      </router-link>
      <router-link to="/inventario" class="nav-item" active-class="active">
        <i class="fa-solid fa-boxes-stacked"></i>
        Inventario
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <router-link to="/settings" class="nav-item" active-class="active">
        <i class="fa-solid fa-gear"></i>
        Configuración
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import GtoolsLogo from './GtoolsLogo.vue'

defineProps({
  isOpen: Boolean
})

defineEmits(['close'])
</script>

<style scoped>
</style>
