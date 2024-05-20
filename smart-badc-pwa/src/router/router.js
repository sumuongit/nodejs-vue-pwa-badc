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
          path: ':menuItem',
          name: 'submenu',
          component: () => import('../views/SubMenuView.vue'),
          children: [
            {
              path: ':subMenuItem',
              name: 'submenuDetails',
              component: () => import('../views/SubmenuDetailsView.vue')
            },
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
