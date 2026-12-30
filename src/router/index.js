import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import HowPage from '../pages/HowPage.vue'
import ManifestoPage from '../pages/ManifestoPage.vue'
import SettingsPage from '../pages/SettingsPage.vue'
const routes = [
  { path: '/', redirect: '/overview' },
  { path: '/overview', name: 'overview', component: HomePage },
  { path: '/how', name: 'how', component: HowPage },
  { path: '/manifesto', name: 'manifesto', component: ManifestoPage },
  { path: '/numbers', redirect: '/how' },
  { path: '/settings', name: 'settings', component: SettingsPage },
  { path: '/run', redirect: '/settings' },
  { path: '/:pathMatch(.*)*', redirect: '/overview' }
]
const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})
export default router
