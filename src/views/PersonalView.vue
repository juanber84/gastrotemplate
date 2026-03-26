<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Personal y Operativa</h1>
        <p style="color: var(--text-secondary);">Control de asistencia, horas extra y costes reales de plantilla.</p>
      </div>
      <button class="btn btn-primary"><i class="fa-solid fa-user-plus"></i> Alta Empleado</button>
    </div>

    <!-- Personal Metrics -->
    <div class="stats-grid">
      <div class="card">
        <div class="stat-label">Coste Personal (Mes)</div>
        <div class="stat-value">12.450€</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-check"></i> 28.5% sobre ventas
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Horas Extra Totales</div>
        <div class="stat-value">42h</div>
        <div class="stat-trend trend-down">
          <i class="fa-solid fa-arrow-up"></i> +10h vs mes pasado
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Plantilla Activa</div>
        <div class="stat-value">8</div>
        <div class="stat-trend">
          <i class="fa-solid fa-user-check"></i> 100% Asistencia hoy
        </div>
      </div>
    </div>

    <div class="grid-2-1">
      <!-- Staff Table -->
      <div class="card">
        <h3 style="margin-bottom: 1.5rem;">Plantilla Base</h3>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Salario Base</th>
                <th>Horas/Mes</th>
                <th style="text-align: right;">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="staff in team" :key="staff.name">
                <td style="font-weight: 600;">{{ staff.name }}</td>
                <td><span class="badge badge-neutral">{{ staff.role }}</span></td>
                <td>{{ staff.salary }}€</td>
                <td>{{ staff.hours }}h</td>
                <td style="text-align: right;"><span :class="staff.statusClass" class="badge">{{ staff.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Attendance/Variables Summary -->
      <div class="card" style="background: var(--bg-sidebar);">
        <h3 style="margin-bottom: 1.5rem;">Cálculo Coste Real</h3>
        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span style="color: var(--text-secondary);">Salarios Base</span>
            <span style="font-weight: 600;">11.200,00€</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span style="color: var(--text-secondary);">Seguridad Social (Est.)</span>
            <span style="font-weight: 600;">3.584,00€</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span style="color: var(--text-secondary);">Horas Extra (42h)</span>
            <span style="font-weight: 600; color: var(--accent-red);">+ 840,00€</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span style="color: var(--text-secondary);">Pluses/Incentivos</span>
            <span style="font-weight: 600; color: var(--accent-red);">+ 250,00€</span>
          </div>
          <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; font-weight: 800; font-size: 1.1rem;">
            <span>COSTE REAL MES</span>
            <span style="color: var(--accent-gold);">15.874,00€</span>
          </div>
        </div>
        
        <button class="btn btn-outline" style="width: 100%; margin-top: 2rem; border-color: var(--accent-gold); color: var(--accent-gold);">
          <i class="fa-solid fa-calendar-days"></i> Ver Calendario Asistencia
        </button>
      </div>
    </div>

    <!-- Monthly Shift Calendar Section -->
    <div class="card" id="calendarSection" style="margin-top: 2.5rem;">
      <div class="page-header" style="margin-bottom: 2rem;">
        <div>
          <h3 style="margin: 0;">Planificador Mensual de Turnos</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem;">Marzo 2026 - Control total de la operativa de sala y cocina.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; align-items: center;">
          <button class="btn btn-outline desktop-only" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;"><i class="fa-solid fa-print"></i> Imprimir cuadrante</button>
          <div style="display: flex; gap: 0.25rem; background: var(--bg-main); padding: 0.25rem; border-radius: var(--radius-sm);">
            <button class="btn btn-icon" style="background: white; box-shadow: var(--shadow-sm);"><i class="fa-solid fa-chevron-left"></i></button>
            <button class="btn btn-icon" style="background: white; box-shadow: var(--shadow-sm);"><i class="fa-solid fa-chevron-right"></i></button>
          </div>
        </div>
      </div>

      <div class="table-wrapper">
        <div class="calendar-grid">
        <!-- Headers -->
        <div v-for="day in weekDays" :key="day" class="calendar-header">{{ day }}</div>

        <!-- Row 1: Sample previous month days -->
        <div v-for="n in 6" :key="'prev-'+n" class="calendar-cell previous-month">
          <div style="font-size: 0.8rem;">{{ 22 + n }}</div>
        </div>
        <div class="calendar-cell">
          <div style="font-size: 0.8rem; font-weight: 700;">1</div>
        </div>

        <!-- Week 2 -->
        <div v-for="d in 7" :key="'w2-'+d" class="calendar-cell" :class="{ weekend: d > 5 }">
          <div class="day-num" :class="{ 'gold-text': d > 5 }">{{ d + 1 }}</div>
          <div v-if="d === 1 || d === 6" class="badge badge-success small-badge">Carlos M.</div>
          <div v-if="d === 1 || d === 3 || d === 5 || d === 6" class="badge badge-success small-badge">Elena G.</div>
          <div v-if="d === 4 || d === 7" class="badge badge-success small-badge">Luis P.</div>
        </div>
      </div>
      </div>

      <div style="padding: 1rem; text-align: center; font-size: 0.75rem; color: var(--text-secondary); margin-top: 1rem;">
        Vista previa de las primeras 2 semanas de Marzo.
      </div>
    </div>
  </div>
</template>

<script setup>
const weekDays = ['LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO', 'DOMINGO']
const team = [
  { name: 'Carlos Martínez', role: 'Chef Exec.', salary: '2.100', hours: '160', status: 'ACTIVO', statusClass: 'badge-success' },
  { name: 'Elena Gómez', role: 'Jefe Sala', salary: '1.850', hours: '160', status: 'ACTIVO', statusClass: 'badge-success' },
  { name: 'Luis Paez', role: 'Camarero', salary: '1.250', hours: '120', status: 'VACACIONES', statusClass: 'badge-warning' }
]
</script>

<style scoped>
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: var(--border-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
  min-width: 700px;
}
.calendar-header {
  background: var(--bg-sidebar);
  padding: 1rem;
  text-align: center;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--text-secondary);
  border-bottom: 2px solid var(--border-color);
}
.calendar-cell {
  background: white;
  padding: 0.75rem;
  min-height: 100px;
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
.calendar-cell.previous-month {
  background: #f8f9fa;
  opacity: 0.4;
}
.calendar-cell.weekend {
  background: #fffdf5;
}
.day-num {
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.gold-text {
  color: var(--accent-gold);
}
.small-badge {
  font-size: 0.6rem;
  width: 100%;
  margin-bottom: 2px;
}
</style>
