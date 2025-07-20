import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue';
import RegisterView from '@/views/RegisterView.vue';
import DashboardView from '@/views/DashboardView.vue';
import BoardView from '@/views/BoardView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login', // Redirige a la página de login por defecto
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterView,
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: DashboardView,
      meta: { requiresAuth: true }, // Ruta protegida
    },
    {
      path: '/boards/:id',
      name: 'Board',
      component: BoardView,
      meta: { requiresAuth: true }, // Ruta protegida
    }
  ],
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('token')

  if (to.path === '/' && isAuthenticated) {
    next('/dashboard') // redirigir a dashboard si el usuario ya tiene token
  } else if (to.path === '/' && !isAuthenticated) {
    next('/login') // proteger rutas privadas
  } else if (to.path === '/login' && isAuthenticated) {
    next('/dashboard') // redirigir a dashboard si el usuario ya tiene token
  } else if (to.path === '/register' && isAuthenticated) {
    next('/dashboard') // redirigir a dashboard si el usuario ya tiene token
  } else {
    next() // continuar normalmente
  }
})

export default router
