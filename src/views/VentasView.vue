<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Ventas Diarias</h1>
        <p style="color: var(--text-secondary);">Control de ingresos y cumplimiento de objetivos.</p>
      </div>
      <button class="btn btn-primary">
        <i class="fa-solid fa-plus"></i> Nuevo Registro
      </button>
    </div>

    <!-- Sales Info -->
    <div class="stats-grid">
      <div class="card">
        <div class="stat-label">Total Hoy</div>
        <div class="stat-value">2.450€</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-check"></i> +5% vs Predictivo
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Ticket Medio</div>
        <div class="stat-value">45,20€</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-arrow-up"></i> +2€ vs ayer
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Pax Totales</div>
        <div class="stat-value">54</div>
        <div class="stat-trend">
          <i class="fa-solid fa-users"></i> 80% Ocupación
        </div>
      </div>
    </div>

    <!-- Sales List Table -->
    <div class="card">
      <h3 style="margin-bottom: 1.5rem;">Registros Recientes</h3>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Concepto</th>
              <th>Importe</th>
              <th>Estado</th>
              <th style="text-align: right;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in sales" :key="sale.id">
              <td>{{ sale.date }}</td>
              <td>{{ sale.concept }}</td>
              <td style="font-weight: 600;">{{ sale.amount }}€</td>
              <td><span :class="sale.statusClass" class="badge">{{ sale.status }}</span></td>
              <td style="text-align: right;"><i class="fa-solid fa-ellipsis-vertical" style="color: var(--text-secondary); cursor: pointer;"></i></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const sales = [
  { id: 1, date: '26/03/2026', concept: 'Comida (Carta)', amount: '1.250,00', status: 'COMPLETADO', statusClass: 'badge-success' },
  { id: 2, date: '26/03/2026', concept: 'Desayunos', amount: '450,00', status: 'COMPLETADO', statusClass: 'badge-success' },
  { id: 3, date: '25/03/2026', concept: 'Cenas (Evento)', amount: '3.200,00', status: 'COMPLETADO', statusClass: 'badge-success' }
]
</script>

<style scoped>
.table-row {
  border-bottom: 1px solid var(--border-color);
  transition: background 0.2s;
}
.table-row:hover {
  background: var(--bg-main);
}
</style>
