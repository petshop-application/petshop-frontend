import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/home',
      name: 'Home',
      component: () => import('../views/HomeView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/clients',
      name: 'Clientes',
      component: () => import('../views/ClientsView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/pets',
      name: 'Pets',
      component: () => import('../views/PetsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/treatments',
      name: 'Atendimentos',
      component: () => import('../views/TreatmentsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/about',
      name: 'Sobre',
      component: () => import('../views/AboutView.vue'),
      meta: { requiresAuth: true }
    },
  ],
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const token = authStore.token;
  const user = authStore.user;

  if (to.meta.requiresAuth && !token) {
    return next('/login');
  }

  if (to.meta.role && user?.perfil !== to.meta.role) {
    return next('/login');
  }

  next();
});

export default router
