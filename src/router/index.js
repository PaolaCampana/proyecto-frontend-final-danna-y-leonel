import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/Home.vue'
import CitasView from '../views/Citas.vue'

const router = createRouter({

  history: createWebHistory(),

  routes: [

    {
      path:'/',
      component: HomeView
    },

    {
      path:'/citas',
      component: CitasView
    }

  ]

})

export default router