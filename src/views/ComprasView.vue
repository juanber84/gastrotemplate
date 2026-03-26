<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Compras y Mercancías</h1>
        <p style="color: var(--text-secondary);">Control de facturas de proveedores y gasto en materia prima.</p>
      </div>
      <button class="btn btn-primary">
        <i class="fa-solid fa-file-invoice-dollar"></i> Subir Factura
      </button>
    </div>

    <!-- Purchases Metrics -->
    <div class="stats-grid">
      <div class="card">
        <div class="stat-label">Gasto Acumulado (Mes)</div>
        <div class="stat-value">15.240€</div>
        <div class="stat-trend trend-down">
          <i class="fa-solid fa-arrow-up"></i> 8% vs previsión
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Ratio Food Cost MP</div>
        <div class="stat-value">31.2%</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-check"></i> En rango seguro
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Facturas Pendientes</div>
        <div class="stat-value">12</div>
        <div class="stat-trend" style="color: var(--warning);">
          <i class="fa-solid fa-clock"></i> Revisión requerida
        </div>
      </div>
    </div>

    <!-- Purchases Table -->
    <div class="card">
      <h3 style="margin-bottom: 1.5rem;">Últimas Compras</h3>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Nº Factura</th>
              <th>Proveedor</th>
              <th>Categoría</th>
              <th>Importe</th>
              <th style="text-align: right;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="purchase in purchases" :key="purchase.id">
              <td>{{ purchase.invoice }}</td>
              <td>{{ purchase.provider }}</td>
              <td><span class="badge badge-neutral">{{ purchase.category }}</span></td>
              <td style="font-weight: 600;">{{ purchase.amount }}€</td>
              <td style="text-align: right;">
                <i class="fa-solid fa-eye" style="color: var(--text-secondary); cursor: pointer; margin-right: 1rem;"></i>
                <i class="fa-solid fa-ellipsis-vertical" style="color: var(--text-secondary); cursor: pointer;"></i>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const purchases = [
  { id: 1, invoice: '#FAC-2026-001', provider: 'Makro S.A.', category: 'BEBIDAS', amount: '840,20' },
  { id: 2, invoice: '#FAC-2026-002', provider: 'Carnes Selección', category: 'MATERIA PRIMA', amount: '1.450,00' }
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
