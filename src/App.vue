<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">Gestion de Asistencia SNE 911</div>
      <nav v-if="store.user" class="nav-links">
        <router-link to="/dashboard">Dashboard</router-link>
        <router-link to="/attendance">Lista de Asistencia</router-link>
        <button class="logout" @click="logout">Cerrar sesión</button>
      </nav>
    </header>

    <main class="content">
      <router-view />
    </main>

    <footer class="footer">
      <p>App de asistencia creada con Vue 3 y Vite</p>
    </footer>
  </div>
</template>

<script setup>
import { store } from './store'
import { useRouter } from 'vue-router'

const router = useRouter()

function logout() {
  store.logout()
  router.push({ name: 'Login' })
}
</script>

<style>
:root {
  color-scheme: light;
}
body {
  margin: 0;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f3f6fb;
}
.app-shell {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #1d4ed8;
  color: white;
}
.brand {
  font-size: 1.25rem;
  font-weight: 700;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.nav-links a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  transition: background 0.15s ease;
}
.nav-links a:hover,
.nav-links a.router-link-active {
  background: rgba(255, 255, 255, 0.15);
}
.logout {
  border: none;
  background: #ef4444;
  color: white;
  border-radius: 0.5rem;
  padding: 0.55rem 0.9rem;
  cursor: pointer;
}
.content {
  flex: 1;
  padding: 2rem 1.5rem;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
}
.footer {
  text-align: center;
  padding: 1rem 0;
  font-size: 0.9rem;
  color: #475569;
}
</style>
