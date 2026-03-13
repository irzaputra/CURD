import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'
import SettingView from '../views/SettingView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/menu',
    name: 'menu',
    component: MenuView
  },
  {
    path: '/setting',
    name: 'setting',
    component: SettingView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// BARIS INI YANG PENTING:
export default router