<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Panel de Control</h1>
      <p style="color: var(--text-secondary);">Resumen operativo y financiero de hoy.</p>
    </div>

    <!-- Stats Overview -->
    <div class="stats-grid">
      <div class="card">
        <div class="stat-label">Ventas Hoy</div>
        <div class="stat-value">3.245€</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-arrow-up"></i> +12% vs ayer
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Cubiertos (Pax)</div>
        <div class="stat-value">84</div>
        <div class="stat-trend">
          <i class="fa-solid fa-users"></i> 75% Ocupación
        </div>
      </div>
      <div class="card">
        <div class="stat-label">Cash Flow Mensual</div>
        <div class="stat-value">12.840€</div>
        <div class="stat-trend trend-up">
          <i class="fa-solid fa-check"></i> Objetivo: 15k
        </div>
      </div>
    </div>

    <div class="grid-2-1">
      <div class="card">
        <h3 style="margin-bottom: 1.5rem;">Actividad Reciente</h3>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Importe</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Factura Proveedor: Pescados García</td>
                <td>-450,00€</td>
                <td><span class="badge badge-warning">PENDIENTE</span></td>
              </tr>
              <tr>
                <td>Cierre de Caja: Turno Comida</td>
                <td>+1.840,00€</td>
                <td><span class="badge badge-success">COMPLETADO</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div class="card" style="border-left: 4px solid var(--accent-gold); display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <h3 style="margin-bottom: 1rem;">Acceso Rápido</h3>
          <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
            Accede al centro de mandos operativo para registrar ventas, gastos y personal del turno.
          </p>
        </div>
        <router-link to="/hub" class="btn btn-primary" style="margin-top: 1.5rem; text-align: center; display: block;">
          <i class="fa-solid fa-bolt"></i> Abrir Hub Operativo
        </router-link>
      </div>
    </div>
  </div>
</template>
