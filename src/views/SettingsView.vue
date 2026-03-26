<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Configuración del Sistema</h1>
      <p style="color: var(--text-secondary);">Gestiona tu cuenta, usuarios y plan de suscripción.</p>
    </div>

    <div class="settings-layout">
      <!-- Settings Sub-nav -->
      <nav class="settings-nav">
        <a 
          v-for="tab in tabs" 
          :key="tab.id"
          href="javascript:void(0)" 
          class="settings-nav-item" 
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </a>
      </nav>

      <!-- Settings Content -->
      <div class="settings-content">
        <!-- General Section -->
        <div v-if="activeTab === 'general'" class="section-box active">
          <h3 style="margin-bottom: 1.5rem;">Información del Restaurante</h3>
          <div class="form-group">
            <label>Nombre Comercial</label>
            <input type="text" class="form-control" value="Restaurante El Celler">
          </div>
          <div class="form-group">
            <label>Dirección</label>
            <input type="text" class="form-control" value="Calle de la Gastronomía, 123">
          </div>
          <button class="btn btn-primary">Guardar Cambios</button>
        </div>

        <!-- Users Section -->
        <div v-if="activeTab === 'usuarios'" class="section-box active">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <h3>Equipo y Accesos</h3>
            <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;"><i class="fa-solid fa-plus"></i> Invitar Usuario</button>
          </div>
          <div class="user-row">
            <div style="display: flex; gap: 1rem; align-items: center;">
              <div class="user-avatar" style="width: 40px; height: 40px;"></div>
              <div>
                <div style="font-weight: 600;">Joan Roca</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">joan@celler.com</div>
              </div>
            </div>
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-gold);">PROPIETARIO</div>
          </div>
          <div class="user-row">
            <div style="display: flex; gap: 1rem; align-items: center;">
              <div class="user-avatar" style="width: 40px; height: 40px; background: #e9ecef;"></div>
              <div>
                <div style="font-weight: 600;">Marta Chef</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">marta@celler.com</div>
              </div>
            </div>
            <div style="font-size: 0.8rem; font-weight: 600;">EDITOR</div>
          </div>
        </div>

        <!-- Plans Section -->
        <div v-if="activeTab === 'facturacion'" class="section-box active">
          <h3 style="margin-bottom: 1.5rem;">Suscripción</h3>
          <div class="plans-grid">
            <div class="plan-card active">
              <div style="font-weight: 700;">Plan Premium</div>
              <div style="font-size: 1.5rem; font-weight: 800;">49€ <span style="font-size: 0.8rem; font-weight: 400;">/mes</span></div>
              <ul style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 1rem;">
                <li>Módulos ilimitados</li>
                <li>Hasta 15 usuarios</li>
                <li>Soporte Prioritario</li>
              </ul>
              <div style="font-size: 0.75rem; font-weight: 600; color: var(--success); margin-top: auto;">TU PLAN ACTUAL</div>
            </div>
            <div class="plan-card">
              <div style="font-weight: 700;">Plan Enterprise</div>
              <div style="font-size: 1.5rem; font-weight: 800;">A medida</div>
              <ul style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 1rem;">
                <li>Multi-sede centralizada</li>
                <li>API Personalizada</li>
                <li>Account Manager</li>
              </ul>
              <button class="btn btn-outline" style="margin-top: auto;">Contactar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('general')
const tabs = [
  { id: 'general', label: 'General' },
  { id: 'usuarios', label: 'Usuarios y Accesos' },
  { id: 'facturacion', label: 'Suscripción y Pagos' },
  { id: 'notificaciones', label: 'Notificaciones' },
  { id: 'seguridad', label: 'Seguridad' }
]
</script>

<style scoped>
.settings-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 3rem;
}
.settings-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@media (max-width: 900px) {
  .settings-layout {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .settings-nav {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 0.5rem;
    -webkit-overflow-scrolling: touch;
  }
  .settings-nav-item {
    white-space: nowrap;
  }
}

.settings-nav-item {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}
.settings-nav-item:hover {
  background: var(--bg-sidebar);
  color: var(--text-primary);
}
.settings-nav-item.active {
  background: white;
  color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}
.section-box {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 2rem;
  margin-bottom: 2rem;
  animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.user-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
}
.plans-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
@media (max-width: 640px) {
  .plans-grid {
    grid-template-columns: 1fr;
  }
}
.plan-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.plan-card.active {
  border-color: var(--accent-gold);
  background: var(--accent-gold-light);
}
</style>
