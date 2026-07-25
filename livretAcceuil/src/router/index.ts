import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'// Assure-toi d'avoir un composant Famille.vue (ou un autre) dans ton dossier components
import Home from '@/components/Home.vue'
import Accueil from '@/components/Accueil.vue'
import Repas from '@/components/Repas.vue'
import Activities from '@/components/Activities.vue'
import EspaceAquadetente from '@/components/EspaceAquadetente.vue'
import Administrateur from '@/components/Administrateur.vue'
import Bar from '@/components/Bar.vue'



const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
        path: '/Accueil',
        name : 'Accueil',
        component : Accueil
    },
    {
        path : '/Repas',
        name : 'Repas',
        component : Repas
    },
    {
        path : '/Activites',
        name : 'Activites',
        component : Activities
    },
    {
        path : '/EspacesAquadetente',
        name : 'EspacesAquadetente',
        component : EspaceAquadetente
    },
    {
      path : '/Administrateur',
      name : 'Administrateur',
      component : Administrateur
    },
    {
      path : '/Bar',
      name : 'Bar',
      component : Bar
    }
  ]
})

export default router