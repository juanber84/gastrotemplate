<template>
  <div v-if="show" class="hub-overlay-wrapper" @click="$emit('close')">
    <transition :name="animate ? 'hub-slide' : ''" appear>
      <div v-if="show" class="hub-container" @click.stop>
        <!-- Sidebar -->
        <aside class="hub-sidebar">
          <div class="hub-logo">
            <i class="fa-solid fa-bolt text-gold"></i>
            <span>GTools Hub</span>
          </div>
          <nav class="hub-nav">
            <button
              v-for="item in navItems" :key="item.id"
              class="nav-item" :class="{ active: activeSection === item.id }"
              @click="activeSection = item.id"
            >
              <i :class="item.icon"></i>
              {{ item.label }}
            </button>
          </nav>
          <div class="hub-footer">
            <div class="footer-stats">
              <div class="stat-row"><span>Ventas</span><strong>{{ totalIncome }}€</strong></div>
              <div class="stat-row"><span>Gastos</span><strong>-{{ totalExpenses }}€</strong></div>
            </div>
            <button class="btn btn-outline btn-close-hub" @click="$emit('close')">Cerrar Hub</button>
          </div>
        </aside>

        <!-- Main -->
        <main class="hub-main">
          <header class="hub-header">
            <div>
              <p class="header-eyebrow">Centro Operativo · {{ currentDate }}</p>
              <h1 class="header-title">{{ currentNavLabel }}</h1>
            </div>
            <!-- Mobile Close Button -->
            <button class="mobile-close-btn mobile-only" @click="$emit('close')" aria-label="Cerrar Hub">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </header>

          <div class="hub-content">
            <!-- VENTAS -->
            <div v-if="activeSection === 'ventas'" class="two-col fade-in">
              <div class="col-a">
                <p class="col-label">Segmentos del turno</p>
                <div class="item-stack">
                  <div
                    v-for="seg in segments" :key="seg.name"
                    class="row-item" :class="{ selected: activeSegment?.name === seg.name }"
                    @click="activeSegment = seg; amount = ''"
                  >
                    <i :class="seg.icon" class="row-icon"></i>
                    <div class="row-text">
                      <span class="row-name">{{ seg.name }}</span>
                      <span class="row-meta">{{ seg.amount }}€ acumulados · {{ seg.entries.length }} entradas</span>
                    </div>
                    <i v-if="activeSegment?.name === seg.name" class="fa-solid fa-chevron-right row-caret"></i>
                  </div>
                </div>

                <template v-if="activeSegment?.entries.length">
                  <p class="col-label" style="margin-top:2rem;">Correcciones</p>
                  <div class="item-stack">
                    <div v-for="(e, i) in activeSegment.entries" :key="i" class="row-item correction-row">
                      <span class="row-name">{{ e }}€</span>
                      <button class="icon-btn" @click="delVenta(activeSegment, i)"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                  </div>
                </template>
              </div>

              <div class="col-b">
                <div v-if="activeSegment" class="entry-card fade-in">
                  <p class="entry-label">REGISTRAR EN {{ activeSegment.name.toUpperCase() }}</p>
                  <div v-if="activeSegment.name === 'Extraordinario'" class="form-group">
                    <label>Concepto / Nombre</label>
                    <input v-model="extraConcept" type="text" class="form-control" placeholder="P. ej. Ráppel Cerveza, Subvención…">
                  </div>
                  <div class="form-group">
                    <label>Importe (€)</label>
                    <input v-model="amount" type="number" class="form-control" placeholder="0,00">
                  </div>
                  <button class="btn btn-primary" style="width:100%;" @click="saveVenta"
                    :disabled="!amount || (activeSegment.name === 'Extraordinario' && !extraConcept)">
                    Confirmar Ingreso
                  </button>
                </div>
                <div v-else class="entry-hint">
                  <i class="fa-regular fa-hand-pointer"></i>
                  <p>Selecciona un segmento</p>
                </div>
              </div>
            </div>

            <!-- EQUIPO -->
            <div v-if="activeSection === 'equipo'" class="two-col fade-in">
              <div class="col-a">
                <div class="col-label-row">
                  <p class="col-label" style="margin:0">Personal de hoy</p>
                  <input v-model="staffSearch" type="text" class="form-control inline-search" placeholder="Buscar...">
                </div>
                <div class="item-stack">
                  <div
                    v-for="m in filteredStaff" :key="m.id"
                    class="row-item" :class="{ selected: m.present }"
                    @click="m.present = !m.present"
                  >
                    <div class="presence-dot" :class="{ on: m.present }"></div>
                    <div class="row-text">
                      <span class="row-name">{{ m.name }}</span>
                      <span class="row-meta">{{ m.role }}<template v-if="m.cost"> · <strong>{{ m.cost }}€</strong></template></span>
                    </div>
                    <i v-if="m.present" class="fa-solid fa-circle-check row-caret text-gold"></i>
                  </div>
                </div>
              </div>

              <div class="col-b">
                <div class="entry-card">
                  <p class="entry-label">ALTA DE REFUERZO</p>
                  <div class="form-group">
                    <label>Nombre</label>
                    <input v-model="newExtra.name" type="text" class="form-control" placeholder="Nombre completo">
                  </div>
                  <div class="form-group">
                    <label>Puesto</label>
                    <select v-model="newExtra.role" class="form-control">
                      <option>EXTRA SALA</option>
                      <option>EXTRA COCINA</option>
                      <option>EXTRA BARRA</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Coste de jornada (€)</label>
                    <input v-model="newExtra.cost" type="number" class="form-control" placeholder="0,00">
                  </div>
                  <button class="btn btn-primary" style="width:100%;" @click="addStaffExtra" :disabled="!newExtra.name">
                    Dar de Alta Hoy
                  </button>
                </div>
              </div>
            </div>

            <!-- CAJA -->
            <div v-if="activeSection === 'caja'" class="two-col fade-in">
              <div class="col-a">
                <p class="col-label">Salidas registradas</p>
                <div class="item-stack">
                  <div v-if="!expenses.length" class="row-item empty-row">Sin gastos en este turno.</div>
                  <div v-for="(exp, i) in expenses" :key="i" class="row-item">
                    <div class="row-text">
                      <span class="row-name">{{ exp.concept }}</span>
                      <span class="row-meta">{{ exp.time }}</span>
                    </div>
                    <span class="row-negative">-{{ exp.amount }}€</span>
                    <button class="icon-btn" @click="delExpense(i)"><i class="fa-solid fa-xmark"></i></button>
                  </div>
                </div>
              </div>

              <div class="col-b">
                <div class="entry-card">
                  <p class="entry-label">NUEVA SALIDA DE CAJA</p>
                  <div class="form-group">
                    <label>Concepto</label>
                    <input v-model="expenseConcept" type="text" class="form-control" placeholder="P. ej. Panadería, Hielo…">
                  </div>
                  <div class="form-group">
                    <label>Importe (€)</label>
                    <input v-model="expenseAmount" type="number" class="form-control" placeholder="0,00">
                  </div>
                  <button class="btn btn-primary" style="width:100%;" @click="saveExpense" :disabled="!expenseAmount">
                    Registrar Gasto
                  </button>
                </div>
              </div>
            </div>

            <!-- NOVEDADES -->
            <div v-if="activeSection === 'novedades'" class="two-col fade-in">
              <div class="col-a">
                <p class="col-label">Sobre las novedades</p>
                <div class="info-block">
                  <p>Las notas quedan adjuntas al informe de cierre y son visibles para el turno siguiente y para dirección.</p>
                </div>
              </div>
              <div class="col-b">
                <div class="entry-card tall">
                  <p class="entry-label">DIARIO DEL TURNO</p>
                  <div class="form-group" style="flex:1">
                    <label>Incidencias y novedades</label>
                    <textarea v-model="shiftNotes" class="form-control notes-ta" placeholder="Escribe aquí roturas, quejas, avisos…"></textarea>
                  </div>
                  <button class="btn btn-primary" style="width:100%;">Guardar Notas</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

defineProps({ 
  show: Boolean,
  animate: { type: Boolean, default: true }
})
const emit = defineEmits(['close'])

const activeSection = ref('ventas')
const navItems = [
  { id: 'ventas',    label: 'Ingresos',   icon: 'fa-solid fa-cash-register' },
  { id: 'equipo',    label: 'Equipo',     icon: 'fa-solid fa-users' },
  { id: 'caja',      label: 'Caja Chica', icon: 'fa-solid fa-receipt' },
  { id: 'novedades', label: 'Incidencias',icon: 'fa-solid fa-pen-nib' }
]

const currentNavLabel = computed(() => navItems.find(i => i.id === activeSection.value)?.label)
const currentDate = new Date().toLocaleDateString('es-ES', { weekday:'long', day:'numeric', month:'long' })

// Segments
const segments = reactive([
  { name: 'Desayunos',     icon: 'fa-solid fa-coffee',     amount: 450,  entries: [150, 300] },
  { name: 'Almuerzos',     icon: 'fa-solid fa-utensils',   amount: 1250, entries: [800, 450] },
  { name: 'Meriendas',     icon: 'fa-solid fa-cookie',     amount: 0,    entries: [] },
  { name: 'Cenas',         icon: 'fa-solid fa-moon',       amount: 0,    entries: [] },
  { name: 'Extraordinario',icon: 'fa-solid fa-star',       amount: 0,    entries: [] }
])
const activeSegment = ref(null)
const amount = ref('')
const extraConcept = ref('')
const totalIncome = computed(() => segments.reduce((a, s) => a + s.amount, 0))
const saveVenta = () => {
  if (!amount.value || !activeSegment.value) return
  const v = parseFloat(amount.value)
  const label = activeSegment.value.name === 'Extraordinario' && extraConcept.value
    ? `${extraConcept.value} (${v}€)` : null
  activeSegment.value.amount += v
  activeSegment.value.entries.unshift(label || v)
  amount.value = ''; extraConcept.value = ''
}
const delVenta = (seg, i) => { seg.amount -= seg.entries[i]; seg.entries.splice(i, 1) }

// Staff
const staffSearch = ref('')
const newExtra = reactive({ name: '', role: 'EXTRA SALA', cost: '' })
const staff = reactive([
  { id: 1, name: 'Carlos Martínez', role: 'CHEF',     present: true },
  { id: 2, name: 'Elena Gómez',     role: 'SALA',     present: true },
  { id: 3, name: 'Luis Paez',       role: 'CAMARERO', present: false },
  { id: 4, name: 'Marta Soler',     role: 'CAMARERO', present: true }
])
const filteredStaff = computed(() => staff.filter(s => s.name.toLowerCase().includes(staffSearch.value.toLowerCase())))
const addStaffExtra = () => {
  if (!newExtra.name) return
  staff.push({ id: Date.now(), name: newExtra.name, role: newExtra.role, present: true, cost: newExtra.cost })
  newExtra.name = ''; newExtra.cost = ''
}

// Expenses
const expenses = reactive([])
const expenseConcept = ref('')
const expenseAmount = ref('')
const totalExpenses = computed(() => expenses.reduce((a, e) => a + e.amount, 0))
const saveExpense = () => {
  if (!expenseAmount.value) return
  expenses.unshift({
    concept: expenseConcept.value || 'Gasto vario',
    amount: parseFloat(expenseAmount.value),
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
  expenseConcept.value = ''; expenseAmount.value = ''
}
const delExpense = i => expenses.splice(i, 1)

// Notes
const shiftNotes = ref('')
</script>

<style scoped>
.hub-overlay-wrapper {
  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; height: 100dvh;
  z-index: 5000; display: flex; justify-content: flex-end;
  background: rgba(0,0,0,0.5); backdrop-filter: blur(8px);
}

.hub-container {
  width: 85vw; max-width: 1400px; height: 100%;
  background: var(--bg-main); display: flex;
  box-shadow: -10px 0 30px rgba(0,0,0,0.1);
  font-family: 'Inter', sans-serif;
}

@media (max-width: 768px) {
  .hub-container {
    width: 100%;
    flex-direction: column;
  }
}

.hub-sidebar {
  width: var(--sidebar-width, 260px); background: var(--bg-sidebar);
  border-right: 1px solid var(--border-color); display: flex; flex-direction: column;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .hub-sidebar {
    width: 100%;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
  }
}

.hub-logo {
  height: var(--topbar-height, 70px); display: flex; align-items: center;
  padding: 0 1.5rem; gap: 0.5rem; font-weight: 700; font-size: 1.25rem;
  color: var(--text-primary); border-bottom: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .hub-logo {
    height: 60px;
  }
}

.hub-nav { flex: 1; padding: 1.5rem 0.75rem; display: flex; flex-direction: column; gap: 0.25rem; }

@media (max-width: 768px) {
  .hub-nav {
    flex-direction: row;
    overflow-x: hidden;
    padding: 0.5rem;
    gap: 2px;
    width: 100%;
  }
  .hub-nav .nav-item {
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 0.7rem;
    padding: 0.5rem 0.2rem;
    gap: 0.25rem;
  }
  .hub-nav .nav-item i { 
    margin: 0;
    font-size: 1rem;
    width: auto;
  }
}

.nav-item {
  display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm);
  color: var(--text-secondary); font-size: 0.9rem; font-weight: 500;
  background: none; border: none; cursor: pointer; transition: all 0.2s;
}
.nav-item:hover { background: rgba(0,0,0,0.03); color: var(--text-primary); }
.nav-item.active { background: var(--accent-gold-light); color: var(--accent-gold); }
.nav-item i { font-size: 1rem; width: 20px; }

.hub-footer { padding: 1.5rem; border-top: 1px solid var(--border-color); }

@media (max-width: 768px) {
  .hub-footer {
    display: none; /* Hide stats and close button at bottom on mobile to save space */
  }
}
.footer-stats { margin-bottom: 1rem; }
.stat-row { display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-secondary); padding: 0.3rem 0; }
.stat-row strong { color: var(--text-primary); }
.btn-close-hub { width: 100%; }

.hub-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

@media (max-width: 768px) {
  .hub-main {
    overflow-y: auto;
    height: 100%;
  }
}
.hub-header {
  flex-shrink: 0;
  height: auto;
  min-height: var(--topbar-height, 70px); 
  border-bottom: 1px solid var(--border-color);
  display: flex; align-items: center; justify-content: space-between; 
  padding: 1rem 2.5rem; 
  background: rgba(255,255,255,0.8); 
  backdrop-filter: blur(10px);
}

@media (max-width: 768px) {
  .hub-header {
    padding: 1rem;
    height: auto;
    min-height: 60px;
  }
}

.mobile-close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hub-content { flex: 1; overflow: hidden; padding: 2rem 2.5rem; }

@media (max-width: 768px) {
  .hub-content {
    padding: 1rem;
    overflow-y: visible;
  }
}

.two-col { display: grid; grid-template-columns: 1fr 380px; gap: 2.5rem; height: 100%; }

@media (max-width: 768px) {
  .two-col {
    grid-template-columns: 1fr;
    height: auto;
    gap: 1.5rem;
  }
}
.col-a { display: flex; flex-direction: column; overflow-y: auto; padding-right: 0.5rem; }
.col-b { display: flex; flex-direction: column; }
.col-label { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05rem; margin-bottom: 0.75rem; }
.col-label-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }

.item-stack { display: flex; flex-direction: column; }
.row-item { display: flex; align-items: center; gap: 1rem; padding: 0.85rem 1rem; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: background 0.15s; }
.row-item:first-child { border-top: 1px solid var(--border-color); }
.row-item:hover { background: rgba(0,0,0,0.02); }
.row-item.selected { background: var(--accent-gold-light); }
.row-item.correction-row { cursor: default; }
.row-item.correction-row:hover { background: none; }

.row-text { flex: 1; }
.row-name { display: block; font-size: 0.9rem; font-weight: 600; }
.row-meta { font-size: 0.75rem; color: var(--text-secondary); }
.row-caret { color: var(--text-secondary); font-size: 0.75rem; }
.row-negative { font-size: 0.9rem; font-weight: 700; color: var(--danger); }
.presence-dot { width: 8px; height: 8px; border-radius: 50%; background: #ddd; }
.presence-dot.on { background: var(--success); }

.entry-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 1.75rem; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 1.25rem; }
.entry-card.tall { flex: 1; }
.entry-card.tall .notes-ta { flex: 1; resize: none; min-height: 200px; }
.entry-label { font-size: 0.7rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; }
.form-group { margin: 0; }
.inline-search { padding: 0.4rem 0.75rem !important; font-size: 0.8rem !important; width: 180px !important; }

.entry-hint { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-secondary); border: 1px dashed var(--border-color); border-radius: var(--radius-lg); padding: 2rem; }
.entry-hint i { font-size: 1.5rem; margin-bottom: 1rem; opacity: 0.3; }

.info-block { border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; background: var(--bg-card); }
.info-block p { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; }
.icon-btn { background: none; border: none; color: var(--text-secondary); cursor: pointer; padding: 0.25rem; opacity: 0.4; transition: opacity 0.2s; }
.icon-btn:hover { opacity: 1; color: var(--danger); }
.text-gold { color: var(--accent-gold); }

/* Transitions */
.hub-slide-enter-active, .hub-slide-leave-active { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.hub-slide-enter-from, .hub-slide-leave-to { transform: translateX(100%); }

.fade-in { animation: fadeIn 0.3s ease; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
</style>
