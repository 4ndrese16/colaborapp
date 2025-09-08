<template>
  <div class="register-page">
    <header class="header">
      <h1>Colaborapp</h1>
      <div class="auth-buttons">
        <button class="btn-sign-in" @click="$router.push('/login')">Iniciar Sesión</button>
        <button class="btn-sign-up" @click="$router.push('/register')">Registrarse</button>
      </div>
    </header>

    <main class="main-container">
      <div class="register-box">
        <form @submit.prevent="register">
          <div class="form-box">
            <h2>Regístrate</h2>
            <input v-model="name" type="text" placeholder="nombre" required />
            <input v-model="email" type="email" placeholder="email" required />
            <input v-model="password" type="password" placeholder="password" required />
            <input type="checkbox" required>
            <label>Acepto los <router-link to="/terms">Términos de Uso</router-link></label>
            <button type="submit">Registrarse</button>
            <p class="login-text">
              ¿Ya tienes cuenta?, <a href="/">inicia sesión aquí.</a>
            </p>
          </div>

        </form>

      </div>
    </main>
  </div>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
}

.header {
  height: 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #C9B0F5;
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

.btn-sign-in,
.btn-sign-up {
  padding: 0.4rem 1rem;
  border: none;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
}

.btn-sign-in {
  background-color: white;
  color: black;
}

.btn-sign-up {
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

.register-box {
  background: linear-gradient(to bottom right, #a18cd1, #6f58d6);
  padding: 2.5rem 3.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.register-box h2 {
  margin-top: 0;
  text-align: center;
  margin-bottom: 1rem;
}

.form-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: white;
  padding: 2.5rem;
  border-radius: 1rem;
}

.form-box input {
  padding: 0.6rem 1rem;
  border: 1px solid #ccc;
  border-radius: 999px;
  font-size: 1rem;
}

.form-box button {
  background-color: #BEC6F8;
  color: black;
  font-weight: bold;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.login-text {
  margin-top: 1rem;
  text-align: center;
}

.login-text a {
  color: #3b4bff;
  text-decoration: none;
}
</style>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },
  methods: {
    async register() {
      try {
        const response = await axios.post('http://localhost:3000/api/auth/register', {
          name: this.name,
          email: this.email,
          password: this.password
        })
        console.log('Usuario registrado:', response.data)

        // Redirigir o mostrar un mensaje de éxito
        alert('Registro exitoso')
        this.$router.push('/login')

      } catch (error) {
        console.error('Error al registrar:', error.response?.data || error.message)
      }
    }
  }
}
</script>
