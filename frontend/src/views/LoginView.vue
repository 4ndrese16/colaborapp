<template>
  <div class="login-page">
    <header class="header">
      <h1>Colaborapp</h1>
      <div class="auth-buttons">
        <button class="btn-sign-in" @click="$router.push('/login')">Iniciar Sesión</button>
        <button class="btn-sign-up" @click="$router.push('/register')">Registrarse</button>
      </div>
    </header>

    <main class="main-container">
      <div class="info-box">
        <p>¡Crea y organiza tus proyectos!</p>
        <p>Crea boards colaborativos</p>
        <p>Crea tareas y organizalas<br />según su prioridad</p>
      </div>

      <div class="login-box">
        <form @submit.prevent="login">
          <div class="form-box">
            <h2>Inicia Sesión</h2>
            <input v-model="email" type="email" placeholder="email" />
            <input v-model="password" type="password" placeholder="password" />
            <button type="submit">Ingresar</button>
            <p class="register-text">
              ¿No tienes cuenta?, <a href="/register">regístrate aquí.</a>
            </p>
          </div>

        </form>

      </div>
    </main>
  </div>
</template>

<script>

import { loginUser } from '@/api/auth';

export default {
  data() {
    return {
      email: '',
      password: ''
    }
  },

  methods: {
    async login() {
      try {
        const data = await loginUser({
          email: this.email,
          password: this.password
        });

        if (data.token) {
          localStorage.setItem('token', data.token);
          this.$router.push('/dashboard');
        } else {
          alert('No se recibió token del servidor');
        }
      } catch (err) {
        alert('Error de autenticación');
        console.error(err);
      }
    }
  }
}

</script>

<style scoped>
.login-page {
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #C9B0F5;
  padding: 1rem 2rem;
  height: 2.5rem;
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
  padding: 2.5rem 3.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.login-box h2 {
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

.register-text {
  margin-top: 1rem;
  text-align: center;
}

.register-text a {
  color: #3b4bff;
  text-decoration: none;
}
</style>
