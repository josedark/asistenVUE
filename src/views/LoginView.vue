<template>
  <section class="panel auth-panel">
    <div class="panel-header">
      <h1>Iniciar sesión</h1>
      <p>Login</p>
    </div>

    <form class="auth-form" @submit.prevent="handleLogin">
      <label>
        Usuario
        <input v-model="username" type="text" placeholder="Escribe tu nombre" />
      </label>
      <label>
        Contraseña
        <input v-model="password" type="password" placeholder="Contraseña" />
      </label>
      <button type="submit">Entrar</button>
      <p v-if="error" class="error-message">{{ error }}</p>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'

const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

function handleLogin() {
  error.value = ''

  if (!username.value || !password.value) {
    error.value = 'Completa usuario y contraseña.'
    return
  }

  if (store.login(username.value, password.value)) {
    router.push({ name: 'Dashboard' })
  } else {
    error.value = 'Credenciales inválidas.'
  }
}
</script>

<style scoped>
.panel {
  max-width: 420px;
  margin: 0 auto;
  padding: 2rem;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
}
.panel-header h1 {
  margin: 0 0 0.5rem;
  font-size: 2rem;
}
.panel-header p {
  margin: 0 0 1.5rem;
  color: #64748b;
}
.auth-form label {
  display: block;
  margin-bottom: 1rem;
  font-weight: 600;
  color: #0f172a;
}
.auth-form input {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.85rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  font-size: 1rem;
}
.auth-form button {
  width: 100%;
  margin-top: 1rem;
  padding: 0.95rem 1rem;
  border: none;
  border-radius: 0.75rem;
  background: #1d4ed8;
  color: white;
  font-weight: 700;
  cursor: pointer;
}
.error-message {
  margin-top: 1rem;
  color: #dc2626;
}
</style>
