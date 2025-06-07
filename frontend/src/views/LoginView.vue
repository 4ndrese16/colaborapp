<template>
  <div class="login-page">
    <header class="header">
      <h1>Colaborapp</h1>
      <div class="auth-buttons">
        <button class="btn-outline">Sign In</button>
        <button class="btn-filled">Sign Up</button>
      </div>
    </header>

    <main class="main-container">
      <div class="info-box">
        <p>¡Crea y organiza tus proyectos!</p>
        <p>Crea boards colaborativos</p>
        <p>Crea tareas y organizalas<br />según su prioridad</p>
      </div>

      <div class="login-box">
        <h2>Inicia Sesión</h2>
        <form @submit.prevent="login">
          <input v-model="email" type="email" placeholder="email" />
          <input v-model="password" type="password" placeholder="password" />
          <button type="submit">Ingresar</button>
        </form>
        <p class="register-text">
          ¿No tienes cuenta?, <a href="#">regístrate aquí.</a>
        </p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const login = () => {
  console.log('Iniciando sesión con:', email.value, password.value)
  // Aquí puedes conectar con tu API
}
</script>

<style scoped>
.login-page {
  font-family: sans-serif;
  background-color: #f8f8fc;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #d3b3f0;
  padding: 1rem 2rem;
}

.header h1 {
  margin: 0;
  font-size: 1.8rem;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

.btn-outline,
.btn-filled {
  padding: 0.4rem 1rem;
  border: none;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
}

.btn-outline {
  background-color: white;
  color: black;
}

.btn-filled {
  background-color: #4b0082;
  color: white;
}

.main-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 2rem;
  gap: 4rem;
}

.info-box {
  background: #cbd2ff;
  padding: 2rem;
  border-radius: 1rem;
  max-width: 250px;
  text-align: center;
  font-size: 1rem;
  line-height: 2;
}

.login-box {
  background: linear-gradient(to bottom right, #a18cd1, #6f58d6);
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.login-box h2 {
  margin-top: 0;
  text-align: center;
  margin-bottom: 1rem;
}

.login-box form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.login-box input {
  padding: 0.6rem 1rem;
  border: 1px solid #ccc;
  border-radius: 999px;
  font-size: 1rem;
}

.login-box button {
  background-color: white;
  color: #4b0082;
  font-weight: bold;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.register-text {
  margin-top: 1rem;
  text-align: center;
}

.register-text a {
  color: #3b4bff;
  text-decoration: none;
}
</style>
