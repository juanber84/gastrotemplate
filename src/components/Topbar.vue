<template>
  <header class="topbar">
    <!-- Mobile Menu Toggle -->
    <button class="menu-toggle mobile-only" @click="$emit('toggle-sidebar')" aria-label="Abrir menú">
      <i class="fa-solid fa-bars"></i>
    </button>

    <!-- Tenant Switcher -->
    <div class="tenant-switcher" ref="tenantRef" @click.stop="showDropdown = !showDropdown; addingNew = false">
      <i class="fa-solid fa-shop"></i>
      <span>{{ currentTenant }}</span>
      <i class="fa-solid fa-chevron-down caret" :class="{ open: showDropdown }"></i>

      <transition name="dd">
        <div v-if="showDropdown" class="tenant-dropdown" @click.stop>
          <div class="dropdown-label">MIS RESTAURANTES</div>
          <div 
            v-for="tenant in tenants" 
            :key="tenant"
            class="tenant-item" 
            :class="{ active: currentTenant === tenant }"
            @click="selectTenant(tenant)"
          >
            <span class="tenant-name">{{ tenant }}</span>
            <i v-if="currentTenant === tenant" class="fa-solid fa-check"></i>
          </div>
          <div class="dd-divider"></div>
          <div v-if="!addingNew" class="tenant-item create-new" @click="addingNew = true">
            <i class="fa-solid fa-plus-circle"></i>
            <span>Nuevo restaurante</span>
          </div>
          <div v-else class="new-tenant-form">
            <input 
              v-model="newTenantName" 
              type="text" 
              placeholder="Nombre del restaurante…"
              class="new-tenant-input"
              @keyup.enter="confirmNewTenant"
              @keyup.esc="addingNew = false"
            >
            <div class="new-tenant-actions">
              <button class="btn-cancel" @click="addingNew = false; newTenantName = ''">Cancelar</button>
              <button class="btn-create" @click="confirmNewTenant" :disabled="!newTenantName.trim()">Crear</button>
            </div>
          </div>
        </div>
      </transition>
    </div>

    <!-- Right Actions -->
    <div class="topbar-actions">
      <button class="btn-icon">
        <i class="fa-regular fa-bell"></i>
      </button>

      <!-- User Profile Dropdown -->
      <div class="user-profile" ref="userRef" @click.stop="showUserMenu = !showUserMenu">
        <div class="user-avatar"></div>
        <div class="user-name">Joan Roca</div>
        <i class="fa-solid fa-chevron-down caret" :class="{ open: showUserMenu }"></i>

        <transition name="dd">
          <div v-if="showUserMenu" class="user-dropdown" @click.stop>
            <div class="user-dropdown-header">
              <div class="ud-name">Joan Roca</div>
              <div class="ud-email">j.roca@elceller.com</div>
            </div>
            <div class="dd-divider"></div>
            <a href="#" class="ud-item"><i class="fa-regular fa-user"></i> Mi Perfil</a>
            <a href="#" class="ud-item"><i class="fa-solid fa-gear"></i> Configuración</a>
            <div class="dd-divider"></div>
            <a href="/login" class="ud-item ud-logout"><i class="fa-solid fa-arrow-right-from-bracket"></i> Cerrar Sesión</a>
          </div>
        </transition>
      </div>
    </div>

  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineEmits(['toggle-sidebar'])

const currentTenant = ref('Restaurante El Celler')
const tenants = ref(['Restaurante El Celler', 'La Terraza del Celler', 'Bar de Vinos'])

const showDropdown = ref(false)
const addingNew = ref(false)
const newTenantName = ref('')
const tenantRef = ref(null)

const showUserMenu = ref(false)
const userRef = ref(null)

const selectTenant = (tenant) => {
  currentTenant.value = tenant
  showDropdown.value = false
}

const confirmNewTenant = () => {
  const name = newTenantName.value.trim()
  if (!name) return
  tenants.value.push(name)
  currentTenant.value = name
  newTenantName.value = ''
  addingNew.value = false
  showDropdown.value = false
}

// Close dropdowns when clicking outside
const handleOutside = (e) => {
  if (tenantRef.value && !tenantRef.value.contains(e.target)) {
    showDropdown.value = false
    addingNew.value = false
  }
  if (userRef.value && !userRef.value.contains(e.target)) {
    showUserMenu.value = false
  }
}

onMounted(() => document.addEventListener('click', handleOutside))
onUnmounted(() => document.removeEventListener('click', handleOutside))
</script>

<style scoped>
/* Both switcher and user profile share this relative wrapper pattern */
.tenant-switcher,
.user-profile {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  transition: background 0.15s;
  user-select: none;
}
.tenant-switcher:hover,
.user-profile:hover {
  background: rgba(0,0,0,0.04);
}

.user-name { font-size: 0.85rem; font-weight: 600; }

.menu-toggle {
  display: none; /* Hidden by default (desktop) */
  background: none;
  border: none;
  font-size: 1.25rem;
  color: var(--text-primary);
  cursor: pointer;
  padding: 0.5rem;
  margin-right: 0.5rem;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
}

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }
}

.menu-toggle:hover {
  background: rgba(0,0,0,0.05);
}

.caret {
  font-size: 0.6rem;
  color: var(--text-secondary);
  transition: transform 0.2s;
}
.caret.open { transform: rotate(180deg); }

/* Shared dropdown base */
.tenant-dropdown,
.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 240px;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  overflow: hidden;
}

.user-dropdown {
  left: unset;
  right: 0;
  width: 220px;
}

/* Dropdown transition */
.dd-enter-active, .dd-leave-active { transition: opacity 0.15s, transform 0.15s; }
.dd-enter-from, .dd-leave-to { opacity: 0; transform: translateY(-6px); }

.dropdown-label {
  padding: 0.75rem 1rem 0.4rem 1rem;
  font-size: 0.65rem;
  font-weight: 800;
  color: var(--text-secondary);
  letter-spacing: 0.06rem;
}

.tenant-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}
.tenant-item:hover { background: var(--bg-main); }
.tenant-item.active { background: var(--accent-gold-light); color: var(--accent-gold); font-weight: 700; }
.tenant-item.active i { color: var(--accent-gold); font-size: 0.75rem; }

.create-new { color: var(--accent-gold); font-weight: 600; }
.create-new i { margin-right: 0.25rem; }

.dd-divider { height: 1px; background: var(--border-color); }

/* Inline creation form */
.new-tenant-form { padding: 0.75rem 1rem; }
.new-tenant-input {
  width: 100%; padding: 0.6rem 0.85rem;
  border: 1px solid var(--border-color); border-radius: var(--radius-sm);
  font-size: 0.85rem; font-family: inherit; margin-bottom: 0.65rem;
  box-sizing: border-box;
}
.new-tenant-input:focus { outline: none; border-color: var(--accent-gold); }
.new-tenant-actions { display: flex; gap: 0.5rem; justify-content: flex-end; }
.btn-cancel {
  background: none; border: 1px solid var(--border-color); border-radius: var(--radius-sm);
  padding: 0.4rem 0.85rem; font-size: 0.8rem; cursor: pointer; color: var(--text-secondary);
}
.btn-create {
  background: var(--accent-gold); color: white; border: none; border-radius: var(--radius-sm);
  padding: 0.4rem 0.85rem; font-size: 0.8rem; font-weight: 700; cursor: pointer;
}
.btn-create:disabled { opacity: 0.4; cursor: not-allowed; }

/* User dropdown items */
.user-dropdown-header { padding: 1rem 1.25rem; }
.ud-name { font-weight: 700; font-size: 0.9rem; }
.ud-email { font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.2rem; }

.ud-item {
  display: flex; align-items: center; gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  font-size: 0.85rem; font-weight: 500;
  color: var(--text-secondary); text-decoration: none;
  transition: background 0.15s;
}
.ud-item:hover { background: var(--bg-main); color: var(--text-primary); }
.ud-item i { width: 16px; }
.ud-logout { color: var(--danger) !important; }
.ud-logout:hover { background: #fff5f5 !important; }
</style>
