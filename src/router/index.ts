import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/game',
    name: 'Game',
    component: () => import('@/views/Game.vue'),
    meta: { title: '游戏' }
  },
  {
    path: '/select-general',
    name: 'SelectGeneral',
    component: () => import('@/views/SelectGeneral.vue'),
    meta: { title: '选择武将' }
  },
  {
    path: '/custom-general',
    name: 'CustomGeneral',
    component: () => import('@/views/CustomGeneral.vue'),
    meta: { title: '自制武将' }
  },
  {
    path: '/help',
    name: 'Help',
    component: () => import('@/views/Help.vue'),
    meta: { title: '游戏帮助' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title || '三国杀'} - 网页版卡牌策略游戏`
  next()
})

export default router
