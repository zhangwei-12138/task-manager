import { createRouter, createWebHistory } from 'vue-router'
import LoginForm from '@/views/LoginForm.vue'
import Home from '@/views/Home.vue'
import { useUserStore } from '@/store/user'

const routes = [
  { path: '/login', component: LoginForm },
  { path: '/home', component: Home },
  { path: '/', redirect: '/login' },
  {
    path: "/tasks",
    name: "Tasks",
    component: () => import("@/views/TaskList.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/tasks/:id",
    name: "TaskDetail",
    component: () => import("@/views/TaskDetail.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/tasks/new",
    name: "TaskCreate",
    component: () => import("@/views/TaskForm.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/tasks/:id/edit",
    name: "TaskEdit",
    component: () => import("@/views/TaskForm.vue"),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 🧱 路由守卫：检查登录状态
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const isLoggedIn = !!userStore.user?.token

  if (to.path !== '/login' && !isLoggedIn) {
    // 未登录跳转到登录页
    next('/login')
  } else {
    next()
  }
})

export default router