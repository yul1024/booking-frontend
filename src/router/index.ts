import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'

import AdminLayout from '@/components/Layout/AdminLayout.vue';
import AdminHomeView from '@/views/Admin/AdminHomeView.vue';
import AdminAdminView from '@/views/Admin/AdminAdminView.vue';
import AdminRoomView from '@/views/Admin/AdminRoomView.vue';
import AdminStudentView from '@/views/Admin/AdminStudentView.vue';
import AdminSeatView from '@/views/Admin/AdminSeatView.vue';

import StudentLayout from '@/components/Layout/StudentLayout.vue';
import StudentOrderSearchView from '@/views/Student/StudentOrderSearchView.vue';
import StudentOrderNearView from '@/views/Student/StudentOrderNearView.vue';
import StudentOrderGoodView from '@/views/Student/StudentOrderGoodView.vue';
import StudentSpaceView from '@/views/Student/StudentSpaceView.vue';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      // name: 'home',
      redirect: '/login', 
      // component: LoginView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue')
    // }
    {
      path: '/admin',
      name: 'admin',
      component: AdminLayout,
      children: [
        {
          path: '/',
          redirect: 'home',
        },
        {
          path: 'home',
          component: AdminHomeView,
        },
        {
          path: 'admin',
          component: AdminAdminView,
        },
        {
          path: 'student',
          component: AdminStudentView,
        },
        {
          path: 'room',
          component: AdminRoomView
        },
        {
          path: 'seat',
          component: AdminSeatView
        },
      ]
    },
    {
      path: '/student',
      name: 'student',
      component: StudentLayout,
      children: [
        {
          path: 'home',
          component: AdminHomeView
        },
        {
          path: 'ordersearch',
          component: StudentOrderSearchView
        },
        {
          path: 'ordernear',
          component: StudentOrderNearView,
        },
        {
          path: 'ordergood',
          component: StudentOrderGoodView,
        },
        {
          path: 'space',
          component: StudentSpaceView,
        },
      ]
    },
  ]
})

export default router
