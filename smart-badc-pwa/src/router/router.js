import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'menu',
      component: () => import('../views/MenuView.vue'),
      children: [
        {
          path: ':title',
          name: 'submenu',
          component: () => import('../views/SubMenuView.vue'),
          children: [
            {
              path: ':title',
              name: 'content',
              component: () => import('../views/ContentView.vue')
            }
          ]
        }
      ]
    },
    {
      path: '/location',
      name: 'location',
      component: () => import('../views/LocationView.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    }
  ]
})

export default router
