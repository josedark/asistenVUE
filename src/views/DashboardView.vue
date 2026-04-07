<template>
  <section>
    <header class="page-header">
      <div>
        <h2>Bienvenido, {{ store.user?.name }}</h2>
        <p>Este es tu panel principal de asistencia.</p>
      </div>
      <div class="badge">Resumen general</div>
    </header>

    <div class="grid">
      <div class="card">
        <h3>Asistencias totales</h3>
        <p>{{ total }}</p>
      </div>
      <div class="card">
        <h3>Presentes</h3>
        <p>{{ present }}</p>
      </div>
      <div class="card">
        <h3>Ausentes</h3>
        <p>{{ absent }}</p>
      </div>
    </div>

    <section class="panel">
      <h3>Últimas asistencias</h3>
      <table class="attendance-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Nombre</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in recent" :key="item.id">
            <td>{{ item.date }}</td>
            <td>{{ item.name }}</td>
            <td :class="item.status === 'Presente' ? 'status-present' : 'status-absent'">
              {{ item.status }}
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { store } from '../store'

const total = computed(() => store.attendances.length)
const present = computed(() => store.attendances.filter((item) => item.status === 'Presente').length)
const absent = computed(() => store.attendances.filter((item) => item.status !== 'Presente').length)
const recent = computed(() => store.attendances.slice(0, 5))
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.5rem;
}
.page-header h2 {
  margin: 0;
  font-size: 2rem;
}
.page-header p {
  margin: 0.25rem 0 0;
  color: #475569;
}
.badge {
  background: #e0f2fe;
  color: #0369a1;
  padding: 0.75rem 1rem;
  border-radius: 999px;
  font-weight: 700;
}
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin-bottom: 1.5rem;
}
.card {
  background: white;
  padding: 1.25rem;
  border-radius: 1rem;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  min-height: 120px;
}
.card h3 {
  margin: 0 0 0.75rem;
  color: #0f172a;
}
.card p {
  font-size: 2rem;
  margin: 0;
  color: #1d4ed8;
}
.panel {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}
.attendance-table {
  width: 100%;
  border-collapse: collapse;
}
.attendance-table th,
.attendance-table td {
  text-align: left;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid #e2e8f0;
}
.attendance-table th {
  color: #64748b;
  font-weight: 700;
}
.status-present {
  color: #15803d;
  font-weight: 700;
}
.status-absent {
  color: #b91c1c;
  font-weight: 700;
}
</style>
