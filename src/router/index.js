import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/RegisterView.vue'),
    },
    {
      path: '/user',
      component: () => import('@/layouts/UserLayout.vue'),
      meta: { requiresAuth: true, role: 'user' },
      children: [
        {
          path: '',
          redirect: '/user/resources',
        },
        {
          path: 'resources',
          name: 'Resources',
          component: () => import('@/views/user/ResourcesView.vue'),
        },
        {
          path: 'resources/:id',
          name: 'ResourceDetail',
          component: () => import('@/views/user/ResourceDetailView.vue'),
        },
        {
          path: 'bookings',
          name: 'UserBookings',
          component: () => import('@/views/user/BookingsView.vue'),
        },
        {
          path: 'profile',
          name: 'UserProfile',
          component: () => import('@/views/user/ProfileView.vue'),
        },
      ],
    },
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAuth: true, role: 'admin' },
      children: [
        {
          path: '',
          redirect: '/admin/dashboard',
        },
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/admin/DashboardView.vue'),
        },
        {
          path: 'resources',
          name: 'AdminResources',
          component: () => import('@/views/admin/ResourcesManageView.vue'),
        },
        {
          path: 'bookings',
          name: 'AdminBookings',
          component: () => import('@/views/admin/BookingsManageView.vue'),
        },
        {
          path: 'users',
          name: 'AdminUsers',
          component: () => import('@/views/admin/UsersManageView.vue'),
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (to.meta.role && authStore.user?.role !== to.meta.role) {
    // Redirect to appropriate dashboard based on role
    if (authStore.user?.role === 'admin') {
      next('/admin');
    } else {
      next('/user/resources');
    }
  } else {
    next();
  }
});

export default router;
