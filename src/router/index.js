// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../view/HomeView.vue'
import History from '../view/History.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/history', component: History }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router