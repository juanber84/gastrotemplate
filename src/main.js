import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import DashboardView from './views/DashboardView.vue'
import VentasView from './views/VentasView.vue'
import PersonalView from './views/PersonalView.vue'
import ComprasView from './views/ComprasView.vue'
import InventarioView from './views/InventarioView.vue'
import SettingsView from './views/SettingsView.vue'
import EscandallosView from './views/EscandallosView.vue'
import LoginView from './views/LoginView.vue'
import HubView from './views/HubView.vue'

const routes = [
  { path: '/', component: DashboardView },
  { path: '/login', component: LoginView },
  { path: '/ventas', component: VentasView },
  { path: '/personal', component: PersonalView },
  { path: '/compras', component: ComprasView },
  { path: '/inventario', component: InventarioView },
  { path: '/settings', component: SettingsView },
  { path: '/escandallos', component: EscandallosView },
  { path: '/hub', component: HubView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

const app = createApp(App)
app.use(router)
app.mount('#app')
