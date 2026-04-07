import { createRouter, createWebHistory } from 'vue-router'
import { store } from '../store'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import AttendanceListView from '../views/AttendanceListView.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: LoginView,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,
    meta: { requiresAuth: true },
  },
  {
    path: '/attendance',
    name: 'AttendanceList',
    component: AttendanceListView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !store.user) {
    return { name: 'Login' }
  }
  if (to.name === 'Login' && store.user) {
    return { name: 'Dashboard' }
  }
})

export default router
