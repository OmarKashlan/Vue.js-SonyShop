// Composables
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/default/Default.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
      },
      {
        path: '/about',
        name: 'About',
        component: () => import('@/views/About.vue'),
      },
      {
        path: '/products',
        name: 'products',
        component: () => import('@/views/Products.vue'),
      },
      {
        path: '/cart',
        name: 'Cart',
        component: () => import('@/views/CartView.vue'),
      },
      {
        path: '/fav',
        name: 'Fav',
        component: () => import('@/views/FavView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
