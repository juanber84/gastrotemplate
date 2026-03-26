<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Escandallos y Recetario</h1>
        <p style="color: var(--text-secondary);">Ingeniería de menú y cálculo de márgenes reales.</p>
      </div>
      <button class="btn btn-primary"><i class="fa-solid fa-plus"></i> Crear Nuevo Escandallo</button>
    </div>

    <div class="grid-2-1">
      <!-- List of Recipes -->
      <div class="card">
        <h3 style="margin-bottom: 1.5rem;">Recetas Registradas</h3>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Plato</th>
                <th>Coste Teórico</th>
                <th>PVP Sugerido</th>
                <th>Margen</th>
                <th style="text-align: right;">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="recipe in recipes" :key="recipe.name">
                <td style="font-weight: 600;">{{ recipe.name }}</td>
                <td>{{ recipe.cost }}€</td>
                <td>{{ recipe.pvp }}€</td>
                <td style="font-weight: 700;" :style="{ color: recipe.marginColor }">{{ recipe.margin }}%</td>
                <td style="text-align: right;"><i :class="recipe.statusIcon" :style="{ color: recipe.statusColor }"></i></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recipe Details (Sidebar within page) -->
      <div class="card" style="border-left: 4px solid var(--accent-gold);">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
          <h3 style="margin: 0;">Detalle: Arroz con Bogavante</h3>
          <i class="fa-solid fa-pen-to-square" style="color: var(--text-secondary); cursor: pointer;"></i>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1.5rem;">Coste calculado a partir de precios medios de compra.</p>
        
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div v-for="ing in ingredients" :key="ing.name" class="ingredient-row">
            <span>{{ ing.name }} ({{ ing.qty }})</span>
            <span style="font-weight: 600;">{{ ing.price }}€</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 1rem; color: var(--accent-red); margin-top: 1rem; border-top: 1px dashed var(--border-color); padding-top: 1rem;">
            <span>COSTE TOTAL PLATO</span>
            <span>12,20€</span>
          </div>
        </div>

        <div style="margin-top: 2rem; padding: 1rem; background: var(--bg-main); border-radius: var(--radius-sm); font-size: 0.85rem;">
          <div style="color: var(--warning); font-weight: 600; margin-bottom: 0.5rem;">
            <i class="fa-solid fa-triangle-exclamation"></i> Alerta de Margen
          </div>
          Tu objetivo es 67%. Si quieres mantenerlo, el PVP debería ser **36,90€**.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const recipes = [
  { name: 'Solomillo al Whisky', cost: '4,50', pvp: '18,50', margin: 75, marginColor: 'var(--success)', statusIcon: 'fa-solid fa-check-circle', statusColor: 'var(--success)' },
  { name: 'Arroz con Bogavante', cost: '12,20', pvp: '28,00', margin: 56, marginColor: 'var(--warning)', statusIcon: 'fa-solid fa-circle-exclamation', statusColor: 'var(--warning)' },
  { name: 'Tarta de Queso', cost: '1,10', pvp: '7,50', margin: 85, marginColor: 'var(--success)', statusIcon: 'fa-solid fa-check-circle', statusColor: 'var(--success)' }
]
const ingredients = [
  { name: 'Bogavante', qty: '400g', price: '8,50' },
  { name: 'Arroz Bomba', qty: '100g', price: '0,35' },
  { name: 'Fumet Casero', qty: '200ml', price: '1,20' },
  { name: 'Otros (Aceite, Sal, Ñora)', qty: '-', price: '2,15' }
]
</script>

<style scoped>
.table-row {
  border-bottom: 1px solid var(--border-color);
}
.ingredient-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}
</style>
