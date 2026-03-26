<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Gestión de Inventario</h1>
        <p style="color: var(--text-secondary);">Control de existencias y discrepancias (Teórico vs Real).</p>
      </div>
      <div style="display: flex; gap: 0.75rem; width: 100%;">
        <button class="btn btn-outline" style="flex: 1;"><i class="fa-solid fa-file-export"></i> Exportar</button>
        <button class="btn btn-primary" style="flex: 1;"><i class="fa-solid fa-clipboard-check"></i> Iniciar Conteo</button>
      </div>
    </div>

    <!-- Inventory Metrics -->
    <div class="stats-grid">
      <div class="card">
        <div class="stat-label">Valor Total Almacén</div>
        <div class="stat-value">8.420,50€</div>
        <div class="stat-trend trend-down">
          <i class="fa-solid fa-arrow-down"></i> -2% vs mes pasado
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Alertas de Stock Bajo</div>
        <div class="stat-value" style="color: var(--danger);">12</div>
        <div class="stat-trend trend-down">
          <i class="fa-solid fa-triangle-exclamation"></i> Requiere pedido urgente
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Último Inventario</div>
        <div class="stat-value">22 Mar</div>
        <div class="stat-trend">
          <i class="fa-solid fa-calendar-check"></i> Hace 4 días
        </div>
      </div>
    </div>

    <div class="card">
      <div class="inventory-controls" style="margin-bottom: 2rem;">
        <h3 style="margin: 0;">Existencias Actuales</h3>
        <div class="search-filters">
          <input type="text" class="form-control search-input" placeholder="Buscar producto...">
          <select class="form-control category-select">
            <option>Todas las categorías</option>
            <option>Bebidas</option>
            <option>Frescos</option>
            <option>Secos</option>
          </select>
        </div>
      </div>

      <div class="table-wrapper">
        <table class="data-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Stock Teórico</th>
            <th>Unidad</th>
            <th>Valor Ud.</th>
            <th>Estado</th>
            <th style="text-align: right;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in stock" :key="item.name">
            <td style="font-weight: 600;">{{ item.name }}</td>
            <td><span class="badge badge-neutral">{{ item.category }}</span></td>
            <td>{{ item.stock }}</td>
            <td>{{ item.unit }}</td>
            <td>{{ item.value }}€</td>
            <td><span :class="item.statusClass" class="badge">{{ item.status }}</span></td>
            <td style="text-align: right;"><i class="fa-solid fa-pen-to-square" style="cursor: pointer; color: var(--text-secondary);"></i></td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.inventory-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.search-filters {
  display: flex;
  gap: 0.5rem;
}
.search-input { max-width: 250px; }
.category-select { max-width: 150px; }

@media (max-width: 768px) {
  .inventory-controls {
    flex-direction: column;
    align-items: flex-start;
  }
  .search-filters {
    width: 100%;
    flex-direction: column;
  }
  .search-input, .category-select {
    max-width: 100%;
  }
}
</style>
