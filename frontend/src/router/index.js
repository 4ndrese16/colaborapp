import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue';
import RegisterView from '@/views/RegisterView.vue';
import DashboardView from '@/views/DashboardView.vue';
import BoardView from '@/views/BoardView.vue';
import TermsView from '@/views/TermsView.vue';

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
    },
    {
    path: '/terms',
    name: 'Terms',
    component: TermsView
  }
  ],
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('token');

  // Si la ruta requiere autenticación y no hay token -> redirige a login
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next('/login');
  }
  // Si está autenticado y quiere entrar a login o register -> redirige a dashboard
  else if ((to.path === '/login' || to.path === '/register') && isAuthenticated) {
    next('/dashboard');
  }
  // En cualquier otro caso deja pasar
  else {
    next();
  }
});

export default router
