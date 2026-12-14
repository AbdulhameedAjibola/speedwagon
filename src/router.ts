import { createMemoryHistory, createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/views/CapabilitiesView.vue'),
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/LabsView.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/StudioView.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
  },
  {
    path: '/404',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'catch-all',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export function createAppRouter(isServer = false) {
  const base = import.meta.env.BASE_URL
  return createRouter({
    history: isServer ? createMemoryHistory(base) : createWebHistory(base),
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) {
        return savedPosition
      }
      if (to.hash) {
        return {
          el: to.hash,
          top: 96,
        }
      }
      return { top: 0 }
    },
  })
}
