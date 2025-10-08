import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/home',
      name: 'Home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/clients',
      name: 'Clientes',
      component: () => import('../views/ClientsView.vue'), // Lazy-loading
    },
    {
      path: '/pets',
      name: 'Pets',
      component: () => import('../views/PetsView.vue'),
    },
    {
      path: '/treatments',
      name: 'Atendimentos',
      component: () => import('../views/TreatmentsView.vue'),
    },
    {
      path: '/about',
      name: 'Sobre',
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
