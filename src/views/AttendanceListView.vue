<template>
  <section>
    <header class="page-header">
      <div>
        <h2>Lista de Asistencia</h2>
        <p>Revisa y agrega registros de asistencia.</p>
      </div>
      <div class="badge">{{ store.attendances.length }} registros</div>
    </header>

    <section class="panel form-panel">
      <h3>Agregar nuevo registro</h3>
      <form @submit.prevent="addRecord" class="attendance-form">
        <label>
          Nombre
          <input v-model="name" type="text" placeholder="Ej. Juan Pérez" />
        </label>
        <label>
          Estado
          <select v-model="status">
            <option value="Presente">Presente</option>
            <option value="Ausente">Ausente</option>
          </select>
        </label>
        <button type="submit">Agregar asistencia</button>
      </form>
    </section>

    <section class="panel">
      <table class="attendance-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Fecha</th>
            <th>Nombre</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in store.attendances" :key="item.id">
            <td>{{ item.id }}</td>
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
import { ref } from 'vue'
import { store } from '../store'

const name = ref('')
const status = ref('Presente')

function addRecord() {
  if (!name.value.trim()) {
    return
  }
  store.addAttendance(name.value.trim(), status.value)
  name.value = ''
  status.value = 'Presente'
}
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
.panel {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  margin-bottom: 1.5rem;
}
.form-panel {
  margin-bottom: 2rem;
}
.attendance-form {
  display: grid;
  gap: 1rem;
}
.attendance-form label {
  display: grid;
  gap: 0.5rem;
  color: #0f172a;
  font-weight: 600;
}
.attendance-form input,
.attendance-form select {
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 0.9rem 1rem;
  font-size: 1rem;
}
.attendance-form button {
  width: fit-content;
  padding: 0.95rem 1.25rem;
  background: #1d4ed8;
  border: none;
  color: white;
  border-radius: 0.75rem;
  font-weight: 700;
  cursor: pointer;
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
